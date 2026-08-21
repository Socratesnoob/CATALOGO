# GIT-CMD-00005 — git push

```json
{
  "id": "GIT-CMD-00005",
  "type": "COMMAND",
  "canonical_name": "git push",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git push [<remoto>] [<rama>]",
  "proposito": "Enviar los commits de la rama local a un repositorio remoto.",
  "parametros": [
    { "flag": "-u, --set-upstream", "descripcion": "Vincula la rama local con la rama remota para que futuros push/pull no necesiten especificarla." },
    { "flag": "--force / --force-with-lease", "descripcion": "Sobrescribe el historial remoto; --force-with-lease es más seguro porque falla si el remoto tiene commits que no se descargaron localmente." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "relacionado_con", "target": "GIT-VOC-00003" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git push` envía los commits locales de una rama a su rama correspondiente en un repositorio remoto.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "La búsqueda a git-scm.com/docs/git-push no devolvió un fragmento textual citable de la descripción oficial en esta sesión (WebFetch directo bloqueado, ver SOURCES.md §3); la afirmación refleja conocimiento general, no una cita verificada.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Compartir el historial local con un repositorio remoto (p. ej. GitHub).

## Sintaxis

```bash
git push origin main
git push -u origin main   # primera vez, vincula la rama
```

## Riesgos

`--force` reescribe el historial remoto: puede descartar commits de
otras personas si no se coordina. Preferir `--force-with-lease`.
