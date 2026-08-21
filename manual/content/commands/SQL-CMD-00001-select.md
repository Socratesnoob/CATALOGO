# SQL-CMD-00001 — SELECT

```json
{
  "id": "SQL-CMD-00001",
  "type": "COMMAND",
  "canonical_name": "SELECT",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "herramienta": "SQL (documentado contra PostgreSQL)",
  "so": "multiplataforma",
  "sintaxis": "SELECT columna1, columna2 FROM tabla WHERE condicion;",
  "proposito": "Recuperar datos de una o más tablas: qué columnas devolver, de qué tabla(s), y con qué condiciones opcionales.",
  "parametros": [
    { "flag": "WHERE", "descripcion": "Filtra las filas devueltas según una condición." },
    { "flag": "LIMIT / OFFSET", "descripcion": "Devuelve solo un subconjunto de las filas resultantes." },
    { "flag": "ORDER BY", "descripcion": "Ordena el resultado por una o más columnas." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "SQL-TEC-00001" },
    { "type": "relacionado_con", "target": "SQL-CON-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Una sentencia SELECT recupera datos de una tabla: se divide en una lista de selección (columnas a devolver), una lista de tablas (de dónde recuperar los datos), y una calificación opcional (restricciones, p. ej. WHERE).",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00027",
        "excerpt": "\"An SQL SELECT statement is used to retrieve data from a table, divided into a select list (the part that lists the columns to be returned), a table list (the part that lists the tables from which to retrieve the data), and an optional qualification (the part that specifies any restrictions).\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Consultar datos existentes en una o más tablas.

## Sintaxis

```sql
SELECT nombre, email FROM usuarios WHERE activo = true ORDER BY nombre LIMIT 10;
```

## Ejemplo

```sql
SELECT * FROM productos;              -- todas las columnas, todas las filas
SELECT nombre FROM productos WHERE precio > 100;  -- filtrado
```

## Resultado esperado

Un conjunto de filas (result set) con las columnas pedidas, filtradas y
ordenadas según las cláusulas usadas.

## Relacionados

`SQL-CON-00001` (clave primaria) — suele usarse en la condición `WHERE`
para buscar una fila específica de forma eficiente.
