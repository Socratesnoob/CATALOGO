# GRAL-CON-00001 — API

```json
{
  "id": "GRAL-CON-00001",
  "type": "CONCEPT",
  "category": "concepto-transversal",
  "canonical_name": "API",
  "aliases": ["Application Programming Interface", "interfaz de programación de aplicaciones"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": "2026-08-21",
  "next_review_at": "2028-08-21",
  "definicion_simple": "Un conjunto de reglas que le permite a un programa hablar con otro sin que un humano tenga que operar una interfaz visual.",
  "definicion_tecnica": "Conjunto de funcionalidades y reglas expuestas por un programa que permiten que otro software (no un humano a través de una interfaz de usuario) interactúe con él; funciona como un contrato entre quien ofrece la API y quien la consume.",
  "nivel": 1,
  "relations": [
    { "type": "prerequisito_obligatorio_de", "target": "GRAL-OBJ-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Una API es un conjunto de funcionalidades y reglas que existen dentro de un programa y permiten interactuar con él mediante software, no mediante una interfaz de usuario humana; funciona como un contrato entre la aplicación que la ofrece y quien la consume.",
      "kind": "HECHO",
      "confiabilidad": "VERIFICADO",
      "evidence": {
        "source_id": "GRAL-SRC-00025",
        "excerpt": "\"An API is a set of features and rules that exist inside a software program enabling interaction with it through software [...] The API can be seen as a simple contract between the application offering it and other items, such as third-party software or hardware.\"",
        "method": "busqueda_snippet",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Un conjunto de reglas que le permite a un programa hablar con otro sin
que un humano tenga que operar una interfaz visual.

## Definición técnica

Ver bloque de metadatos.

## Cuándo usar

Cuando una aplicación necesita que otro programa (un frontend, otro
servicio, un cliente externo) consuma sus datos o funcionalidad de
forma programática — ver `GRAL-OBJ-00001` ("crear una API REST").

## Ejemplo mínimo

Un endpoint HTTP como `GET /usuarios/1` que devuelve datos en JSON es
una forma concreta de exponer una API sobre HTTP (una "API REST",
específicamente).

## Prerequisitos

Ninguno — es el concepto de entrada al objetivo "crear una API".

## Referencia rápida

API = contrato programático; "API REST" es una forma específica de API
expuesta sobre HTTP con convenciones particulares (no documentada como
concepto propio en esta ronda).
