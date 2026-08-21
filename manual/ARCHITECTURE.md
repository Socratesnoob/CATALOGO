# Arquitectura física

## 1. Decisión de formato de almacenamiento

Evaluadas 4 opciones (registrado formalmente como `MANUAL-DEC-00001` en
`content/decisions/`, con más detalle que este resumen):

| Opción | A favor | En contra |
|---|---|---|
| **Markdown + bloque JSON de metadatos** (elegida) | Legible por humanos y por Claude Code sin herramienta extra; diff/blame de Git funciona línea a línea; cero dependencias nuevas en el repo; cada entrada es auto-contenida y portable | Requiere disciplina de formato; búsqueda estructurada exige generar índices aparte |
| JSON/YAML puro por entrada | Machine-readable "de serie" | Peor para lectura/edición humana directa; el contenido narrativo (definiciones, ejemplos) no encaja bien en JSON |
| SQLite | Consultas relacionales reales, transaccional | Binario en Git (diff ilegible, merge conflictivo); añade una dependencia de build/lectura; sobredimensionado para cientos–miles de entradas editadas a mano |
| Vector DB / embeddings | Búsqueda semántica | Requiere infraestructura externa o proceso de indexado con costo; no resuelve trazabilidad claim→fuente; prematuro sin corpus que lo justifique |

Ganó Markdown + JSON embebido por ser la única opción que es simultáneamente
legible, versionable de forma legible en Git, sin dependencias nuevas, y
consultable por un agente de Claude Code con sus herramientas estándar
(Read/Grep/Glob) sin infraestructura adicional. Esta es una decisión de
**hoy**, no permanente — ver §4 "Umbral de reevaluación".

## 2. Capas (separación conceptual, encargo §50)

```
CAPA DE CONOCIMIENTO        manual/content/**/*.md   (texto + metadatos embebidos)
CAPA DE METADATOS            (el bloque JSON dentro de cada .md — no un archivo aparte)
CAPA DE FUENTES Y EVIDENCIA   manual/content/sources/*.md + claims[].evidence embebida
CAPA DE ÍNDICES                manual/indices/generated/*  (GENERADOS, nunca editados a mano)
CAPA DE VALIDACIÓN              manual/tools/validate.mjs + manual/schema/*.json
CAPA DE AUTOMATIZACIÓN            manual/tools/ (scripts Node, sin dependencias npm nuevas)
CAPA DE DOCUMENTACIÓN DEL SISTEMA  manual/*.md de nivel raíz (este árbol de gobierno)
```

La capa de metadatos vive dentro de la de conocimiento a propósito (un solo
archivo por entrada, no dos sincronizados a mano) — es la simplificación
más importante de este diseño y la que más protege contra "duplicados"
(encargo §35): no puede haber texto y metadatos desincronizados si están
en el mismo archivo.

## 3. Forma de una entrada

```markdown
# CSS-CON-00001 — Flexbox

​```json
{ "id": "CSS-CON-00001", "type": "CONCEPT", ... }
​```

## Definición simple
...
## Definición técnica
...
(resto de secciones según la plantilla del tipo, ver templates/)
```

