# Implementation Plan: Simuladores de seguimientos de segundo semestre

**Branch**: `001-simuladores-seguimientos` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Un motor sin acceso a la página arma cada examen a partir de cuatro datos (materia, seguimiento, nivel y
número) y lo califica. La página muestra una pregunta a la vez y guarda el avance en el navegador. Al
adoptar la especificación se agregaron las pruebas de navegador y la versión de los archivos dejó de ponerse
a mano.

## Technical Context

**Language/Version**: JavaScript, HTML y CSS sin compilar. Node.js 22 o superior, solo para las pruebas

**Primary Dependencies**: ninguna

**Storage**: el almacenamiento del navegador

**Testing**: `node --test`. Las de navegador usan Playwright si está instalado; si no, se saltan

**Target Platform**: navegadores actuales, en computador y celular

**Project Type**: sitio web estático, publicado con GitHub Pages

**Performance Goals**: el examen aparece al instante: armarlo toma milésimas de segundo

**Constraints**: sin conexión y sin servidor (FR-015, FR-016)

**Scale/Scope**: seis materias, tres seguimientos, tres niveles

## Constitution Check

| Principio | Cómo se cumple |
| --- | --- |
| I. El examen es justo | `pruebas/prueba.js` arma y califica 2.160 exámenes; FR-002 a FR-008 prueban cada regla |
| II. Programa de cada materia | FR-001 revisa que cada seguimiento tome solo sus unidades |
| III. Del estudiante | FR-011 cierra la página a mitad del examen; FR-016 busca cualquier envío de datos |
| IV. Se abre y funciona | FR-015 y FR-017 revisan la copia local y el celular |
| V. El agua mide | Sin cambios de diseño |

Revisado antes de investigar y después de diseñar: cumple, sin excepciones.

## Project Structure

### Documentation (this feature)

```text
specs/001-simuladores-seguimientos/
├── spec.md
├── plan.md             # Este archivo
├── research.md         # Decisiones que se conservan y por qué
├── data-model.md       # Los datos y sus reglas
├── quickstart.md        # Cómo comprobarlo
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html               # La página
js/motor.js              # Arma y califica, sin tocar la página
js/bancos/               # Un banco de preguntas por materia
js/app.js                # Inicio, examen, práctica, resultado e historial
js/ilustraciones.js      # El dibujo de cada materia
css/colores.css          # Una paleta por materia
css/estilos.css
fuentes/                 # Las letras, con su licencia
DESIGN.md                # Reglas de diseño
pruebas/                 # Motor y bancos, especificación, navegador y versión
```

**Structure Decision**: el motor aparte de la página, y un archivo por banco. Así se agrega una pregunta sin
tocar nada más, y se arman miles de exámenes de prueba sin abrir un navegador.

## Complexity Tracking

Sin excepciones a la constitución.
