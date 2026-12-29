// node --test pruebas/navegador.test.js   ·   Lo que solo se ve en un navegador. Usa Playwright si está instalado; si no, estas pruebas se saltan.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), http = require('node:http'), path = require('node:path'), { execSync } = require('node:child_process');
const RAIZ = path.join(__dirname, '..'), TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
const chromium = (() => { for (const f of [() => require('playwright'), () => require(path.join(execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(), 'playwright'))]) try { return f().chromium; } catch (e) { /* no está */ } return null; })();
const op = { skip: chromium ? false : 'no está Playwright', timeout: 240000 };
let nav, srv, base;
test.before(async () => {
  if (!chromium) return;
  srv = http.createServer((q, s) => { const f = path.join(RAIZ, decodeURIComponent(q.url.replace(/[?#].*$/, '')).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r)); base = `http://127.0.0.1:${srv.address().port}/`;
  nav = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
});
test.after(async () => { if (nav) await nav.close(); if (srv) srv.close(); });
/** Abre una dirección del sitio en un navegador limpio. Anota en p.errores todo lo que falle. */
const abrir = async (ruta = '', { ancho = 1280, alto = 850, antes } = {}) => {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto } }), p = await c.newPage(); p.errores = [];
  p.on('pageerror', (e) => p.errores.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') p.errores.push(m.text()); }); p.on('response', (r) => { if (r.status() >= 400) p.errores.push(`${r.status()} ${r.url()}`); });
  if (antes) await antes(p); await p.goto(base + ruta); return p;
};
const cerrar = (p) => p.context().close();

const reloj = (p) => p.clock.install({ time: new Date('2027-02-01T08:00:00-05:00') });
const guardado = (p, k) => p.evaluate((x) => JSON.parse(localStorage.getItem(x)), k);

test('FR-004: con las respuestas correctas la página da 100 en las seis materias', op, async () => {
  for (const m of ['bioetica', 'expresion', 'calculo', 'quimica', 'topografia', 'hidrobiologia']) { const p = await abrir(`?autotest=1&materia=${m}&seg=3&nivel=3&semilla=5`); assert.equal(await p.title(), 'AUTOTEST 100/100', m); assert.match(await p.textContent('.hero-nota'), /^5,0 de 5,0/); assert.deepEqual(p.errores, [], m); await cerrar(p); }
});
test('FR-009: en modo examen avisa y se entrega solo al acabarse el tiempo', op, async () => {
  const p = await abrir('?materia=calculo&seg=1', { antes: reloj }); await p.click('[data-acc=comenzar]'); assert.equal(await p.textContent('#reloj'), '90 min'); await p.clock.fastForward('01:15:01'); assert.match(await p.textContent('#toast'), /Quedan 15 minutos/); await p.clock.fastForward('15:00');
  await p.waitForSelector('.hero-nota'); assert.match(await p.textContent('#toast'), /Se acabó el tiempo/); assert.match(await p.textContent('.hero-nota'), /^0,0/); assert.deepEqual(p.errores, []); await cerrar(p);
});
test('FR-010: en práctica, comprobar corrige y explica al momento, y la respuesta queda fija', op, async () => {
  const p = await abrir('?materia=bioetica&seg=1&modo=practica&semilla=7'); await p.click('[data-acc=comenzar]'); const it = p.locator('.item:visible').first(); await it.locator('label').first().click(); await it.locator('[data-accion=comprobar]').first().click();
  assert.match(await it.getAttribute('class'), /\b(bien|mal|parcial)\b/); assert.ok(await it.locator('input').first().isDisabled()); assert.ok(await p.locator('#reloj').isHidden(), 'la práctica no tiene límite de tiempo'); await cerrar(p);
});
test('FR-011: si se cierra la página, el examen se puede continuar con sus respuestas', op, async () => {
  const p = await abrir('?materia=bioetica&seg=2&semilla=11'); await p.click('[data-acc=comenzar]'); await p.locator('.item:visible label').first().click(); await p.waitForTimeout(600); const antes = await guardado(p, 'sim2-progreso-v1'); assert.equal(Object.keys(antes.resp).length, 1);
  await p.goto(base); await p.click('#en-curso [data-acc=continuar]'); assert.deepEqual((await guardado(p, 'sim2-progreso-v1')).resp, antes.resp); assert.equal(await p.locator('.item:visible input:checked').count(), 1); await cerrar(p);
});
test('FR-012: repetir las que fallé arma una práctica solo con esas y no cuenta en el historial', op, async () => {
  const p = await abrir('?materia=expresion&seg=1&semilla=3'); await p.click('[data-acc=comenzar]'); await p.locator('.item:visible label').first().click(); await p.evaluate(() => { for (let i = 0; i < 60 && !document.querySelector('#revision [data-acc=entregar]'); i++) document.getElementById('btn-sig').click(); }); await p.click('#revision [data-acc=entregar]'); await p.waitForSelector('.hero-nota');
  assert.equal((await guardado(p, 'sim2-historial-v1')).length, 1); await p.click('[data-acc=repasar]'); const s = await guardado(p, 'sim2-progreso-v1'); assert.equal(s.modo, 'practica'); assert.ok(s.solo.length > 5); assert.equal(await p.locator('.item').count(), s.solo.length); assert.equal((await guardado(p, 'sim2-historial-v1')).length, 1); await cerrar(p);
});
test('FR-013: un enlace abre la materia y el seguimiento ya escogidos', op, async () => { const p = await abrir('?materia=quimica&seg=2'); assert.equal(await p.inputValue('input[name=materia]:checked'), 'quimica'); assert.equal(await p.inputValue('input[name=seg]:checked'), '2'); await cerrar(p); });
test('FR-017: en un celular nada se sale de la pantalla', op, async () => {
  for (const u of ['', '?ver=1&materia=quimica&seg=2&semilla=5', '?autotest=1&materia=hidrobiologia&seg=3&nivel=3&semilla=2', '?autotest=2&materia=topografia&seg=2&nivel=2&semilla=9', '?autotest=2&materia=expresion&seg=3&nivel=1&semilla=4']) { const p = await abrir(u, { ancho: 390 }); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 391, u); assert.deepEqual(p.errores, [], u); await cerrar(p); }
});
