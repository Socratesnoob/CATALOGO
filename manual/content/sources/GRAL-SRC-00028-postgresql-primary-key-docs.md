# GRAL-SRC-00028 — Constraints: Primary Keys (PostgreSQL Documentation)

```json
{
  "id": "GRAL-SRC-00028",
  "type": "SOURCE",
  "url": "https://www.postgresql.org/docs/current/ddl-constraints.html",
  "titulo": "PostgreSQL: Documentation: Constraints",
  "tipo": "documentacion_oficial",
  "autor_organizacion": "PostgreSQL Global Development Group",
  "version_documentada": "current",
  "fecha_publicacion": null,
  "fecha_consulta": "2026-08-21",
  "estado": "ACTIVA",
  "autoridad": "primaria",
  "area": "SQL"
}
```

## Qué respalda

`SQL-CON-00001#c1` — definición de clave primaria.

## Notas de acceso

`WebFetch` directo bloqueado (ver `SOURCES.md §3`). Verificado vía
`WebSearch`: "A primary key indicates that a column or group of columns
can be used as a unique identifier for rows in the table [...] A
primary key constraint is the combination of a not-null constraint and
a UNIQUE constraint." `evidence.method: busqueda_snippet`. Documentación
de PostgreSQL específicamente; el concepto general de clave primaria es
compartido entre dialectos SQL, no verificado contra el estándar ANSI
en esta sesión.
