# <DOMINIO>-OBJ-NNNNN — <objetivo del usuario>

```json
{
  "id": "<DOMINIO>-OBJ-NNNNN",
  "type": "OBJECTIVE",
  "canonical_name": "",
  "aliases": [],
  "status": "PROPUESTO",
  "volatilidad": "MEDIA",
  "created_at": "YYYY-MM-DD",
  "updated_at": "YYYY-MM-DD",
  "last_verified_at": null,
  "next_review_at": null,
  "descripcion": "",
  "relations": [],
  "claims": []
}
```

## Descripción
Qué quiere lograr el usuario, en sus palabras.

## Qué se necesita
`relations: requiere` hacia TECHNOLOGY/CONCEPT.

## Prerequisitos
`relations: prerequisito_obligatorio_de / prerequisito_recomendado_de`.

## Procedimientos relevantes
`relations: requiere` hacia PROCEDURE.

## Decisiones típicas al perseguir este objetivo
`relations: relacionado_con` hacia DECISION/COMPARISON.

## Errores frecuentes en el camino
`relations: relacionado_con` hacia ERROR/PROBLEM.
