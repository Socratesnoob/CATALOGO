# Definition of Done — Fase 0

Checklist formal (encargo §62). Cada ítem indica dónde vive la evidencia
de que está cumplido y, cuando aplica, su alcance real (Fase 0 entrega
arquitectura + ejemplos, no contenido masivo — encargo §66).

- [x] **Arquitectura** — `ARCHITECTURE.md`: física (Markdown+JSON, con
      alternativas evaluadas y umbral de reevaluación) y de capas.
- [x] **Ontología** — `ONTOLOGY.md`: 12 tipos de entidad, con
      justificación explícita de qué se colapsó y por qué (§5).
- [x] **Entidades** — 14 entradas de ejemplo en `content/`, una o más por
      cada uno de los 12 tipos. *Alcance: demostración, no cobertura de
      ninguna tecnología.*
- [x] **Relaciones** — vocabulario cerrado en `schema/relations.json`
      (30 tipos con pares inversos), usado y validado en las entradas de
      ejemplo; índice inverso derivado automáticamente.
- [x] **IDs** — `ONTOLOGY.md §6` + `registry/ids.ndjson` (append-only,
      14 IDs emitidos, 0 colisiones) + `--next-id` en el validador.
- [x] **Claims** — modelo embebido con `kind` + `confiabilidad`,
      `ONTOLOGY.md §4`; validado que `OPINION`/`INFERENCIA` no puedan ser
      `VERIFICADO`.
- [x] **Evidencia** — `claims[].evidence` con `method` explícito
      (`fetch_directo`/`busqueda_snippet`/pendiente); 2 claims reales
      verificados por `busqueda_snippet` ante bloqueo de `fetch_directo`
      (documentado en `SOURCES.md §3`).
- [x] **Fuentes** — 2 entidades `SOURCE` reales (MDN, git-scm.com), con
      URL, autoridad, fecha de consulta.
- [x] **Verificación** — protocolo de 12 pasos aplicado y documentado en
      `SOURCES.md §2`; estados en `QUALITY.md §3`.
- [x] **Volatilidad** — 4 niveles con intervalo de revisión justificado
      como política propia del proyecto, no como hecho externo
      (`QUALITY.md §4`).
- [x] **Versionado** — campo `versiones[]` en TECHNOLOGY;
      `ONTOLOGY.md §5` justifica no separarlo como entidad propia.
- [x] **Búsqueda** — estado actual (Grep/índices generados) y umbral de
      cuándo deja de bastar, documentados en `ARCHITECTURE.md §5`.
      *No implementado: motor de búsqueda — no lo requiere el volumen
      actual.*
- [x] **Aprendizaje** — `nivel` (1-5) en CONCEPT, `prerequisitos` vía
      relaciones, dos modos de uso descritos en `README.md`.
- [x] **Índices** — 5 índices generados automáticamente
      (`indices/generated/`), regenerados y verificados en esta sesión.
      *Alcance: los que tienen sentido con 14 entradas — el encargo pide
      11 índices distintos (§48); con este volumen, generarlos todos por
      separado sería infraestructura sin uso real. `por-tipo.json` y
      `por-dominio.json` cubren tecnologías/comandos/atajos/errores/etc.
      por filtrado; se separan en archivos propios en cuanto el volumen
      lo justifique (mismo umbral que `ARCHITECTURE.md §4`).*
- [x] **Cobertura** — matriz de tipos como concepto documentado en
      `ONTOLOGY.md §1`; *matriz de cobertura por tecnología (básico/
      intermedio/avanzado/etc., encargo §38) explícitamente NO
      instanciada — no hay tecnologías con contenido real todavía que
      cubrir; se crea en Fase 1 cuando exista la primera tecnología con
      múltiples entradas.*
- [x] **Actualización** — ciclo `CAMBIO_DETECTADO → ... → PUBLICACIÓN`
      es el mismo ciclo de vida de `QUALITY.md §2`, reutilizado sin
      duplicar un segundo diagrama de estados.
- [x] **Impacto** — `validate.mjs --impact <ID>` probado end-to-end
      contra `GRAL-SRC-00001`.
- [x] **Duplicados** — detector de `canonical_name`+`type` repetido,
      probado (0 duplicados en el corpus actual).
- [x] **Contradicciones** — taxonomía de 6 tipos documentada
      (`QUALITY.md §5`); *sin detector automático — distinguir
      `CONTRADICCION_REAL` de una diferencia por versión/plataforma
      requiere lectura semántica que no es automatizable con las
      herramientas de este Fase 0; queda como revisión humana asistida
      por el índice `--impact`.*
- [x] **Omisiones** — ver `FASE-0-INFORME.md §4` (lista explícita de qué
      falta y por qué se dejó fuera a propósito).
- [x] **Validadores** — `tools/validate.mjs` probado con caso positivo
      (14 entradas, 0 errores) y caso negativo (entrada rota con ID no
      registrado, referencia rota y claim sin evidencia — las 3 detectadas
      correctamente, exit code 1).
- [x] **Seguridad** — `ARCHITECTURE.md §6` últimos párrafos: sin
      secretos en el repo, registro append-only (sin borrado
      destructivo posible por error de escritura).
- [x] **Documentación** — `README.md`, `ARCHITECTURE.md`, `ONTOLOGY.md`,
      `QUALITY.md`, `SOURCES.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, este
      archivo, y `CLAUDE.md` de raíz de repo.
- [x] **Auditoría final** — `FASE-0-INFORME.md §65` (las 11 preguntas de
      auto-auditoría del encargo, respondidas).

## Fuera de alcance de Fase 0 (a propósito, encargo §66)

Ningún capítulo de HTML/CSS/JS/Python/IA/Git completo. Las 14 entradas
existentes son deliberadamente heterogéneas (tocan CSS, Git, VS Code, JS,
y el propio Manual) precisamente para no parecer el arranque de un
capítulo — son prueba de plantilla, no contenido a expandir línea por
línea en la siguiente sesión sin decisión explícita de arrancar Fase 1.
