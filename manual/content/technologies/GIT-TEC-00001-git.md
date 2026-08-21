# GIT-TEC-00001 — Git

```json
{
  "id": "GIT-TEC-00001",
  "type": "TECHNOLOGY",
  "category": "herramienta",
  "canonical_name": "Git",
  "aliases": ["git"],
  "status": "PUBLICADO",
  "volatilidad": "MEDIA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "proposito": "Sistema de control de versiones distribuido: registra el historial de cambios de un proyecto y permite ramas, fusiones y colaboración sin un servidor central obligatorio.",
  "categoria_tecnologia": "herramienta",
  "mantenedor": "Comunidad open source del proyecto Git",
  "versiones": [],
  "relations": [
    { "type": "contiene", "target": "GIT-CMD-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Git es un sistema de control de versiones distribuido (cada copia local tiene el historial completo, no solo un checkout parcial de un servidor central).",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo, no verificado contra fuente primaria en esta sesión (se verificó el comportamiento de `git commit` en GIT-CMD-00001, no esta afirmación general sobre Git como sistema).",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Registrar el historial de cambios de un proyecto de forma distribuida.

## Comandos

Ver `GIT-CMD-00001` (`git commit`) — entrada de ejemplo de este Fase 0.

## Nota sobre alcance de este ejemplo

Esta entidad demuestra el patrón "tecnología con un claim honestamente
`REQUIERE_VERIFICACION`" — a propósito, no todos los claims de las
entradas de ejemplo de Fase 0 están `VERIFICADO`: eso sería falsear la
proporción real de lo que se puede verificar con las herramientas
disponibles en una sesión. Ver `GIT-CMD-00001` para el claim que sí se
verificó con fuente real.
