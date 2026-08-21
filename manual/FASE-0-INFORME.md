# Informe final — Fase 0: Auditoría, Investigación y Arquitectura

Manual Maestro Funcional de Desarrollo, Tecnología e Inteligencia
Artificial. Fecha: 2026-08-21.

## 1. Resumen ejecutivo

Se diseñó y construyó la arquitectura completa (ontología, IDs,
relaciones, estados de veracidad, volatilidad, ciclo de vida, validador,
generación de índices, plantillas, e integración mínima con Claude Code)
para una base de conocimiento técnica — no una app, no un CMS. Se
construyeron 14 entradas de ejemplo (13 entidades + 2 fuentes reales) que
ejercitan los 12 tipos de entidad definidos, y se probó el validador con
un caso positivo (0 errores) y uno negativo (detectó correctamente ID no
registrado, referencia rota, y un intento de marcar `VERIFICADO` un claim
sin evidencia real). **No se redactó ningún capítulo de contenido** — eso
queda explícitamente fuera de Fase 0.

## 2. Objetivo real identificado

No construir infraestructura de software por sí misma, sino una base de
conocimiento consultable en dos modos (aprendizaje/consulta) con
trazabilidad claim→evidencia→fuente como propiedad no negociable. La
infraestructura (validador, IDs, índices) existe únicamente para
sostener eso — se evitó deliberadamente convertirla en el centro del
proyecto (ver auditoría §65.11).

## 3. Auditoría de la especificación original

