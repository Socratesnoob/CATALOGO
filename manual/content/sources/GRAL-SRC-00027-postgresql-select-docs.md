# GRAL-SRC-00027 — SELECT (PostgreSQL Documentation)

```json
{
  "id": "GRAL-SRC-00027",
  "type": "SOURCE",
  "url": "https://www.postgresql.org/docs/current/sql-select.html",
  "titulo": "PostgreSQL: Documentation: SELECT",
  "tipo": "documentacion_oficial",
  "autor_organizacion": "PostgreSQL Global Development Group",
  "version_documentada": "current (PostgreSQL 18 al momento de consulta)",
  "fecha_publicacion": null,
  "fecha_consulta": "2026-08-21",
  "estado": "ACTIVA",
  "autoridad": "primaria",
  "area": "SQL"
}
```

## Qué respalda

`SQL-CMD-00001#c1` — estructura de la sentencia `SELECT`.

## Notas de acceso

`WebFetch` directo bloqueado (ver `SOURCES.md §3`). Verificado vía
`WebSearch`: "An SQL SELECT statement is used to retrieve data from a
table, divided into a select list (the part that lists the columns to
be returned), a table list (the part that lists the tables from which
to retrieve the data), and an optional qualification (the part that
specifies any restrictions)." `evidence.method: busqueda_snippet`. Es
documentación de PostgreSQL específicamente, no del estándar SQL puro
— la sintaxis básica de `SELECT` es compartida entre dialectos, pero no
se verificó eso contra el estándar ANSI en esta sesión (ver
`schema/code-identification.json`, nota sobre ambigüedad de dialecto).
