# GRAL-OBJ-00001 — Crear una API REST

```json
{
  "id": "GRAL-OBJ-00001",
  "type": "OBJECTIVE",
  "canonical_name": "Crear una API REST",
  "aliases": ["hacer un backend", "crear un API", "construir una API"],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "descripcion": "El usuario quiere exponer datos/funcionalidad de su aplicación a través de endpoints HTTP consumibles por otros programas (un frontend, otro servicio, un cliente externo).",
  "relations": [
    { "type": "requiere", "target": "GRAL-CON-00001" },
    { "type": "requiere", "target": "JS-TEC-00001" },
    { "type": "requiere", "target": "PY-TEC-00001" },
    { "type": "requiere", "target": "GIT-TEC-00001" },
    { "type": "relacionado_con", "target": "GRAL-CMP-00001" }
  ],
  "claims": []
}
```

## Descripción

Exponer datos/funcionalidad a través de endpoints HTTP.

## Qué se necesita

- Entender qué es una API — `GRAL-CON-00001`.
- Un lenguaje/runtime de backend: `JS-TEC-00001` (Node.js) o
  `PY-TEC-00001` (Python) son dos alternativas reales — ver
  `alternativa_a` en `PY-TEC-00001`, sin ganador universal.
- Control de versiones (`GIT-TEC-00001`) para el propio código de la API.

## Prerequisitos

Conceptos de HTTP (métodos, códigos de estado) — **todavía no
documentados como entidad**; se señala explícitamente como omisión
pendiente, no se rellena con contenido superficial solo para
"completar" (regla de veracidad, encargo §4).

## Decisiones típicas al perseguir este objetivo

`GRAL-CMP-00001` (Git vs GitHub) se enlaza aquí porque todo proyecto de
API necesita control de versiones y, casi siempre, un lugar donde
alojarlo — no es una comparación de frameworks de backend (esa
comparación, p. ej. Express vs FastAPI, no está documentada todavía).

## Nota de alcance

Esta entrada fue completada en la Fase 6 (tras construir Git/JS/Python
en las Fases 1-5) con relaciones reales hacia tecnologías existentes.
Sigue faltando: conceptos de HTTP, comparación de frameworks de
backend concretos, y un procedimiento paso a paso — no se rellenan
ahora para no simular una completitud que no existe (control de
omisiones, encargo §39).
