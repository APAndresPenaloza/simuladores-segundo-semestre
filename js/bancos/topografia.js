/* Banco: Topografía y Geomática (41090211). */
(function () {
  const H = SIM.motor.H;
  const RAD = Math.PI / 180;
  const sen = (g) => Math.sin(g * RAD), cos = (g) => Math.cos(g * RAD), tan = (g) => Math.tan(g * RAD);
  const az360 = (a) => ((a % 360) + 360) % 360;
  function dms(g) {
    let d = Math.floor(g), mf = (g - d) * 60, m = Math.floor(mf), s = Math.round((mf - m) * 60);
    if (s === 60) { s = 0; m += 1; } if (m === 60) { m = 0; d += 1; }
    return `${d}° ${String(m).padStart(2, '0')}′ ${String(s).padStart(2, '0')}″`;
  }
  function rumbo(az) {
    az = az360(az);
    if (az < 90) return `N ${dms(az)} E`;
    if (az < 180) return `S ${dms(180 - az)} E`;
    if (az < 270) return `S ${dms(az - 180)} O`;
    return `N ${dms(360 - az)} O`;
  }
  const n = (x) => H.fmtN(x);
  const f2 = (x) => H.fmt(x, 2), f3 = (x) => H.fmt(x, 3);
  const menos = (t) => (typeof t === 'string' ? t.replace(/(^|[\s(\[{=:;,/·>])-(\d)/g, '$1−$2') : t);
  const limpiar = (it) => { it.q = menos(it.q); it.e = menos(it.e); if (it.o) it.o = it.o.map(menos); return it; };

  const items = [
    // ---------------- Unidad 1 ----------------
    { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.elegir([2000, 5000, 10000, 25000, 50000]), d = z.paso(1.5, 18, 0.5), D = (d * E) / 100;
      return { t: 'num', q: `En un mapa a escala 1:${H.fmt(E, 0)}, el ancho de una laguna mide ${n(d)} cm. ¿Cuál es el ancho real en metros?`, r: D, un: 'm', e: `D = d × E = ${n(d)} cm × ${H.fmt(E, 0)} = ${H.fmt(d * E, 0)} cm = <b>${H.fmt(D, 0)} m</b>.` };
    } },
    { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.elegir([1000, 2000, 5000, 10000, 25000]), D = z.paso(50, 3000, 10), d = (D * 100) / E;
      return { t: 'num', q: `Un tramo de río mide ${H.fmt(D, 0)} m en el terreno. ¿Cuántos centímetros medirá en un plano a escala 1:${H.fmt(E, 0)}?`, r: d, un: 'cm', e: `d = D/E = ${H.fmt(D * 100, 0)} cm ÷ ${H.fmt(E, 0)} = <b>${n(d)} cm</b>.` };
    } },
    { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const d = z.paso(2, 15, 0.5), D = z.paso(100, 2500, 50), E = (D * 100) / d;
      return { t: 'num', q: `Dos puntos de muestreo separados ${H.fmt(D, 0)} m en el terreno aparecen a ${n(d)} cm en un mapa. ¿Cuál es el denominador E de la escala 1:E?`, r: E, un: '', tol: 0.005, e: `E = D/d = ${H.fmt(D * 100, 0)} cm ÷ ${n(d)} cm = <b>${H.fmt(E, 0)}</b> (escala 1:${H.fmt(E, 0)}).` };
    } },
    { u: 1, d: 1, t: 'clas', q: 'Clasifique cada error de medición.', col: 'Tipo de error', cats: ['Sistemático', 'Aleatorio (accidental)', 'Grosero (equivocación)'],
      p: [['La cinta se dilata por el calor y mide siempre de menos', 0], ['Pequeñas variaciones al leer varias veces la misma distancia', 1], ['Anotar 32,5 m cuando la lectura fue 23,5 m', 2], ['El prisma está mal calibrado y añade 2 cm a cada medida', 0], ['Confundir el punto de muestreo y medir otro', 2]],
      e: 'El sistemático tiene signo y magnitud constantes y se corrige; el aleatorio se reduce repitiendo y promediando; el grosero se detecta y se elimina.' },
    { u: 1, d: 1, t: 'opc', q: 'Un equipo mide cinco veces la misma distancia y obtiene valores muy parecidos entre sí, pero todos alejados del valor real. Sus mediciones son:', o: ['Precisas pero no exactas', 'Exactas pero no precisas', 'Exactas y precisas', 'Ni exactas ni precisas'], e: 'Precisión es la cercanía entre mediciones; exactitud, la cercanía al valor verdadero. Aquí hay un error sistemático.' },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.elegir([5000, 10000, 25000]), a = z.paso(2, 40, 0.5), A = (a * E * E) / 1e4 / 1e4;
      return { t: 'num', q: `En un mapa 1:${H.fmt(E, 0)}, el espejo de agua de un humedal ocupa ${n(a)} cm². ¿Cuál es su área real en hectáreas?`, r: A, un: 'ha',
        e: `A = a × E² = ${n(a)} cm² × ${H.fmt(E, 0)}² = ${H.cien(a * E * E)} cm² = ${H.fmt((a * E * E) / 1e4, 0)} m² = <b>${n(A)} ha</b> (1 ha = 10.000 m²).` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const D = z.paso(80, 400, 0.5), e = z.paso(0.01, 0.08, 0.005), N = D / e;
      return { t: 'num', q: `Una distancia de ${n(D)} m se midió con un error de ${H.fmt(e * 100, 1)} cm. Si la precisión se expresa como 1:N, ¿cuánto vale N?`, r: N, un: '', tol: 0.01, e: `1:N = error/distancia → N = ${n(D)} ÷ ${n(e)} = <b>${H.fmt(N, 0)}</b>.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const g = z.paso(1, 89, 0.0001), modo = z.r() < 0.5, gon = (g * 400) / 360;
      if (modo) return { t: 'num', q: `Convierta el ángulo ${dms(g)} a grados decimales.`, r: Math.floor(g) + Math.floor((g - Math.floor(g)) * 60) / 60 + Math.round(((g - Math.floor(g)) * 60 - Math.floor((g - Math.floor(g)) * 60)) * 60) / 3600, un: '°', tol: 0, abs: 0.0002,
        e: `grados + minutos/60 + segundos/3600 = <b>${H.fmt(g, 4)}°</b>.` };
      return { t: 'num', q: `Convierta ${H.fmt(g, 3)}° (sexagesimales) a grados centesimales (gon), sabiendo que 360° = 400 gon.`, r: gon, un: 'gon', tol: 0, abs: 0.002, e: `${H.fmt(g, 3)} × 400/360 = <b>${H.fmt(gon, 3)} gon</b>.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const base = z.paso(45, 150, 0.01), med = Array.from({ length: 5 }, () => H.r2(base + z.u(-0.03, 0.03), 3)), prom = med.reduce((a, b) => a + b, 0) / 5;
      return { t: 'num', q: `Se midió cinco veces la distancia entre dos estacas: ${med.map((m) => f3(m)).join(' m; ')} m. ¿Cuál es el valor más probable de la distancia?`, r: prom, un: 'm', tol: 0, abs: 0.002, e: `El valor más probable es la media: ${f3(med.reduce((a, b) => a + b, 0))} ÷ 5 = <b>${f3(prom)} m</b>.` };
    } },
    { u: 1, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.elegir([10000, 25000]), lado = z.paso(0.5, 2, 0.1), k = z.ent(18, 60), A = (k * (lado * E / 100) ** 2) / 1e4;
      return { t: 'num', q: `Sobre un mapa 1:${H.fmt(E, 0)} se superpone una cuadrícula de ${n(lado)} cm de lado. La superficie de un embalse cubre aproximadamente ${k} cuadros. ¿Cuál es su área aproximada en hectáreas?`, r: A, un: 'ha',
        e: `Cada cuadro mide ${n(lado)} cm × ${H.fmt(E, 0)} = ${n((lado * E) / 100)} m de lado, es decir ${H.fmt(((lado * E) / 100) ** 2, 0)} m². Área = ${k} × ${H.fmt(((lado * E) / 100) ** 2, 0)} = ${H.fmt(k * ((lado * E) / 100) ** 2, 0)} m² = <b>${n(A)} ha</b>.` };
    } },
    { u: 1, d: 3, t: 'opc', q: 'Se necesita un plano detallado de una planta de tratamiento en el que se vean tuberías de 20 cm. ¿Qué escala es la más adecuada?', o: ['1:200', '1:25.000', '1:100.000', '1:500.000'], e: 'Cuanto menor es el denominador, mayor es el detalle: a 1:200, 20 cm del terreno equivalen a 1 mm en el plano.' },

    // ---------------- Unidad 2 ----------------
    { u: 2, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const D = z.paso(20, 150, 0.01), a = z.paso(2, 25, 0.5), Dh = D * cos(a);
      return { t: 'num', q: `Con la estación total se midió una distancia inclinada de ${f2(D)} m con un ángulo vertical (de elevación) de ${n(a)}°. ¿Cuál es la distancia horizontal?`, r: Dh, un: 'm', tol: 0, abs: 0.01, e: `D<sub>h</sub> = D·cos α = ${f2(D)} × cos ${n(a)}° = <b>${f3(Dh)} m</b>.` };
    } },
    { u: 2, d: 1, t: 'gen', g: (z) => {
      const az = z.paso(5, 355, 0.25), ok = rumbo(az);
      const otros = [rumbo(az + 180), rumbo(360 - az), rumbo(180 - az)].filter((x) => x !== ok);
      return { t: 'opc', q: `Una alineación tiene azimut ${dms(az)}. ¿Cuál es su rumbo?`, o: H.opciones(ok, otros), e: `Azimut entre ${Math.floor(az / 90) * 90}° y ${Math.floor(az / 90) * 90 + 90}°: cuadrante ${['NE', 'SE', 'SO', 'NO'][Math.floor(az / 90)]}. Rumbo: <b>${ok}</b>.` };
    } },
    { u: 2, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const az = z.paso(0, 359.5, 0.5), c = az360(az + 180);
      return { t: 'num', q: `El azimut de la línea A→B es ${n(az)}°. ¿Cuál es el azimut de B→A (contraazimut)?`, r: c, un: '°', tol: 0, abs: 0.01, e: `Contraazimut = azimut ± 180° = <b>${n(c)}°</b>.` };
    } },
    { u: 2, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const p = z.paso(0.7, 0.85, 0.01), k = z.ent(80, 400);
      return { t: 'num', q: `Su paso promedio mide ${n(p)} m. Al recorrer la orilla de un estanque cuenta ${k} pasos. ¿Qué distancia aproximada recorrió?`, r: p * k, un: 'm', e: `D = ${k} × ${n(p)} = <b>${n(p * k)} m</b>.` };
    } },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const L = z.paso(20, 50, 0.001), T = z.ent(28, 38), C = 1.16e-5 * L * (T - 20), Lc = L + C;
      return { t: 'num', q: `Con una cinta de acero calibrada a 20 °C se midió ${f3(L)} m a ${T} °C. Con α = 1,16 × 10⁻⁵ /°C, ¿cuál es la longitud corregida?`, r: Lc, un: 'm', tol: 0, abs: 0.0006,
        e: `C = α·L·(T − 20) = 1,16 × 10⁻⁵ × ${f3(L)} × ${T - 20} = ${H.fmt(C * 1000, 1)} mm. La cinta dilatada mide de menos, así que se suma: L = <b>${H.fmt(Lc, 4)} m</b>.` };
    } },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const L = z.paso(25, 60, 0.01), dh = z.paso(0.5, 4, 0.05), Dh = Math.sqrt(L * L - dh * dh);
      return { t: 'num', q: `Sobre un talud se midió una distancia inclinada de ${f2(L)} m entre dos puntos con un desnivel de ${f2(dh)} m. ¿Cuál es la distancia horizontal?`, r: Dh, un: 'm', tol: 0, abs: 0.005, e: `D<sub>h</sub> = √(L² − Δh²) = √(${f2(L)}² − ${f2(dh)}²) = <b>${f3(Dh)} m</b>.` };
    } },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const azm = z.paso(10, 340, 0.5), dec = z.paso(-8, -2, 0.5), azv = az360(azm + dec);
      return { t: 'num', q: `Con brújula se leyó un azimut magnético de ${n(azm)}° hacia la bocatoma. Si la declinación magnética es ${n(Math.abs(dec))}° al oeste, ¿cuál es el azimut verdadero?`, r: azv, un: '°', tol: 0, abs: 0.01, e: `Azimut verdadero = magnético + declinación (este positiva, oeste negativa) = ${n(azm)} − ${n(Math.abs(dec))} = <b>${n(azv)}°</b>.` };
    } },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const d = z.paso(15, 60, 0.5), th = z.paso(25, 65, 0.5), w = d * tan(th);
      return { t: 'num', q: `Para medir el ancho de un río, desde un punto A frente a un árbol en la orilla opuesta se caminan ${n(d)} m por la orilla, perpendicular a la visual, hasta B. Desde B, el ángulo entre la orilla y la visual al árbol es ${n(th)}°. ¿Cuál es el ancho del río?`, r: w, un: 'm', tol: 0, abs: 0.02,
        e: `Triángulo rectángulo en A: ancho = d·tan θ = ${n(d)} × tan ${n(th)}° = <b>${f2(w)} m</b>.` };
    } },
    { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const a = z.paso(40, 200, 0.5), b = z.paso(40, 200, 0.5), C = z.paso(35, 140, 0.5), c = Math.sqrt(a * a + b * b - 2 * a * b * cos(C));
      return { t: 'num', q: `Desde una estación E se miden las distancias a dos boyas de una laguna: EA = ${n(a)} m y EB = ${n(b)} m, con un ángulo AEB de ${n(C)}°. ¿Cuál es la distancia entre las boyas?`, r: c, un: 'm', tol: 0, abs: 0.05,
        e: `Ley del coseno: AB² = ${n(a)}² + ${n(b)}² − 2(${n(a)})(${n(b)})cos ${n(C)}° → AB = <b>${f2(c)} m</b>.` };
    } },
    { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const a = z.paso(30, 120, 0.5), b = z.paso(30, 120, 0.5), C = z.paso(40, 140, 0.5), A = 0.5 * a * b * sen(C);
      return { t: 'num', q: `Por radiación desde un punto central se midieron dos lados de una zona de la laguna: ${n(a)} m y ${n(b)} m, con un ángulo de ${n(C)}° entre ellos. ¿Cuál es el área del triángulo?`, r: A, un: 'm²', e: `A = ½·a·b·sen C = ½ × ${n(a)} × ${n(b)} × sen ${n(C)}° = <b>${f2(A)} m²</b>.` };
    } },
    { u: 2, d: 3, t: 'emp', q: 'Relacione cada instrumento con su uso principal.', col: 'Uso',
      p: [['Cinta métrica', 'Medir distancias cortas por contacto directo'], ['Brújula', 'Determinar rumbos o azimuts magnéticos'], ['Teodolito', 'Medir ángulos horizontales y verticales con precisión'], ['Estación total', 'Medir ángulos y distancias electrónicamente y registrar coordenadas'], ['Nivel', 'Determinar desniveles mediante visuales horizontales']],
      e: 'La estación total integra un teodolito electrónico con un distanciómetro.' },

    // ---------------- Unidad 3 ----------------
    { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.ent(4, 9);
      return { t: 'num', q: `¿Cuánto debe sumar el total de ángulos internos de una poligonal cerrada de ${k} vértices?`, r: (k - 2) * 180, un: '°', tol: 0, abs: 0, e: `Σ = (n − 2)·180° = (${k} − 2) × 180 = <b>${(k - 2) * 180}°</b>.` };
    } },
    { u: 3, d: 1, t: 'emp', q: 'Relacione cada tipo de poligonal con su característica.', col: 'Característica',
      p: [['Cerrada', 'Empieza y termina en el mismo punto'], ['Abierta', 'Termina en un punto distinto y sin coordenadas conocidas, por lo que no permite verificar el cierre'], ['De enlace (encuadrada)', 'Une dos puntos de coordenadas conocidas, lo que permite comprobarla']],
      e: 'Las poligonales cerradas y las de enlace permiten calcular el error de cierre.' },
    { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const N0 = z.paso(1000, 5000, 0.5), E0 = z.paso(1000, 5000, 0.5), az = z.paso(5, 355, 0.5), D = z.paso(30, 250, 0.01), modo = z.r() < 0.5, dN = D * cos(az), dE = D * sen(az);
      return { t: 'num', q: `El punto A tiene coordenadas N = ${n(N0)} m, E = ${n(E0)} m. Desde A se mide hasta el punto de muestreo B una distancia de ${f2(D)} m con azimut ${n(az)}°. ¿Cuál es la coordenada ${modo ? 'Norte' : 'Este'} de B?`, r: modo ? N0 + dN : E0 + dE, un: 'm', tol: 0, abs: 0.02,
        e: `ΔN = D·cos Az = ${f3(dN)} m; ΔE = D·sen Az = ${f3(dE)} m. ${modo ? `N<sub>B</sub> = ${n(N0)} + (${f3(dN)}) = <b>${f3(N0 + dN)} m</b>` : `E<sub>B</sub> = ${n(E0)} + (${f3(dE)}) = <b>${f3(E0 + dE)} m</b>`}.` };
    } },
    { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.ent(4, 8), err = z.ent(-40, 40) || 15, med = (k - 2) * 180 + err / 3600;
      return { t: 'num', q: `En una poligonal cerrada de ${k} vértices, la suma de los ángulos internos medidos fue ${dms(med)}${err < 0 ? '' : ''}. ¿Qué corrección (en segundos, con signo) se aplica a cada ángulo si se reparte por igual?`, r: -err / k, un: '″', tol: 0, abs: 0.06,
        e: `Teórico: ${(k - 2) * 180}°. Error = ${err > 0 ? '+' : ''}${err}″. Corrección por ángulo = −error/n = −(${err})/${k} = <b>${H.fmt(-err / k, 1)}″</b>.` };
    } },
    { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const dN = z.paso(-300, 300, 0.01), dE = z.paso(-300, 300, 0.01), modo = z.r() < 0.5, D = Math.hypot(dN, dE), Az = az360(Math.atan2(dE, dN) / RAD);
      const N1 = z.paso(2000, 6000, 0.5), E1 = z.paso(2000, 6000, 0.5);
      return { t: 'num', q: `Dos estaciones de monitoreo tienen coordenadas planas P1 (N = ${n(N1)}; E = ${n(E1)}) y P2 (N = ${f2(N1 + dN)}; E = ${f2(E1 + dE)}) en metros. ¿Cuál es ${modo ? 'la distancia horizontal entre ellas' : 'el azimut de P1 a P2'}?`, r: modo ? D : Az, un: modo ? 'm' : '°', tol: 0, abs: modo ? 0.02 : 0.02,
        e: `ΔN = ${f2(dN)}; ΔE = ${f2(dE)}. D = √(ΔN² + ΔE²) = ${f3(D)} m; Az = atan2(ΔE, ΔN) = ${H.fmt(Az, 3)}° (se ajusta al cuadrante). Respuesta: <b>${modo ? f3(D) + ' m' : H.fmt(Az, 3) + '°'}</b>.` };
    } },
    { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const P = z.paso(400, 2500, 0.5), eN = z.paso(-0.15, 0.15, 0.01) || 0.05, eE = z.paso(-0.15, 0.15, 0.01) || -0.04, e = Math.hypot(eN, eE), modo = z.r() < 0.5;
      return { t: 'num', q: `Al cerrar una poligonal de ${n(P)} m de perímetro, la suma de proyecciones dio un error de ${f2(eN)} m en Norte y ${f2(eE)} m en Este. ${modo ? '¿Cuál es el error lineal de cierre?' : 'Si la precisión se expresa como 1:N, ¿cuánto vale N?'}`, r: modo ? e : P / e, un: modo ? 'm' : '', tol: modo ? 0.01 : 0.02,
        e: `Error lineal = √((${f2(eN)})² + (${f2(eE)})²) = ${f3(e)} m; precisión = 1 : (${n(P)} ÷ ${f3(e)}) = 1:${H.fmt(P / e, 0)}. Respuesta: <b>${modo ? f3(e) + ' m' : H.fmt(P / e, 0)}</b>.` };
    } },
    { u: 3, d: 2, t: 'opc', q: 'Para georreferenciar los puntos de muestreo de un río a partir de una poligonal, ¿qué se necesita como mínimo?', o: ['Al menos un punto de coordenadas conocidas y un azimut de partida (o dos puntos conocidos)', 'Las distancias horizontales entre todos los puntos, medidas con cinta o estación total', 'Los ángulos internos de la poligonal, siempre que su suma cumpla la condición de cierre', 'Una fotografía aérea reciente de la zona, con la escala y la fecha de la toma'], e: 'Sin un punto y una orientación conocidos, la poligonal queda «flotando» en un sistema local.' },
    { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const pts = [[0, 0], [z.paso(80, 160, 1), z.paso(-20, 20, 1)], [z.paso(90, 180, 1), z.paso(70, 140, 1)], [z.paso(-20, 30, 1), z.paso(60, 130, 1)]];
      const O = [z.paso(1000, 2000, 10), z.paso(1000, 2000, 10)];
      const P = pts.map(([e, nn]) => [O[0] + e, O[1] + nn]);
      let sum = 0; for (let i = 0; i < 4; i++) { const [e1, n1] = P[i], [e2, n2] = P[(i + 1) % 4]; sum += e1 * n2 - e2 * n1; }
      const A = Math.abs(sum) / 2;
      const tabla = H.tabla(['Vértice', 'E (m)', 'N (m)'], P.map((p, i) => ['ABCD'[i], H.fmt(p[0], 0), H.fmt(p[1], 0)]));
      return { t: 'num', q: `Calcule el área del lote de una planta de tratamiento con la fórmula de Gauss (coordenadas):${tabla}`, r: A, un: 'm²', tol: 0.005,
        e: `A = ½·|Σ(E<sub>i</sub>·N<sub>i+1</sub> − E<sub>i+1</sub>·N<sub>i</sub>)| = ½·|${H.fmt(sum, 0)}| = <b>${H.fmt(A, 0)} m²</b> (${n(A / 1e4)} ha).` };
    } },
    { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const P = z.paso(500, 1500, 1), L = z.paso(80, 300, 1), eN = z.paso(0.05, 0.25, 0.01) * z.signo(), c = (-eN * L) / P;
      return { t: 'num', q: `Una poligonal de ${H.fmt(P, 0)} m de perímetro tiene un error de cierre en Norte de ${f2(eN)} m. Con la regla de la brújula (Bowditch), ¿qué corrección en Norte (con signo, en metros) recibe un lado de ${L} m?`, r: c, un: 'm', tol: 0, abs: 0.0006,
        e: `c<sub>N</sub> = −ε<sub>N</sub>·L/P = −(${f2(eN)}) × ${L} ÷ ${H.fmt(P, 0)} = <b>${H.fmt(c, 4)} m</b>.` };
    } },
    { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const az = z.paso(20, 160, 0.5), ang = z.paso(60, 200, 0.5), r = az360(az + 180 + ang);
      return { t: 'num', q: `El azimut del lado AB es ${n(az)}°. En B se mide un ángulo horizontal a la derecha (desde A hacia C, en sentido horario) de ${n(ang)}°. ¿Cuál es el azimut de BC?`, r, un: '°', tol: 0, abs: 0.01,
        e: `Az<sub>BC</sub> = Az<sub>AB</sub> + 180° + ángulo a la derecha (restando 360° si pasa) = ${n(az)} + 180 + ${n(ang)} = <b>${n(r)}°</b>.` };
    } },

    // ---------------- Unidad 4 ----------------
    { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const cA = z.paso(10, 120, 0.001), va = z.paso(0.8, 2.8, 0.001), vd = z.paso(0.5, 3.2, 0.001), cB = cA + va - vd;
      return { t: 'num', q: `La cota del BM A es ${f3(cA)} m. El nivel lee ${f3(va)} m en A (vista atrás) y ${f3(vd)} m en B (vista adelante). ¿Cuál es la cota de B?`, r: cB, un: 'm', tol: 0, abs: 0.0006,
        e: `AI = ${f3(cA)} + ${f3(va)} = ${f3(cA + va)} m; cota B = AI − ${f3(vd)} = <b>${f3(cB)} m</b>.` };
    } },
    { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const dh = z.paso(0.2, 8, 0.05) * z.signo(), D = z.paso(50, 600, 5), p = (100 * dh) / D;
      return { t: 'num', q: `Entre dos puntos de un canal hay ${n(D)} m de distancia horizontal y un desnivel de ${f2(Math.abs(dh))} m (${dh < 0 ? 'baja' : 'sube'} en el sentido del recorrido). ¿Cuál es la pendiente en porcentaje? (con signo: negativa si baja)`, r: p, un: '%', tol: 0, abs: 0.006,
        e: `p = Δh/D × 100 = ${dh < 0 ? '−' : ''}${f2(Math.abs(dh))} ÷ ${n(D)} × 100 = <b>${H.fmt(p, 3)} %</b>.` };
    } },
    { u: 4, d: 1, t: 'gen', g: (z) => {
      const cs = [z.paso(20, 40, 0.01), z.paso(20, 40, 0.01), z.paso(20, 40, 0.01)];
      const L = ['A', 'B', 'C'], orden = cs.map((c, i) => [c, L[i]]).sort((a, b) => b[0] - a[0]);
      return { t: 'opc', q: `Tres puntos de un terreno tienen cotas A = ${f2(cs[0])} m, B = ${f2(cs[1])} m y C = ${f2(cs[2])} m. ¿Hacia dónde escurriría naturalmente el agua?`, o: [`De ${orden[0][1]} hacia ${orden[2][1]}`, `De ${orden[2][1]} hacia ${orden[0][1]}`, `De ${orden[1][1]} hacia ${orden[0][1]}`, 'No escurre: el agua no depende de las cotas'],
        e: `El agua escurre de la cota mayor (${orden[0][1]}, ${f2(orden[0][0])} m) a la menor (${orden[2][1]}, ${f2(orden[2][0])} m).` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const c0 = z.paso(50, 100, 0.001), filas = []; let cota = c0;
      for (let i = 0; i < 3; i++) { const va = z.paso(0.6, 2.9, 0.001), vd = z.paso(0.4, 3.1, 0.001); filas.push([va, vd]); cota += va - vd; }
      const tabla = H.tabla(['Armada', 'Vista atrás (m)', 'Vista adelante (m)'], filas.map((f, i) => [i + 1, f3(f[0]), f3(f[1])]));
      const sa = filas.reduce((a, f) => a + f[0], 0), sd = filas.reduce((a, f) => a + f[1], 0);
      return { t: 'num', q: `Se nivela desde un BM de cota ${f3(c0)} m hasta la entrada de un tanque con tres armadas:${tabla}¿Cuál es la cota de la entrada del tanque?`, r: cota, un: 'm', tol: 0, abs: 0.0006,
        e: `Δh = ΣV(+) − ΣV(−) = ${f3(sa)} − ${f3(sd)} = ${f3(sa - sd)} m; cota = ${f3(c0)} + (${f3(sa - sd)}) = <b>${f3(cota)} m</b>.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const c0 = z.paso(20, 80, 0.01), p = z.elegir([0.3, 0.5, 0.8, 1, 1.5, 2]), L = z.paso(50, 800, 5), c = c0 - (p / 100) * L;
      return { t: 'num', q: `Una tubería de alcantarillado sale de un pozo con cota de fondo ${f2(c0)} m y baja con pendiente de ${n(p)} %. ¿Cuál es la cota de fondo a ${n(L)} m?`, r: c, un: 'm', tol: 0, abs: 0.006, e: `Desnivel = ${n(p / 100)} × ${n(L)} = ${f3((p / 100) * L)} m; cota = ${f2(c0)} − ${f3((p / 100) * L)} = <b>${f3(c)} m</b>.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const D = z.paso(40, 300, 0.1), a = z.paso(-12, 12, 0.25) || 4, hi = z.paso(1.4, 1.7, 0.01), hm = z.paso(1.3, 2, 0.01), dh = D * tan(a) + hi - hm;
      return { t: 'num', q: `Nivelación trigonométrica: distancia horizontal ${n(D)} m, ángulo vertical ${n(a)}°, altura del instrumento ${f2(hi)} m y altura del prisma ${f2(hm)} m. ¿Cuál es el desnivel entre la estación y el punto visado? (con signo)`, r: dh, un: 'm', tol: 0, abs: 0.006,
        e: `Δh = D·tan α + hi − hm = ${n(D)} × tan(${n(a)}°) + ${f2(hi)} − ${f2(hm)} = <b>${f3(dh)} m</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', g: (z) => {
      const K = z.paso(0.5, 4, 0.1), tol = 12 * Math.sqrt(K), err = H.r2(tol * z.elegir([0.4, 0.7, 1.3, 1.8]), 0), ok = err <= tol;
      return { t: 'opc', q: `Una nivelación cerrada de ${n(K)} km tuvo un error de cierre de ${err} mm. Si la tolerancia es 12√K mm (K en km), ¿qué se concluye?`, o: [ok ? 'Se acepta y el error se compensa' : 'Se rechaza: hay que repetir la nivelación', ok ? 'Se rechaza: hay que repetir la nivelación' : 'Se acepta y el error se compensa', 'Se acepta sin compensar', 'No se puede saber sin las cotas'],
        e: `Tolerancia = 12√${n(K)} = ${H.fmt(tol, 1)} mm. Error ${err} mm ${ok ? '≤' : '&gt;'} tolerancia → <b>${ok ? 'se acepta y se compensa' : 'se rechaza'}</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.ent(4, 8), err = (z.paso(4, 20, 1) * z.signo()) / 1000, i = z.ent(2, k), c = (-err * i) / k;
      return { t: 'num', q: `Una nivelación cerrada con ${k} armadas tiene un error de cierre de ${H.fmt(err * 1000, 0)} mm. Si se compensa proporcionalmente al número de armadas, ¿qué corrección (con signo, en mm) recibe la cota del punto obtenido en la armada ${i}?`, r: c * 1000, un: 'mm', tol: 0, abs: 0.06,
        e: `Corrección acumulada = −error × i/n = −(${H.fmt(err * 1000, 0)}) × ${i}/${k} = <b>${H.fmt(c * 1000, 1)} mm</b>.` };
    } },

    { u: 4, d: 1, t: 'vf', q: 'En la nivelación geométrica, la vista atrás se suma a la cota conocida para obtener la altura instrumental, y la vista adelante se resta de esa altura.', v: true, e: 'Verdadero: AI = cota + V(+) y cota nueva = AI − V(−).' },
    { u: 4, d: 2, t: 'opc', q: '¿Por qué se recomienda que, en cada armada, las distancias de la vista atrás y de la vista adelante sean aproximadamente iguales?', o: ['Para compensar el error de colimación del nivel y los efectos de curvatura y refracción', 'Para que la suma de vistas atrás sea igual a la de vistas adelante en todo el circuito', 'Porque la mira solo puede leerse con precisión a una distancia fija del instrumento', 'Para eliminar los errores de lectura de la mira que comete el operador en cada armada'], e: 'Con distancias iguales, esos errores afectan por igual a ambas lecturas y se cancelan en la diferencia.' },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const p = z.paso(0.5, 60, 0.5), a = Math.atan(p / 100) / RAD;
      return { t: 'num', q: `Un talud junto a una quebrada tiene una pendiente de ${n(p)} %. ¿A qué ángulo de inclinación (en grados) corresponde?`, r: a, un: '°', tol: 0, abs: 0.02, e: `θ = arctan(p/100) = arctan(${n(p / 100)}) = <b>${H.fmt(a, 2)}°</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const D = z.paso(20, 80, 0.5), ab = z.paso(-6, -1, 0.25), at = z.paso(12, 35, 0.25), h = D * (tan(at) - tan(ab));
      return { t: 'num', q: `Desde un teodolito a ${n(D)} m (distancia horizontal) de un tanque elevado se miden un ángulo vertical de ${n(at)}° hacia la parte superior del tanque y de ${n(ab)}° hacia su base. ¿Qué altura tiene el tanque, de la base a la parte superior?`, r: h, un: 'm', tol: 0, abs: 0.02,
        e: `h = D·(tan α<sub>sup</sub> − tan α<sub>base</sub>) = ${n(D)} × (tan ${n(at)}° − tan(${n(ab)}°)) = <b>${f2(h)} m</b>.` };
    } },

    // ---------------- Unidad 5 ----------------
    { u: 5, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const e = z.elegir([1, 2, 5, 10]), c1 = z.ent(10, 60) * e, d = z.paso(10, 40, 0.5), d1 = H.r2(d * z.u(0.15, 0.85), 1), c = c1 + (e * d1) / d;
      return { t: 'num', q: `Un punto está entre las curvas de nivel de ${c1} m y ${c1 + e} m. La distancia entre las curvas, pasando por el punto, es ${n(d)} mm en el plano, y el punto está a ${n(d1)} mm de la curva de ${c1} m. ¿Cuál es su cota interpolada?`, r: c, un: 'm', tol: 0, abs: 0.006,
        e: `cota = ${c1} + ${e} × (${n(d1)}/${n(d)}) = <b>${f3(c)} m</b>.` };
    } },
    { u: 5, d: 1, t: 'multi', q: '¿Cuáles son propiedades de las curvas de nivel? Marque todas las que apliquen.',
      o: ['Unen puntos de igual cota', 'No se cruzan entre sí (salvo en acantilados con voladizo)', 'Si están muy juntas, la pendiente es fuerte', 'Al cruzar un cauce forman una «V» que apunta aguas arriba', 'Si están muy separadas, el terreno es abrupto', 'Las curvas cerradas siempre indican una depresión'], c: [0, 1, 2, 3],
      e: 'Curvas separadas indican terreno suave; una curva cerrada puede ser una cima o una depresión (se distingue por las cotas).' },
    { u: 5, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const e = z.elegir([1, 2, 5, 10, 20]), c1 = z.ent(5, 40) * e + z.elegir([0.3, 0.6, 0.8]) * e, c2 = c1 + z.ent(4, 15) * e + 0.5 * e, cnt = Math.floor(c2 / e) - Math.ceil(c1 / e) + 1;
      return { t: 'num', q: `En un mapa con equidistancia de ${e} m, ¿cuántas curvas de nivel se cruzan al ir de un punto de cota ${n(c1)} m a otro de cota ${n(c2)} m (pendiente continua)?`, r: cnt, un: 'curvas', tol: 0, abs: 0,
        e: `Curvas múltiplos de ${e} entre ${n(c1)} y ${n(c2)}: de ${Math.ceil(c1 / e) * e} a ${Math.floor(c2 / e) * e} → <b>${cnt}</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.elegir([1000, 2000, 5000, 10000]), e = z.elegir([1, 2, 5, 10]), dmm = z.paso(3, 25, 0.5), D = (dmm / 1000) * E, p = (100 * e) / D;
      return { t: 'num', q: `En un plano 1:${H.fmt(E, 0)} con equidistancia de ${e} m, dos curvas consecutivas están separadas ${n(dmm)} mm a lo largo de una ladera. ¿Cuál es la pendiente media en porcentaje?`, r: p, un: '%', tol: 0.01,
        e: `Distancia real = ${n(dmm)} mm × ${H.fmt(E, 0)} = ${n(D)} m; pendiente = ${e} ÷ ${n(D)} × 100 = <b>${H.fmt(p, 2)} %</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const dx = z.elegir([1, 1.5, 2, 2.5]), h = [0, ...Array.from({ length: 4 }, () => z.paso(0.3, 2.4, 0.05)), 0];
      let A = 0; for (let i = 0; i < h.length - 1; i++) A += ((h[i] + h[i + 1]) / 2) * dx;
      const tabla = H.tabla(['Distancia desde la orilla (m)'].concat(h.map((x, i) => n(i * dx))), [['Profundidad (m)'].concat(h.map((x) => f2(x)))]);
      return { t: 'num', q: `Sección transversal de una quebrada (profundidades cada ${n(dx)} m):${tabla}Con el método de los trapecios, ¿cuál es el área mojada de la sección?`, r: A, un: 'm²', tol: 0.01,
        e: `A = Σ (h<sub>i</sub> + h<sub>i+1</sub>)/2 × ${n(dx)} = <b>${f3(A)} m²</b>. Multiplicada por la velocidad media, da el caudal.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const cs = [z.paso(80, 150, 0.1)], D = [0]; let L = 0;
      for (let i = 0; i < 3; i++) { const d = z.paso(150, 600, 10); L += d; D.push(L); cs.push(H.r2(cs[i] - (d * z.paso(0.2, 2.5, 0.1)) / 100, 2)); }
      const p = ((cs[0] - cs[3]) / L) * 100;
      const tabla = H.tabla(['Abscisa (m)'].concat(D.map((x) => H.fmt(x, 0))), [['Cota del fondo (m)'].concat(cs.map((c) => f2(c)))]);
      return { t: 'num', q: `Perfil longitudinal de un arroyo:${tabla}¿Cuál es la pendiente media del tramo completo en porcentaje?`, r: p, un: '%', tol: 0.01, e: `p = (${f2(cs[0])} − ${f2(cs[3])}) ÷ ${H.fmt(L, 0)} × 100 = <b>${H.fmt(p, 3)} %</b>.` };
    } },
    { u: 5, d: 2, t: 'opc', q: 'En un mapa topográfico, ¿qué representa una línea que une los puntos más altos y separa el escurrimiento hacia dos cuencas distintas?', o: ['La divisoria de aguas (parteaguas)', 'El talweg (vaguada)', 'Una curva de nivel índice (maestra)', 'El perfil longitudinal (del cauce)'], e: 'La divisoria delimita la cuenca: el agua que cae a cada lado escurre hacia un cauce distinto.' },
    { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const A1 = z.paso(2, 12, 0.1), A2 = z.paso(2, 12, 0.1), L = z.paso(10, 50, 1), V = ((A1 + A2) / 2) * L;
      return { t: 'num', q: `Para dragar un canal se calcularon dos secciones transversales de excavación separadas ${L} m: A₁ = ${n(A1)} m² y A₂ = ${n(A2)} m². Con el método de las áreas medias, ¿cuál es el volumen a excavar entre ellas?`, r: V, un: 'm³', e: `V = (A₁ + A₂)/2 × L = (${n(A1)} + ${n(A2)})/2 × ${L} = <b>${n(V)} m³</b>.` };
    } },
    { u: 5, d: 3, t: 'opc', q: 'Al cruzar un cauce, las curvas de nivel forman una «V». ¿Hacia dónde apunta el vértice de la «V»?', o: ['Aguas arriba (hacia las cotas mayores)', 'Aguas abajo (hacia la desembocadura)', 'Siempre hacia el norte', 'Hacia la orilla derecha'], e: 'Esta regla permite identificar en el mapa el sentido del flujo y trazar la red de drenaje.' },
    { u: 5, d: 3, t: 'orden', q: 'Ordene los pasos para delimitar una cuenca hidrográfica sobre un mapa topográfico.', p: ['Ubicar el punto de salida (cierre) sobre el cauce', 'Identificar la red de drenaje y su sentido de flujo', 'Trazar la divisoria por los puntos más altos, perpendicular a las curvas de nivel', 'Cerrar la divisoria en el punto de salida', 'Medir el área encerrada'], e: 'La divisoria se traza desde y hasta el punto de cierre, cortando las curvas de nivel en ángulo recto.' },

    // ---------------- Unidad 6 ----------------
    { u: 6, d: 1, t: 'opc', q: '¿Cuál es el marco geodésico de referencia oficial de Colombia, adoptado por el IGAC?', o: ['MAGNA-SIRGAS', 'WGS-72', 'Bogotá Observatorio (datum de 1941) como único sistema vigente', 'NAD-27'], e: 'MAGNA-SIRGAS es la densificación nacional del Sistema de Referencia Geocéntrico para las Américas; desde 2020, la proyección plana oficial es el Origen Nacional (CTM12).' },
    { u: 6, d: 1, t: 'clas', q: 'Clasifique cómo se representaría cada elemento en un SIG.', col: 'Representación', cats: ['Punto', 'Línea', 'Polígono', 'Ráster'],
      p: [['Punto de muestreo de calidad del agua', 0], ['Río o quebrada (a escala regional)', 1], ['Laguna o embalse', 2], ['Modelo digital de elevación', 3], ['Imagen satelital', 3], ['Límite de una cuenca', 2], ['Red de tuberías', 1]],
      e: 'Los datos vectoriales usan puntos, líneas y polígonos; los ráster son mallas de celdas con un valor cada una.' },
    { u: 6, d: 1, t: 'opc', q: '¿Cuántos satélites necesita como mínimo un receptor GNSS para calcular una posición en tres dimensiones?', o: ['4', '1', '2', '12'], e: 'Tres satélites para la posición y uno más para resolver el error del reloj del receptor.' },
    { u: 6, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const d = z.ent(1, 12), m = z.ent(0, 59), s = z.ent(0, 59), dec = d + m / 60 + s / 3600;
      return { t: 'num', q: `La latitud de un punto de muestreo es ${d}° ${String(m).padStart(2, '0')}′ ${String(s).padStart(2, '0')}″ N. ¿Cuál es en grados decimales?`, r: dec, un: '°', tol: 0, abs: 0.00015, e: `${d} + ${m}/60 + ${s}/3600 = <b>${H.fmt(dec, 5)}°</b>.` };
    } },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const res = z.elegir([10, 20, 30]), A = z.paso(0.5, 12, 0.1), px = (A * 1e6) / (res * res);
      return { t: 'num', q: `En una imagen satelital con píxeles de ${res} m × ${res} m, ¿cuántos píxeles cubre aproximadamente un embalse de ${n(A)} km²?`, r: px, un: 'píxeles', tol: 0.01, e: `Área del píxel = ${res * res} m²; ${n(A)} km² = ${H.fmt(A * 1e6, 0)} m² → ${H.fmt(A * 1e6, 0)} ÷ ${res * res} = <b>${H.fmt(px, 0)} píxeles</b>.` };
    } },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const w = z.elegir([15, 20, 30]), L = z.paso(0.5, 8, 0.1), A = (2 * w * L * 1000) / 1e4;
      return { t: 'num', q: `En un SIG se genera una zona de protección (buffer) de ${w} m a cada lado de una quebrada de ${n(L)} km de longitud para delimitar su ronda hídrica. ¿Qué área aproximada ocupa, en hectáreas? (desprecie los extremos y las curvas)`, r: A, un: 'ha', e: `A ≈ 2 × ${w} m × ${H.fmt(L * 1000, 0)} m = ${H.fmt(2 * w * L * 1000, 0)} m² = <b>${n(A)} ha</b>.` };
    } },
    { u: 6, d: 2, t: 'emp', q: 'Relacione cada formato con el tipo de dato que almacena.', col: 'Tipo de dato',
      p: [['Shapefile (.shp)', 'Vectorial: puntos, líneas o polígonos con atributos'], ['GeoTIFF (.tif)', 'Ráster georreferenciado'], ['KML/KMZ', 'Vectorial para visualizar en Google Earth'], ['CSV con columnas de coordenadas', 'Tabla de puntos que el SIG puede convertir en capa']],
      e: 'Elegir el formato adecuado facilita intercambiar información entre programas.' },
    { u: 6, d: 2, t: 'opc', q: '¿Cuál es la diferencia entre coordenadas geográficas y coordenadas planas (proyectadas)?', o: ['Geográficas: latitud y longitud en grados sobre el elipsoide; planas: Norte y Este en metros sobre una proyección', 'Geográficas: Norte y Este en metros sobre el elipsoide; planas: latitud y longitud en grados sobre un plano', 'Son el mismo sistema: solo cambia el nombre según se usen en mapas impresos o digitales', 'Geográficas: altura sobre el nivel del mar; planas: Norte y Este en metros sobre el terreno'], e: 'Para medir distancias y áreas en metros se trabaja con coordenadas planas, por ejemplo en el Origen Nacional (CTM12).' },
    { u: 6, d: 2, t: 'opc', q: 'Un estudiante superpone en un SIG una capa de puntos de muestreo en MAGNA-SIRGAS y una capa de ríos en un datum antiguo sin transformarla. ¿Qué problema es probable?', o: ['Las capas aparecerán desplazadas entre sí', 'Las capas cambiarán de color', 'Se borrarán los atributos', 'Ninguno: el datum no influye en la posición'], e: 'Cada datum define un origen y un elipsoide; sin transformar, los mismos lugares quedan en posiciones distintas.' },
    { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const ds = z.ent(5, 90), D = ds * 30.9;
      return { t: 'num', q: `Dos estaciones están sobre el mismo meridiano y sus latitudes difieren en ${ds}″. Si 1″ de latitud equivale a unos 30,9 m, ¿cuál es la distancia aproximada entre ellas?`, r: D, un: 'm', tol: 0.01, e: `D ≈ ${ds} × 30,9 = <b>${H.fmt(D, 1)} m</b>.` };
    } },
    { u: 6, d: 3, t: 'opc', q: 'Para estudiar la susceptibilidad a inundación de un barrio junto a un río, ¿qué combinación de capas en un SIG es más útil?', o: ['Modelo digital de elevación, red de drenaje, predios y registros históricos de inundación', 'La imagen satelital más reciente, la malla vial y los nombres de los barrios', 'Los límites de las veredas, la red de acueducto y la división política municipal', 'La red de vías principales, los paraderos de transporte y los colegios del barrio'], e: 'El análisis cruza el relieve (zonas bajas), la cercanía al cauce y los elementos expuestos.' },
    { u: 6, d: 3, t: 'opc', q: '¿Qué técnica GNSS permite obtener precisión centimétrica en tiempo real para un levantamiento topográfico?', o: ['RTK (cinemático en tiempo real) con una base de referencia', 'Un GPS de celular en modo autónomo, sin ninguna corrección', 'Posicionamiento estático rápido, procesado días después en oficina', 'Navegador GNSS de mano con corrección por satélites SBAS'], e: 'El RTK aplica correcciones diferenciales de una estación base y alcanza precisiones de pocos centímetros.' },
  ];

  SIM.registrar({
    id: 'topografia', nombre: 'Topografía y Geomática', codigo: '41090211', simulador: 'https://apandrespenaloza.github.io/simulador_topografia_geomatica_ing_agua/', corto: 'Topografía',
    unidades: [
      { titulo: 'Conceptos Fundamentales de Topografía y Escalas', desc: 'Unidades, errores y escalas; áreas y distancias sobre mapas de cuerpos de agua.' },
      { titulo: 'Planimetría y Medición de Ángulos y Distancias', desc: 'Cinta, brújula, teodolito y estación total; perímetros de lagunas y tramos de ríos.' },
      { titulo: 'Poligonales y Cálculo de Coordenadas', desc: 'Tipos de poligonales, ajuste angular y lineal; georreferenciación de puntos.' },
      { titulo: 'Altimetría y Nivelación', desc: 'Nivelación geométrica y trigonométrica; cotas, pendientes y escurrimiento.' },
      { titulo: 'Representación del Relieve y Curvas de Nivel', desc: 'Interpolación, perfiles y secciones; curvas de nivel en zonas de drenaje.' },
      { titulo: 'Fundamentos de Geomática y SIG', desc: 'MAGNA-SIRGAS, GNSS, capas vectoriales y ráster; redes hídricas.' },
    ],
    formulario: {
      1: ['D real = d plano × E; A real = a plano × E²; 1 ha = 10.000 m²', 'Precisión 1:N con N = distancia/error', '1° = 60′ = 3.600″; 360° = 400 gon', 'Corrección por temperatura: C = α·L·(T − 20 °C); α acero = 1,16 × 10⁻⁵ /°C', 'D<sub>h</sub> = D·cos α = √(D² − Δh²)', 'A triángulo = ½·a·b·sen C; ley del coseno: c² = a² + b² − 2ab·cos C', 'Contraazimut = Az ± 180°; Az verdadero = Az magnético + declinación (E +, O −)'],
      2: ['Σ ángulos internos = (n − 2)·180°', 'ΔN = D·cos Az; ΔE = D·sen Az', 'D = √(ΔN² + ΔE²); Az = atan2(ΔE, ΔN)', 'Error lineal = √(ε<sub>N</sub>² + ε<sub>E</sub>²); precisión = 1 : (perímetro/error)', 'Bowditch: c = −ε·L<sub>lado</sub>/Perímetro', 'Área de Gauss = ½·|Σ(E<sub>i</sub>N<sub>i+1</sub> − E<sub>i+1</sub>N<sub>i</sub>)|', 'Az<sub>BC</sub> = Az<sub>AB</sub> + 180° + ángulo a la derecha', 'AI = cota + V(+); cota = AI − V(−); Δh = ΣV(+) − ΣV(−)', 'Pendiente % = Δh/D × 100; tolerancia = 12√K mm', 'Trigonométrica: Δh = D·tan α + hi − hm'],
      3: ['Interpolación: cota = c₁ + e·(d₁/d)', 'Pendiente = equidistancia / distancia horizontal', 'Área por trapecios: Σ (h<sub>i</sub> + h<sub>i+1</sub>)/2 · Δx', 'Volumen por áreas medias: V = (A₁ + A₂)/2 · L', '1″ de latitud ≈ 30,9 m', 'Área de píxel = resolución²; buffer ≈ 2 × ancho × longitud'],
    },
    items: items.map((b) => (b.t === 'gen' ? Object.assign({}, b, { g: (z, nv, h) => limpiar(b.g(z, nv, h)) }) : b)),
    abp: {
      ctx: '<p><b>Caso.</b> Un barrio construido junto a una quebrada se inunda en cada temporada de lluvias. La alcaldía necesita un plano para delimitar la ronda hídrica y la zona inundable, y decidir qué viviendas están en riesgo.</p>',
      q: 'Proponga el levantamiento topográfico y la representación cartográfica: instrumentos y método, control de calidad (cierres), qué medir en la quebrada, productos cartográficos y sistema de referencia, y cómo delimitaría la zona inundable (máx. 180 palabras).',
      lim: 180,
      rub: [['Define instrumentos y método de levantamiento', ['estacion total', 'gnss', 'gps', 'rtk'], ['poligonal', 'radiacion']], ['Controla calidad con cierres o tolerancias', ['cierre', 'tolerancia', 'precision']], ['Incluye nivelación, perfil o secciones de la quebrada', ['nivelacion', 'cota'], ['seccion', 'perfil']], ['Genera curvas de nivel o modelo digital en un sistema oficial', ['curvas de nivel', 'modelo digital', 'mde'], ['magna', 'origen nacional', 'ctm12']], ['Delimita la ronda o la zona inundable', ['ronda', 'inundable', 'inundacion']]],
      m: 'Haría una poligonal cerrada de apoyo con estación total, amarrada a dos puntos GNSS medidos con RTK en MAGNA-SIRGAS, y desde sus vértices levantaría por radiación las viviendas, las vías y las orillas de la quebrada. Como control de calidad, verificaría el cierre angular y lineal de la poligonal, con una precisión mínima de 1:10.000, y el cierre de la nivelación dentro de la tolerancia de 12√K mm. En la quebrada mediría el perfil longitudinal del fondo y secciones transversales cada 20 m, con cotas de nivelación geométrica. Con esos puntos generaría curvas de nivel cada 0,5 m y un modelo digital de elevación en el Origen Nacional (CTM12). Finalmente, delimitaría la ronda hídrica de 30 m desde el cauce y la zona inundable, marcando las viviendas por debajo de la cota máxima de inundación registrada, y entregaría un plano con esas capas en un SIG.',
    },
  });
})();
