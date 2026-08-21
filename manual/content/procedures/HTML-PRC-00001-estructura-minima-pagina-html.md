# HTML-PRC-00001 — Cómo crear la estructura mínima de una página HTML

```json
{
  "id": "HTML-PRC-00001",
  "type": "PROCEDURE",
  "canonical_name": "Cómo crear la estructura mínima de una página HTML",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "pasos": [
    { "n": 1, "instruccion": "Declarar el doctype en la primera línea del archivo: `<!doctype html>` (HTML-CON-00002)." },
    { "n": 2, "instruccion": "Abrir el elemento raíz `<html>`, idealmente con el atributo `lang` (p. ej. `lang=\"es\"`)." },
    { "n": 3, "instruccion": "Dentro de `<html>`, abrir `<head>` y añadir como mínimo `<meta charset=\"utf-8\">` y `<title>`." },
    { "n": 4, "instruccion": "Cerrar `</head>` y abrir `<body>` con el contenido visible de la página." },
    { "n": 5, "instruccion": "Cerrar `</body>` y `</html>`." }
  ],
  "resultado_esperado": "Un archivo .html que un navegador puede abrir y renderizar en modo estándar (no quirks mode), con codificación de caracteres y título definidos.",
  "intenciones_busqueda": [
    "estructura básica html",
    "plantilla html vacía",
    "como empezar un archivo html",
    "html boilerplate"
  ],
  "relations": [
    { "type": "implementa", "target": "HTML-CON-00004" },
    { "type": "requiere", "target": "HTML-CON-00002" }
  ],
  "claims": []
}
```

## Cuándo usar este procedimiento

Al empezar cualquier página HTML desde cero.

## Prerequisitos

`HTML-CON-00002` (DOCTYPE), `HTML-CON-00004` (estructura básica).

## Pasos

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Título de la página</title>
</head>
<body>

</body>
</html>
```

## Resultado esperado

Ver bloque de metadatos.

## Problemas comunes al seguir estos pasos

Omitir `<meta charset="utf-8">` puede causar que caracteres con tilde o
`ñ` se vean mal si el archivo se guardó en UTF-8 pero el navegador
asume otra codificación.
