# manual/tools/

## `validate.mjs`

Sin dependencias npm — solo módulos core de Node (`fs`, `path`, `url`).
La extensión `.mjs` hace que Node lo trate como ES module sin importar el
campo `"type"` de `package.json` — no requiere configuración adicional.

```bash
node manual/tools/validate.mjs                     # valida todo + regenera índices
node manual/tools/validate.mjs --next-id CSS CON     # siguiente ID libre para CSS-CON
node manual/tools/validate.mjs --impact GRAL-SRC-00001  # qué cita/enlaza a ese ID
```

Código de salida `0` = sin errores (las advertencias no bloquean).
Código `1` = hay al menos un error estructural o semántico.

Qué valida, en orden — ver `QUALITY.md §6` para el porqué de cada capa:

1. **Estructural**: bloque ` ```json ` presente y parseable; campos
   obligatorios por tipo (`schema/types.json`); formato de ID.
2. **Semántica**: el ID está en `registry/ids.ndjson`; el tipo declarado
   coincide con el registrado; toda relación usa un tipo del vocabulario
   cerrado (`schema/relations.json`) y apunta a un ID que existe; no hay
   IDs duplicados.
3. **Factual (parcial — automatizable)**: todo claim `confiabilidad:
   VERIFICADO` tiene `evidence.source_id` resoluble a una entidad
   `SOURCE` real, y no es `kind: OPINION/INFERENCIA` ni
   `method: conocimiento_general_pendiente_de_verificacion`. Lo que el
   validador **no puede** comprobar automáticamente: que la fuente citada
   realmente diga lo que el claim afirma — eso requiere lectura humana
   (o de un agente) del contenido real de la fuente.

También reporta, como advertencias (no bloquean):

- Entidades huérfanas (sin relaciones entrantes ni salientes).
- Posibles duplicados (mismo `canonical_name` + `type`).
- `next_review_at` vencido en una entrada `PUBLICADO`.

Y regenera `manual/indices/generated/` — nunca editar esos archivos a
mano; se sobrescriben en cada corrida.
