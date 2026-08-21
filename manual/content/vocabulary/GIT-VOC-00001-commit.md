# GIT-VOC-00001 — commit

```json
{
  "id": "GIT-VOC-00001",
  "type": "VOCABULARY",
  "canonical_name": "commit",
  "aliases": ["confirmación (traducción poco usada en la práctica)"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "Una foto guardada de cómo estaban tus archivos en un momento dado.",
  "definicion_tecnica": "Objeto inmutable en la base de datos de Git que registra el estado del árbol de archivos preparado (staged) en un momento dado, junto con autor, fecha, mensaje y referencia a su(s) commit(s) padre.",
  "traduccion": "En español técnico se usa 'commit' tal cual casi siempre; 'confirmación' aparece en alguna documentación traducida pero no es el término que usan los desarrolladores hispanohablantes en la práctica.",
  "relations": [
    { "type": "relacionado_con", "target": "GIT-CMD-00001" }
  ],
  "claims": []
}
```

## Definición simple

Una foto guardada de cómo estaban tus archivos en un momento dado.

## Definición técnica

Objeto inmutable de la base de datos de Git: estado del árbol preparado +
autor + fecha + mensaje + puntero a su(s) padre(s). Ver `GIT-CMD-00001`
para el comando que lo crea.

## Ejemplo de uso

"Hice un commit con el fix" = "creé un objeto commit que registra ese
cambio".

## Términos que suelen confundirse con este

**"push"** no es lo mismo que "commit": un commit es local; un push envía
commits ya creados a un repositorio remoto. No se declara como
`ERROR` ni `PROBLEM` en este Fase 0 — es una nota de vocabulario, no un
mensaje de error.
