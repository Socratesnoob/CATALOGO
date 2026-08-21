# GIT-VOC-00003 — remote

```json
{
  "id": "GIT-VOC-00003",
  "type": "VOCABULARY",
  "canonical_name": "remote",
  "aliases": ["remoto"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "Una copia del repositorio que vive en otro lugar (otro servidor, otra máquina).",
  "definicion_tecnica": "Referencia con nombre (por convención 'origin' para el remoto principal) a la URL de otro repositorio Git, usada por `git push`/`git pull`/`git fetch` para sincronizar historial.",
  "traduccion": "remoto",
  "relations": [
    { "type": "relacionado_con", "target": "GIT-CMD-00005" }
  ],
  "claims": []
}
```

## Definición simple

Una copia del repositorio que vive en otro lugar (otro servidor, otra
máquina).

## Definición técnica

Ver bloque de metadatos.

## Ejemplo de uso

`git push origin main` — "origin" es el nombre convencional del remoto
principal, no una palabra reservada de Git.

## Términos que suelen confundirse con este

Un remote **no** es lo mismo que un servicio como GitHub/GitLab: esos
son plataformas que alojan repositorios Git; "remote" es el concepto
genérico de Git para "otro repositorio con el que sincronizar",
independientemente de dónde esté alojado.
