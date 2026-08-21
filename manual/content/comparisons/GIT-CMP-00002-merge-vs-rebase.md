# GIT-CMP-00002 — git merge vs git rebase

```json
{
  "id": "GIT-CMP-00002",
  "type": "COMPARISON",
  "canonical_name": "git merge vs git rebase",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "elementos_comparados": ["git merge", "git rebase"],
  "criterios": ["qué hacen con el historial", "commit de merge", "cuándo conviene cada uno"],
  "conclusion_contextual": "Para integrar una rama compartida (p. ej. traer main a una rama de feature en curso) conviene merge, porque no reescribe commits que otros ya puedan tener. Para limpiar el historial de una rama propia y no compartida antes de fusionarla, rebase da un historial más lineal. Nunca hacer rebase de una rama que otras personas ya descargaron.",
  "relations": [
    { "type": "relacionado_con", "target": "GIT-CMD-00006" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git merge` combina dos ramas creando un nuevo commit de fusión con dos padres, sin modificar los commits existentes de ninguna de las dos ramas.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo, no verificado contra la documentación oficial de git-merge en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    },
    {
      "key": "c2",
      "text": "`git rebase` reaplica los commits de una rama, uno por uno, sobre otro punto base, generando nuevos commits (con hashes distintos) en vez de conservar los originales.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo, no verificado contra la documentación oficial de git-rebase en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Qué se compara

Dos formas de integrar los commits de una rama en otra.

## Diferencias

`merge` conserva el historial exacto de ambas ramas y añade un commit de
fusión; `rebase` reescribe los commits de una rama para que parezcan
creados a partir de otro punto, produciendo un historial lineal pero con
hashes de commit nuevos.

## Ventajas y limitaciones de cada uno

- `merge`: no reescribe historial (seguro en ramas compartidas), pero el
  historial queda con "bifurcaciones" visibles.
- `rebase`: historial lineal y más legible, pero **reescribe** commits —
  peligroso si alguien más ya los descargó (regla de no reescribir
  historial compartido).

## Casos de uso recomendados

Ver `conclusion_contextual` en el bloque de metadatos.

## Conclusión contextual

Ver `conclusion_contextual` — condicionada al contexto, sin ganador
universal (regla del encargo §27).
