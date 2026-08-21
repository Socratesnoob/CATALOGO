# CSS-CON-00004 — Cascada y especificidad

```json
{
  "id": "CSS-CON-00004",
  "type": "CONCEPT",
  "category": "css-fundamentos",
  "canonical_name": "Cascada y especificidad",
  "aliases": ["CSS cascade", "specificity", "especificidad"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "El sistema de reglas que usa el navegador para decidir qué estilo gana cuando dos reglas CSS distintas aplican al mismo elemento.",
  "definicion_tecnica": "La especificidad es el peso que el navegador usa dentro del algoritmo de cascada para determinar qué declaración CSS es la más relevante para un elemento, tras haber considerado primero el origen de la cascada y la importancia (`!important`); a igual especificidad, gana la última regla declarada en el orden del código fuente.",
  "nivel": 2,
  "relations": [
    { "type": "pertenece_a", "target": "CSS-TEC-00001" },
    { "type": "prerequisito_recomendado_de", "target": "CSS-PRB-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "La especificidad es el peso que el navegador usa en el algoritmo de cascada para determinar qué declaración CSS es la más relevante para un elemento; se considera después del origen de la cascada y la importancia, no antes.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00017",
        "excerpt": "\"Specificity is the weight that browsers use in the cascade algorithm to determine the CSS declaration that is the most relevant to an element [...] Browsers consider specificity after determining cascade origin and importance.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "Cuando dos selectores en el mismo origen/capa tienen la misma especificidad, el orden en el código fuente decide: la última regla declarada gana.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00017",
        "excerpt": "\"If scope proximity is also the same for both selectors, source order then comes into play. When all else is equal, the last selector wins.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

El sistema de reglas que usa el navegador para decidir qué estilo gana
cuando dos reglas CSS distintas aplican al mismo elemento.

## Definición técnica

Ver bloque de metadatos.

## Cuándo usar

No es algo que se "use" deliberadamente — es el mecanismo que siempre
está activo; conviene entenderlo para depurar por qué un estilo "no se
aplica" (`CSS-PRB-00001` suele tener esta causa).

## Ejemplo mínimo

```css
p { color: blue; }
p { color: red; }   /* gana esta: mismo selector, declarada después */
```

## Prerequisitos

`CSS-CON-00002` (selectores).

## Problemas relacionados

`CSS-PRB-00001` ("no puedo centrar un elemento") puede tener como causa
real un conflicto de especificidad, no solo la ausencia de
`display: flex`.
