# CATALOGO — guía para Claude Code

Este repositorio contiene **dos proyectos independientes y sin relación
temática entre sí**:

1. **`server/` + `public/`** — prototipo de e-commerce de cosméticos
   ("Killa"). Ver `README.md` de la raíz para su arquitectura, puesta en
   marcha y convenciones.
2. **`manual/`** — Manual Maestro Funcional de Desarrollo, Tecnología e
   Inteligencia Artificial: una base de conocimiento técnica, en
   **Fase 0 (arquitectura)**. Ver `manual/README.md` como punto de
   entrada; `manual/FASE-0-INFORME.md` para el estado completo.

No mezclar código ni convenciones entre ambos: son independientes por
diseño (ver `manual/README.md §"Por qué vive aquí, separado de la app"`).

## La única regla dura de `manual/`

- **Nunca editar a mano nada bajo `manual/indices/generated/`** — se
  regenera con `node manual/tools/validate.mjs`.
- **Nunca reutilizar un ID retirado de `manual/registry/ids.ndjson`** —
  es un ledger append-only; solo se añaden líneas, nunca se editan.

El resto del procedimiento para trabajar en `manual/` (cómo añadir una
entrada, cómo clasificar una afirmación, cómo citar una fuente) vive en
la skill `.claude/skills/manual-nueva-entrada/SKILL.md`, no aquí —
deliberado, para mantener este archivo corto y permanente (ver
`manual/ARCHITECTURE.md §6`).
