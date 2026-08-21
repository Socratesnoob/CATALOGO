# Ontología del Manual Maestro

Este documento formaliza qué es una **entidad** (archivo propio, con ID
propio), qué es un **atributo** (campo dentro de una entidad), qué es una
**relación** (arista con tipo entre dos entidades) y qué es una **etiqueta**
(categoría libre sin gobierno de IDs). La regla rectora (sección 12 del
encargo) es: *el modelo más simple que conserve toda la información
necesaria*. Este diseño prioriza deliberadamente simplicidad sobre
cobertura exhaustiva de la lista de tipos sugerida — ver §5 "Colapsos
deliberados" para la justificación de cada fusión.

## 1. Tipos de entidad (12)

Cada tipo tiene su propio espacio de numeración de IDs (`schema/types.json`
es la fuente de verdad machine-readable; esta tabla es la referencia
humana).

| Tipo | Código ID | Carpeta | Qué modela |
|---|---|---|---|
| TECHNOLOGY | `TEC` | `content/technologies/` | Lenguaje, framework, librería, runtime, herramienta, base de datos, servicio, modelo de IA, estándar o protocolo. La subclase va en el campo `category`, no en el tipo. |
| CONCEPT | `CON` | `content/concepts/` | Idea técnica consultable (Flexbox, closures, REST, patrón, arquitectura). `category` distingue concepto/patrón/arquitectura si hace falta. |
| VOCABULARY | `VOC` | `content/vocabulary/` | Entrada de diccionario técnico: término → definición simple + técnica. Más liviana que CONCEPT: no lleva niveles ni ruta de aprendizaje. |
| COMMAND | `CMD` | `content/commands/` | Comando ejecutable de una herramienta/SO concretos, con sintaxis y parámetros. |
| SHORTCUT | `SHT` | `content/shortcuts/` | Combinación de teclas en una aplicación/SO/contexto concretos. |
| ERROR | `ERR` | `content/errors/` | Mensaje de error reconocible de una tecnología/versión. |
| PROBLEM | `PRB` | `content/problems/` | Síntoma o intención del usuario sin mensaje de error asociado ("no puedo centrar un elemento"). |
| PROCEDURE | `PRC` | `content/procedures/` | Instrucción práctica (how-to) reproducible paso a paso. |
| OBJECTIVE | `OBJ` | `content/objectives/` | Meta del usuario ("crear una API") que enlaza conceptos, tecnologías, prerequisitos y procedimientos. |
| COMPARISON | `CMP` | `content/comparisons/` | Comparación explícita entre 2+ entidades, sin ganador universal. |
| DECISION | `DEC` | `content/decisions/` | Decisión técnica tomada (por el propio proyecto o documentada como referencia), con alternativas y justificación. |
| SOURCE | `SRC` | `content/sources/` | Fuente citable: URL, tipo, autoridad, fecha de consulta. |

**CLAIM y EVIDENCE no son entidades de archivo propio** — ver §4.

## 2. Atributos comunes a toda entidad (excepto SOURCE, que tiene forma propia)

```
id                 string   — ver ONTOLOGY.md §6 (sistema de IDs)
type               enum     — uno de los 12 tipos
category           string?  — subclasificación libre, opcional
canonical_name     string
aliases            string[] — ver §3
status             enum     — ciclo de vida, ver QUALITY.md §2
volatilidad        enum     — BAJA | MEDIA | ALTA | MUY_ALTA, ver QUALITY.md §4
created_at         date
updated_at         date
last_verified_at   date?
next_review_at     date?
relations          Relation[] — ver §7
claims             Claim[]    — ver §4, puede ser []
```

Un tipo puede añadir campos propios (p. ej. COMMAND añade `sintaxis`,
`parametros`, `so`; DECISION añade `alternativas`, `justificacion`). Los
campos type-specific obligatorios están en `schema/types.json`.

No existe un campo `confiabilidad` a nivel de entidad completa: la
confiabilidad vive **por claim** (una entidad puede tener una afirmación
verificada y otra pendiente de verificar a la vez — mezclarlas en un solo
estado global perdería información). El validador expone, como dato
derivado, el peor estado entre los claims de una entidad.

## 3. Identidad vs. búsqueda: por qué `aliases` no basta

