# GIT-CMD-00003 — git status

```json
{
  "id": "GIT-CMD-00003",
  "type": "COMMAND",
  "canonical_name": "git status",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git status [-s|--short]",
  "proposito": "Mostrar qué archivos cambiaron respecto al último commit y cuáles de esos cambios ya están preparados (staged) para el próximo commit.",
  "parametros": [
    { "flag": "-s, --short", "descripcion": "Salida abreviada, una línea por archivo." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "relacionado_con", "target": "GIT-CMD-00004" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git status` muestra las rutas con diferencias entre el índice y el HEAD actual, las diferencias entre el árbol de trabajo y el índice, y las rutas del árbol de trabajo no rastreadas por Git.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00004",
        "excerpt": "\"displays paths that have differences between the index file and the current HEAD commit, paths that have differences between the working tree and the index file, and paths in the working tree that are not tracked by Git\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Ver de un vistazo qué cambió y qué está listo para el próximo commit.

## Sintaxis

```bash
git status
```

## Ejemplo

```bash
git status
# On branch main
# Changes not staged for commit:
#   modified:   archivo.txt
```

## Resultado esperado

Lista de archivos modificados/nuevos/eliminados, separados entre
"staged" (lo que entraría en el próximo `git commit`) y "not staged" (lo
que falta preparar con `git add`).

## Relacionados

`GIT-CMD-00004` (`git add`) prepara lo que `git status` reporta como "not
staged".
