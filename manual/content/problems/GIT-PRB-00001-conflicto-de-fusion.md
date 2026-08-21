# GIT-PRB-00001 — Conflicto de fusión (merge conflict)

```json
{
  "id": "GIT-PRB-00001",
  "type": "PROBLEM",
  "canonical_name": "Conflicto de fusión",
  "aliases": ["merge conflict"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "descripcion": "Git no puede combinar automáticamente dos versiones de un mismo archivo porque ambas modificaron las mismas líneas de formas distintas; el pull/merge se detiene y pide resolver el conflicto a mano.",
  "intenciones_busqueda": [
    "git dice conflicto de fusión",
    "merge conflict que hago",
    "no puedo hacer pull por conflicto",
    "CONFLICT (content): Merge conflict"
  ],
  "relations": [
    { "type": "causado_por", "target": "GIT-CMD-00006" },
    { "type": "solucionado_por", "target": "GIT-PRC-00001" }
  ],
  "claims": []
}
```

## Descripción

Ver bloque de metadatos.

## Intenciones de búsqueda

Ver `intenciones_busqueda` arriba.

## Posibles causas

Dos ramas (o el remoto y la rama local) modificaron las mismas líneas de
un mismo archivo de formas distintas, y Git no tiene forma de decidir
automáticamente cuál priorizar.

## Soluciones

`GIT-PRC-00001` — "Cómo resolver un conflicto de merge".
