// node --test pruebas/especificacion.test.js   ·   Que el simulador cumpla su especificación (specs/) y que los documentos digan lo mismo que el código.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const RAIZ = path.join(__dirname, '..'), leer = (f) => fs.readFileSync(path.join(RAIZ, f), 'utf8'), hay = (f) => fs.existsSync(path.join(RAIZ, f));
const SPECS = fs.readdirSync(path.join(RAIZ, 'specs')).sort(), DOCS = SPECS.flatMap((d) => ['spec', 'plan', 'tasks'].map((x) => `specs/${d}/${x}.md`));
const PRUEBAS = fs.readdirSync(__dirname).filter((f) => f.includes('.test.')).map((f) => path.relative(RAIZ, path.join(__dirname, f)));

test('cada requisito tiene una prueba que lo nombra', () => {
  const ids = SPECS.flatMap((d) => [...leer(`specs/${d}/spec.md`).matchAll(/^- \*\*(FR-\d{3})\*\*/gm)].map((m) => m[1]));
  const citados = new Set(PRUEBAS.flatMap((f) => [...leer(f).matchAll(/\btest\(\s*(['"`])(.*?)\1/g)]).flatMap((m) => m[2].match(/FR-\d{3}/g) || []));
  assert.ok(ids.length, 'no hay requisitos'); assert.equal(new Set(ids).size, ids.length, 'hay números repetidos');
  assert.deepEqual(ids.filter((id) => !citados.has(id)), [], 'requisitos sin prueba'); assert.deepEqual([...citados].filter((id) => !ids.includes(id)), [], 'pruebas de requisitos que no existen');
});
test('la constitución, las especificaciones, los planes y las tareas están completos', () => {
  for (const f of ['.specify/memory/constitution.md', ...DOCS]) assert.doesNotMatch(leer(f), /\[[A-Z][A-Z0-9_ #]{3,}\]|NEEDS CLARIFICATION|ACTION REQUIRED/, f);
});
test('los archivos que nombran los documentos existen', () => {
  for (const f of ['CLAUDE.md', '.specify/memory/constitution.md', ...DOCS]) for (const [, x] of leer(f).matchAll(/`((?:\.?[A-Za-z_][\w-]*\/)+[\w.-]*|[\w-]+\.(?:js|mjs|html|json|md|css|py))`/g)) assert.ok(hay(x), `${f} nombra ${x}, que no existe`);
});
const { execFileSync } = require('node:child_process');
const index = leer('index.html'), archivos = (d, ext) => fs.readdirSync(path.join(RAIZ, d), { recursive: true }).map((f) => path.posix.join(d, String(f).replace(/\\/g, '/'))).filter((f) => f.endsWith(ext)).sort();
require('../js/motor.js'); archivos('js/bancos', '.js').forEach((f) => require(path.join(RAIZ, f)));
const { materias, motor: X } = globalThis.SIM, SEGS = [1, 2, 3], items = (ex) => ex.secciones.flatMap((s) => s.items);
const cada = (f, n = 20) => { for (const m of materias) for (const seg of SEGS) for (const nivel of SEGS) for (let s = 1; s <= n; s++) f(X.armar(m.id, seg, nivel, s), m, seg, nivel, s); };

test('FR-001: seis materias con tres seguimientos, cada uno con sus dos unidades; el tercero cierra con un caso', () => {
  assert.equal(materias.length, 6); cada((ex, m, seg) => { assert.deepEqual(ex.secciones.map((s) => s.id), [`U${2 * seg - 1}`, `U${2 * seg}`, ...(seg === 3 ? ['ABP'] : [])]); for (const s of ex.secciones.slice(0, 2)) { assert.ok(s.items.length >= 5, `${m.id} ${s.id}`); for (const it of s.items) assert.equal(`U${it.unidadN}`, s.id); } }, 5);
});
test('FR-002: el mismo número repite el examen y otro número lo cambia', () => { const q = (s) => JSON.stringify(X.armar('quimica', 2, 2, s)); assert.equal(q(2026), q(2026)); assert.notEqual(q(2026), q(2027)); });
test('FR-003: al subir de nivel crece la dificultad en todas las materias', () => {
  for (const m of materias) { const d = SEGS.map((nivel) => { const l = SEGS.flatMap((seg) => Array.from({ length: 40 }, (_, s) => items(X.armar(m.id, seg, nivel, s + 1))).flat()); return l.reduce((a, it) => a + it.dif, 0) / l.length; }); assert.ok(d[0] + 0.1 < d[1] && d[1] + 0.1 < d[2], `${m.id}: ${d.map((x) => x.toFixed(2))}`); }
});
test('FR-004, FR-005: las respuestas correctas suman 100, en blanco da 0 y cada pregunta está completa', () => { assert.match(execFileSync(process.execPath, ['pruebas/prueba.js', '40'], { cwd: RAIZ, encoding: 'utf8', maxBuffer: 1e8 }), /Todas las pruebas pasaron/); });
test('FR-005: cada pregunta explica su respuesta', () => { cada((ex) => { for (const it of items(ex)) assert.ok(it.tipo === 'texto' ? it.modelo && it.rubrica.length >= 2 : it.sol, it.id); }, 8); });
test('FR-006: se entienden coma, punto, miles y notación científica, con 2 % de margen', () => {
  for (const [r, t, bien] of [[1234.5, '1.234,5', 1], [1234.5, '1,234.5', 1], [1234.5, '1250', 1], [1234.5, '1270', 0], [0.25, '0.25', 1], [1.5e-4, '1,5e-4', 1], [-2.5, '−2,5', 1], [-2.5, '2,5', 0]]) assert.equal(X.calificar({ tipo: 'num', resp: r, puntos: 1 }, t).pts, bien, `${t} frente a ${r}`);
});
test('FR-007: lo mal marcado descuenta, cada fila vale su parte y pasarse de palabras reduce a la mitad', () => {
  const multi = { tipo: 'multi', opciones: ['a', 'b', 'c', 'd'], correctas: [0, 1], puntos: 4 }, p = (r) => X.calificar(multi, r).pts; assert.deepEqual([p([0, 1]), p([0]), p([0, 2]), p([0, 1, 2, 3]), p([2, 3])], [4, 2, 0, 0, 0]);
  const fila = (k) => ({ etiqueta: `f${k}`, resp: [[k]] }), tabla = { tipo: 'tabla', columnas: [{ titulo: '', opciones: ['a', 'b', 'c', 'd'] }], pesos: [1], filas: [0, 1, 2, 3].map(fila), puntos: 4 }; assert.equal(X.calificar(tabla, [[0], [1], [2], [0]]).pts, 3);
  const texto = { tipo: 'texto', limite: 5, rubrica: [{ crit: 'agua', pts: 1, claves: [['agua']] }], modelo: 'agua', puntos: 2 }; assert.equal(X.calificar(texto, 'el agua es vida').pts, 2); assert.equal(X.calificar(texto, 'el agua es vida para todos nosotros').pts, 1);
});
test('FR-008: una nota que no alcanza 3,0 nunca se muestra como 3,0', () => {
  const nota = new Function('X', `return ${leer('js/app.js').match(/const nota = (\(total\) => .*);/)[1]}`)(X); assert.deepEqual([0, 59, 59.99, 60, 87.4, 100].map(nota), ['0,0', '2,9', '2,9', '3,0', '4,4', '5,0']);
});
test('FR-014: las cuatro materias de cálculo tienen formulario en cada seguimiento', () => { for (const id of ['calculo', 'quimica', 'topografia', 'hidrobiologia']) for (const seg of SEGS) assert.ok(X.armar(id, seg, 1, 1).formulario.length >= 5, `${id} ${seg}`); });
test('FR-015: abre desde una copia descargada y no pide nada a otros sitios', () => {
  const l = [...index.matchAll(/<(?:script|link|img|iframe)\b[^>]*?\b(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:')); assert.ok(l.length > 3);
  for (const u of l) { assert.doesNotMatch(u, /^(?:[a-z]+:)?\/\//i, u); assert.ok(hay(u.replace(/\?.*/, '')), `falta ${u}`); }
  for (const f of archivos('css', '.css')) for (const [, u] of leer(f).matchAll(/url\(\s*['"]?([^'")]+)/g)) if (!/^(data:|#)/.test(u)) { assert.doesNotMatch(u, /^[a-z]+:/i, u); assert.ok(hay(path.posix.join(path.posix.dirname(f), u)), `${f}: falta ${u}`); }
});
test('FR-016: las respuestas y el historial no salen del navegador', () => { for (const f of archivos('js', '.js')) assert.doesNotMatch(leer(f), /\bfetch\s*\(|XMLHttpRequest|sendBeacon|new WebSocket|EventSource|document\.cookie/, f); });
test('FR-018: todos los archivos salen con la versión que corresponde a su contenido', () => {
  const v = new Set([...index.matchAll(/(?:src|href)="(?:js|css)\/[^"?]+\.(?:js|css)(\?v=\w+)?"/g)].map((m) => m[1])); assert.deepEqual([...v], [`?v=${require('./version.js').version()}`], 'falta renovar la versión: node pruebas/version.js');
});
test('FR-019: el README nombra las materias que hay, con su código', () => { const t = leer('README.md'); for (const m of materias) assert.match(t, new RegExp(`^\\| ${m.nombre} \\| ${m.codigo} \\|`, 'm')); assert.equal((t.match(/^\| [^|]+ \| \d{8} \|/gm) || []).length, materias.length); });
