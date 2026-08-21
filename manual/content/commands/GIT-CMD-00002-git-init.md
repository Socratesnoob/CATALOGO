# GIT-CMD-00002 — git init

```json
{
  "id": "GIT-CMD-00002",
  "type": "COMMAND",
  "canonical_name": "git init",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2027-08-21",
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git init [directorio]",
  "proposito": "Crear un repositorio Git vacío en el directorio actual (o en el indicado).",
  "parametros": [
    { "flag": "--bare", "descripcion": "Crea un repositorio 'bare' (sin árbol de trabajo), pensado para servir como remoto." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "GIT-CMD-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git init` crea un repositorio Git vacío en el directorio actual.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00003",
        "excerpt": "\"This command creates an empty Git repository.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Iniciar el control de versiones con Git sobre una carpeta de proyecto.

## Sintaxis

```bash
git init
```

## Ejemplo

```bash
mkdir mi-proyecto && cd mi-proyecto
git init
```

## Resultado esperado

Se crea una subcarpeta oculta `.git/` con la estructura interna del
repositorio; el resto de archivos de la carpeta quedan sin rastrear hasta
que se usen `git add`/`git commit`.

## Errores comunes al usarlo

Ejecutar comandos de Git (`git status`, `git commit`) en una carpeta
donde nunca se corrió `git init` ni se clonó un repositorio.
