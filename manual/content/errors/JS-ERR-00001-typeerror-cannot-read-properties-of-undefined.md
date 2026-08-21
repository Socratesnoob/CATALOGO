# JS-ERR-00001 — TypeError: Cannot read properties of undefined

```json
{
  "id": "JS-ERR-00001",
  "type": "ERROR",
  "canonical_name": "Uncaught TypeError: Cannot read properties of undefined (reading 'X')",
  "aliases": ["Cannot read property 'X' of undefined (mensaje anterior en motores más viejos)"],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "mensaje": "Uncaught TypeError: Cannot read properties of undefined (reading 'X')",
  "tecnologia": "JavaScript",
  "sintoma": "Se lanza al intentar acceder a una propiedad (`.X`) de un valor que es `undefined` (no `null`, ver causas alternativas).",
  "causas": [
    "Acceder a una propiedad de un objeto que todavía no fue asignado (variable declarada pero no inicializada).",
    "El resultado de una función que no devuelve nada explícitamente (devuelve undefined) se usa como si fuera un objeto.",
    "Una propiedad anidada no existe en la estructura del objeto (p. ej. `obj.a.b` cuando `obj.a` es undefined)."
  ],
  "relations": [],
  "claims": [
    {
      "key": "c1",
      "text": "El texto exacto de este mensaje ('Cannot read properties of undefined', en plural 'properties') corresponde a motores V8 modernos; versiones más antiguas mostraban 'Cannot read property X of undefined' en singular.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo sobre el cambio de formato del mensaje en V8; no verificado contra el changelog de V8/Node en esta sesión ni se determinó la versión exacta del cambio.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Mensaje exacto

`Uncaught TypeError: Cannot read properties of undefined (reading 'X')`

## Síntoma

Ocurre al intentar leer `.X` de algo que es `undefined`.

## Causas

Ver bloque de metadatos (`causas`).

## Causas alternativas menos comunes

Confundirlo con el mismo error sobre `null` (`Cannot read properties of
null (reading 'X')`) — mensaje distinto, causa típicamente distinta
(p. ej. `document.querySelector` que no encontró el elemento devuelve
`null`, no `undefined`).

## Diagnóstico

Revisar, con el debugger o un `console.log` justo antes de la línea que
falla, si el valor en cuestión es efectivamente `undefined` y por qué
(¿nunca se asignó? ¿la función que lo produce no retorna nada en ese
camino?).

## Solución

Verificar existencia antes de acceder (`obj?.a?.b`, encadenamiento
opcional) o asegurar que el valor se inicializa antes de usarse.

## Prevención

Encadenamiento opcional (`?.`) y valores por defecto (`??`) en el punto
de acceso, en vez de solo en el punto de asignación.
