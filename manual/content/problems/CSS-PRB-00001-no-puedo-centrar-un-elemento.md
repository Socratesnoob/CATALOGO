# CSS-PRB-00001 — No puedo centrar un elemento

```json
{
  "id": "CSS-PRB-00001",
  "type": "PROBLEM",
  "canonical_name": "No puedo centrar un elemento con CSS",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "descripcion": "El elemento no queda centrado horizontal y/o verticalmente dentro de su contenedor a pesar de intentar margin/padding/position.",
  "intenciones_busqueda": [
    "centrar div",
    "centrar div vertical y horizontalmente",
    "por qué no se centra mi elemento",
    "centrar contenido css"
  ],
  "relations": [
    { "type": "relacionado_con", "target": "CSS-CON-00001" },
    { "type": "solucionado_por", "target": "CSS-PRC-00001" }
  ],
  "claims": []
}
```

## Descripción

El elemento no queda centrado horizontal y/o verticalmente dentro de su
contenedor, a pesar de intentar `margin: auto`, `padding` o `text-align`.

## Intenciones de búsqueda

Ver bloque de metadatos — esto es lo que hace que una búsqueda por
"centrar div" encuentre esta entrada aunque el título no comparta esas
palabras exactas (`ARCHITECTURE.md §5`).

## Posibles causas

- El contenedor no tiene una altura definida (centrado vertical no tiene
  "espacio" para operar).
- Se está usando `text-align: center` para centrar algo que no es texto
  ni `inline`/`inline-block`.
- Falta `display: flex` (o `grid`) en el contenedor — ver `CSS-CON-00001`.

## Soluciones

`CSS-PRC-00001` — "Cómo centrar un elemento con Flexbox" es la solución
documentada en este Fase 0. (Existen alternativas — Grid, `position:
absolute` + `transform` — que se documentarían como procedimientos
adicionales fuera de Fase 0.)
