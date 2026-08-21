# CSS-CMP-00002 — CSS Grid vs Flexbox

```json
{
  "id": "CSS-CMP-00002",
  "type": "COMPARISON",
  "canonical_name": "CSS Grid vs Flexbox",
  "aliases": ["Grid vs Flexbox"],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "elementos_comparados": ["CSS Grid", "Flexbox"],
  "criterios": ["dimensionalidad", "punto de partida del diseño", "casos de uso típicos"],
  "conclusion_contextual": "Para distribuir/alinear elementos en una sola dirección (una fila o una columna) — barras de navegación, centrar contenido, listas de tarjetas — conviene Flexbox. Para estructurar un layout completo controlando filas y columnas a la vez — la maqueta general de una página — conviene Grid. No son excluyentes: es común usar Grid para la estructura general y Flexbox dentro de cada componente.",
  "relations": [
    { "type": "relacionado_con", "target": "CSS-CON-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Flexbox es un modelo de layout unidimensional (una fila o una columna a la vez); CSS Grid es un modelo de layout bidimensional (filas y columnas a la vez).",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00001",
        "excerpt": "\"flexbox deals with layout in one dimension at a time — either as a row or as a column [...] contrasted with the two-dimensional model of CSS Grid Layout, which controls columns and rows together.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Qué se compara — y qué NO se compara

Ambos son modelos de layout de CSS, pero no son alternativas
mutuamente excluyentes: resuelven problemas de dimensionalidad distinta
(claim `c1`) y frecuentemente se combinan en la misma página.

## Diferencias

| Criterio | Flexbox | CSS Grid |
|---|---|---|
| Dimensiones | Una (fila o columna) | Dos (filas y columnas a la vez) |
| Punto de partida | Desde el contenido hacia afuera: los ítems deciden cuánto espacio ocupan | Desde el layout hacia adentro: se define la grilla y después se ubican los ítems |

## Casos de uso recomendados

`recomendado_para` Flexbox: centrar contenido, barras de navegación,
distribuir ítems en una fila/columna con tamaños variables.
`recomendado_para` Grid: estructura general de una página, layouts
complejos con filas y columnas coordinadas.

## Conclusión contextual

Ver `conclusion_contextual` en el bloque de metadatos — sin ganador
universal (regla del encargo §27).
