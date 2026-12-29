# Simuladores de seguimientos de segundo semestre Constitution

## Core Principles

### I. El examen es justo y se puede repetir (NO NEGOCIABLE)

- Todo examen suma 100 puntos: con las respuestas correctas da 100 y en blanco, 0.
- Un número de examen siempre arma el mismo examen, para comparar con un compañero o volver a intentarlo.
- Cada pregunta DEBE explicar su respuesta.

Razón: si el simulador se equivoca al calificar, el estudiante estudia lo que no era.

### II. Sigue el programa de cada materia

- Cada seguimiento evalúa dos unidades: el 1, las unidades 1 y 2; el 2, las unidades 3 y 4; el 3, las
  unidades 5 y 6 y un caso integrador.
- Las preguntas salen de los contenidos del programa. NUNCA se presentan como las de un profesor.
- Los laboratorios de cálculo, química, topografía e hidrobiología usan las mismas unidades.

### III. Lo del estudiante es del estudiante

- Las respuestas y las notas se guardan solo en su navegador. NUNCA se piden cuentas ni se envían datos.
- Cerrar la página o quedarse sin luz NUNCA borra un examen a medias.

### IV. Se abre y funciona

- Abre con doble clic en `index.html`, sin instalar ni conectarse, y NUNCA pide nada a otros sitios.
- Funciona igual en un celular.

### V. El agua mide

- El diseño sigue `DESIGN.md`: el agua siempre muestra una cantidad real, nunca es adorno.
- La pantalla del examen es tranquila; la fuerza visual está en el inicio y en el resultado.

## Restricciones técnicas

- HTML, CSS y JavaScript sin compilar ni bibliotecas. Las letras van en `fuentes/`.
- El motor (`js/motor.js`) no toca la página: arma y califica. Un banco por materia en `js/bancos/`.
- Los archivos se enlazan con `?v=…`, que sale de su contenido. Después de cambiar algo de `js/` o `css/` se
  renueva con `node pruebas/version.js`.

## Flujo de desarrollo

- Un comportamiento nuevo pasa por `/speckit-specify`, `/speckit-plan`, `/speckit-tasks` y
  `/speckit-implement`, en ese orden, en una carpeta nueva de `specs/`.
- Corregir un error no necesita otra especificación: se corrige lo que esté mal, el código o el requisito, y
  se agrega la prueba que lo habría detectado.
- Cada requisito `FR-xxx` DEBE tener al menos una prueba que lo nombre.
- `npm test` DEBE pasar antes de subir a `main`, porque subir a `main` publica la página.
- Los títulos de las plantillas de Spec Kit se dejan en inglés para que sus comandos los reconozcan.

## Governance

- Esta constitución manda sobre cualquier otro documento del repositorio.
- Las enmiendas las aprueba Andrés y se registran subiendo la versión: MAYOR si se quita o redefine un
  principio, MENOR si se agrega uno, PARCHE si solo se aclara el texto.
- Todo plan incluye la sección "Constitution Check" y explica cualquier excepción.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29