El validador extrae el primer bloque ` ```json ` del archivo — no requiere
un parser YAML (cero dependencias nuevas) y JSON es inequívoco (sin
ambigüedades de indentación como YAML).

## 4. Umbral de reevaluación de la arquitectura física

No sobre-diseñar para 100.000 entradas hoy (encargo §58), pero dejar
escrito cuándo reevaluar:

- **Búsqueda por texto libre / grep dejó de ser instantánea** (en la
  práctica, más de ~5.000–10.000 archivos): considerar un índice invertido
  generado (no una base de datos nueva todavía) antes de dar el salto a
  SQLite/vector DB.
- **Se necesita búsqueda semántica real** ("qué se relaciona con esto"
  más allá de relaciones declaradas explícitamente): ahí sí se justifica
  una capa de embeddings *adicional* (no sustituta) sobre el mismo
  contenido Markdown — el Markdown sigue siendo la fuente de verdad,
  el índice vectorial se regenera desde él.
- **Escritura concurrente por múltiples agentes** empieza a producir
  conflictos de merge frecuentes en `registry/ids.ndjson`: pasar de
  archivo plano a una asignación de IDs por rango reservado por agente
  (ver §56 del encargo, "recuperación" — ya mitigado parcialmente porque
  el registro es append-only).

Ninguno de estos umbrales se cruza con 13 entradas de ejemplo. Se documentan
para que la Fase 1+ no tenga que re-litigar la decisión desde cero.

## 5. Búsqueda (estado actual y ruta de crecimiento)

Hoy: `Grep`/`Glob` de Claude Code sobre `manual/content/**` es la interfaz
de búsqueda — funciona porque `canonical_name`, `aliases` y el texto
narrativo están en texto plano indexable por regex. Los índices generados
(`indices/generated/`) precomputan las vistas que grep no resuelve bien
(por tipo, alfabético, por dominio, por nivel) para que una consulta no
tenga que recorrer todo el árbol cada vez.

**Búsqueda por intención** ("quiero centrar un div" → debe encontrar
Flexbox aunque esas palabras no estén en el título, encargo §47): se
resuelve con el campo `intenciones_busqueda[]` de PROBLEM/PROCEDURE (ver
`ONTOLOGY.md §3`), no intentando adivinar intención en tiempo de consulta.
Es una decisión consciente: declarar la intención en la entrada cuesta
poco al redactar y es 100% determinística; inferirla en tiempo de consulta
requeriría NLP/embeddings sin garantía de precisión.

## 6. Integración con Claude Code

Decisión explícita (encargo §51): **no** concentrar toda la lógica en un
único `CLAUDE.md`. Reparto:

- `CLAUDE.md` (raíz del repo, nuevo — el repo no tenía ninguno) — solo lo
  esencial y permanente: qué es este repo (dos proyectos independientes:
  `server/`+`public/` y `manual/`), dónde está cada uno, y la única regla
  dura que no debe olvidarse nunca: no editar a mano `manual/indices/generated/`
  ni reutilizar un ID retirado de `manual/registry/ids.ndjson`.
- **Skill** `.claude/skills/manual-nueva-entrada/` — el procedimiento
  completo (elegir tipo → pedir ID → plantilla → clasificar claims → citar
  fuente → validar) vive aquí, no en CLAUDE.md, porque es un procedimiento
  largo y especializado que solo se invoca al añadir contenido, no en
  cada sesión.
- **Subagentes**: evaluados y **descartados** por ahora (encargo §52). Con
  13 entradas y un único colaborador humano, un subagente `VERIFIER` o
  `AUDITOR` separado añadiría coordinación (evitar que dos agentes editen
  el mismo archivo o el mismo rango del registro de IDs) sin resolver un
  problema real todavía. El validador (`tools/validate.mjs`) cubre hoy el
  rol de "verificador estructural" sin necesitar ser un agente. Se
  reevalúa si el proyecto pasa a tener redacción paralela por varios
  agentes a la vez.
- **Hooks**: evaluados y **descartados** por ahora. El candidato natural
  sería un hook `pre-commit`/`PostToolUse` que corra `validate.mjs`
  automáticamente tras editar `manual/content/`. No se implementa en Fase
  0 porque el encargo pide explícitamente no construir infraestructura
  antes de tener contenido real que la ejercite (encargo §66); queda
  anotado como primera mejora de Fase 1 en `CONTRIBUTING.md`.
- **Permisos**: ninguna acción de este árbol requiere permisos elevados
  (no hay secretos, no hay borrado destructivo automático). La única
  operación "peligrosa" — reescribir `registry/ids.ndjson` — es
  append-only por diseño, así que un error de escritura nunca destruye
  historial (encargo §53-54).
