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
    { "type": "relacionado_con", "target": "GRAL-CMP-00001" }
  ],
  "claims": []
}
```

## Descripción

Exponer datos/funcionalidad a través de endpoints HTTP.

## Qué se necesita

- Un lenguaje/runtime de backend (p. ej. Node.js, Python) — no
  documentado como `TECHNOLOGY` en este Fase 0.
- Entender qué es una API — pendiente como `CONCEPT` en la siguiente
  ronda de contenido (fuera de alcance de Fase 0).
- Control de versiones (`GIT-TEC-00001`) para el propio código de la API.

## Prerequisitos

Conceptos de HTTP (métodos, códigos de estado) — no documentados como
entidad en este Fase 0; se señala explícitamente como omisión pendiente,
no se rellena con contenido superficial solo para "completar".

## Decisiones típicas al perseguir este objetivo

`GRAL-CMP-00001` no es una decisión sobre tecnología de API en sí (es
Git vs GitHub) — se enlaza aquí solo como ejemplo de que un OBJECTIVE
puede apuntar a COMPARISON/DECISION relevantes; en una ronda de contenido
real este objetivo enlazaría a una comparación de frameworks de backend.

## Nota de alcance

Esta entrada es deliberadamente incompleta en sus relaciones hacia
tecnologías y procedimientos reales de creación de una API — completar
eso pertenece a la redacción de contenido (fuera de Fase 0, ver encargo
§66). Se incluye para demostrar la forma del tipo `OBJECTIVE`, no como
guía funcional todavía.
