# HTML-TEC-00001 — HTML

```json
{
  "id": "HTML-TEC-00001",
  "type": "TECHNOLOGY",
  "category": "estandar",
  "canonical_name": "HTML",
  "aliases": ["HyperText Markup Language", "HTML5"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "proposito": "Describir la estructura y el significado (semántica) del contenido de una página web: qué es cada parte (encabezado, párrafo, enlace, imagen), no cómo se ve.",
  "categoria_tecnologia": "estandar",
  "mantenedor": "WHATWG (Web Hypertext Application Technology Working Group)",
  "versiones": [
    { "version": "HTML Living Standard", "estado": "actual", "fecha": null }
  ],
  "relations": [
    { "type": "contiene", "target": "HTML-CON-00001" },
    { "type": "compatible_con", "target": "CSS-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "La especificación actual de HTML es el 'HTML Living Standard', mantenido por WHATWG.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00013",
        "excerpt": "\"The current specification is known as the HTML Living Standard [...] maintained by the Web Hypertext Application Technology Working Group (WHATWG).\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "HTML define el significado y la estructura del contenido web; es el bloque de construcción más básico de la Web.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00008",
        "excerpt": "\"HTML (HyperText Markup Language) is the most basic building block of the Web. It defines the meaning and structure of web content.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Estructurar y dar significado al contenido, no su presentación visual
(eso es responsabilidad de CSS, `CSS-TEC-00001`).

## Ecosistema y mantenedor

WHATWG mantiene el HTML Living Standard (claim `c1`); históricamente
también hubo una relación con el W3C, no verificada en detalle en esta
ronda (ver nota de acceso en `GRAL-SRC-00013`).

## Conceptos clave

Ver `HTML-CON-00001` (elemento), `HTML-CON-00002` (DOCTYPE),
`HTML-CON-00003` (atributos), `HTML-CON-00004` (estructura básica),
`HTML-CON-00005` (elementos semánticos de sección).

## Relaciones

`compatible_con` CSS: HTML y CSS se usan juntos de forma estándar
(estructura + presentación), sin ser la misma tecnología.

## Fuentes

`GRAL-SRC-00008` (MDN), `GRAL-SRC-00013` (WHATWG HTML Standard).
