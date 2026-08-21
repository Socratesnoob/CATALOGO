# Veracidad, ciclo de vida, volatilidad y validación

## 0. Regla rectora

La veracidad tiene prioridad sobre la completitud (encargo §4). Una
entrada incompleta es aceptable. Una entrada con una afirmación no
verificada presentada como hecho, no lo es. El mecanismo que hace cumplir
esto no es una instrucción de estilo: es el validador (`tools/validate.mjs`,
ver §6) rechazando la combinación `method:
conocimiento_general_pendiente_de_verificacion` + `confiabilidad:
VERIFICADO`.

## 1. Tipos de información (por claim, campo `kind`)

| kind | Significa | Ejemplo |
|---|---|---|
| HECHO | Verificable de forma directa contra una fuente primaria | "Node.js usa el motor V8" |
| ESTANDAR | Definido por una especificación formal | "HTML5 es el estándar vivo del WHATWG" |
| PRACTICA | Forma común de trabajar, no obligatoria | "Separar CSS en archivos por componente" |
| RECOMENDACION | Práctica aconsejada por una fuente de autoridad | "OWASP recomienda no usar MD5 para contraseñas" |
| OPINION | Valoración subjetiva, atribuida | "Muchos desarrolladores prefieren Vite sobre Webpack por velocidad" |
| INFERENCIA | Conclusión derivada por el propio Manual, no una fuente | "Dado que X depreció Y, es probable que Z sea el reemplazo recomendado" |

Nunca se mezclan: un claim `kind: OPINION` no puede llevar
`confiabilidad: VERIFICADO` (una opinión se atribuye a alguien, no se
verifica como hecho) — regla aplicada por el validador.

## 2. Ciclo de vida (`status`)

```
PROPUESTO → INVESTIGANDO → ESTRUCTURADO → REDACTADO → VERIFICADO → APROBADO → PUBLICADO
```

Ramas laterales, alcanzables desde cualquier estado de la cadena principal:

- `RECHAZADO` — no se continúa; se conserva el ID y el motivo (nunca se
  borra el archivo, se archiva con este estado).
- `ARCHIVADO` — dejó de ser relevante pero no es información falsa.
- `DEPRECATED` — la tecnología/práctica que describe fue reemplazada;
  lleva relación `reemplazado_por` obligatoria hacia el sucesor si existe.
- `VERIFICACION_VENCIDA` — no es un juicio sobre veracidad, es un
  recordatorio operativo: "tocaría revisar esto de nuevo" (encargo §9).
  Se calcula, no se declara: el validador lo deriva comparando
  `next_review_at` con la fecha de ejecución y lo reporta como advertencia
  cuando una entidad `PUBLICADO` lo tiene vencido — no reescribe el
  archivo automáticamente (evitar que un run del validador modifique
  contenido sin revisión humana).

Solo `PUBLICADO` es visible para el modo de consulta normal; los demás
estados existen y son consultables explícitamente (para auditoría/trabajo
en curso) pero no deberían aparecer en índices de cara al usuario final.

## 3. Estados de confiabilidad (por claim)

`VERIFICADO` · `REQUIERE_CONTEXTO` · `REQUIERE_VERIFICACION` ·
`VERIFICACION_VENCIDA` · `NO_UTILIZAR`

- `REQUIERE_CONTEXTO`: el claim es cierto solo bajo una condición que debe
  quedar explícita en el propio texto del claim (versión, plataforma,
  configuración) — no es un estado "peor" que VERIFICADO, es una
  precisión sobre su alcance.
- `NO_UTILIZAR`: se comprobó que es falso, obsoleto sin reemplazo
  documentado, o la fuente que lo respaldaba fue retractada. Se conserva
  (no se borra) para que quede constancia de que se investigó y se
  descartó — evita que alguien la vuelva a proponer sin saber que ya se
  revisó.

## 4. Volatilidad y política de revisión

La volatilidad no es una propiedad "verificable en una fuente" — es una
decisión de gobernanza de este proyecto sobre cada cuánto vale la pena
volver a comprobar cada categoría de conocimiento. Se documenta aquí como
tal (categoría `PRACTICA` de este propio Manual), no como un hecho externo:

| Volatilidad | Revisión sugerida | Aplica típicamente a |
|---|---|---|
| BAJA | 24 meses | Especificaciones estables (sintaxis HTML, gramática de un lenguaje ya estandarizado, definiciones conceptuales tipo "qué es una API") |
| MEDIA | 12 meses | APIs de frameworks/librerías maduras, comandos de herramientas con release cadence lento (Git) |
| ALTA | 3–6 meses | Versiones de paquetes, flags de CLI de herramientas con release cadence rápido, compatibilidad de navegadores en features recientes |
| MUY_ALTA | 1 mes, o al detectar un cambio | Productos de IA: modelos disponibles, precios, límites de uso, ventanas de contexto, políticas de las plataformas (Claude, Claude Code, ChatGPT, Gemini, Copilot) |

`next_review_at` se calcula como `last_verified_at + intervalo(volatilidad)`
en el momento de verificar, no automáticamente por el validador (el
validador solo *avisa* cuando ya pasó, no la reescribe).

## 5. Contradicciones: no todo desacuerdo es un error

Antes de marcar dos claims como contradictorios, distinguir (encargo §34):

`CONTRADICCION_REAL` (las dos no pueden ser ciertas a la vez, en el mismo
contexto) vs. `DIFERENCIA_POR_VERSION` / `DIFERENCIA_POR_PLATAFORMA` /
`DIFERENCIA_POR_CONFIGURACION` / `DIFERENCIA_POR_CONTEXTO` /
`DIFERENCIA_POR_IMPLEMENTACION`. Cuando la causa es una de estas cinco
últimas, la resolución **no** es borrar un claim: es añadir
`REQUIERE_CONTEXTO` y precisar el contexto en el texto de cada claim. Solo
una `CONTRADICCION_REAL` confirmada baja uno de los dos claims a
`NO_UTILIZAR`.

## 6. Validación: tres capas

- **Estructural** — ¿el JSON de metadatos tiene los campos obligatorios
  de su tipo, con el formato correcto? (`schema/types.json`)
- **Semántica** — ¿las relaciones apuntan a IDs que existen, con tipos de
  relación del vocabulario cerrado, sin ciclos imposibles (p. ej. una
  entidad no puede ser `prerequisito_obligatorio_de` de sí misma, directa
  o transitivamente)?
- **Factual** — ¿todo claim `VERIFICADO` tiene evidencia con fuente
  resoluble? El validador comprueba esto de forma automática; no puede
  comprobar que la fuente diga realmente lo que el claim afirma (eso
  requiere lectura humana) — ver `DEFINITION_OF_DONE.md` para lo que sí y
  no cubre la automatización.

## 7. Propagación de impacto

Cuando un claim cambia de estado (p. ej. pasa a `NO_UTILIZAR`), o una
`SOURCE` cambia de estado (p. ej. pasa a `INACCESIBLE`), hace falta saber
qué otras entradas lo consumían. `tools/validate.mjs --impact <ID>`
recorre el corpus buscando toda entidad cuyo `claims[].evidence.source_id`
o `relations[].target` apunte al ID dado, y las lista — ver
`ARCHITECTURE.md §Impact analysis` para el porqué de resolverlo como
consulta sobre el corpus en vez de mantener un índice inverso a mano.
