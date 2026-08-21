# HTML-CON-00004 — Estructura básica de un documento HTML

```json
{
  "id": "HTML-CON-00004",
  "type": "CONCEPT",
  "category": "html-fundamentos",
  "canonical_name": "Estructura básica de un documento HTML",
  "aliases": ["html/head/body", "esqueleto HTML"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "El esqueleto mínimo que necesita todo documento HTML: doctype, elemento raíz, cabecera con metadatos, y cuerpo con el contenido visible.",
  "definicion_tecnica": "Todo documento HTML válido comienza con la declaración `<!doctype html>`, seguida del elemento raíz `<html>`, que contiene exactamente dos hijos principales: `<head>` (metadatos no visibles: título, enlaces a hojas de estilo/scripts) y `<body>` (todo el contenido que se renderiza en la página).",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "HTML-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "HTML-PRC-00001" },
    { "type": "relacionado_con", "target": "HTML-CON-00002" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "El elemento <html> es la raíz del documento y contiene a <head> (contenedor de metadatos: título, enlaces a hojas de estilo y scripts, no visible directamente en la página) y <body> (todo el contenido que se muestra en la página).",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00014",
        "excerpt": "\"The <html> element is the root element for an HTML document [...] The <head> element is a container for metadata about an HTML document, such as the title of the page, links to stylesheets and scripts [...] The <body> element contains all the content that displays on the page\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

El esqueleto mínimo que necesita todo documento HTML: doctype, elemento
raíz, cabecera con metadatos, y cuerpo con el contenido visible.

## Definición técnica

Ver bloque de metadatos.

## Ejemplo mínimo

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Mi página</title>
</head>
<body>
  <p>Este es el contenido visible.</p>
</body>
</html>
```

## Prerequisitos

`HTML-CON-00002` (DOCTYPE).

## Siguiente concepto

`HTML-CON-00005` (elementos semánticos de sección) — cómo organizar lo
que va dentro de `<body>`.

## Referencia rápida

`doctype` → `<html>` → (`<head>` + `<body>`). Ver `HTML-PRC-00001` para
el procedimiento paso a paso.
