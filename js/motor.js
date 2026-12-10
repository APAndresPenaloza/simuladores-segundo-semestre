/* Motor de los simuladores de segundo semestre: armado de exámenes por materia, seguimiento,
   nivel y semilla, y calificación. Lógica pura, sin acceso a la página. */
(function (G) {
  'use strict';
  const SIM = (G.SIM = G.SIM || {});
  SIM.materias = SIM.materias || [];
  SIM.registrar = (m) => { SIM.materias = SIM.materias.filter((x) => x.id !== m.id).concat([m]); };

  // ====================== Utilidades ======================
  function crearAzar(semilla) {
    let a = semilla >>> 0;
    const r = () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const z = {
      r,
      u: (x, y) => x + (y - x) * r(),
      ent: (x, y) => Math.floor(x + (y - x + 1) * r()),
      paso: (x, y, p) => { const n = Math.round((y - x) / p); return +(x + p * Math.floor(r() * (n + 1))).toFixed(6); },
      elegir: (arr) => arr[Math.floor(r() * arr.length)],
      barajar: (arr) => { const c = arr.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; },
      signo: () => (r() < 0.5 ? -1 : 1),
    };
    z.muestra = (arr, k) => z.barajar(arr).slice(0, k);
    return z;
  }
  const hashTxt = (s) => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  function fmt(x, d = 2) {
    if (x === null || x === undefined || !isFinite(x)) return '—';
    const s = Math.abs(x).toFixed(d);
    let [e, f] = s.split('.');
    e = e.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const neg = x < 0 && Number(s) !== 0;
    return (neg ? '−' : '') + e + (f ? ',' + f : '');
  }
  const r2 = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
  const quitarCeros = (s) => (s.includes(',') ? s.replace(/0+$/, '').replace(/,$/, '') : s);
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function cien(x, d = 2) {
    if (!x) return '0';
    const e = Math.floor(Math.log10(Math.abs(x)));
    let m = x / 10 ** e;
    if (Math.abs(r2(m, d)) >= 10) { m /= 10; return cien(m * 10 ** (e + 1), d); }
    return `${quitarCeros(fmt(m, d))} × 10${String(e).split('').map((c) => SUP[c]).join('')}`;
  }
  // Formato «útil» de un número: cifras según su tamaño, sin ceros sobrantes.
  function fmtN(x, unidad) {
    if (!isFinite(x)) return '—';
    const a = Math.abs(x);
    if (a >= 1 && Math.abs(x - Math.round(x)) < 1e-9) return fmt(Math.round(x), 0);
    if (unidad === '%') return quitarCeros(fmt(x, a < 1 ? 2 : 1));
    if (a !== 0 && (a < 0.001 || a >= 1e7)) return cien(x, 3);
    const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 4;
    return quitarCeros(fmt(x, d));
  }

  // Interpretaciones posibles de lo que escribe el estudiante (coma o punto, miles, notación científica).
  function candidatos(txt) {
    if (txt === null || txt === undefined) return [];
    let s = String(txt).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/%$/, '').replace(/,$/, '');
    if (!s) return [];
    let exp = 0;
    const m = s.match(/^(.*?)(?:[eE]|[x×*]10\^?)([+-]?\d+)$/);
    if (m) { s = m[1]; exp = Number(m[2]); }
    const out = new Set();
    const add = (t) => { if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)) { const n = Number(t) * 10 ** exp; if (isFinite(n)) out.add(n); } };
    const miles = /^[+-]?[1-9]\d{0,2}([.,]\d{3})+$/;
    if (s.includes(',') && s.includes('.')) { add(s.replace(/\./g, '').replace(',', '.')); add(s.replace(/,/g, '')); }
    else if (s.includes(',')) { if ((s.match(/,/g) || []).length === 1) add(s.replace(',', '.')); if (miles.test(s)) add(s.replace(/,/g, '')); }
    else if (s.includes('.')) { if ((s.match(/\./g) || []).length === 1) add(s); if (miles.test(s)) add(s.replace(/\./g, '')); }
    else add(s);
    return [...out];
  }
  const normal = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const palabras = (t) => (String(t || '').trim().match(/\S+/g) || []).length;
  const tablaHTML = (cab, filas) => `<table class="dato"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  // Ayudas para los generadores de los bancos.
  const H = {
    fmt, r2, cien, fmtN, tabla: tablaHTML,
    // Opciones numéricas distintas entre sí (por texto); la primera es la correcta.
    opciones(correcta, otras) {
      const vistos = new Set([correcta]); const out = [correcta];
      for (const o of otras) if (!vistos.has(o)) { vistos.add(o); out.push(o); }
      return out;
    },
    mcd: (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; },
  };

  // ====================== Construcción de preguntas ======================
  const PESO = { vf: 1, opc: 1, multi: 1.25, tabla: 1.5, num: 1.5, texto: 2 };
  const LETRAS = 'abcdefghijklmnopqrstuvwxyz';
  const ORD = ['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º', '8.º'];

  function construir(b, z, nivel, id, extra = {}) {
    if (b.t === 'gen') {
      const g = b.g(z, nivel, H);
      return construir(Object.assign({ u: b.u, d: b.d }, g), z, nivel, id, extra);
    }
    if (b.t === 'grupo') {
      const subs = [];
      b.items.forEach((s, k) => subs.push(...construir(Object.assign({ u: b.u, d: b.d }, s), z, nivel, `${id}.${k + 1}`, k === 0 ? { ctx: b.ctx } : { ctxRef: true })));
      return subs;
    }
    const base = Object.assign({ id, dif: b.d, unidadN: b.u, enun: b.q, sol: b.e || '' }, extra);
    let it;
    if (b.t === 'opc') {
      if (b.fijo) it = { tipo: 'opc', opciones: b.o.slice(), correcta: b.c || 0 };
      else { const ops = z.barajar(b.o.map((t, i) => ({ t, i }))); it = { tipo: 'opc', opciones: ops.map((x) => x.t), correcta: ops.findIndex((x) => x.i === 0) }; }
      it.peso = PESO.opc;
    } else if (b.t === 'vf') {
      it = { tipo: 'opc', opciones: ['Verdadero', 'Falso'], correcta: b.v ? 0 : 1, peso: PESO.vf, vf: true };
    } else if (b.t === 'multi') {
      const ops = z.barajar(b.o.map((t, i) => ({ t, i })));
      it = { tipo: 'multi', opciones: ops.map((x) => x.t), correctas: ops.map((x, k) => (b.c.includes(x.i) ? k : -1)).filter((k) => k >= 0), peso: PESO.multi };
    } else if (b.t === 'emp') {
      const der = z.barajar(b.p.map((p) => p[1]).concat(b.x || []));
      const filas = z.barajar(b.p).map((p) => ({ etiqueta: p[0], resp: [[der.indexOf(p[1])]] }));
      it = { tipo: 'tabla', columnas: [{ titulo: b.col || 'Respuesta', opciones: der }], pesos: [1], filas, peso: PESO.tabla };
    } else if (b.t === 'clas') {
      const filas = z.barajar(b.p).map((p) => ({ etiqueta: p[0], resp: [[p[1]]] }));
      it = { tipo: 'tabla', columnas: [{ titulo: b.col || 'Categoría', opciones: b.cats.slice() }], pesos: [1], filas, peso: PESO.tabla };
    } else if (b.t === 'orden') {
      const n = b.p.length;
      const filas = z.barajar(b.p.map((t, i) => ({ etiqueta: t, resp: [[i]] })));
      it = { tipo: 'tabla', columnas: [{ titulo: 'Posición', opciones: ORD.slice(0, n) }], pesos: [1], filas, peso: PESO.tabla, orden: true };
    } else if (b.t === 'num') {
      it = { tipo: 'num', resp: b.r, unidad: b.un || '', tol: b.tol !== undefined ? b.tol : 0.02, abs: b.abs, alternos: b.alt, peso: PESO.num };
    } else if (b.t === 'texto') {
      const n = b.rub.length;
      it = { tipo: 'texto', limite: b.lim || 120, rubrica: b.rub.map((r) => ({ crit: r[0], pts: 1 / n, claves: r.slice(1) })), modelo: b.m, peso: b.peso || PESO.texto };
    } else throw new Error('Tipo desconocido: ' + b.t + ' en ' + id);
    return [Object.assign(base, it)];
  }

  // ====================== Armado del examen ======================
  const NIVELES = { 1: 'Nivel ×1 · Base', 2: 'Nivel ×2 · Doble', 3: 'Nivel ×3 · Triple' };
  const PESOS_DIF = { 1: { 1: 3, 2: 2, 3: 0.25 }, 2: { 1: 1, 2: 3, 3: 1.5 }, 3: { 1: 0.25, 2: 1.5, 3: 3 } };
  const RANGO = { vf: 0, opc: 1, grupo: 2, multi: 3, emp: 4, clas: 4, orden: 4, num: 5, gen: 5, texto: 6 };

  function armar(materiaId, seg, nivel, semilla) {
    const M = SIM.materias.find((m) => m.id === materiaId);
    if (!M) throw new Error('Materia desconocida: ' + materiaId);
    seg = Number(seg); nivel = Number(nivel); semilla = Number(semilla);
    const z = crearAzar((hashTxt(materiaId) ^ Math.imul(semilla, 7919) ^ Math.imul(seg, 104729) ^ Math.imul(nivel, 15485863)) >>> 0);
    const W = PESOS_DIF[nivel];
    const cupo = M.porUnidad || 8;
    const secciones = [];
    for (const u of [2 * seg - 1, 2 * seg]) {
      const pool = M.items.map((b, idx) => ({ b, idx })).filter((x) => x.b.u === u);
      // Muestreo ponderado sin reemplazo según la dificultad que pide el nivel.
      const orden = pool.map((x) => ({ x, k: Math.pow(z.r(), 1 / W[x.b.d]) })).sort((a, b) => b.k - a.k).map((o) => o.x);
      const elegidos = []; let usados = 0, textos = 0;
      for (const x of orden) {
        if (usados >= cupo) break;
        const costo = x.b.t === 'grupo' ? 2 : 1;
        if (x.b.t === 'texto') { if (textos >= 1) continue; textos++; }
        elegidos.push(x); usados += costo;
      }
      // Orden de examen: verdadero/falso, selección, lecturas, múltiple, emparejar, cálculo, abiertas.
      const tipoDe = (x) => (x.b.t === 'gen' ? (x.b.tipo || 'gen') : x.b.t);
      const conClave = elegidos.map((x) => ({ x, k: RANGO[tipoDe(x)] * 10 + z.r() })).sort((a, b) => a.k - b.k).map((o) => o.x);
      const items = [];
      for (const x of conClave) items.push(...construir(x.b, z, nivel, `${M.id}.u${u}.${x.idx + 1}`));
      const un = M.unidades[u - 1];
      secciones.push({ id: 'U' + u, titulo: `Unidad ${u}. ${un.titulo}`, desc: un.desc, items });
    }
    if (seg === 3 && M.abp) {
      const a = M.abp;
      secciones.push({ id: 'ABP', titulo: 'Cierre aplicado (ABP)', desc: a.desc || '', items: construir({ u: 6, d: 3, t: 'texto', q: a.q, lim: a.lim || 180, rub: a.rub, m: a.m, peso: 3, e: '' }, z, nivel, `${M.id}.abp`, { ctx: a.ctx }) });
    }
    // Puntos: proporcionales al peso de cada pregunta, sobre 100.
    const todos = secciones.flatMap((s) => s.items);
    const totalPeso = todos.reduce((a, it) => a + it.peso, 0);
    todos.forEach((it) => (it.puntos = (100 * it.peso) / totalPeso));
    secciones.forEach((s) => (s.puntos = s.items.reduce((a, it) => a + it.puntos, 0)));
    return {
      materia: M.id, nombreMateria: M.nombre, codigo: M.codigo, seg, nivel, semilla, nombreNivel: NIVELES[nivel],
      titulo: `${M.nombre} · Seguimiento ${seg}`, unidades: [2 * seg - 1, 2 * seg], secciones,
      formulario: (M.formulario && M.formulario[seg]) || [],
    };
  }

  // ====================== Calificación ======================
  function marcarRubrica(item, texto) {
    const t = normal(texto);
    return item.rubrica.map((r) => r.claves.every((grupo) => grupo.some((k) => t.includes(normal(k)))));
  }

  function calificar(item, resp, ctx = {}) {
    const max = item.puntos;
    const out = { max, pts: 0, estado: 'mal', detalle: '' };
    if (item.tipo === 'num') {
      const cs = candidatos(resp);
      const lim = Math.max(item.abs !== undefined ? item.abs : 0, (item.tol !== undefined ? item.tol : 0.02) * Math.abs(item.resp));
      const objetivos = [item.resp].concat(item.alternos || []);
      const ok = cs.some((c) => objetivos.some((o) => Math.abs(c - o) <= lim + 1e-12));
      out.pts = ok ? max : 0; out.estado = ok ? 'bien' : resp ? 'mal' : 'vacio';
      out.detalle = `Respuesta esperada: <b>${fmtN(item.resp, item.unidad)} ${item.unidad || ''}</b>`;
    } else if (item.tipo === 'opc') {
      const ok = resp !== null && resp !== undefined && resp === item.correcta;
      out.pts = ok ? max : 0; out.estado = ok ? 'bien' : resp === null || resp === undefined ? 'vacio' : 'mal';
      out.detalle = `Correcta: <b>${item.opciones[item.correcta]}</b>`;
    } else if (item.tipo === 'multi') {
      const sel = new Set(resp || []), cor = new Set(item.correctas);
      let tp = 0, fp = 0;
      sel.forEach((i) => (cor.has(i) ? tp++ : fp++));
      const base = cor.size ? (tp - fp) / cor.size : (fp ? 0 : 1);
      out.pts = Math.max(0, Math.min(1, base)) * max;
      out.estado = out.pts >= max - 1e-9 ? 'bien' : out.pts > 0 ? 'parcial' : sel.size ? 'mal' : 'vacio';
      out.detalle = `Correctas: <b>${item.correctas.map((i) => item.opciones[i]).join(' · ')}</b>`;
    } else if (item.tipo === 'tabla') {
      let sum = 0, alguna = false;
      const marcas = item.filas.map((f, i) => f.resp.map((acept, j) => { const v = resp && resp[i] ? resp[i][j] : -1; if (v >= 0) alguna = true; return acept.includes(v); }));
      marcas.forEach((m) => { sum += m.reduce((a, ok, j) => a + (ok ? item.pesos[j] : 0), 0); });
      out.pts = (sum / item.filas.length) * max;
      out.marcas = marcas;
      out.estado = out.pts >= max - 1e-9 ? 'bien' : out.pts > 0 ? 'parcial' : alguna ? 'mal' : 'vacio';
    } else if (item.tipo === 'texto') {
      const auto = marcarRubrica(item, resp);
      const marcas = ctx.revision && ctx.revision.length === item.rubrica.length ? ctx.revision : auto;
      const tot = item.rubrica.reduce((a, r) => a + r.pts, 0);
      let frac = item.rubrica.reduce((a, r, i) => a + (marcas[i] ? r.pts : 0), 0) / tot;
      const n = palabras(resp);
      out.exceso = n > item.limite;
      if (out.exceso) frac *= 0.5;
      if (!n) frac = 0;
      out.pts = frac * max; out.auto = auto; out.marcas = marcas; out.palabras = n;
      out.estado = !n ? 'vacio' : out.pts >= max - 1e-9 ? 'bien' : out.pts > 0 ? 'parcial' : 'mal';
    }
    out.pts = r2(out.pts, 4);
    return out;
  }

  function calificarExamen(ex, respuestas, revisiones = {}) {
    const res = { total: 0, max: 0, secciones: [], items: {} };
    for (const s of ex.secciones) {
      let p = 0;
      for (const it of s.items) { const c = calificar(it, respuestas[it.id], { revision: revisiones[it.id] }); res.items[it.id] = c; p += c.pts; }
      res.secciones.push({ id: s.id, titulo: s.titulo, pts: p, max: s.puntos });
      res.total += p; res.max += s.puntos;
    }
    res.total = r2(res.total, 2); res.max = r2(res.max, 2);
    return res;
  }

  function respuestasCorrectas(ex) {
    const R = {};
    for (const s of ex.secciones) for (const it of s.items) {
      if (it.tipo === 'num') R[it.id] = String(it.resp).replace('.', ',');
      else if (it.tipo === 'opc') R[it.id] = it.correcta;
      else if (it.tipo === 'multi') R[it.id] = it.correctas.slice();
      else if (it.tipo === 'tabla') R[it.id] = it.filas.map((f) => f.resp.map((a) => a[0]));
      else if (it.tipo === 'texto') R[it.id] = it.modelo;
    }
    return R;
  }

  SIM.motor = { armar, calificar, calificarExamen, respuestasCorrectas, marcarRubrica, candidatos, fmt, fmtN, cien, palabras, normal, crearAzar, construir, NIVELES, H };
})(typeof window !== 'undefined' ? window : globalThis);
