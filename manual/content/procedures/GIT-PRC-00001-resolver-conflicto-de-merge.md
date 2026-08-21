# GIT-PRC-00001 — Cómo resolver un conflicto de merge

```json
{
  "id": "GIT-PRC-00001",
  "type": "PROCEDURE",
  "canonical_name": "Cómo resolver un conflicto de merge en Git",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "pasos": [
    { "n": 1, "instruccion": "Correr `git status` (GIT-CMD-00003) para ver qué archivos tienen conflicto (aparecen como 'both modified')." },
    { "n": 2, "instruccion": "Abrir cada archivo en conflicto: Git marca las secciones enfrentadas con `<<<<<<<`, `=======` y `>>>>>>>`." },
    { "n": 3, "instruccion": "Editar el archivo a mano dejando el contenido final deseado, y borrar por completo las marcas `<<<<<<<`/`=======`/`>>>>>>>`." },
    { "n": 4, "instruccion": "Preparar el archivo resuelto con `git add` (GIT-CMD-00004)." },
    { "n": 5, "instruccion": "Completar la fusión con `git commit` (GIT-CMD-00001) — Git ya prepara un mensaje de merge por defecto." }
  ],
  "resultado_esperado": "`git status` deja de listar archivos en conflicto y el historial queda con un commit de merge que integra ambas ramas.",
  "intenciones_busqueda": [
    "resolver conflicto git",
    "que hago con <<<<<<< HEAD",
    "arreglar merge conflict"
  ],
  "relations": [
    { "type": "soluciona", "target": "GIT-PRB-00001" },
    { "type": "requiere", "target": "GIT-CMD-00003" }
  ],
  "claims": []
}
```

## Cuándo usar este procedimiento

Cuando `git pull` o `git merge` reportan `CONFLICT` en uno o más
archivos — ver `GIT-PRB-00001`.

## Prerequisitos

Conocer `GIT-CMD-00003` (`git status`) y `GIT-CMD-00004` (`git add`).

## Pasos

Ver bloque de metadatos.

## Resultado esperado

Ver bloque de metadatos.

## Problemas comunes al seguir estos pasos

Olvidar borrar las marcas `<<<<<<<`/`=======`/`>>>>>>>` deja ese texto
literal dentro del archivo — Git no lo detecta como error porque, para
Git, el conflicto ya quedó "resuelto" en cuanto se hace `git add`.
