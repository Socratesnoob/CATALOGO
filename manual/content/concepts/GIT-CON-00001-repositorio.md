# GIT-CON-00001 — Repositorio

```json
{
  "id": "GIT-CON-00001",
  "type": "CONCEPT",
  "category": "git-fundamentos",
  "canonical_name": "Repositorio",
  "aliases": ["repo", "repository"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "La carpeta de un proyecto junto con todo su historial de cambios guardado por Git.",
  "definicion_tecnica": "Estructura de datos (`.git/`) que almacena el historial completo de commits, ramas y metadatos de un proyecto versionado con Git, junto con el árbol de trabajo (los archivos tal como se ven hoy).",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "prerequisito_obligatorio_de", "target": "GIT-CMD-00002" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Un repositorio Git combina el árbol de trabajo (archivos actuales) con una base de datos de historial (`.git/`) que registra todos los commits.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo, no verificado contra fuente primaria en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

La carpeta de un proyecto junto con todo su historial de cambios
guardado por Git.

## Definición técnica

Ver bloque de metadatos.

## Cuándo usar

Todo proyecto que se quiera versionar con Git empieza siendo (o se
convierte en) un repositorio, vía `GIT-CMD-00002` (`git init`) o
`GIT-CMD-00007` (`git clone`).

## Prerequisitos

Ninguno — es el concepto de entrada a Git.

## Siguiente concepto

`GIT-CON-00002` (área de preparación / staging area).
