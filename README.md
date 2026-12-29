# Simuladores de seguimientos · Segundo semestre

Simuladores de examen para las seis materias de segundo semestre. Cada materia tiene sus tres seguimientos, tres niveles de dificultad, modo examen o práctica y calificación automática sobre 100 puntos (nota de 0,0 a 5,0).

**Abrir el simulador:** https://apandrespenaloza.github.io/simuladores-segundo-semestre/

## Materias y seguimientos

Cada seguimiento evalúa dos unidades: el 1, las unidades 1 y 2; el 2, las unidades 3 y 4; el 3, las unidades 5 y 6, más un caso integrador de cierre (ABP).

| Materia | Código | Seguimiento 1 | Seguimiento 2 | Seguimiento 3 |
|---|---|---|---|---|
| Bioética y Sociedad Contemporánea | 41090207 | U1 Fundamentos de Ética y Moral · U2 Principios de la Bioética | U3 Bioética Ambiental y Sostenibilidad · U4 Derechos Humanos y Bienes Comunes | U5 Ética, Ciencia y Tecnología · U6 Deontología Profesional |
| Expresión Oral y Escrita | 41090102 | U1 Comprensión Lectora y Niveles de Lectura · U2 Tipologías Textuales y Estructura del Párrafo | U3 Redacción de Textos Académicos y Técnicos · U4 Normas de Citación y Referenciación | U5 Técnicas de Expresión Oral · U6 Argumentación y Debate Académico |
| Cálculo Diferencial Aplicado | 41090209 | U1 Números Reales y Desigualdades · U2 Funciones y Modelos Matemáticos | U3 Límites y Continuidad · U4 La Derivada y Reglas de Derivación | U5 Derivación Implícita y Razones de Cambio · U6 Aplicaciones de la Derivada |
| Química General Aplicada | 41090210 | U1 Materia, Energía y Estructura Atómica · U2 Enlace Químico y Fuerzas Intermoleculares | U3 Nomenclatura y Reacciones Químicas · U4 Estequiometría | U5 Soluciones y Unidades de Concentración · U6 Equilibrio Químico y Ácido-Base |
| Topografía y Geomática | 41090211 | U1 Conceptos Fundamentales y Escalas · U2 Planimetría, Ángulos y Distancias | U3 Poligonales y Cálculo de Coordenadas · U4 Altimetría y Nivelación | U5 Relieve y Curvas de Nivel · U6 Fundamentos de Geomática y SIG |
| Hidrobiología | 41090212 | U1 Introducción y Medio Acuático · U2 Productividad Primaria y Fitoplancton | U3 Zooplancton y Consumidores Primarios · U4 Perifiton y Macrófitas | U5 Macroinvertebrados Bentónicos · U6 Ictiofauna y Redes Tróficas |

## Cómo funciona

- **Niveles.** ×1 es parecido a un seguimiento normal; ×2 y ×3 suben la proporción de casos y de cálculos de varios pasos.
- **Modos.** En *examen* la calificación aparece al entregar. En *práctica*, cada pregunta tiene un botón «Comprobar» que muestra la corrección y la explicación al momento.
- **Una pregunta por pantalla.** El mapa de preguntas muestra cuáles están respondidas, a medias o marcadas para volver. También se pueden ver todas en una lista.
- **Antes de entregar** hay una revisión con lo que falta y lo marcado.
- **Resultado.** La nota de 0,0 a 5,0, el detalle por unidad y la corrección de cada pregunta. «Repetir las que no acerté» arma una práctica solo con esas; ese repaso no cuenta en el historial.
- **Tipos de pregunta.** Selección única, verdadero o falso, selección múltiple, emparejar, clasificar, ordenar, respuesta numérica (acepta coma o punto decimal y notación científica, con tolerancia) y respuestas abiertas calificadas con una rúbrica que el estudiante revisa.
- **Número de examen.** Cada número arma un examen distinto; en Cálculo, Química y Topografía también cambian los datos numéricos. Con el mismo número se repite el mismo examen.
- **Tiempo.** Por defecto, 90 minutos en modo examen, con entrega automática al terminarse, y sin límite en práctica. Se puede cambiar. El reloj se puede ocultar y avisa cuando quedan 15 y 5 minutos.
- **Formulario.** Cálculo, Química, Topografía e Hidrobiología tienen un formulario de consulta en cada seguimiento.
- **Tema claro u oscuro**, según el dispositivo.
- El progreso y el historial de notas se guardan en el navegador.

Las preguntas se escribieron a partir de los contenidos del programa de cada materia. No son las preguntas de los profesores: el examen real puede plantear otras.

## Simuladores de práctica

Cuatro materias tienen además un laboratorio interactivo con escenas, procedimiento y retos de cálculo. Sus seguimientos usan las mismas unidades que estos exámenes, y desde cada uno se puede volver aquí.

- [Cálculo Diferencial Aplicado](https://apandrespenaloza.github.io/simulador_calculo_diferencial_ing_agua/)
- [Química General Aplicada](https://apandrespenaloza.github.io/simulador_quimica_ing_agua/)
- [Topografía y Geomática](https://apandrespenaloza.github.io/simulador_topografia_geomatica_ing_agua/)
- [Hidrobiología](https://apandrespenaloza.github.io/simulador_hidrobiolog-a_ing_agua/)

Un enlace puede abrir el inicio con la materia y el seguimiento ya escogidos: `?materia=quimica&seg=2`.

## Archivos

- `index.html`, `css/` y `js/app.js`: la página. `js/ilustraciones.js` tiene los dibujos de cada materia.
- `DESIGN.md`: las reglas de diseño (colores, letra, formas, textos), para mantener el mismo estilo en lo que se agregue.
- `fuentes/`: las letras del sitio, con su licencia libre.
- `js/motor.js`: arma los exámenes y los califica.
- `js/bancos/*.js`: un banco de preguntas por materia.
- `pruebas/prueba.js`: pruebas automáticas (`node pruebas/prueba.js 40`). Revisan cada pregunta con varias semillas y comprueban que todos los exámenes sumen 100 puntos, que las respuestas correctas obtengan 100 y que un examen en blanco obtenga 0.

No necesita instalación: basta abrir `index.html` en el navegador. Al cambiar un archivo de `css/` o `js/`, corre `node pruebas/version.js`: renueva el número `?v=` de `index.html` y los navegadores cargan la versión nueva.

## Cómo se desarrolla

Con [Spec Kit](https://github.com/github/spec-kit): primero se escribe qué debe hacer, después cómo, y solo entonces se cambia el código.

| Dónde | Qué hay |
|---|---|
| [`.specify/memory/constitution.md`](.specify/memory/constitution.md) | Las reglas que todo cambio respeta |
| [`specs/001-simuladores-seguimientos/`](specs/001-simuladores-seguimientos/spec.md) | Qué hace el simulador (`spec.md`), cómo está hecho (`plan.md`) y qué se comprobó (`tasks.md`) |
| `pruebas/` | Al menos una prueba por cada requisito `FR-xxx` |

`npm test` corre todas las pruebas, también en un navegador si Playwright está instalado. Deben pasar antes de subir un cambio a `main`.
