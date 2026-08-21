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

## 2026-08-21 — Fases 1-6: primer contenido real, autorizado explícitamente

El encargo original de Fase 0 instruye detenerse tras la arquitectura
("§71 REGLA DE DETENCIÓN ABSOLUTA") y no redactar contenido. El usuario
autorizó explícitamente continuar y encadenar fases de contenido sin
pausar a pedir aprobación en cada una ("quiero que los hagas todo, une
todas las fases y ejecuta según orden sin que yo esté aprobando y/o
desaprobando"). Se documenta aquí esa autorización, y se mantiene la
misma disciplina de veracidad de Fase 0 (ningún claim se marca
`VERIFICADO` sin fuente primaria real citada en la sesión).

- **Fase 1** — Fundamentos de Git: 8 comandos (init/status/add/push/
  pull/clone/branch/log), 3 conceptos, 2 términos de vocabulario, 1
  problema+procedimiento (conflicto de fusión), 1 comparación
  (merge vs rebase). 5 claims verificados contra git-scm.com.
- **Fase 2** — Fundamentos de HTML: nuevo dominio, tecnología HTML
  (WHATWG), 5 conceptos (elemento, DOCTYPE, atributos, estructura
  básica, elementos semánticos), 1 término, 1 procedimiento. Claims
  verificados contra MDN y WHATWG.
- **Fase 3** — Fundamentos de CSS: 3 conceptos nuevos (selectores, box
  model, cascada/especificidad), 1 término, 1 comparación (Grid vs
  Flexbox). Claims verificados contra MDN.
- **Fase 4** — Fundamentos de JavaScript: nuevo dominio, tecnología JS
  (especificación ECMAScript, estandarizada por Ecma International), 2
  conceptos (variables, funciones), 1 comparación (== vs ===). El
  error de ejemplo de Fase 0 (`JS-ERR-00001`) quedó enlazado a la
  tecnología.
- **Fase 5** — Fundamentos de Python: nuevo dominio, tecnología Python
  (python.org), 1 concepto (`def`), 1 comparación (list vs tuple).
- **Fase 6** — Cierre del objetivo `GRAL-OBJ-00001` ("crear una API
  REST"), dejado deliberadamente incompleto en Fase 0: se añadió el
  concepto transversal `GRAL-CON-00001` (API, MDN) y se completaron sus
  relaciones hacia Git/JS/Python reales.

Corpus tras Fase 6: 74 entradas, 0 errores de validación, 2 advertencias
de huérfanos (esperables — `MANUAL-DEC-00001` y `VSC-SHT-00001` no
tienen todavía contenido relacionado real). Cada fase se validó y
pusheó de forma independiente a `claude/manual-maestro-dev-ia-2rl2q3`
(PR #3).
