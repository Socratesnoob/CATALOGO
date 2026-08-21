# HTML-CON-00002 — DOCTYPE

```json
{
  "id": "HTML-CON-00002",
  "type": "CONCEPT",
  "category": "html-fundamentos",
  "canonical_name": "DOCTYPE",
  "aliases": ["doctype", "<!DOCTYPE html>"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "La primera línea de un documento HTML, que le dice al navegador que use las reglas modernas y no un modo de compatibilidad antiguo.",
  "definicion_tecnica": "Declaración obligatoria (`<!doctype html>`) al inicio de un documento HTML cuyo único propósito es evitar que el navegador entre en 'quirks mode' (modo de compatibilidad con comportamientos no estándar de navegadores antiguos), asegurando que siga las especificaciones vigentes.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "HTML-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "HTML-PRC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "El único propósito del doctype es evitar que el navegador entre en 'quirks mode', asegurando que siga las especificaciones vigentes en vez de un modo de renderizado incompatible con ellas.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00009",
        "excerpt": "\"The doctype's sole purpose is to prevent a browser from switching into so-called 'quirks mode' when rendering a document; it ensures that the browser makes a best-effort attempt at following the relevant specifications, rather than using a different rendering mode that is incompatible with some specifications.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

La primera línea de un documento HTML, que le dice al navegador que use
las reglas modernas y no un modo de compatibilidad antiguo.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```html
<!doctype html>
```

## Ejemplo mínimo

```html
<!doctype html>
<html><head><title>x</title></head><body></body></html>
```

## Cuándo usar

Siempre, como primera línea de todo documento HTML — no hay razón
práctica para omitirlo.

## Cuándo no usar

No aplica: no hay un caso legítimo de "no usar doctype" en HTML moderno.

## Prerequisitos

Ninguno.
