# Feature Specification: Simuladores de seguimientos de segundo semestre

**Feature Branch**: `001-simuladores-seguimientos`

**Created**: 2026-12-29

**Status**: Publicado

**Input**: User description: "actualiza todos los repositorios que hemos creado usando spec kit github […]
para que suba todo nuevamente sin que sea vide code". El simulador ya estaba publicado. Esta especificación
recoge lo que hace hoy, tomado de su código, su README y sus pruebas, y es el punto de partida de cualquier
cambio.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Presentar un seguimiento de práctica (Priority: P1)

Elijo la materia, el seguimiento y el nivel, y presento un examen con tiempo. Al entregar veo la nota de 0,0
a 5,0.

**Why this priority**: es para lo que existe el sitio.

**Independent Test**: presentar un seguimiento completo y otro en blanco.

**Acceptance Scenarios**:

1. **Given** el seguimiento 2 de una materia, **When** empiezo, **Then** todas las preguntas son de sus
   unidades 3 y 4.
2. **Given** el mismo número de examen en dos equipos, **When** empezamos, **Then** vemos las mismas
   preguntas con los mismos números.
3. **Given** que se acaba el tiempo, **When** llega a cero, **Then** se entrega solo con lo que alcancé, y
   antes me avisó a los 15 y a los 5 minutos.
4. **Given** 59,9 puntos, **When** veo la nota, **Then** dice 2,9 y no 3,0.

---

### User Story 2 - Aprender de lo que fallé (Priority: P1)

En práctica compruebo cada respuesta y leo la explicación. Después de un examen repito solo las preguntas
que no acerté.

**Why this priority**: la nota sola no enseña.

**Independent Test**: fallar varias preguntas y repetirlas hasta acertarlas.

**Acceptance Scenarios**:

1. **Given** el modo práctica, **When** compruebo una pregunta, **Then** veo si acerté y por qué, y esa
   respuesta ya no cambia.
2. **Given** un examen con errores, **When** elijo repetir las que no acerté, **Then** practico solo esas y
   mi historial no cambia.
3. **Given** una respuesta abierta, **When** la comparo con el modelo, **Then** ajusto la rúbrica y la nota
   se actualiza.

---

### User Story 3 - Seguir donde iba (Priority: P2)

Se me cierra la página o vuelvo otro día, y encuentro el examen a medias, mis notas y mi mejor resultado en
cada seguimiento.

**Why this priority**: casi nadie estudia de una sola sentada.

**Independent Test**: responder una pregunta, cerrar la página y continuar.

**Acceptance Scenarios**:

1. **Given** un examen a medias, **When** vuelvo a entrar, **Then** puedo continuarlo con mis respuestas.
2. **Given** varios exámenes presentados, **When** miro mi avance, **Then** cada seguimiento muestra mi
   mejor nota.

---

### User Story 4 - Llegar desde un laboratorio o desde el celular (Priority: P2)

Desde el laboratorio de una materia abro su examen ya escogido, también en el celular o sin internet.

**Why this priority**: los exámenes y los laboratorios son un mismo camino de estudio.

**Independent Test**: abrir el enlace de química, seguimiento 2, en un celular.

**Acceptance Scenarios**:

1. **Given** un enlace con la materia y el seguimiento, **When** lo abro, **Then** ya están escogidos.
2. **Given** un celular, **When** recorro el inicio, el examen y el resultado, **Then** nada se sale de la
   pantalla.
3. **Given** una copia descargada, **When** abro `index.html` sin conexión, **Then** funciona completo.

### Edge Cases

- Escribir "1.250" o "1250": se entiende igual (FR-006).
- Marcar todas las opciones para acertar por descarte: las equivocadas descuentan y el resultado es 0
  (FR-007).
- Pasarse del límite de palabras: la respuesta abierta vale la mitad (FR-007).
- El navegador no deja guardar: el examen funciona, pero no se recupera al cerrar.
- Un examen a medias y se empieza otro: pregunta antes de borrarlo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Las seis materias DEBEN tener tres seguimientos, cada uno con preguntas de sus dos unidades;
  el tercero DEBE cerrar con un caso integrador.
- **FR-002**: El mismo número de examen DEBE armar el mismo examen, y otro número, uno distinto.
- **FR-003**: Al subir de nivel DEBE crecer la dificultad de las preguntas en todas las materias.
- **FR-004**: Con las respuestas correctas el examen DEBE dar 100 puntos y en blanco, 0.
- **FR-005**: Cada pregunta DEBE tener una respuesta posible, opciones sin repetir y una explicación o una
  respuesta modelo.
- **FR-006**: Las respuestas numéricas DEBEN aceptar coma o punto, separador de miles y notación científica,
  con un margen de 2 % si la pregunta no dice otro.
- **FR-007**: En selección múltiple lo mal marcado DEBE descontar; al emparejar u ordenar, cada fila DEBE
  valer su parte; y pasarse del límite de palabras DEBE reducir la respuesta a la mitad.
- **FR-008**: La nota DEBE salir con un decimal, y una que no alcanza 3,0 NUNCA DEBE mostrarse como 3,0.
- **FR-009**: En modo examen, el simulador DEBE avisar a los 15 y a los 5 minutos y entregar solo al
  acabarse el tiempo.
- **FR-010**: En modo práctica, comprobar una pregunta DEBE corregirla, explicarla y dejar fija la
  respuesta.
- **FR-011**: Un examen a medias DEBE poder continuarse, con sus respuestas, después de cerrar la página.
- **FR-012**: Repetir las que no se acertaron DEBE armar una práctica solo con esas y NO DEBE cambiar el
  historial.
- **FR-013**: Un enlace DEBE poder abrir la materia y el seguimiento ya escogidos.
- **FR-014**: Cálculo, Química, Topografía e Hidrobiología DEBEN tener un formulario de consulta en cada
  seguimiento.
- **FR-015**: El simulador DEBE abrir desde una copia descargada y NO DEBE pedir nada a otros sitios.
- **FR-016**: Las respuestas y el historial NUNCA DEBEN salir del navegador del estudiante.
- **FR-017**: En un celular, ninguna pantalla DEBE salirse del ancho.
- **FR-018**: Después de una actualización, nadie DEBE recibir una mezcla de archivos viejos y nuevos.
- **FR-019**: El README DEBE nombrar las materias que hay, con su código.

### Key Entities

- **Materia**: nombre, código, seis unidades, su banco de preguntas, su caso integrador y, si lo tiene, su
  formulario.
- **Pregunta**: unidad, dificultad de 1 a 3, tipo, respuesta y explicación. Las que tienen números cambian
  sus datos.
- **Examen**: materia, seguimiento, nivel y número; de ahí sale siempre igual.
- **Intento**: las respuestas, el modo, el tiempo y si ya se entregó.
- **Historial**: las últimas 150 notas, guardadas en el navegador.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los exámenes armados en las pruebas da 100 con las respuestas correctas y 0 en
  blanco.
- **SC-002**: En todas las materias, la dificultad media sube al menos 0,1 (de 1 a 3) con cada nivel.
- **SC-003**: Cerrar la página no pierde ninguna respuesta ya marcada.
- **SC-004**: Ninguna pantalla se sale de un ancho de 390 puntos.

## Assumptions

- Al 29 de diciembre de 2026 hay 445 entradas en los seis bancos; las que traen números arman muchas
  preguntas distintas.
- Son preguntas de práctica: el examen real de cada profesor puede plantear otras.
- La rúbrica de las respuestas abiertas detecta ideas por palabras; el estudiante la ajusta con la respuesta
  modelo.
- Quedan por fuera las cuentas, las notas en línea y cualquier servidor.
