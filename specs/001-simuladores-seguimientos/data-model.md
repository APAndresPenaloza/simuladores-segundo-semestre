# Data Model: Simuladores de seguimientos de segundo semestre

## Examen

Sale siempre igual de cuatro datos: `materia`, `seg` (1 a 3), `nivel` (1 a 3) y `semilla`, el número de
examen. Trae sus secciones, cada una con sus preguntas y sus puntos, y el formulario. Los puntos se reparten
según el tipo de pregunta hasta sumar 100.

## Pregunta del banco

| Campo | Qué es |
| --- | --- |
| `u`, `d` | Unidad de 1 a 6 y dificultad de 1 a 3 |
| `t` | Tipo: `opc`, `vf`, `multi`, `emp`, `clas`, `orden`, `num`, `texto`, `gen` (cambia sus números) o `grupo` (varias con la misma lectura) |
| `q`, `e` | Enunciado y explicación |
| `o`, `c`, `v`, `p`, `r`, `tol` | La respuesta, según el tipo. En `opc`, la primera opción es la correcta |
| `rub`, `m`, `lim` | En las abiertas: la rúbrica, la respuesta modelo y el límite de palabras |

## Lo que se guarda en el navegador

| Clave | Qué guarda |
| --- | --- |
| `sim2-progreso-v1` | El examen en curso: sus cuatro datos, el modo, la hora de inicio y las respuestas |
| `sim2-historial-v1` | Las últimas 150 notas, con materia, seguimiento, nivel y fecha |
| `sim2-preferencias-v1` | La última materia, el modo, el tiempo y cómo prefiere ver las preguntas |
