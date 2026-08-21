# SQL-CON-00001 — Clave primaria (primary key)

```json
{
  "id": "SQL-CON-00001",
  "type": "CONCEPT",
  "category": "sql-fundamentos",
  "canonical_name": "Clave primaria",
  "aliases": ["primary key", "PK"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "La columna (o combinación de columnas) que identifica de forma única a cada fila de una tabla.",
  "definicion_tecnica": "Restricción que combina 'not null' y 'unique': indica que una columna (o grupo de columnas) sirve como identificador único de las filas de una tabla. Una tabla puede tener como máximo una clave primaria, y el motor suele crear automáticamente un índice sobre ella.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "SQL-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Una clave primaria indica que una columna (o grupo de columnas) sirve como identificador único de las filas de una tabla; combina una restricción 'not null' con una restricción 'unique', y una tabla puede tener como máximo una.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00028",
        "excerpt": "\"A primary key indicates that a column or group of columns can be used as a unique identifier for rows in the table [...] A primary key constraint is the combination of a not-null constraint and a UNIQUE constraint [...] A table can have at most one primary key.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

La columna (o combinación de columnas) que identifica de forma única a
cada fila de una tabla.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL
);
```

## Ejemplo mínimo

```sql
SELECT * FROM usuarios WHERE id = 42;  -- búsqueda eficiente por PK
```

## Prerequisitos

Ninguno — es de los primeros conceptos al diseñar una tabla.

## Referencia rápida

`PRIMARY KEY` = `NOT NULL` + `UNIQUE`, como máximo una por tabla.
