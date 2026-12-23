/* Interfaz de los simuladores: inicio, examen, práctica, calificación e historial. Sin dependencias. */
(function () {
  'use strict';
  const SIM = window.SIM, X = SIM.motor;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (t) => String(t === undefined || t === null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtPts = (x) => { const d = Math.round(x * 10); return X.fmt(d / 10, d % 10 === 0 ? 0 : 1); };
  const ptsTxt = (x) => fmtPts(x) + (Math.abs(x - 1) < 0.05 ? ' punto' : ' puntos');
  const recortar = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
  const mmss = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0'); };

  const K_PROG = 'sim2-progreso-v1', K_HIST = 'sim2-historial-v1', K_PREF = 'sim2-preferencias-v1';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } },
  };

  const NIVELES = {
    1: { titulo: 'Nivel ×1 · Base', desc: 'Como un seguimiento normal: predominan preguntas básicas e intermedias.' },
    2: { titulo: 'Nivel ×2 · Doble', desc: 'Más análisis de casos y cálculos de varios pasos; menos preguntas de memoria.' },
    3: { titulo: 'Nivel ×3 · Triple', desc: 'Predominan los casos complejos, los cálculos largos y las preguntas de integración.' },
  };
  const ORDEN_MATERIAS = ['bioetica', 'expresion', 'calculo', 'quimica', 'topografia', 'hidrobiologia'];
  const materias = () => SIM.materias.slice().sort((a, b) => ORDEN_MATERIAS.indexOf(a.id) - ORDEN_MATERIAS.indexOf(b.id));
  const materia = (id) => SIM.materias.find((m) => m.id === id);

  let S = null, EX = null, MAPA = {}, reloj = null, tGuardar = null;

  // ====================== Inicio ======================
  function pintarInicio() {
    const pref = store.get(K_PREF, {});
    const mSel = materia(pref.materia) ? pref.materia : materias()[0].id;
    $('#materias').innerHTML = materias().map((m) => `<label class="card-op"><input type="radio" name="materia" value="${m.id}" ${m.id === mSel ? 'checked' : ''}>
      <span class="co-cab"><b>${esc(m.nombre)}</b><small>Cód. ${esc(m.codigo)}</small></span></label>`).join('');
    pintarSeguimientos(pref.seg || 1);
    $('#niveles').innerHTML = [1, 2, 3].map((n) => `<label class="card-op"><input type="radio" name="nivel" value="${n}" ${n === (pref.nivel || 1) ? 'checked' : ''}>
      <span class="co-cab"><b>${NIVELES[n].titulo}</b></span><span class="co-desc">${NIVELES[n].desc}</span></label>`).join('');
    if (pref.modo) { const r = $(`input[name="modo"][value="${pref.modo}"]`); if (r) r.checked = true; }
    if (pref.minutos !== undefined) $('#tiempo').value = String(pref.minutos);
    $('#semilla').value = semillaAzar();
    const prog = store.get(K_PROG, null);
    const box = $('#en-curso');
    if (prog && !prog.entregado && materia(prog.materia)) {
      const min = Math.round((Date.now() - prog.inicio) / 60000);
      box.innerHTML = `<div><b>Tienes un examen en curso</b><br><small>${esc(materia(prog.materia).nombre)} · seguimiento ${prog.seg} · ${NIVELES[prog.nivel].titulo} · ${prog.modo === 'practica' ? 'práctica' : 'examen'} · iniciado hace ${min} min</small></div>
        <div class="acc"><button class="btn" data-acc="continuar" type="button">Continuar</button><button class="btn sec" data-acc="descartar" type="button">Descartar</button></div>`;
      box.hidden = false;
    } else box.hidden = true;
    pintarHistorial();
  }

  function pintarSeguimientos(segSel) {
    const m = materia(($('input[name="materia"]:checked') || {}).value) || materias()[0];
    $('#seguimientos').innerHTML = [1, 2, 3].map((s) => `<label class="card-op"><input type="radio" name="seg" value="${s}" ${s === segSel ? 'checked' : ''}>
      <span class="co-cab"><b>Seguimiento ${s}</b><small>Unidades ${2 * s - 1} y ${2 * s}${s === 3 && m.abp ? ' + cierre ABP' : ''}</small></span>
      <span class="co-desc">${esc(m.unidades[2 * s - 2].titulo)}<br>${esc(m.unidades[2 * s - 1].titulo)}</span></label>`).join('');
    const e = $('#enlace-sim'); e.hidden = !m.simulador;
    if (m.simulador) e.innerHTML = `Para practicar los cálculos de cada unidad con escenas y retos, abre el <a href="${m.simulador}" target="_blank" rel="noopener">simulador de ${esc((m.corto || m.nombre).toLowerCase())} ↗</a>. Sus seguimientos tienen las mismas unidades que estos exámenes.`;
  }

  function pintarHistorial() {
    const h = store.get(K_HIST, []).filter((r) => materia(r.materia));
    const box = $('#historial');
    if (!h.length) { box.innerHTML = '<p class="vacio">Aún no has presentado simulacros en este navegador.</p>'; return; }
    box.innerHTML = `<div class="tabla-scroll"><table class="t-hist"><thead><tr><th>Fecha</th><th>Materia</th><th>Seg.</th><th>Nivel</th><th>Modo</th><th>Puntaje</th><th>Nota</th><th>Tiempo</th><th></th></tr></thead><tbody>
      ${h.slice().reverse().slice(0, 40).map((r) => `<tr><td>${esc(new Date(r.fecha).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }))}</td><td>${esc(materia(r.materia).corto || materia(r.materia).nombre)}</td><td>${r.seg}</td><td>×${r.nivel}</td>
        <td>${r.modo === 'practica' ? 'Práctica' : 'Examen'}</td><td><b>${X.fmt(r.total, 1)}</b></td><td class="${r.total >= 60 ? 'apr' : 'rep'}">${X.fmt(r.total / 20, 1)}</td><td>${r.min} min</td>
        <td><button class="btn mini sec" type="button" data-acc="repetir-hist" data-m="${r.materia}" data-g="${r.seg}" data-n="${r.nivel}" data-s="${r.semilla}">Repetir</button></td></tr>`).join('')}</tbody></table></div>`;
  }

  const semillaAzar = () => 1000 + Math.floor(Math.random() * 99000);

  function leerInicio() {
    const o = {
      materia: ($('input[name="materia"]:checked') || {}).value || materias()[0].id,
      seg: Number(($('input[name="seg"]:checked') || {}).value || 1),
      nivel: Number(($('input[name="nivel"]:checked') || {}).value || 1),
      modo: ($('input[name="modo"]:checked') || {}).value || 'examen',
      minutos: Number($('#tiempo').value),
      semilla: parseInt($('#semilla').value, 10),
    };
    if (!(o.semilla > 0)) o.semilla = semillaAzar();
    return o;
  }

  function comenzar(o) {
    store.set(K_PREF, { materia: o.materia, seg: o.seg, nivel: o.nivel, modo: o.modo, minutos: o.minutos });
    const prog = store.get(K_PROG, null);
    const ir = () => { store.del(K_PROG); iniciar(nuevoEstado(o)); };
    if (prog && !prog.entregado && !o.sinPreguntar) confirmar('Tienes un examen en curso. Si empiezas otro, se pierden sus respuestas.', 'Empezar otro', ir);
    else ir();
  }

  function nuevoEstado(o) {
    return { v: 1, materia: o.materia, seg: o.seg, nivel: o.nivel, semilla: o.semilla, modo: o.modo, minutos: o.minutos, inicio: Date.now(), fin: null, resp: {}, rev: {}, comprobados: {}, entregado: false, histId: null };
  }

  // ====================== Examen ======================
  function iniciar(estado) {
    S = estado;
    EX = X.armar(S.materia, S.seg, S.nivel, S.semilla);
    MAPA = {};
    EX.secciones.forEach((s) => s.items.forEach((it) => (MAPA[it.id] = it)));
    pintarExamen();
    restaurar();
    mostrar('examen');
    if (S.entregado) entregar(true); else arrancarReloj();
    guardar();
  }

  function mostrar(cual) {
    $('#inicio').hidden = cual !== 'inicio';
    $('#examen').hidden = cual !== 'examen';
    $('#barra').hidden = cual !== 'examen';
    if (cual === 'inicio') { pararReloj(); pintarInicio(); }
    window.scrollTo(0, 0);
  }

  function pintarExamen() {
    let html = `<div class="cab-examen"><div><h2>${esc(EX.nombreMateria)}</h2><p>Seguimiento ${EX.seg} · Unidades ${EX.unidades.join(' y ')}${EX.secciones.some((s) => s.id === 'ABP') ? ' y cierre ABP' : ''} · ${NIVELES[S.nivel].titulo} · semilla ${S.semilla}</p></div>
      <p class="aviso-datos">${Object.keys(MAPA).length} preguntas, 100 puntos. Las preguntas cambian con cada semilla; el examen real puede plantear otras.</p></div>`;
    let n = 0;
    for (const s of EX.secciones) {
      html += `<section class="seccion" id="${s.id}"><h3>${esc(s.titulo)} <span class="pts-des">${ptsTxt(s.puntos)}</span></h3>${s.desc ? `<p class="desc-sec">${esc(s.desc)}</p>` : ''}`;
      for (const it of s.items) { n++; html += pintarItem(it, n); }
      html += '</section>';
    }
    $('#contenido').innerHTML = html;
    $('#barra-info').textContent = `${materia(S.materia).corto || EX.nombreMateria} · Seg. ${S.seg} · ×${S.nivel} · ${S.modo === 'practica' ? 'práctica' : 'examen'}`;
    $('#indice').innerHTML = EX.secciones.map((s) => `<a href="#${s.id}">${s.id === 'ABP' ? 'ABP' : 'U' + s.id.slice(1)}</a>`).join('');
    $('#btn-formulario').hidden = !EX.formulario.length;
    $('#formulario-lista').innerHTML = EX.formulario.map((l) => `<li>${l}</li>`).join('');
    $('#resumen').hidden = true; $('#resumen').innerHTML = '';
    $('#btn-entregar').hidden = false;
    $('.fin-examen').hidden = false;
    $('#btn-entregar').textContent = S.modo === 'practica' ? 'Terminar' : 'Entregar';
  }

  function pintarItem(it, num) {
    const nm = 'n-' + it.id;
    let r = '';
    if (it.tipo === 'num') r = `<div class="campo-num"><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Respuesta ${num}" placeholder="valor"><span class="unidad">${esc(it.unidad || '')}</span></div>`;
    else if (it.tipo === 'opc') r = `<div class="opciones ${it.vf ? 'vf' : ''}">${it.opciones.map((o, i) => `<label class="op" data-i="${i}"><input type="radio" name="${nm}" value="${i}"><span>${o}</span></label>`).join('')}</div>`;
    else if (it.tipo === 'multi') r = `<p class="ayuda-multi">Puede haber varias correctas; cada opción mal marcada descuenta.</p><div class="opciones">${it.opciones.map((o, i) => `<label class="op" data-i="${i}"><input type="checkbox" value="${i}"><span>${o}</span></label>`).join('')}</div>`;
    else if (it.tipo === 'tabla') r = pintarTabla(it);
    else if (it.tipo === 'texto') r = `<textarea rows="7" aria-label="Respuesta ${num}" placeholder="Escriba aquí (máximo ${it.limite} palabras)"></textarea><div class="contador"><span class="n">0</span> / ${it.limite} palabras</div>`;
    const ctx = it.ctx ? `<div class="ctx">${it.ctx}</div>` : it.ctxRef ? '<p class="ctx-ref">Responda con base en el texto anterior.</p>' : '';
    const comprobar = S.modo === 'practica' ? '<div class="acciones-item"><button type="button" class="btn sec mini" data-accion="comprobar">Comprobar</button></div>' : '';
    return `${ctx}<div class="item" data-id="${it.id}" data-tipo="${it.tipo}"><div class="item-cab"><span class="item-num">Pregunta ${num}</span><span class="item-pts">${ptsTxt(it.puntos)}</span></div>
      <div class="enun">${it.enun}</div><div class="resp">${r}</div>${comprobar}<div class="fb" hidden></div></div>`;
  }

  function pintarTabla(it) {
    const largas = it.columnas.map((c) => c.opciones.some((o) => String(o).length > 30));
    const LET = 'abcdefghijklmnopqrstuvwxyz';
    let ley = '';
    it.columnas.forEach((c, j) => { if (largas[j]) ley += `<div class="leyenda"><b>${esc(c.titulo)}</b><ol type="a">${c.opciones.map((o) => `<li>${o}</li>`).join('')}</ol></div>`; });
    const sel = (r, j) => { const c = it.columnas[j]; return `<select data-r="${r}" data-c="${j}" aria-label="${esc(c.titulo)}"><option value="">—</option>${c.opciones.map((o, k) => `<option value="${k}">${largas[j] ? LET[k] + ') ' + esc(recortar(String(o).replace(/<[^>]+>/g, ''), 42)) : esc(String(o).replace(/<[^>]+>/g, ''))}</option>`).join('')}</select>`; };
    return `${ley}<div class="tabla-scroll"><table class="t-resp"><thead><tr><th>${it.orden ? 'Paso' : ''}</th>${it.columnas.map((c) => `<th>${esc(c.titulo)}</th>`).join('')}</tr></thead><tbody>
      ${it.filas.map((f, r) => `<tr><th>${f.etiqueta}</th>${it.columnas.map((c, j) => `<td>${sel(r, j)}<div class="corr"></div></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  const itemEl = (id) => $(`.item[data-id="${id}"]`);

  function contar(it, el) {
    const n = X.palabras($('textarea', el).value), c = $('.contador', el);
    $('.n', c).textContent = n; c.classList.toggle('exceso', n > it.limite);
  }

  function leer(it, el) {
    switch (it.tipo) {
      case 'num': return $('input', el).value;
      case 'opc': { const r = $('input:checked', el); return r ? Number(r.value) : null; }
      case 'multi': return $$('input:checked', el).map((i) => Number(i.value));
      case 'tabla': return it.filas.map((f, r) => it.columnas.map((c, j) => { const v = $(`select[data-r="${r}"][data-c="${j}"]`, el).value; return v === '' ? -1 : Number(v); }));
      case 'texto': return $('textarea', el).value;
    }
    return null;
  }

  function escribir(it, el, v) {
    if (v === undefined || v === null) return;
    switch (it.tipo) {
      case 'num': $('input', el).value = v; break;
      case 'opc': { const r = $(`input[value="${v}"]`, el); if (r) r.checked = true; break; }
      case 'multi': $$('input', el).forEach((i) => (i.checked = v.includes(Number(i.value)))); break;
      case 'tabla': v.forEach((fila, r) => fila.forEach((x, j) => { const s = $(`select[data-r="${r}"][data-c="${j}"]`, el); if (s) s.value = x >= 0 ? String(x) : ''; })); break;
      case 'texto': $('textarea', el).value = v; contar(it, el); break;
    }
  }

  function completa(it, v) {
    if (v === undefined || v === null) return false;
    switch (it.tipo) {
      case 'num': return String(v).trim() !== '';
      case 'opc': return true;
      case 'multi': return v.length > 0;
      case 'tabla': return v.every((f) => f.every((x) => x >= 0));
      case 'texto': return X.palabras(v) > 0;
    }
    return false;
  }

  function bloquearItem(el) {
    $$('input, select, textarea', el).forEach((i) => { if (i.dataset.rub === undefined) i.disabled = true; });
    const b = $('[data-accion="comprobar"]', el); if (b) b.hidden = true;
  }

  function restaurar() {
    for (const it of Object.values(MAPA)) { const el = itemEl(it.id); escribir(it, el, S.resp[it.id]); el.classList.toggle('respondida', completa(it, S.resp[it.id])); }
    if (S.modo === 'practica' && !S.entregado) for (const id of Object.keys(S.comprobados || {})) if (MAPA[id]) { retro(MAPA[id], itemEl(id), calificarItem(MAPA[id])); bloquearItem(itemEl(id)); }
    progreso();
  }

  function progreso() {
    const items = Object.values(MAPA), n = items.filter((it) => completa(it, S.resp[it.id])).length;
    $('#barra-prog').textContent = `${n}/${items.length}`;
    $('#barra-prog-bar').style.width = (100 * n) / items.length + '%';
    return { n, total: items.length };
  }

  function guardar() { if (S) store.set(K_PROG, S); }
  function guardarPronto() { clearTimeout(tGuardar); tGuardar = setTimeout(guardar, 400); }

  function alCambiar(e) {
    const t = e.target, el = t.closest('.item');
    if (!el || !S) return;
    const it = MAPA[el.dataset.id];
    if (t.dataset.rub !== undefined) {
      S.rev[it.id] = $$('[data-rub]', el).map((c) => c.checked);
      const c = calificarItem(it);
      $('.fb-cab b', el).textContent = `${fmtPts(c.pts)} / ${ptsTxt(c.max)}`;
      el.classList.remove('bien', 'mal', 'parcial', 'vacio'); el.classList.add(c.estado);
      if (S.entregado) { pintarResumen(); actualizarHistorial(); }
      guardar(); return;
    }
    if (S.entregado || S.comprobados[it.id]) return;
    if (it.tipo === 'texto') contar(it, el);
    S.resp[it.id] = leer(it, el);
    el.classList.toggle('respondida', completa(it, S.resp[it.id]));
    progreso();
    guardarPronto();
  }

  const calificarItem = (it) => X.calificar(it, S.resp[it.id], { revision: S.rev[it.id] });

  function limpiarMarcas(el) {
    $$('.op-ok, .op-mal, .op-falta', el).forEach((o) => o.classList.remove('op-ok', 'op-mal', 'op-falta'));
    $$('td.ok, td.no', el).forEach((o) => o.classList.remove('ok', 'no'));
    $$('.corr', el).forEach((c) => (c.innerHTML = ''));
  }

  function marcarOps(el, sel, cor) {
    $$('.op', el).forEach((o) => {
      const i = Number(o.dataset.i), s = sel.includes(i), c = cor.includes(i);
      if (c && s) o.classList.add('op-ok'); else if (c) o.classList.add('op-falta'); else if (s) o.classList.add('op-mal');
    });
  }

  function retro(it, el, c) {
    const fb = $('.fb', el), v = S.resp[it.id];
    el.classList.remove('bien', 'mal', 'parcial', 'vacio');
    el.classList.add(c.estado);
    limpiarMarcas(el);
    const icon = { bien: '✓', parcial: '◐', mal: '✗', vacio: '○' }[c.estado];
    let h = `<div class="fb-cab"><span class="ico">${icon}</span><b>${fmtPts(c.pts)} / ${ptsTxt(c.max)}</b>${c.estado === 'vacio' ? '<span class="sin-resp">Sin responder</span>' : ''}</div>`;
    if (it.tipo === 'num') h += `<p>Tu respuesta: <b>${esc(v || '—')}</b> ${esc(it.unidad || '')} · ${c.detalle}${it.alternos && it.alternos.length ? ' <small>(por redondeo también se acepta ' + it.alternos.map((a) => X.fmtN(a)).join(' o ') + ')</small>' : ''}</p>`;
    else if (it.tipo === 'opc') marcarOps(el, v === null || v === undefined ? [] : [v], [it.correcta]);
    else if (it.tipo === 'multi') marcarOps(el, v || [], it.correctas);
    else if (it.tipo === 'tabla') {
      it.filas.forEach((f, r) => it.columnas.forEach((col, j) => {
        const td = $(`select[data-r="${r}"][data-c="${j}"]`, el).parentElement, ok = c.marcas[r][j];
        td.classList.add(ok ? 'ok' : 'no');
        if (!ok) $('.corr', td).innerHTML = '→ ' + f.resp[j].map((k) => col.opciones[k]).join(' o ');
      }));
    } else if (it.tipo === 'texto') {
      const tot = it.rubrica.reduce((a, r) => a + r.pts, 0);
      h += `<p class="sub">Autoevaluación con rúbrica · ${c.palabras} palabras${c.exceso ? ' · <b class="mal-t">pasa el límite: el puntaje se reduce a la mitad</b>' : ''}. Las casillas vienen marcadas según las ideas detectadas; ajústalas comparando con la respuesta modelo.</p>
        <ul class="rubrica">${it.rubrica.map((r, k) => `<li><label><input type="checkbox" data-rub="${k}" ${c.marcas[k] ? 'checked' : ''}> ${esc(r.crit)} <span class="peso">${Math.round((r.pts * 100) / tot)} %</span></label></li>`).join('')}</ul>`;
    }
    const solHtml = it.tipo === 'texto' ? `<p><b>Respuesta modelo:</b> ${esc(it.modelo)}</p>` : it.sol || '';
    if (solHtml) h += `<details class="sol"${c.estado !== 'bien' ? ' open' : ''}><summary>${it.tipo === 'texto' ? 'Respuesta modelo' : 'Explicación'}</summary>${solHtml}</details>`;
    fb.innerHTML = h;
    fb.hidden = false;
  }

  // ====================== Entrega y resultados ======================
  function pedirEntrega() {
    const { n, total } = progreso(), falt = total - n;
    confirmar(`<b>${S.modo === 'practica' ? '¿Terminar la práctica y calificar?' : '¿Entregar el examen?'}</b><br>Respondiste ${n} de ${total} preguntas${falt ? `; ${falt} quedan incompletas y valen 0` : ''}. Después de entregar no podrás cambiar las respuestas.`, 'Entregar y calificar', () => entregar(false));
  }

  function entregar(restaurando) {
    S.entregado = true;
    if (!S.fin) S.fin = Date.now();
    pararReloj(); pintarReloj();
    $$('#contenido input, #contenido select, #contenido textarea').forEach((i) => { if (i.dataset.rub === undefined) i.disabled = true; });
    $$('[data-accion="comprobar"]').forEach((b) => (b.hidden = true));
    for (const it of Object.values(MAPA)) retro(it, itemEl(it.id), calificarItem(it));
    $('#btn-entregar').hidden = true;
    $('.fin-examen').hidden = true;
    pintarResumen();
    if (!restaurando) { registrarHistorial(); window.scrollTo(0, 0); }
    guardar();
  }

  const resultado = () => X.calificarExamen(EX, S.resp, S.rev);

  function pintarResumen() {
    const res = resultado(), nota = res.total / 20;
    const usado = Math.max(1, Math.round(((S.fin || Date.now()) - S.inicio) / 60000));
    $('#resumen').innerHTML = `<div class="res-cab"><div class="res-total"><span class="res-pts">${X.fmt(res.total, 1)}</span><span class="res-de">/ 100</span></div>
        <div class="res-nota ${nota >= 3 ? 'apr' : 'rep'}"><b>Nota ${X.fmt(nota, 1)}</b> / 5,0<small>${nota >= 3 ? 'Aprobado' : 'No aprobado'} · ${usado} min · ${esc(EX.nombreMateria)} · seguimiento ${EX.seg} · ${NIVELES[S.nivel].titulo}</small></div></div>
      <div class="res-barras">${res.secciones.map((d) => `<a class="res-fila" href="#${d.id}"><span class="res-n">${esc(d.titulo)}</span><span class="res-bar"><i style="width:${(100 * d.pts) / d.max}%"></i></span><span class="res-v">${X.fmt(d.pts, 1)} / ${fmtPts(d.max)}</span></a>`).join('')}</div>
      <p class="nota-rub">Debajo de cada pregunta está la corrección con su explicación. Las respuestas abiertas se califican con una rúbrica: revisa sus casillas y la nota se actualiza sola.${materia(EX.materia).simulador ? ` Para repasar los cálculos, abre el <a href="${materia(EX.materia).simulador}" target="_blank" rel="noopener">simulador de ${esc((materia(EX.materia).corto || EX.nombreMateria).toLowerCase())} ↗</a>.` : ''}</p>
      <div class="res-acc"><button class="btn" type="button" data-acc="nuevo">Otro examen igual (nueva semilla)</button>${S.nivel < 3 ? `<button class="btn" type="button" data-acc="subir">Probar el nivel ×${S.nivel + 1}</button>` : ''}${S.seg < 3 ? `<button class="btn sec" type="button" data-acc="siguiente">Seguimiento ${S.seg + 1}</button>` : ''}<button class="btn sec" type="button" data-acc="repetir">Repetir esta semilla</button><button class="btn sec" type="button" data-acc="inicio">Cambiar materia</button><button class="btn sec" type="button" data-acc="imprimir">Imprimir o guardar PDF</button></div>`;
    $('#resumen').hidden = false;
  }

  function registrarHistorial() {
    const h = store.get(K_HIST, []), res = resultado();
    S.histId = 'h' + Date.now();
    h.push({ id: S.histId, fecha: Date.now(), materia: S.materia, seg: S.seg, nivel: S.nivel, semilla: S.semilla, modo: S.modo, total: res.total, min: Math.max(1, Math.round((S.fin - S.inicio) / 60000)) });
    store.set(K_HIST, h.slice(-150));
  }
  function actualizarHistorial() {
    const h = store.get(K_HIST, []), r = h.find((x) => x.id === S.histId);
    if (r) { r.total = resultado().total; store.set(K_HIST, h); }
  }

  // ====================== Reloj ======================
  function arrancarReloj() { pararReloj(); pintarReloj(); reloj = setInterval(pintarReloj, 1000); }
  function pararReloj() { if (reloj) clearInterval(reloj); reloj = null; }
  function pintarReloj() {
    if (!S) return;
    const el = $('#reloj'), trans = ((S.fin || Date.now()) - S.inicio) / 1000;
    if (S.minutos > 0) {
      const rest = S.minutos * 60 - trans;
      if (rest <= 0 && !S.entregado) { el.textContent = '00:00'; entregar(false); avisar('Se acabó el tiempo: el examen se entregó y calificó automáticamente.'); return; }
      el.textContent = mmss(Math.max(0, rest)); el.title = 'Tiempo restante';
      el.classList.toggle('poco', rest < 300 && !S.entregado);
    } else { el.textContent = mmss(trans); el.title = 'Tiempo transcurrido'; }
  }

  // ====================== Utilidades de interfaz ======================
  function confirmar(html, okTxt, cb) {
    $('#modal-texto').innerHTML = html; $('#modal-ok').textContent = okTxt; $('#modal').hidden = false;
    $('#modal-ok').onclick = () => { $('#modal').hidden = true; cb(); };
    $('#modal-cancel').onclick = () => { $('#modal').hidden = true; };
  }
  function avisar(txt) {
    const t = $('#toast'); t.textContent = txt; t.hidden = false;
    clearTimeout(avisar.t); avisar.t = setTimeout(() => (t.hidden = true), 6000);
  }

  // ====================== Autoprueba ======================
  function autoprueba(q) {
    store.del(K_PROG);
    iniciar(nuevoEstado({ materia: q.get('materia') || 'bioetica', seg: Number(q.get('seg') || 1), nivel: Number(q.get('nivel') || 1), semilla: Number(q.get('semilla') || 1), modo: q.get('modo') || 'examen', minutos: 0 }));
    const tipo = q.get('autotest');
    if (tipo === '1' || tipo === '2') {
      const R = X.respuestasCorrectas(EX);
      if (tipo === '2') for (const it of Object.values(MAPA)) {
        if (it.tipo === 'num') R[it.id] = '1';
        else if (it.tipo === 'opc') R[it.id] = (it.correcta + 1) % it.opciones.length;
        else if (it.tipo === 'multi') R[it.id] = [0, 1];
        else if (it.tipo === 'tabla') R[it.id] = it.filas.map(() => it.columnas.map(() => 0));
        else if (it.tipo === 'texto') R[it.id] = 'Respuesta breve sin desarrollar el caso.';
      }
      for (const it of Object.values(MAPA)) { escribir(it, itemEl(it.id), R[it.id]); S.resp[it.id] = leer(it, itemEl(it.id)); itemEl(it.id).classList.toggle('respondida', completa(it, S.resp[it.id])); }
      progreso();
    }
    if (q.get('comprobar') === '1') $$('[data-accion="comprobar"]').forEach((b) => b.click());
    if (q.get('entregar') !== '0') entregar(true);
    const res = resultado();
    document.title = `AUTOTEST ${res.total}/${res.max}`;
    document.body.dataset.autotest = String(res.total);
    store.del(K_PROG);
  }

  // ====================== Eventos ======================
  function eventos() {
    $('#contenido').addEventListener('input', alCambiar);
    $('#contenido').addEventListener('change', alCambiar);
    $('#contenido').addEventListener('click', (e) => {
      const b = e.target.closest('[data-accion="comprobar"]'); if (!b) return;
      const el = b.closest('.item'), it = MAPA[el.dataset.id];
      S.resp[it.id] = leer(it, el);
      retro(it, el, calificarItem(it));
      S.comprobados[it.id] = true; bloquearItem(el); progreso(); guardar();
    });
    $('#materias').addEventListener('change', () => pintarSeguimientos(Number(($('input[name="seg"]:checked') || {}).value || 1)));
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-acc]'); if (!b) return;
      const a = b.dataset.acc;
      if (a === 'comenzar') comenzar(leerInicio());
      else if (a === 'azar') $('#semilla').value = semillaAzar();
      else if (a === 'continuar') iniciar(store.get(K_PROG));
      else if (a === 'descartar') { store.del(K_PROG); pintarInicio(); }
      else if (a === 'repetir-hist') comenzar(Object.assign(leerInicio(), { materia: b.dataset.m, seg: Number(b.dataset.g), nivel: Number(b.dataset.n), semilla: Number(b.dataset.s) }));
      else if (a === 'nuevo') comenzar(Object.assign({}, S, { semilla: semillaAzar(), sinPreguntar: true }));
      else if (a === 'subir') comenzar(Object.assign({}, S, { nivel: S.nivel + 1, semilla: semillaAzar(), sinPreguntar: true }));
      else if (a === 'siguiente') comenzar(Object.assign({}, S, { seg: S.seg + 1, semilla: semillaAzar(), sinPreguntar: true }));
      else if (a === 'repetir') comenzar(Object.assign({}, S, { sinPreguntar: true }));
      else if (a === 'inicio') { if (S && S.entregado) store.del(K_PROG); mostrar('inicio'); }
      else if (a === 'salir') { guardar(); mostrar('inicio'); }
      else if (a === 'imprimir') window.print();
      else if (a === 'formulario') $('#formulario').hidden = !$('#formulario').hidden;
      else if (a === 'cerrar-form') $('#formulario').hidden = true;
      else if (a === 'entregar') pedirEntrega();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#modal').hidden = true; $('#formulario').hidden = true; } });
  }

  function arrancar() {
    eventos();
    const q = new URLSearchParams(location.search);
    if (q.get('autotest') !== null) { autoprueba(q); return; }
    mostrar('inicio'); // pinta el inicio con las preferencias; lo que diga la dirección va después y manda
    if (q.get('materia') && materia(q.get('materia'))) { $(`input[name="materia"][value="${q.get('materia')}"]`).checked = true; pintarSeguimientos(Number(q.get('seg') || 1)); }
    if (q.get('nivel')) { const r = $(`input[name="nivel"][value="${Number(q.get('nivel'))}"]`); if (r) r.checked = true; }
    if (q.get('semilla')) $('#semilla').value = Number(q.get('semilla')) || semillaAzar();
    if (q.get('modo') === 'practica') $('input[name="modo"][value="practica"]').checked = true;
    if (q.get('ver') === '1') { store.del(K_PROG); comenzar(Object.assign(leerInicio(), { sinPreguntar: true })); }
  }
  arrancar();
})();
