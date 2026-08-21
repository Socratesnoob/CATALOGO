# JS-CON-00001 — Variables (var, let, const)

```json
{
  "id": "JS-CON-00001",
  "type": "CONCEPT",
  "category": "js-fundamentos",
  "canonical_name": "Variables (var, let, const)",
  "aliases": ["declaración de variables"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "Un nombre para guardar un valor y poder usarlo después; JavaScript tiene tres formas de declararlas: var, let y const.",
  "definicion_tecnica": "`var` tiene alcance de función y puede volver a declararse; `let` y `const` tienen alcance de bloque (confinadas a la llave `{}` más cercana); `let` puede reasignarse pero no redeclararse en el mismo alcance, `const` no puede reasignarse ni redeclararse.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "JS-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "`var` tiene alcance de función (se filtra fuera de bloques como if/for); `let` y `const` tienen alcance de bloque, confinado a la llave más cercana.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "La búsqueda devolvió una síntesis agregada de fuentes de terceros (Scaler, GeeksforGeeks, DEV Community), no una cita textual verificada de la página oficial 'let' de MDN en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Un nombre para guardar un valor y poder usarlo después; JavaScript tiene
tres formas de declararlas: `var`, `let` y `const`.

## Definición técnica

Ver bloque de metadatos (claim `c1`, marcado honestamente como pendiente
de verificación directa contra la fuente oficial).

## Sintaxis

```js
var a = 1;    // alcance de función, puede redeclararse
let b = 2;    // alcance de bloque, reasignable
const c = 3;  // alcance de bloque, no reasignable
```

## Ejemplo mínimo

```js
if (true) {
  let x = 1;
}
console.log(typeof x); // "undefined" — x no existe fuera del bloque
```

## Cuándo usar

`const` por defecto; `let` cuando el valor necesita reasignarse; `var`
en código moderno no tiene ventaja sobre `let`/`const` y suele evitarse.

## Prerequisitos

Ninguno — es de los primeros conceptos de JavaScript.
