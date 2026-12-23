/* Banco: Hidrobiología (41090212). */
(function () {
  const H = SIM.motor.H;
  const n = (x) => H.fmtN(x);
  // Puntajes BMWP/Col de algunas familias (Roldán, 2003).
  const BMWP = [['Perlidae (Plecoptera)', 10], ['Leptophlebiidae (Ephemeroptera)', 9], ['Simuliidae (Diptera)', 8], ['Baetidae (Ephemeroptera)', 7], ['Hydropsychidae (Trichoptera)', 7], ['Elmidae (Coleoptera)', 6], ['Libellulidae (Odonata)', 6], ['Physidae (Gastropoda)', 3], ['Glossiphoniidae (Hirudinea)', 3], ['Chironomidae (Diptera)', 2], ['Culicidae (Diptera)', 2], ['Tubificidae (Oligochaeta)', 1]];
  const claseBMWP = (v) => (v > 100 ? 'Buena: aguas muy limpias a limpias' : v > 60 ? 'Aceptable: aguas ligeramente contaminadas' : v > 35 ? 'Dudosa: aguas moderadamente contaminadas' : v > 15 ? 'Crítica: aguas muy contaminadas' : 'Muy crítica: aguas fuertemente contaminadas');
  const CLASES = ['Buena: aguas muy limpias a limpias', 'Aceptable: aguas ligeramente contaminadas', 'Dudosa: aguas moderadamente contaminadas', 'Crítica: aguas muy contaminadas', 'Muy crítica: aguas fuertemente contaminadas'];

  const items = [
    // ---------------- Unidad 1 ----------------
    { u: 1, d: 1, t: 'clas', q: 'Clasifique cada cuerpo de agua según el tipo de ambiente.', col: 'Ambiente', cats: ['Lótico', 'Léntico', 'Marino o estuarino'],
      p: [['Río Manzanares', 0], ['Quebrada de montaña', 0], ['Embalse de una hidroeléctrica', 1], ['Laguna de páramo', 1], ['Ciénaga Grande de Santa Marta (mezcla agua dulce y salada)', 2], ['Bahía de Santa Marta', 2]],
      e: 'Lótico: aguas corrientes; léntico: aguas quietas; los estuarios y lagunas costeras mezclan agua dulce y marina.' },
    { u: 1, d: 1, t: 'emp', q: 'Relacione cada capa de un lago estratificado con su descripción.', col: 'Descripción',
      p: [['Epilimnion', 'Capa superior, cálida, iluminada y mezclada por el viento'], ['Metalimnion (termoclina)', 'Capa donde la temperatura baja rápidamente con la profundidad'], ['Hipolimnion', 'Capa profunda, fría, oscura y a menudo pobre en oxígeno']],
      x: ['Capa de hielo permanente'], e: 'La diferencia de densidad entre las capas impide su mezcla y el hipolimnion puede quedarse sin oxígeno.' },
    { u: 1, d: 1, t: 'opc', q: '¿Qué ocurre con el oxígeno disuelto cuando aumenta la temperatura del agua?', o: ['Disminuye, porque el agua caliente disuelve menos gases', 'Aumenta, porque hay más fotosíntesis siempre', 'No cambia', 'Aumenta solo en agua salada'], e: 'La solubilidad del oxígeno baja con la temperatura; además, el metabolismo de los organismos aumenta y consume más oxígeno.' },
    { u: 1, d: 1, t: 'vf', q: 'La eutrofización es el enriquecimiento de un cuerpo de agua con nutrientes, principalmente nitrógeno y fósforo, que favorece el crecimiento excesivo de algas.', v: true, e: 'Verdadero. Al descomponerse las algas se consume el oxígeno y aparecen zonas sin oxígeno.' },
    { u: 1, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const s = z.paso(0.3, 4, 0.1), zf = 2.7 * s;
      return { t: 'num', q: `En un embalse, el disco Secchi desaparece de la vista a ${n(s)} m. Si la zona fótica es unas 2,7 veces la profundidad Secchi, ¿hasta qué profundidad llega aproximadamente?`, r: zf, un: 'm', e: `Zona fótica ≈ 2,7 × ${n(s)} = <b>${n(zf)} m</b>. Por debajo no hay luz suficiente para la fotosíntesis neta.` };
    } },
    { u: 1, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const tabla = [[20, 9.09], [22, 8.74], [24, 8.42], [26, 8.11], [28, 7.83], [30, 7.56]], f = z.elegir(tabla), od = H.r2(f[1] * z.u(0.3, 1.2), 2), p = (100 * od) / f[1];
      return { t: 'num', q: `A ${f[0]} °C, el oxígeno disuelto de saturación es ${n(f[1])} mg/L. Si en un río se miden ${n(od)} mg/L, ¿cuál es el porcentaje de saturación?`, r: p, un: '%', tol: 0, abs: 0.5, e: `% saturación = ${n(od)} ÷ ${n(f[1])} × 100 = <b>${H.fmt(p, 1)} %</b>${p > 100 ? ' (sobresaturación, típica de fotosíntesis intensa)' : p < 50 ? ' (déficit de oxígeno, típico de contaminación orgánica)' : ''}.` };
    } },
    { u: 1, d: 2, t: 'multi', q: '¿Cuáles son características típicas de los ambientes lóticos? Marque todas las que apliquen.',
      o: ['Flujo unidireccional del agua', 'Mezcla vertical casi constante', 'Buena oxigenación en rápidos y cascadas', 'Sustratos de piedras y cantos en las partes altas', 'Estratificación térmica estable durante meses', 'Tiempo de residencia del agua de varios años'], c: [0, 1, 2, 3],
      e: 'La estratificación estable y los tiempos de residencia largos son propios de lagos y embalses.' },
    { u: 1, d: 2, t: 'opc', q: 'En un lago, ¿qué es la zona litoral?', o: ['La franja cercana a la orilla donde la luz llega al fondo y crecen plantas acuáticas', 'La zona de aguas abiertas, lejos de la orilla, donde vive el fitoplancton', 'El fondo profundo del lago, sin luz, donde se descompone la materia orgánica', 'La capa superior de agua cálida que el viento mezcla durante el día'], e: 'La zona limnética es la de aguas abiertas, y la profunda o bentónica es el fondo sin luz.' },
    { u: 1, d: 2, t: 'opc', q: 'Los organismos de un estuario soportan cambios grandes de salinidad. ¿Cómo se les llama?', o: ['Eurihalinos', 'Estenohalinos', 'Euritermos', 'Anaerobios'], e: '«Euri» significa amplio y «halino» se refiere a la sal; los estenohalinos solo toleran un rango estrecho de salinidad.' },
    { u: 1, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.paso(0.4, 3, 0.1), modo = z.r() < 0.5;
      if (modo) { const zz = z.paso(0.5, 4, 0.5), pct = 100 * Math.exp(-k * zz); return { t: 'num', q: `La luz en un lago se atenúa según I(z) = I₀·e<sup>−kz</sup>, con k = ${n(k)} m⁻¹. ¿Qué porcentaje de la luz de superficie llega a ${n(zz)} m de profundidad?`, r: pct, un: '%', tol: 0.02, abs: 0.05, e: `I/I₀ = e<sup>−${n(k)} × ${n(zz)}</sup> = e<sup>−${n(k * zz)}</sup> = <b>${H.fmt(pct, 2)} %</b>.` }; }
      const z1 = Math.log(100) / k;
      return { t: 'num', q: `La luz en un lago se atenúa según I(z) = I₀·e<sup>−kz</sup>, con k = ${n(k)} m⁻¹. ¿A qué profundidad llega el 1 % de la luz de superficie (límite de la zona fótica)?`, r: z1, un: 'm', e: `0,01 = e<sup>−kz</sup> → z = ln(100)/k = 4,605 ÷ ${n(k)} = <b>${H.fmt(z1, 2)} m</b>.` };
    } },
    { u: 1, d: 3, t: 'opc', q: 'En un embalse tropical profundo, el agua del fondo tiene olor a huevo podrido en la época de estratificación. ¿Qué explica este fenómeno?', o: ['El hipolimnion se queda sin oxígeno y las bacterias anaerobias producen sulfuro de hidrógeno', 'El exceso de oxígeno en el fondo oxida el azufre de los sedimentos y libera sulfatos', 'La luz llega al fondo y las algas bentónicas liberan gases al hacer fotosíntesis', 'El agua del fondo es más caliente que la superficial y acelera la liberación de gases'], e: 'Sin mezcla, la materia orgánica que se descompone agota el oxígeno del fondo y aparecen procesos anaerobios.' },
    { u: 1, d: 3, t: 'texto', lim: 100, q: 'Compare un río de montaña y una ciénaga como hábitat acuático: corriente, oxígeno, temperatura y tipo de organismos que esperaría (máx. 100 palabras).',
      rub: [['Compara la corriente (lótico frente a léntico)', ['corriente', 'flujo'], ['lotico', 'lentico', 'quieta', 'rio', 'cienaga']], ['Compara el oxígeno disuelto', ['oxigeno']], ['Compara la temperatura', ['temperatura', 'calid', 'fria']], ['Relaciona con los organismos o adaptaciones', ['organismo', 'especie', 'adapt', 'peces', 'insectos', 'macrofitas', 'plancton']]],
      m: 'El río de montaña es un ambiente lótico: tiene corriente fuerte, agua fría y mucho oxígeno por la turbulencia de los rápidos. Allí viven insectos adaptados a la corriente, como efemerópteros con cuerpos aplanados y ganchos. La ciénaga es un ambiente léntico, de agua quieta, más caliente y con menos oxígeno, sobre todo en el fondo y en la noche. En ella abundan el plancton, las macrófitas flotantes y peces tolerantes a bajas concentraciones de oxígeno.' },

    // ---------------- Unidad 2 ----------------
    { u: 2, d: 1, t: 'opc', q: '¿Qué productos genera la fotosíntesis del fitoplancton?', o: ['Materia orgánica (glucosa) y oxígeno', 'Dióxido de carbono (CO₂) y agua', 'Metano (CH₄) y amoníaco', 'Nitratos (NO₃⁻) y calor'], e: '6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂. Por eso el fitoplancton es la base de muchas redes tróficas acuáticas.' },
    { u: 2, d: 1, t: 'emp', q: 'Relacione cada grupo de microalgas con su característica.', col: 'Característica',
      p: [['Diatomeas', 'Pared celular (frústulo) de sílice'], ['Cianobacterias', 'Procariotas; pueden formar floraciones tóxicas y algunas fijan nitrógeno'], ['Clorofitas', 'Algas verdes con clorofilas a y b'], ['Dinoflagelados', 'Dos flagelos; algunos causan mareas rojas'], ['Euglenofitas', 'Flageladas, abundantes en aguas ricas en materia orgánica']],
      e: 'La composición del fitoplancton ayuda a diagnosticar el estado trófico del agua.' },
    { u: 2, d: 1, t: 'vf', q: 'La productividad primaria neta es la productividad bruta menos la respiración de los productores.', v: true, e: 'Verdadero: es la energía que queda disponible para los consumidores.' },
    { u: 2, d: 1, t: 'opc', q: '¿Qué variable se usa con más frecuencia para estimar la biomasa del fitoplancton?', o: ['La concentración de clorofila a', 'La conductividad', 'La dureza', 'La concentración de cloruros'], e: 'La clorofila a está en todas las algas fotosintéticas y se mide con facilidad por espectrofotometría o fluorescencia.' },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const ini = z.paso(6, 8, 0.05), cl = H.r2(ini + z.paso(0.6, 3, 0.05), 2), os = H.r2(ini - z.paso(0.3, 1.5, 0.05), 2), t = z.elegir([2, 3, 4, 6]), modo = z.ent(0, 2);
      const val = [cl - os, cl - ini, ini - os][modo], nom = ['productividad primaria bruta', 'productividad primaria neta', 'respiración'][modo], form = ['OD clara − OD oscura', 'OD clara − OD inicial', 'OD inicial − OD oscura'][modo];
      return { t: 'num', q: `Método de botellas clara y oscura (incubación de ${t} h): OD inicial = ${n(ini)} mg/L; botella clara = ${n(cl)} mg/L; botella oscura = ${n(os)} mg/L. ¿Cuál es la ${nom} en mg O₂/L·h?`, r: val / t, un: 'mg O₂/L·h', tol: 0.02, abs: 0.003,
        e: `${nom.charAt(0).toUpperCase() + nom.slice(1)} = ${form} = ${n(val)} mg/L en ${t} h → <b>${H.fmt(val / t, 3)} mg O₂/L·h</b>.` };
    } },
    { u: 2, d: 2, t: 'opc', q: 'En muchos lagos de agua dulce, ¿qué nutriente suele limitar el crecimiento del fitoplancton?', o: ['El fósforo', 'El sodio', 'El cloruro', 'El calcio'], e: 'Según la ley del mínimo, el recurso más escaso controla el crecimiento; en agua dulce suele ser el fósforo. Por eso su control frena la eutrofización.' },
    { u: 2, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const cont = z.ent(40, 400), frac = z.elegir([10, 20, 25]), conc = z.elegir([10, 20, 50, 100]), r = (cont * frac) / conc;
      return { t: 'num', q: `En una cámara Sedgwick-Rafter de 1 mL se contaron ${cont} células de diatomeas en 1/${frac} de la cámara. La muestra se había concentrado ${conc} veces. ¿Cuántas células por mililitro tenía el agua original?`, r, un: 'células/mL',
        e: `En 1 mL de concentrado: ${cont} × ${frac} = ${cont * frac} células; en el agua original se divide por el factor de concentración: ${cont * frac} ÷ ${conc} = <b>${n(r)} células/mL</b>.` };
    } },
    { u: 2, d: 2, t: 'multi', q: '¿Qué factores controlan la productividad primaria en un cuerpo de agua? Marque todos los que apliquen.',
      o: ['Disponibilidad de luz', 'Nutrientes como nitrógeno y fósforo', 'Temperatura', 'Pastoreo del zooplancton', 'El color de las piedras de la orilla', 'El nombre del cuerpo de agua'], c: [0, 1, 2, 3], e: 'Luz, nutrientes y temperatura regulan la fotosíntesis; el pastoreo regula la biomasa de las algas.' },
    { u: 2, d: 2, t: 'opc', q: '¿Por qué es peligrosa una floración de cianobacterias en un embalse que abastece un acueducto?', o: ['Algunas producen toxinas, dan olor y sabor al agua y, al morir, agotan el oxígeno', 'Aumentan la dureza del agua porque fijan calcio y magnesio en sus paredes celulares', 'Consumen todos los nutrientes del embalse y el agua queda sin minerales esenciales', 'Bajan el pH del embalse hasta valores muy ácidos que corroen las tuberías del acueducto'], e: 'Además, dificultan la potabilización porque obstruyen filtros y generan subproductos al clorar.' },
    { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const ppb = z.paso(0.4, 3, 0.05), c = ppb * 0.375;
      return { t: 'num', q: `La productividad primaria bruta medida fue ${n(ppb)} mg O₂/L·día. Expréselo en carbono, suponiendo que por cada mol de O₂ liberado se fija un mol de C (factor 12/32 = 0,375).`, r: c, un: 'mg C/L·día', e: `${n(ppb)} × 0,375 = <b>${H.fmt(c, 3)} mg C/L·día</b>.` };
    } },
    { u: 2, d: 3, t: 'opc', q: 'En una laguna eutrófica, el oxígeno disuelto es muy alto a las 3 p. m. y muy bajo al amanecer. ¿Por qué?', o: ['De día la fotosíntesis supera la respiración; de noche solo hay respiración y el oxígeno se consume', 'De noche el agua se enfría y pierde oxígeno, que vuelve a disolverse al calentarse de día', 'De día el viento mezcla la laguna e introduce oxígeno; de noche el agua queda quieta', 'De noche los peces suben a la superficie y consumen todo el oxígeno disponible'], e: 'Las mortandades de peces en lagunas eutróficas suelen ocurrir al amanecer, cuando el oxígeno llega a su mínimo.' },
    { u: 2, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const cel = z.paso(500, 20000, 100), vol = z.elegir([100, 250, 500, 1000, 2000]), bio = (cel * 1000 * vol) / 1e9;
      return { t: 'num', q: `Un lago tiene ${H.fmt(cel, 0)} células/mL de un alga cuyo volumen celular medio es ${vol} µm³. ¿Cuál es el biovolumen en mm³/L? (1 mm³ = 10⁹ µm³)`, r: bio, un: 'mm³/L', e: `células/L = ${H.fmt(cel * 1000, 0)}; biovolumen = ${H.fmt(cel * 1000, 0)} × ${vol} µm³ = ${H.cien(cel * 1000 * vol)} µm³/L = <b>${n(bio)} mm³/L</b>.` };
    } },
    { u: 2, d: 3, t: 'texto', lim: 100, q: 'En un embalse aparece una capa verde y espumosa en la superficie. Explique la causa probable, sus efectos sobre el oxígeno y los peces, y proponga dos medidas de manejo (máx. 100 palabras).',
      rub: [['Identifica la floración o eutrofización', ['floracion', 'eutrofi', 'cianobacteria']], ['Relaciona con nutrientes (N o P)', ['fosforo', 'nitrogeno', 'nutriente']], ['Explica el efecto sobre el oxígeno o los peces', ['oxigeno', 'mortandad', 'peces']], ['Propone medidas de manejo', ['vertimiento', 'tratamiento', 'aireacion', 'ribera', 'fertilizante', 'control']]],
      m: 'La capa verde indica una floración de cianobacterias causada por eutrofización, es decir, exceso de fósforo y nitrógeno que llegan con aguas residuales y fertilizantes. De día las algas producen oxígeno, pero de noche y al morir se descomponen y lo consumen, lo que puede causar mortandad de peces y toxinas en el agua. Propongo controlar los vertimientos con tratamiento de aguas residuales y reducir el uso de fertilizantes con franjas de vegetación en la ribera; a corto plazo, la aireación del embalse ayuda.' },

    // ---------------- Unidad 3 ----------------
    { u: 3, d: 1, t: 'emp', q: 'Relacione cada grupo del zooplancton con su característica.', col: 'Característica',
      p: [['Rotíferos', 'Muy pequeños, con una corona de cilios en la parte anterior'], ['Cladóceros (como Daphnia)', 'Caparazón transparente y antenas grandes para nadar a saltos'], ['Copépodos', 'Cuerpo segmentado y antenas largas; algunos son depredadores']],
      x: ['Plantas con raíces en el fondo'], e: 'Rotíferos, cladóceros y copépodos son los grupos dominantes del zooplancton de agua dulce.' },
    { u: 3, d: 1, t: 'opc', q: '¿Por qué muchos organismos del zooplancton suben a la superficie de noche y bajan de día (migración vertical diaria)?', o: ['Para alimentarse de noche en la superficie y evitar de día a los peces que cazan con la vista', 'Para buscar la luz que necesitan para hacer fotosíntesis durante las horas del día', 'Porque las corrientes nocturnas los arrastran hacia arriba y de día se hunden por su peso', 'Para escapar de las altas temperaturas del fondo, que aumentan durante la noche'], e: 'Es un balance entre alimentarse (el fitoplancton está arriba) y evitar a los depredadores visuales.' },
    { u: 3, d: 1, t: 'vf', q: 'El meroplancton pasa solo una parte de su ciclo de vida en el plancton, como las larvas de peces o de crustáceos.', v: true, e: 'Verdadero. El holoplancton, en cambio, permanece toda su vida en el plancton.' },
    { u: 3, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.paso(1000, 20000, 500), ef = z.elegir([10, 15, 20]);
      return { t: 'num', q: `El fitoplancton de un lago fija ${H.fmt(E, 0)} kcal/m²·año. Si la eficiencia de transferencia al zooplancton herbívoro es del ${ef} %, ¿cuánta energía llega al zooplancton?`, r: (E * ef) / 100, un: 'kcal/m²·año', e: `${H.fmt(E, 0)} × ${ef}/100 = <b>${n((E * ef) / 100)} kcal/m²·año</b>. El resto se pierde como calor, respiración y materia no consumida.` };
    } },
    { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const d = z.elegir([0.2, 0.3, 0.4, 0.5]), L = z.paso(2, 10, 0.5), cnt = z.ent(80, 900), V = Math.PI * (d / 2) ** 2 * L, dens = cnt / V;
      return { t: 'num', q: `Una red de zooplancton de ${n(d)} m de diámetro de boca se arrastra verticalmente ${n(L)} m. En la muestra se contaron ${cnt} copépodos. ¿Cuál es su densidad en individuos por metro cúbico?`, r: dens, un: 'ind/m³',
        e: `V filtrado = π·r²·L = π × ${n(d / 2)}² × ${n(L)} = ${H.fmt(V, 4)} m³; densidad = ${cnt} ÷ ${H.fmt(V, 4)} = <b>${H.fmt(dens, 0)} ind/m³</b>.` };
    } },
    { u: 3, d: 2, t: 'orden', q: 'Ordene esta cadena alimenticia de un lago, desde los productores.', p: ['Fitoplancton', 'Zooplancton herbívoro (cladóceros)', 'Peces planctívoros', 'Peces piscívoros', 'Aves piscívoras (como el martín pescador)'], e: 'La energía fluye de los productores a los consumidores de niveles cada vez más altos.' },
    { u: 3, d: 2, t: 'clas', q: 'Clasifique a cada organismo según su tamaño en el plancton.', col: 'Categoría', cats: ['Microplancton (20–200 µm)', 'Mesoplancton (0,2–20 mm)', 'Macroplancton (más de 2 cm)'],
      p: [['La mayoría de los rotíferos', 0], ['Copépodos adultos', 1], ['Cladóceros como Daphnia', 1], ['Medusas', 2], ['Ciliados planctónicos', 0]], e: 'El tamaño determina qué red se usa para muestrear y quién se come a quién.' },
    { u: 3, d: 2, t: 'opc', q: 'En un plan de restauración de un lago se reducen los peces planctívoros para que aumenten los cladóceros grandes como Daphnia. ¿Qué se busca?', o: ['Que Daphnia consuma fitoplancton y el agua se aclare (biomanipulación)', 'Que Daphnia aporte nutrientes al agua y así aumente la producción de algas y peces', 'Que los cladóceros eliminen a los peces piscívoros y se recupere la pesca artesanal', 'Que aumente la turbiedad para que la luz no llegue al fondo y no crezcan macrófitas'], e: 'Es un efecto de cascada trófica: menos planctívoros, más pastoreo y menos algas.' },
    { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const D = z.paso(5, 60, 1), F = z.elegir([5, 10, 15, 20]), p = (D * F) / 1000 * 100;
      return { t: 'num', q: `Una población de Daphnia tiene ${D} individuos por litro y cada uno filtra unos ${F} mL de agua al día. ¿Qué porcentaje del volumen del lago filtra la población cada día?`, r: p, un: '%', tol: 0.01, abs: 0.05, e: `Por litro de lago se filtran ${D} × ${F} = ${D * F} mL = ${n((D * F) / 1000)} L al día → <b>${n(p)} %</b> del volumen.` };
    } },
    { u: 3, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const Vm = z.elegir([100, 200, 250, 500]), sub = z.elegir([1, 2, 5]), cnt = z.ent(30, 300), Vf = z.paso(0.5, 5, 0.1), tot = (cnt * Vm) / sub, dens = tot / (Vf * 1000);
      return { t: 'num', q: `Se filtraron ${n(Vf)} m³ de agua y el zooplancton se llevó a ${Vm} mL. En una submuestra de ${sub} mL se contaron ${cnt} rotíferos. ¿Cuál es la densidad de rotíferos por litro de agua del lago?`, r: dens, un: 'ind/L',
        e: `Total en la muestra = ${cnt} × ${Vm}/${sub} = ${H.fmt(tot, 0)} individuos; agua filtrada = ${n(Vf)} m³ = ${H.fmt(Vf * 1000, 0)} L; densidad = <b>${H.fmt(dens, 2)} ind/L</b>.` };
    } },
    { u: 3, d: 3, t: 'opc', q: 'En el zooplancton de un lago dominan rotíferos y cladóceros muy pequeños, y casi no hay Daphnia grandes. ¿Qué sugiere esta composición?', o: ['Fuerte depredación de peces planctívoros y probable eutrofia', 'Aguas oligotróficas, muy limpias y sin peces que depreden', 'Ausencia total de fitoplancton, por lo que solo sobreviven los pequeños', 'Aguas muy frías, en las que los cladóceros grandes no se reproducen'], e: 'Los peces planctívoros eliminan a los cladóceros grandes; los organismos pequeños prosperan con abundante alimento en aguas eutróficas.' },
    { u: 3, d: 3, t: 'texto', lim: 100, q: 'Explique la migración vertical diaria del zooplancton y cómo afecta la red trófica de un lago (máx. 100 palabras).',
      rub: [['Describe el movimiento (sube de noche, baja de día)', ['noche'], ['dia']], ['Explica que evita depredadores visuales', ['depredador', 'peces']], ['Relaciona con la alimentación en el fitoplancton', ['fitoplancton', 'alimenta', 'algas']], ['Menciona el efecto en la red trófica', ['red trofica', 'energia', 'nutriente', 'cadena']]],
      m: 'Muchos organismos del zooplancton suben a la superficie de noche para alimentarse del fitoplancton y bajan a aguas profundas y oscuras de día. Así evitan a los peces, que son depredadores visuales. Esta migración conecta la superficie con el fondo: transporta energía y nutrientes hacia capas profundas y regula cuánto alimento queda para los peces. También controla la biomasa de algas en la superficie, por lo que afecta toda la red trófica del lago.' },

    // ---------------- Unidad 4 ----------------
    { u: 4, d: 1, t: 'clas', q: 'Clasifique cada macrófita según su forma de vida.', col: 'Forma de vida', cats: ['Emergente', 'Flotante libre', 'Flotante enraizada', 'Sumergida'],
      p: [['Buchón de agua (Eichhornia crassipes)', 1], ['Lenteja de agua (Lemna)', 1], ['Enea (Typha)', 0], ['Nenúfar (Nymphaea)', 2], ['Elodea', 3], ['Junco', 0]], e: 'La forma de vida determina su posición en la orilla y su efecto sobre la luz y el oxígeno del agua.' },
    { u: 4, d: 1, t: 'emp', q: 'Relacione cada tipo de perifiton con el sustrato donde crece.', col: 'Sustrato',
      p: [['Epiliton', 'Rocas y piedras'], ['Epifiton', 'Tallos y hojas de plantas acuáticas'], ['Epipelon', 'Sedimentos finos (lodo)'], ['Epipsammon', 'Granos de arena']], e: 'El perifiton es la comunidad de algas, bacterias y hongos adherida a un sustrato.' },
    { u: 4, d: 1, t: 'vf', q: 'El perifiton responde rápidamente a los cambios de calidad del agua, por lo que es útil como bioindicador.', v: true, e: 'Verdadero: tiene ciclos de vida cortos y vive fijo en el lugar, así que refleja las condiciones recientes de ese tramo.' },
    { u: 4, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const lado = z.elegir([0.5, 1]), g = z.paso(20, 400, 5), bio = g / (lado * lado);
      return { t: 'num', q: `En un cuadrante de ${n(lado)} m × ${n(lado)} m se cosecharon macrófitas con un peso seco de ${g} g. ¿Cuál es la biomasa en g/m²?`, r: bio, un: 'g/m²', e: `Área = ${n(lado * lado)} m²; biomasa = ${g} ÷ ${n(lado * lado)} = <b>${n(bio)} g/m²</b>.` };
    } },
    { u: 4, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const A = z.elegir([4, 9, 16, 25]), V = z.elegir([20, 25, 50, 100]), c = z.paso(500, 9000, 100), dens = (c * V) / A;
      return { t: 'num', q: `Se rasparon ${A} cm² de una piedra y el perifiton se suspendió en ${V} mL de agua. El conteo dio ${H.fmt(c, 0)} células/mL. ¿Cuál es la densidad del perifiton en células/cm²?`, r: dens, un: 'células/cm²', e: `Células totales = ${H.fmt(c, 0)} × ${V} = ${H.fmt(c * V, 0)}; densidad = ${H.fmt(c * V, 0)} ÷ ${A} = <b>${H.fmt(dens, 0)} células/cm²</b>.` };
    } },
    { u: 4, d: 2, t: 'opc', q: '¿Por qué una invasión de buchón de agua es un problema en una ciénaga o un embalse?', o: ['Cubre el espejo de agua, reduce la luz y el oxígeno, y obstruye bocatomas y canales', 'Aumenta en exceso el oxígeno disuelto y eleva el pH hasta valores tóxicos para los peces', 'Eleva la salinidad del agua porque acumula sales en sus raíces y luego las libera', 'Elimina todos los nutrientes y deja el agua tan pobre que ningún organismo sobrevive'], e: 'El buchón crece muy rápido con exceso de nutrientes y forma tapetes densos.' },
    { u: 4, d: 2, t: 'multi', q: '¿Qué funciones cumplen las macrófitas en un humedal? Marque todas las que apliquen.',
      o: ['Ofrecen refugio y alimento a peces e invertebrados', 'Retienen sedimentos y nutrientes', 'Oxigenan el agua y el sedimento cerca de sus raíces', 'Sirven de sustrato al perifiton', 'Aumentan siempre la temperatura del agua', 'Impiden toda fotosíntesis en el humedal'], c: [0, 1, 2, 3], e: 'Por eso se usan en humedales construidos para depurar aguas residuales (fitorremediación).' },
    { u: 4, d: 2, t: 'orden', q: 'Ordene la zonación típica de las macrófitas desde la orilla hacia el centro de un lago.', p: ['Emergentes (juncos, eneas)', 'Flotantes enraizadas (nenúfares)', 'Sumergidas (Elodea)', 'Aguas abiertas sin plantas enraizadas'], e: 'La profundidad y la luz que llega al fondo determinan qué plantas pueden enraizar en cada franja.' },
    { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const A0 = z.paso(0.2, 3, 0.1), td = z.elegir([7, 10, 12, 15]), t = z.elegir([30, 45, 60, 90]), A = A0 * 2 ** (t / td);
      return { t: 'num', q: `En un embalse, el buchón de agua cubre ${n(A0)} ha y duplica su área cada ${td} días. Si no se controla, ¿qué área cubrirá en ${t} días?`, r: A, un: 'ha', e: `A = A₀·2<sup>t/td</sup> = ${n(A0)} × 2<sup>${t}/${td}</sup> = ${n(A0)} × ${n(2 ** (t / td))} = <b>${n(A)} ha</b>.` };
    } },
    { u: 4, d: 3, t: 'opc', q: 'Se diseña un humedal construido con eneas para tratar el agua residual de una vereda. ¿Por qué ayudan las macrófitas?', o: ['Sus raíces sostienen bacterias que degradan la materia orgánica, absorben nutrientes y retienen sólidos', 'Liberan sustancias que desinfectan el agua igual que el cloro y eliminan todos los patógenos', 'Aumentan la salinidad del agua y así mueren las bacterias y los microorganismos patógenos', 'Evaporan el agua residual y dejan los contaminantes retenidos en sus hojas y tallos'], e: 'La depuración la hacen sobre todo los microorganismos asociados a las raíces; las plantas aportan oxígeno, superficie y absorción de nutrientes.' },
    { u: 4, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.ent(8, 16), cub = Array.from({ length: k }, () => z.elegir([0, 10, 25, 50, 75, 100])), p = cub.reduce((a, b) => a + b, 0) / k;
      return { t: 'num', q: `En ${k} cuadrantes a lo largo de la orilla se estimó la cobertura de macrófitas (%): ${cub.join('; ')}. ¿Cuál es la cobertura media?`, r: p, un: '%', tol: 0, abs: 0.2, e: `Media = ${cub.reduce((a, b) => a + b, 0)} ÷ ${k} = <b>${H.fmt(p, 1)} %</b>.` };
    } },
    { u: 4, d: 3, t: 'texto', lim: 100, q: 'Un embalse que abastece un acueducto está invadido por buchón de agua. Proponga un plan de manejo con al menos tres acciones y justifique cada una (máx. 100 palabras).',
      rub: [['Propone retiro mecánico o manual', ['mecanic', 'manual', 'retir', 'extraccion']], ['Ataca la causa: los nutrientes', ['nutriente', 'vertimiento', 'fosforo', 'tratamiento']], ['Propone un uso o disposición de la biomasa', ['compost', 'abono', 'biomasa', 'artesania', 'disposicion']], ['Incluye seguimiento o monitoreo', ['monitoreo', 'seguimiento', 'cobertura']]],
      m: 'Primero, retiro mecánico del buchón con barreras flotantes cerca de la bocatoma, para liberar el espejo de agua y la captación. Segundo, controlar la causa: reducir los nutrientes que llegan con vertimientos y escorrentía agrícola, exigiendo tratamiento de aguas residuales, porque sin fósforo y nitrógeno el buchón no se expande. Tercero, aprovechar la biomasa retirada como compost o abono, para que no se pudra en la orilla y devuelva nutrientes. Finalmente, haría monitoreo mensual de la cobertura para actuar antes de una nueva expansión.' },

    // ---------------- Unidad 5 ----------------
    { u: 5, d: 1, t: 'clas', q: 'Clasifique a cada grupo de macroinvertebrados según su respuesta a la contaminación orgánica.', col: 'Respuesta', cats: ['Sensible', 'Tolerante'],
      p: [['Plecópteros (Plecoptera)', 0], ['Efemerópteros (Ephemeroptera)', 0], ['Tricópteros (Trichoptera)', 0], ['Quironómidos rojos (Chironomidae)', 1], ['Oligoquetos tubifícidos', 1], ['Sanguijuelas (Hirudinea)', 1]], e: 'El grupo EPT es sensible; los quironómidos rojos, tubifícidos y sanguijuelas toleran poco oxígeno.' },
    { u: 5, d: 1, t: 'emp', q: 'Relacione cada grupo funcional alimentario con su forma de alimentarse.', col: 'Alimentación',
      p: [['Trituradores', 'Fragmentan hojas y materia orgánica gruesa'], ['Colectores-filtradores', 'Filtran partículas finas de la columna de agua'], ['Raspadores', 'Raspan el perifiton que crece sobre las piedras'], ['Depredadores', 'Capturan y consumen otros animales']], e: 'La proporción de grupos funcionales cambia a lo largo del río (concepto del río continuo).' },
    { u: 5, d: 1, t: 'vf', q: 'Un río con abundantes larvas de plecópteros y efemerópteros suele tener buena calidad de agua.', v: true, e: 'Verdadero: son organismos que necesitan agua limpia y bien oxigenada.' },
    { u: 5, d: 1, t: 'opc', q: '¿Por qué los quironómidos de color rojo son indicadores de poco oxígeno?', o: ['Tienen hemoglobina, que les permite captar oxígeno en aguas pobres en él', 'Su color los protege de los peces, que solo cazan en aguas bien oxigenadas', 'Acumulan hierro de los sedimentos contaminados, que les da su color rojizo', 'Tienen pigmentos que les permiten hacer fotosíntesis y producir su oxígeno'], e: 'La hemoglobina es una adaptación a la hipoxia; por eso dominan en sedimentos con mucha materia orgánica.' },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const fam = z.muestra(BMWP, z.ent(5, 9)), tot = fam.reduce((a, f) => a + f[1], 0);
      return { t: 'num', q: `En un tramo de río se encontraron estas familias (puntaje BMWP/Col entre paréntesis): ${fam.map((f) => `${f[0]} (${f[1]})`).join('; ')}. ¿Cuál es el valor del índice BMWP/Col?`, r: tot, un: '', tol: 0, abs: 0, e: `BMWP/Col = suma de los puntajes de las familias presentes = ${fam.map((f) => f[1]).join(' + ')} = <b>${tot}</b> (${claseBMWP(tot).split(':')[0].toLowerCase()}).` };
    } },
    { u: 5, d: 2, t: 'gen', g: (z) => {
      const v = z.elegir([z.ent(102, 160), z.ent(62, 99), z.ent(37, 59), z.ent(17, 34), z.ent(5, 14)]), ok = claseBMWP(v);
      return { t: 'opc', q: `Un muestreo de macroinvertebrados dio un BMWP/Col de ${v}. ¿Qué calidad del agua indica?`, o: [ok].concat(CLASES.filter((c) => c !== ok).slice(0, 3)), e: `Clases BMWP/Col: más de 100 buena; 61–100 aceptable; 36–60 dudosa; 16–35 crítica; 15 o menos muy crítica. Con ${v}: <b>${ok.split(':')[0]}</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const e = z.ent(5, 120), p = z.ent(0, 40), t = z.ent(5, 90), o = z.ent(20, 300), tot = e + p + t + o, pct = ((e + p + t) / tot) * 100;
      return { t: 'num', q: `En una muestra de macroinvertebrados se contaron ${e} efemerópteros, ${p} plecópteros, ${t} tricópteros y ${o} individuos de otros grupos. ¿Cuál es el porcentaje EPT?`, r: pct, un: '%', tol: 0, abs: 0.3, e: `%EPT = (${e} + ${p} + ${t}) ÷ ${tot} × 100 = <b>${H.fmt(pct, 1)} %</b>.` };
    } },
    { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.ent(3, 5), cnt = z.ent(40, 600), dens = cnt / (k * 0.09);
      return { t: 'num', q: `Con una red Surber (0,09 m² de área de muestreo) se tomaron ${k} réplicas en un rápido y se contaron ${cnt} macroinvertebrados en total. ¿Cuál es la densidad en individuos por m²?`, r: dens, un: 'ind/m²', e: `Área muestreada = ${k} × 0,09 = ${n(k * 0.09)} m²; densidad = ${cnt} ÷ ${n(k * 0.09)} = <b>${H.fmt(dens, 0)} ind/m²</b>.` };
    } },
    { u: 5, d: 2, t: 'multi', q: '¿Qué adaptaciones permiten a los macroinvertebrados vivir en aguas rápidas? Marque todas las que apliquen.',
      o: ['Cuerpo aplanado', 'Uñas o ganchos para sujetarse', 'Ventosas', 'Estuches de piedras que les dan peso (tricópteros)', 'Flotadores llenos de aire para vivir en la superficie', 'Cuerpo grande y redondeado que ofrece resistencia'], c: [0, 1, 2, 3], e: 'Las adaptaciones reducen la resistencia a la corriente o les permiten fijarse al sustrato.' },
    { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const k = z.ent(4, 6), cnt = Array.from({ length: k }, () => z.ent(3, 60)), N = cnt.reduce((a, b) => a + b, 0), Hh = -cnt.reduce((a, c) => a + (c / N) * Math.log(c / N), 0);
      return { t: 'num', q: `Calcule el índice de diversidad de Shannon (H′, con logaritmo natural) para una muestra con ${k} familias y estas abundancias: ${cnt.join('; ')}.`, r: Hh, un: '', tol: 0, abs: 0.02,
        e: `N = ${N}; pᵢ = nᵢ/N; H′ = −Σ pᵢ·ln pᵢ = <b>${H.fmt(Hh, 3)}</b>. El máximo posible con ${k} familias sería ln ${k} = ${H.fmt(Math.log(k), 3)}.` };
    } },
    { u: 5, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const fam = z.muestra(BMWP, z.ent(5, 9)), tot = fam.reduce((a, f) => a + f[1], 0), aspt = tot / fam.length;
      return { t: 'num', q: `Un tramo tiene ${fam.length} familias con un BMWP/Col total de ${tot}. ¿Cuál es el ASPT (puntaje promedio por familia)?`, r: aspt, un: '', tol: 0.01, e: `ASPT = BMWP/n = ${tot} ÷ ${fam.length} = <b>${H.fmt(aspt, 2)}</b>. Valores altos indican familias sensibles; bajos, familias tolerantes.` };
    } },
    { u: 5, d: 3, t: 'opc', q: 'Aguas arriba de un vertimiento hay 18 familias, muchas EPT, y aguas abajo solo 5 familias dominadas por quironómidos y tubifícidos. ¿Qué indica?', o: ['Contaminación orgánica que reduce el oxígeno y elimina a los organismos sensibles', 'Una mejoría de la calidad aguas abajo, porque se concentran los organismos resistentes', 'Un error de muestreo, porque quironómidos y tubifícidos no indican calidad del agua', 'Un aumento natural del caudal que arrastra a los organismos aguas abajo del vertimiento'], e: 'La pérdida de riqueza y de EPT, junto con el dominio de tolerantes, es la firma típica de la contaminación orgánica.' },
    { u: 5, d: 3, t: 'texto', lim: 100, q: 'Interprete este resultado y recomiende una acción: aguas arriba de un pueblo el BMWP/Col es 118 y el %EPT es 62 %; aguas abajo, el BMWP/Col es 24 y el %EPT es 3 % (máx. 100 palabras).',
      rub: [['Interpreta la calidad aguas arriba como buena', ['buena', 'limpia']], ['Interpreta la calidad aguas abajo como crítica o contaminada', ['critica', 'contaminad']], ['Relaciona con un vertimiento o contaminación orgánica', ['vertimiento', 'aguas residuales', 'organica']], ['Recomienda una acción', ['ptar', 'tratamiento', 'control', 'monitoreo']]],
      m: 'Aguas arriba el BMWP/Col de 118 indica calidad buena, con aguas limpias, y el 62 % de EPT confirma la presencia de organismos sensibles. Aguas abajo el índice cae a 24, en la clase crítica, y casi desaparecen los EPT, lo que indica aguas muy contaminadas. La causa probable es el vertimiento de aguas residuales del pueblo, una contaminación orgánica que reduce el oxígeno. Recomiendo construir o mejorar la PTAR del pueblo, controlar los vertimientos y mantener un monitoreo con macroinvertebrados para verificar la recuperación.' },

    // ---------------- Unidad 6 ----------------
    { u: 6, d: 1, t: 'opc', q: 'En el río Magdalena, ¿qué es la «subienda»?', o: ['La migración masiva de peces río arriba, asociada a los ciclos de aguas altas y bajas', 'El aumento repentino del caudal del río durante la primera temporada de lluvias', 'La temporada de veda en la que se prohíbe la pesca para proteger la reproducción', 'La subida de la marea que hace entrar agua salada por la desembocadura del río'], e: 'Especies como el bocachico migran entre las ciénagas y el río; por eso la conectividad del río es vital para la pesca.' },
    { u: 6, d: 1, t: 'multi', q: '¿Qué estructuras y su función son correctas en los peces? Marque todas las que apliquen.',
      o: ['Branquias: intercambio de gases con el agua', 'Vejiga natatoria: control de la flotabilidad', 'Línea lateral: detectar vibraciones y movimientos del agua', 'Aletas: locomoción y estabilidad', 'Pulmones: respiración de todos los peces fuera del agua', 'Escamas: absorción de nutrientes disueltos en el agua'], c: [0, 1, 2, 3], e: 'Solo algunos peces, como los dipnoos, tienen pulmones; las escamas protegen el cuerpo.' },
    { u: 6, d: 1, t: 'vf', q: 'Las ciénagas son áreas de cría y alimentación para muchos peces del Magdalena.', v: true, e: 'Verdadero: su productividad y vegetación sirven de refugio a alevinos y juveniles.' },
    { u: 6, d: 1, t: 'gen', tipo: 'num', g: (z) => {
      const E = z.paso(5000, 50000, 1000), niv = z.ent(3, 5);
      return { t: 'num', q: `Los productores de una ciénaga fijan ${H.fmt(E, 0)} kcal/m²·año. Con la regla del 10 %, ¿cuánta energía llega al nivel trófico ${niv} (contando a los productores como nivel 1)?`, r: E * 0.1 ** (niv - 1), un: 'kcal/m²·año', e: `E = ${H.fmt(E, 0)} × 0,1<sup>${niv - 1}</sup> = <b>${n(E * 0.1 ** (niv - 1))} kcal/m²·año</b>.` };
    } },
    { u: 6, d: 2, t: 'emp', q: 'Relacione cada gremio trófico de peces con su ejemplo.', col: 'Ejemplo',
      p: [['Detritívoro', 'Bocachico: se alimenta del lodo y la materia orgánica del fondo'], ['Piscívoro', 'Bagre rayado: se alimenta de otros peces'], ['Planctívoro', 'Sardinas que filtran el plancton'], ['Herbívoro', 'Pez loro de arrecife que raspa algas']], e: 'Los gremios tróficos organizan la red alimentaria y su pérdida altera todo el ecosistema.' },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const L = z.paso(15, 45, 0.5), K = z.paso(0.8, 1.6, 0.05), W = (K * L ** 3) / 100;
      return { t: 'num', q: `Un bocachico mide ${n(L)} cm y pesa ${H.fmt(W, 0)} g. ¿Cuál es su factor de condición de Fulton, K = 100·W/L³ (W en g, L en cm)?`, r: (100 * Math.round(W)) / L ** 3, un: '', tol: 0.01, e: `K = 100 × ${H.fmt(W, 0)} ÷ ${n(L)}³ = <b>${H.fmt((100 * Math.round(W)) / L ** 3, 3)}</b>. Un K mayor indica un pez más «robusto» o en mejor condición.` };
    } },
    { u: 6, d: 2, t: 'gen', tipo: 'num', g: (z) => {
      const cap = z.paso(20, 400, 5), red = z.ent(2, 10), h = z.ent(4, 12), cpue = cap / (red * h);
      return { t: 'num', q: `En una jornada, una cooperativa de pescadores capturó ${cap} kg usando ${red} redes durante ${h} horas cada una. ¿Cuál es la captura por unidad de esfuerzo (CPUE) en kg por red·hora?`, r: cpue, un: 'kg/(red·h)', e: `Esfuerzo = ${red} × ${h} = ${red * h} red·h; CPUE = ${cap} ÷ ${red * h} = <b>${n(cpue)} kg/(red·h)</b>. Si la CPUE baja año tras año, puede haber sobrepesca.` };
    } },
    { u: 6, d: 2, t: 'opc', q: '¿Por qué el pez león es un problema en el Caribe colombiano?', o: ['Es una especie invasora que depreda peces nativos de arrecife y casi no tiene depredadores naturales', 'Es una especie nativa en peligro, cuya disminución altera toda la cadena trófica del arrecife', 'Libera toxinas en el agua que blanquean los corales y matan a los peces de los alrededores', 'Se alimenta de las algas que protegen a los corales y deja el arrecife sin alimento'], e: 'Originario del Indopacífico, se reproduce rápido y reduce las poblaciones de peces del arrecife.' },
    { u: 6, d: 2, t: 'opc', q: '¿Qué es la biomagnificación?', o: ['El aumento de un contaminante persistente, como el mercurio, a medida que se sube en la cadena trófica', 'La acumulación de un contaminante en un organismo a lo largo de su vida, por el agua que lo rodea', 'El crecimiento acelerado de las algas y los peces por el exceso de nutrientes en el agua', 'La degradación de los contaminantes por microorganismos a medida que pasan por la cadena'], e: 'Por eso los peces piscívoros grandes suelen tener más mercurio que los herbívoros.' },
    { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const C0 = z.paso(0.001, 0.02, 0.001), f = z.elegir([3, 4, 5, 8, 10]), k = z.ent(2, 4), Ck = C0 * f ** k;
      return { t: 'num', q: `El mercurio en el fitoplancton de una ciénaga es ${H.fmt(C0, 3)} mg/kg y se multiplica por ${f} en cada nivel trófico. ¿Qué concentración tendrá un pez ${k} niveles por encima del fitoplancton?`, r: Ck, un: 'mg/kg', e: `C = ${H.fmt(C0, 3)} × ${f}<sup>${k}</sup> = <b>${n(Ck)} mg/kg</b>.` };
    } },
    { u: 6, d: 3, t: 'gen', tipo: 'num', g: (z) => {
      const a = z.elegir([0.008, 0.01, 0.012, 0.015]), b = z.elegir([2.9, 3, 3.1]), L = z.paso(20, 60, 1), W = a * L ** b;
      return { t: 'num', q: `La relación longitud-peso de una especie es W = ${n(a)}·L<sup>${n(b)}</sup> (W en g, L en cm). ¿Cuánto pesa un individuo de ${L} cm?`, r: W, un: 'g', e: `W = ${n(a)} × ${L}<sup>${n(b)}</sup> = <b>${H.fmt(W, 1)} g</b>.` };
    } },
    { u: 6, d: 3, t: 'opc', q: 'En una ciénaga se pescan intensamente los peces piscívoros. ¿Qué efecto en cascada es más probable?', o: ['Aumentan los peces planctívoros, disminuye el zooplancton y crece el fitoplancton', 'Disminuyen los peces planctívoros, aumenta el zooplancton y el agua se vuelve clara', 'Disminuyen por igual todos los niveles tróficos porque se rompe la cadena alimentaria', 'Aumentan los peces planctívoros, aumenta el zooplancton y disminuye el fitoplancton'], e: 'Quitar al depredador tope libera a sus presas y el efecto se transmite hacia abajo en la red (cascada trófica).' },
    { u: 6, d: 3, t: 'texto', lim: 100, q: 'Construya una red trófica de una ciénaga con al menos cinco componentes y explique qué pasaría si se construye un dique que la desconecta del río (máx. 100 palabras).',
      rub: [['Nombra productores (fitoplancton o macrófitas)', ['fitoplancton', 'macrofita', 'algas', 'perifiton']], ['Nombra consumidores de varios niveles', ['zooplancton', 'bocachico', 'peces'], ['piscivoro', 'bagre', 'aves', 'babilla']], ['Incluye detritívoros o descomponedores', ['detrit', 'descompon', 'bacteria']], ['Explica el efecto de la desconexión', ['migracion', 'subienda', 'conectividad', 'reproduccion', 'cria']]],
      m: 'Los productores son el fitoplancton, el perifiton y las macrófitas. El zooplancton come fitoplancton; el bocachico es detritívoro y aprovecha el lodo que dejan los descomponedores, como las bacterias; las sardinas comen zooplancton, y el bagre rayado y las aves piscívoras se alimentan de esos peces. Si un dique desconecta la ciénaga del río, los peces migratorios no podrían entrar a criar ni salir en la subienda: bajaría la reproducción, se reduciría la pesca y el agua estancada perdería oxígeno.' },
  ];

  SIM.registrar({
    id: 'hidrobiologia', nombre: 'Hidrobiología', codigo: '41090212', simulador: 'https://apandrespenaloza.github.io/simulador_hidrobiolog-a_ing_agua/', corto: 'Hidrobiología',
    unidades: [
      { titulo: 'Introducción a la Hidrobiología y el Medio Acuático', desc: 'Propiedades del agua como hábitat; ambientes lóticos, lénticos y marinos.' },
      { titulo: 'Productividad Primaria y Fitoplancton', desc: 'Fotosíntesis acuática, grupos algales y cálculo de biomasa.' },
      { titulo: 'Zooplancton y Consumidores Primarios', desc: 'Morfología, clasificación, migración vertical y cadenas alimenticias.' },
      { titulo: 'Perifiton y Macrófitas Acuáticas', desc: 'Comunidades adheridas y plantas acuáticas; reconocimiento funcional.' },
      { titulo: 'Macroinvertebrados Bentónicos', desc: 'Grupos bentónicos, adaptaciones al flujo, clasificación y conteo; índices.' },
      { titulo: 'Ictiofauna y Redes Tróficas Acuáticas', desc: 'Diversidad de peces, flujo de energía y redes tróficas.' },
    ],
    formulario: {
      1: ['Zona fótica ≈ 2,7 × profundidad Secchi', '% saturación de OD = OD medido / OD de saturación × 100', 'I(z) = I₀·e<sup>−kz</sup>; profundidad del 1 % de luz = ln(100)/k = 4,605/k', 'Botellas: PPB = OD clara − OD oscura; PPN = OD clara − OD inicial; R = OD inicial − OD oscura', 'mg C ≈ mg O₂ × 0,375', 'Células/mL (agua original) = conteo × fracción de cámara ÷ factor de concentración', 'Biovolumen = células × volumen celular; 1 mm³ = 10⁹ µm³'],
      2: ['V filtrado por una red = π·r²·L; densidad = organismos / volumen', 'Eficiencia de transferencia: E<sub>siguiente</sub> = E × eficiencia', 'Submuestra: total = conteo × V muestra / V submuestra', 'Biomasa = peso seco / área del cuadrante', 'Perifiton: células/cm² = (células/mL × V de suspensión) / área raspada', 'Crecimiento: A = A₀·2<sup>t/td</sup>'],
      3: ['BMWP/Col = suma de los puntajes de las familias presentes; ASPT = BMWP / número de familias', 'Clases BMWP/Col: más de 100 buena; 61–100 aceptable; 36–60 dudosa; 16–35 crítica; 15 o menos muy crítica', '%EPT = (E + P + T) / total × 100', 'Shannon: H′ = −Σ pᵢ·ln pᵢ', 'Densidad bentónica = individuos / área (Surber: 0,09 m² por réplica)', 'Fulton: K = 100·W/L³; longitud-peso: W = a·L<sup>b</sup>', 'CPUE = captura / esfuerzo; regla del 10 %: E<sub>n</sub> = E₁·0,1<sup>n−1</sup>', 'Biomagnificación: C = C₀·f<sup>k</sup>'],
    },
    items,
    abp: {
      ctx: '<p><b>Caso.</b> Un río atraviesa un municipio. Aguas arriba, el BMWP/Col es 112, abundan efemerópteros y tricópteros, y el oxígeno disuelto es 7,8 mg/L. Aguas abajo del casco urbano, el BMWP/Col es 21, dominan quironómidos rojos y tubifícidos, el oxígeno es 2,1 mg/L y aparecen manchas verdes de algas en los remansos.</p>',
      q: 'Haga el diagnóstico biológico con los bioindicadores, explique la causa probable y proponga acciones de recuperación ecológica con un plan de seguimiento (máx. 180 palabras).',
      lim: 180,
      rub: [['Compara aguas arriba y aguas abajo', ['aguas arriba'], ['aguas abajo']], ['Usa los bioindicadores (BMWP, EPT, quironómidos)', ['bmwp', 'ept', 'quironomidos', 'efemeropteros', 'tubificidos']], ['Explica la causa (contaminación orgánica, oxígeno, nutrientes)', ['organica', 'oxigeno', 'nutriente', 'vertimiento', 'eutrof']], ['Propone acciones de recuperación', ['ptar', 'tratamiento', 'ribera', 'reforest', 'vegetacion', 'control']], ['Define seguimiento con indicadores', ['monitoreo', 'seguimiento'], ['bmwp', 'indicador', 'oxigeno']]],
      m: 'Aguas arriba, el BMWP/Col de 112 y la abundancia de efemerópteros y tricópteros indican aguas limpias, con buen oxígeno. Aguas abajo del casco urbano, el índice cae a 21, en la clase crítica, y dominan los quironómidos rojos y los tubifícidos, organismos tolerantes a la falta de oxígeno; el oxígeno de 2,1 mg/L y las manchas de algas confirman una contaminación orgánica con exceso de nutrientes, es decir, eutrofización. La causa probable es el vertimiento de aguas residuales sin tratar del municipio. Propongo construir o mejorar la PTAR y conectar los vertimientos dispersos al alcantarillado; restaurar la vegetación de la ribera con especies nativas para filtrar la escorrentía y dar sombra; y controlar el uso de fertilizantes en las fincas cercanas. Para el seguimiento, haría un monitoreo trimestral en los mismos puntos con macroinvertebrados (BMWP/Col y %EPT), oxígeno disuelto y nutrientes, y consideraría recuperado el tramo cuando el índice supere 60.',
    },
  });
})();
