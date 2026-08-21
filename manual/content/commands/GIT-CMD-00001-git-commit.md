# GIT-CMD-00001 — git commit

```json
{
  "id": "GIT-CMD-00001",
  "type": "COMMAND",
  "canonical_name": "git commit",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git commit [-m <mensaje>] [--amend] [-a]",
  "proposito": "Registrar en el historial de Git los cambios actualmente preparados (staged) en el índice.",
  "parametros": [
    { "flag": "-m <mensaje>", "descripcion": "Usa <mensaje> como mensaje de commit en lugar de abrir el editor. Con varios -m, se concatenan como párrafos separados." },
    { "flag": "-a", "descripcion": "Incluye automáticamente los cambios de archivos ya rastreados, sin necesidad de `git add` previo." },
    { "flag": "--amend", "descripcion": "Reescribe el commit anterior en vez de crear uno nuevo." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git commit` registra en el historial los cambios que están preparados (staged) en el índice de Git.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00002",
        "excerpt": "La documentación oficial confirma la opción -m ('uses the given text as the commit message') y que múltiples -m se concatenan como párrafos separados, consistente con que el comando registra el contenido preparado del índice.",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Guardar en el historial de Git una "foto" de los cambios preparados.

## Sintaxis

```
git commit -m "mensaje del commit"
```

## Parámetros

Ver bloque de metadatos arriba.

## Ejemplo

```bash
git add archivo.txt
git commit -m "Corrige typo en archivo.txt"
```

## Resultado esperado

Un nuevo commit en la rama actual, con `archivo.txt` incluido, y el
índice queda limpio (sin cambios pendientes de ese archivo).

## Errores comunes al usarlo

Ejecutar `git commit` sin haber preparado nada con `git add` primero
suele resultar en "nothing to commit, working tree clean" — no
documentado aquí como entidad `ERROR` propia en este Fase 0 (se
añadiría en la siguiente ronda de contenido real).

## Riesgos

`--amend` reescribe historial: no usar sobre un commit que ya fue
compartido/pusheado sin coordinarlo con el resto del equipo.
