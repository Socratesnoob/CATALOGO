# JS-CMP-00001 — == (igualdad débil) vs === (igualdad estricta)

```json
{
  "id": "JS-CMP-00001",
  "type": "COMPARISON",
  "canonical_name": "== vs ===",
  "aliases": ["igualdad débil vs estricta", "loose equality vs strict equality"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "elementos_comparados": ["== (equality)", "=== (strict equality)"],
  "criterios": ["conversión de tipos", "cuándo usar cada uno"],
  "conclusion_contextual": "En código nuevo, usar === (y !==) por defecto: evita conversiones de tipo implícitas que suelen ser fuente de errores sutiles. == solo tiene ventaja real en comparaciones deliberadas contra null/undefined a la vez (`x == null`), un caso puntual, no una razón para preferirlo de forma general.",
  "relations": [
    { "type": "relacionado_con", "target": "JS-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`===` (igualdad estricta) siempre considera operandos de tipos distintos como diferentes, sin convertirlos; `==` (igualdad) intenta convertir y comparar operandos de tipos distintos antes de comparar.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00021",
        "excerpt": "\"the strict equality operator always considers operands of different types to be different [...] Unlike the strict equality operator, [the equality operator] attempts to convert and compare operands that are of different types.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Qué se compara

Los dos operadores de igualdad de JavaScript.

## Diferencias

```js
1 == "1"   // true  — "1" se convierte a número antes de comparar
1 === "1"  // false — tipos distintos (number vs string), nunca son iguales
```

## Ventajas y limitaciones de cada uno

`===` es predecible (sin conversión oculta) pero exige que ambos lados
ya sean del tipo esperado. `==` puede ahorrar una conversión explícita,
pero sus reglas de conversión no son siempre intuitivas.

## Casos de uso recomendados

Ver `conclusion_contextual` en el bloque de metadatos.

## Conclusión contextual

`===` por defecto; `==` únicamente para el caso puntual de comparar
contra `null`/`undefined` a la vez, de forma deliberada.
