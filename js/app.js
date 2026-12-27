/* Interfaz de los simuladores: inicio, examen, práctica, calificación e historial. Sin dependencias.
   El motor (motor.js) arma y califica; aquí solo se pinta y se guarda. */
(function () {
  'use strict';
  const SIM = window.SIM, X = SIM.motor;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (t) => String(t === undefined || t === null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plano = (t) => String(t).replace(/<[^>]+>/g, '');
  const ico = (n) => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const fmtPts = (x) => { const d = Math.round(x * 10); return X.fmt(d / 10, d % 10 === 0 ? 0 : 1); };
  const ptsTxt = (x) => fmtPts(x) + (Math.abs(x - 1) < 0.05 ? ' punto' : ' puntos');
  const cuantas = (n, uno, varias) => `${n} ${n === 1 ? uno : varias}`;
  const mmss = (s) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  // La nota sale con un decimal; una nota menor que 3 nunca se muestra como 3,0.
  const nota = (total) => X.fmt(total < 60 ? Math.min(2.9, total / 20) : total / 20, 1);
  const enMarco = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();

  const K_PROG = 'sim2-progreso-v1', K_HIST = 'sim2-historial-v1', K_PREF = 'sim2-preferencias-v1';
  const memoria = {}; // respaldo cuando el navegador no deja guardar (modo privado estricto, marcos aislados)
  const store = {
    get(k, d) { let v = null; try { v = localStorage.getItem(k); } catch (e) { v = memoria[k]; } try { return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { const t = JSON.stringify(v); try { localStorage.setItem(k, t); } catch (e) { memoria[k] = t; } },
    del(k) { delete memoria[k]; try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } },
  };
  const pref = (cambios) => { const p = Object.assign({}, store.get(K_PREF, {}), cambios); if (cambios) store.set(K_PREF, p); return p; };

  const NIVELES = {
    1: { corto: 'Base', desc: 'Como un seguimiento normal: predominan preguntas básicas e intermedias.' },
    2: { corto: 'Doble', desc: 'Más análisis de casos y cálculos de varios pasos; menos preguntas de memoria.' },
    3: { corto: 'Triple', desc: 'Predominan los casos complejos, los cálculos largos y las preguntas de integración.' },
  };
  const MODOS = {
    examen: { boton: 'Empezar examen', minutos: 90, desc: 'Respondes todo y ves la nota al entregar.' },
    practica: { boton: 'Empezar práctica', minutos: 0, desc: 'Compruebas cada respuesta y lees su explicación.' },
  };
  const ORDEN_MATERIAS = ['bioetica', 'expresion', 'calculo', 'quimica', 'topografia', 'hidrobiologia'];
  const materias = () => SIM.materias.slice().sort((a, b) => ORDEN_MATERIAS.indexOf(a.id) - ORDEN_MATERIAS.indexOf(b.id));
  const materia = (id) => SIM.materias.find((m) => m.id === id);
  const corto = (m) => m.corto || m.nombre;

  // S: lo que se guarda del examen en curso. EX: el examen armado. LISTA: las preguntas en orden, con su lectura.
  let S = null, EX = null, LISTA = [], MAPA = {}, reloj = null, tGuardar = null, filtro = 'todas', avisados = new Set();

  // ====================== Inicio ======================
  const marcada = (n) => ($(`input[name="${n}"]:checked`) || {}).value;
  const semillaAzar = () => 1000 + Math.floor(Math.random() * 99000);
  const historial = () => store.get(K_HIST, []).filter((r) => materia(r.materia));
  const mejorNota = (h, m, g) => h.reduce((a, r) => (r.materia === m && r.seg === g ? Math.max(a, r.total) : a), -1);

  function pintarInicio() {
    const p = pref(), mSel = materia(p.materia) ? p.materia : materias()[2].id, modo = MODOS[p.modo] ? p.modo : 'examen';
    $('#materias').innerHTML = materias().map((m) => `<label class="tile" data-materia="${m.id}"><input type="radio" name="materia" value="${m.id}"><span class="tile-in">${SIM.ilustracion[m.id].replace('<svg ', '<svg class="dibujo" ')}<b>${esc(corto(m))}</b></span><svg class="ico sello-sel" aria-hidden="true"><use href="#i-ok"/></svg></label>`).join('');
    $('#niveles').innerHTML = [1, 2, 3].map((n) => `<label><input type="radio" name="nivel" value="${n}" ${n === (p.nivel || 1) ? 'checked' : ''}><span>×${n} ${NIVELES[n].corto}</span></label>`).join('');
    $(`input[name="modo"][value="${modo}"]`).checked = true;
    // La versión anterior guardaba 90 minutos también para la práctica; ese valor no fue una elección.
    $('#tiempo').value = String(p.minutos !== undefined && (p.v >= 2 || modo === 'examen') ? p.minutos : MODOS[modo].minutos);
    if ($('#tiempo').selectedIndex < 0) $('#tiempo').value = String(MODOS[modo].minutos);
    $('#semilla').value = semillaAzar();
    elegirMateria(mSel, p.seg || 1);
    pintarEnCurso(); pintarAvance();
  }

  function pintarEnCurso() {
    const prog = store.get(K_PROG, null), caja = $('#en-curso');
    caja.hidden = !(prog && !prog.entregado && materia(prog.materia));
    if (caja.hidden) return;
    const n = Object.keys(prog.resp || {}).length, quedan = prog.minutos > 0 ? Math.ceil(prog.minutos - (Date.now() - prog.inicio) / 60000) : null;
    caja.innerHTML = `<p><b>Tienes ${prog.modo === 'practica' ? 'una práctica' : 'un examen'} a medias.</b> ${esc(corto(materia(prog.materia)))}, seguimiento ${prog.seg}, nivel ×${prog.nivel}: ${n ? cuantas(n, 'respuesta guardada', 'respuestas guardadas') : 'sin respuestas todavía'}${quedan === null ? '' : quedan > 0 ? ` y ${cuantas(quedan, 'minuto', 'minutos')} por delante` : ' y el tiempo ya se acabó'}.</p>
      <button class="btn-texto" data-acc="descartar" type="button">Descartar</button><button class="btn" data-acc="continuar" type="button">${quedan !== null && quedan <= 0 ? 'Ver resultado' : 'Continuar'}</button>`;
  }

  function elegirMateria(id, seg, mover) {
    const m = materia(id), pos = materias().findIndex((x) => x.id === id), panel = $('#panel');
    const antes = getComputedStyle(document.body).getPropertyValue('--agua');
    $(`input[name="materia"][value="${id}"]`).checked = true;
    $$('.tile').forEach((t) => t.classList.toggle('sel', t.dataset.materia === id));
    document.body.dataset.materia = id;
    panel.dataset.pos = pos;
    if (mover) { // el color de la materia baja desde su tarjeta
      const t = $('.tile.sel').getBoundingClientRect(), r = panel.getBoundingClientRect();
      panel.style.setProperty('--antes', antes); panel.style.setProperty('--x', `${t.left + t.width / 2 - r.left}px`);
      panel.classList.remove('vierte'); void panel.offsetWidth; panel.classList.add('vierte');
    }
    $('#panel-titulo').textContent = m.nombre;
    const h = historial();
    $('#seguimientos').innerHTML = [1, 2, 3].map((g) => {
      const mejor = mejorNota(h, id, g);
      return `<label class="seg"><input type="radio" name="seg" value="${g}" ${g === Number(seg) ? 'checked' : ''}><span><span class="seg-n">${g}</span><span class="seg-t">${esc(m.unidades[2 * g - 2].titulo)}<br>${esc(m.unidades[2 * g - 1].titulo)}<small>Unidades ${2 * g - 1} y ${2 * g}${g === 3 && m.abp ? ', más el cierre ABP' : ''}${mejor >= 0 ? `. Tu mejor nota: ${nota(mejor)}` : ''}</small></span></span></label>`;
    }).join('');
    if (!marcada('seg')) $('input[name="seg"]').checked = true;
    const e = $('#enlace-sim'); e.hidden = !m.simulador;
    if (m.simulador) e.innerHTML = `<a href="${m.simulador}" target="_blank" rel="noopener">Simulador de ${esc(corto(m).toLowerCase())}${ico('ext')}</a><br>Para repasar las mismas unidades con escenas y retos de cálculo.`;
    pintarArranque();
  }

  function leerInicio() {
    const o = { materia: marcada('materia') || materias()[0].id, seg: Number(marcada('seg') || 1), nivel: Number(marcada('nivel') || 1), modo: marcada('modo') || 'examen', minutos: Number($('#tiempo').value), semilla: parseInt($('#semilla').value, 10) };
    if (!(o.semilla > 0)) o.semilla = semillaAzar();
    return o;
  }

  function pintarArranque() {
    const o = leerInicio(), n = X.armar(o.materia, o.seg, o.nivel, o.semilla).secciones.reduce((a, s) => a + s.items.length, 0);
    $('#nivel-desc').textContent = NIVELES[o.nivel].desc;
    $('#modo-desc').textContent = MODOS[o.modo].desc;
    $('#mas-txt').textContent = `${o.minutos ? o.minutos + ' minutos' : 'Sin límite de tiempo'}, examen número ${o.semilla}`;
    $('#arranque-txt').textContent = MODOS[o.modo].boton;
    $('#arranque-det').textContent = `${corto(materia(o.materia))}, seguimiento ${o.seg}, ${n} preguntas`;
  }

  function pintarAvance() {
    const h = historial();
    $('#tanques').innerHTML = materias().map((m) => `<div class="tq" data-materia="${m.id}"><h3>${esc(corto(m))}</h3><div class="tq-fila">${[1, 2, 3].map((g) => {
      const t = mejorNota(h, m.id, g);
      return `<button class="tanque" type="button" data-acc="ir-seg" data-m="${m.id}" data-g="${g}" aria-label="${esc(corto(m))}, seguimiento ${g}: ${t >= 0 ? 'mejor nota ' + nota(t) : 'sin presentar'}. Escoger"><span class="vaso">${t >= 0 ? `<i style="--f:${t / 100}"></i>` : ''}</span><span class="tq-n">${g}</span>${t >= 0 ? `<span class="tq-nota">${nota(t)}</span>` : ''}</button>`;
    }).join('')}</div></div>`).join('');
    const fila = (r) => `<li><b>${nota(r.total)}</b><span>${esc(corto(materia(r.materia)))}<span class="largo">, seguimiento</span> ${r.seg}<small>${esc(new Date(r.fecha).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }))}, ${r.modo === 'practica' ? 'práctica' : 'examen'} ×${r.nivel}<span class="largo">, ${r.min} min</span></small></span><button class="btn-texto" type="button" data-acc="repetir-hist" data-m="${r.materia}" data-g="${r.seg}" data-n="${r.nivel}" data-s="${r.semilla}">Repetir</button></li>`;
    const xs = h.slice().reverse();
    $('#historial').innerHTML = xs.length ? `<h3 class="hist-t">Últimos resultados</h3><ul class="hist">${xs.slice(0, 5).map(fila).join('')}</ul>${xs.length > 5 ? `<details class="sol"><summary>Ver los ${xs.length - 5} anteriores</summary><ul class="hist">${xs.slice(5, 60).map(fila).join('')}</ul></details>` : ''}` : '<p class="intro">Todavía no hay notas en este navegador. La primera aparece cuando entregues un examen o termines una práctica.</p>';
  }

  function comenzar(o) {
    if (!o.solo) pref({ v: 2, materia: o.materia, seg: o.seg, nivel: o.nivel, modo: o.modo, minutos: o.minutos });
    const prog = store.get(K_PROG, null);
    const ir = () => { store.del(K_PROG); iniciar(nuevoEstado(o)); };
    if (prog && !prog.entregado && !o.sinPreguntar) confirmar('Tienes un examen a medias. Si empiezas otro, se borran sus respuestas.', 'Empezar otro', ir);
    else ir();
  }

  function nuevoEstado(o) {
    return { v: 1, materia: o.materia, seg: o.seg, nivel: o.nivel, semilla: o.semilla, modo: o.modo, minutos: o.minutos, inicio: Date.now(), fin: null, resp: {}, rev: {}, comprobados: {}, marcadas: {}, actual: null, solo: o.solo || null, origen: o.origen || null, entregado: false, histId: null };
  }

  // ====================== Examen ======================
  const practica = () => S.modo === 'practica';
  const itemEl = (id) => document.getElementById('p-' + id);
  const parte = (id) => LISTA.findIndex((p) => p.it.id === id);

  function iniciar(estado) {
    S = estado;
    for (const k of ['resp', 'rev', 'comprobados', 'marcadas']) S[k] = S[k] || {}; // los exámenes guardados antes no traen «marcadas»
    EX = X.armar(S.materia, S.seg, S.nivel, S.semilla);
    LISTA = []; MAPA = {}; avisados = new Set();
    for (const sec of EX.secciones) {
      let ctx = null;
      for (const it of sec.items) {
        if (it.ctx) ctx = it.ctx; else if (!it.ctxRef) ctx = null; // las preguntas de un grupo comparten la lectura
        if (S.solo && !S.solo.includes(it.id)) continue;
        LISTA.push({ it, sec, ctx, n: LISTA.length + 1 }); MAPA[it.id] = it;
      }
    }
    if (!MAPA[S.actual]) S.actual = LISTA[0].it.id;
    filtro = 'todas';
    document.body.dataset.materia = S.materia;
    pintarExamen(); restaurar();
    mostrar('examen');
    try { if (!(history.state && history.state.sim)) history.pushState({ sim: 'examen' }, ''); } catch (e) { /* marco sin historial */ }
    if (S.entregado) entregar(true); else { arrancarReloj(); if (S && !S.entregado) ir(S.actual); }
    guardar();
  }

  function mostrar(cual) {
    document.body.dataset.pantalla = cual;
    $('#inicio').hidden = cual !== 'inicio';
    $('#examen').hidden = cual === 'inicio';
    $('#revision').hidden = cual !== 'revision';
    $('#contenido').hidden = cual === 'revision';
    $('#resumen').hidden = cual !== 'resultado';
    $('#nav-preg').hidden = cual !== 'examen';
    $('[data-acc="salir"]').textContent = cual === 'resultado' ? 'Inicio' : 'Salir';
    $('#formulario').hidden = true; cerrarMapa();
    if (cual === 'inicio') { pararReloj(); pintarInicio(); document.title = 'Simuladores de seguimientos'; } else document.title = `${corto(materia(S.materia))}, seguimiento ${S.seg}`;
    aplicarVista();
    window.scrollTo(0, 0);
  }

  const enLista = () => document.body.dataset.pantalla === 'resultado' || pref().vista === 'lista';
  function aplicarVista() {
    const lista = enLista(), ex = $('#examen');
    ex.classList.toggle('lista', lista); ex.classList.toggle('una', !lista);
    if (S) botonesNav();
  }

  function pintarExamen() {
    let html = '', sec = null, antes = null;
    for (const p of LISTA) {
      if (p.sec !== sec) {
        if (sec) html += '</section>';
        sec = p.sec; antes = null;
        html += `<section class="unidad" id="${sec.id}"><h2>${esc(sec.titulo)}</h2><p>${ptsTxt(sec.puntos)}${sec.desc ? '. ' + esc(sec.desc) : ''}</p>`;
      }
      html += pintarItem(p, p.ctx && p.ctx === antes);
      antes = p.ctx;
    }
    $('#contenido').innerHTML = html + '</section>';
    $$('#contenido table.dato').forEach((t) => { const d = document.createElement('div'); d.className = 'tabla-scroll'; t.replaceWith(d); d.append(t); });
    $('#barra-info').innerHTML = `${esc(corto(materia(S.materia)))}<span class="largo">, seguimiento</span> ${S.seg}<span class="largo">, nivel ×${S.nivel}${S.solo ? ', repaso' : practica() ? ', práctica' : ''}</span>`;
    $('#formulario-lista').innerHTML = EX.formulario.map((l) => `<li>${l}</li>`).join('');
    $('#resumen').innerHTML = '';
    pintarMapa();
  }

  function pintarItem(p, repetida) {
    const { it, n, ctx } = p, nm = 'n-' + it.id, rot = `aria-labelledby="e-${it.id}"`;
    const marca = '<span class="marca-op"></span>', est = '<span class="op-e"></span>';
    let r = '';
    if (it.tipo === 'num') r = `<div class="campo"><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" enterkeyhint="done" ${rot} placeholder="Tu respuesta">${it.unidad ? `<span class="unidad-n">${esc(it.unidad)}</span>` : ''}</div>
      <div class="teclas"><button type="button" class="btn-tono" data-accion="signo" aria-label="Cambiar el signo">+/−</button><button type="button" class="btn-tono" data-accion="exp" aria-label="Escribir una potencia de diez">×10ⁿ</button></div>`;
    else if (it.tipo === 'opc') r = `<div class="ops ${it.vf ? 'vf' : ''}" role="radiogroup" ${rot}>${it.opciones.map((o, i) => `<label class="op" data-i="${i}"><input type="radio" name="${nm}" value="${i}">${marca}<span class="op-t">${o}</span>${est}</label>`).join('')}</div>`;
    else if (it.tipo === 'multi') r = `<p class="ayuda">Puede haber varias correctas. Cada opción mal marcada descuenta.</p><div class="ops varias" role="group" ${rot}>${it.opciones.map((o, i) => `<label class="op" data-i="${i}"><input type="checkbox" value="${i}">${marca}<span class="op-t">${o}</span>${est}</label>`).join('')}</div>`;
    else if (it.tipo === 'tabla') r = pintarTabla(it);
    else if (it.tipo === 'texto') r = `<textarea rows="7" ${rot} placeholder="Escribe aquí tu respuesta"></textarea><p class="contador"></p>`;
    return `<article class="item ${ctx ? 'con-ctx' : ''}" id="p-${it.id}" data-id="${it.id}">${ctx ? `<div class="ctx ${repetida ? 'rep' : ''}"><button type="button" class="btn-texto ctx-b" data-accion="lectura" aria-expanded="false">Volver a leer el texto${ico('baja')}</button><div class="ctx-in">${ctx}</div></div>` : ''}<div class="preg">
      <header class="preg-cab"><div><h3 tabindex="-1">Pregunta ${n} <small>de ${LISTA.length}</small></h3><p>${ptsTxt(it.puntos)}<span class="solo-una">, ${p.sec.id === 'ABP' ? 'cierre ABP' : 'unidad ' + p.sec.id.slice(1)}</span></p></div>
        ${EX.formulario.length ? '<button type="button" class="btn-texto solo-una" data-acc="formulario">' + ico('formula') + 'Fórmulas</button>' : ''}<button type="button" class="btn-texto marcar" data-accion="marcar" aria-pressed="false">${ico('marca')}<span>Marcar</span></button></header>
      <div class="enun${plano(it.enun).length < 150 && !/<table/.test(it.enun) ? ' breve' : ''}" id="e-${it.id}">${it.enun}</div><div class="resp">${r}</div>${practica() ? '<div class="acc-item"><button type="button" class="btn-tono" data-accion="comprobar">Comprobar</button></div>' : ''}<div class="fb" role="status" hidden></div></div></article>`;
  }

  // Emparejar, clasificar y ordenar. Opciones cortas: fichas con su texto. Largas: letras con su leyenda.
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const conLetras = (c) => c.opciones.some((o) => plano(o).length > 24);
  function pintarTabla(it) {
    if (it.orden) return `<p class="ayuda">Toca los pasos en orden, del primero al último. Si tocas uno ya numerado, se quita.</p><ol class="orden">${it.filas.map((f, r) => `<li data-r="${r}"><button type="button" class="paso" data-accion="paso" data-pos="-1"><span class="num-paso"></span><span class="op-t">${f.etiqueta}</span></button><p class="corr"></p></li>`).join('')}</ol>`;
    return it.columnas.map((c, j) => {
      const L = conLetras(c);
      return `${L ? `<ol class="leyenda" aria-label="${esc(c.titulo)}">${c.opciones.map((o, k) => `<li><span class="letra">${LET[k]}</span><span>${o}</span></li>`).join('')}</ol>` : ''}${it.filas.map((f, r) => `<div class="fila ${L ? 'con-letras' : ''}" data-r="${r}" data-c="${j}" role="radiogroup" aria-label="${esc(plano(f.etiqueta))}"><p class="fila-t">${f.etiqueta}</p><div class="fichas ${L ? 'letras' : ''}">${c.opciones.map((o, k) => `<label class="ficha"><input type="radio" name="n-${it.id}-${r}-${j}" value="${k}" ${L ? `aria-label="${LET[k]}: ${esc(plano(o))}"` : ''}><span>${L ? LET[k] : o}</span></label>`).join('')}</div>${L ? '<p class="elegida"></p>' : ''}<p class="corr"></p></div>`).join('')}`;
    }).join('');
  }

  // ---------- Leer y escribir respuestas ----------
  function leer(it, el) {
    switch (it.tipo) {
      case 'num': return $('.campo input', el).value;
      case 'opc': { const r = $('.resp input:checked', el); return r ? Number(r.value) : null; }
      case 'multi': return $$('.resp input:checked', el).map((i) => Number(i.value));
      case 'tabla':
        if (it.orden) return it.filas.map((f, r) => [Number($(`li[data-r="${r}"] .paso`, el).dataset.pos)]);
        return it.filas.map((f, r) => it.columnas.map((c, j) => { const i = $(`.fila[data-r="${r}"][data-c="${j}"] input:checked`, el); return i ? Number(i.value) : -1; }));
      case 'texto': return $('textarea', el).value;
    }
    return null;
  }

  function escribir(it, el, v) {
    if (v !== undefined && v !== null) switch (it.tipo) {
      case 'num': $('.campo input', el).value = v; break;
      case 'opc': { const r = $(`.resp input[value="${v}"]`, el); if (r) r.checked = true; break; }
      case 'multi': $$('.resp input', el).forEach((i) => (i.checked = v.includes(Number(i.value)))); break;
      case 'tabla': v.forEach((fila, r) => fila.forEach((x, j) => {
        if (it.orden) $(`li[data-r="${r}"] .paso`, el).dataset.pos = x;
        else { const i = $(`.fila[data-r="${r}"][data-c="${j}"] input[value="${x}"]`, el); if (i) i.checked = true; }
      })); break;
      case 'texto': $('textarea', el).value = v; break;
    }
    reflejar(it, el);
  }

  // Lo que se ve de la respuesta: selección, número de cada paso, texto elegido y contador de palabras.
  function reflejar(it, el) {
    $$('.op, .ficha', el).forEach((o) => o.classList.toggle('sel', $('input', o).checked));
    if (it.tipo === 'texto') {
      const n = X.palabras($('textarea', el).value), c = $('.contador', el), pasa = n - it.limite;
      c.textContent = pasa > 0 ? `${n} palabras: te pasas por ${pasa} y el puntaje se reduce a la mitad` : `${n} de ${it.limite} palabras como máximo`;
      c.classList.toggle('exceso', pasa > 0);
    } else if (it.tipo === 'tabla' && it.orden) $$('.paso', el).forEach((b) => {
      const k = Number(b.dataset.pos); b.classList.toggle('sel', k >= 0); $('.num-paso', b).textContent = k >= 0 ? k + 1 : '';
      b.setAttribute('aria-label', `${$('.op-t', b).textContent}${k >= 0 ? ', puesto ' + (k + 1) : ', sin puesto'}`);
    });
    else if (it.tipo === 'tabla') $$('.fila.con-letras', el).forEach((f) => { const i = $('input:checked', f); $('.elegida', f).textContent = i ? `${LET[i.value]}. ${plano(it.columnas[f.dataset.c].opciones[i.value])}` : ''; });
  }

  // Fracción respondida, de 0 a 1; es lo que llena la celda del mapa.
  function llenado(it, v) {
    if (v === undefined || v === null) return 0;
    switch (it.tipo) {
      case 'num': return String(v).trim() !== '' ? 1 : 0;
      case 'opc': return 1;
      case 'multi': return v.length > 0 ? 1 : 0;
      case 'tabla': { const xs = v.flat(); return xs.filter((x) => x >= 0).length / xs.length; }
      case 'texto': return X.palabras(v) > 0 ? 1 : 0;
    }
    return 0;
  }
  const completa = (it) => llenado(it, S.resp[it.id]) >= 1;

  function bloquearItem(el) {
    el.classList.add('revisada');
    $$('.resp input, .resp textarea, .resp button', el).forEach((i) => (i.disabled = true));
    $$('.teclas, .acc-item', el).forEach((b) => (b.hidden = true));
  }

  function restaurar() {
    for (const { it } of LISTA) { const el = itemEl(it.id); escribir(it, el, S.resp[it.id]); pintarMarcada(it.id); }
    if (practica() && !S.entregado) for (const id of Object.keys(S.comprobados)) if (MAPA[id]) { retro(MAPA[id], itemEl(id), calificarItem(MAPA[id])); bloquearItem(itemEl(id)); }
    progreso();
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
      estadoItem(el, c); $('.fb-cab', el).innerHTML = cabRetro(it, c);
      if (S.entregado) { pintarResumen(); actualizarHistorial(); }
      pintarCelda(it.id); guardar(); return;
    }
    if (S.entregado || S.comprobados[it.id]) return;
    anotar(it, el);
  }
  function anotar(it, el) { S.resp[it.id] = leer(it, el); reflejar(it, el); progreso(); guardarPronto(); }

  // ---------- Botones dentro de una pregunta ----------
  const ACCION = {
    comprobar(it, el) {
      S.resp[it.id] = leer(it, el);
      retro(it, el, calificarItem(it));
      S.comprobados[it.id] = true; bloquearItem(el); progreso(); guardar();
      const r = $('.fb', el).getBoundingClientRect(), falta = r.bottom - (window.innerHeight - 104); // que la corrección quede a la vista
      if (falta > 0) window.scrollBy({ top: Math.min(falta, r.top - 96), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    },
    marcar(it) { if (S.marcadas[it.id]) delete S.marcadas[it.id]; else S.marcadas[it.id] = true; pintarMarcada(it.id); progreso(); guardar(); if (S.entregado) pintarFiltros(); },
    lectura(it, el, b) { b.setAttribute('aria-expanded', b.parentElement.classList.toggle('abierta')); },
    paso(it, el, b) { // el paso tocado toma el primer puesto libre; si ya tenía uno, lo suelta
      const usados = $$('.paso', el).map((x) => Number(x.dataset.pos));
      let k = -1; if (Number(b.dataset.pos) < 0) { k = 0; while (usados.includes(k)) k++; }
      b.dataset.pos = k; anotar(it, el);
    },
    signo(it, el) { // con notación científica cambia el signo del exponente; si no, el del número
      const i = $('.campo input', el), m = i.value.match(/^(.*(?:[eE]|10\^))([+-]?)(\d*)$/), v = i.value.trim();
      i.value = m ? m[1] + (m[2] === '-' ? '' : '-') + m[3] : /^[-−]/.test(v) ? v.slice(1) : '-' + v;
      i.focus(); anotar(it, el);
    },
    exp(it, el) { const i = $('.campo input', el); if (!/[eE]|10\^/.test(i.value)) i.value = (i.value.trim() || '1') + '×10^'; i.focus(); anotar(it, el); },
  };

  function pintarMarcada(id) {
    const b = $('.marcar', itemEl(id)), si = Boolean(S.marcadas[id]);
    b.setAttribute('aria-pressed', si); $('span', b).textContent = si ? 'Marcada' : 'Marcar';
  }

  // ---------- Mapa, avance y navegación ----------
  const celda = (p) => `<button type="button" class="celda" data-ir="${p.it.id}"><i></i><span>${p.n}</span></button>`;

  function pintarMapa() {
    const grupos = EX.secciones.map((s) => [s, LISTA.filter((p) => p.sec === s)]).filter((g) => g[1].length);
    $('#mapa').innerHTML = `<div class="mapa-cab"><h2>Preguntas</h2><button type="button" class="btn-texto solo-cel" data-acc="cerrar-mapa">Cerrar</button></div><p class="mapa-n"></p>
      ${grupos.map(([s, xs]) => `<h3>${s.id === 'ABP' ? 'Cierre ABP' : 'Unidad ' + s.id.slice(1)}</h3><div class="celdas">${xs.map(celda).join('')}</div>`).join('')}
      <div class="mapa-acc"><button type="button" class="btn-tono" data-acc="revisar">${practica() ? 'Terminar' : 'Revisar y entregar'}</button>${EX.formulario.length ? `<button type="button" class="btn-texto solo-lista" data-acc="formulario">${ico('formula')}Fórmulas</button>` : ''}<button type="button" class="btn-texto" data-acc="vista"></button></div>`;
  }

  function pintarCelda(id) {
    const p = LISTA[parte(id)], f = llenado(p.it, S.resp[id]), marca = Boolean(S.marcadas[id]);
    const visto = S.entregado || S.comprobados[id], est = visto ? calificarItem(p.it).estado : '';
    for (const c of $$(`.celda[data-ir="${id}"]`)) {
      c.className = `celda${f >= 1 ? ' llena' : ''}${marca ? ' bandera' : ''}${est ? ' ' + est : ''}`;
      c.style.setProperty('--f', est ? 0 : f);
      if (id === S.actual && !S.entregado) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
      const s = $('.ico', c); if (s) s.remove();
      if (est) c.insertAdjacentHTML('beforeend', ico(RETRO[est][0]));
      c.setAttribute('aria-label', `Pregunta ${p.n}, ${est ? RETRO[est][1].toLowerCase() : f >= 1 ? 'respondida' : f > 0 ? 'a medias' : 'sin responder'}${marca ? ', marcada' : ''}`);
    }
  }

  function progreso() {
    const total = LISTA.length, n = LISTA.filter((p) => completa(p.it)).length, m = LISTA.filter((p) => S.marcadas[p.it.id]).length;
    LISTA.forEach((p) => pintarCelda(p.it.id));
    const b = $('#prog'); b.setAttribute('aria-valuemax', total); b.setAttribute('aria-valuenow', n);
    $('i', b).style.width = (100 * n) / total + '%';
    $('#nav-cuenta').textContent = `${n}/${total}`; $('.nav-preg [data-acc="mapa"]').setAttribute('aria-label', `${n} de ${total} respondidas. Abrir el mapa de preguntas`);
    $('.mapa-n').textContent = `${n} de ${total} respondidas${m ? `, ${cuantas(m, 'marcada', 'marcadas')}` : ''}`;
    return { n, total };
  }

  function botonesNav() {
    const i = parte(S.actual), lista = enLista(), v = $('[data-acc="vista"]');
    $('#btn-ant').hidden = lista; $('#btn-ant').disabled = i <= 0;
    const fin = lista || i === LISTA.length - 1;
    $('#btn-sig').innerHTML = fin ? (practica() ? 'Terminar' : '<span>Revisar<span class="largo"> y entregar</span></span>') : 'Siguiente';
    $('#btn-sig').dataset.acc = fin ? 'revisar' : 'siguiente';
    if (v) { v.textContent = lista ? 'Ver una por una' : 'Ver todas en una lista'; v.hidden = document.body.dataset.pantalla === 'resultado'; }
    $$('.mapa-acc [data-acc="revisar"]').forEach((b) => (b.hidden = document.body.dataset.pantalla !== 'examen'));
  }

  function ir(id) {
    if (!MAPA[id]) return;
    S.actual = id;
    if (S.entregado) { if (itemEl(id).hidden) filtrar('todas'); } else if (document.body.dataset.pantalla !== 'examen') mostrar('examen');
    LISTA.forEach((p) => itemEl(p.it.id).classList.toggle('actual', p.it.id === id));
    LISTA.forEach((p) => pintarCelda(p.it.id));
    botonesNav(); cerrarMapa();
    if (enLista()) itemEl(id).scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
    $('h3', itemEl(id)).focus({ preventScroll: true });
    guardarPronto();
  }
  const mover = (d) => { const p = LISTA[parte(S.actual) + d]; if (p) ir(p.it.id); };

  function abrirMapa() { $('#mapa').classList.add('abierto'); $('#velo').hidden = false; const c = $('#mapa [aria-current]') || $('#mapa .celda'); if (c) c.focus({ preventScroll: true }); }
  function cerrarMapa() { $('#mapa').classList.remove('abierto'); $('#velo').hidden = true; }

  // ====================== Corrección ======================
  const RETRO = { bien: ['ok', 'Correcta'], parcial: ['parcial', 'Correcta en parte'], mal: ['no', 'Incorrecta'], vacio: ['vacio', 'Sin responder'] };
  const calificarItem = (it) => X.calificar(it, S.resp[it.id], { revision: S.rev[it.id] });
  const estadoItem = (el, c) => { el.classList.remove('bien', 'mal', 'parcial', 'vacio'); el.classList.add(c.estado); };
  const ABIERTA = { bien: 'Completa', parcial: 'Completa en parte', mal: 'Sin puntos por ahora', vacio: 'Sin responder' }; // la rúbrica se puede ajustar
  const cabRetro = (it, c) => `${ico(RETRO[c.estado][0])}<b>${it.tipo === 'texto' ? ABIERTA[c.estado] : RETRO[c.estado][1]}</b><span>${fmtPts(c.pts)} de ${ptsTxt(c.max)}</span>`;

  function marcarOps(el, sel, cor) {
    $$('.op', el).forEach((o) => {
      const i = Number(o.dataset.i), s = sel.includes(i), c = cor.includes(i), e = $('.op-e', o);
      if (c) { o.classList.add(s ? 'op-ok' : 'op-falta'); e.innerHTML = ico('ok') + (s ? 'Bien' : cor.length > 1 ? 'Te faltó' : 'Era esta'); } else if (s) { o.classList.add('op-mal'); e.innerHTML = ico('no') + 'Mal'; }
    });
  }

  function retro(it, el, c) {
    const fb = $('.fb', el), v = S.resp[it.id];
    estadoItem(el, c);
    let h = `<div class="fb-cab">${cabRetro(it, c)}</div>`;
    if (it.tipo === 'num') h += `<p>${v ? `Escribiste <b>${esc(v)}</b>. ` : ''}${c.detalle.trim().replace(/\s+<\/b>/, '</b>')}.${it.alternos && it.alternos.length ? ` Por redondeo también se acepta ${it.alternos.map((a) => X.fmtN(a)).join(' o ')}.` : ''}</p>`;
    else if (it.tipo === 'opc') marcarOps(el, v === null || v === undefined ? [] : [v], [it.correcta]);
    else if (it.tipo === 'multi') marcarOps(el, v || [], it.correctas);
    else if (it.tipo === 'tabla') it.filas.forEach((f, r) => it.columnas.forEach((col, j) => {
      const caja = it.orden ? $(`li[data-r="${r}"]`, el) : $(`.fila[data-r="${r}"][data-c="${j}"]`, el), ok = c.marcas[r][j], L = !it.orden && conLetras(col);
      caja.classList.add(ok ? 'si' : 'no');
      const buena = f.resp[j].map((k) => (it.orden ? k + 1 : (L ? LET[k] + '. ' : '') + col.opciones[k])).join(' o ');
      $('.corr', caja).innerHTML = ok ? `${ico('ok')}<span>Bien</span>` : `${ico('no')}<span>${it.orden ? 'Va en el puesto ' : 'Correcta: '}${buena}</span>`;
    }));
    else if (it.tipo === 'texto') {
      const tot = it.rubrica.reduce((a, r) => a + r.pts, 0);
      h += `<p>Tu respuesta tiene ${cuantas(c.palabras, 'palabra', 'palabras')}${c.exceso ? ' y pasa el límite, así que el puntaje se reduce a la mitad' : ''}. Las casillas vienen marcadas según las ideas detectadas: compáralas con la respuesta modelo y ajústalas.</p>
        <ul class="rubrica">${it.rubrica.map((r, k) => `<li><label><input type="checkbox" data-rub="${k}" ${c.marcas[k] ? 'checked' : ''}><span>${esc(r.crit)} (${Math.round((r.pts * 100) / tot)} %)</span></label></li>`).join('')}</ul>`;
    }
    const sol = it.tipo === 'texto' ? `<p>${esc(it.modelo)}</p>` : it.sol ? (/^\s*<(p|table|ul|ol|div)/.test(it.sol) ? it.sol : `<p>${it.sol}</p>`) : '';
    if (sol) h += `<details class="sol"${c.estado !== 'bien' ? ' open' : ''}><summary>${it.tipo === 'texto' ? 'Respuesta modelo' : 'Explicación'}</summary>${sol}</details>`;
    fb.innerHTML = h; fb.hidden = false;
    $$('table.dato', fb).forEach((t) => { const d = document.createElement('div'); d.className = 'tabla-scroll'; t.replaceWith(d); d.append(t); });
  }

  // ====================== Entrega y resultados ======================
  function revisar() {
    clearTimeout(tGuardar); guardar();
    const { n, total } = progreso(), sin = LISTA.filter((p) => !completa(p.it)), marc = LISTA.filter((p) => S.marcadas[p.it.id]);
    const rest = S.minutos > 0 ? Math.ceil(S.minutos - (Date.now() - S.inicio) / 60000) : 0;
    $('#revision').innerHTML = `<h2 tabindex="-1">${practica() ? 'Antes de terminar' : 'Antes de entregar'}</h2><p>Respondiste ${n === total ? `las ${total} preguntas` : `${n} de ${total} preguntas`}${rest > 0 ? ` y te ${rest === 1 ? 'queda' : 'quedan'} ${cuantas(rest, 'minuto', 'minutos')}` : ''}. Cuando ${practica() ? 'termines' : 'entregues'} ya no podrás cambiarlas.</p>
      ${sin.length ? `<section><h3>${cuantas(sin.length, 'pregunta sin terminar', 'preguntas sin terminar')}</h3><p>Toca un número para volver a esa pregunta. Lo que quede en blanco vale 0.</p><div class="celdas">${sin.map(celda).join('')}</div></section>` : ''}
      ${marc.length ? `<section><h3>${cuantas(marc.length, 'pregunta marcada', 'preguntas marcadas')}</h3><p>Las dejaste señaladas para mirarlas otra vez.</p><div class="celdas">${marc.map(celda).join('')}</div></section>` : ''}
      <div class="rev-acc"><button type="button" class="btn grande" data-acc="entregar">${practica() ? 'Terminar y ver el resultado' : sin.length ? `Entregar con ${sin.length} sin terminar` : 'Entregar y ver la nota'}</button><button type="button" class="btn-texto" data-acc="volver">Volver a las preguntas</button></div>`;
    mostrar('revision');
    LISTA.forEach((p) => pintarCelda(p.it.id));
    $('#revision h2').focus({ preventScroll: true });
  }

  function entregar(restaurando) {
    S.entregado = true;
    if (!S.fin) S.fin = Date.now();
    pararReloj(); $('#reloj').hidden = true;
    for (const { it } of LISTA) { const el = itemEl(it.id); if (!S.comprobados[it.id] || restaurando) { limpiarMarcas(el); retro(it, el, calificarItem(it)); } bloquearItem(el); }
    if (!restaurando && !S.solo) registrarHistorial();
    mostrar('resultado');
    progreso(); pintarResumen(true);
    const xs = porRepasar(); filtrar(xs.length ? 'repasar' : 'todas');
    if (!restaurando) $('#resumen h2').focus({ preventScroll: true });
    guardar();
  }
  function limpiarMarcas(el) {
    $$('.op-ok, .op-mal, .op-falta, .si, .no', el).forEach((o) => o.classList.remove('op-ok', 'op-mal', 'op-falta', 'si', 'no'));
    $$('.op-e, .corr', el).forEach((c) => (c.innerHTML = ''));
  }

  // Resultado de las preguntas que se presentaron (todas, o solo las del repaso).
  function resultado() {
    const r = X.calificarExamen(EX, S.resp, S.rev);
    if (!S.solo) return r;
    const suma = (f) => LISTA.reduce((a, p) => a + f(r.items[p.it.id]), 0);
    return { total: suma((c) => c.pts), max: suma((c) => c.max), secciones: [], items: r.items };
  }
  const porRepasar = () => LISTA.filter((p) => calificarItem(p.it).estado !== 'bien');

  const TICKS = '<path d="M0 0h60v500H0z"/><path d="' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => { const x = k % 2 ? 30 : 0, y = 450 - k * 50; return k % 2 ? `M${x + 30} ${y}h-30v10h16v10h-16v10h16v10h-16v10h30z` : `M${x} ${y}h30v10H14v10h16v10H14v10h16v10H0z`; }).join('') + '"/>';
  const mira = `<div class="mira"><svg viewBox="0 0 60 500" preserveAspectRatio="none">${TICKS}</svg>${[0, 1, 2, 4, 5].map((k) => `<b style="--n:${k}">${k}</b>`).join('')}<b class="pasa" style="--n:3">3,0<span>&nbsp;para aprobar</span></b></div>`;

  function frase(t, malas) {
    if (S.solo) return !malas ? 'Recuperaste todas las que habías fallado' : 'Todavía hay preguntas por repasar';
    return !malas ? 'Dominas todo el seguimiento' : t >= 80 ? 'Dominas casi todo el seguimiento' : t >= 60 ? 'Aprobarías, con margen justo' : 'Todavía no alcanza para aprobar';
  }

  function pintarResumen(alEntrar) {
    const res = resultado(), f = res.total / res.max, malas = porRepasar(), bien = LISTA.length - malas.length;
    const min = Math.max(1, Math.round(((S.fin || Date.now()) - S.inicio) / 60000)), m = materia(S.materia);
    const orden = res.secciones.slice().sort((a, b) => a.pts / a.max - b.pts / b.max), floja = orden[0], fuerte = orden[orden.length - 1];
    const consejo = !floja || floja.pts / floja.max > 0.95 ? '' : fuerte.pts / fuerte.max - floja.pts / floja.max < 0.08 ? (res.total < 60 ? ' Todas las unidades necesitan repaso.' : ' El resultado es parejo entre unidades.') : ` Empieza por ${floja.id === 'ABP' ? 'el cierre ABP' : 'la unidad ' + floja.id.slice(1)}, que es la más floja.`;
    const texto = `<div class="hero-txt"><p class="hero-nota"><b>${S.solo ? bien : nota(res.total)}</b> ${S.solo ? `de ${LISTA.length} correctas` : 'de 5,0'}</p><h2 tabindex="-1">${frase(res.total, malas.length)}</h2></div>`;
    const capas = `${texto}${S.solo ? '' : mira.replace('class="mira"', 'class="mira" aria-hidden="true"')}<div class="mar" aria-hidden="true"><div class="mar-in">${texto.replace(' tabindex="-1"', '')}${S.solo ? '' : mira}</div></div>`;
    const hero = $('#resumen .hero');
    const acc = `${malas.length ? `<button class="btn grande" type="button" data-acc="repasar">${malas.length === 1 ? 'Repetir la que no acerté' : `Repetir las ${malas.length} que no acerté`}</button><button class="btn-tono grande-t" type="button" data-acc="nuevo">Otro examen</button>` : `<button class="btn grande" type="button" data-acc="nuevo">Otro examen</button>`}`;
    const mas = [S.nivel < 3 && ['subir', `Probar nivel ×${S.nivel + 1}`], S.seg < 3 && ['sig-seg', `Ir al seguimiento ${S.seg + 1}`], ['repetir', 'Repetir este examen'], !enMarco && ['imprimir', 'Guardar PDF']].filter(Boolean);
    const detalle = `${m.nombre}, seguimiento ${S.seg}, nivel ×${S.nivel}. ${S.solo ? '' : `${fmtPts(res.total)} de 100 puntos en ${cuantas(min, 'minuto', 'minutos')}.${consejo}`}`;
    const cuerpo = `<p class="res-det">${esc(detalle)}</p><div class="res-acc">${acc}</div><div class="res-mas">${mas.map(([a, t]) => `<button class="btn-texto" type="button" data-acc="${a}">${t}</button>`).join('')}</div>
      ${res.secciones.length ? `<div class="res-uni"><h3>Por unidad</h3>${res.secciones.map((d) => { const xs = LISTA.filter((p) => p.sec.id === d.id), ok = xs.filter((p) => res.items[p.it.id].estado === 'bien').length; return `<div class="barra-u"><b>${esc(d.titulo)}</b><span>${fmtPts(d.pts)} de ${ptsTxt(d.max)}</span><i style="--f:${d.pts / d.max}"></i><span>${ok} de ${cuantas(xs.length, 'pregunta correcta', 'preguntas correctas')}</span></div>`; }).join('')}</div>` : ''}
      <div class="res-lista"><h3>Corrección</h3><p>${LISTA.some((p) => p.it.tipo === 'texto') ? 'En las respuestas abiertas revisa las casillas de la rúbrica: la nota se actualiza sola.' : 'Cada pregunta trae su explicación.'}${m.simulador ? ` Para repasar los cálculos, abre el <a href="${m.simulador}" target="_blank" rel="noopener">simulador de ${esc(corto(m).toLowerCase())}</a>.` : ''}</p><div class="filtros"></div></div>`;
    if (hero && !alEntrar) { // cambió una rúbrica: se mueve el nivel sin volver a pintar todo
      hero.classList.add('sube'); hero.style.setProperty('--f', f);
      const v = document.createElement('div'); v.innerHTML = capas;
      $$('.hero-txt', hero).forEach((x, k) => (x.innerHTML = $$('.hero-txt', v)[k].innerHTML));
      $('#res-cuerpo').innerHTML = cuerpo;
    } else {
      $('#resumen').innerHTML = `<section class="hero${S.solo ? ' simple' : ''}" style="--f:0">${capas}</section><div id="res-cuerpo">${cuerpo}</div>`;
      const h = $('#resumen .hero'); void h.offsetWidth; h.classList.add('sube'); h.style.setProperty('--f', f);
    }
    pintarFiltros();
  }

  function pintarFiltros() {
    const caja = $('#resumen .filtros'); if (!caja) return;
    const n = { repasar: porRepasar().length, marcadas: LISTA.filter((p) => S.marcadas[p.it.id]).length, todas: LISTA.length };
    const xs = [['repasar', 'Por repasar'], ['marcadas', 'Marcadas'], ['todas', 'Todas']].filter(([k]) => n[k] > 0);
    caja.innerHTML = xs.map(([k, t]) => `<button type="button" data-filtro="${k}" aria-pressed="${k === filtro}">${t} (${n[k]})</button>`).join('');
  }
  function filtrar(k) {
    filtro = k;
    const ver = new Set((k === 'repasar' ? porRepasar() : k === 'marcadas' ? LISTA.filter((p) => S.marcadas[p.it.id]) : LISTA).map((p) => p.it.id));
    let ctx = null;
    for (const p of LISTA) { // la lectura acompaña a la primera pregunta visible de su grupo
      const el = itemEl(p.it.id), si = ver.has(p.it.id); el.hidden = !si;
      if (si && p.ctx) { $('.ctx', el).classList.toggle('rep', p.ctx === ctx); }
      if (si) ctx = p.ctx;
    }
    $$('.unidad').forEach((s) => (s.hidden = !$$('.item', s).some((i) => !i.hidden)));
    pintarFiltros();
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
  // Minutos enteros para no distraer; segundos solo al final. Avisa a los 15 y a los 5 minutos aunque esté oculto.
  function arrancarReloj() {
    pararReloj();
    const r = S.minutos * 60 - (Date.now() - S.inicio) / 1000; [15, 5].forEach((m) => { if (r <= m * 60) avisados.add(m); });
    $('#reloj').hidden = !(S.minutos > 0);
    if (S.minutos > 0) { reloj = setInterval(pintarReloj, 1000); pintarReloj(); }
  }
  function pararReloj() { if (reloj) clearInterval(reloj); reloj = null; }
  function pintarReloj() {
    if (!S || S.entregado) return;
    const rest = S.minutos * 60 - (Date.now() - S.inicio) / 1000, el = $('#reloj'), ver = pref().reloj !== false;
    if (rest <= 0) { entregar(false); avisar('Se acabó el tiempo. El examen se entregó con lo que alcanzaste a responder.'); return; }
    for (const m of [15, 5]) if (rest <= m * 60 && !avisados.has(m)) { avisados.add(m); avisar(`Quedan ${m} minutos.`); }
    const t = rest <= 300 ? mmss(rest) : `${Math.ceil(rest / 60)} min`;
    if (el.dataset.t !== t + ver) { el.dataset.t = t + ver; el.innerHTML = `${ico('reloj')}${ver ? t : '<span class="oculto">Tiempo oculto</span>'}`; el.title = ver ? 'Ocultar el tiempo' : 'Mostrar el tiempo'; el.setAttribute('aria-label', `${ver ? `Quedan ${t}. Ocultar` : 'Mostrar'} el tiempo`); }
    el.classList.toggle('poco', rest <= 300);
  }

  // ====================== Ventana y aviso ======================
  let volverFoco = null;
  function confirmar(texto, okTxt, cb) {
    volverFoco = document.activeElement;
    $('#modal-texto').textContent = texto; $('#modal-ok').textContent = okTxt; $('#modal').hidden = false;
    $('#modal-ok').onclick = () => { cerrarModal(); cb(); };
    $('#modal-cancel').onclick = cerrarModal; $('#modal-cancel').focus();
  }
  function cerrarModal() { if ($('#modal').hidden) return; $('#modal').hidden = true; if (volverFoco && volverFoco.isConnected) volverFoco.focus({ preventScroll: true }); }
  function avisar(txt) { const t = $('#toast'); t.textContent = txt; t.hidden = false; clearTimeout(avisar.t); avisar.t = setTimeout(() => (t.hidden = true), 7000); }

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
        else if (it.tipo === 'tabla') R[it.id] = it.filas.map((f, r) => it.columnas.map(() => (it.orden ? r : 0)));
        else if (it.tipo === 'texto') R[it.id] = 'Respuesta breve sin desarrollar el caso.';
      }
      for (const { it } of LISTA) { escribir(it, itemEl(it.id), R[it.id]); S.resp[it.id] = leer(it, itemEl(it.id)); }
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
  const otra = (cambios) => comenzar(Object.assign({}, S, S.origen, { solo: null, origen: null, sinPreguntar: true }, cambios)); // después de un repaso se vuelve al modo del examen
  const ACC = {
    comenzar: () => comenzar(leerInicio()),
    azar: () => { $('#semilla').value = semillaAzar(); pintarArranque(); },
    continuar: () => iniciar(store.get(K_PROG)),
    descartar: () => confirmar('Se borran las respuestas de ese examen. Tus notas anteriores no cambian.', 'Descartar', () => { store.del(K_PROG); pintarEnCurso(); }),
    'ir-seg': (b) => { elegirMateria(b.dataset.m, Number(b.dataset.g)); window.scrollTo({ top: 0, behavior: 'smooth' }); $('input[name="seg"]:checked').focus({ preventScroll: true }); },
    'repetir-hist': (b) => comenzar(Object.assign(leerInicio(), { materia: b.dataset.m, seg: Number(b.dataset.g), nivel: Number(b.dataset.n), semilla: Number(b.dataset.s) })),
    repasar: () => comenzar(Object.assign({}, S, { modo: 'practica', minutos: 0, solo: porRepasar().map((p) => p.it.id), origen: S.origen || { modo: S.modo, minutos: S.minutos }, sinPreguntar: true })),
    nuevo: () => otra({ semilla: semillaAzar() }),
    subir: () => otra({ nivel: S.nivel + 1, semilla: semillaAzar() }),
    'sig-seg': () => otra({ seg: S.seg + 1, semilla: semillaAzar() }),
    repetir: () => otra({}),
    salir: () => salir(),
    imprimir: () => { const f = filtro; filtrar('todas'); window.print(); filtrar(f); },
    formulario: () => { cerrarMapa(); const f = $('#formulario'); f.hidden = !f.hidden; },
    'cerrar-form': () => { $('#formulario').hidden = true; },
    mapa: abrirMapa, 'cerrar-mapa': cerrarMapa,
    reloj: () => { pref({ reloj: pref().reloj === false }); pintarReloj(); },
    vista: () => { pref({ vista: enLista() ? 'una' : 'lista' }); aplicarVista(); ir(S.actual); },
    anterior: () => mover(-1), siguiente: () => mover(1),
    revisar, volver: () => { mostrar('examen'); ir(S.actual); },
    entregar: () => entregar(false),
  };
  function salir() {
    clearTimeout(tGuardar);
    if (S && S.entregado) store.del(K_PROG); else guardar();
    S = null; mostrar('inicio');
  }

  function eventos() {
    const caja = $('#contenido');
    caja.addEventListener('input', alCambiar);
    caja.addEventListener('change', alCambiar);
    caja.addEventListener('click', (e) => { const b = e.target.closest('[data-accion]'); if (!b) return; const el = b.closest('.item'); ACCION[b.dataset.accion](MAPA[el.dataset.id], el, b); });
    $('#inicio').addEventListener('change', (e) => {
      if (e.target.name === 'materia') { elegirMateria(e.target.value, Number(marcada('seg') || 1), true); return; }
      if (e.target.name === 'modo') $('#tiempo').value = String(MODOS[e.target.value].minutos);
      pintarArranque();
    });
    $('#semilla').addEventListener('input', pintarArranque);
    $('#panel').addEventListener('animationend', () => { $('#panel').classList.remove('vierte'); $('#panel').style.removeProperty('--antes'); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-acc], [data-ir], [data-filtro]'); if (!b) return;
      if (b.dataset.ir) ir(b.dataset.ir); else if (b.dataset.filtro) filtrar(b.dataset.filtro); else if (ACC[b.dataset.acc]) ACC[b.dataset.acc](b);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { cerrarModal(); $('#formulario').hidden = true; cerrarMapa(); }
      if (e.key === 'Tab' && !$('#modal').hidden) { e.preventDefault(); (document.activeElement === $('#modal-ok') ? $('#modal-cancel') : $('#modal-ok')).focus(); }
    });
    // El botón Atrás del navegador sale al inicio con todo guardado, en vez de abandonar la página.
    window.addEventListener('popstate', () => { if (document.body.dataset.pantalla !== 'inicio' && !(history.state && history.state.sim)) salir(); });
    window.addEventListener('pagehide', () => { if (S && !S.entregado) guardar(); });
  }

  function arrancar() {
    eventos();
    const q = new URLSearchParams(location.search);
    if (q.get('autotest') !== null) { autoprueba(q); return; }
    mostrar('inicio'); // pinta el inicio con las preferencias; lo que diga la dirección va después y manda
    if (materia(q.get('materia'))) elegirMateria(q.get('materia'), Number(q.get('seg') || 1));
    for (const n of ['nivel', 'modo']) if (q.get(n)) { const r = $(`input[name="${n}"][value="${CSS.escape(q.get(n))}"]`); if (r) { r.checked = true; if (n === 'modo') $('#tiempo').value = String(MODOS[r.value].minutos); } }
    if (Number(q.get('semilla')) > 0) $('#semilla').value = Number(q.get('semilla'));
    pintarArranque();
    if (q.get('ver') === '1') { store.del(K_PROG); comenzar(Object.assign(leerInicio(), { sinPreguntar: true })); }
  }
  arrancar();
})();