`aliases` cubre sinónimos y nombres alternativos reales de la misma
entidad ("CSS Flexible Box Layout" es alias de "Flexbox"). **No** cubre
intenciones de búsqueda ("centrar un div" no es un alias de Flexbox: es
una pregunta que Flexbox puede responder). Las intenciones de búsqueda se
capturan en el campo type-specific `intenciones_busqueda` de PROBLEM y
PROCEDURE — no se inventan alias falsos solo para que el texto "aparezca".

## 4. CLAIM y EVIDENCE: por qué van embebidos, no como archivos propios

Una entidad puede tener docenas de afirmaciones puntuales. Darle a cada
`claim` un archivo y un ID en el registro global explotaría el número de
archivos sin aportar valor de navegación (nadie busca un claim de forma
aislada; se busca la entidad que lo contiene). Por eso:

- **CLAIM** vive como objeto dentro del array `claims` de su entidad, con
  una clave local (`c1`, `c2`, ...) — direccionable como
  `CSS-CON-00001#c1` cuando hace falta referenciarlo desde fuera (p. ej.
  desde un registro de impacto).
- **EVIDENCE** vive embebida dentro del claim (`claims[].evidence`), no
  como entidad propia, porque su único consumidor es el claim que la
  contiene.
- **SOURCE** sí es entidad propia con ID global, porque una misma fuente
  (p. ej. la documentación oficial de Git) respalda muchos claims en
  muchas entidades distintas — ahí sí hay reutilización real que
  justifica una identidad independiente.

Forma de un claim:

```json
{
  "key": "c1",
  "text": "Afirmación concreta y verificable, una sola idea por claim.",
  "kind": "HECHO | ESTANDAR | PRACTICA | RECOMENDACION | OPINION | INFERENCIA",
  "confiabilidad": "VERIFICADO | REQUIERE_CONTEXTO | REQUIERE_VERIFICACION | VERIFICACION_VENCIDA | NO_UTILIZAR",
  "evidence": {
    "source_id": "GRAL-SRC-00001",
    "excerpt": "Fragmento o paráfrasis directa de la fuente.",
    "method": "fetch_directo | busqueda_snippet | conocimiento_general_pendiente_de_verificacion",
    "retrieved_at": "2026-08-21"
  }
}
```

`kind` es obligatorio y separa explícitamente hecho verificable de
estándar, práctica, recomendación, opinión e inferencia (regla del
encargo §8) — el validador rechaza un claim `kind: OPINION` con
`confiabilidad: VERIFICADO` (una opinión no se "verifica", se atribuye).

Cuando `confiabilidad: VERIFICADO`, `evidence.source_id` es obligatorio y
debe resolver a una entidad SOURCE existente. Cuando `method:
conocimiento_general_pendiente_de_verificacion`, `confiabilidad` no puede
ser `VERIFICADO` — el validador lo bloquea. Esto es lo que impide que el
sistema se auto-certifique sin evidencia real.

## 5. Colapsos deliberados (qué NO se convirtió en entidad, y por qué)

| Sugerido en el encargo | Dónde vive realmente | Justificación |
|---|---|---|
| API, ENDPOINT, MODELO_IA, AGENTE, PROMPT, PROTOCOLO, ESTÁNDAR, PATRÓN, ARQUITECTURA, BASE_DE_DATOS, SERVICIO, RUNTIME, LIBRERÍA, FRAMEWORK, LENGUAJE, HERRAMIENTA | `TECHNOLOGY.category` o `CONCEPT.category` | Todas comparten el mismo ciclo de vida, los mismos campos y el mismo tipo de relaciones (depende_de, alternativa_a, documentado_por...). Separarlas en tipos distintos multiplicaría plantillas y validadores sin habilitar ninguna consulta nueva que `category` no resuelva. |
| VERSIÓN | Campo `versiones[]` dentro de TECHNOLOGY + `volatilidad` | Una versión no se consulta de forma aislada; siempre es "¿qué versión de X hace Y". Modelarla como entidad obligaría a una relación extra en cada claim sensible a versión sin beneficio de navegación. |
| CLAIM, EVIDENCIA | Embebidos — ver §4 | — |
| CÓDIGO (como entidad) | Bloques dentro de entradas + `schema/code-identification.json` (diccionario de patrones sintácticos → tecnología) | Un fragmento de código no tiene identidad propia fuera del ejemplo que lo contiene; lo que sí necesita entidad propia es el *diccionario* "¿de quién es esta sintaxis" — ver `SOURCES.md` no, ver `schema/code-identification.json`. |
| RELACIÓN (como archivo) | Array `relations[]` en cada entidad + vocabulario cerrado en `schema/relations.json` | Una relación no tiene ciclo de vida propio distinto del de la entidad que la declara. |

