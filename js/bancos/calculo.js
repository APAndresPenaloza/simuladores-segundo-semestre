/* Banco: Cálculo Diferencial Aplicado (41090209). Casi todas las preguntas son generadores con datos al azar. */
(function () {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = (n) => String(n).split('').map((c) => (c === '-' ? '⁻' : SUP[c])).join('');
  const H = SIM.motor.H;
  const nf = (x) => (Number.isInteger(x) ? String(Math.abs(x)) : H.fmtN(Math.abs(x)));
  // Polinomio con coeficientes de mayor a menor grado: [3, -2, 5] → 3x² − 2x + 5
  function poli(coefs, v = 'x') {
    const n = coefs.length - 1; let s = '';
    coefs.forEach((c, i) => {
      if (!c) return;
      const g = n - i, a = Math.abs(c);
      const signo = c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '');
      const coef = a === 1 && g > 0 ? '' : nf(a);
      s += signo + coef + (g === 0 ? '' : g === 1 ? v : v + sup(g));
    });
    return s || '0';
  }
  const lim = (a, expr, v = 'x') => `lím<sub>${v}→${a}</sub> ${expr}`;
  const par = (x) => (x < 0 ? `(−${nf(x)})` : nf(x));
  const conSigno = (x) => (x < 0 ? `− ${nf(x)}` : `+ ${nf(x)}`);
  const PI = Math.PI;
  const menos = (t) => (typeof t === 'string' ? t.replace(/(^|[\s(\[{=:;,/·>])-(\d)/g, '$1−$2') : t);
  const limpiar = (it) => { it.q = menos(it.q); it.e = menos(it.e); if (it.o) it.o = it.o.map(menos); return it; };

  SIM.registrar({
    id: 'calculo', nombre: 'Cálculo Diferencial Aplicado', codigo: '41090209', simulador: 'https://apandrespenaloza.github.io/simulador_calculo_diferencial_ing_agua/', corto: 'Cálculo',
    unidades: [
      { titulo: 'Números Reales y Desigualdades', desc: 'Intervalos, inecuaciones y valor absoluto; rangos de variables físicas del agua.' },
      { titulo: 'Funciones y Modelos Matemáticos', desc: 'Funciones lineales, cuadráticas, exponenciales y logarítmicas; volúmenes y caudales.' },
      { titulo: 'Límites y Continuidad', desc: 'Límites algebraicos, al infinito e infinitos; continuidad; estabilización de concentraciones.' },
      { titulo: 'La Derivada y Reglas de Derivación', desc: 'Definición, reglas básicas y regla de la cadena; tasas de cambio de volumen y velocidad.' },
      { titulo: 'Derivación Implícita y Razones de Cambio', desc: 'Variables relacionadas y derivadas de orden superior; llenado y vaciado de tanques.' },
      { titulo: 'Aplicaciones de la Derivada (Máximos y Mínimos)', desc: 'Criterios de primera y segunda derivada, concavidad y optimización de recipientes y canales.' },
    ],
    formulario: {
      1: ['|x − a| ≤ b ⇔ a − b ≤ x ≤ a + b', '|x − a| ≥ b ⇔ x ≤ a − b o x ≥ a + b', 'Al multiplicar o dividir por un negativo, la desigualdad se invierte.', 'Vértice de ax² + bx + c: x = −b/(2a)',
        'Crecimiento o decaimiento: C(t) = C₀·e<sup>−kt</sup>; P(t) = P₀(1 + r)<sup>t</sup>', 'ln(a·b) = ln a + ln b; ln(a<sup>n</sup>) = n·ln a; pH = −log[H⁺]', '°C = 5(°F − 32)/9; V cilindro = πr²h'],
      2: ['lím<sub>x→0</sub> sen(x)/x = 1', 'Racionalizar: multiplicar por el conjugado (√A + B)', 'Grado igual en el infinito: cociente de coeficientes principales', 'f′(x) = lím<sub>h→0</sub> [f(x + h) − f(x)]/h',
        '(xⁿ)′ = n·xⁿ⁻¹; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²', '(eᵘ)′ = eᵘ·u′; (ln u)′ = u′/u; (sen u)′ = cos u·u′', 'Recta tangente: y = f(a) + f′(a)(x − a)'],
      3: ['Cilindro: V = πr²h; área lateral 2πrh', 'Cono: V = (1/3)πr²h; si r/h = R/H, V = (π/3)(R/H)²h³', 'Esfera: V = (4/3)πr³', 'Pitágoras: x² + y² = s²',
        'Máximo si f′(c) = 0 y f″(c) &lt; 0; mínimo si f″(c) &gt; 0', 'Inflexión: f″ cambia de signo', 'Canal rectangular: A = b·y; perímetro mojado P = b + 2y'],
    },
    items: ([
      // ---------------- Unidad 1 ----------------
      { u: 1, d: 1, t: 'vf', q: 'Si a &lt; b y se multiplican ambos lados por un número negativo, la desigualdad se invierte.', v: true, e: 'Verdadero. Por ejemplo, 2 &lt; 5 pero −2 &gt; −5.' },
      { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const h0 = z.paso(0.5, 2, 0.1), r = z.paso(0.1, 0.6, 0.05), hmax = z.paso(4, 8, 0.5), t = (hmax - h0) / r;
        return { t: 'num', q: `El nivel de un tanque sube según h(t) = ${H.fmtN(h0)} + ${H.fmtN(r)}t (m, t en horas). Si el nivel no puede superar ${H.fmtN(hmax)} m, ¿hasta qué tiempo máximo puede llenarse?`, r: t, un: 'h',
          e: `${H.fmtN(h0)} + ${H.fmtN(r)}t ≤ ${H.fmtN(hmax)} → t ≤ (${H.fmtN(hmax)} − ${H.fmtN(h0)}) ÷ ${H.fmtN(r)} = <b>${H.fmtN(t)} h</b>.` };
      } },
      { u: 1, d: 1, t: 'gen', g: (z) => {
        const a = z.ent(-6, 3), b = a + z.ent(2, 8);
        return { t: 'opc', q: `¿Cómo se escribe en notación de intervalo el conjunto {x ∈ ℝ : ${a} &lt; x ≤ ${b}}?`, o: [`(${a}, ${b}]`, `[${a}, ${b})`, `[${a}, ${b}]`, `(${a}, ${b})`], e: `El extremo ${a} no se incluye (paréntesis) y el ${b} sí (corchete).` };
      } },
      { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const T0 = z.ent(18, 30), d = z.elegir([1.5, 2, 2.5, 3, 4]), sup_ = z.r() < 0.5;
        return { t: 'num', q: `La temperatura de un proceso de tratamiento debe cumplir |T − ${T0}| ≤ ${H.fmtN(d)} (°C). ¿Cuál es la temperatura ${sup_ ? 'máxima' : 'mínima'} permitida?`, r: sup_ ? T0 + d : T0 - d, un: '°C', tol: 0, abs: 0.01,
          e: `|T − ${T0}| ≤ ${H.fmtN(d)} ⇔ ${H.fmtN(T0 - d)} ≤ T ≤ ${H.fmtN(T0 + d)}. La ${sup_ ? 'máxima' : 'mínima'} es <b>${H.fmtN(sup_ ? T0 + d : T0 - d)} °C</b>.` };
      } },
      { u: 1, d: 1, t: 'gen', g: (z) => {
        const a = z.ent(2, 5), b = z.ent(1, 9), c = b + a * z.ent(1, 4), s = (b - c) / a;
        return { t: 'opc', q: `Resuelva: ${b} − ${a}x &gt; ${c}`, o: [`x &lt; ${H.fmtN(s)}`, `x &gt; ${H.fmtN(s)}`, `x &lt; ${H.fmtN(-s)}`, `x &gt; ${H.fmtN(-s)}`], e: `−${a}x &gt; ${c - b} → al dividir entre −${a} se invierte: <b>x &lt; ${H.fmtN(s)}</b>.` };
      } },
      { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const P0 = z.paso(10, 30, 5), m = z.elegir([0.4, 0.5, 0.8, 1.2]), Pmin = P0 + m * z.ent(5, 15), Pmax = Pmin + m * z.ent(10, 30), cual = z.r() < 0.5;
        const hmin = (Pmin - P0) / m, hmax = (Pmax - P0) / m;
        return { t: 'num', q: `La presión en un punto de la red es P = ${H.fmtN(P0)} + ${H.fmtN(m)}·h (kPa), donde h es la altura del agua en el tanque (m). Si P debe estar entre ${H.fmtN(Pmin)} y ${H.fmtN(Pmax)} kPa, ¿cuál es la altura ${cual ? 'máxima' : 'mínima'} permitida?`, r: cual ? hmax : hmin, un: 'm',
          e: `${H.fmtN(Pmin)} ≤ ${H.fmtN(P0)} + ${H.fmtN(m)}h ≤ ${H.fmtN(Pmax)} → ${H.fmtN(hmin)} ≤ h ≤ ${H.fmtN(hmax)}. Respuesta: <b>${H.fmtN(cual ? hmax : hmin)} m</b>.` };
      } },
      { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const r1 = z.ent(1, 4), r2 = r1 + z.ent(3, 7), S = r1 + r2, K = r1 * r2;
        return { t: 'num', q: `La concentración de un trazador en un punto del río es C(t) = −t² + ${S}t (mg/L), con t en horas. ¿Durante cuántas horas se cumple C(t) ≥ ${K}?`, r: r2 - r1, un: 'h', tol: 0, abs: 0.01,
          e: `−t² + ${S}t ≥ ${K} ⇔ t² − ${S}t + ${K} ≤ 0 ⇔ (t − ${r1})(t − ${r2}) ≤ 0 ⇔ ${r1} ≤ t ≤ ${r2}. Duración: <b>${r2 - r1} h</b>.` };
      } },
      { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(2, 5), b = z.ent(-10, 10), c = z.ent(3, 12);
        return { t: 'num', q: `¿Cuál es la longitud del intervalo solución de |${a}x ${conSigno(-b)}| &lt; ${c}?`, r: (2 * c) / a, un: '',
          e: `−${c} &lt; ${a}x ${conSigno(-b)} &lt; ${c} → ${H.fmtN((b - c) / a)} &lt; x &lt; ${H.fmtN((b + c) / a)}. Longitud = 2·${c}/${a} = <b>${H.fmtN((2 * c) / a)}</b>.` };
      } },
      { u: 1, d: 2, t: 'gen', g: (z) => {
        const a = z.ent(-3, 8), d = z.ent(1, 5);
        return { t: 'opc', q: `¿Qué conjunto es la solución de |x − ${par(a)}| &gt; ${d}?`.replace('− (−', '+ (').replace(/\+ \((\d+)\)/, '+ $1'), o: [`(−∞, ${a - d}) ∪ (${a + d}, ∞)`, `(${a - d}, ${a + d})`, `[${a - d}, ${a + d}]`, `(−∞, ${a - d}] ∪ [${a + d}, ∞)`],
          e: `|x − a| &gt; d ⇔ x &lt; a − d o x &gt; a + d, con desigualdad estricta (sin extremos): <b>(−∞, ${a - d}) ∪ (${a + d}, ∞)</b>.` };
      } },
      { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const F1 = z.paso(41, 59, 1), F2 = F1 + z.paso(18, 45, 1), cual = z.r() < 0.5, C = (f) => (5 * (f - 32)) / 9;
        return { t: 'num', q: `El agua de un proceso debe mantenerse entre ${F1} °F y ${F2} °F. Con C = 5(F − 32)/9, ¿cuál es el límite ${cual ? 'superior' : 'inferior'} del rango en °C?`, r: C(cual ? F2 : F1), un: '°C', tol: 0, abs: 0.06,
          e: `C = 5(${cual ? F2 : F1} − 32)/9 = <b>${H.fmt(C(cual ? F2 : F1), 2)} °C</b>. Como la función es creciente, el orden del rango se conserva.` };
      } },
      { u: 1, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(-6, 2), b = a + z.ent(3, 9);
        return { t: 'num', q: `¿Cuántos números enteros satisfacen (x ${conSigno(-a)})/(x ${conSigno(-b)}) ≤ 0?`.replace('x + 0', 'x').replace('x − 0', 'x'), r: b - a, un: 'enteros', tol: 0, abs: 0,
          e: `El cociente es ≤ 0 entre las raíces: ${a} ≤ x &lt; ${b} (x = ${b} anula el denominador). Enteros de ${a} a ${b - 1}: <b>${b - a}</b>.` };
      } },
      { u: 1, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const R = z.paso(1, 3, 0.5), Vmin = z.paso(5, 15, 1), Vmax = Vmin + z.paso(10, 40, 2), cual = z.r() < 0.5;
        const h = (cual ? Vmax : Vmin) / (PI * R * R);
        return { t: 'num', q: `Un tanque cilíndrico vertical tiene radio ${H.fmtN(R)} m. El volumen de agua debe mantenerse entre ${Vmin} y ${Vmax} m³. ¿Cuál es la altura ${cual ? 'máxima' : 'mínima'} de agua permitida?`, r: h, un: 'm',
          e: `V = πR²h → ${Vmin} ≤ π(${H.fmtN(R)})²h ≤ ${Vmax} → ${H.fmt(Vmin / (PI * R * R), 3)} ≤ h ≤ ${H.fmt(Vmax / (PI * R * R), 3)}. Respuesta: <b>${H.fmt(h, 3)} m</b>.` };
      } },

      // ---------------- Unidad 2 ----------------
      { u: 2, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const V0 = z.paso(2, 10, 0.5), Q = z.paso(0.5, 3, 0.25), Vf = V0 + Q * z.ent(4, 20);
        return { t: 'num', q: `Un tanque tiene ${H.fmtN(V0)} m³ de agua y recibe ${H.fmtN(Q)} m³/h. Con el modelo V(t) = ${H.fmtN(V0)} + ${H.fmtN(Q)}t, ¿en cuántas horas tendrá ${H.fmtN(Vf)} m³?`, r: (Vf - V0) / Q, un: 'h', e: `t = (${H.fmtN(Vf)} − ${H.fmtN(V0)}) ÷ ${H.fmtN(Q)} = <b>${H.fmtN((Vf - V0) / Q)} h</b>.` };
      } },
      { u: 2, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const t1 = z.ent(4, 8), t2 = t1 + z.ent(2, 6), Q1 = z.paso(2, 6, 0.1), Q2 = Q1 + z.paso(0.6, 4, 0.2) * z.signo();
        return { t: 'num', q: `El caudal de un río fue ${H.fmtN(Q1)} m³/s a las ${t1} h y ${H.fmtN(Q2)} m³/s a las ${t2} h. Si varió linealmente, ¿cuál es la pendiente (tasa de cambio del caudal)?`, r: (Q2 - Q1) / (t2 - t1), un: 'm³/s por hora', tol: 0.02, abs: 0.002,
          e: `m = (${H.fmtN(Q2)} − ${H.fmtN(Q1)}) ÷ (${t2} − ${t1}) = <b>${H.fmtN((Q2 - Q1) / (t2 - t1))}</b> m³/s por hora.` };
      } },
      { u: 2, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const b = z.paso(1, 4, 0.5), k = z.elegir([1, 1.5, 2]), y = z.paso(0.4, 2, 0.1), A = b * y + k * y * y;
        return { t: 'num', q: `El área mojada de un canal trapezoidal es A(y) = ${poli([k, b, 0], 'y')} (m²), con y la profundidad en metros. ¿Cuál es el área para y = ${H.fmtN(y)} m?`, r: A, un: 'm²', e: `A = ${k === 1 ? '' : H.fmtN(k)}(${H.fmtN(y)})² + ${b === 1 ? '' : H.fmtN(b)}(${H.fmtN(y)}) = <b>${H.fmtN(A)} m²</b>.` };
      } },
      { u: 2, d: 1, t: 'gen', g: (z) => {
        const a = z.ent(-5, 6);
        return { t: 'opc', q: `¿Cuál es el dominio de f(x) = √(x ${conSigno(-a)})?`.replace(' + 0', '').replace(' − 0', ''), o: [`[${a}, ∞)`, `(${a}, ∞)`, `(−∞, ${a}]`, 'ℝ (todos los reales)'], e: `El radicando debe ser ≥ 0: x ≥ ${a}. Dominio: <b>[${a}, ∞)</b>.` };
      } },
      { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.elegir([0.2, 0.25, 0.4, 0.5]), b = z.paso(1, 3, 0.2), c = z.paso(0.5, 1.5, 0.1), hm = c + (b * b) / (4 * a);
        return { t: 'num', q: `El chorro de una fuente sigue la trayectoria h(x) = −${H.fmtN(a)}x² + ${H.fmtN(b)}x + ${H.fmtN(c)} (m). ¿Cuál es la altura máxima del chorro?`, r: hm, un: 'm',
          e: `Vértice: x = −b/(2a) = ${H.fmtN(b)} ÷ ${H.fmtN(2 * a)} = ${H.fmtN(b / (2 * a))} m; h = ${H.fmtN(c)} + b²/(4a) = <b>${H.fmtN(hm)} m</b>.` };
      } },
      { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const C0 = z.paso(1, 3, 0.1), k = z.paso(0.05, 0.3, 0.01), modo = z.r() < 0.5;
        if (modo) { const t = z.ent(2, 12), C = C0 * Math.exp(-k * t); return { t: 'num', q: `El cloro residual en un tanque decae como C(t) = ${H.fmtN(C0)}·e<sup>−${H.fmtN(k)}t</sup> (mg/L, t en horas). ¿Qué concentración hay a las ${t} h?`, r: C, un: 'mg/L', e: `C = ${H.fmtN(C0)}·e<sup>−${H.fmtN(k * t)}</sup> = <b>${H.fmt(C, 3)} mg/L</b>.` }; }
        const Cm = H.r2(C0 * z.u(0.2, 0.6), 2), t = Math.log(C0 / Cm) / k;
        return { t: 'num', q: `El cloro residual en un tanque decae como C(t) = ${H.fmtN(C0)}·e<sup>−${H.fmtN(k)}t</sup> (mg/L, t en horas). ¿En cuántas horas llega a ${H.fmtN(Cm)} mg/L?`, r: t, un: 'h', e: `t = ln(${H.fmtN(C0)} ÷ ${H.fmtN(Cm)}) ÷ ${H.fmtN(k)} = <b>${H.fmt(t, 2)} h</b>.` };
      } },
      { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const r = z.paso(1, 4, 0.1), td = Math.log(2) / Math.log(1 + r / 100);
        return { t: 'num', q: `La población que abastece un acueducto crece según P(t) = P₀(1 + ${H.fmtN(r / 100)})<sup>t</sup> (t en años). ¿En cuántos años se duplica la población?`, r: td, un: 'años', e: `2 = (1,${String(H.r2(r / 100, 3)).split('.')[1] || '0'})<sup>t</sup> → t = ln 2 ÷ ln(${H.fmtN(1 + r / 100)}) = <b>${H.fmt(td, 1)} años</b>.` };
      } },
      { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const m = z.paso(1, 9.9, 0.1), e_ = z.ent(5, 9), H_ = m * 10 ** -e_, pH = -Math.log10(H_);
        return { t: 'num', q: `El pH se define como pH = −log[H⁺]. Si en una muestra [H⁺] = ${H.fmtN(m)} × 10${sup(-e_)} mol/L, ¿cuál es el pH?`, r: pH, un: '', tol: 0, abs: 0.02, e: `pH = −log(${H.fmtN(m)} × 10${sup(-e_)}) = ${e_} − log(${H.fmtN(m)}) = <b>${H.fmt(pH, 2)}</b>.` };
      } },
      { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.elegir([2, 2.5, 4, 5]), h = z.paso(3, 12, 0.5), V = a * h * h;
        return { t: 'num', q: `El volumen de un embalse se modela como V(h) = ${H.fmtN(a)}h² (miles de m³), con h el nivel en metros. ¿Qué nivel corresponde a un volumen de ${H.fmtN(V)} mil m³?`, r: h, un: 'm', e: `h = √(V ÷ ${H.fmtN(a)}) = √(${H.fmtN(V / a)}) = <b>${H.fmtN(h)} m</b>.` };
      } },
      { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const C0 = z.paso(4, 10, 0.5), t1 = z.ent(2, 5), f = z.paso(0.5, 0.8, 0.05), C1 = H.r2(C0 * f, 2), t2 = t1 + z.ent(2, 6), k = Math.log(C0 / C1) / t1, C2 = C0 * Math.exp(-k * t2);
        return { t: 'num', q: `Un contaminante en un lago decae exponencialmente: hoy hay ${H.fmtN(C0)} mg/L y a los ${t1} días hay ${H.fmtN(C1)} mg/L. Con el modelo C(t) = C₀e<sup>−kt</sup>, ¿qué concentración habrá a los ${t2} días?`, r: C2, un: 'mg/L',
          e: `k = ln(${H.fmtN(C0)} ÷ ${H.fmtN(C1)}) ÷ ${t1} = ${H.fmt(k, 4)} por día; C(${t2}) = ${H.fmtN(C0)}·e<sup>−${H.fmt(k * t2, 3)}</sup> = <b>${H.fmt(C2, 3)} mg/L</b>.` };
      } },
      { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const v = z.paso(0.5, 3, 0.5), t = z.ent(2, 10), A = PI * (v * t) ** 2;
        return { t: 'num', q: `Una mancha circular de aceite crece con radio r(t) = ${H.fmtN(v)}t (m, t en minutos), y su área es A(r) = πr². Escriba A(r(t)) y calcule el área a los ${t} minutos.`, r: A, un: 'm²', e: `A(r(t)) = π(${H.fmtN(v)}t)² = ${H.fmtN(PI * v * v)}t²; A(${t}) = π(${H.fmtN(v * t)})² = <b>${H.fmt(A, 1)} m²</b>.` };
      } },
      { u: 2, d: 3, t: 'gen', g: (z) => {
        const base = z.ent(2, 4), x0 = z.ent(1, 3), y0 = z.paso(1, 5, 1), filas = [0, 1, 2, 3].map((k) => [x0 + k, y0 * base ** k]);
        const tabla = H.tabla(['t (días)'].concat(filas.map((f) => f[0])), [['N (colonias)'].concat(filas.map((f) => H.fmtN(f[1])))]);
        return { t: 'opc', q: `El número de colonias de bacterias en una muestra se registró así:${tabla}¿Qué tipo de función describe mejor los datos?`, o: [`Exponencial: se multiplica por ${base} en cada día`, `Lineal: aumenta ${y0 * (base - 1)} cada día`, 'Cuadrática con vértice en el primer dato', 'Logarítmica: crece cada vez más lento'],
          e: `Los cocientes sucesivos son constantes (${base}): eso caracteriza a una función exponencial N = N₀·${base}<sup>t − ${x0}</sup>.` };
      } },

      // ---------------- Unidad 3 ----------------
      { u: 3, d: 1, t: 'vf', q: 'Si lím<sub>x→a</sub> f(x) existe y es igual a f(a), entonces f es continua en x = a.', v: true, e: 'Es la definición de continuidad en un punto.' },
      { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(-4, 5), b = z.ent(-6, 6), c = z.ent(-9, 9), r = a * a + b * a + c;
        return { t: 'num', q: `Calcule ${lim(a, `(${poli([1, b, c])})`)}`, r, un: '', tol: 0, abs: 0.001, e: `Es un polinomio (continuo): se sustituye x = ${a}: ${par(a)}²${b ? ' ' + conSigno(b) + '·' + par(a) : ''} ${conSigno(c)} = <b>${r}</b>.` };
      } },
      { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(2, 9) * z.signo(), b = z.ent(-7, 7);
        return { t: 'num', q: `Calcule ${lim(a, `(${poli([1, b - a, -a * b])})/(x ${conSigno(-a)})`)}`, r: a + b, un: '', tol: 0, abs: 0.001,
          e: `Al sustituir da 0/0. Factorizando: (x ${conSigno(-a)})(x ${conSigno(b)})/(x ${conSigno(-a)}) = x ${conSigno(b)} → ${a} ${conSigno(b)} = <b>${a + b}</b>.`.replace(/x \+ 0/g, 'x').replace(/x − 0/g, 'x') };
      } },
      { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const Ta = z.ent(18, 30), T0 = z.ent(60, 95), k = z.paso(0.05, 0.4, 0.05);
        return { t: 'num', q: `La temperatura del agua de un tanque sigue T(t) = ${Ta} + ${T0 - Ta}e<sup>−${H.fmtN(k)}t</sup> (°C). ¿A qué valor se estabiliza cuando t → ∞?`, r: Ta, un: '°C', tol: 0, abs: 0.01, e: `e<sup>−kt</sup> → 0 cuando t → ∞, así que T → <b>${Ta} °C</b> (la temperatura ambiente).` };
      } },
      { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const A = z.paso(10, 60, 5), B = z.paso(50, 400, 25), D = z.ent(0, 3) * 5;
        return { t: 'num', q: `A un tanque entra salmuera y la concentración de sal es C(t) = (${A}t${D ? ' + ' + D : ''})/(${B} + t) g/L. ¿Hacia qué valor tiende la concentración a largo plazo?`, r: A, un: 'g/L', tol: 0, abs: 0.01, e: `${lim('∞', '', 't')}C(t): se divide entre t → (${A} + ${D}/t)/(${B}/t + 1) → <b>${A} g/L</b>.` };
      } },
      { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 6), a2 = a * a;
        return { t: 'num', q: `Calcule ${lim(0, `(√(x + ${a2}) − ${a})/x`)}`, r: 1 / (2 * a), un: '', tol: 0.01,
          e: `Se multiplica por el conjugado: [(x + ${a2}) − ${a2}]/[x(√(x + ${a2}) + ${a})] = 1/(√(x + ${a2}) + ${a}) → 1/(${a} + ${a}) = <b>1/${2 * a} ≈ ${H.fmt(1 / (2 * a), 4)}</b>.` };
      } },
      { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 3), c = z.ent(1, 4), b = z.ent(-5, 5), k = (a * a + b - c) / a;
        return { t: 'num', q: `¿Qué valor de k hace continua en x = ${a} la función f(x) = kx + ${c} si x &lt; ${a}; f(x) = x² ${conSigno(b)} si x ≥ ${a}?`.replace(' + 0', ''), r: k, un: '', tol: 0.01, abs: 0.001,
          e: `Continuidad: k(${a}) + ${c} = ${a}² ${conSigno(b)} → ${a}k = ${a * a + b - c} → <b>k = ${H.fmtN(k)}</b>.`.replace(' + 0', '') };
      } },
      { u: 3, d: 2, t: 'gen', g: (z) => {
        const a = z.ent(-4, 6), der = z.r() < 0.5;
        return { t: 'opc', q: `¿Cuánto vale ${lim(`${a}${der ? '⁺' : '⁻'}`, `1/(x ${conSigno(-a)})`)}?`.replace(' + 0', '').replace(' − 0', ''), o: [der ? '+∞' : '−∞', der ? '−∞' : '+∞', '0', '1'],
          e: `Si x se acerca a ${a} por la ${der ? 'derecha, x − a es positivo y pequeño' : 'izquierda, x − a es negativo y pequeño'}: el cociente tiende a <b>${der ? '+∞' : '−∞'}</b>.` };
      } },
      { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(2, 9), b = z.ent(2, 9);
        return { t: 'num', q: `Calcule ${lim(0, `sen(${a}x)/(${b}x)`)}`, r: a / b, un: '', tol: 0.01, e: `sen(${a}x)/(${b}x) = (${a}/${b})·sen(${a}x)/(${a}x) → ${a}/${b} = <b>${H.fmtN(a / b)}</b>.` };
      } },
      { u: 3, d: 2, t: 'gen', g: (z) => {
        const a = z.ent(1, 6);
        return { t: 'opc', q: `La función f(x) = (x² − ${a * a})/(x − ${a}) no está definida en x = ${a}. ¿Qué tipo de discontinuidad tiene allí?`, o: ['Evitable: el límite existe (vale ' + 2 * a + ') y basta redefinir f(' + a + ')', 'De salto: los límites laterales existen pero son distintos entre sí', 'Infinita: la función crece sin límite cerca de x = ' + a, 'Ninguna: al simplificar queda x + ' + a + ', que es continua en x = ' + a],
          e: `Simplificando, f(x) = x + ${a} para x ≠ ${a}; el límite es ${2 * a}. Pero f(${a}) no existe, así que f no es continua allí: es una discontinuidad <b>evitable</b> (se arregla definiendo f(${a}) = ${2 * a}).` };
      } },
      { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 12);
        return { t: 'num', q: `Calcule ${lim('∞', `(√(x² + ${a}x) − x)`)}`, r: a / 2, un: '', tol: 0.01, e: `Multiplicando por el conjugado: ${a}x/(√(x² + ${a}x) + x) = ${a}/(√(1 + ${a}/x) + 1) → ${a}/2 = <b>${H.fmtN(a / 2)}</b>.` };
      } },
      { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 4), m = z.ent(1, 3), b = z.ent(-4, 4), c = z.ent(-3, 6);
        const izq = m * a + b, der = a * a + c;
        if (izq === der) return { t: 'num', q: `f(x) = ${poli([m, b])} si x &lt; ${a}; f(x) = x² ${conSigno(c + 1)} si x ≥ ${a}. ¿Cuál es el tamaño del salto |lím<sub>x→${a}⁺</sub> f − lím<sub>x→${a}⁻</sub> f|?`.replace(/ \+ 0/g, ''), r: Math.abs(a * a + c + 1 - izq), un: '', tol: 0, abs: 0.001, e: `Por la izquierda: ${m}(${a}) ${conSigno(b)} = ${izq}; por la derecha: ${a}² ${conSigno(c + 1)} = ${a * a + c + 1}. Salto = <b>${Math.abs(a * a + c + 1 - izq)}</b>.` };
        return { t: 'num', q: `f(x) = ${poli([m, b])} si x &lt; ${a}; f(x) = x² ${conSigno(c)} si x ≥ ${a}. ¿Cuál es el tamaño del salto |lím<sub>x→${a}⁺</sub> f − lím<sub>x→${a}⁻</sub> f|?`.replace(/ \+ 0/g, ''), r: Math.abs(der - izq), un: '', tol: 0, abs: 0.001,
          e: `Por la izquierda: ${m}(${a}) ${conSigno(b)} = ${izq}; por la derecha: ${a}² ${conSigno(c)} = ${der}. Salto = <b>${Math.abs(der - izq)}</b>.`.replace(/ \+ 0/g, '') };
      } },
      { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(2, 6), b = z.ent(1, 9), c = z.ent(2, 7), d = z.ent(1, 9);
        return { t: 'num', q: `Calcule ${lim('∞', `(${poli([a, 0, b])})/(${poli([c, d, 0])})`)}`, r: a / c, un: '', tol: 0.01, e: `Mismo grado (2): el límite es el cociente de los coeficientes principales: ${a}/${c} = <b>${H.fmtN(a / c)}</b>.` };
      } },

      // ---------------- Unidad 4 ----------------
      { u: 4, d: 1, t: 'opc', q: '¿Cuál expresión es la definición de la derivada de f en x?', o: ['f′(x) = lím<sub>h→0</sub> [f(x + h) − f(x)]/h', 'f′(x) = [f(x + h) + f(x)]/h', 'f′(x) = lím<sub>h→∞</sub> f(x + h)', 'f′(x) = f(x)/x'], e: 'Es el límite del cociente de incrementos (pendiente de la secante) cuando h → 0.' },
      { u: 4, d: 1, t: 'vf', q: 'Si f(x) = 7 para todo x, entonces f′(x) = 0.', v: true, e: 'La derivada de una constante es cero: no cambia.' },
      { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 5), n = z.ent(2, 4), b = z.ent(-6, 6), x0 = z.ent(-2, 3), r = n * a * x0 ** (n - 1) + b;
        return { t: 'num', q: `Si f(x) = ${poli([a].concat(Array(n - 2).fill(0), [b, 0]))}, calcule f′(${x0}).`, r, un: '', tol: 0, abs: 0.001, e: `f′(x) = ${n * a}x${n - 1 > 1 ? sup(n - 1) : ''} ${conSigno(b)} → f′(${x0}) = ${n * a}(${x0})${n - 1 > 1 ? sup(n - 1) : ''} ${conSigno(b)} = <b>${r}</b>.` };
      } },
      { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.paso(0.1, 0.8, 0.05), b = z.paso(0.5, 3, 0.5), t = z.ent(2, 10);
        return { t: 'num', q: `El volumen de agua en un tanque es V(t) = ${H.fmtN(a)}t² + ${H.fmtN(b)}t (m³, t en minutos). ¿A qué ritmo entra el agua (dV/dt) a los ${t} minutos?`, r: 2 * a * t + b, un: 'm³/min', e: `dV/dt = ${H.fmtN(2 * a)}t + ${H.fmtN(b)} → en t = ${t}: <b>${H.fmtN(2 * a * t + b)} m³/min</b>.` };
      } },
      { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.paso(0.5, 2, 0.5), b = z.ent(1, 6), t1 = z.ent(0, 3), t2 = t1 + z.ent(2, 5), V = (t) => a * t * t + b * t;
        return { t: 'num', q: `Si V(t) = ${poli([a, b, 0], 't')} (m³), ¿cuál es la tasa promedio de cambio del volumen entre t = ${t1} y t = ${t2} min?`, r: (V(t2) - V(t1)) / (t2 - t1), un: 'm³/min', e: `[V(${t2}) − V(${t1})]/(${t2} − ${t1}) = (${H.fmtN(V(t2))} − ${H.fmtN(V(t1))})/${t2 - t1} = <b>${H.fmtN((V(t2) - V(t1)) / (t2 - t1))} m³/min</b>.` };
      } },
      { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 4), b = z.ent(-5, 5), c = z.ent(1, 3), d = z.ent(-4, 4), x0 = z.ent(-2, 2);
        const r = a * (c * x0 * x0 + d) + (a * x0 + b) * 2 * c * x0;
        return { t: 'num', q: `Si f(x) = (${poli([a, b])})(${poli([c, 0, d])}), calcule f′(${x0}) con la regla del producto.`, r, un: '', tol: 0, abs: 0.001, e: `f′ = ${a}(${poli([c, 0, d])}) + (${poli([a, b])})(${2 * c}x). En x = ${x0}: ${a}(${c * x0 * x0 + d}) + (${a * x0 + b})(${2 * c * x0}) = <b>${r}</b>.` };
      } },
      { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        let a = z.ent(1, 5), b = z.ent(-6, 6), c = z.ent(1, 5); if (a * c - b === 0) b += 1;
        const x0 = z.ent(0, 3), r = (a * c - b) / (x0 + c) ** 2;
        return { t: 'num', q: `Si f(x) = (${poli([a, b])})/(x + ${c}), calcule f′(${x0}).`, r, un: '', tol: 0.01, abs: 0.001, e: `f′ = [${a}(x + ${c}) − (${poli([a, b])})]/(x + ${c})² = ${a * c - b}/(x + ${c})² → <b>${H.fmtN(r)}</b>.` };
      } },
      { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 3), b = z.ent(1, 5), n = z.ent(2, 4), x0 = z.ent(-1, 2), u = a * x0 * x0 + b, r = n * u ** (n - 1) * 2 * a * x0;
        return { t: 'num', q: `Si f(x) = (${poli([a, 0, b])})${sup(n)}, calcule f′(${x0}) con la regla de la cadena.`, r, un: '', tol: 0, abs: 0.001, e: `f′ = ${n}(${poli([a, 0, b])})${n - 1 > 1 ? sup(n - 1) : ''}·${2 * a}x → en x = ${x0}: ${n}(${u})${n - 1 > 1 ? sup(n - 1) : ''}(${2 * a * x0}) = <b>${r}</b>.` };
      } },
      { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const C0 = z.paso(1, 4, 0.5), k = z.paso(0.1, 0.5, 0.05), t = z.ent(1, 6), r = -k * C0 * Math.exp(-k * t);
        return { t: 'num', q: `La concentración de un desinfectante es C(t) = ${H.fmtN(C0)}e<sup>−${H.fmtN(k)}t</sup> (mg/L, t en horas). ¿Cuál es su tasa de cambio C′(t) a las ${t} h? (con signo)`, r, un: 'mg/L por hora', tol: 0.02,
          e: `C′(t) = −${H.fmtN(k)}·${H.fmtN(C0)}e<sup>−${H.fmtN(k)}t</sup> → C′(${t}) = <b>${H.fmt(r, 4)}</b> mg/L por hora (negativa: la concentración disminuye).` };
      } },
      { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 4), b = z.ent(1, 9), x0 = z.ent(1, 3), r = (2 * a * x0) / (a * x0 * x0 + b);
        return { t: 'num', q: `Si f(x) = ln(${poli([a, 0, b])}), calcule f′(${x0}).`, r, un: '', tol: 0.01, e: `f′ = ${2 * a}x/(${poli([a, 0, b])}) → ${2 * a * x0}/${a * x0 * x0 + b} = <b>${H.fmtN(r)}</b>.` };
      } },
      { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const b = z.ent(-6, 6), c = z.ent(-5, 9), x0 = z.ent(-3, 3), f0 = x0 * x0 + b * x0 + c, m = 2 * x0 + b, k = f0 - m * x0;
        return { t: 'num', q: `Halle el intercepto con el eje y de la recta tangente a f(x) = ${poli([1, b, c])} en x = ${x0}.`, r: k, un: '', tol: 0, abs: 0.001,
          e: `f(${x0}) = ${f0}; f′(x) = ${poli([2, b])} → m = ${m}. Tangente: y = ${f0} + ${par(m)}(x − ${par(x0)}) → intercepto = ${f0} − (${m})(${x0}) = <b>${k}</b>.` };
      } },
      { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const vm = z.paso(0.5, 3, 0.1), R = z.elegir([0.05, 0.1, 0.15, 0.2]), r0 = H.r2(R * z.elegir([0.25, 0.5, 0.75]), 4), r = (-2 * vm * r0) / (R * R);
        return { t: 'num', q: `En una tubería de radio R = ${H.fmtN(R)} m, la velocidad del agua es v(r) = ${H.fmtN(vm)}(1 − r²/${H.fmtN(R * R)}) (m/s). ¿Cuánto vale dv/dr en r = ${H.fmtN(r0)} m? (con signo)`, r, un: '1/s', tol: 0.02,
          e: `dv/dr = ${H.fmtN(vm)}·(−2r/${H.fmtN(R * R)}) → en r = ${H.fmtN(r0)}: <b>${H.fmtN(r)} s⁻¹</b>.` };
      } },
      { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const A = z.paso(0.5, 1.5, 0.1), T = z.elegir([12, 12.4, 24]), t0 = z.ent(1, 5), w = (2 * PI) / T, r = A * w * Math.cos(w * t0);
        return { t: 'num', q: `El nivel de la marea respecto al promedio es h(t) = ${H.fmtN(A)}·sen(2πt/${H.fmtN(T)}) (m, t en horas). ¿A qué velocidad cambia el nivel a las ${t0} h? (con signo)`, r, un: 'm/h', tol: 0.02, abs: 0.002,
          e: `h′(t) = ${H.fmtN(A)}·(2π/${H.fmtN(T)})·cos(2πt/${H.fmtN(T)}) → h′(${t0}) = <b>${H.fmt(r, 4)} m/h</b> (calculadora en radianes).` };
      } },

      // ---------------- Unidad 5 ----------------
      { u: 5, d: 1, t: 'opc', q: 'Al derivar implícitamente respecto a x, ¿cuál es la derivada de y²?', o: ['2y·(dy/dx)', '2y', '2x', 'y²·(dy/dx)'], e: 'Por la regla de la cadena: d(y²)/dx = 2y·dy/dx.' },
      { u: 5, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const Q = z.paso(0.5, 4, 0.1), r = z.paso(1, 3, 0.5), dh = Q / (PI * r * r);
        return { t: 'num', q: `Se llena un tanque cilíndrico vertical de radio ${H.fmtN(r)} m a razón de ${H.fmtN(Q)} m³/min. ¿A qué velocidad sube el nivel del agua?`, r: dh, un: 'm/min', e: `V = πr²h → dV/dt = πr²·dh/dt → dh/dt = ${H.fmtN(Q)} ÷ (π·${H.fmtN(r * r)}) = <b>${H.fmt(dh, 4)} m/min</b>.` };
      } },
      { u: 5, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(1, 4), b = z.ent(-6, 6), x0 = z.ent(-2, 3), r = 6 * a * x0 + 2 * b;
        return { t: 'num', q: `Si f(x) = ${poli([a, b, 0, 0])}, calcule f″(${x0}).`, r, un: '', tol: 0, abs: 0.001, e: `f′ = ${3 * a}x² ${conSigno(2 * b)}x; f″ = ${6 * a}x ${conSigno(2 * b)} → f″(${x0}) = <b>${r}</b>.` };
      } },
      { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const c = z.paso(0.2, 1, 0.1), r0 = z.ent(2, 15), r = 2 * PI * r0 * c;
        return { t: 'num', q: `Una onda circular se expande en un estanque y su radio crece ${H.fmtN(c)} m/s. ¿A qué ritmo crece el área encerrada cuando r = ${r0} m?`, r, un: 'm²/s', e: `A = πr² → dA/dt = 2πr·dr/dt = 2π(${r0})(${H.fmtN(c)}) = <b>${H.fmt(r, 2)} m²/s</b>.` };
      } },
      { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const R = z.paso(1, 3, 0.5), Hh = z.paso(3, 6, 0.5), Q = z.paso(0.5, 3, 0.25), h = H.r2(Hh * z.u(0.3, 0.8), 1), k = R / Hh, dh = Q / (PI * k * k * h * h);
        return { t: 'num', q: `Un tanque cónico con el vértice hacia abajo tiene ${H.fmtN(R)} m de radio arriba y ${H.fmtN(Hh)} m de altura. Se llena a ${H.fmtN(Q)} m³/min. ¿A qué velocidad sube el agua cuando su profundidad es ${H.fmtN(h)} m?`, r: dh, un: 'm/min',
          e: `Por semejanza r = (${H.fmtN(R)}/${H.fmtN(Hh)})h, así V = (π/3)(${H.fmtN(k)})²h³ y dV/dt = π(${H.fmtN(k)})²h²·dh/dt. dh/dt = ${H.fmtN(Q)} ÷ [π(${H.fmtN(k)})²(${H.fmtN(h)})²] = <b>${H.fmt(dh, 4)} m/min</b>.` };
      } },
      { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const tr = z.elegir([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25]]), sx = z.signo(), sy = z.signo(), x0 = sx * tr[0], y0 = sy * tr[1];
        return { t: 'num', q: `Sobre la circunferencia x² + y² = ${tr[2] * tr[2]}, calcule dy/dx en el punto (${x0}, ${y0}).`, r: -x0 / y0, un: '', tol: 0.01, e: `2x + 2y·y′ = 0 → y′ = −x/y = −(${x0})/(${y0}) = <b>${H.fmtN(-x0 / y0)}</b>.` };
      } },
      { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.paso(0.5, 3, 0.5), b = z.ent(1, 6), c = z.ent(0, 5), t0 = z.ent(1, 5), r = 6 * a * t0 - 2 * b;
        return { t: 'num', q: `La posición de un flotador en un canal es s(t) = ${H.fmtN(a)}t³ − ${b}t² + ${c}t (m, t en s). ¿Cuál es su aceleración en t = ${t0} s?`.replace(' + 0t', ''), r, un: 'm/s²', tol: 0, abs: 0.001, e: `v = ${H.fmtN(3 * a)}t² − ${2 * b}t ${conSigno(c)}; a = ${H.fmtN(6 * a)}t − ${2 * b} → a(${t0}) = <b>${H.fmtN(r)} m/s²</b>.`.replace(' + 0', '') };
      } },
      { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const P = z.paso(100, 300, 20), V = z.paso(2, 10, 0.5), dP = z.paso(2, 15, 1), r = (-V / P) * dP;
        return { t: 'num', q: `En un tanque hidroneumático se cumple PV = constante. En un instante P = ${P} kPa, V = ${H.fmtN(V)} L y la presión aumenta ${dP} kPa/s. ¿A qué ritmo cambia el volumen del aire? (con signo)`, r, un: 'L/s', tol: 0.02,
          e: `P·dV/dt + V·dP/dt = 0 → dV/dt = −(V/P)·dP/dt = −(${H.fmtN(V)}/${P})(${dP}) = <b>${H.fmtN(r)} L/s</b>.` };
      } },
      { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const L = z.paso(4, 12, 1), w = z.paso(0.6, 1.6, 0.2), Hh = z.paso(0.4, 1, 0.1), Q = z.paso(0.02, 0.12, 0.01), h = H.r2(Hh * z.u(0.3, 0.8), 2), k = w / Hh, dh = Q / (L * k * h);
        return { t: 'num', q: `Un canal de ${L} m de largo tiene sección triangular invertida (en V): ${H.fmtN(w)} m de ancho arriba y ${H.fmtN(Hh)} m de profundidad. Entra agua a ${H.fmtN(Q)} m³/s. ¿A qué velocidad sube el nivel cuando la profundidad es ${H.fmtN(h)} m?`, r: dh, un: 'm/s',
          e: `Ancho a la altura h: (${H.fmtN(w)}/${H.fmtN(Hh)})h. V = L·(1/2)(${H.fmtN(k)}h)·h = ${H.fmtN(L * k / 2)}h² → dV/dt = ${H.fmtN(L * k)}h·dh/dt → dh/dt = ${H.fmtN(Q)} ÷ (${H.fmtN(L * k)}·${H.fmtN(h)}) = <b>${H.fmt(dh, 4)} m/s</b>.` };
      } },
      { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const tr = z.elegir([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), hh = tr[0], x = tr[1], s = tr[2], v = z.paso(0.5, 2, 0.5), r = (s / x) * v;
        return { t: 'num', q: `Un bote se acerca a un muelle halado por una cuerda desde un punto ${hh} m más alto que la proa. La cuerda se recoge a ${H.fmtN(v)} m/s. ¿A qué velocidad se acerca el bote cuando quedan ${s} m de cuerda?`, r, un: 'm/s',
          e: `x² + ${hh}² = s² → 2x·dx/dt = 2s·ds/dt. Con s = ${s}, x = ${x}: |dx/dt| = (${s}/${x})(${H.fmtN(v)}) = <b>${H.fmtN(r)} m/s</b>.` };
      } },
      { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const k = z.paso(0.5, 3, 0.5), r0 = z.paso(0.5, 2, 0.5), dr = -k / (4 * PI * r0 * r0);
        return { t: 'num', q: `Una gota esférica pierde volumen por evaporación a razón de ${H.fmtN(k)} mm³/s. ¿A qué ritmo cambia su radio cuando mide ${H.fmtN(r0)} mm? (con signo)`, r: dr, un: 'mm/s', tol: 0.02,
          e: `V = (4/3)πr³ → dV/dt = 4πr²·dr/dt → dr/dt = −${H.fmtN(k)} ÷ (4π·${H.fmtN(r0 * r0)}) = <b>${H.fmt(dr, 4)} mm/s</b>.` };
      } },
      { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const R = z.paso(1, 2.5, 0.5), Hh = z.paso(2, 5, 0.5), Qe = z.paso(1, 2, 0.1), Qs = H.r2(Qe + z.paso(0.2, 0.8, 0.1), 2), h = H.r2(Hh * z.u(0.4, 0.8), 1), k = R / Hh, dh = (Qe - Qs) / (PI * k * k * h * h);
        return { t: 'num', q: `A un tanque cónico (vértice abajo; ${H.fmtN(R)} m de radio arriba y ${H.fmtN(Hh)} m de altura) entran ${H.fmtN(Qe)} m³/min y salen ${H.fmtN(Qs)} m³/min. ¿A qué ritmo cambia el nivel cuando h = ${H.fmtN(h)} m? (con signo)`, r: dh, un: 'm/min', tol: 0.02,
          e: `dV/dt = ${H.fmtN(Qe)} − ${H.fmtN(Qs)} = ${H.fmtN(Qe - Qs)} m³/min = π(${H.fmtN(k)})²h²·dh/dt → dh/dt = <b>${H.fmt(dh, 4)} m/min</b> (el nivel baja).` };
      } },

      // ---------------- Unidad 6 ----------------
      { u: 6, d: 1, t: 'gen', g: (z) => {
        const max = z.r() < 0.5;
        return { t: 'opc', q: `En x = c se cumple f′(c) = 0 y f″(c) = ${max ? '−' : ''}${z.ent(2, 9)}. Según el criterio de la segunda derivada, en x = c hay:`, o: [max ? 'Un máximo relativo' : 'Un mínimo relativo', max ? 'Un mínimo relativo' : 'Un máximo relativo', 'Un punto de inflexión', 'Nada: el criterio no decide'],
          e: `Si f″(c) ${max ? '&lt;' : '&gt;'} 0 la curva es cóncava hacia ${max ? 'abajo: máximo' : 'arriba: mínimo'} relativo.` };
      } },
      { u: 6, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.paso(0.5, 3, 0.5), b = z.paso(4, 30, 2), c = z.paso(50, 200, 10), x = b / (2 * a);
        return { t: 'num', q: `El costo diario de bombeo es C(x) = ${poli([a, -b, c])} (miles de pesos), con x las horas de operación. ¿Cuántas horas minimizan el costo?`, r: x, un: 'h', e: `C′(x) = ${poli([2 * a, -b])} = 0 → x = <b>${H.fmtN(x)} h</b>; C″ = ${H.fmtN(2 * a)} &gt; 0, es mínimo.` };
      } },
      { u: 6, d: 1, t: 'gen', tipo: 'num', g: (z) => {
        const L = z.ent(6, 12), a = z.ent(1, L - 1), c = z.ent(5, 40);
        return { t: 'num', q: `¿Cuál es el valor mínimo absoluto de f(x) = x² − ${2 * a}x + ${c} en el intervalo [0, ${L}]?`, r: c - a * a, un: '', tol: 0, abs: 0.001,
          e: `f′ = 2x − ${2 * a} = 0 → x = ${a} (dentro del intervalo). f(${a}) = ${c - a * a}; f(0) = ${c}; f(${L}) = ${L * L - 2 * a * L + c}. Mínimo: <b>${c - a * a}</b>.` };
      } },
      { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const L = z.paso(30, 120, 6), modo = z.r() < 0.5, x = L / 6, V = (2 * L ** 3) / 27;
        return { t: 'num', q: `De una lámina cuadrada de ${L} cm de lado se cortan cuadrados de lado x en las esquinas para formar una caja abierta para muestras de agua. ${modo ? '¿Qué valor de x maximiza el volumen?' : '¿Cuál es el volumen máximo de la caja?'}`, r: modo ? x : V, un: modo ? 'cm' : 'cm³',
          e: `V = x(${L} − 2x)². V′ = (${L} − 2x)(${L} − 6x) = 0 → x = ${L}/6 = ${modo ? '<b>' + H.fmtN(x) + ' cm</b>' : H.fmtN(x) + ' cm'} (x = ${L / 2} da volumen cero). V máx = ${H.fmtN(x)}·(${H.fmtN(L - 2 * x)})² = ${modo ? H.fmtN(V) + ' cm³' : '<b>' + H.fmtN(V) + ' cm³</b>'}.` };
      } },
      { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const A = z.paso(0.5, 8, 0.5), y = Math.sqrt(A / 2);
        return { t: 'num', q: `Un canal rectangular debe tener un área mojada de ${H.fmtN(A)} m². ¿Qué profundidad y minimiza el perímetro mojado P = b + 2y (sección hidráulica óptima)?`, r: y, un: 'm',
          e: `b = ${H.fmtN(A)}/y → P = ${H.fmtN(A)}/y + 2y; P′ = −${H.fmtN(A)}/y² + 2 = 0 → y = √(${H.fmtN(A)}/2) = <b>${H.fmt(y, 3)} m</b> (y b = 2y).` };
      } },
      { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const W = z.paso(1, 4, 0.2), modo = z.r() < 0.5, y = W / 4, A = (W * W) / 8;
        return { t: 'num', q: `Con una lámina de ${H.fmtN(W)} m de ancho se dobla un canal rectangular abierto (base b y dos paredes de altura y, con b + 2y = ${H.fmtN(W)}). ${modo ? '¿Qué altura y maximiza el área de la sección?' : '¿Cuál es el área máxima de la sección?'}`, r: modo ? y : A, un: modo ? 'm' : 'm²',
          e: `A = y(${H.fmtN(W)} − 2y); A′ = ${H.fmtN(W)} − 4y = 0 → y = ${modo ? '<b>' + H.fmtN(y) + ' m</b>' : H.fmtN(y) + ' m'}; A máx = ${H.fmtN(y)}·${H.fmtN(W / 2)} = ${modo ? H.fmtN(A) + ' m²' : '<b>' + H.fmtN(A) + ' m²</b>'}.` };
      } },
      { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const a = z.ent(-3, 4), b = z.ent(-10, 10);
        return { t: 'num', q: `¿En qué valor de x tiene un punto de inflexión f(x) = x³ ${conSigno(-3 * a)}x² ${conSigno(b)}x?`.replace(' + 0x²', '').replace(' − 0x²', '').replace(' + 0x', '').replace(' − 0x', ''), r: a, un: '', tol: 0, abs: 0.001,
          e: `f″(x) = 6x ${conSigno(-6 * a)} = 0 → x = <b>${a}</b>, donde f″ cambia de signo.`.replace(' + 0', '').replace(' − 0', '') };
      } },
      { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
        const F = z.paso(60, 400, 20), modo = z.r() < 0.5;
        return { t: 'num', q: `Se cercará un terreno rectangular junto a un río con ${F} m de malla; el lado del río no lleva cerca. ${modo ? '¿Cuál es el área máxima que se puede cercar?' : '¿Cuánto debe medir cada lado perpendicular al río para maximizar el área?'}`, r: modo ? (F * F) / 8 : F / 4, un: modo ? 'm²' : 'm',
          e: `Con lados x (perpendiculares) y ${F} − 2x (paralelo): A = x(${F} − 2x); A′ = ${F} − 4x = 0 → x = ${modo ? H.fmtN(F / 4) + ' m' : '<b>' + H.fmtN(F / 4) + ' m</b>'}; A máx = ${H.fmtN(F / 4)}·${H.fmtN(F / 2)} = ${modo ? '<b>' + H.fmtN((F * F) / 8) + ' m²</b>' : H.fmtN((F * F) / 8) + ' m²'}.` };
      } },
      { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const V = z.paso(5, 60, 5), r = Math.cbrt(V / (2 * PI));
        return { t: 'num', q: `Se construirá un tanque cilíndrico cerrado de ${V} m³. ¿Qué radio minimiza la cantidad de material (área total)?`, r, un: 'm',
          e: `A = 2πr² + 2πrh con h = V/(πr²) → A = 2πr² + 2V/r; A′ = 4πr − 2V/r² = 0 → r = ∛(V/(2π)) = <b>${H.fmt(r, 3)} m</b> (y h = 2r).` };
      } },
      { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const V = z.paso(2, 30, 2), r = Math.cbrt(V / PI);
        return { t: 'num', q: `Un tanque cilíndrico abierto arriba debe contener ${V} m³. ¿Qué radio minimiza el material (fondo + pared lateral)?`, r, un: 'm', e: `A = πr² + 2V/r; A′ = 2πr − 2V/r² = 0 → r = ∛(V/π) = <b>${H.fmt(r, 3)} m</b> (y h = r).` };
      } },
      { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const A = z.paso(0.5, 6, 0.25), y = Math.sqrt(A);
        return { t: 'num', q: `Un canal triangular (en V) con taludes iguales z tiene área A = z·y² y perímetro mojado P = 2y√(1 + z²). Para un área de ${H.fmtN(A)} m², el perímetro mínimo se logra con z = 1. ¿Cuál es entonces la profundidad y?`, r: y, un: 'm',
          e: `Con y = √(A/z), P(z) = 2√A·√((1 + z²)/z), mínimo en z = 1 (ángulo de 90° en el fondo). y = √(${H.fmtN(A)}/1) = <b>${H.fmt(y, 3)} m</b>.` };
      } },
      { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
        const Ds = z.elegir([0.2, 0.25, 0.3, 0.4, 0.5]), a = z.paso(200, 800, 50), b = (2 * a * Ds ** 5) / 3;
        return { t: 'num', q: `El costo anual de una conducción es C(D) = ${a}D² + ${H.fmtN(H.r2(b, 6))}/D³ (millones de pesos), con D el diámetro en metros: el primer término es el costo de la tubería y el segundo, el de la energía de bombeo. ¿Qué diámetro minimiza el costo?`, r: Math.pow((3 * H.r2(b, 6)) / (2 * a), 0.2), un: 'm',
          e: `C′(D) = ${2 * a}D − ${H.fmtN(3 * H.r2(b, 6))}/D⁴ = 0 → D⁵ = ${H.fmtN((3 * H.r2(b, 6)) / (2 * a))} → D = <b>${H.fmt(Math.pow((3 * H.r2(b, 6)) / (2 * a), 0.2), 3)} m</b>.` };
      } },
    ]).map((b) => (b.t === 'gen' ? Object.assign({}, b, { g: (z, n, h) => limpiar(b.g(z, n, h)) }) : b)),
    abp: {
      ctx: '<p><b>Caso.</b> Una escuela rural necesita un tanque cilíndrico cerrado para almacenar 12 m³ de agua lluvia. La lámina para la tapa y el fondo cuesta el doble por metro cuadrado que la de la pared lateral.</p>',
      q: 'Plantee el modelo matemático (variables, función objetivo y restricción), derive, encuentre el punto crítico, verifique que es un mínimo e interprete las dimensiones obtenidas (máx. 180 palabras).',
      lim: 180,
      rub: [['Define las variables radio y altura', ['radio'], ['altura']], ['Escribe la restricción de volumen', ['volumen', '12']], ['Plantea la función de costo o de área', ['costo', 'area']], ['Deriva e iguala a cero', ['deriv'], ['cero', '= 0']], ['Verifica el mínimo e interpreta', ['segunda derivada', 'minimo'], ['metros', ' m ', 'dimension']]],
      m: 'Sean r el radio y h la altura del tanque, en metros. La restricción de volumen es πr²h = 12, así que h = 12/(πr²). Si la pared cuesta k por metro cuadrado, la tapa y el fondo cuestan 2k, y el costo es C = 2k(2πr²) + k(2πrh) = 4kπr² + 24k/r. La derivada es C′(r) = 8kπr − 24k/r²; al igualarla a cero queda r³ = 3/π, es decir, r ≈ 0,985 m. La segunda derivada, C″ = 8kπ + 48k/r³, es positiva, por lo que el punto es un mínimo. Entonces h = 12/(π·0,970) ≈ 3,94 m. Interpretación: como la tapa y el fondo son más caros, conviene un tanque alto y angosto, de unos 0,99 m de radio y 3,94 m de altura, que guarda los 12 m³ con el menor costo de material.',
    },
  });
})();
