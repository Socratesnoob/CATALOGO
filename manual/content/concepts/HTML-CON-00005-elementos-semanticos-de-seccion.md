# HTML-CON-00005 — Elementos semánticos de sección

```json
{
  "id": "HTML-CON-00005",
  "type": "CONCEPT",
  "category": "html-fundamentos",
  "canonical_name": "Elementos semánticos de sección",
  "aliases": ["semantic HTML", "header, nav, main, article, section, footer"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Etiquetas que describen para qué sirve cada parte de una página (menú, contenido principal, pie) en vez de usar <div> genéricos para todo.",
  "definicion_tecnica": "Conjunto de elementos HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) que comunican el rol estructural de cada bloque de contenido al navegador, a herramientas de accesibilidad y a buscadores, en vez de depender únicamente de `<div>` sin significado propio.",
  "nivel": 2,
  "relations": [
    { "type": "pertenece_a", "target": "HTML-TEC-00001" },
    { "type": "prerequisito_recomendado_de", "target": "HTML-PRC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "<nav> representa una sección de la página cuyo propósito es proveer enlaces de navegación, dentro del propio documento o hacia otros documentos.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00011",
        "excerpt": "\"represents a section of a page whose purpose is to provide navigation links, either within the current document or to other documents.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "<section> representa una sección genérica independiente de un documento que no tiene un elemento semántico más específico para representarla; las secciones normalmente deberían llevar un encabezado.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00012",
        "excerpt": "\"represents a generic standalone section of a document, which doesn't have a more specific semantic element to represent it. Sections should always have a heading, with very few exceptions.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c3",
      "text": "<header>, <main>, <article> y <footer> tienen roles semánticos específicos (introducción/navegación de una sección; contenido principal único de la página; contenido autocontenido tipo publicación; pie de página/sección respectivamente).",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "La búsqueda devolvió una síntesis agregada de varias fuentes de terceros para estos 4 elementos, sin una cita textual individual verificada contra la página MDN específica de cada uno en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Etiquetas que describen para qué sirve cada parte de una página (menú,
contenido principal, pie) en vez de usar `<div>` genéricos para todo.

## Definición técnica

Ver bloque de metadatos.

## Cuándo usar

Al estructurar el `<body>` de una página: preferir estos elementos sobre
`<div>` cuando el rol del bloque coincide con uno de ellos — mejora
accesibilidad y SEO sin costo adicional.

## Cuándo no usar

Cuando el bloque no tiene ningún rol semántico específico (agrupar solo
por estilo): ahí sí corresponde `<div>`.

## Ejemplo mínimo

```html
<header><h1>Mi sitio</h1></header>
<nav><a href="/">Inicio</a></nav>
<main>
  <article><h2>Un post</h2><p>Contenido...</p></article>
</main>
<footer><p>&copy; 2026</p></footer>
```

## Prerequisitos

`HTML-CON-00001` (elemento HTML), `HTML-CON-00004` (estructura básica).

## Referencia rápida

`<nav>` y `<section>` verificados contra MDN en esta ronda (claims `c1`,
`c2`); `<header>`/`<main>`/`<article>`/`<footer>` descritos con
conocimiento general, pendientes de verificación individual (claim
`c3`) — no se presenta como más certero de lo que es.
