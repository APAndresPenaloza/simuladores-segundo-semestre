// Pruebas del motor y de los bancos: node pruebas/prueba.js [semillas]
const fs = require('fs');
const path = require('path');
require('../js/motor.js');
const dir = path.join(__dirname, '../js/bancos');
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) require(path.join(dir, f));
const SIM = globalThis.SIM, X = SIM.motor;
const N = Number(process.argv[2] || 60);
const solo = process.argv[3];
let fallos = 0;
const fallo = (...a) => { fallos++; if (fallos < 60) console.log('FALLO', ...a); };

function validar(it, donde) {
  if (!it.enun) fallo('sin enunciado', donde);
  if (it.tipo === 'opc') {
    if (!(it.correcta >= 0 && it.correcta < it.opciones.length)) fallo('opc: correcta inválida', donde);
    if (new Set(it.opciones).size !== it.opciones.length) fallo('opc: opciones repetidas', donde, JSON.stringify(it.opciones));
    if (it.opciones.length < 2) fallo('opc: pocas opciones', donde);
  } else if (it.tipo === 'multi') {
    if (!it.correctas.length || it.correctas.some((c) => c < 0 || c >= it.opciones.length)) fallo('multi: correctas inválidas', donde);
    if (new Set(it.opciones).size !== it.opciones.length) fallo('multi: opciones repetidas', donde);
  } else if (it.tipo === 'tabla') {
    it.filas.forEach((f) => f.resp.forEach((a, j) => { if (!a.length || a.some((v) => v < 0 || v >= it.columnas[j].opciones.length)) fallo('tabla: respuesta inválida', donde, f.etiqueta); }));
    if (it.columnas.some((c) => new Set(c.opciones).size !== c.opciones.length)) fallo('tabla: opciones repetidas', donde);
  } else if (it.tipo === 'num') {
    if (!isFinite(it.resp)) fallo('num: respuesta no finita', donde, it.resp);
    const c = X.candidatos(String(it.resp).replace('.', ','));
    if (!c.length) fallo('num: la respuesta no se puede escribir', donde, it.resp);
  } else if (it.tipo === 'texto') {
    const n = X.palabras(it.modelo);
    if (n > it.limite) fallo('texto: modelo largo', donde, n, '>', it.limite);
    const m = X.marcarRubrica(it, it.modelo);
    if (!m.every(Boolean)) fallo('texto: el modelo no cumple la rúbrica', donde, JSON.stringify(m));
  } else fallo('tipo desconocido', donde, it.tipo);
}

const resumen = {};
for (const M of SIM.materias) {
  if (solo && M.id !== solo) continue;
  // 1) Cada pregunta del banco, con varias semillas.
  const conteo = {};
  M.items.forEach((b, idx) => {
    const k = `U${b.u}`; conteo[k] = conteo[k] || { 1: 0, 2: 0, 3: 0, total: 0, textos: 0 };
    conteo[k][b.d]++; conteo[k].total++; if (b.t === 'texto') conteo[k].textos++;
    if (!(b.u >= 1 && b.u <= 6) || ![1, 2, 3].includes(b.d)) fallo('unidad o dificultad inválida', M.id, idx);
    for (let s = 1; s <= 25; s++) {
      let its;
      try { its = X.construir(b, X.crearAzar(s * 977 + idx), 1 + (s % 3), `${M.id}.${idx}`); } catch (e) { fallo('construir', M.id, idx, e.message); break; }
      its.forEach((it) => validar(it, `${M.id} #${idx + 1} (U${b.u}) s${s}`));
      if (b.t !== 'gen') break;
    }
  });
  if (M.abp) { const a = X.construir({ u: 6, d: 3, t: 'texto', q: M.abp.q, lim: M.abp.lim || 180, rub: M.abp.rub, m: M.abp.m }, X.crearAzar(1), 1, 'abp'); a.forEach((it) => validar(it, `${M.id} ABP`)); }
  // 2) Exámenes completos.
  let ok = 0, tot = 0; const aleat = [];
  for (const seg of [1, 2, 3]) for (const nivel of [1, 2, 3]) for (let s = 1; s <= N; s++) {
    tot++;
    let ex;
    try { ex = X.armar(M.id, seg, nivel, s); } catch (e) { fallo('armar', M.id, seg, nivel, s, e.message); continue; }
    const ids = ex.secciones.flatMap((x) => x.items.map((i) => i.id));
    if (new Set(ids).size !== ids.length) fallo('ids repetidos', M.id, seg, nivel, s);
    const c = X.calificarExamen(ex, X.respuestasCorrectas(ex));
    if (Math.abs(c.total - 100) > 1e-6 || Math.abs(c.max - 100) > 1e-6) fallo('correctas≠100', M.id, seg, nivel, s, c.total, Object.entries(c.items).filter(([k, v]) => v.pts < v.max - 1e-9).map(([k]) => k).join(' '));
    else ok++;
    const v = X.calificarExamen(ex, {});
    if (v.total > 1e-9) fallo('vacío>0', M.id, seg, nivel, s, v.total);
    if (seg === 3 && M.abp && !ex.secciones.some((x) => x.id === 'ABP')) fallo('falta ABP', M.id);
  }
  resumen[M.id] = { preguntas: M.items.length, porUnidad: conteo, examenesOk: `${ok}/${tot}` };
}
console.log(JSON.stringify(resumen, null, 1));

// Calificador numérico.
const cas = [[{ tipo: 'num', resp: 1234.5, puntos: 1 }, [['1234,5', 1], ['1.234,5', 1], ['1,234.5', 1], ['12345', 0]]],
  [{ tipo: 'num', resp: 0.000123, puntos: 1 }, [['0,000123', 1], ['1,23e-4', 1], ['1.23E-4', 1], ['1,23x10^-4', 1], ['1,23×10-4', 1], ['0,00012', 0]]],
  [{ tipo: 'num', resp: -2.5, puntos: 1 }, [['-2,5', 1], ['−2.5', 1], ['2,5', 0]]]];
for (const [it, pruebas] of cas) for (const [t, e] of pruebas) { const r = X.calificar(it, t); if (r.pts !== e) fallo('parseo', it.resp, t, r.pts); }
console.log(fallos ? `${fallos} fallos` : 'Todas las pruebas pasaron');
process.exit(fallos ? 1 : 0);
