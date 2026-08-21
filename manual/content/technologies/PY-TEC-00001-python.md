# PY-TEC-00001 — Python

```json
{
  "id": "PY-TEC-00001",
  "type": "TECHNOLOGY",
  "category": "lenguaje",
  "canonical_name": "Python",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "proposito": "Lenguaje de propósito general de alto nivel, diseñado para que el código sea legible; usado en scripting, backend web, ciencia de datos, automatización, entre otros.",
  "categoria_tecnologia": "lenguaje",
  "mantenedor": "Python Software Foundation",
  "versiones": [
    { "version": "Python 3", "estado": "actual", "fecha": null }
  ],
  "relations": [
    { "type": "contiene", "target": "PY-CON-00001" },
    { "type": "alternativa_a", "target": "JS-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Python es un lenguaje de programación interpretado, orientado a objetos, de alto nivel, con semántica dinámica.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00022",
        "excerpt": "\"Python is an interpreted, object-oriented, high-level programming language with dynamic semantics.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Legibilidad y productividad sobre rendimiento bruto — código conciso
para scripting, backend, ciencia de datos, automatización.

## Ecosistema y mantenedor

Python Software Foundation.

## Conceptos clave

`PY-CON-00001` (definición de funciones con `def`).

## Relaciones

`alternativa_a` JavaScript: ambos son lenguajes dinámicos de alto nivel
usados en backend, sin relación de dependencia entre sí — alternativas
reales según el contexto del proyecto.

## Fuentes

`GRAL-SRC-00022` (python.org).
