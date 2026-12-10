/* Banco: Expresión Oral y Escrita (41090102). En «opc» la primera opción es la correcta. */
(function () {
  const LECTURA_NIEBLA = `<p><b>Lectura.</b> Cada mañana, la neblina que cubre los bosques altos de la Sierra Nevada de Santa Marta parece un simple paisaje. Sin embargo, esa niebla cumple una función hidrológica: las hojas, los musgos y las epífitas atrapan las gotas suspendidas en el aire y las conducen hasta el suelo. Los investigadores llaman a este proceso «precipitación horizontal», y en algunos bosques nublados añade una parte importante del agua que llega al suelo, además de la lluvia.</p>
    <p>El suelo, cubierto de hojarasca, funciona como una esponja que libera el agua lentamente hacia los arroyos. Por eso, cuando se tala el bosque nublado, los ríos no solo pierden caudal en verano: también crecen con más violencia en los aguaceros, porque el agua escurre sin freno por las laderas desnudas. Proteger estos bosques, concluyen los expertos, es una forma de proteger el acueducto de las ciudades que dependen de ellos.</p>`;
  const LECTURA_ACUIFERO = `<p><b>Lectura.</b> En muchas ciudades costeras, el agua dulce que se extrae de los pozos flota sobre agua salada, más densa, que penetra desde el mar. Mientras el acuífero recibe suficiente recarga, la frontera entre ambas aguas se mantiene lejos de los pozos. El problema aparece cuando se bombea más de lo que se recarga: el nivel del agua dulce baja y el agua de mar avanza tierra adentro. A este fenómeno se le conoce como intrusión salina, y sus efectos suelen ser lentos y difíciles de revertir.</p>
    <p>Un pozo salinizado puede tardar décadas en recuperarse, aun si se suspende el bombeo. Algunos especialistas proponen recargar artificialmente los acuíferos con agua lluvia o con aguas residuales tratadas; otros advierten que, sin un control estricto de la calidad, esa recarga podría contaminar la reserva que se pretende salvar.</p>`;
  const LECTURA_CULTURA = `<p><b>Lectura.</b> «El agua no se acaba», repite don Álvaro mientras lava la acera con la manguera abierta. Su vecina, en cambio, guarda en baldes el agua de la lavadora para el sanitario. Las dos conductas muestran que la relación con el agua no depende solo de la cantidad disponible, sino de creencias aprendidas.</p>
    <p>Las campañas que se limitan a dar cifras de consumo suelen tener poco efecto; las que funcionan combinan información con normas sociales visibles, como mostrar a cada hogar cuánto consume en comparación con sus vecinos. En una ciudad donde el servicio es intermitente, sin embargo, el ahorro enfrenta un obstáculo práctico: quien no sabe si mañana tendrá agua tiende a almacenarla en exceso, y parte de ella termina desperdiciada.</p>`;
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  SIM.registrar({
    id: 'expresion', nombre: 'Expresión Oral y Escrita', codigo: '41090102', corto: 'Expresión',
    unidades: [
      { titulo: 'Comprensión Lectora y Niveles de Lectura', desc: 'Lectura literal, inferencial y crítica de textos sobre el ciclo y la cultura del agua.' },
      { titulo: 'Tipologías Textuales y Estructura del Párrafo', desc: 'Cohesión, coherencia y conectores; párrafos expositivos y argumentativos.' },
      { titulo: 'Redacción de Textos Académicos y Técnicos', desc: 'Resúmenes, ensayos e informes; síntesis de datos sobre consumo y calidad del agua.' },
      { titulo: 'Normas de Citación y Referenciación', desc: 'APA e IEEE, prevención del plagio y búsqueda de literatura científica.' },
      { titulo: 'Técnicas de Expresión Oral', desc: 'Lenguaje verbal, paraverbal y no verbal; exposiciones breves.' },
      { titulo: 'Argumentación y Debate Académico', desc: 'Tesis, argumentos, contraargumentos, falacias y formatos de discusión.' },
    ],
    items: [
      // ---------------- Unidad 1 ----------------
      { u: 1, d: 1, t: 'grupo', ctx: LECTURA_NIEBLA, items: [
        { t: 'opc', q: '<b>Nivel literal.</b> Según el texto, ¿qué elementos del bosque atrapan las gotas de niebla?', o: ['Las hojas, los musgos y las epífitas', 'Los arroyos y las laderas', 'La hojarasca y las raíces', 'Las nubes y la lluvia'], e: 'El texto lo dice de forma explícita en la segunda oración.' },
        { t: 'opc', q: '<b>Nivel inferencial.</b> Si una ciudad se abastece de un río que nace en un bosque nublado talado, ¿qué problema es más probable en verano?', o: ['Desabastecimiento, porque el río llevará menos agua', 'Inundaciones constantes por exceso de caudal', 'Aumento de la niebla en la ciudad', 'Ninguno, porque la niebla seguirá aportando agua'], e: 'El texto afirma que sin bosque los ríos pierden caudal en verano; de ahí se infiere el riesgo de desabastecimiento.' },
        { t: 'opc', q: '<b>Nivel crítico.</b> ¿Qué dato haría más sólido el argumento del texto?', o: ['Una medición del porcentaje de agua que aporta la niebla en ese bosque', 'La opinión de un turista que visitó la Sierra y vio la neblina de cerca', 'Una lista completa de las especies de aves y plantas del bosque', 'La fecha exacta y el nombre del medio en que se publicó el texto'], e: 'El texto afirma que la niebla aporta «una parte importante» del agua, pero no la cuantifica; una medición respaldaría la conclusión.' },
      ] },
      { u: 1, d: 2, t: 'grupo', ctx: LECTURA_ACUIFERO, items: [
        { t: 'opc', q: '<b>Nivel literal.</b> Según el texto, ¿cuándo aparece la intrusión salina?', o: ['Cuando se bombea más agua de la que se recarga', 'Cuando llueve más de lo normal', 'Cuando se construyen pozos lejos del mar', 'Cuando se recarga el acuífero con agua lluvia'], e: 'Está dicho de forma explícita: el problema aparece cuando se bombea más de lo que se recarga.' },
        { t: 'opc', q: '<b>Nivel inferencial.</b> ¿Por qué el agua dulce «flota» sobre el agua salada?', o: ['Porque el agua dulce es menos densa que la salada', 'Porque el agua dulce está más caliente', 'Porque el agua salada es más liviana', 'Porque los pozos empujan el agua dulce hacia arriba'], e: 'El texto dice que el agua salada es «más densa»; se infiere que la dulce, menos densa, queda encima.' },
        { t: 'opc', q: '<b>Nivel crítico.</b> ¿Cómo presenta el autor la recarga artificial de acuíferos?', o: ['Como una propuesta con ventajas y riesgos, mostrando dos posturas', 'Como la única solución posible, respaldada por todos los especialistas', 'Como una idea peligrosa que debería prohibirse de inmediato por ley', 'Como una práctica ya probada que garantiza la recuperación del pozo'], e: 'El último párrafo contrapone a quienes la proponen y a quienes advierten riesgos de contaminación.' },
      ] },
      { u: 1, d: 3, t: 'grupo', ctx: LECTURA_CULTURA, items: [
        { t: 'opc', q: '<b>Nivel literal.</b> Según el texto, ¿qué campañas de ahorro suelen funcionar mejor?', o: ['Las que combinan información con normas sociales visibles', 'Las que se limitan a dar cifras detalladas de consumo', 'Las que imponen multas a los hogares que más consumen', 'Las que difunden mensajes por radio a toda la ciudad'], e: 'El texto opone las campañas que solo dan cifras a las que combinan información con normas sociales.' },
        { t: 'opc', q: '<b>Nivel inferencial.</b> ¿Qué revela la frase de don Álvaro, «El agua no se acaba»?', o: ['Una creencia equivocada que favorece el derroche', 'Un dato científico sobre el ciclo del agua', 'Una recomendación de la empresa de acueducto', 'Una opinión compartida por su vecina'], e: 'El texto la relaciona con «creencias aprendidas» y la contrasta con la conducta ahorradora de la vecina.' },
        { t: 'opc', q: '<b>Nivel crítico.</b> ¿Permite el texto afirmar que el servicio intermitente causa desperdicio en todas las ciudades?', o: ['No: ofrece una explicación razonable, pero no presenta datos que la generalicen', 'Sí: lo demuestra con estadísticas de consumo de varias ciudades del país', 'Sí: el caso de don Álvaro prueba que el desperdicio ocurre en todas partes', 'No: el texto afirma que el servicio continuo es el que causa el desperdicio'], e: 'Una lectura crítica distingue entre una explicación plausible y una generalización demostrada.' },
      ] },
      { u: 1, d: 1, t: 'clas', q: 'Clasifique cada pregunta según el nivel de lectura que exige.', col: 'Nivel', cats: ['Literal', 'Inferencial', 'Crítico'],
        p: [['¿En qué año se construyó el acueducto, según el texto?', 0], ['¿Qué quiso decir el autor con «el río es la memoria del pueblo»?', 1], ['¿Son confiables las fuentes que usa el autor?', 2], ['¿Cuántos barrios menciona el texto?', 0], ['¿Está de acuerdo con la solución que propone el autor? ¿Por qué?', 2]],
        e: 'Literal: lo que el texto dice explícitamente. Inferencial: lo que se deduce. Crítico: evaluar, valorar y tomar posición.' },
      { u: 1, d: 1, t: 'multi', q: '¿Cuáles de estas afirmaciones son opiniones y no hechos? Marque todas las que apliquen.',
        o: ['La tarifa del agua en la ciudad es demasiado alta', 'Las campañas de ahorro son una pérdida de tiempo', 'Es vergonzoso que la gente desperdicie agua', 'El agua hierve a 100 °C a nivel del mar', 'La Resolución 2115 de 2007 fija los valores máximos de calidad del agua potable en Colombia'], c: [0, 1, 2],
        e: 'Los hechos se pueden verificar; las opiniones expresan valoraciones («demasiado», «pérdida de tiempo», «vergonzoso»).' },
      { u: 1, d: 1, t: 'opc', q: 'En la oración «El caudal del río mermó durante el estiaje», ¿qué significa «mermó»?',
        o: ['Disminuyó', 'Aumentó', 'Se desbordó', 'Cambió de color'], e: 'Por el contexto (estiaje, época seca) se deduce que el caudal disminuyó.' },
      { u: 1, d: 1, t: 'opc', q: 'Un afiche dice: «¡Cierra la llave mientras te cepillas! Cada minuto ahorras hasta 10 litros». ¿Cuál es su intención comunicativa principal?',
        o: ['Persuadir para que el lector cambie un hábito', 'Informar con un dato científico sobre el consumo', 'Narrar una experiencia personal sobre el ahorro', 'Describir cómo funciona una llave de agua'], e: 'Usa el imperativo y un dato para convencer al lector de actuar: es un texto persuasivo (apelativo).' },
      { u: 1, d: 2, t: 'opc', q: '¿Cuál es la idea principal de este párrafo? «Los manglares protegen la costa del oleaje, sirven de criadero a peces y crustáceos y almacenan carbono en su suelo. Además, filtran sedimentos que de otro modo llegarían a los arrecifes. Por todo ello, su pérdida afecta tanto a la pesca como a la seguridad de las comunidades costeras.»',
        o: ['Los manglares cumplen funciones ecológicas y sociales, y perderlos afecta a la pesca y a la costa.', 'Los manglares almacenan carbono en su suelo y por eso ayudan a frenar el calentamiento global.', 'Los manglares filtran sedimentos que, de otro modo, llegarían a dañar los arrecifes de coral.', 'La pesca es la principal actividad económica de las comunidades que habitan la costa del Caribe.'],
        e: 'Las demás opciones son detalles del texto o afirmaciones que el texto no hace; la idea principal integra las funciones y su consecuencia.' },
      { u: 1, d: 2, t: 'opc', q: 'Para un trabajo sobre la calidad del agua de un río colombiano, ¿cuál fuente es más confiable?',
        o: ['Un informe de monitoreo de la autoridad ambiental o un artículo científico arbitrado', 'Un video de un canal de divulgación popular que no cita sus fuentes de datos', 'Una nota de prensa local que entrevista a vecinos sobre el olor y el color del agua', 'Una publicación en redes de una fundación ambiental, con fotos del río contaminado'], e: 'La confiabilidad depende de la autoría identificable, la metodología y la revisión por pares o institucional.' },
      { u: 1, d: 3, t: 'opc', q: '«Los páramos son fábricas de agua», dice un texto de divulgación. ¿Qué tipo de lenguaje usa el autor y con qué fin?',
        o: ['Una metáfora, para explicar de forma sencilla que los páramos regulan y aportan agua', 'Un dato técnico, para demostrar con precisión cuánta agua producen los páramos', 'Una ironía, para criticar a quienes explotan los páramos como si fueran industrias', 'Un símil, para comparar los páramos con las fábricas usando la palabra «como»'], e: 'Los páramos no «fabrican» agua: la captan, la retienen y la liberan. La metáfora acerca el concepto al lector.' },
      { u: 1, d: 3, t: 'texto', lim: 100,
        q: 'Lea: «Construir más embalses es la única manera de asegurar el agua de la ciudad; quien diga lo contrario no entiende de ingeniería». Haga una lectura crítica: identifique la tesis, señale una debilidad del argumento y proponga una alternativa (máx. 100 palabras).',
        rub: [['Identifica la tesis', ['tesis', 'afirma', 'sostiene', 'plantea']], ['Señala una debilidad (falso dilema, ataque o falta de datos)', ['unica', 'dilema', 'ataque', 'no presenta', 'sin datos', 'descalifica']], ['Propone una alternativa', ['alternativa', 'tambien', 'otras opciones', 'fugas', 'reducir', 'cuencas']]],
        m: 'La tesis afirma que los embalses son la única manera de asegurar el agua de la ciudad. Su debilidad es que plantea un falso dilema, pues ignora otras opciones, y además descalifica a quien opina distinto en lugar de presentar datos. Una alternativa sería combinar varias medidas: reducir las fugas de la red, proteger las cuencas abastecedoras y promover el ahorro, que también aumentan el agua disponible.' },

      // ---------------- Unidad 2 ----------------
      { u: 2, d: 1, t: 'emp', q: 'Relacione cada conector con su función.', col: 'Función',
        p: [['Sin embargo', 'Contraste u oposición'], ['Por lo tanto', 'Consecuencia'], ['Además', 'Adición'], ['Ya que', 'Causa'], ['Por ejemplo', 'Ejemplificación'], ['En conclusión', 'Cierre o síntesis']],
        x: ['Comparación'], e: 'Reconocer la función de los conectores es clave para la cohesión del texto.' },
      { u: 2, d: 1, t: 'opc', q: 'Complete: «El acuífero se recarga en la temporada de lluvias; ______, en la época seca su nivel desciende por el bombeo».',
        o: ['sin embargo', 'por lo tanto', 'además', 'por ejemplo'], e: 'Las dos ideas se oponen (recarga frente a descenso): se requiere un conector de contraste.' },
      { u: 2, d: 1, t: 'opc', q: 'Complete: «La quebrada recibe vertimientos sin tratar; ______, sus aguas no son aptas para el baño».',
        o: ['por consiguiente', 'no obstante', 'en cambio', 'aunque'], e: 'La segunda idea es consecuencia de la primera.' },
      { u: 2, d: 1, t: 'opc', q: '¿Qué tipología textual tiene este fragmento? «Llene el recipiente hasta la marca, agregue la dosis indicada de cloro, tápelo y espere treinta minutos antes de consumir el agua».',
        o: ['Instructiva', 'Narrativa', 'Argumentativa', 'Descriptiva'], e: 'Da pasos ordenados en imperativo para realizar una tarea.' },
      { u: 2, d: 1, t: 'opc', q: '¿Qué tipología textual tiene este fragmento? «Los páramos son ecosistemas de alta montaña que regulan el agua de muchas ciudades andinas; su suelo retiene la humedad y la libera lentamente».',
        o: ['Expositiva', 'Narrativa', 'Instructiva', 'Dialogada'], e: 'Explica un fenómeno de forma objetiva.' },
      { u: 2, d: 2, t: 'orden', q: 'Ordene las oraciones para formar un párrafo coherente.',
        p: ['El agua cruda llega a la planta desde la bocatoma.', 'En primer lugar, se le agrega un coagulante que agrupa las partículas finas.', 'Luego, los flóculos formados se depositan en los sedimentadores.', 'Después, el agua pasa por filtros de arena que retienen lo que queda en suspensión.', 'Finalmente, se desinfecta con cloro antes de enviarla al tanque.'],
        e: 'Los conectores de orden (en primer lugar, luego, después, finalmente) indican la secuencia.' },
      { u: 2, d: 2, t: 'opc', q: 'En «El río Gaira nace en la Sierra Nevada. Este cauce abastece a la planta El Roble», la expresión «Este cauce» es un mecanismo de cohesión llamado:',
        o: ['Sustitución o referencia anafórica (remite al río Gaira)', 'Elipsis (se omite el sujeto para no repetirlo)', 'Conector de adición (suma una idea nueva al texto)', 'Referencia catafórica (anticipa algo que viene después)'], e: 'Se reemplaza «el río Gaira» por una expresión equivalente que remite a algo dicho antes.' },
      { u: 2, d: 2, t: 'opc', q: '¿Qué oración rompe la coherencia (unidad temática) de este párrafo? (1) Las fugas en las redes desperdician gran parte del agua tratada. (2) Muchas tuberías superan su vida útil. (3) El café colombiano es reconocido en el mundo. (4) Por eso, renovar las redes reduce las pérdidas.',
        o: ['La oración 3', 'La oración 1', 'La oración 2', 'La oración 4'], e: 'La oración 3 trata otro tema; las demás desarrollan la idea de las pérdidas en las redes.' },
      { u: 2, d: 2, t: 'multi', q: '¿Cuáles de estos conectores expresan consecuencia? Marque todos los que apliquen.',
        o: ['Por lo tanto', 'Por consiguiente', 'Así que', 'De modo que', 'No obstante', 'Además', 'En cambio'], c: [0, 1, 2, 3],
        e: '«No obstante» y «en cambio» son de contraste; «además», de adición.' },
      { u: 2, d: 2, t: 'opc', q: 'Un párrafo presenta varios datos sobre fugas y al final concluye: «Por todo esto, reducir las pérdidas debe ser la prioridad». ¿Qué tipo de párrafo es, según la ubicación de la idea principal?',
        o: ['Inductivo (sintetizante): la idea principal está al final', 'Deductivo (analizante): la idea principal está al inicio', 'Encuadrado: la idea principal está al inicio y al final', 'Paralelo: no tiene idea principal'], e: 'Va de los datos particulares a la conclusión general.' },
      { u: 2, d: 3, t: 'opc', q: 'Corrija el conector: «El agua del pozo tiene una conductividad muy alta; además, no es apta para beber sin tratamiento».',
        o: ['Por lo tanto', 'Sin embargo', 'Por ejemplo', 'En cambio'], e: 'La segunda idea es consecuencia de la primera, no una simple adición.' },
      { u: 2, d: 3, t: 'opc', q: '¿Cuál es la oración temática de este párrafo? «En la planta, cada litro de agua pasa por varias etapas antes de llegar a los hogares. Primero se coagula para agrupar las partículas, luego se sedimenta y se filtra. Al final se desinfecta con cloro para eliminar los microorganismos. Así, la potabilización es un proceso de barreras sucesivas que reducen los riesgos para la salud».',
        o: ['La potabilización es un proceso de barreras sucesivas que reducen los riesgos para la salud.', 'En la planta, cada litro de agua pasa por varias etapas antes de llegar a los hogares.', 'Primero se coagula para agrupar las partículas, luego se sedimenta y se filtra.', 'Al final se desinfecta con cloro para eliminar los microorganismos.'], e: 'Es la idea que resume y da sentido a las demás oraciones (párrafo inductivo).' },
      { u: 2, d: 3, t: 'texto', lim: 100,
        q: 'Escriba un párrafo argumentativo (60 a 100 palabras) sobre si la universidad debe instalar dispensadores de agua para reducir las botellas plásticas. Use una idea principal clara y al menos un conector de adición, uno de contraste y uno de consecuencia.',
        rub: [['Presenta una idea principal o tesis', ['considero', 'la universidad debe', 'es necesario', 'propongo', 'defiendo']], ['Usa un conector de adición', ['ademas', 'asimismo', 'tambien', 'igualmente']], ['Usa un conector de contraste', ['sin embargo', 'no obstante', 'aunque', 'en cambio']], ['Usa un conector de consecuencia', ['por lo tanto', 'por consiguiente', 'asi que', 'en consecuencia', 'de modo que']]],
        m: 'Considero que la universidad debe instalar dispensadores de agua potable en sus edificios. Cada estudiante compra en promedio varias botellas por semana, que terminan en la basura o en el mar. Además, los dispensadores ahorran dinero a quienes los usan. Sin embargo, hay que garantizar su mantenimiento y la calidad del agua. Por lo tanto, la instalación debe acompañarse de un plan de limpieza y de análisis periódicos.' },

      // ---------------- Unidad 3 ----------------
      { u: 3, d: 1, t: 'opc', q: '¿Qué caracteriza a un buen resumen?',
        o: ['Recoge las ideas principales del original, de forma breve y objetiva, sin opiniones de quien resume.', 'Copia las oraciones más importantes del original tal como están, para no alterar el sentido.', 'Explica el tema con ejemplos y opiniones propias para que el lector lo entienda mejor.', 'Conserva todos los detalles y datos del original, pero con un vocabulario más sencillo.'], e: 'El resumen es fiel al original, breve y objetivo.' },
      { u: 3, d: 1, t: 'orden', q: 'Ordene las partes de un informe técnico.',
        p: ['Introducción', 'Metodología', 'Resultados', 'Conclusiones', 'Referencias'],
        e: 'Un informe técnico va de lo que se buscó y cómo se hizo, a lo que se encontró y lo que se concluye, con las fuentes al final.' },
      { u: 3, d: 1, t: 'opc', q: '¿Qué oración es adecuada para un informe técnico?',
        o: ['La turbiedad promedio fue de 35 UNT, superior al máximo de 2 UNT de la Resolución 2115 de 2007.', 'La turbiedad fue bastante alta, lo que demuestra que el agua del barrio es de muy mala calidad.', 'Creemos que la turbiedad tal vez estaba algo elevada, aunque no la medimos con precisión.', 'El agua estaba súper turbia, casi como café con leche, y obviamente no cumplía ninguna norma.'],
        e: 'El lenguaje técnico es preciso, objetivo, cuantificado y cita la norma de referencia.' },
      { u: 3, d: 1, t: 'opc', q: '¿En qué parte de un ensayo se presenta normalmente la tesis?',
        o: ['En la introducción', 'En la bibliografía', 'Solo en el título', 'En los anexos'], e: 'La introducción contextualiza el tema y plantea la tesis; el desarrollo la sustenta y la conclusión la retoma.' },
      { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z, n, H) => {
        const A = z.paso(1200, 4000, 50), sube = z.r() < 0.5, p = z.paso(8, 35, 0.5), B = Math.round(A * (1 + (sube ? 1 : -1) * p / 100));
        const r = Math.abs(B - A) / A * 100;
        return { t: 'num', q: `Para un informe, debe redactar: «El consumo del barrio pasó de ${H.fmt(A, 0)} m³/mes a ${H.fmt(B, 0)} m³/mes, lo que representa ${sube ? 'un aumento' : 'una disminución'} del ___ %». ¿Qué porcentaje escribe?`, r, un: '%', tol: 0, abs: 0.2,
          e: `Variación = |${H.fmt(B, 0)} − ${H.fmt(A, 0)}| ÷ ${H.fmt(A, 0)} × 100 = <b>${H.fmt(r, 1)} %</b>.` };
      } },
      { u: 3, d: 2, t: 'gen', tipo: 'num', g: (z, n, H) => {
        const k = z.ent(5, 7), vals = Array.from({ length: k }, () => z.paso(6.4, 8.6, 0.1));
        const r = vals.reduce((a, b) => a + b, 0) / k;
        return { t: 'num', q: `Se midió el pH del agua de una quebrada en ${k} jornadas: ${vals.map((v) => H.fmt(v, 1)).join('; ')}. ¿Qué valor promedio reportaría en el informe?`, r, un: '', tol: 0, abs: 0.02,
          e: `Promedio = suma ÷ ${k} = ${H.fmt(vals.reduce((a, b) => a + b, 0), 1)} ÷ ${k} = <b>${H.fmt(r, 2)}</b>.` };
      } },
      { u: 3, d: 2, t: 'opc', q: '¿Cuál expresión está escrita correctamente según el Sistema Internacional de Unidades?',
        o: ['El caudal medido fue 2,5 m³/s y la concentración, 15 mg/L.', 'El caudal medido fue 2,5 mts³/seg y la concentración, 15 mgs/lt.', 'El caudal medido fue 2,5m3/s. y la concentración, 15MG/L.', 'El caudal medido fue 2,5 M³/S y la concentración, 15 mg/ltrs.'],
        e: 'Los símbolos no llevan punto ni plural, se separan del número con un espacio y se escriben con su forma oficial (m³/s, mg/L).' },
      { u: 3, d: 2, t: 'opc', q: 'La estructura IMRyD de los artículos científicos corresponde a:',
        o: ['Introducción, Métodos, Resultados y Discusión', 'Índice, Marco teórico, Recomendaciones y Datos', 'Introducción, Motivación, Reflexión y Despedida', 'Inicio, Medio, Resumen y Desenlace'], e: 'Es el formato estándar de los artículos de investigación.' },
      { u: 3, d: 2, t: 'opc', q: '¿Cuál es el mejor resumen de este párrafo? «El agua lluvia captada en techos puede usarse para lavar y para el sanitario, lo que reduce la demanda de agua potable. Sin embargo, para beberla requiere filtración y desinfección, porque arrastra polvo, hojas y excrementos de aves. En barrios con servicio intermitente, los tanques de agua lluvia ayudan a cubrir los días sin suministro.»',
        o: ['El agua lluvia sirve para usos que no exigen agua potable y ayuda cuando falla el servicio; para beberla hay que tratarla.', 'El agua lluvia arrastra polvo, hojas y excrementos de aves, por lo que nunca debe usarse en las viviendas.', 'Los barrios con servicio intermitente deberían captar agua lluvia, porque en mi opinión es la mejor solución.', 'El agua lluvia captada en techos puede beberse directamente, y así se reduce la demanda de agua potable.'],
        e: 'Integra las tres ideas sin detalles innecesarios ni opiniones.' },
      { u: 3, d: 2, t: 'multi', q: '¿Cuáles son rasgos de la escritura académica? Marque todos los que apliquen.',
        o: ['Objetividad', 'Precisión en los datos y términos', 'Uso de fuentes citadas', 'Redacción impersonal o en tercera persona', 'Jerga coloquial y expresiones de la calle', 'Opiniones personales sin datos que las respalden', 'Abreviaturas y emoticones propios del chat'], c: [0, 1, 2, 3],
        e: 'La escritura académica es objetiva, precisa y sustentada en fuentes.' },
      { u: 3, d: 3, t: 'opc', q: '¿Cuál oración no tiene redundancias?',
        o: ['Repetimos la medición del caudal en la estación aguas abajo.', 'Volvimos a repetir la medición del caudal.', 'Subimos arriba al tanque elevado para tomar la muestra.', 'Lo vimos con nuestros propios ojos en el lugar.'], e: '«Volver a repetir», «subir arriba» y «ver con los propios ojos» son pleonasmos.' },
      { u: 3, d: 3, t: 'gen', g: (z, n, H) => {
        const meses = z.muestra([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 5).sort((a, b) => a - b);
        const vals = meses.map(() => z.paso(8, 140, 1));
        let imax = vals.indexOf(Math.max(...vals)); if (vals.filter((v) => v === vals[imax]).length > 1) { vals[imax] += 7; }
        imax = vals.indexOf(Math.max(...vals));
        const imin = vals.indexOf(Math.min(...vals));
        const tabla = H.tabla(['Mes'].concat(meses.map((m) => MESES[m])), [['Turbiedad (UNT)'].concat(vals.map((v) => H.fmt(v, 0)))]);
        const ok = `La turbiedad alcanzó su valor máximo en ${MESES[meses[imax]]} (${H.fmt(vals[imax], 0)} UNT).`;
        const otros = [`La turbiedad alcanzó su valor máximo en ${MESES[meses[imin]]} (${H.fmt(vals[imin], 0)} UNT).`, `La turbiedad se mantuvo constante durante todo el periodo.`, `La turbiedad alcanzó su valor máximo en ${MESES[meses[(imax + 1) % 5]]} (${H.fmt(vals[imax], 0)} UNT).`];
        return { t: 'opc', q: `Observe los datos de turbiedad del agua cruda de una planta y elija la oración que los sintetiza correctamente para un informe.${tabla}`, o: H.opciones(ok, otros), e: `El máximo está en ${MESES[meses[imax]]}, con ${H.fmt(vals[imax], 0)} UNT. Una síntesis de datos debe ser exacta y verificable en la tabla.` };
      } },
      { u: 3, d: 3, t: 'texto', lim: 60,
        q: 'Resuma en máximo 60 palabras: «En la última década, la ciudad perdió cerca de la mitad del agua que trata por fugas y conexiones ilegales. Mientras tanto, la demanda creció por el turismo y la llegada de nuevos habitantes. Los expertos coinciden en que, antes de buscar fuentes nuevas y costosas, conviene renovar las redes, sectorizar el sistema para detectar pérdidas y legalizar las conexiones».',
        rub: [['Menciona las pérdidas por fugas o conexiones ilegales', ['fuga', 'perdida', 'ilegal']], ['Menciona el aumento de la demanda', ['demanda', 'turismo', 'poblacion', 'habitantes']], ['Menciona la recomendación de reducir pérdidas antes de nuevas fuentes', ['renovar', 'sectoriz', 'legaliz', 'antes de']]],
        m: 'La ciudad pierde cerca de la mitad del agua tratada por fugas y conexiones ilegales, mientras la demanda aumenta por el turismo y el crecimiento de la población. Según los expertos, antes de buscar fuentes nuevas conviene renovar las redes, sectorizar el sistema y legalizar las conexiones.' },

      // ---------------- Unidad 4 ----------------
      { u: 4, d: 1, t: 'opc', q: 'Según APA 7, ¿cómo se cita entre paréntesis una obra de un solo autor (Martínez) publicada en 2021?',
        o: ['(Martínez, 2021)', '(2021, Martínez)', '[Martínez 2021]', '(Martínez: 2021, p.)'], e: 'Formato autor-fecha: apellido, coma y año.' },
      { u: 4, d: 1, t: 'opc', q: 'Según APA 7, ¿cómo se cita una obra de tres o más autores (Ríos, Pardo y Gil, 2019)?',
        o: ['(Ríos et al., 2019), desde la primera cita', '(Ríos, Pardo y Gil, 2019) siempre', '(Ríos y otros autores, 2019)', '(Ríos, 2019) sin indicar que hay más autores'], e: 'En APA 7 se usa «et al.» desde la primera cita cuando hay tres o más autores.' },
      { u: 4, d: 1, t: 'opc', q: '¿Cómo se citan las fuentes dentro del texto en el estilo IEEE?',
        o: ['Con un número entre corchetes, por ejemplo [3], según el orden de aparición', 'Con el apellido del autor y el año entre paréntesis, por ejemplo (Gómez, 2020)', 'Con un número en superíndice que remite a una nota al pie de la página', 'Con el apellido del autor y la página entre paréntesis, por ejemplo (Gómez 45)'], e: 'IEEE numera las fuentes en el orden en que se citan por primera vez.' },
      { u: 4, d: 1, t: 'vf', q: 'Parafrasear una idea ajena sin citar la fuente también es plagio.', v: true, e: 'Verdadero: la idea sigue siendo de otra persona aunque se cambien las palabras.' },
      { u: 4, d: 1, t: 'opc', q: '¿Qué base de datos reúne revistas científicas de acceso abierto de Iberoamérica?',
        o: ['SciELO', 'Wikipedia', 'Pinterest', 'YouTube'], e: 'SciELO (y también Redalyc) indexan revistas académicas de acceso abierto de la región.' },
      { u: 4, d: 2, t: 'opc', q: 'Datos: Laura Pérez Gómez y Andrés Ruiz (2022), «Calidad del agua en acueductos rurales del Magdalena», revista <i>Ingeniería y Agua</i>, volumen 14, número 2, páginas 45 a 60, DOI 10.1234/ria.2022.045. ¿Qué referencia sigue APA 7?',
        o: ['Pérez Gómez, L. y Ruiz, A. (2022). Calidad del agua en acueductos rurales del Magdalena. <i>Ingeniería y Agua, 14</i>(2), 45–60. https://doi.org/10.1234/ria.2022.045', 'Pérez Gómez, L. y Ruiz, A. (2022). <i>Calidad del agua en acueductos rurales del Magdalena</i>. Ingeniería y Agua, 14(2), 45–60. https://doi.org/10.1234/ria.2022.045', 'Pérez Gómez, Laura y Ruiz, Andrés. (2022). Calidad del agua en acueductos rurales del Magdalena. <i>Ingeniería y Agua, 14</i>(2), pp. 45–60. DOI: 10.1234/ria.2022.045', 'Pérez Gómez, L. y Ruiz, A. «Calidad del agua en acueductos rurales del Magdalena», <i>Ingeniería y Agua</i>, 2022, vol. 14, p. 45.'],
        e: 'APA 7: Apellido, inicial. (año). Título del artículo. <i>Revista, volumen</i>(número), páginas. DOI como enlace https://doi.org/…' },
      { u: 4, d: 2, t: 'opc', q: 'En APA 7, una cita textual de menos de 40 palabras se escribe…',
        o: ['entre comillas dentro del párrafo, con autor, año y número de página', 'en un bloque aparte con sangría, sin comillas, con autor, año y página', 'entre comillas dentro del párrafo, con autor y año, pero sin número de página', 'en cursiva dentro del párrafo, sin comillas, con autor y año al final'], e: 'Las citas de 40 palabras o más van en bloque; las cortas, entre comillas con la página.' },
      { u: 4, d: 2, t: 'opc', q: 'Necesita artículos sobre la huella hídrica del café, pero no del té. ¿Qué búsqueda es la más adecuada?',
        o: ['"huella hídrica" AND café NOT té', 'huella OR hídrica OR café OR té', '"huella hídrica café té"', 'huella hídrica AND té'], e: 'Las comillas buscan la frase exacta, AND exige ambos términos y NOT excluye el tercero.' },
      { u: 4, d: 2, t: 'orden', q: 'Ordene los elementos de una referencia de libro en APA 7.',
        p: ['Autor (Apellido, inicial.)', '(Año de publicación).', 'Título del libro en cursiva.', 'Editorial.'], e: 'Autor, año, título en cursiva y editorial.' },
      { u: 4, d: 2, t: 'multi', q: '¿Cuáles de estas prácticas son plagio? Marque todas las que apliquen.',
        o: ['Copiar un párrafo sin comillas, aunque se cite al autor', 'Parafrasear una idea sin citar la fuente', 'Entregar como nuevo un trabajo propio ya presentado en otra asignatura, sin autorización', 'Comprar un trabajo hecho por otra persona', 'Citar textualmente con comillas, autor, año y página', 'Resumir un artículo indicando su fuente'], c: [0, 1, 2, 3],
        e: 'Las dos últimas son usos correctos de las fuentes. Copiar sin comillas, aun citando, presenta palabras ajenas como propias.' },
      { u: 4, d: 2, t: 'opc', q: '¿Qué es el DOI de un artículo?',
        o: ['Un identificador digital permanente que permite localizar el documento en línea', 'El número internacional que identifica a la revista impresa en que se publicó', 'El código que asigna la biblioteca para ubicar el artículo en sus estanterías', 'La dirección web temporal de la página donde se consultó el documento'], e: 'DOI significa Digital Object Identifier.' },
      { u: 4, d: 3, t: 'opc', q: '¿Cuál referencia sigue el formato IEEE para un artículo de revista?',
        o: ['[1] L. Pérez y A. Ruiz, "Calidad del agua en acueductos rurales," <i>Ing. Agua</i>, vol. 14, no. 2, pp. 45–60, 2022.', 'Pérez, L. y Ruiz, A. (2022). Calidad del agua en acueductos rurales. Ingeniería y Agua, 14(2), 45–60.', '[Pérez 2022] Calidad del agua en acueductos rurales, Ingeniería y Agua.', '1. PÉREZ, Laura. Calidad del agua. Bogotá: Editorial, 2022.'],
        e: 'IEEE: número entre corchetes, iniciales antes del apellido, título entre comillas, revista abreviada en cursiva, vol., no., pp. y año al final.' },
      { u: 4, d: 3, t: 'opc', q: '¿Cómo se ordena la lista de referencias en APA y en IEEE?',
        o: ['APA: alfabético por el apellido del primer autor; IEEE: numérico, según el orden de aparición en el texto.', 'APA: numérico, según el orden de aparición en el texto; IEEE: alfabético por el apellido del primer autor.', 'Ambas en orden alfabético por el apellido del primer autor y, si coincide, por el año.', 'Ambas en orden cronológico, desde la publicación más antigua hasta la más reciente.'], e: 'Es una diferencia clave entre un sistema autor-fecha y uno numérico.' },
      { u: 4, d: 3, t: 'texto', lim: 60,
        q: 'Parafrasee esta cita y escríbala con cita APA (máx. 60 palabras): Gómez (2020, p. 15): «La disponibilidad hídrica de la región Caribe depende críticamente de la conservación de las cuencas altas de la Sierra Nevada».',
        rub: [['Incluye autor y año', ['gomez'], ['2020']], ['Mantiene la idea de las cuencas o la Sierra Nevada', ['cuenca', 'sierra']], ['Mantiene la idea de la disponibilidad de agua de la región', ['agua', 'hidric']]],
        m: 'Según Gómez (2020), el agua con la que cuenta la región Caribe está ligada, sobre todo, a que se protejan las partes altas de las cuencas que nacen en la Sierra Nevada.' },

      // ---------------- Unidad 5 ----------------
      { u: 5, d: 1, t: 'clas', q: 'Clasifique cada elemento según el tipo de lenguaje.', col: 'Tipo', cats: ['Verbal', 'Paraverbal', 'No verbal'],
        p: [['Elección de palabras y vocabulario técnico', 0], ['Volumen y entonación de la voz', 1], ['Pausas y ritmo al hablar', 1], ['Contacto visual con el público', 2], ['Postura y gestos de las manos', 2], ['Claridad y orden de las ideas expresadas', 0]],
        e: 'Verbal: las palabras; paraverbal: cómo suena la voz; no verbal: el cuerpo y el espacio.' },
      { u: 5, d: 1, t: 'opc', q: '¿Qué práctica es recomendable al diseñar diapositivas para una exposición?',
        o: ['Usar poco texto, ideas clave e imágenes o gráficos legibles', 'Escribir el texto completo de la exposición para poder leerlo', 'Usar letra pequeña para que quepan todos los datos en cada una', 'Agregar animaciones en cada palabra para mantener la atención'], e: 'La diapositiva apoya al expositor; no lo reemplaza.' },
      { u: 5, d: 1, t: 'opc', q: '¿Qué debe incluir la apertura de una exposición oral?',
        o: ['Presentar el tema y el objetivo, y captar la atención del público', 'Mostrar los resultados detallados y todas las tablas de datos', 'Citar toda la bibliografía consultada para demostrar el rigor', 'Responder de una vez las preguntas que el público hará al final'], e: 'Apertura: tema, objetivo y un gancho; desarrollo: contenido; cierre: síntesis y mensaje final.' },
      { u: 5, d: 1, t: 'vf', q: 'Las muletillas como «eh», «o sea» y «este» refuerzan la claridad del mensaje.', v: false, e: 'Falso: distraen al público y restan seguridad; se reducen con ensayo y pausas conscientes.' },
      { u: 5, d: 2, t: 'opc', q: 'En la ronda de preguntas, le hacen una que no sabe responder. ¿Qué es lo más adecuado?',
        o: ['Reconocerlo con honestidad, ofrecer averiguarlo y responder después', 'Responder algo aproximado con seguridad para no perder credibilidad', 'Pasar rápidamente a otra pregunta para no detener la presentación', 'Explicar que esa pregunta no hace parte del tema de la exposición'], e: 'La honestidad protege la credibilidad del expositor.' },
      { u: 5, d: 2, t: 'opc', q: '¿Qué estudia la proxémica en la comunicación oral?',
        o: ['El uso del espacio y la distancia entre el hablante y el público', 'El volumen, el tono y el ritmo de la voz durante la exposición', 'Los gestos de las manos y las expresiones del rostro del orador', 'El orden en que se presentan las ideas y las diapositivas'], e: 'Acercarse, alejarse o moverse en el escenario comunica y regula la atención.' },
      { u: 5, d: 2, t: 'gen', tipo: 'num', g: (z, n, H) => {
        const ppm = z.elegir([120, 125, 130, 135, 140]);
        if (z.r() < 0.5) {
          const W = z.paso(450, 1100, 10), r = W / ppm;
          return { t: 'num', q: `Su guion tiene ${H.fmt(W, 0)} palabras y usted habla a unas ${ppm} palabras por minuto. ¿Cuántos minutos durará la exposición?`, r, un: 'min', tol: 0.02, e: `${H.fmt(W, 0)} ÷ ${ppm} = <b>${H.fmt(r, 1)} min</b>.` };
        }
        const T = z.elegir([3, 4, 5, 6, 7, 8]), r = T * ppm;
        return { t: 'num', q: `Tiene ${T} minutos para exponer y habla a unas ${ppm} palabras por minuto. ¿Cuántas palabras debería tener, como máximo, su guion?`, r, un: 'palabras', tol: 0.02, e: `${T} × ${ppm} = <b>${H.fmt(r, 0)} palabras</b>.` };
      } },
      { u: 5, d: 2, t: 'orden', q: 'Ordene los pasos para preparar una exposición oral.',
        p: ['Definir el objetivo y el público', 'Investigar y seleccionar la información', 'Organizar la estructura: apertura, desarrollo y cierre', 'Diseñar las ayudas visuales', 'Ensayar midiendo el tiempo'], e: 'Primero se define para quién y para qué; al final se ensaya con el tiempo real.' },
      { u: 5, d: 2, t: 'multi', q: '¿Qué estrategias ayudan a manejar el miedo escénico? Marque todas las que apliquen.',
        o: ['Respiración diafragmática antes de empezar', 'Ensayar varias veces en voz alta', 'Llegar temprano y conocer el espacio', 'Concentrarse en el mensaje y en el público', 'Memorizar palabra por palabra y leer sin mirar al público', 'Evitar el contacto visual todo el tiempo'], c: [0, 1, 2, 3],
        e: 'Leer de memoria y evitar al público aumentan la ansiedad y debilitan la comunicación.' },
      { u: 5, d: 3, t: 'opc', q: 'Un expositor presenta los datos de turbiedad leyendo en voz baja una diapositiva llena de números, de espaldas al público. ¿Qué recomendación es la más completa?',
        o: ['Mostrar un gráfico sencillo, mirar al público y explicar la idea clave con voz clara', 'Agregar más cifras y una tabla adicional para que la información quede completa', 'Leer los números más rápido para alcanzar a mostrarlos todos dentro del tiempo', 'Entregar la tabla impresa al final y omitir los datos durante la exposición'], e: 'Se corrigen lo verbal (idea clave), lo paraverbal (voz) y lo no verbal (mirar al público), y se simplifica la ayuda visual.' },
      { u: 5, d: 3, t: 'opc', q: 'Al presentar una cifra crítica, por ejemplo «3 de cada 10 hogares no tienen agua continua», ¿qué recurso paraverbal ayuda más a destacarla?',
        o: ['Hacer una pausa antes y después de la cifra y bajar el ritmo al decirla', 'Decirla más rápido que el resto para no aburrir al público con números', 'Bajar el volumen hasta casi susurrar para crear un ambiente de suspenso', 'Repetirla varias veces seguidas con muletillas como «o sea» y «este»'], e: 'La pausa y el cambio de ritmo marcan la importancia de un dato.' },
      { u: 5, d: 3, t: 'opc', q: 'Debe explicar el tratamiento del agua a una comunidad rural. ¿Cómo adapta su exposición?',
        o: ['Con lenguaje sencillo, ejemplos cotidianos y explicando los términos técnicos que use', 'Con los mismos tecnicismos que usaría ante ingenieros, para no perder precisión', 'Leyendo la norma técnica completa para que la información sea totalmente exacta', 'Sin ayudas visuales ni ejemplos, para que el público se concentre en sus palabras'], e: 'Adaptar el mensaje al público es la base de una comunicación eficaz.' },
      { u: 5, d: 3, t: 'texto', lim: 90,
        q: 'Escriba la apertura de una exposición de tres minutos sobre un fenómeno del agua (por ejemplo, la intrusión salina o la niebla en los bosques). Incluya saludo, tema, objetivo, un gancho y el anuncio de la estructura (máx. 90 palabras).',
        rub: [['Saluda al público', ['buenos dias', 'buenas tardes', 'buenas noches', 'hola', 'saludo']], ['Presenta tema y objetivo', ['objetivo', 'voy a', 'hoy les', 'tema']], ['Usa un gancho (pregunta o dato llamativo)', ['?', 'imaginen', 'sabian', 'sabia usted']], ['Anuncia la estructura', ['primero', 'luego', 'despues', 'al final', 'finalmente']]],
        m: 'Buenos días a todos. ¿Sabían que un pozo cerca del mar puede empezar a sacar agua salada aunque nunca haya estado contaminado? Hoy les voy a hablar de la intrusión salina. Mi objetivo es que entiendan por qué ocurre y cómo se puede evitar. Primero explicaré cómo se relacionan el agua dulce y el agua de mar en un acuífero; luego, qué pasa cuando se bombea demasiado, y al final, qué medidas existen para proteger los pozos.' },

      // ---------------- Unidad 6 ----------------
      { u: 6, d: 1, t: 'opc', q: '¿Qué es la tesis en un texto argumentativo?',
        o: ['La idea principal o postura que el autor defiende', 'Un dato estadístico', 'La bibliografía del texto', 'El resumen de las opiniones contrarias'], e: 'Los argumentos sostienen la tesis; los contraargumentos la cuestionan.' },
      { u: 6, d: 1, t: 'emp', q: 'Relacione cada tipo de argumento con su ejemplo.', col: 'Ejemplo',
        p: [['De autoridad', 'Según la Organización Mundial de la Salud, el agua debe desinfectarse antes de consumirse.'], ['De datos', 'En el sector norte, 4 de cada 10 litros tratados se pierden en fugas.'], ['De causa-efecto', 'Si se talan los bosques de la cuenca, el río pierde caudal en verano.'], ['Por analogía', 'El suelo del páramo funciona como una esponja que guarda el agua.']],
        x: ['Me parece que el agua es muy importante.'], e: 'La opción sobrante es una opinión sin sustento, no un argumento.' },
      { u: 6, d: 1, t: 'vf', q: 'Una falacia es un razonamiento que parece válido, pero no lo es.', v: true, e: 'Verdadero: puede convencer, pero su estructura o sus premisas fallan.' },
      { u: 6, d: 1, t: 'opc', q: '«No le crean al ingeniero que propone medir el consumo de cada casa: él ni siquiera vive en el barrio». ¿Qué falacia es?',
        o: ['Ad hominem (ataque a la persona)', 'Falso dilema (solo dos opciones)', 'Pendiente resbaladiza (cadena de males)', 'Generalización apresurada (pocos casos)'], e: 'Ataca a quien argumenta en lugar de discutir su propuesta.' },
      { u: 6, d: 2, t: 'opc', q: '«O privatizamos el acueducto o la ciudad se quedará sin agua». ¿Qué falacia es?',
        o: ['Falso dilema', 'Ad hominem', 'Apelación a la mayoría', 'Hombre de paja'], e: 'Presenta solo dos opciones cuando existen otras.' },
      { u: 6, d: 2, t: 'opc', q: '«Dos vecinos dejaron la llave abierta toda la noche; en este barrio nadie cuida el agua». ¿Qué falacia es?',
        o: ['Generalización apresurada', 'Falso dilema', 'Pendiente resbaladiza', 'Apelación a la autoridad'], e: 'Saca una conclusión general a partir de muy pocos casos.' },
      { u: 6, d: 2, t: 'opc', q: '«Si autorizamos un pozo más, pronto toda la ciudad tendrá pozos, el acuífero se salinizará y nadie tendrá agua». ¿Qué falacia es?',
        o: ['Pendiente resbaladiza', 'Ad hominem', 'Generalización apresurada', 'Apelación a la mayoría'], e: 'Encadena consecuencias extremas sin demostrar que cada paso ocurrirá.' },
      { u: 6, d: 2, t: 'opc', q: '«Todo el mundo riega el jardín al mediodía; por lo tanto, no puede ser malo». ¿Qué falacia es?',
        o: ['Apelación a la mayoría (ad populum)', 'Falso dilema (solo dos opciones)', 'Ataque a la persona (ad hominem)', 'Apelación a la autoridad (ad verecundiam)'], e: 'Que muchos lo hagan no prueba que sea correcto (al mediodía se pierde más agua por evaporación).' },
      { u: 6, d: 2, t: 'emp', q: 'Relacione cada formato de discusión oral con su descripción.', col: 'Descripción',
        p: [['Debate', 'Dos posturas opuestas se confrontan por turnos, con un moderador'], ['Mesa redonda', 'Varios expositores presentan puntos de vista distintos sobre un tema ante un público'], ['Panel', 'Especialistas conversan entre sí, de manera informal, frente al auditorio'], ['Foro', 'El público participa abiertamente después de una exposición o actividad']],
        x: ['Una sola persona habla sin que nadie más intervenga'], e: 'Cada formato organiza de forma distinta la palabra y la participación.' },
      { u: 6, d: 2, t: 'opc', q: '¿Qué es un contraargumento?',
        o: ['Una objeción a la tesis que se presenta para responderla y fortalecer la propia postura', 'Un argumento adicional que repite la tesis con otras palabras para reforzarla', 'Una cita de autoridad que respalda la tesis del autor con datos de un experto', 'La conclusión del texto, en la que el autor resume y reafirma sus argumentos'], e: 'Anticipar y refutar objeciones hace más sólida la argumentación.' },
      { u: 6, d: 3, t: 'opc', q: 'Dato: «el nivel del acuífero bajó 2 metros en cinco años». Tesis: «hay que limitar el bombeo». Según el modelo de Toulmin, ¿cuál es la garantía que conecta el dato con la tesis?',
        o: ['Si el nivel baja de forma sostenida, se está extrayendo más agua de la que se recarga.', 'El acuífero abastece a unas 30.000 personas de la zona rural y urbana del municipio.', 'Algunos vecinos y expertos están de acuerdo con que se limite el bombeo de los pozos.', 'Probablemente, el bombeo tendrá que limitarse durante los próximos cinco años.'], e: 'La garantía es el principio que justifica pasar del dato a la conclusión.' },
      { u: 6, d: 3, t: 'opc', q: '«Los ambientalistas quieren que dejemos de usar agua por completo», responde un gerente a quienes piden regular los pozos. ¿Qué falacia comete?',
        o: ['Hombre de paja: deforma la postura contraria para atacarla con facilidad', 'Ad hominem: ataca a las personas en lugar de discutir sus argumentos', 'Falso dilema: reduce el debate a solo dos opciones posibles y extremas', 'Generalización apresurada: concluye a partir de muy pocos casos'], e: 'Nadie propuso dejar de usar el agua; se pidió regular los pozos.' },
      { u: 6, d: 3, t: 'opc', q: '¿Cuál es la tesis de este párrafo? «Algunos creen que la desalinización resolverá la escasez en la costa. Sin embargo, su costo energético es alto y la salmuera afecta los ecosistemas marinos. Por eso, antes de construir plantas, la ciudad debería reducir sus pérdidas de agua, que hoy rondan el 40 %».',
        o: ['La ciudad debería reducir sus pérdidas de agua antes de construir desalinizadoras.', 'Algunos creen que la desalinización resolverá por sí sola la escasez de agua en la costa.', 'El costo energético de la desalinización es alto y la salmuera afecta los ecosistemas.', 'Las pérdidas de agua de la ciudad rondan hoy el 40 % del total que se produce.'], e: 'La primera oración es la postura contraria; la tesis aparece tras el conector «por eso».' },
      { u: 6, d: 3, t: 'texto', lim: 120,
        q: 'Para un debate: «¿Debe cobrarse más caro el metro cúbico a quien más consume?». Escriba su intervención con tesis, al menos un argumento con datos o ejemplo, un contraargumento y su refutación (máx. 120 palabras).',
        rub: [['Presenta la tesis', ['considero', 'defiendo', 'debe', 'sostengo']], ['Argumenta con datos o un ejemplo', ['%', 'por ejemplo', 'datos', 'segun', 'litros']], ['Plantea un contraargumento', ['sin embargo', 'aunque', 'algunos', 'se dira', 'podria objetarse']], ['Refuta y concluye', ['por lo tanto', 'en conclusion', 'pero', 'por eso']]],
        m: 'Defiendo que el metro cúbico debe costar más a quien más consume. Por ejemplo, si un hogar usa 40 metros cúbicos al mes para llenar piscinas, ese consumo adicional reduce el agua disponible para los barrios con servicio intermitente. Una tarifa creciente envía una señal clara para no derrochar. Algunos dirán que castiga a las familias numerosas. Sin embargo, eso se corrige midiendo el consumo por persona y garantizando un mínimo vital barato para todos. Por lo tanto, la tarifa progresiva es justa y además protege el agua de la ciudad.' },
    ],
    abp: {
      ctx: '<p><b>Caso.</b> En la universidad, la mitad de los bebederos está dañada y muchos estudiantes compran agua embotellada; además, en los baños hay fugas que nadie reporta. El comité ambiental le pide un informe diagnóstico breve y una propuesta comunicativa para resolver el problema, que luego sustentará oralmente en tres minutos.</p>',
      q: 'Redacte la propuesta: título, problema con un dato, objetivo, público y mensaje clave, canales o actividades, y cómo organizaría la sustentación oral de tres minutos (máx. 180 palabras).',
      lim: 180,
      rub: [['Plantea el problema con un dato', ['bebedero', 'fuga', 'botella'], ['%', 'mitad', 'litros', 'datos']], ['Formula un objetivo', ['objetivo']], ['Define público y mensaje clave', ['publico', 'estudiantes', 'dirigid'], ['mensaje', 'lema']], ['Propone canales o actividades', ['redes', 'afiche', 'campana', 'canal', 'taller', 'codigo qr']], ['Organiza la sustentación oral', ['sustentacion', 'exposicion', 'apertura', 'diapositiva', 'minuto']]],
      m: 'Título: «Agua que no se pierde». El diagnóstico muestra que la mitad de los bebederos está dañada y que hay fugas en los baños; una llave que gotea puede perder decenas de litros al día y las botellas plásticas se acumulan en la basura. El objetivo es reducir las fugas y el uso de botellas en un semestre. El público son los estudiantes, los docentes y el personal de mantenimiento, y el mensaje clave es «Repórtala y rellénala». Proponemos una campaña con afiches y un código QR en cada baño para reportar fugas, publicaciones en redes con el avance de las reparaciones y un taller sobre consumo responsable. Para la sustentación oral de tres minutos, haré una apertura con una pregunta y el dato de los bebederos, mostraré dos diapositivas con el diagnóstico y la propuesta, y cerraré con el mensaje clave y una invitación a participar.',
    },
  });
})();
