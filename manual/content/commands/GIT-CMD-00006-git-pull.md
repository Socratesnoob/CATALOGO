# GIT-CMD-00006 — git pull

```json
{
  "id": "GIT-CMD-00006",
  "type": "COMMAND",
  "canonical_name": "git pull",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git pull [<remoto>] [<rama>]",
  "proposito": "Descargar (fetch) los cambios de un repositorio remoto e integrarlos (merge o rebase) en la rama local actual.",
  "parametros": [
    { "flag": "--rebase", "descripcion": "En vez de fusionar (merge), reaplica los commits locales encima de los descargados." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "causa_frecuente_de", "target": "GIT-PRB-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git pull` combina `git fetch` (descargar) seguido de una integración (merge o rebase, según configuración) de los cambios remotos en la rama actual.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "La búsqueda devolvió una síntesis, no una cita textual verificable de la documentación oficial de git-pull en esta sesión (WebFetch directo bloqueado, ver SOURCES.md §3).",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Traer al repositorio local los commits nuevos que existen en el remoto.

## Sintaxis

```bash
git pull origin main
```

## Errores comunes al usarlo

Si hay cambios locales sin commitear que chocan con los cambios
entrantes, Git detiene el pull sin aplicar nada — ver `GIT-PRB-00001`
(conflicto de fusión) para el caso en que sí llega a fusionar pero con
conflicto.
