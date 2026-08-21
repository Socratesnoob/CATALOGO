# CSS-CON-00003 — Modelo de caja (box model)

```json
{
  "id": "CSS-CON-00003",
  "type": "CONCEPT",
  "category": "css-fundamentos",
  "canonical_name": "Modelo de caja",
  "aliases": ["box model", "CSS box model"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Cada elemento en una página es una caja rectangular con cuatro capas: contenido, relleno, borde y margen.",
  "definicion_tecnica": "Modelo por el cual todo elemento visible se representa como una caja compuesta por cuatro áreas anidadas: contenido (delimitado por el borde de contenido), padding (extiende el contenido), border (extiende el padding) y margin (extiende el border, separando la caja de sus vecinas).",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "CSS-TEC-00001" },
    { "type": "relacionado_con", "target": "CSS-CON-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Todo elemento visible es una caja compuesta por cuatro áreas anidadas: contenido, padding, border y margin; el padding rodea al contenido, el border rodea al padding, y el margin queda afuera del border.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00016",
        "excerpt": "\"Every box is composed of four parts (or areas) [...]: the content edge, padding edge, border edge, and margin edge [...] The padding is around the content, the border is around the padding, and the margin sits outside the border.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Cada elemento en una página es una caja rectangular con cuatro capas:
contenido, relleno, borde y margen.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```css
.caja {
  padding: 16px;
  border: 1px solid black;
  margin: 8px;
}
```

## Ejemplo mínimo

```css
div { padding: 10px; border: 2px solid red; margin: 5px; }
```

## Prerequisitos

Ninguno — junto con selectores, es de los primeros conceptos de CSS.

## Relacionados

`CSS-CON-00001` (Flexbox): Flexbox distribuye cajas ya formadas según
este modelo; no lo reemplaza.
