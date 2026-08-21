# HTML-CON-00003 — Atributos HTML

```json
{
  "id": "HTML-CON-00003",
  "type": "CONCEPT",
  "category": "html-fundamentos",
  "canonical_name": "Atributos HTML",
  "aliases": ["HTML attributes"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Información extra que se añade a una etiqueta de apertura para configurar ese elemento en particular.",
  "definicion_tecnica": "Pares nombre-valor (`nombre=\"valor\"`) escritos dentro de la etiqueta de apertura de un elemento, después de su nombre; el valor va entre comillas simples o dobles, salvo en atributos booleanos, donde la sola presencia del nombre implica un valor verdadero.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "HTML-TEC-00001" },
    { "type": "parte_de", "target": "HTML-CON-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Los atributos HTML son pares nombre-valor separados por '=', escritos dentro de la etiqueta de apertura de un elemento; los valores de atributos booleanos pueden omitirse, donde la sola presencia del atributo implica un estado verdadero.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00010",
        "excerpt": "\"HTML attributes generally appear as name–value pairs, separated by =, and are written within the start tag of an element, after the element's name [...] values can be omitted for boolean attributes, where mere presence implies a true state (e.g., <input disabled>).\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Información extra que se añade a una etiqueta de apertura para
configurar ese elemento en particular.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```html
<elemento atributo="valor">contenido</elemento>
<input disabled>  <!-- atributo booleano, sin valor -->
```

## Ejemplo mínimo

```html
<a href="https://ejemplo.com">enlace</a>
```

## Ejemplo práctico

```html
<img src="foto.jpg" alt="Descripción de la foto" width="300">
```

## Prerequisitos

`HTML-CON-00001` (elemento HTML).

## Referencia rápida

`nombre="valor"` dentro de la etiqueta de apertura; algunos atributos
(booleanos) no llevan valor.
