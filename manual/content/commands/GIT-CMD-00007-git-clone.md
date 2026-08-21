# GIT-CMD-00007 — git clone

```json
{
  "id": "GIT-CMD-00007",
  "type": "COMMAND",
  "canonical_name": "git clone",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "herramienta": "Git",
  "so": "multiplataforma",
  "sintaxis": "git clone <url> [directorio]",
  "proposito": "Crear una copia local completa de un repositorio remoto, incluyendo su historial, y configurar automáticamente ese remoto como 'origin'.",
  "parametros": [
    { "flag": "--depth <n>", "descripcion": "Clonado superficial: solo trae los últimos <n> commits de historial." }
  ],
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "alternativa_a", "target": "GIT-CMD-00002" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`git clone` copia un repositorio remoto completo (incluyendo su historial) a una carpeta local y registra la ubicación de origen en la configuración del repositorio.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "La búsqueda no devolvió una cita textual verificable de la documentación oficial de git-clone en esta sesión (WebFetch directo bloqueado, ver SOURCES.md §3).",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Obtener una copia de trabajo de un repositorio que ya existe en otro
lugar (típicamente un servicio como GitHub).

## Sintaxis

```bash
git clone https://github.com/usuario/repo.git
```

## Resultado esperado

Una carpeta nueva `repo/` con el árbol de trabajo en su último estado y
todo el historial de commits descargado; `git remote -v` dentro de esa
carpeta muestra `origin` apuntando a la URL clonada.

## Relacionados

Alternativa a `git init` + añadir un remoto a mano cuando el repositorio
ya existe en otro lugar.
