# HTML-VOC-00001 — etiqueta (tag)

```json
{
  "id": "HTML-VOC-00001",
  "type": "VOCABULARY",
  "canonical_name": "etiqueta",
  "aliases": ["tag"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "El texto entre < y > que marca dónde empieza o termina un elemento.",
  "definicion_tecnica": "Marcador textual (`<nombre>` de apertura, `</nombre>` de cierre) que delimita un elemento HTML; una etiqueta no es lo mismo que un elemento — el elemento es la unidad completa (apertura + contenido + cierre), la etiqueta es solo el marcador.",
  "traduccion": "tag",
  "relations": [
    { "type": "relacionado_con", "target": "HTML-CON-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Una etiqueta (tag) consiste en el nombre del elemento rodeado por los caracteres < y >.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00008",
        "excerpt": "\"tags\", which consist of the element name surrounded by < and >",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

El texto entre `<` y `>` que marca dónde empieza o termina un elemento.

## Definición técnica

Ver bloque de metadatos.

## Ejemplo de uso

En `<p>Hola</p>`, `<p>` y `</p>` son las etiquetas; `<p>Hola</p>`
completo es el elemento.

## Términos que suelen confundirse con este

**"elemento"** (`HTML-CON-00001`) — en el habla cotidiana se usan como
sinónimos ("la etiqueta `<div>`" para referirse al elemento completo),
pero técnicamente la etiqueta es solo el marcador, no la unidad
completa con su contenido.
