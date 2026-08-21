# Registro de IDs

`ids.ndjson` es el ledger append-only que hace cumplir "un ID nunca se
reutiliza" (`ONTOLOGY.md §6`). Reglas:

- **Nunca editar una línea existente.** Solo añadir líneas nuevas al
  final.
- Cada línea es un objeto JSON independiente (formato
  [NDJSON](https://github.com/ndjson/ndjson-spec)):
  `{"id": "...", "type": "...", "domain": "...", "created_at": "...", "status": "ACTIVO"}`
- Para retirar un ID sin reutilizarlo: añadir una línea nueva con el mismo
  `id` y `status` distinto (`ARCHIVADO`, `FUSIONADO_EN:<ID-destino>`,
  `RECHAZADO`) — el validador toma siempre la última línea de cada `id`
  como su estado vigente.
- `domains.json` registra los dominios en uso la primera vez que se
  emplean — no es una lista cerrada de antemano (`ONTOLOGY.md §6`).

`tools/validate.mjs` es quien asigna el siguiente número disponible de un
`DOMINIO-TIPO` dado (`node manual/tools/validate.mjs --next-id CSS CON`);
no se asignan IDs a mano para evitar colisiones por número repetido.
