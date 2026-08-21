# PY-CON-00001 — Definición de funciones (def)

```json
{
  "id": "PY-CON-00001",
  "type": "CONCEPT",
  "category": "python-fundamentos",
  "canonical_name": "Definición de funciones (def)",
  "aliases": ["def statement"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "La palabra clave que usa Python para crear una función con nombre.",
  "definicion_tecnica": "La palabra clave `def` introduce una definición de función; debe ir seguida del nombre de la función y la lista de parámetros formales entre paréntesis. Las sentencias que forman el cuerpo empiezan en la siguiente línea, indentadas.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "PY-TEC-00001" },
    { "type": "compara_con", "target": "JS-CON-00002" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "La palabra clave `def` introduce una definición de función y debe ir seguida del nombre de la función y la lista de parámetros formales entre paréntesis; el cuerpo de la función empieza en la línea siguiente, indentado.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00023",
        "excerpt": "\"The keyword def introduces a function definition and must be followed by the function name and the parenthesized list of formal parameters. The statements that form the body of the function start at the next line, indented by a tab stop.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

La palabra clave que usa Python para crear una función con nombre.

## Definición técnica

Ver bloque de metadatos.

## Sintaxis

```python
def nombre(parametro1, parametro2):
    # cuerpo, indentado
    return resultado
```

## Ejemplo mínimo

```python
def saludar(nombre):
    return "Hola " + nombre

saludar("Ana")  # "Hola Ana"
```

## Prerequisitos

Ninguno — es de los primeros conceptos de Python.

## Relacionados

`JS-CON-00002` (declaración de función en JavaScript) — mismo concepto
general, sintaxis distinta (indentación obligatoria en Python vs.
llaves en JavaScript).
