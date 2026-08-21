# GIT-CMD-00004 — git add

```json
{
  "id": "GIT-CMD-00004",
  "type": "COMMAND",
  "canonical_name": "git add",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git add <ruta> [<ruta>...]",
  "proposito": "Mover el contenido actual de uno o más archivos al área de preparación (staging area / índice), para que se incluyan en el próximo commit.",
  "parametros": [
    { "flag": "<ruta>", "descripcion": "Archivo o directorio (recursivo) a preparar." },
    { "flag": "-p, --patch", "descripcion": "Modo interactivo: elegir fragmentos (hunks) dentro de cada archivo en vez de todo el archivo." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "GIT-CMD-00001" },
    { "type": "relacionado_con", "target": "GIT-CON-00002" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git add` guarda temporalmente el contenido de los archivos modificados del árbol de trabajo en un área de preparación llamada 'index' (índice).",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00005",
        "excerpt": "\"the contents of modified files in your working tree are temporarily stored to a staging area called the 'index' with git add\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Elegir qué cambios entrarán en el próximo commit.

## Sintaxis

```bash
git add archivo.txt
git add .          # todo el directorio actual, recursivo
```

## Resultado esperado

Los archivos indicados pasan de "not staged" a "staged" en la salida de
`git status` (`GIT-CMD-00003`); el contenido exacto en ese momento es el
que quedará en el historial cuando se corra `git commit` (`GIT-CMD-00001`),
aunque el archivo se siga editando después.

## Relacionados

`GIT-CON-00002` (área de preparación / staging area) es el concepto que
este comando pobla.
