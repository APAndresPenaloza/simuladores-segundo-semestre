/* Banco: Química General Aplicada (41090210). Masas atómicas redondeadas de la IUPAC. */
(function () {
  const H = SIM.motor.H;
  const MA = { H: 1.008, C: 12.011, N: 14.007, O: 15.999, Na: 22.99, Mg: 24.305, Al: 26.982, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Mn: 54.938, Fe: 55.845 };
  const NA = 6.022e23;
  const s = (n) => `<sub>${n}</sub>`;
  // Compuestos: fórmula (HTML), composición y nombre.
  const C = {
    H2O: ['H' + s(2) + 'O', { H: 2, O: 1 }, 'agua'], CaCO3: ['CaCO' + s(3), { Ca: 1, C: 1, O: 3 }, 'carbonato de calcio'], NaCl: ['NaCl', { Na: 1, Cl: 1 }, 'cloruro de sodio'],
    Al2SO43: ['Al' + s(2) + '(SO' + s(4) + ')' + s(3), { Al: 2, S: 3, O: 12 }, 'sulfato de aluminio'], NaOCl: ['NaOCl', { Na: 1, O: 1, Cl: 1 }, 'hipoclorito de sodio'],
    CaOCl2: ['Ca(OCl)' + s(2), { Ca: 1, O: 2, Cl: 2 }, 'hipoclorito de calcio'], CaOH2: ['Ca(OH)' + s(2), { Ca: 1, O: 2, H: 2 }, 'hidróxido de calcio'],
    NaOH: ['NaOH', { Na: 1, O: 1, H: 1 }, 'hidróxido de sodio'], H2SO4: ['H' + s(2) + 'SO' + s(4), { H: 2, S: 1, O: 4 }, 'ácido sulfúrico'], HCl: ['HCl', { H: 1, Cl: 1 }, 'ácido clorhídrico'],
    CO2: ['CO' + s(2), { C: 1, O: 2 }, 'dióxido de carbono'], NaHCO3: ['NaHCO' + s(3), { Na: 1, H: 1, C: 1, O: 3 }, 'bicarbonato de sodio'], CaCl2: ['CaCl' + s(2), { Ca: 1, Cl: 2 }, 'cloruro de calcio'],
    Fe2O3: ['Fe' + s(2) + 'O' + s(3), { Fe: 2, O: 3 }, 'óxido de hierro (III)'], FeOH3: ['Fe(OH)' + s(3), { Fe: 1, O: 3, H: 3 }, 'hidróxido de hierro (III)'], AlOH3: ['Al(OH)' + s(3), { Al: 1, O: 3, H: 3 }, 'hidróxido de aluminio'],
    Na2CO3: ['Na' + s(2) + 'CO' + s(3), { Na: 2, C: 1, O: 3 }, 'carbonato de sodio'], CaSO4: ['CaSO' + s(4), { Ca: 1, S: 1, O: 4 }, 'sulfato de calcio'], NH4NO3: ['NH' + s(4) + 'NO' + s(3), { N: 2, H: 4, O: 3 }, 'nitrato de amonio'],
    MgSO4: ['MgSO' + s(4), { Mg: 1, S: 1, O: 4 }, 'sulfato de magnesio'], KMnO4: ['KMnO' + s(4), { K: 1, Mn: 1, O: 4 }, 'permanganato de potasio'], C6H12O6: ['C' + s(6) + 'H' + s(12) + 'O' + s(6), { C: 6, H: 12, O: 6 }, 'glucosa'],
    H2: ['H' + s(2), { H: 2 }, 'hidrógeno'], O2: ['O' + s(2), { O: 2 }, 'oxígeno'], Na2SO4: ['Na' + s(2) + 'SO' + s(4), { Na: 2, S: 1, O: 4 }, 'sulfato de sodio'],
  };
  const ma = (e) => String(MA[e]).replace('.', ',');
  const M = (k) => Object.entries(C[k][1]).reduce((a, [e, n]) => a + MA[e] * n, 0);
  const F = (k) => C[k][0];
  const SUP = { '-': '⁻', '+': '⁺', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = (t) => String(t).split('').map((c) => SUP[c] || c).join('');
  const ELEM = { 1: ['H', 'hidrógeno'], 2: ['He', 'helio'], 3: ['Li', 'litio'], 4: ['Be', 'berilio'], 5: ['B', 'boro'], 6: ['C', 'carbono'], 7: ['N', 'nitrógeno'], 8: ['O', 'oxígeno'], 9: ['F', 'flúor'], 10: ['Ne', 'neón'],
    11: ['Na', 'sodio'], 12: ['Mg', 'magnesio'], 13: ['Al', 'aluminio'], 14: ['Si', 'silicio'], 15: ['P', 'fósforo'], 16: ['S', 'azufre'], 17: ['Cl', 'cloro'], 18: ['Ar', 'argón'], 19: ['K', 'potasio'], 20: ['Ca', 'calcio'], 26: ['Fe', 'hierro'], 30: ['Zn', 'zinc'], 35: ['Br', 'bromo'] };
  const ORDEN = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]];
  function config(Z, malOrden = false) {
    const orden = malOrden ? ORDEN.slice(0, 5).concat([ORDEN[6], ORDEN[5], ORDEN[7]]) : ORDEN;
    let r = Z; const partes = [];
    for (const [sub, cap] of orden) { if (r <= 0) break; const n = Math.min(cap, r); partes.push(sub + sup(n)); r -= n; }
    return partes.join(' ');
  }
  const pct = (x) => H.fmt(x, 2);
  const menos = (t) => (typeof t === 'string' ? t.replace(/(^|[\s(\[{=:;,/·>])-(\d)/g, '$1−$2') : t);
  const limpiar = (it) => { it.q = menos(it.q); it.e = menos(it.e); if (it.o) it.o = it.o.map(menos); return it; };

  const items = [
    // ---------------- Unidad 1 ----------------
    { u: 1, d: 1, t: 'clas', q: 'Clasifique cada cambio como físico o químico.', col: 'Tipo de cambio', cats: ['Físico', 'Químico'],
      p: [['Evaporación del agua de un embalse', 0], ['Electrólisis del agua en H₂ y O₂', 1], ['Disolución de sal en agua', 0], ['Oxidación (corrosión) de una tubería de hierro', 1], ['Congelación del agua', 0], ['El cloro inactiva las bacterias del agua', 1]],
      e: 'En el cambio físico la sustancia sigue siendo la misma; en el químico se forman sustancias nuevas.' },
    { u: 1, d: 1, t: 'clas', q: 'Clasifique cada propiedad del agua como intensiva o extensiva.', col: 'Propiedad', cats: ['Intensiva', 'Extensiva'],
      p: [['Densidad', 0], ['Masa', 1], ['Volumen', 1], ['Temperatura de ebullición', 0], ['Conductividad eléctrica', 0], ['Calor total que contiene una muestra', 1]],
      e: 'Las intensivas no dependen de la cantidad de materia; las extensivas sí.' },
    { u: 1, d: 1, t: 'emp', q: 'Relacione cada modelo atómico con su idea central.', col: 'Idea central',
      p: [['Dalton', 'Átomos indivisibles e iguales para cada elemento'], ['Thomson', 'Esfera positiva con electrones incrustados («budín de pasas»)'], ['Rutherford', 'Núcleo pequeño y denso con electrones alrededor'], ['Bohr', 'Electrones en órbitas de energía cuantizada'], ['Mecánico-cuántico', 'Orbitales como regiones de probabilidad de hallar el electrón']],
      e: 'Cada modelo corrigió al anterior a partir de nuevos experimentos.' },
    { u: 1, d: 1, t: 'clas', q: 'Clasifique cada material.', col: 'Tipo', cats: ['Elemento', 'Compuesto', 'Mezcla homogénea', 'Mezcla heterogénea'],
      p: [['Oxígeno gaseoso (O₂)', 0], ['Agua destilada', 1], ['Agua de mar filtrada', 2], ['Agua con arena', 3], ['Cloruro de sodio puro', 1], ['Agua turbia con lodo', 3]],
      e: 'El agua destilada y la sal son compuestos; el agua de mar es una solución (mezcla homogénea); con arena o lodo, la mezcla es heterogénea.' },
    { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const nuc = z.elegir([['O', 8, 18], ['O', 8, 16], ['H', 1, 2], ['H', 1, 3], ['C', 6, 14], ['N', 7, 15], ['Na', 11, 23], ['Mg', 12, 24], ['Al', 13, 27], ['Cl', 17, 37], ['Cl', 17, 35], ['K', 19, 39], ['Ca', 20, 40], ['Fe', 26, 56]]);
      return { t: 'num', q: `¿Cuántos neutrones tiene el núcleo de <sup>${nuc[2]}</sup>${nuc[0]} (Z = ${nuc[1]})?`, r: nuc[2] - nuc[1], un: 'neutrones', tol: 0, abs: 0, e: `N = A − Z = ${nuc[2]} − ${nuc[1]} = <b>${nuc[2] - nuc[1]}</b>.` };
    } },
    { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const ion = z.elegir([['Na', 11, '+'], ['Cl', 17, '-'], ['Ca', 20, '2+'], ['O', 8, '2-'], ['Fe', 26, '3+'], ['Al', 13, '3+'], ['Mg', 12, '2+'], ['S', 16, '2-'], ['K', 19, '+'], ['Fe', 26, '2+']]);
      const q = ion[2].includes('-') ? -(parseInt(ion[2], 10) || 1) : (parseInt(ion[2], 10) || 1);
      return { t: 'num', q: `¿Cuántos electrones tiene el ion ${ion[0]}<sup>${ion[2].replace('-', '−')}</sup> (Z = ${ion[1]})?`, r: ion[1] - q, un: 'electrones', tol: 0, abs: 0, e: `e⁻ = Z − carga = ${ion[1]} − (${q > 0 ? '+' : ''}${q}) = <b>${ion[1] - q}</b>.` };
    } },
    { u: 1, d: 2, t: 'gen', g: (z) => {
      const Z = z.elegir([7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20, 26, 35]);
      const ok = config(Z), malas = [config(Z - 1), config(Z + 1)];
      if (Z >= 19) malas.push(config(Z, true)); else malas.push(config(Z).replace(/(\d)([spd])(\S+)$/, (m, n, l, e) => `${n}${l}${e}`) + ' 3d¹');
      return { t: 'opc', q: `¿Cuál es la configuración electrónica del ${ELEM[Z][1]} (Z = ${Z}) en su estado fundamental?`, o: H.opciones(ok, malas), e: `Se llenan los subniveles en orden de energía (1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p…) hasta completar ${Z} electrones: <b>${ok}</b>.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const Z = z.elegir([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20, 35]);
      const cfg = config(Z), capa = Math.max(...cfg.split(' ').map((p) => Number(p[0])));
      const val = cfg.split(' ').filter((p) => Number(p[0]) === capa && 'sp'.includes(p[1])).reduce((a, p) => a + Number(p.slice(2).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')), 0);
      return { t: 'num', q: `¿Cuántos electrones de valencia tiene el ${ELEM[Z][1]} (Z = ${Z})?`, r: val, un: 'electrones', tol: 0, abs: 0, e: `Configuración: ${cfg}. En el último nivel (n = ${capa}) hay <b>${val}</b> electrones.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const op = z.elegir([['H2O', 'H'], ['H2O', 'O'], ['CaCO3', 'Ca'], ['NaCl', 'Cl'], ['Al2SO43', 'Al'], ['CaOCl2', 'Cl'], ['NaOCl', 'Cl'], ['Fe2O3', 'Fe'], ['NH4NO3', 'N'], ['CO2', 'C']]);
      const [k, el] = op, n = C[k][1][el], r = (100 * n * MA[el]) / M(k);
      return { t: 'num', q: `¿Cuál es el porcentaje en masa de ${el} en ${F(k)} (${C[k][2]})? Use las masas atómicas del formulario.`, r, un: '%', tol: 0, abs: 0.1,
        e: `M(${F(k)}) = ${H.fmt(M(k), 2)} g/mol; % ${el} = ${n} × ${ma(el)} ÷ ${H.fmt(M(k), 2)} × 100 = <b>${pct(r)} %</b>.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(0.5, 5, 0.5), T1 = z.ent(15, 30), T2 = T1 + z.ent(20, 60), r = (m * 1000 * 4.184 * (T2 - T1)) / 1000;
      return { t: 'num', q: `¿Cuánto calor se necesita para calentar ${H.fmtN(m)} kg de agua de ${T1} °C a ${T2} °C? (c = 4,184 J/(g·°C))`, r, un: 'kJ', e: `Q = m·c·ΔT = ${H.fmt(m * 1000, 0)} g × 4,184 × ${T2 - T1} = ${H.fmt(r * 1000, 0)} J = <b>${H.fmt(r, 1)} kJ</b>.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const tipo = z.elegir([['agua de mar', 1.025, 'Las sales disueltas'], ['salmuera de una salina', 1.12, 'Las sales disueltas'], ['agua de un estuario', 1.012, 'Las sales disueltas'], ['agua de río con sedimentos', 1.004, 'Los sedimentos en suspensión']]), V = z.paso(50, 500, 10), m = H.r2(V * tipo[1] * z.u(0.995, 1.005), 1), d = m / V;
      return { t: 'num', q: `Una muestra de ${tipo[0]} de ${V} mL tiene una masa de ${H.fmtN(m)} g. ¿Cuál es su densidad?`, r: d, un: 'g/mL', tol: 0.003, e: `d = m/V = ${H.fmtN(m)} ÷ ${V} = <b>${H.fmt(d, 3)} g/mL</b>. ${tipo[2]} hacen que sea más densa que el agua pura (≈ 1,00 g/mL).` };
    } },
    { u: 1, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const m1 = z.ent(10, 30), m2 = m1 + z.elegir([1, 2]), p1 = z.paso(55, 92, 0.5), r = (m1 * p1 + m2 * (100 - p1)) / 100;
      return { t: 'num', q: `Un elemento hipotético tiene dos isótopos: masa ${m1},00 u (abundancia ${H.fmtN(p1)} %) y masa ${m2},00 u (abundancia ${H.fmtN(100 - p1)} %). ¿Cuál es su masa atómica promedio?`, r, un: 'u', tol: 0, abs: 0.01,
        e: `M = ${m1} × ${H.fmtN(p1 / 100)} + ${m2} × ${H.fmtN((100 - p1) / 100)} = <b>${H.fmtN(r)} u</b>.` };
    } },
    { u: 1, d: 3, t: 'opc', q: '¿Por qué el agua de mar conduce la electricidad mucho mejor que el agua destilada?',
      o: ['Porque contiene iones disueltos (Na⁺, Cl⁻ y otros) que transportan la carga', 'Porque el agua destilada no tiene moléculas polares que conduzcan la corriente', 'Porque la sal eleva la temperatura del agua y eso acelera los electrones libres', 'Porque las moléculas de NaCl sin disociar conducen la corriente como un metal'], e: 'La conductividad depende de la concentración de iones en solución.' },

    // ---------------- Unidad 2 ----------------
    { u: 2, d: 1, t: 'opc', q: '¿Qué geometría tiene la molécula de agua y por qué?', o: ['Angular (≈104,5°), por los dos pares de electrones libres del oxígeno', 'Lineal (180°), porque el oxígeno está en el centro', 'Tetraédrica regular con ángulos de 109,5° entre los hidrógenos', 'Plana trigonal, porque tiene tres átomos'],
      e: 'Los dos pares libres repelen a los enlaces O–H y cierran el ángulo; por eso la molécula es polar.' },
    { u: 2, d: 1, t: 'opc', q: '¿Qué fuerza intermolecular predomina entre las moléculas de agua líquida?', o: ['Puentes de hidrógeno', 'Fuerzas de London únicamente', 'Enlace iónico', 'Enlace metálico'], e: 'El H unido a un átomo muy electronegativo (O) se atrae con el par libre del O de otra molécula.' },
    { u: 2, d: 1, t: 'vf', q: 'El hielo flota porque es menos denso que el agua líquida, debido a la estructura abierta que forman los puentes de hidrógeno.', v: true, e: 'Verdadero. La densidad máxima del agua líquida se da cerca de 4 °C; por eso los lagos se congelan de arriba hacia abajo.' },
    { u: 2, d: 1, t: 'multi', q: '¿Cuáles son propiedades «anómalas» del agua que se explican por los puentes de hidrógeno? Marque todas las que apliquen.',
      o: ['Calor específico alto', 'Punto de ebullición alto para su masa molar', 'Tensión superficial alta', 'El sólido es menos denso que el líquido', 'Es un gas a temperatura ambiente', 'No disuelve sustancias iónicas'], c: [0, 1, 2, 3],
      e: 'Los puentes de hidrógeno exigen energía para romperse y ordenan la red del hielo. El agua es líquida a temperatura ambiente y disuelve muy bien los compuestos iónicos.' },
    { u: 2, d: 2, t: 'gen', g: (z) => {
      const EN = { H: 2.2, C: 2.55, N: 3.04, O: 3.44, Na: 0.93, K: 0.82, Mg: 1.31, Ca: 1.0, Cl: 3.16, Si: 1.9, Li: 0.98, P: 2.19, Br: 2.96, F: 3.98 };
      const par = z.elegir([['Na', 'Cl'], ['H', 'O'], ['C', 'H'], ['H', 'Cl'], ['Mg', 'O'], ['C', 'O'], ['N', 'H'], ['Cl', 'Cl'], ['O', 'O'], ['C', 'Cl'], ['K', 'Br'], ['Ca', 'O'], ['Si', 'O'], ['Li', 'F'], ['P', 'Cl'], ['K', 'Cl'], ['Ca', 'Cl']]);
      const d = Math.abs(EN[par[0]] - EN[par[1]]), tipo = d > 1.7 ? 'Iónico' : d >= 0.4 ? 'Covalente polar' : 'Covalente apolar';
      return { t: 'opc', q: `Con electronegatividades ${par[0]} = ${H.fmtN(EN[par[0]])} y ${par[1]} = ${H.fmtN(EN[par[1]])}, ¿qué tipo de enlace se forma entre ${par[0]} y ${par[1]}? (criterio: ΔEN menor que 0,4 apolar; de 0,4 a 1,7 polar; mayor que 1,7 iónico)`,
        o: [tipo].concat(['Iónico', 'Covalente polar', 'Covalente apolar'].filter((x) => x !== tipo)), e: `ΔEN = |${H.fmtN(EN[par[0]])} − ${H.fmtN(EN[par[1]])}| = ${H.fmt(d, 2)} → <b>${tipo.toLowerCase()}</b>.` };
    } },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(50, 500, 10), modo = z.r() < 0.5, r = modo ? (m * 334) / 1000 : (m * 2257) / 1000;
      return { t: 'num', q: `¿Cuánta energía se necesita para ${modo ? 'fundir' : 'evaporar'} ${m} g de agua ${modo ? 'a 0 °C' : 'a 100 °C'}? (${modo ? 'L<sub>fusión</sub> = 334 J/g' : 'L<sub>vaporización</sub> = 2.257 J/g'})`, r, un: 'kJ', e: `Q = m·L = ${m} × ${modo ? 334 : '2.257'} = ${H.fmt(r * 1000, 0)} J = <b>${H.fmt(r, 1)} kJ</b>.` };
    } },
    { u: 2, d: 2, t: 'emp', q: 'Relacione cada molécula con su geometría.', col: 'Geometría',
      p: [['H₂O', 'Angular'], ['CO₂', 'Lineal'], ['NH₃', 'Piramidal trigonal'], ['CH₄', 'Tetraédrica']], x: ['Octaédrica'],
      e: 'La geometría depende de los pares enlazantes y libres del átomo central (modelo RPECV).' },
    { u: 2, d: 2, t: 'opc', q: 'El CO₂ tiene enlaces C=O polares, pero la molécula es apolar. ¿Por qué?', o: ['Porque es lineal y los dipolos de los dos enlaces se anulan', 'Porque el carbono es más electronegativo que el oxígeno', 'Porque no tiene electrones de valencia', 'Porque forma puentes de hidrógeno consigo misma'], e: 'La polaridad de la molécula es la suma vectorial de los dipolos de enlace.' },
    { u: 2, d: 2, t: 'opc', q: 'Las ciudades costeras tienen temperaturas más estables que las del interior. ¿Qué propiedad del agua lo explica principalmente?', o: ['Su calor específico alto: absorbe y cede mucho calor con poco cambio de temperatura', 'Su densidad máxima a 4 °C: el agua fría se hunde y mantiene templada la superficie', 'Su alta tensión superficial: forma una película que impide que el mar se caliente', 'Su bajo punto de ebullición: el mar se evapora rápido y enfría el aire de la costa'], e: 'El mar actúa como amortiguador térmico gracias a su alto calor específico.' },
    { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(100, 800, 50), T1 = z.ent(15, 35), r = (m * 4.184 * (100 - T1) + m * 2257) / 1000;
      return { t: 'num', q: `¿Cuánta energía se requiere para calentar ${m} g de agua desde ${T1} °C hasta 100 °C y evaporarla completamente? (c = 4,184 J/(g·°C); L<sub>vap</sub> = 2.257 J/g)`, r, un: 'kJ',
        e: `Q₁ = ${m} × 4,184 × ${100 - T1} = ${H.fmt(m * 4.184 * (100 - T1), 0)} J; Q₂ = ${m} × 2.257 = ${H.fmt(m * 2257, 0)} J; total = <b>${H.fmt(r, 1)} kJ</b>. Casi toda la energía se va en el cambio de fase.` };
    } },
    { u: 2, d: 3, t: 'opc', q: '¿Por qué el agua disuelve bien el cloruro de sodio pero no el aceite?', o: ['Porque es polar: sus dipolos rodean a los iones Na⁺ y Cl⁻, pero no atraen a las moléculas apolares del aceite', 'Porque el aceite es más denso que el agua y se va al fondo antes de poder disolverse', 'Porque el NaCl es una molécula apolar, igual que el agua, y lo semejante disuelve a lo semejante', 'Porque el agua forma enlaces covalentes con el sodio y el cloro, pero no con el carbono del aceite'], e: '«Lo semejante disuelve a lo semejante»: los solventes polares disuelven sustancias polares e iónicas.' },
    { u: 2, d: 3, t: 'opc', q: 'Entre H₂O (18 g/mol, ebulle a 100 °C) y H₂S (34 g/mol, ebulle a −60 °C), ¿por qué el agua hierve a una temperatura mucho mayor si su masa molar es menor?', o: ['Porque el agua forma puentes de hidrógeno, mucho más fuertes que las atracciones del H₂S', 'Porque el azufre es más electronegativo que el oxígeno y debilita las moléculas de H₂S', 'Porque el H₂S es un compuesto iónico que se descompone antes de llegar a hervir', 'Porque los enlaces covalentes O–H son más fuertes y hay que romperlos para hervir el agua'], e: 'El oxígeno, pequeño y muy electronegativo, forma puentes de hidrógeno; el azufre no.' },

    // ---------------- Unidad 3 ----------------
    { u: 3, d: 1, t: 'emp', q: 'Relacione cada fórmula con su nombre.', col: 'Nombre',
      p: [['NaCl', 'cloruro de sodio'], ['CaCO₃', 'carbonato de calcio'], ['Al₂(SO₄)₃', 'sulfato de aluminio'], ['NaOCl', 'hipoclorito de sodio'], ['Ca(OH)₂', 'hidróxido de calcio']], x: ['clorato de sodio'],
      e: 'El sulfato de aluminio es el coagulante más usado en potabilización; el hipoclorito, el desinfectante; la cal, el alcalinizante.' },
    { u: 3, d: 1, t: 'clas', q: 'Clasifique cada compuesto según su función química.', col: 'Función', cats: ['Óxido', 'Hidróxido', 'Ácido', 'Sal'],
      p: [['NaOH', 1], ['HNO₃', 2], ['CaO', 0], ['SO₃', 0], ['KCl', 3], ['Na₂SO₄', 3], ['HCl', 2], ['Fe(OH)₃', 1]],
      e: 'Óxido: elemento + oxígeno; hidróxido: metal + OH; ácido: H + no metal (o anión); sal: metal (o NH₄⁺) + anión.' },
    { u: 3, d: 1, t: 'opc', q: '¿Qué iones causan principalmente la dureza del agua?', o: ['Ca²⁺ y Mg²⁺', 'Na⁺ y K⁺', 'Cl⁻ y F⁻', 'H⁺ y OH⁻'], e: 'El calcio y el magnesio forman incrustaciones (CaCO₃) y reducen la espuma del jabón.' },
    { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const R = z.elegir([[['H₂', 'O₂'], ['H₂O'], [2, 1, 2]], [['Fe', 'O₂'], ['Fe₂O₃'], [4, 3, 2]], [['CH₄', 'O₂'], ['CO₂', 'H₂O'], [1, 2, 1, 2]], [['N₂', 'H₂'], ['NH₃'], [1, 3, 2]], [['Na', 'H₂O'], ['NaOH', 'H₂'], [2, 2, 2, 1]], [['KClO₃'], ['KCl', 'O₂'], [2, 2, 3]], [['Al', 'O₂'], ['Al₂O₃'], [4, 3, 2]]]);
      const esp = R[0].concat(R[1]), i = z.ent(0, esp.length - 1), nr = R[0].length;
      const ec = (con) => R[0].map((x, k) => (con && R[2][k] > 1 ? R[2][k] : '') + x).join(' + ') + ' → ' + R[1].map((x, k) => (con && R[2][nr + k] > 1 ? R[2][nr + k] : '') + x).join(' + ');
      return { t: 'num', q: `Balancee con los menores enteros posibles: ${ec(false)}. ¿Cuál es el coeficiente de ${esp[i]}?`, r: R[2][i], un: '', tol: 0, abs: 0, e: `Ecuación balanceada: ${ec(true)}. Coeficiente de ${esp[i]}: <b>${R[2][i]}</b>.` };
    } },
    { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const R = z.elegir([['C₃H₈ + O₂ → CO₂ + H₂O', [1, 5, 3, 4], 2], ['Al₂(SO₄)₃ + Ca(OH)₂ → Al(OH)₃ + CaSO₄', [1, 3, 2, 3], 2], ['NaOH + H₂SO₄ → Na₂SO₄ + H₂O', [2, 1, 1, 2], 2], ['CaCO₃ + HCl → CaCl₂ + CO₂ + H₂O', [1, 2, 1, 1, 1], 2], ['FeCl₃ + Ca(OH)₂ → Fe(OH)₃ + CaCl₂', [2, 3, 2, 3], 2], ['C₆H₁₂O₆ + O₂ → CO₂ + H₂O', [1, 6, 6, 6], 2]]);
      const sum = R[1].reduce((a, b) => a + b, 0);
      return { t: 'num', q: `Balancee con los menores enteros posibles: ${R[0]}. ¿Cuál es la suma de todos los coeficientes?`, r: sum, un: '', tol: 0, abs: 0, e: `Coeficientes: ${R[1].join(', ')} → suma = <b>${sum}</b>.` };
    } },
    { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const L = z.elegir([['NaOCl', 'Cl', 1], ['HClO₄', 'Cl', 7], ['KClO₃', 'Cl', 5], ['H₂SO₄', 'S', 6], ['H₂S', 'S', -2], ['SO₂', 'S', 4], ['HNO₃', 'N', 5], ['NH₃', 'N', -3], ['KMnO₄', 'Mn', 7], ['MnO₂', 'Mn', 4], ['Fe₂O₃', 'Fe', 3], ['K₂Cr₂O₇', 'Cr', 6], ['H₂O₂', 'O', -1], ['CH₄', 'C', -4], ['CO₂', 'C', 4], ['NH₄⁺', 'N', -3], ['SO₄²⁻', 'S', 6], ['ClO⁻', 'Cl', 1]]);
      return { t: 'num', q: `¿Cuál es el número de oxidación del ${L[1]} en ${L[0]}? (escriba el signo si es negativo)`, r: L[2], un: '', tol: 0, abs: 0, e: `Con O = −2 (−1 en peróxidos), H = +1, metales alcalinos = +1 y la suma igual a la carga de la especie: ${L[1]} = <b>${L[2] > 0 ? '+' : ''}${L[2]}</b>.` };
    } },
    { u: 3, d: 2, t: 'clas', q: 'Clasifique cada reacción.', col: 'Tipo', cats: ['Síntesis', 'Descomposición', 'Desplazamiento simple', 'Doble desplazamiento', 'Combustión'],
      p: [['2H₂ + O₂ → 2H₂O', 0], ['2H₂O → 2H₂ + O₂ (electrólisis)', 1], ['Zn + 2HCl → ZnCl₂ + H₂', 2], ['CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl', 3], ['CH₄ + 2O₂ → CO₂ + 2H₂O', 4], ['NaOH + HCl → NaCl + H₂O', 3]],
      e: 'La neutralización y la precipitación son reacciones de doble desplazamiento.' },
    { u: 3, d: 2, t: 'multi', q: '¿Cuáles de estos compuestos son poco solubles en agua (pueden precipitar)? Marque todos los que apliquen.',
      o: ['CaCO₃', 'AgCl', 'Fe(OH)₃', 'Al(OH)₃', 'NaCl', 'KNO₃', 'Na₂SO₄'], c: [0, 1, 2, 3],
      e: 'Las sales de sodio, potasio y los nitratos son solubles; carbonatos e hidróxidos de metales como Ca, Fe y Al son poco solubles. Por eso el Al(OH)₃ forma el flóculo en la coagulación.' },
    { u: 3, d: 2, t: 'opc', q: 'Cuando el cloro gaseoso se disuelve en agua ocurre Cl₂ + H₂O → HClO + HCl. ¿Qué especie es la principal responsable de la desinfección?', o: ['El ácido hipocloroso (HClO)', 'El ácido clorhídrico (HCl)', 'El agua', 'El ion sodio'], e: 'El HClO es un oxidante fuerte que atraviesa la pared de los microorganismos.' },
    { u: 3, d: 3, t: 'opc', q: 'En Fe²⁺ + Cl₂ → Fe³⁺ + 2Cl⁻ (eliminación de hierro con cloro), ¿qué ocurre?', o: ['El hierro se oxida (pierde un electrón) y el cloro se reduce (gana electrones)', 'El hierro se reduce (gana un electrón) y el cloro se oxida (pierde electrones)', 'El hierro se oxida (gana un electrón) y el cloro se reduce (pierde electrones)', 'Ninguno cambia su número de oxidación: es un doble desplazamiento'], e: 'Fe: de +2 a +3 (oxidación); Cl: de 0 a −1 (reducción). El Fe³⁺ precipita luego como Fe(OH)₃ y se filtra.' },
    { u: 3, d: 3, t: 'opc', q: 'En la coagulación ocurre Al₂(SO₄)₃ + 3Ca(HCO₃)₂ → 2Al(OH)₃↓ + 3CaSO₄ + 6CO₂. ¿Qué efecto tiene sobre el agua tratada?', o: ['Consume alcalinidad (bicarbonatos) y tiende a bajar el pH', 'Aporta alcalinidad (hidróxidos) y tiende a subir el pH', 'Elimina toda la dureza, porque el calcio precipita como sulfato', 'No cambia el pH, porque el CO₂ producido escapa como gas'], e: 'El sulfato de aluminio reacciona con los bicarbonatos; si la alcalinidad es baja, hay que agregar cal para que el flóculo se forme y el pH no caiga.' },
    { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const R = z.elegir([['Fe₂O₃', 3, 'Fe'], ['MnO₄⁻', 7, 'Mn'], ['Cr₂O₇²⁻', 6, 'Cr'], ['S₂O₃²⁻', 2, 'S'], ['NO₂⁻', 3, 'N'], ['HPO₄²⁻', 5, 'P']]);
      return { t: 'num', q: `¿Cuál es el número de oxidación del ${R[2]} en ${R[0]}?`, r: R[1], un: '', tol: 0, abs: 0, e: `La suma de los números de oxidación debe ser igual a la carga del ion (O = −2, H = +1): ${R[2]} = <b>+${R[1]}</b>.` };
    } },

    // ---------------- Unidad 4 ----------------
    { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.elegir(['H2O', 'CaCO3', 'Al2SO43', 'NaOCl', 'CaOH2', 'NaOH', 'H2SO4', 'CO2', 'NaHCO3', 'CaCl2', 'FeOH3', 'CaOCl2', 'MgSO4', 'Na2CO3']);
      return { t: 'num', q: `¿Cuál es la masa molar de ${F(k)} (${C[k][2]})? Use las masas atómicas del formulario.`, r: M(k), un: 'g/mol', tol: 0.005,
        e: `${Object.entries(C[k][1]).map(([e, n]) => `${n} × ${ma(e)}`).join(' + ')} = <b>${H.fmt(M(k), 2)} g/mol</b>.` };
    } },
    { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.elegir(['CaCO3', 'NaOH', 'NaCl', 'H2SO4', 'Al2SO43', 'NaOCl']), m = z.paso(5, 250, 5), n = m / M(k);
      return { t: 'num', q: `¿Cuántos moles hay en ${m} g de ${F(k)}? (M = ${H.fmt(M(k), 2)} g/mol)`, r: n, un: 'mol', e: `n = m/M = ${m} ÷ ${H.fmt(M(k), 2)} = <b>${H.fmtN(n)} mol</b>.` };
    } },
    { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const V = z.paso(0.05, 0.5, 0.05), n = V / M('H2O'), N = n * NA;
      return { t: 'num', q: `Una gota de agua tiene ${H.fmtN(V)} mL (densidad 1 g/mL). ¿Cuántas moléculas de agua contiene? (M = 18,02 g/mol; N<sub>A</sub> = 6,022 × 10²³)`, r: N, un: 'moléculas', e: `n = ${H.fmtN(V)} ÷ 18,02 = ${H.cien(n)} mol; N = n·N<sub>A</sub> = <b>${H.cien(N)}</b> moléculas.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(5, 60, 1), r = (m / M('CaCl2')) * M('CaCO3');
      return { t: 'num', q: `En el ablandamiento ocurre CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. ¿Cuántos gramos de CaCO₃ precipitan a partir de ${m} g de CaCl₂ con exceso de carbonato de sodio?`, r, un: 'g',
        e: `n(CaCl₂) = ${m} ÷ ${H.fmt(M('CaCl2'), 2)} = ${H.fmt(m / M('CaCl2'), 4)} mol = n(CaCO₃) (relación 1:1); m = ${H.fmt(m / M('CaCl2'), 4)} × ${H.fmt(M('CaCO3'), 2)} = <b>${H.fmt(r, 2)} g</b>.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(2, 40, 0.5), r = ((m / M('H2SO4')) * 2) * M('NaOH');
      return { t: 'num', q: `¿Cuántos gramos de NaOH se necesitan para neutralizar ${H.fmtN(m)} g de H₂SO₄? (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O)`, r, un: 'g',
        e: `n(H₂SO₄) = ${H.fmtN(m)} ÷ ${H.fmt(M('H2SO4'), 2)} = ${H.fmt(m / M('H2SO4'), 4)} mol; n(NaOH) = 2 × ese valor; m = ${H.fmt((2 * m) / M('H2SO4'), 4)} × ${H.fmt(M('NaOH'), 2)} = <b>${H.fmt(r, 2)} g</b>.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(10, 200, 10), r = (m / M('Al2SO43')) * 2 * M('AlOH3');
      return { t: 'num', q: `En la coagulación: Al₂(SO₄)₃ + 3Ca(OH)₂ → 2Al(OH)₃↓ + 3CaSO₄. ¿Cuántos gramos de flóculo de Al(OH)₃ se forman como máximo con ${m} g de sulfato de aluminio?`, r, un: 'g',
        e: `n(alumbre) = ${m} ÷ ${H.fmt(M('Al2SO43'), 2)} = ${H.fmt(m / M('Al2SO43'), 4)} mol → n(Al(OH)₃) = 2 × ${H.fmt(m / M('Al2SO43'), 4)}; m = ${H.fmt((2 * m) / M('Al2SO43'), 4)} × ${H.fmt(M('AlOH3'), 2)} = <b>${H.fmt(r, 2)} g</b>.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const teo = z.paso(20, 80, 0.5), rend = z.paso(60, 95, 1), real = H.r2((teo * rend) / 100, 2);
      return { t: 'num', q: `Según la estequiometría deberían precipitar ${H.fmtN(teo)} g de CaCO₃, pero se recuperaron ${H.fmtN(real)} g. ¿Cuál es el rendimiento porcentual?`, r: (100 * real) / teo, un: '%', tol: 0, abs: 0.2, e: `% = real/teórico × 100 = ${H.fmtN(real)} ÷ ${H.fmtN(teo)} × 100 = <b>${H.fmt((100 * real) / teo, 1)} %</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', g: (z) => {
      const mH = z.paso(2, 10, 0.5), mO = z.paso(10, 80, 2), nH = mH / M('H2'), nO = mO / M('O2'), lim = nH / 2 < nO ? 'H₂' : 'O₂';
      return { t: 'opc', q: `Se hacen reaccionar ${H.fmtN(mH)} g de H₂ con ${mO} g de O₂ (2H₂ + O₂ → 2H₂O). ¿Cuál es el reactivo límite?`, o: [lim, lim === 'H₂' ? 'O₂' : 'H₂', 'Ninguno: están en proporción exacta', 'El agua'],
        e: `n(H₂) = ${H.fmt(nH, 3)} mol (alcanza para ${H.fmt(nH / 2, 3)} mol de O₂); n(O₂) = ${H.fmt(nO, 3)} mol. Se agota primero el <b>${lim}</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const mC = z.paso(10, 60, 2), mHCl = z.paso(10, 60, 2), nC = mC / M('CaCO3'), nA = mHCl / M('HCl'), nCO2 = Math.min(nC, nA / 2), r = nCO2 * M('CO2');
      return { t: 'num', q: `Se mezclan ${mC} g de CaCO₃ con ${mHCl} g de HCl: CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. ¿Cuántos gramos de CO₂ se producen?`, r, un: 'g',
        e: `n(CaCO₃) = ${H.fmt(nC, 4)} mol; n(HCl) = ${H.fmt(nA, 4)} mol (alcanza para ${H.fmt(nA / 2, 4)} mol de CaCO₃). Límite: ${nC < nA / 2 ? 'CaCO₃' : 'HCl'}. n(CO₂) = ${H.fmt(nCO2, 4)} mol → m = ${H.fmt(nCO2, 4)} × ${H.fmt(M('CO2'), 2)} = <b>${H.fmt(r, 2)} g</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', g: (z) => {
      const L = z.elegir([['CH₂O', { C: 1, H: 2, O: 1 }], ['CH₄', { C: 1, H: 4 }], ['C₂H₆O', { C: 2, H: 6, O: 1 }], ['Fe₂O₃', { Fe: 2, O: 3 }], ['NH₃', { N: 1, H: 3 }], ['C₃H₈', { C: 3, H: 8 }], ['Na₂SO₄', { Na: 2, S: 1, O: 4 }]]);
      const Mm = Object.entries(L[1]).reduce((a, [e, n]) => a + MA[e] * n, 0);
      const comp = Object.entries(L[1]).map(([e, n]) => `${e}: ${H.fmt((100 * n * MA[e]) / Mm, 1)} %`).join('; ');
      const otros = { 'CH₂O': ['C₂H₃O', 'CHO', 'CH₃O'], 'CH₄': ['CH₃', 'C₂H₆', 'CH₂'], 'C₂H₆O': ['CH₃O', 'C₂H₄O', 'C₃H₈O'], 'Fe₂O₃': ['FeO', 'Fe₃O₄', 'FeO₂'], 'NH₃': ['NH₂', 'N₂H₅', 'NH₄'], 'C₃H₈': ['CH₃', 'C₂H₅', 'C₃H₆'], 'Na₂SO₄': ['NaSO₄', 'Na₂SO₃', 'Na₂S₂O₃'] }[L[0]];
      return { t: 'opc', q: `Un análisis da la composición en masa ${comp}. ¿Cuál es la fórmula empírica?`, o: [L[0]].concat(otros), e: `Se divide cada porcentaje entre la masa atómica y luego entre el menor cociente; las relaciones enteras dan <b>${L[0]}</b>.` };
    } },
    { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(5, 50, 1), V = (m / M('CaCO3')) * 22.4;
      return { t: 'num', q: `¿Qué volumen de CO₂ en condiciones normales (0 °C y 1 atm; 22,4 L/mol) se libera al disolver ${m} g de CaCO₃ con ácido en exceso? (CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O)`, r: V, un: 'L', e: `n(CO₂) = n(CaCO₃) = ${m} ÷ ${H.fmt(M('CaCO3'), 2)} = ${H.fmt(m / M('CaCO3'), 4)} mol; V = × 22,4 = <b>${H.fmt(V, 2)} L</b>.` };
    } },

    // ---------------- Unidad 5 ----------------
    { u: 5, d: 1, t: 'opc', q: 'En una solución de sal en agua, ¿cuál es el soluto y cuál el solvente?', o: ['Soluto: la sal; solvente: el agua', 'Soluto: el agua; solvente: la sal', 'Ambos son solventes', 'Ninguno: es una mezcla heterogénea'], e: 'El solvente es el componente en mayor proporción, que disuelve al soluto.' },
    { u: 5, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const mg = z.paso(0.2, 5, 0.1), V = z.elegir([100, 200, 250, 500]), r = (mg * 1000) / V;
      return { t: 'num', q: `Una muestra de ${V} mL de agua de pozo contiene ${H.fmtN(mg)} mg de hierro. ¿Cuál es la concentración en ppm (mg/L)?`, r, un: 'mg/L', e: `${H.fmtN(mg)} mg ÷ ${H.fmtN(V / 1000)} L = <b>${H.fmtN(r)} mg/L</b>.${r > 0.3 ? ' Supera el máximo de 0,3 mg/L de la Resolución 2115 de 2007.' : ''}` };
    } },
    { u: 5, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.elegir(['NaCl', 'NaOH', 'CaCl2', 'Na2CO3']), m = z.paso(1, 30, 0.5), V = z.elegir([100, 250, 500, 1000]), Mol = m / M(k) / (V / 1000);
      return { t: 'num', q: `Se disuelven ${H.fmtN(m)} g de ${F(k)} (M = ${H.fmt(M(k), 2)} g/mol) en agua hasta completar ${V} mL. ¿Cuál es la molaridad?`, r: Mol, un: 'mol/L', e: `n = ${H.fmtN(m)} ÷ ${H.fmt(M(k), 2)} = ${H.fmt(m / M(k), 4)} mol; M = n/V = ${H.fmt(m / M(k), 4)} ÷ ${H.fmtN(V / 1000)} = <b>${H.fmtN(Mol)} mol/L</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.elegir(['NaOH', 'NaCl', 'Na2CO3', 'CaCl2']), Mol = z.paso(0.05, 1, 0.05), V = z.elegir([100, 250, 500, 1000]), m = Mol * (V / 1000) * M(k);
      return { t: 'num', q: `¿Cuántos gramos de ${F(k)} (M = ${H.fmt(M(k), 2)} g/mol) se necesitan para preparar ${V} mL de solución ${H.fmtN(Mol)} M?`, r: m, un: 'g', e: `m = M·V·Mm = ${H.fmtN(Mol)} × ${H.fmtN(V / 1000)} × ${H.fmt(M(k), 2)} = <b>${H.fmt(m, 3)} g</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const C1 = z.elegir([1, 2, 5, 6, 10, 12]), C2 = H.r2(C1 * z.elegir([0.05, 0.1, 0.2, 0.25, 0.5]), 3), V2 = z.elegir([100, 250, 500, 1000]), V1 = (C2 * V2) / C1;
      return { t: 'num', q: `¿Qué volumen de una solución madre de HCl ${C1} M se necesita para preparar ${V2} mL de HCl ${H.fmtN(C2)} M?`, r: V1, un: 'mL', e: `C₁V₁ = C₂V₂ → V₁ = ${H.fmtN(C2)} × ${V2} ÷ ${C1} = <b>${H.fmtN(V1)} mL</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const dosis = z.elegir([1, 1.5, 2, 2.5, 3]), V = z.elegir([500, 1000, 2000, 5000]), pc = z.elegir([3, 5, 10, 13]), g = (dosis * V) / 1000, mL = g / (pc / 100);
      return { t: 'num', q: `¿Cuántos mL de hipoclorito de sodio al ${pc} % (m/v de cloro activo) se necesitan para clorar ${H.fmtN(V)} L de agua con una dosis de ${H.fmtN(dosis)} mg/L?`, r: mL, un: 'mL',
        e: `Cloro necesario = ${H.fmtN(dosis)} mg/L × ${H.fmtN(V)} L = ${H.fmtN(dosis * V)} mg = ${H.fmtN(g)} g. Al ${pc} % hay ${H.fmtN(pc / 100)} g por mL → V = ${H.fmtN(g)} ÷ ${H.fmtN(pc / 100)} = <b>${H.fmtN(mL)} mL</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const L = z.elegir([['H₂SO₄', 'H2SO4', 2], ['HCl', 'HCl', 1], ['Ca(OH)₂', 'CaOH2', 2], ['NaOH', 'NaOH', 1], ['Al₂(SO₄)₃', 'Al2SO43', 6]]), Mol = z.paso(0.05, 0.8, 0.05);
      return { t: 'num', q: `¿Cuál es la normalidad de una solución ${H.fmtN(Mol)} M de ${L[0]}?`, r: Mol * L[2], un: 'N', e: `N = M × equivalentes por mol = ${H.fmtN(Mol)} × ${L[2]} = <b>${H.fmtN(Mol * L[2])} N</b>.` };
    } },
    { u: 5, d: 2, t: 'opc', q: '¿Qué pasa con la solubilidad del oxígeno en el agua cuando aumenta la temperatura?', o: ['Disminuye: el agua caliente retiene menos oxígeno disuelto', 'Aumenta: el calor acelera la disolución del gas en el agua', 'No cambia: solo depende de la presión atmosférica del lugar', 'Aumenta solo en agua salada, porque las sales atrapan el gas'], e: 'La solubilidad de los gases disminuye con la temperatura; por eso los vertimientos calientes reducen el oxígeno disponible para los peces.' },
    { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const Ca = z.paso(20, 120, 2), dCaCO3 = (Ca * M('CaCO3')) / MA.Ca;
      return { t: 'num', q: `Un agua contiene ${Ca} mg/L de Ca²⁺. ¿A cuántos mg/L de CaCO₃ equivale esta dureza cálcica?`, r: dCaCO3, un: 'mg/L CaCO₃',
        e: `mg/L CaCO₃ = mg/L Ca²⁺ × M(CaCO₃)/M(Ca) = ${Ca} × ${H.fmt(M('CaCO3'), 2)} ÷ ${ma('Ca')} = <b>${H.fmt(dCaCO3, 1)} mg/L</b>.` };
    } },
    { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const Q = z.paso(20, 200, 10), dosis = z.paso(15, 45, 5), kg = (dosis * Q * 86400) / 1e6;
      return { t: 'num', q: `Una planta trata ${Q} L/s y aplica ${dosis} mg/L de sulfato de aluminio. ¿Cuántos kilogramos de coagulante consume al día?`, r: kg, un: 'kg/día', e: `masa = ${dosis} mg/L × ${Q} L/s × 86.400 s/día ÷ 10⁶ mg/kg = <b>${H.fmt(kg, 1)} kg/día</b>.` };
    } },
    { u: 5, d: 3, t: 'gen', g: (z) => {
      const sol = 36, m = z.elegir([20, 30, 36, 45]), V = 100, tipo = m < sol ? 'Insaturada' : m === sol ? 'Saturada' : 'Sobresaturada o con exceso sin disolver';
      return { t: 'opc', q: `La solubilidad del NaCl a 20 °C es de unos ${sol} g por 100 g de agua. Si se agregan ${m} g de NaCl a ${V} g de agua a 20 °C y se agita bien, la mezcla queda:`, o: [tipo].concat(['Insaturada', 'Saturada', 'Sobresaturada o con exceso sin disolver'].filter((x) => x !== tipo)),
        e: `${m} g frente a una solubilidad de ${sol} g: ${m < sol ? 'aún podría disolver más' : m === sol ? 'disolvió el máximo posible' : `se disuelven ${sol} g y el resto queda sin disolver (o, en condiciones especiales, una solución inestable sobresaturada)`}.` };
    } },

    // ---------------- Unidad 6 ----------------
    { u: 6, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(1, 9.5, 0.5), e = z.ent(1, 4), C0 = m * 10 ** -e, pH = -Math.log10(C0);
      return { t: 'num', q: `¿Cuál es el pH de una solución de HCl ${H.fmtN(m)} × 10${sup(-e)} M (ácido fuerte)?`, r: pH, un: '', tol: 0, abs: 0.02, e: `[H⁺] = ${H.fmtN(m)} × 10${sup(-e)} M → pH = −log[H⁺] = <b>${H.fmt(pH, 2)}</b>.` };
    } },
    { u: 6, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const m = z.paso(1, 9.5, 0.5), e = z.ent(1, 4), C0 = m * 10 ** -e, pH = 14 + Math.log10(C0);
      return { t: 'num', q: `¿Cuál es el pH de una solución de NaOH ${H.fmtN(m)} × 10${sup(-e)} M (base fuerte)?`, r: pH, un: '', tol: 0, abs: 0.02, e: `pOH = −log(${H.fmtN(m)} × 10${sup(-e)}) = ${H.fmt(-Math.log10(C0), 2)}; pH = 14 − pOH = <b>${H.fmt(pH, 2)}</b>.` };
    } },
    { u: 6, d: 1, t: 'opc', q: 'Según la Resolución 2115 de 2007, ¿en qué rango debe estar el pH del agua para consumo humano en Colombia?', o: ['Entre 6,5 y 9,0', 'Entre 4,0 y 6,0', 'Exactamente 7,0', 'Entre 9,0 y 12,0'], e: 'El rango aceptable es de 6,5 a 9,0.' },
    { u: 6, d: 1, t: 'emp', q: 'Relacione cada teoría ácido-base con su definición de ácido.', col: 'Un ácido es…',
      p: [['Arrhenius', 'Sustancia que libera H⁺ en agua'], ['Brønsted-Lowry', 'Especie que dona un protón'], ['Lewis', 'Especie que acepta un par de electrones']], x: ['Especie que dona un par de electrones'],
      e: 'La de Lewis es la más general; la de Arrhenius se limita a soluciones acuosas.' },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const pH = z.paso(3, 11.5, 0.1), Hc = 10 ** -pH;
      return { t: 'num', q: `Una muestra de agua tiene pH ${H.fmt(pH, 1)}. ¿Cuál es su concentración de H⁺?`, r: Hc, un: 'mol/L', e: `[H⁺] = 10<sup>−pH</sup> = 10<sup>−${H.fmt(pH, 1)}</sup> = <b>${H.cien(Hc)} mol/L</b>.` };
    } },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const L = z.elegir([['ácido acético', 1.8e-5], ['ácido hipocloroso (HClO)', 3.0e-8], ['ácido fluorhídrico', 6.8e-4], ['ácido benzoico', 6.3e-5]]), Cm = z.elegir([0.01, 0.05, 0.1, 0.2, 0.5]), x = Math.sqrt(L[1] * Cm), pH = -Math.log10(x);
      return { t: 'num', q: `Calcule el pH de una solución ${H.fmtN(Cm)} M de ${L[0]} (K<sub>a</sub> = ${H.cien(L[1], 1)}). Use la aproximación [H⁺] ≈ √(K<sub>a</sub>·C).`, r: pH, un: '', tol: 0, abs: 0.03,
        e: `[H⁺] ≈ √(${H.cien(L[1], 1)} × ${H.fmtN(Cm)}) = ${H.cien(x)} M → pH = <b>${H.fmt(pH, 2)}</b>.` };
    } },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const A = H.r2(z.u(0.1, 0.9), 2), B = H.r2(z.u(0.1, 0.9), 2), Cc = H.r2(z.u(0.2, 1.5), 2), D = H.r2(z.u(0.2, 1.5), 2), K = (Cc * D) / (A * B);
      return { t: 'num', q: `Para A + B ⇌ C + D, en el equilibrio [A] = ${H.fmtN(A)} M, [B] = ${H.fmtN(B)} M, [C] = ${H.fmtN(Cc)} M y [D] = ${H.fmtN(D)} M. ¿Cuánto vale K<sub>c</sub>?`, r: K, un: '', tol: 0.02, e: `K<sub>c</sub> = [C][D]/([A][B]) = (${H.fmtN(Cc)} × ${H.fmtN(D)}) ÷ (${H.fmtN(A)} × ${H.fmtN(B)}) = <b>${H.fmtN(K)}</b>.` };
    } },
    { u: 6, d: 2, t: 'opc', q: 'En el agua natural se cumple CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Si aumenta el CO₂ disuelto (por ejemplo, por descomposición de materia orgánica), según Le Châtelier:', o: ['El equilibrio se desplaza a la derecha y el pH baja', 'El equilibrio se desplaza a la izquierda y el pH sube', 'El pH no cambia', 'Se forma más CO₂ gaseoso y el pH sube'], e: 'Más reactivo desplaza el equilibrio hacia los productos: se liberan más H⁺ y el agua se acidifica.' },
    { u: 6, d: 2, t: 'opc', q: 'En HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺, ¿cuál es la base conjugada del ion bicarbonato?', o: ['CO₃²⁻', 'H₃O⁺', 'H₂O', 'H₂CO₃'], e: 'Al donar un protón, el HCO₃⁻ se convierte en su base conjugada, el CO₃²⁻.' },
    { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const pH = z.paso(6, 9, 0.25), pKa = 7.5, f = 100 / (1 + 10 ** (pH - pKa));
      return { t: 'num', q: `El cloro libre se reparte entre HClO (más desinfectante) y OCl⁻, con pK<sub>a</sub> = 7,5. ¿Qué porcentaje está como HClO a pH ${H.fmtN(pH)}?`, r: f, un: '%', tol: 0, abs: 0.6,
        e: `% HClO = 100/(1 + 10<sup>pH − pKa</sup>) = 100/(1 + 10<sup>${H.fmtN(pH - pKa)}</sup>) = <b>${H.fmt(f, 1)} %</b>. A pH alto la desinfección pierde eficacia.` };
    } },
    { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const Va = z.elegir([10, 20, 25, 50]), Ca = H.r2(z.u(0.05, 0.4), 3), Cb = z.elegir([0.1, 0.2, 0.25]), Vb = (Va * Ca * 2) / Cb;
      return { t: 'num', q: `Se titulan ${Va} mL de H₂SO₄ ${H.fmtN(Ca)} M con NaOH ${H.fmtN(Cb)} M (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O). ¿Qué volumen de NaOH se gasta hasta el punto de equivalencia?`, r: Vb, un: 'mL',
        e: `n(H₂SO₄) = ${Va} mL × ${H.fmtN(Ca)} M = ${H.fmtN(Va * Ca)} mmol → n(NaOH) = 2 × ${H.fmtN(Va * Ca)} = ${H.fmtN(2 * Va * Ca)} mmol; V = ${H.fmtN(2 * Va * Ca)} ÷ ${H.fmtN(Cb)} = <b>${H.fmtN(Vb)} mL</b>.` };
    } },
    { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const N2 = H.r2(z.u(0.2, 1), 2), H2 = H.r2(z.u(0.2, 1), 2), NH3 = H.r2(z.u(0.05, 0.6), 2), K = (NH3 * NH3) / (N2 * H2 ** 3);
      return { t: 'num', q: `Para N₂ + 3H₂ ⇌ 2NH₃, en el equilibrio [N₂] = ${H.fmtN(N2)} M, [H₂] = ${H.fmtN(H2)} M y [NH₃] = ${H.fmtN(NH3)} M. ¿Cuánto vale K<sub>c</sub>?`, r: K, un: '', tol: 0.02, e: `K<sub>c</sub> = [NH₃]²/([N₂][H₂]³) = ${H.fmtN(NH3)}² ÷ (${H.fmtN(N2)} × ${H.fmtN(H2)}³) = <b>${H.fmtN(K)}</b>.` };
    } },
    { u: 6, d: 3, t: 'opc', q: 'La lluvia ácida tiene un pH cercano a 4, y la lluvia normal, cercano a 5,6. ¿Cuántas veces mayor es la concentración de H⁺ en la lluvia ácida?', o: ['Unas 40 veces (10<sup>1,6</sup>)', '1,6 veces (5,6 − 4)', 'Unas 16 veces (1,6 × 10)', 'Unas 160 veces (1,6 × 100)'], e: 'Cada unidad de pH es un factor de 10: 10<sup>5,6 − 4</sup> = 10<sup>1,6</sup> ≈ 40.' },
    { u: 6, d: 3, t: 'texto', lim: 100, q: 'Un acuífero kárstico (rico en carbonatos) recibe lluvia ácida, pero su pH casi no cambia. Explique por qué con el equilibrio del sistema carbonato y el principio de Le Châtelier (máx. 100 palabras).',
      rub: [['Menciona carbonatos o bicarbonatos como amortiguadores', ['carbonato', 'bicarbonato', 'hco3', 'caco3']], ['Explica que los H⁺ se consumen', ['h+', 'hidrogeno', 'protones', 'consum', 'neutraliz']], ['Usa Le Châtelier o desplazamiento del equilibrio', ['le chatelier', 'desplaza', 'equilibrio']]],
      m: 'El agua del acuífero contiene carbonatos y bicarbonatos disueltos que funcionan como amortiguadores. Cuando llegan los H⁺ de la lluvia ácida, reaccionan con los carbonatos y forman bicarbonato y ácido carbónico, que luego se libera como CO₂. Según Le Châtelier, el equilibrio se desplaza para consumir los H⁺ añadidos, por lo que el pH casi no cambia mientras quede alcalinidad, es decir, carbonato disponible para neutralizar el ácido.' },
  ];

  SIM.registrar({
    id: 'quimica', nombre: 'Química General Aplicada', codigo: '41090210', simulador: 'https://apandrespenaloza.github.io/simulador_quimica_ing_agua/', corto: 'Química',
    unidades: [
      { titulo: 'Materia, Energía y Estructura Atómica', desc: 'Propiedades de la materia, modelos atómicos, tabla periódica y composición del agua.' },
      { titulo: 'Enlace Químico y Fuerzas Intermoleculares', desc: 'Enlaces iónicos y covalentes, puentes de hidrógeno y propiedades anómalas del agua.' },
      { titulo: 'Nomenclatura y Reacciones Químicas', desc: 'Funciones inorgánicas, balanceo y reacciones en medio acuoso.' },
      { titulo: 'Estequiometría', desc: 'Mol, masa molar, reactivo límite y rendimiento en precipitación y neutralización.' },
      { titulo: 'Soluciones y Unidades de Concentración', desc: 'Solubilidad, molaridad, normalidad, ppm y preparación de disoluciones.' },
      { titulo: 'Equilibrio Químico y Ácido-Base', desc: 'Constantes de equilibrio, teorías ácido-base y pH del agua.' },
    ],
    formulario: {
      1: ['Masas atómicas (g/mol): H 1,008; C 12,011; N 14,007; O 15,999; Na 22,99; Mg 24,305; Al 26,982; S 32,06; Cl 35,45; K 39,098; Ca 40,078; Fe 55,845', 'A = Z + N; electrones de un ion = Z − carga', 'Masa atómica promedio = Σ (masa × abundancia)', '% en masa = (n · masa atómica / masa molar) × 100',
        'Q = m·c·ΔT; c(agua) = 4,184 J/(g·°C); Q = m·L; L<sub>fus</sub> = 334 J/g; L<sub>vap</sub> = 2.257 J/g', 'd = m/V', 'Orden de llenado: 1s 2s 2p 3s 3p 4s 3d 4p', 'ΔEN menor que 0,4: covalente apolar; 0,4 a 1,7: covalente polar; mayor que 1,7: iónico'],
      2: ['Masas atómicas (g/mol): H 1,008; C 12,011; N 14,007; O 15,999; Na 22,99; Mg 24,305; Al 26,982; S 32,06; Cl 35,45; K 39,098; Ca 40,078; Fe 55,845', 'n = m/M; N = n·N<sub>A</sub>; N<sub>A</sub> = 6,022 × 10²³', '% rendimiento = (real / teórico) × 100', 'Números de oxidación: O = −2 (−1 en peróxidos); H = +1; suma = carga de la especie', 'Gas ideal en condiciones normales: 22,4 L/mol'],
      3: ['M = n/V (mol/L); ppm = mg/L; % m/v = g de soluto en 100 mL', 'C₁V₁ = C₂V₂', 'N = M × equivalentes por mol', 'pH = −log[H⁺]; pOH = −log[OH⁻]; pH + pOH = 14', 'Ácido débil: [H⁺] ≈ √(K<sub>a</sub>·C)', '% HClO = 100/(1 + 10<sup>pH − pKa</sup>)', 'Dureza como CaCO₃ = mg/L Ca²⁺ × 100,09/40,08', 'masa (kg/día) = dosis (mg/L) × Q (L/s) × 86.400 ÷ 10⁶'],
    },
    items: items.map((b) => (b.t === 'gen' ? Object.assign({}, b, { g: (z, n, h) => limpiar(b.g(z, n, h)) }) : b)),
    abp: {
      ctx: '<p><b>Caso.</b> El pozo de una vereda abastece a 40 familias. Un análisis reporta: pH 5,8; hierro 0,9 mg/L; turbiedad 6 UNT; dureza 120 mg/L como CaCO₃; coliformes totales presentes. El tanque de almacenamiento es de 20 m³.</p>',
      q: 'Evalúe el agua frente a la Resolución 2115 de 2007 y proponga un ajuste químico de potabilización con al menos un cálculo (por ejemplo, la dosis de hipoclorito para el tanque) (máx. 180 palabras).',
      lim: 180,
      rub: [['Compara con la norma (pH, hierro o turbiedad)', ['2115', 'norma', 'maximo', 'limite'], ['ph', 'hierro', 'turbiedad']], ['Propone corregir el pH (alcalinizante)', ['cal', 'hidroxido', 'carbonato', 'alcaliniz']], ['Propone oxidar y retirar el hierro', ['aireacion', 'oxid'], ['filtr', 'precipit', 'sediment']], ['Propone desinfectar con cloro', ['cloro', 'hipoclorito']], ['Incluye un cálculo con unidades', ['mg/l', ' g', 'ml', 'kg'], ['=', '×']]],
      m: 'Frente a la Resolución 2115 de 2007, el agua no es apta: el pH de 5,8 está por debajo del mínimo de 6,5, el hierro de 0,9 mg/L supera el máximo de 0,3 mg/L, la turbiedad de 6 UNT supera 2 UNT y hay coliformes. La dureza de 120 mg/L está dentro del límite. Propongo, primero, aireación para oxidar el Fe²⁺ a Fe³⁺, que precipita como Fe(OH)₃, seguida de sedimentación y filtración en arena, lo que también baja la turbiedad. Segundo, ajustar el pH con cal, Ca(OH)₂, hasta un valor entre 6,5 y 7,5, que además favorece la acción del cloro. Tercero, desinfectar con hipoclorito de sodio. Para una dosis de 2 mg/L en el tanque de 20 m³ se necesitan 2 mg/L × 20.000 L = 40.000 mg = 40 g de cloro activo; con hipoclorito al 5 %, son 40 g ÷ 0,05 g/mL = 800 mL. Finalmente, verificaría un cloro residual entre 0,3 y 2,0 mg/L.',
    },
  });
})();
