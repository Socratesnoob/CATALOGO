# JS-TEC-00001 — JavaScript

```json
{
  "id": "JS-TEC-00001",
  "type": "TECHNOLOGY",
  "category": "lenguaje",
  "canonical_name": "JavaScript",
  "aliases": ["JS", "ECMAScript (término del estándar)"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "proposito": "Lenguaje de programación para añadir comportamiento dinámico a páginas web (y, fuera del navegador, a entornos como Node.js): manipular el DOM, responder a eventos, hacer peticiones de red, etc.",
  "categoria_tecnologia": "lenguaje",
  "mantenedor": "Ecma International estandariza la especificación ECMAScript en la que se basa JavaScript.",
  "versiones": [],
  "relations": [
    { "type": "contiene", "target": "JS-CON-00001" },
    { "type": "contiene", "target": "JS-ERR-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "JavaScript es un lenguaje de programación interpretado (o compilado just-in-time), liviano, con funciones de primera clase; es dinámico, basado en prototipos, con recolección de basura, y soporta múltiples paradigmas (imperativo, funcional, orientado a objetos).",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00018",
        "excerpt": "\"JavaScript (JS) is a lightweight interpreted (or just-in-time compiled) programming language with first-class functions [...] a prototype-based, garbage-collected, dynamic language, supporting multiple paradigms such as imperative, functional, and object-oriented.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "ECMAScript es la especificación del lenguaje en la que se basa JavaScript; en la práctica, 'ECMAScript' y 'JavaScript' se usan como sinónimos, y Ecma International es responsable de estandarizar ECMAScript.",
      "kind": "ESTANDAR",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00019",
        "excerpt": "\"ECMAScript is a scripting language specification on which JavaScript is based [...] Ecma International is in charge of standardizing ECMAScript.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Dar comportamiento dinámico a páginas web y, fuera del navegador
(Node.js), servir como lenguaje de propósito general.

## Ecosistema y mantenedor

La especificación (ECMAScript) la estandariza Ecma International;
"JavaScript" y "ECMAScript" se usan como sinónimos en la práctica
(claim `c2`).

## Conceptos clave

`JS-CON-00001` (variables), `JS-CON-00002` (funciones).

## Errores

`JS-ERR-00001` (TypeError de propiedad indefinida) — ejemplo de error
documentado en Fase 0.
