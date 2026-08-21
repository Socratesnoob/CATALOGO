# SQL-TEC-00001 — SQL

```json
{
  "id": "SQL-TEC-00001",
  "type": "TECHNOLOGY",
  "category": "estandar",
  "canonical_name": "SQL",
  "aliases": ["Structured Query Language"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "proposito": "Lenguaje estandarizado para definir, consultar y manipular datos en bases de datos relacionales.",
  "categoria_tecnologia": "estandar",
  "mantenedor": "ANSI / ISO (estándar ISO/IEC 9075); cada motor de base de datos (PostgreSQL, MySQL, SQL Server...) implementa un dialecto propio sobre esa base.",
  "versiones": [
    { "version": "ISO/IEC 9075:2023", "estado": "actual", "fecha": null }
  ],
  "relations": [
    { "type": "contiene", "target": "SQL-CMD-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "SQL está estandarizado (ANSI SQL / ISO-IEC 9075) para unificar cómo las bases de datos relacionales almacenan, recuperan y manipulan datos, con el objetivo de que la sintaxis básica sea compatible entre distintos motores de base de datos.",
      "kind": "ESTANDAR",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00026",
        "excerpt": "\"ANSI SQL is the standardized form of Structured Query Language developed to unify how relational databases store, retrieve, and manipulate data, establishing a common SQL syntax and behavior that is compatible across major database systems.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Consultar y manipular datos estructurados en tablas relacionales de
forma declarativa (decir *qué* datos se quieren, no *cómo* obtenerlos
paso a paso).

## Ecosistema y mantenedor

Estándar ANSI/ISO; cada motor (`PostgreSQL`, MySQL, SQL Server, SQLite...)
implementa un dialecto propio con extensiones y particularidades sobre
esa base común — ver nota de dialecto en
`schema/code-identification.json`.

## Comandos

`SQL-CMD-00001` (`SELECT`), documentado contra PostgreSQL
específicamente en esta ronda.

## Fuentes

`GRAL-SRC-00026` (ANSI).
