# Quickstart: comprobar que cumple

## A. Todas las pruebas

`npm test` arma y califica miles de exámenes, revisa cada banco y los documentos y, si está Playwright,
presenta exámenes en un navegador. Toma menos de un minuto y debe terminar en `fail 0`.

## B. A mano, en la página publicada

| # | Hacer | Debe pasar | Requisito |
| --- | --- | --- | --- |
| 1 | Empezar un examen de cálculo con el número 2026 en dos equipos | Las mismas preguntas con los mismos números | FR-002 |
| 2 | En práctica, responder y tocar "Comprobar" | Corrige, explica y fija la respuesta | FR-010 |
| 3 | Responder tres preguntas, cerrar la página y volver | Aparece "Continuar" con las tres respuestas | FR-011 |
| 4 | Entregar con errores y tocar "Repetir las que no acerté" | Solo salen esas y el historial no cambia | FR-012 |
| 5 | Abrir `?materia=quimica&seg=2` | Química y seguimiento 2 ya escogidos | FR-013 |
