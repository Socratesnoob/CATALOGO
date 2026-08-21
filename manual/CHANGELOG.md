# Changelog — infraestructura del Manual Maestro

Registra cambios a la **arquitectura** del Manual (esquemas, validador,
plantillas, documentos de gobierno). Los cambios a entradas de contenido
individuales se rastrean vía `git log` sobre `manual/content/` y los
campos `updated_at`/`last_verified_at` de cada entrada — no se duplican
aquí (evitar la redundancia que señala `ONTOLOGY.md §5`).

## 2026-08-21 — Fase 0: arquitectura inicial

- Creada la ontología de 12 tipos de entidad, vocabulario cerrado de
  relaciones, sistema de IDs con registro append-only, y los 5 estados de
  confiabilidad + ciclo de vida de 7 pasos + 4 niveles de volatilidad.
- Creado `tools/validate.mjs` (validación estructural, semántica y
  factual parcial + generación de índices), sin dependencias npm nuevas.
- Creadas 12 plantillas (una por tipo de entidad) y 14 entradas de
  ejemplo (13 entidades + 2 fuentes) que ejercitan cada tipo y cada
  estado de confiabilidad relevante, incluyendo 2 claims verificados
  contra fuente real (MDN, git-scm.com) y varios deliberadamente
  `REQUIERE_VERIFICACION` para demostrar que el sistema no auto-certifica
  contenido.
- Validador corrido exitosamente contra el corpus de ejemplo: 0 errores,
  3 advertencias (huérfanos esperables en un corpus de 13 entradas). Ver
  `FASE-0-INFORME.md` para el informe completo, incluida la
  auto-auditoría.
- Decisión formal de arquitectura física (Markdown + JSON embebido)
  registrada como `MANUAL-DEC-00001`.
