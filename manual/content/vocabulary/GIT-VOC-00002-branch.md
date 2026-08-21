# GIT-VOC-00002 — branch (rama)

```json
{
  "id": "GIT-VOC-00002",
  "type": "VOCABULARY",
  "canonical_name": "branch",
  "aliases": ["rama"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Una línea de desarrollo independiente dentro del mismo repositorio.",
  "definicion_tecnica": "Puntero móvil y liviano a un commit; moverse de rama (`checkout`/`switch`) cambia a qué commit apunta HEAD, permitiendo desarrollar en paralelo sin afectar otras ramas hasta que se fusionan.",
  "traduccion": "rama",
  "relations": [
    { "type": "relacionado_con", "target": "GIT-CMD-00008" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Una branch en Git es una referencia (branch head) que apunta a un commit concreto.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00006",
        "excerpt": "\"creates a new branch head named <branch-name> which points to the current HEAD\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Una línea de desarrollo independiente dentro del mismo repositorio.

## Definición técnica

Ver bloque de metadatos; se crea con `GIT-CMD-00008` (`git branch`).

## Ejemplo de uso

"Creé una branch para probar esto sin tocar main" = "creé un puntero
nuevo a partir del commit actual para desarrollar en paralelo".

## Términos que suelen confundirse con este

**"fork"** no es lo mismo: un fork es una copia completa de un
repositorio (típicamente en otra cuenta de un servicio como GitHub), no
un puntero dentro del mismo repositorio.
