# JS-CON-00002 — Funciones (declaración)

```json
{
  "id": "JS-CON-00002",
  "type": "CONCEPT",
  "category": "js-fundamentos",
  "canonical_name": "Función (declaración)",
  "aliases": ["function declaration", "function statement"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Un bloque de código con nombre que se puede ejecutar (\"llamar\") las veces que haga falta, opcionalmente con datos de entrada.",
  "definicion_tecnica": "Una declaración de función consiste en la palabra clave `function`, el nombre de la función, una lista de parámetros entre paréntesis separados por comas, y las sentencias que definen su cuerpo; a diferencia de las expresiones de función, una declaración siempre tiene nombre.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "JS-TEC-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Una declaración de función consiste en la palabra clave 'function', seguida del nombre de la función, una lista de parámetros entre paréntesis separados por comas, y las sentencias de JavaScript que definen la función.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00020",
        "excerpt": "\"A function definition (also called a function declaration, or function statement) consists of the function keyword, followed by the name of the function, a list of parameters to the function enclosed in parentheses and separated by commas, and the JavaScript statements that define the function.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Un bloque de código con nombre que se puede ejecutar ("llamar") las
veces que haga falta, opcionalmente con datos de entrada.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```js
function nombre(parametro1, parametro2) {
  // cuerpo
  return resultado;
}
```

## Ejemplo mínimo

```js
function saludar(nombre) {
  return "Hola " + nombre;
}
saludar("Ana"); // "Hola Ana"
```

## Prerequisitos

`JS-CON-00001` (variables) — los parámetros de una función se comportan
como variables locales a ella.

## Referencia rápida

`function nombre(params) { ... }` — siempre con nombre (a diferencia de
una expresión de función, que puede ser anónima).
