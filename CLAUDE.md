# Simuladores de seguimientos de segundo semestre

Exámenes de práctica para las seis materias de segundo semestre de Andrés en la USM. Andrés no es
programador: explícale los cambios en español y sin jerga.

- Antes de cambiar algo, lee `.specify/memory/constitution.md` y
  `specs/001-simuladores-seguimientos/plan.md`. Los comportamientos nuevos pasan por Spec Kit
  (`/speckit-specify` y las que siguen), en su propia carpeta de `specs/`.
- `npm test` arma y califica miles de exámenes, y los presenta en un navegador. Debe pasar antes de subir a
  `main`, porque subir a `main` publica.
- Cada requisito `FR-xxx` de la especificación tiene al menos una prueba que lo nombra.
- Si cambias algo de `js/` o `css/`, corre `node pruebas/version.js` antes de subir.
- Para cambiar la apariencia, lee primero `DESIGN.md`.
- Las unidades por seguimiento son las mismas de los laboratorios de cálculo, química, topografía e
  hidrobiología: si cambian aquí, cambian allá.

| Dónde | Qué hay |
| --- | --- |
| `js/motor.js` | Arma y califica |
| `js/bancos/` | Las preguntas de cada materia |
| `js/app.js` | La página |
| `css/`, `DESIGN.md` | El diseño y sus reglas |
| `pruebas/prueba.js` | Los bancos y miles de exámenes |
| `pruebas/especificacion.test.js`, `pruebas/navegador.test.js` | Una prueba por requisito |
