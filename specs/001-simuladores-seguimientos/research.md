# Research: Simuladores de seguimientos de segundo semestre

Decisiones que ya estaban tomadas en el código y se conservan. Revisadas el 29 de diciembre de 2026.

## 1. Cómo hacer exámenes distintos y repetibles

**Decision**: el examen sale de cuatro datos y de una serie de números al azar que arranca de ellos.

**Rationale**: no hay que guardar el examen: con el número se vuelve a armar igual en cualquier equipo.

**Alternatives considered**: guardar los exámenes ya hechos. Serían siempre los mismos, y se aprenderían de
memoria.

## 2. Cómo sube el nivel

**Decision**: cada pregunta tiene una dificultad de 1 a 3, y el nivel cambia qué tan probable es que salga
cada una.

**Rationale**: los tres niveles usan el mismo banco, así que cada pregunta nueva sirve para todos.

**Alternatives considered**: tres bancos separados. Triplicarían el trabajo y se llenarían de preguntas
repetidas.

## 3. Las respuestas abiertas

**Decision**: una rúbrica marca las ideas que encuentra y el estudiante la corrige con la respuesta modelo.

**Rationale**: compararse con el modelo también enseña, y funciona sin conexión.

**Alternatives considered**: calificar con inteligencia artificial. Pediría conexión, enviaría lo que
escribe el estudiante y costaría dinero.

## 4. La versión de los archivos

**Decision**: `pruebas/version.js` la calcula a partir del contenido, y una prueba exige que esté al día.

**Rationale**: antes se subía un número a mano, y olvidarlo dejaba a los estudiantes con archivos viejos.

**Alternatives considered**: seguir a mano, como decía el README.
