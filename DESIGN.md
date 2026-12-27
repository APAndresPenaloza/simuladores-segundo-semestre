# Diseño de los simuladores

Reglas de apariencia del sitio. Sirven para que una pantalla nueva, o los otros simuladores, salgan con el mismo estilo. Se puede entregar este archivo a una IA (Claude, Stitch o Gemini) junto con el código.

## La idea

Es un sitio para estudiantes de Ingeniería del Agua, así que **el agua mide**: la nota es el nivel de un río leído en una mira hidrométrica, el avance del examen es un canal que se llena y cada seguimiento es un tanque. El agua siempre muestra una cantidad real; nunca es adorno.

Toda la fuerza visual está en dos lugares: las seis materias del inicio y el resultado. La pantalla del examen es tranquila a propósito.

## Color

Cada materia tiene una paleta completa en `css/colores.css`. Se activa con `data-materia="…"` en cualquier elemento.

| Materia | `--agua` | Materia | `--agua` |
|---|---|---|---|
| Bioética | `#a62884` | Química | `#7140c5` |
| Expresión | `#b44f00` | Topografía | `#7d5700` |
| Cálculo | `#0058e4` | Hidrobiología | `#006876` |

- `--p10` (casi negro) a `--p95` (casi blanco) son tonos del mismo color. `--n6` a `--n97` son grises con un toque de ese color.
- En los componentes se usan los nombres con función: `--fondo`, `--tinta`, `--suave`, `--pri`, `--cont`, `--cont-sel`, `--tono`, `--cielo`, `--rio`. Así el tema oscuro sale solo.
- `--sol` (`#ffc94d`) es el único acento común: el botón de empezar, las preguntas marcadas y la línea de 3,0. Siempre lleva texto oscuro encima.
- Verde, rojo y ámbar solo aparecen en respuestas ya corregidas, y siempre con un ícono y una palabra.
- El fondo es blanco, o casi negro en el tema oscuro. El color va en los bloques, no en la página.
- Contraste mínimo de 4,5 a 1 en todo el texto.

## Letra

Google Sans Flex, servida desde `fuentes/` para que el sitio funcione sin internet.

- **Titulos** (peso 800, ancha y redondeada): títulos de página, nombre de la materia, número de pregunta y nota.
- **Texto** (pesos 400 a 700): todo lo demás. Base de 17 px; nada por debajo de 14 px.
- Enunciado: 24 px si es corto y 20 px si es largo; en el celular, 20 y 18 px.
- Mayúscula solo al comienzo. Sin rótulos en mayúsculas sostenidas.

## Forma

- **Lo elegido cambia de forma, no solo de color.** Las opciones son filas unidas, con separación de 3 px y esquinas de 8 px por dentro y 24 px por fuera. La elegida se redondea por completo, gana contorno y llena su marca.
- Botones: 48 px de alto como mínimo (56 a 72 px los principales) y radio igual a la mitad de la altura. Al presionar, la esquina se cierra a 12 o 16 px.
- Un solo botón principal por pantalla. Los demás son tonales (`.btn-tono`) o de texto (`.btn-texto`).
- Sin sombras ni bordes grises alrededor de las secciones: se separan con espacio.

## Movimiento

- Solo como respuesta a una acción: forma en 350 ms con un rebote leve, color en 200 ms.
- Al cambiar de materia, su color baja desde la tarjeta hasta el panel. Al entregar, el agua sube hasta la nota.
- Con «reducir movimiento» activado en el dispositivo, nada se mueve.

## Pantalla del examen

- Una pregunta por pantalla; quien prefiera la lista completa puede activarla y el sitio lo recuerda.
- Anterior y Siguiente siempre en el mismo sitio. No se avanza solo al responder.
- En el mapa, cada celda se llena según lo respondido y lleva una cinta si está marcada.
- El reloj muestra minutos enteros, se puede ocultar y avisa cuando quedan 15 y 5 minutos. Los segundos solo aparecen en los últimos 5.
- Antes de entregar se ve una lista de lo que falta y lo marcado.
- La lectura va al lado de la pregunta en pantallas anchas y arriba en el celular.

## Resultado

En este orden: la nota y una frase que la interpreta, qué hacer ahora (repetir lo que no se acertó), el detalle por unidad y la corrección, que empieza por lo que hay que repasar.

## Textos

- Se le habla de «tú» al estudiante. Los enunciados conservan el «usted» de los exámenes.
- Un botón dice exactamente lo que hace: «Entregar con 4 sin terminar», no «Enviar».
- Los mensajes dicen qué pasó y qué hacer. Sin disculpas y sin exclamaciones.

## Evitar

Tarjetas blancas idénticas con borde gris, degradados de adorno, emojis como íconos, puntos medios para separar datos, flechas pegadas al texto de los botones y dibujos sin relación con la materia.