Si en el futuro alguno de estos colapsos deja de sostenerse (por ejemplo,
si `MODELO_IA` necesita campos que ninguna otra `TECHNOLOGY` necesita:
precios, límites de contexto, ventanas de verificación mensual — cosa que
de hecho ya ocurre, ver `QUALITY.md §4`), se separa en su propio tipo sin
romper compatibilidad: los IDs ya tienen prefijo de dominio, no de tipo
compartido.

## 6. Sistema de IDs

Formato: `<DOMINIO>-<TIPO>-<NNNNN>`

- `DOMINIO`: código corto de 2 a 6 letras mayúsculas del área/tecnología
  (`CSS`, `GIT`, `JS`, `VSC`, `GRAL` para contenido transversal que no
  pertenece a una sola tecnología, `MANUAL` para decisiones sobre el
  propio proyecto). No hay una lista cerrada de dominios: se crean bajo
  demanda y se registran en `registry/domains.json` la primera vez que se
  usan (evita reservar de antemano cientos de dominios que tal vez nunca
  se usen).
- `TIPO`: uno de los 12 códigos de §1.
- `NNNNN`: entero secuencial de 5 dígitos, único dentro de
  `DOMINIO-TIPO`, asignado por orden de alta en `registry/ids.ndjson`.

Ejemplos reales de este Fase 0: `CSS-CON-00001`, `GIT-CMD-00001`,
`MANUAL-DEC-00001`.

**Regla de no reutilización**: un ID, una vez emitido en
`registry/ids.ndjson`, no se vuelve a asignar aunque la entidad se
archive, se fusione o quede deprecated (ver QUALITY.md §2). El registro es
*append-only*: nunca se edita una línea existente, solo se añaden líneas
nuevas (una fusión añade una línea `status: FUSIONADO_EN` apuntando al ID
sobreviviente).

5 dígitos dan 99.999 entradas por combinación dominio-tipo antes de
necesitar un esquema de 6 — a la escala de "100.000 entradas" del
encargo (sección 58), eso es más que suficiente incluso concentrado en
`GRAL-CON`.

## 7. Relaciones

Vocabulario cerrado y pares inversos en `schema/relations.json`. El
validador aplica **simetría de pares inversos**: si `A --depende_de-->B`
existe, no exige (pero permite) declarar `B --prerequisito_obligatorio_de--> A`
explícitamente en B; en su lugar el índice de relaciones generado
(`indices/generated/relations-inversas.json`) las deriva automáticamente,
para no obligar a mantener ambas direcciones a mano (fuente de
duplicación e inconsistencia — sección 35/36 del encargo).

Relaciones del encargo que se fusionaron por ser sinónimos operativos:

- `genera` + `produce` → `produce`
- `documentado_por` + `respaldado_por` → `documentado_por` (una fuente que
  respalda un claim se declara en `claims[].evidence.source_id`, no como
  relación de la entidad completa; `documentado_por` a nivel de entidad
  se reserva para "esta entidad tiene una página de documentación
  oficial dedicada")

## 8. Objetivos y procedimientos

`OBJECTIVE` y `PROCEDURE` son los dos tipos "orientados a tarea" del
sistema (encargo §18-19). Se diferencian así:

- `OBJECTIVE` = lo que el usuario quiere lograr ("crear una API REST").
  No tiene pasos; tiene relaciones (`requiere`, `prerequisito_obligatorio_de`)
  hacia conceptos, tecnologías y procedimientos que sí los tienen.
- `PROCEDURE` = los pasos concretos para lograr una sub-tarea ("cómo
  centrar un elemento con Flexbox"). Tiene campo `pasos[]` ordenado y
  `resultado_esperado`.

## 9. Código: identificación de lenguaje/API

`schema/code-identification.json` es un diccionario (no una lista de
entidades) de patrones sintácticos reconocibles → tecnología, con nivel de
ambigüedad declarado. Ejemplo de una fila:

```json
{ "pattern": "useState(", "technology_id": "REACT-TEC-00001", "ambiguity": "baja" }
```

Se consulta, no se recorre por relaciones — es una tabla de lookup, igual
que `relations.json` y `states.json`.
