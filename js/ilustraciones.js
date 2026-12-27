/* Ilustraciones de cada materia. Todas comparten la misma línea de agua (y = 92 en los bordes) para que las tarjetas,
   puestas una al lado de la otra, se lean como un solo río. Los colores salen de la paleta de la materia. */
(function (G) {
  'use strict';
  const SIM = (G.SIM = G.SIM || {});
  const n1 = (v) => Math.round(v * 10) / 10;
  // Superficie del agua: ondas suaves que empiezan y terminan en la misma altura.
  const onda = (y, a, f, fase) => { let d = ''; for (let x = 0; x <= 200; x += 5) { const borde = Math.min(1, x / 24, (200 - x) / 24); d += `${x ? 'L' : 'M'}${x} ${n1(y + a * borde * Math.sin((x / 200) * Math.PI * 2 * f + fase))}`; } return d + 'L200 141L0 141Z'; };
  const cielo = '<rect class="i-cielo" width="200" height="141"/>';
  const atras = (y = 86, f = 1.5, s = 1) => `<path class="i-atras" d="${onda(y, 4, f, s)}"/>`;
  const frente = (extra = '') => `<path class="i-agua" ${extra} d="${onda(92, 3, 2, 0)}"/>`;
  const marco = (dentro) => `<svg viewBox="0 0 200 140" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax slice">${cielo}${dentro}</svg>`;

  // Curva de cálculo: una cresta con su recta tangente en un punto.
  const f = (x) => 92 - 56 * Math.exp(-(((x - 104) / 33) ** 2)), df = (x) => ((56 * 2 * (x - 104)) / 33 ** 2) * Math.exp(-(((x - 104) / 33) ** 2));
  const curva = () => { let d = ''; for (let x = 0; x <= 200; x += 4) d += `${x ? 'L' : 'M'}${x} ${n1(f(x))}`; return d + 'L200 141L0 141Z'; };
  const x0 = 78, y0 = f(x0), m = df(x0), rec = (x) => n1(y0 + m * (x - x0));

  // Mira para leer el nivel del río: bloques en forma de E, como las de las estaciones hidrométricas.
  const mira = (desde) => { const y0m = desde === 1 ? 8 : 96; return `<path class="i-claro" d="M144 ${y0m}h30v${desde === 1 ? 92 : 38}h-30z"/><g class="i-e">${[0, 1, 2, 3, 4, 5].filter((i) => (desde === 1 ? i < 5 : i > 4)).map((i) => `<path d="M${i % 2 ? 159 : 144} ${13 + i * 18}h15v4h-8v3h8v4h-8v3h8v4h-15z"/>`).join('')}</g>`; };

  SIM.ilustracion = {
    // Balanza: de un lado el agua y del otro la gente.
    bioetica: marco(`${atras()}
      <rect class="i-tinta" x="96" y="36" width="8" height="84" rx="4"/>
      <path class="i-linea" d="M46 48 24 80M46 48 68 80M154 38 128 70M154 38 180 70"/>
      <path class="i-trazo" d="M44 48.600 156 37.400"/><circle class="i-sol" cx="100" cy="43" r="9"/>
      <path class="i-agua" d="M46 38c10 13 17 20 17 28a17 17 0 0 1-34 0c0-8 7-15 17-28z"/><path d="M37 66a9 9 0 0 0 6 8" style="fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round"/>
      <path class="i-claro" d="M18 80h56a28 14 0 0 1-56 0zM122 70h64a32 15 0 0 1-64 0z"/>
      <circle class="i-medio" cx="142" cy="46" r="7.5"/><path class="i-medio" d="M129 70c0-20 26-20 26 0z"/><circle class="i-agua" cx="165" cy="43" r="7.5"/><path class="i-agua" d="M151 70c0-23 28-23 28 0z"/>
      ${frente()}`),
    // Barco hecho con una hoja escrita, y la voz que sale de él.
    expresion: marco(`${atras(85, 1.5, 2)}
      <path class="i-medio" d="M88 16 122 74v6H88z"/><path class="i-claro" d="M88 16v58H54z"/>
      <path class="i-claro" d="M22 52 88 76v30H52z"/><path class="i-medio" d="M154 52 88 76v30h36z"/>
      <path class="i-marca" d="M50 74 78 84M56 84 76 91" />
      <path class="i-sol" d="M138 8h40a14 14 0 0 1 14 14v10a14 14 0 0 1-14 14h-20l-17 14 3-14h-6a14 14 0 0 1-14-14V22a14 14 0 0 1 14-14z"/>
      <path class="i-marca" d="M138 21h40M138 32h26" style="stroke-width:4"/>
      ${frente()}`),
    // La superficie del agua es la gráfica; la recta la toca en un punto.
    calculo: marco(`<path class="i-atras" d="${onda(84, 5, 1, 2.4)}"/>
      <path class="i-linea" d="M22 14V128" style="stroke-width:3"/><path class="i-tinta" d="M22 6l6 11H16z"/>
      <path class="i-agua" d="${curva()}"/>
      <path d="M84 36H124" style="stroke:#fff;stroke-width:3;stroke-dasharray:5 5;stroke-linecap:round"/>
      <path d="M50 ${rec(50)}L106 ${rec(106)}" style="stroke:var(--sol);stroke-width:6;stroke-linecap:round"/>
      <circle cx="${x0}" cy="${n1(y0)}" r="7" class="i-claro" style="stroke:var(--p20);stroke-width:4"/>`),
    // Matraz con el líquido al nivel del río y una molécula de agua.
    quimica: marco(`${atras(85, 1.5, 3)}${frente()}
      <path class="i-claro" d="M84 14h32a5 5 0 0 1 0 10h-3v24l34 66c4 8-1 16-10 16H63c-9 0-14-8-10-16l34-66V24h-3a5 5 0 0 1 0-10z"/>
      <path class="i-sol" d="M69.5 90c10-5 20 4 31 0s20-4 30 0l11.5 23c3 6-1 11-6 11H64c-5 0-9-5-6-11z"/>
      <circle class="i-claro" cx="84" cy="108" r="5"/><circle class="i-claro" cx="104" cy="101" r="3.5"/><circle class="i-claro" cx="118" cy="112" r="6"/><circle class="i-medio" cx="98" cy="72" r="4"/><circle class="i-medio" cx="106" cy="54" r="3"/>
      <circle class="i-agua" cx="164" cy="34" r="14"/><circle class="i-tinta" cx="147" cy="50" r="8"/><circle class="i-tinta" cx="183" cy="48" r="8"/>`),
    // Curvas de nivel en la loma y la mira que mide el río.
    topografia: marco(`<path class="i-atras" d="M0 141V52C22 26 58 10 88 30c24 16 30 46 52 64v47z"/>
      <g class="i-curvas"><path d="M0 72C18 44 54 26 80 42c20 13 26 36 40 52"/><path d="M8 92C20 62 52 44 72 56c15 9 19 24 28 38"/><path d="M34 88c4-14 22-24 32-16 7 6 6 14 4 22"/></g>
      ${atras(88, 1.5, 1)}${mira(1)}${frente()}<g opacity=".2">${mira(4)}</g>`),
    // Pez que salta entre eneas.
    hidrobiologia: marco(`<g class="i-juncos"><path d="M24 130C26 90 22 60 26 26M42 130C42 96 46 70 40 44M10 130c2-26 0-44 4-62"/></g>
      <rect class="i-tinta" x="21" y="14" width="9" height="30" rx="4.5"/><rect class="i-tinta" x="35.5" y="32" width="8.5" height="26" rx="4.200"/>
      ${atras(86, 1.5, 2)}
      <g transform="rotate(-24 118 52)"><path class="i-agua" d="M70 54c18-26 62-32 88-4-22 30-68 32-88 4z"/><path class="i-atras" d="M78 58c20 16 56 14 76-4-20 26-60 26-76 4z"/><path class="i-agua" d="M74 54 48 36c4 12 4 24 0 38z"/><path class="i-sol" d="M104 34c6-12 18-16 28-12-6 4-8 8-8 13zM112 74c2 8 8 12 16 12-2-5-2-9 0-14z"/><circle class="i-claro" cx="143" cy="47" r="5"/><circle class="i-e" cx="144.5" cy="47" r="2.5"/><path d="M130 38c-5 8-5 18 0 26" style="fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round;opacity:.7"/></g>
      <circle class="i-medio" cx="84" cy="80" r="3.5"/><circle class="i-medio" cx="100" cy="88" r="2.5"/><circle class="i-medio" cx="72" cy="70" r="2.5"/>
      ${frente()}`),
  };
})(typeof window !== 'undefined' ? window : globalThis);
