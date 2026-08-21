# GIT-CON-00002 — Área de preparación (staging area)

```json
{
  "id": "GIT-CON-00002",
  "type": "CONCEPT",
  "category": "git-fundamentos",
  "canonical_name": "Área de preparación",
  "aliases": ["staging area", "índice", "index"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Una zona intermedia donde eliges exactamente qué cambios van a entrar en el próximo commit.",
  "definicion_tecnica": "Estructura interna de Git (el 'índice') donde `git add` guarda una instantánea del contenido de los archivos modificados; esa instantánea, no el estado actual del archivo en disco, es lo que queda registrado cuando se corre `git commit`.",
  "nivel": 2,
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "GIT-CMD-00004" },
    { "type": "relacionado_con", "target": "GIT-CMD-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "El contenido de los archivos modificados se guarda temporalmente en el área de preparación ('index') mediante `git add`; esa instantánea es lo que queda en el historial al hacer `git commit`, aunque el archivo se siga editando después.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00005",
        "excerpt": "\"the contents of modified files in your working tree are temporarily stored to a staging area called the 'index' with git add [...] if you commit at this point, the version of the file at the time you ran git add is what will be in the subsequent historical snapshot\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Una zona intermedia donde eliges exactamente qué cambios van a entrar en
el próximo commit.

## Definición técnica

Ver bloque de metadatos.

## Cuándo usar

Siempre que se quiera hacer un commit — es un paso obligatorio del flujo
normal de Git (`git add` → `git commit`).

## Ejemplo mínimo

```bash
echo "hola" > archivo.txt
git add archivo.txt     # ahora "hola" queda en el área de preparación
echo "hola mundo" > archivo.txt   # se sigue editando el archivo...
git commit -m "primer commit"     # ...pero se guarda "hola", no "hola mundo"
```

## Prerequisitos

`GIT-CON-00001` (repositorio).

## Comandos

`GIT-CMD-00004` (`git add`) puebla esta área; `GIT-CMD-00001`
(`git commit`) la vacía al registrar su contenido en el historial.
