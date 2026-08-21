# CSS-CON-00002 — Selectores CSS

```json
{
  "id": "CSS-CON-00002",
  "type": "CONCEPT",
  "category": "css-fundamentos",
  "canonical_name": "Selectores CSS",
  "aliases": ["CSS selectors"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "La parte de una regla CSS que dice a qué elementos de la página se le aplica el estilo.",
  "definicion_tecnica": "Patrón que describe qué elementos de un documento coinciden con una regla CSS; los elementos coincidentes reciben el estilo especificado en esa regla. Existen selectores simples (tipo, clase, ID), de atributo, pseudo-clases y pseudo-elementos, combinables entre sí.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "CSS-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "CSS-CON-00004" },
    { "type": "relacionado_con", "target": "CSS-VOC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Un selector CSS es la parte de una regla CSS que describe qué elementos de un documento coinciden con ella; los elementos que coinciden reciben el estilo especificado en la regla.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00015",
        "excerpt": "\"a CSS selector is the part of a CSS rule that describes what elements in a document the rule will match. The matching elements will have the rule's specified style applied to them.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

La parte de una regla CSS que dice a qué elementos de la página se le
aplica el estilo.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```css
p { color: red; }          /* selector de tipo */
.destacado { color: red; } /* selector de clase */
#principal { color: red; } /* selector de ID */
```

## Ejemplo mínimo

```css
p { color: blue; }
```

## Prerequisitos

`HTML-CON-00001` (elemento HTML) — un selector siempre apunta a
elementos de un documento HTML.

## Siguiente concepto

`CSS-CON-00004` (cascada y especificidad) — qué pasa cuando varios
selectores compiten por el mismo elemento.
