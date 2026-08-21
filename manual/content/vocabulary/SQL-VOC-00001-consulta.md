# SQL-VOC-00001 — consulta (query)

```json
{
  "id": "SQL-VOC-00001",
  "type": "VOCABULARY",
  "canonical_name": "consulta",
  "aliases": ["query"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "Una pregunta que le hacés a la base de datos, escrita en SQL.",
  "definicion_tecnica": "Sentencia SQL (típicamente `SELECT`, aunque el término se usa a veces de forma más amplia para incluir `INSERT`/`UPDATE`/`DELETE`) enviada al motor de base de datos, que la interpreta y devuelve un resultado.",
  "traduccion": "query",
  "relations": [
    { "type": "relacionado_con", "target": "SQL-CMD-00001" }
  ],
  "claims": []
}
```

## Definición simple

Una pregunta que le hacés a la base de datos, escrita en SQL.

## Definición técnica

Ver bloque de metadatos.

## Ejemplo de uso

"Esa consulta tarda 2 segundos" = "esa sentencia SQL (típicamente un
`SELECT`) tarda 2 segundos en ejecutarse".

## Términos que suelen confundirse con este

En sentido estricto, "consulta" a veces se reserva solo para `SELECT`
(operaciones de lectura); en el habla cotidiana se extiende a cualquier
sentencia SQL, incluidas las de escritura.
