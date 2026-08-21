# CSS-VOC-00001 — regla (rule)

```json
{
  "id": "CSS-VOC-00001",
  "type": "VOCABULARY",
  "canonical_name": "regla CSS",
  "aliases": ["CSS rule", "ruleset"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "Un selector más las declaraciones de estilo que le corresponden, entre llaves.",
  "definicion_tecnica": "Bloque compuesto por un selector (o lista de selectores) seguido de un bloque de declaraciones entre llaves `{ }`; cada declaración es un par propiedad:valor terminado en punto y coma.",
  "traduccion": "rule / ruleset",
  "relations": [
    { "type": "relacionado_con", "target": "CSS-CON-00002" }
  ],
  "claims": []
}
```

## Definición simple

Un selector más las declaraciones de estilo que le corresponden, entre
llaves.

## Definición técnica

Ver bloque de metadatos.

## Ejemplo de uso

```css
p {
  color: red;      /* declaración: propiedad "color", valor "red" */
  font-size: 16px;  /* segunda declaración */
}
```

Todo el bloque (`p { ... }`) es la regla; `color: red;` es una
declaración dentro de ella.

## Términos que suelen confundirse con este

**"declaración"** es solo un par propiedad:valor; **"regla"** es el
selector completo junto con todas sus declaraciones.
