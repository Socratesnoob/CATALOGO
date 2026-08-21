# MANUAL-DEC-00001 — Arquitectura física del Manual: Markdown + JSON embebido

```json
{
  "id": "MANUAL-DEC-00001",
  "type": "DECISION",
  "canonical_name": "Arquitectura física del Manual Maestro",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "objetivo": "Elegir cómo almacenar físicamente cada entrada del Manual (texto + metadatos estructurados) de forma que sea legible, versionable en Git de forma útil, consultable por un agente de Claude Code sin herramientas extra, y sin infraestructura innecesaria para el volumen actual de contenido.",
  "restricciones": [
    "Cero dependencias npm nuevas obligatorias para leer/escribir entradas.",
    "Debe funcionar bien con `git diff`/`git blame` (texto plano, no binario).",
    "Debe ser legible y editable por un humano directamente, sin herramienta especial.",
    "Debe soportar trazabilidad claim → evidencia → fuente sin archivos adicionales por cada claim."
  ],
  "alternativas": [
    { "nombre": "Markdown + bloque JSON de metadatos embebido", "ventajas": ["Legible por humano y por agente sin parser especial (JSON.parse del bloque)", "Un solo archivo por entrada: imposible que texto y metadatos se desincronicen", "Diff/blame de Git útil"], "desventajas": ["Búsqueda estructurada compleja requiere generar índices aparte (mitigado: tools/validate.mjs los genera)"] },
    { "nombre": "JSON/YAML puro por entrada (sin prosa Markdown)", "ventajas": ["100% machine-readable de entrada"], "desventajas": ["Peor para redactar/leer contenido narrativo (definiciones, ejemplos extensos)"] },
    { "nombre": "SQLite", "ventajas": ["Consultas relacionales reales", "Transaccional"], "desventajas": ["Binario: diff/merge en Git ilegible y conflictivo", "Dependencia de build/lectura adicional", "Sobredimensionado para cientos-miles de entradas editadas a mano"] },
    { "nombre": "Base de datos vectorial / embeddings como almacén primario", "ventajas": ["Búsqueda semántica"], "desventajas": ["Requiere infraestructura externa o proceso de indexado con costo recurrente", "No resuelve por sí sola la trazabilidad claim→fuente", "Prematuro sin corpus que lo justifique"] }
  ],
  "decision": "Markdown con un bloque JSON embebido de metadatos como primer elemento del archivo, uno por entrada. Índices y vistas estructuradas se generan desde este contenido, nunca se mantienen a mano.",
  "justificacion": "Es la única opción simultáneamente legible por humanos, versionable de forma útil en Git, y consultable por un agente de Claude Code con sus herramientas estándar (Read/Grep/Glob) sin infraestructura adicional — cumple las 4 restricciones a la vez sin sacrificar ninguna.",
  "consecuencias": [
    "La búsqueda estructurada (por tipo, por relación) depende de que el validador regenere `indices/generated/` — si no se corre, los índices quedan desactualizados (mitigado: el validador lo advierte comparando timestamps).",
    "No hay búsqueda semántica nativa; se resuelve declarando `intenciones_busqueda[]` explícitas en PROBLEM/PROCEDURE en vez de inferencia en tiempo de consulta."
  ],
  "fecha": "2026-08-21",
  "relations": [],
  "claims": []
}
```

## Objetivo

Ver bloque de metadatos.

## Alternativas consideradas

Ver tabla completa en `ARCHITECTURE.md §1` — este archivo formaliza esa
misma decisión como entidad `DECISION` consultable, en vez de dejarla
solo como prosa en un documento de gobierno.

## Decisión

Markdown + bloque JSON embebido.

## Cuándo reevaluar esta decisión

Ver `ARCHITECTURE.md §4` ("Umbral de reevaluación de la arquitectura
física") — condiciones concretas, no "revisar algún día".
