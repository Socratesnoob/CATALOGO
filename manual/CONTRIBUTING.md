# Cómo añadir o actualizar una entrada

## Añadir una entrada nueva

1. **Elegir el tipo** (`ONTOLOGY.md §1`) y confirmar que realmente
   necesita ser una entidad nueva — buscar primero si ya existe algo
   parecido (`Grep` sobre `manual/content/`), para no duplicar
   (`ONTOLOGY.md §5`, `QUALITY.md`).
2. **Pedir el ID**: `node manual/tools/validate.mjs --next-id <DOMINIO> <TIPO>`.
   Si el dominio es nuevo, añadirlo primero a `registry/domains.json` y
   registrar el ID en `registry/ids.ndjson` (línea nueva, nunca editar
   una existente — `registry/README.md`).
3. **Copiar la plantilla** correspondiente de `templates/` a
   `content/<carpeta>/<ID>-<slug>.md`.
4. **Redactar**, siguiendo la plantilla. Cada afirmación factual va como
   un `claim` separado con su propio `kind` y `confiabilidad` — no
   mezclar varias afirmaciones en un solo claim (`QUALITY.md §1`).
5. **Clasificar cada claim** honestamente: si no se verificó contra una
   fuente primaria en esta sesión, `confiabilidad: REQUIERE_VERIFICACION`
   y `evidence.method:
   conocimiento_general_pendiente_de_verificacion` — nunca forzar
   `VERIFICADO` para "que se vea completo" (regla de veracidad, encargo
   §4). El validador lo rechaza de todas formas.
6. **Citar fuente** cuando se verifique de verdad: crear o reutilizar una
   entidad `SOURCE`, y enlazarla desde `claims[].evidence.source_id`
   (`SOURCES.md`).
7. **Declarar relaciones** hacia entidades existentes — usar el
   vocabulario cerrado de `schema/relations.json`. No hace falta declarar
   la relación inversa a mano; se deriva (`indices/generated/relations-inversas.json`).
8. **Validar**: `node manual/tools/validate.mjs`. Corregir todo error
   antes de continuar; revisar las advertencias (huérfanos, duplicados,
   revisión vencida) con criterio.
9. **Commit**, con el ID en el mensaje.

## Actualizar una entrada existente

- El ID nunca cambia, aunque cambie el nombre canónico o el contenido.
- Actualizar `updated_at`; si se reverificó un claim, actualizar también
  `last_verified_at` y `next_review_at` de ese claim/entidad.
- Si la actualización contradice contenido anterior en **otra** entrada,
  clasificar primero si es `CONTRADICCION_REAL` o una
  `DIFERENCIA_POR_*` (`QUALITY.md §5`) antes de tocar la otra entrada.
- Si la entidad queda obsoleta: `status: DEPRECATED` +
  `relations: reemplazado_por` — no se borra el archivo ni se reutiliza
  el ID.

## Qué NO hacer nunca

- No editar a mano nada bajo `indices/generated/`.
- No reutilizar un ID retirado.
- No inventar un alias para que una búsqueda "encuentre" una entrada —
  usar `intenciones_busqueda[]` en su lugar (`ONTOLOGY.md §3`).
- No declarar `confiabilidad: VERIFICADO` sin una `SOURCE` real citada.

## Primera mejora sugerida para cuando exista redacción real (fuera de Fase 0)

Un hook de Claude Code (`PostToolUse` tras editar algo en
`manual/content/`) que corra `validate.mjs` automáticamente y bloquee el
commit si hay errores — evaluado y descartado en Fase 0 por prematuro
(`ARCHITECTURE.md §6`), pero es la primera pieza de infraestructura a
añadir en cuanto haya varias personas/agentes redactando en paralelo.
