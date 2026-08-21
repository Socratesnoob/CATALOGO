# CSS-TEC-00001 — CSS

```json
{
  "id": "CSS-TEC-00001",
  "type": "TECHNOLOGY",
  "category": "estandar",
  "canonical_name": "CSS",
  "aliases": ["Cascading Style Sheets", "hojas de estilo en cascada"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "proposito": "Describir la presentación visual (layout, color, tipografía, animación) de un documento HTML sin mezclar esa información con el contenido/estructura.",
  "categoria_tecnologia": "estandar",
  "mantenedor": "W3C CSS Working Group",
  "versiones": [
    { "version": "CSS3 (modular, sin número de versión único)", "estado": "actual", "fecha": null }
  ],
  "relations": [
    { "type": "contiene", "target": "CSS-CON-00001" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "CSS se especifica en módulos independientes (CSS3 no es una única especificación monolítica), mantenidos por el W3C CSS Working Group.",
      "kind": "ESTANDAR",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo, no verificado contra la especificación del W3C en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Propósito

Separar presentación de estructura: HTML describe qué es cada parte de un
documento, CSS describe cómo se ve.

## Ecosistema y mantenedor

Mantenido por el W3C CSS Working Group. *(Claim `c1` — pendiente de
verificación directa contra la fuente oficial del W3C; ver estado en el
bloque de metadatos.)*

## Conceptos clave

Ver `CSS-CON-00001` (Flexbox) — entrada de ejemplo de este Fase 0.

## Fuentes

Ninguna todavía con `confiabilidad: VERIFICADO` a nivel de esta entidad
(el claim verificado sobre Flexbox vive en `CSS-CON-00001`, no aquí) —
ejemplo deliberado de una entidad honesta sobre lo que falta por
verificar, en vez de forzar un estado `VERIFICADO` sin evidencia.
