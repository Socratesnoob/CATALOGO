# GIT-CMD-00008 — git branch

```json
{
  "id": "GIT-CMD-00008",
  "type": "COMMAND",
  "canonical_name": "git branch",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git branch [<nombre-rama>] [<punto-de-inicio>]",
  "proposito": "Listar, crear o eliminar ramas. Con un nombre, crea una nueva rama que apunta al commit actual (HEAD) o al punto de inicio indicado.",
  "parametros": [
    { "flag": "-d, --delete", "descripcion": "Elimina la rama indicada (solo si ya está fusionada)." },
    { "flag": "-D", "descripcion": "Elimina la rama indicada aunque no esté fusionada." },
    { "flag": "-m, --move", "descripcion": "Renombra una rama conservando su configuración e historial de referencias." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "relacionado_con", "target": "GIT-VOC-00002" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git branch <nombre>` crea una nueva rama que apunta al commit actual (HEAD), o al punto de inicio indicado si se especifica.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00006",
        "excerpt": "\"creates a new branch head named <branch-name> which points to the current HEAD, or <start-point> if given\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Trabajar en una línea de desarrollo separada sin afectar `main`.

## Sintaxis

```bash
git branch                 # listar ramas
git branch nueva-funcion   # crear una rama nueva
git branch -d rama-vieja   # borrar una rama ya fusionada
```

## Resultado esperado

Sin argumentos, lista las ramas existentes marcando la actual con `*`.
Con un nombre, la nueva rama queda creada pero **no** cambia el árbol de
trabajo a ella (para eso hace falta `git checkout`/`git switch`, no
documentados en esta ronda).

## Relacionados

`GIT-VOC-00002` ("branch") — la entrada de diccionario del término.
