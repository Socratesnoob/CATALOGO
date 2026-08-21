# CSS-CON-00001 — Flexbox

```json
{
  "id": "CSS-CON-00001",
  "type": "CONCEPT",
  "category": "css-layout-model",
  "canonical_name": "Flexbox",
  "aliases": ["CSS Flexible Box Layout", "flex layout", "display: flex"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Una forma de acomodar elementos en una fila o columna, dejando que crezcan o se encojan para llenar el espacio disponible.",
  "definicion_tecnica": "Modelo de layout CSS unidimensional (una fila o una columna a la vez) para distribuir espacio entre los elementos hijos de un contenedor y alinearlos, mediante un eje principal y un eje transversal.",
  "nivel": 2,
  "relations": [
    { "type": "pertenece_a", "target": "CSS-TEC-00001" },
    { "type": "relacionado_con", "target": "CSS-PRB-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Flexbox es un modelo de layout unidimensional (una fila o una columna a la vez), a diferencia de CSS Grid, que es bidimensional.",
      "kind": "ESTANDAR",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00001",
        "excerpt": "\"a one-dimensional layout model for distributing space between items [...] flexbox deals with layout in one dimension at a time — either as a row or as a column [...] contrasted with the two-dimensional model of CSS Grid Layout\".",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "Flexbox trabaja con dos ejes: el eje principal (definido por flex-direction) y el eje transversal, perpendicular a él.",
      "kind": "ESTANDAR",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00001",
        "excerpt": "\"you need to think in terms of two axes — the main axis and the cross axis. The main axis is defined by the flex-direction property, and the cross axis runs perpendicular to it.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Una forma de acomodar elementos en una fila o columna, dejando que crezcan
o se encojan para llenar el espacio disponible.

## Definición técnica

Modelo de layout CSS unidimensional (una fila o una columna a la vez, ver
claim `c1`) que distribuye espacio entre los hijos de un contenedor y los
alinea, usando un eje principal y un eje transversal (claim `c2`).

## Cuándo usar

Para distribuir o alinear elementos en **una** dirección: barras de
navegación, listas de tarjetas en fila, centrar contenido vertical y
horizontalmente dentro de un contenedor.

## Cuándo no usar

Para layouts que necesitan controlar filas **y** columnas a la vez de
forma coordinada (una grilla real) — ahí corresponde CSS Grid, que es
bidimensional (claim `c1`).

## Sintaxis

```css
.contenedor {
  display: flex;
  flex-direction: row; /* o column */
  justify-content: center; /* eje principal */
  align-items: center;     /* eje transversal */
}
```

## Ejemplo mínimo

```css
.centrado { display: flex; justify-content: center; align-items: center; }
```

## Ejemplo práctico

Ver `CSS-PRC-00001` — "Cómo centrar un elemento con Flexbox".

## Prerequisitos

Conocer selectores CSS básicos y el modelo de caja (`box model`) —
*(entidad `CSS-CON-00002` para el modelo de caja no existe todavía en
este Fase 0; se crearía en la siguiente entrada real).*

## Errores y problemas relacionados

`CSS-PRB-00001` — "No puedo centrar un elemento".

## Referencia rápida

`display: flex` en el contenedor + `justify-content` (eje principal) +
`align-items` (eje transversal) resuelve el 90% de los casos de
alineación simple.
