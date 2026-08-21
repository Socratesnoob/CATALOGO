# PY-CMP-00001 — list vs tuple

```json
{
  "id": "PY-CMP-00001",
  "type": "COMPARISON",
  "canonical_name": "list vs tuple",
  "aliases": ["lista vs tupla"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "elementos_comparados": ["list", "tuple"],
  "criterios": ["mutabilidad", "sintaxis", "caso de uso típico"],
  "conclusion_contextual": "Usar tuple cuando la colección no debería cambiar una vez creada (coordenadas, valores de retorno agrupados, claves de diccionario) o cuando se quiere dejar explícito que es inmutable. Usar list cuando se necesita agregar, quitar o modificar elementos después de crear la colección.",
  "relations": [
    { "type": "relacionado_con", "target": "PY-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Las tuplas en Python son inmutables; suelen contener una secuencia heterogénea de elementos a los que se accede por desempaquetado o indexado.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00024",
        "excerpt": "\"Tuples are immutable, and usually contain a heterogeneous sequence of elements that are accessed via unpacking or indexing.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "Las listas en Python son mutables: se pueden agregar, quitar o modificar elementos después de creadas.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo sobre el comportamiento de list; no se obtuvo en esta sesión una cita textual de docs.python.org específica sobre la mutabilidad de listas (solo se confirmó la inmutabilidad de tuple).",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Qué se compara

Dos tipos de secuencia de Python, con la misma sintaxis de indexado
pero mutabilidad opuesta.

## Diferencias

```python
lista = [1, 2, 3]
lista.append(4)     # OK — lista queda [1, 2, 3, 4]

tupla = (1, 2, 3)
tupla[0] = 9         # TypeError: 'tuple' object does not support item assignment
```

## Ventajas y limitaciones de cada uno

`tuple`: al ser inmutable, es válida como clave de diccionario y suele
ocupar menos memoria (claim `c1` confirma la inmutabilidad; la ventaja
de memoria es una implicación de uso común, no verificada de forma
independiente en esta sesión). `list`: flexible para colecciones que
cambian, pero no puede usarse como clave de diccionario.

## Casos de uso recomendados

Ver `conclusion_contextual` en el bloque de metadatos.

## Conclusión contextual

Ver `conclusion_contextual` — condicionada al caso de uso, sin ganador
universal (regla del encargo §27).
