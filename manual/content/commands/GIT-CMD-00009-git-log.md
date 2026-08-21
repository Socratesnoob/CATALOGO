# GIT-CMD-00009 — git log

```json
{
  "id": "GIT-CMD-00009",
  "type": "COMMAND",
  "canonical_name": "git log",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git log [--oneline] [-n <numero>]",
  "proposito": "Mostrar el historial de commits alcanzables desde el commit actual, en orden cronológico inverso por defecto.",
  "parametros": [
    { "flag": "--oneline", "descripcion": "Una línea por commit (hash corto + primera línea del mensaje)." },
    { "flag": "-n <numero>", "descripcion": "Limita la salida a los últimos <numero> commits." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git log` muestra los commits alcanzables siguiendo los enlaces a padres desde el/los commit(s) dado(s), en orden cronológico inverso por defecto.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00007",
        "excerpt": "\"Shows the commit logs. It lists commits that are reachable by following the parent links from the given commit(s) [...] output is given in reverse chronological order by default.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Consultar el historial de commits de la rama actual.

## Sintaxis

```bash
git log --oneline -n 10
```

## Resultado esperado

Lista de commits (hash, autor, fecha, mensaje) del más reciente al más
antiguo.
