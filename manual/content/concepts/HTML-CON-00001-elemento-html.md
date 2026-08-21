# HTML-CON-00001 — Elemento HTML

```json
{
  "id": "HTML-CON-00001",
  "type": "CONCEPT",
  "category": "html-fundamentos",
  "canonical_name": "Elemento HTML",
  "aliases": ["etiqueta HTML (uso coloquial)", "HTML element"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Un bloque de contenido de una página web, marcado con etiquetas para que el navegador sepa qué es.",
  "definicion_tecnica": "Componente fundamental de un documento HTML, delimitado por una etiqueta de apertura y una de cierre (`<nombre> ... </nombre>`), donde la etiqueta de apertura puede incluir atributos; el conjunto de elementos de un documento forma un árbol.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "HTML-TEC-00001" },
    { "type": "relacionado_con", "target": "HTML-VOC-00001" },
    { "type": "relacionado_con", "target": "HTML-CON-00003" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Un elemento HTML queda delimitado por 'etiquetas' (tags): el nombre del elemento entre < y >; incluye etiqueta de apertura, contenido y etiqueta de cierre, y la etiqueta de apertura puede incluir atributos.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00008",
        "excerpt": "\"An HTML element is set off from other text in a document by 'tags', which consist of the element name surrounded by < and >. An HTML element includes an opening tag, content, and a closing tag, where the opening tag may also include attributes.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Un bloque de contenido de una página web, marcado con etiquetas para que
el navegador sepa qué es.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```html
<p>Este es un párrafo.</p>
<img src="foto.jpg" alt="descripción">  <!-- elemento sin cierre, con atributos -->
```

## Ejemplo mínimo

```html
<p>Hola mundo</p>
```

## Explicación

`<p>` es la etiqueta de apertura, `Hola mundo` es el contenido, `</p>`
es la etiqueta de cierre. Juntos forman el elemento.

## Prerequisitos

Ninguno — es el concepto de entrada a HTML.

## Vocabulario relacionado

`HTML-VOC-00001` ("etiqueta").

## Siguiente concepto

`HTML-CON-00003` (atributos) o `HTML-CON-00004` (estructura básica de un
documento).

## Referencia rápida

Elemento = etiqueta de apertura + contenido + etiqueta de cierre (salvo
elementos vacíos como `<img>`, que no tienen cierre ni contenido).