El encargo (71 secciones) es internamente coherente pero sobre-específica
en algunos puntos que, aplicados literalmente, habrían producido una
plataforma de software en vez de un manual (p. ej. §12 sugiere ~30 tipos
de entidad; §48 pide 11 índices separados). El encargo mismo lo anticipa
y autoriza la corrección ("si detectas una decisión técnica incorrecta,
propón una mejor y justifícala", §0). Se corrigió en esa dirección — ver
§5 y §6.

## 4. Omisiones detectadas (y qué se hizo)

- El encargo no contempla **qué pasa si el repositorio de destino no
  tiene relación temática con el Manual** — este es exactamente el caso
  (`CATALOGO` es un e-commerce de cosméticos). Se resolvió construyendo
  el Manual como árbol independiente (`manual/`) y documentándolo con
  transparencia en `README.md` en vez de ignorar la discrepancia.
- No se especifica un mecanismo concreto anti-colisión de IDs entre
  agentes concurrentes más allá de "no reutilizar" — se añadió el
  registro append-only (`registry/ids.ndjson`) como mecanismo concreto.
- No se especifica cómo distinguir claim de opinión de forma verificable
  por máquina — se añadió `claim_kind_incompatible_with_verificado` como
  regla dura del validador, no solo como guía de estilo.
- Dentro del propio Fase 0, quedan sin instanciar (a propósito, ver
  `DEFINITION_OF_DONE.md`): matriz de cobertura por tecnología, detector
  automático de contradicciones reales vs. diferencias de contexto, y
  los 11 índices separados del encargo §48 (se generaron 5, que cubren
  las mismas consultas por filtrado).

## 5. Inconsistencias detectadas

- El encargo pide simultáneamente "no sobrediseñar" (§58, §69, §70) y una
  lista de ~30 tipos de entidad + 11 índices + subagentes especializados
  (§12, §48, §52) — sobrediseño si se aplica literalmente. Resuelto a
  favor de la regla de no-desviación (§69), que el propio encargo marca
  como jerárquicamente superior ("si únicamente aumenta complejidad, no
  lo agregues").
- Pide `VERIFICACION` de información dinámica (§5) pero el entorno de
  ejecución bloqueó el acceso directo a los dos dominios de
  documentación oficial usados como prueba (`developer.mozilla.org`,
  `git-scm.com`) — ver §33 (riesgos) y `SOURCES.md §3` para cómo se
  resolvió sin violar la regla de veracidad.

## 6. Riesgos detectados

- **Egress de red restringido en este entorno** — degrada, no impide, la
  verificación (mitigado con `WebSearch` + registro honesto del método
  usado). Riesgo residual: quien continúe el proyecto en otro entorno
  debe saber que puede re-verificar con `fetch_directo` y subir la
  confianza de las 2 citas existentes.
- **El registro de IDs (`ids.ndjson`) es un único archivo** — con
  múltiples agentes escribiendo en paralelo, es un punto de conflicto de
  merge. Mitigado parcialmente por ser append-only (un conflicto de merge
  ahí es resoluble sin pérdida de datos, a diferencia de un conflicto en
  contenido); documentado el umbral de rediseño en `ARCHITECTURE.md §4`.
- **El validador no comprueba semántica de contenido** (que una fuente
  realmente diga lo que el claim afirma) — es una limitación conocida y
  documentada (`tools/README.md`), no oculta.

## 7. Correcciones realizadas

- Colapso deliberado de ~18 tipos sugeridos en 12 reales (`ONTOLOGY.md
  §5`), con tabla de justificación explícita por cada colapso.
- Fusión de relaciones sinónimas (`genera`+`produce`) y aclaración de
  cuándo `documentado_por` aplica a nivel de entidad vs. de claim.
- CLAIM/EVIDENCE modelados como sub-objetos embebidos, no como archivos
  con ID propio — evita explosión de archivos sin aportar navegación
  real (justificado en `ONTOLOGY.md §4`).
- 5 índices generados en vez de 11 — mismas consultas resueltas por
  filtrado sobre `por-tipo.json`/`por-dominio.json`.
- Subagentes y hooks evaluados y **descartados** para Fase 0 (no porque
  el encargo no los mencionara, sino porque aplicarlos hoy sería
  complejidad sin problema real que resolver — `ARCHITECTURE.md §6`).

## 8. Decisiones arquitectónicas

Ver `MANUAL-DEC-00001` (entidad formal) y `ARCHITECTURE.md §1`:
Markdown + bloque JSON embebido de metadatos, sobre JSON/YAML puro,
SQLite o vector DB, con umbral explícito de reevaluación
(`ARCHITECTURE.md §4`) en vez de una decisión "para siempre".

## 9. Ontología

12 tipos de entidad (`ONTOLOGY.md §1`): TECHNOLOGY, CONCEPT, VOCABULARY,
COMMAND, SHORTCUT, ERROR, PROBLEM, PROCEDURE, OBJECTIVE, COMPARISON,
DECISION, SOURCE. CLAIM/EVIDENCE embebidos (§4). Código identificado vía
diccionario de lookup, no como entidad (§9).

## 10. Entidades

14 archivos en `content/`: 2 `SOURCE` reales (MDN, git-scm.com), 2
`TECHNOLOGY` (CSS, Git), 1 `CONCEPT` (Flexbox), 1 `VOCABULARY` (commit),
1 `COMMAND` (`git commit`), 1 `SHORTCUT` (Quick Open de VS Code), 1
`ERROR` (TypeError de JS), 1 `PROBLEM` + 1 `PROCEDURE` (centrar con
Flexbox, enlazados entre sí), 1 `OBJECTIVE` (crear una API REST), 1
`COMPARISON` (Git vs GitHub), 1 `DECISION` (arquitectura del propio
Manual). Todas registradas en `registry/ids.ndjson`, todas validadas sin
error.

## 11. Relaciones

30 tipos de relación en `schema/relations.json`, con pares inversos
donde corresponde; el índice `relations-inversas.json` se genera, nunca
se mantiene a mano. Usadas realmente en las entradas de ejemplo:
`pertenece_a`, `contiene`, `relacionado_con`, `implementa`, `soluciona`,
`solucionado_por`.

## 12. Claims

Modelo con `kind` (6 valores) + `confiabilidad` (5 estados) por
afirmación, no por entidad completa (`ONTOLOGY.md §4`, `QUALITY.md §1`).
5 claims de ejemplo en el corpus: 2 `VERIFICADO` con evidencia real, 3
`REQUIERE_VERIFICACION` declarados honestamente como pendientes.

## 13. Evidencias

Embebidas en cada claim (`evidence.source_id` + `excerpt` + `method` +
`retrieved_at`). `method` distingue explícitamente `fetch_directo` de
`busqueda_snippet` de `conocimiento_general_pendiente_de_verificacion` —
y el validador prohíbe que la última sea `VERIFICADO`.

## 14. Fuentes

2 `SOURCE`: `GRAL-SRC-00001` (MDN, Flexbox) y `GRAL-SRC-00002`
(git-scm.com, `git commit`), ambas con URL real, autoridad `primaria`,
`fecha_consulta: 2026-08-21`, y nota honesta de que se verificaron vía
`WebSearch` por bloqueo de `WebFetch` directo en este entorno.

## 15. Sistema de verificación

Protocolo de 12 pasos aplicado dos veces de principio a fin
(`SOURCES.md §2`) para producir los 2 claims `VERIFICADO` reales del
corpus.

## 16. Sistema de versionado

`versiones[]` embebido en `TECHNOLOGY`; no se creó una entidad `VERSION`
separada (justificado en `ONTOLOGY.md §5`).

## 17. Sistema de volatilidad

4 niveles con intervalo de revisión sugerido, documentados como política
propia del proyecto (`QUALITY.md §4`), no como hecho verificado
externamente.

## 18. Sistema de IDs

Formato `DOMINIO-TIPO-NNNNN`, registro append-only, `--next-id` en el
validador probado con `CSS CON` → `CSS-CON-00002` (siguiente libre tras
el `CSS-CON-00001` existente).

## 19. Sistema de búsqueda

Hoy: Grep/Glob + 5 índices generados. Intención de búsqueda vía
`intenciones_busqueda[]` explícito en PROBLEM/PROCEDURE — probado en
`CSS-PRB-00001` ("centrar div" encuentra el problema de Flexbox aunque el
título no comparta esas palabras).

## 20. Sistema de aprendizaje

`nivel` (1-5) en CONCEPT + relaciones `prerequisito_obligatorio_de` /
`prerequisito_recomendado_de` — sin una ruta única forzada (encargo §17).

## 21. Sistema de consulta

Referencia rápida por entrada (`## Referencia rápida` en `CSS-CON-00001`)
+ los mismos índices generados sirven a ambos modos con el mismo
conocimiento subyacente (encargo §2).

## 22. Sistema de cobertura

Definido conceptualmente (`ONTOLOGY.md §1`, matriz de tipos); matriz de
cobertura por tecnología (básico/intermedio/avanzado/...) explícitamente
no instanciada — no hay contenido real de una tecnología todavía que
cubrir (`DEFINITION_OF_DONE.md`).

## 23. Sistema de actualización

Reutiliza el mismo ciclo de vida de 7 pasos (`QUALITY.md §2`) — no se
duplicó un segundo diagrama de estados para "actualización" como pedía
el encargo §45, por ser el mismo ciclo aplicado a una entrada existente.

## 24. Impact analysis

`validate.mjs --impact <ID>` probado contra `GRAL-SRC-00001`: encontró
correctamente los 2 claims de `CSS-CON-00001` que la citan.

## 25. Duplicados

Detector de `canonical_name`+`type` repetido, corrido contra el corpus:
0 duplicados.

## 26. Contradicciones

Taxonomía de 6 tipos documentada (`QUALITY.md §5`); sin detector
automático (requiere lectura semántica, ver riesgos §6). 0 contradicciones
en el corpus actual (no hay overlap temático suficiente para que surjan).

## 27. Omisiones (de la propia Fase 0)

Ver `DEFINITION_OF_DONE.md`, sección "Fuera de alcance" — lista
explícita y honesta, no implícita.

## 28. Arquitectura física

Markdown + JSON embebido, sin dependencias npm nuevas, cero
infraestructura de base de datos — ver §8 arriba y `ARCHITECTURE.md`.

## 29. Integración con Claude Code

`CLAUDE.md` de raíz mínimo (dos proyectos distintos en el mismo repo +
las 2 reglas duras). Skill `.claude/skills/manual-nueva-entrada/` con el
procedimiento completo. Subagentes y hooks evaluados y descartados por
ahora, con criterio explícito de cuándo reconsiderarlos
(`ARCHITECTURE.md §6`).

## 30. Seguridad

Sin secretos en el repo. Sin acciones destructivas automatizadas (el
registro de IDs es append-only por diseño). El único riesgo de
prompt-injection relevante a futuro es contenido citado de fuentes
externas (`SOURCES.md`) — mitigado porque `evidence.excerpt` es texto
citado, no ejecutado, y el validador no interpreta contenido de fuentes
como instrucciones.

## 31. Validadores

`tools/validate.mjs`: validación estructural + semántica + factual
parcial, generación de 5 índices, `--next-id`, `--impact`. Probado con
caso positivo (14/14 entradas, 0 errores) y caso negativo (entrada
deliberadamente rota: 4 errores detectados correctamente, incluyendo el
intento de marcar `VERIFICADO` sin evidencia — exactamente el escenario
que la regla de veracidad del encargo §4 busca impedir).

## 32. Archivos creados

```
CLAUDE.md (raíz)
.claude/skills/manual-nueva-entrada/SKILL.md
manual/README.md, ARCHITECTURE.md, ONTOLOGY.md, QUALITY.md, SOURCES.md,
       CONTRIBUTING.md, CHANGELOG.md, DEFINITION_OF_DONE.md,
       FASE-0-INFORME.md (este archivo)
manual/registry/README.md, domains.json, ids.ndjson
manual/schema/types.json, relations.json, states.json, code-identification.json
manual/templates/*.template.md (12 archivos)
manual/tools/validate.mjs, README.md
manual/content/**/*.md (14 entradas de ejemplo)
manual/indices/generated/*.json, alfabetico.md (5 archivos, generados)
package.json (raíz) — solo se añadió el script "validate:manual"
```

## 33. Qué quedó fuera y por qué

Todo capítulo de contenido real (HTML, CSS, JS, Python, IA, Git más allá
de las 3 entradas de ejemplo) — expresamente prohibido para Fase 0
(encargo §66, §71). Motor de búsqueda semántica, base de datos,
subagentes, hooks — evaluados y pospuestos con criterio explícito de
cuándo reconsiderarlos, no simplemente omitidos.

## 34. Riesgos residuales

Egress de red restringido en este entorno (§6); registro de IDs como
único punto de conflicto de merge bajo concurrencia alta (§6); ausencia
de detector automático de contradicciones reales (§26).

## 35. Definition of Done

Ver `DEFINITION_OF_DONE.md` — checklist completo, todos los ítems
marcados con su evidencia concreta o su alcance explícito cuando es
parcial a propósito.

## 36. Estado final de Fase 0

**Completa.** Arquitectura construida, documentada, poblada con ejemplos
representativos de los 12 tipos, validada automáticamente (positivo y
negativo), y auto-auditada (§65 abajo). No se inició Fase 1.

---

## Auditoría interna obligatoria (encargo §65)

1. **¿Qué falta?** Contenido real (a propósito). Detector automático de
   contradicciones reales vs. contextuales. Matriz de cobertura por
   tecnología instanciada.
2. **¿Qué está mal diseñado?** El registro de IDs en un solo archivo
   plano no escala bien a escritura concurrente masiva — aceptable hoy,
   con umbral de rediseño ya documentado.
3. **¿Qué podría fallar?** Que alguien edite `indices/generated/` a mano
   y el próximo `validate.mjs` lo sobrescriba sin aviso — mitigado
   documentándolo en 3 lugares (`README.md`, `CLAUDE.md`, cabecera de
   cada archivo generado).
4. **¿Qué ocurre con 100.000 entradas?** El formato de ID (5 dígitos) lo
   soporta; Grep deja de ser instantáneo mucho antes — ver umbral en
   `ARCHITECTURE.md §4`.
5. **¿Qué ocurre si una fuente cambia?** `estado: CADUCADA/INACCESIBLE`
   en la `SOURCE`, sin borrarla; los claims que dependían de ella bajan a
   `REQUIERE_VERIFICACION` (no automáticamente a `NO_UTILIZAR`) —
   localizables con `--impact`.
6. **¿Qué ocurre si un claim es incorrecto?** Pasa a `NO_UTILIZAR`, se
   conserva (no se borra), y `--impact` localiza quién más lo citaba.
7. **¿Qué ocurre si dos fuentes contradicen?** Se clasifica primero
   (`QUALITY.md §5`) antes de tocar ningún claim — solo una
   `CONTRADICCION_REAL` confirmada baja un claim a `NO_UTILIZAR`.
8. **¿Qué ocurre si una tecnología queda deprecated?** `status:
   DEPRECATED` + `relations: reemplazado_por` obligatoria hacia el
   sucesor si existe; el ID no se retira ni se reutiliza.
9. **¿Qué ocurre si Claude Code pierde contexto?** Todo el estado vive en
   archivos versionados en Git (no en memoria de sesión): `CLAUDE.md` +
   la skill son el punto de reentrada, y el registro append-only permite
   retomar sin recrear IDs.
10. **¿Qué ocurre si ejecutamos nuevamente Fase 0?** Es idempotente por
    diseño: el registro de IDs impide duplicar entidades (`validate.mjs`
    rechaza un ID reusado con tipo distinto), y este informe mismo sirve
    de checkpoint de qué ya existe — una segunda ejecución debería
    *detectar* el estado existente y no recrearlo, no repetirlo desde
    cero (encargo §55-56).
11. **¿Sigue siendo un Manual Maestro o se convirtió en una plataforma de
    software?** Sigue siendo un Manual: 14 archivos de contenido y 12
    plantillas son el "producto"; el validador es ~350 líneas sin
    dependencias, no un backend. Se descartaron activamente subagentes,
    hooks, base de datos y motor de búsqueda — precisamente para no
    cruzar esa línea. El riesgo real de "convertirse en plataforma"
    estaba en el propio encargo (§12, §48, §52) y se corrigió, no se
    ejecutó literalmente.
