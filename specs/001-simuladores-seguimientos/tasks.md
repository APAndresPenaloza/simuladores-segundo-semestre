# Tasks: Simuladores de seguimientos de segundo semestre

**Input**: Design documents from `/specs/001-simuladores-seguimientos/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Tests**: la constitución pide una prueba por requisito.

El simulador ya estaba publicado. Estas tareas comprueban cada requisito contra lo que hay, agregan las
pruebas que faltaban y corrigen lo que no cumplía.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (otros archivos, sin depender de tareas abiertas)
- **[Story]**: historia de spec.md a la que pertenece

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Instalar Spec Kit 1.5.1 en `.specify/` y `.claude/skills/`
- [x] T002 Escribir las reglas del proyecto en `.specify/memory/constitution.md`
- [x] T003 [P] Dar una sola orden para todas las pruebas, `npm test`, en `package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Exigir una prueba por requisito en `pruebas/especificacion.test.js`
- [x] T005 Abrir el sitio en un navegador de prueba desde `pruebas/navegador.test.js`

---

## Phase 3: User Story 1 - Presentar un seguimiento de práctica (Priority: P1)

**Independent Test**: presentar un seguimiento completo y otro en blanco.

- [x] T006 [US1] Correr `pruebas/prueba.js` con cada cambio y probar unidades, número de examen y niveles en
  `pruebas/especificacion.test.js` (FR-001 a FR-005)
- [x] T007 [P] [US1] Probar las reglas de calificación y la nota en `pruebas/especificacion.test.js`
  (FR-006, FR-007, FR-008)
- [x] T008 [P] [US1] Adelantar el reloj hasta que se entregue solo en `pruebas/navegador.test.js` (FR-009)

---

## Phase 4: User Story 2 - Aprender de lo que fallé (Priority: P1)

**Independent Test**: fallar varias preguntas y repetirlas.

- [x] T009 [US2] Probar la práctica y el repaso en `pruebas/navegador.test.js` (FR-010, FR-012)
- [x] T010 [P] [US2] Exigir explicación y formulario en `pruebas/especificacion.test.js` (FR-005, FR-014)

---

## Phase 5: User Story 3 - Seguir donde iba (Priority: P2)

**Independent Test**: responder una pregunta, cerrar la página y continuar.

- [x] T011 [US3] Cerrar y retomar un examen en `pruebas/navegador.test.js` (FR-011)

---

## Phase 6: User Story 4 - Llegar desde un laboratorio o desde el celular (Priority: P2)

**Independent Test**: abrir el enlace de química, seguimiento 2, en un celular.

- [x] T012 [US4] Probar el enlace y el ancho en un celular en `pruebas/navegador.test.js` (FR-013, FR-017)
- [x] T013 [P] [US4] Probar la copia sin conexión y que no se envíen datos en
  `pruebas/especificacion.test.js` (FR-015, FR-016)
- [x] T014 [US4] Calcular la versión de los archivos con `pruebas/version.js`, en lugar de subirla a mano en
  `index.html` (FR-018)

---

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T015 [P] Comparar la tabla de materias del README con los bancos en `pruebas/especificacion.test.js`
  (FR-019)
- [x] T016 [P] Explicar en `README.md` y `CLAUDE.md` cómo se trabaja con Spec Kit

---

## Dependencies & Execution Order

- Las fases 1 y 2 van antes que las historias.
- Las historias no dependen entre sí.

## Implementation Strategy

Primero las historias P1. Un comportamiento nuevo no se agrega aquí: va en su propia carpeta de `specs/`.
