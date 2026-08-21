# GIT-CON-00003 — .gitignore

```json
{
  "id": "GIT-CON-00003",
  "type": "CONCEPT",
  "category": "git-fundamentos",
  "canonical_name": ".gitignore",
  "aliases": ["gitignore"],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "definicion_simple": "Un archivo que le dice a Git qué archivos o carpetas ignorar por completo.",
  "definicion_tecnica": "Archivo de texto plano, uno por directorio (o global), con patrones de rutas que Git excluye de `git status`, `git add .` y del seguimiento en general, salvo que ya estuvieran rastreados antes de añadirse al patrón.",
  "nivel": 1,
  "relations": [
    { "type": "pertenece_a", "target": "GIT-TEC-00001" },
    { "type": "relacionado_con", "target": "GIT-CMD-00003" }
  ],
  "claims": [
    {
      "key": "c1",
      "text": "Los patrones listados en un archivo `.gitignore` excluyen las rutas coincidentes de aparecer como 'untracked' en `git status`, salvo que ya estuvieran rastreadas por Git antes de agregarse al patrón.",
      "kind": "HECHO",
      "confiabilidad": "REQUIERE_VERIFICACION",
      "evidence": {
        "source_id": null,
        "excerpt": "Conocimiento general del modelo, no verificado contra la documentación oficial de gitignore en esta sesión.",
        "method": "conocimiento_general_pendiente_de_verificacion",
        "retrieved_at": "2026-08-21"
      }
    }
  ]
}
```

## Definición simple

Un archivo que le dice a Git qué archivos o carpetas ignorar por
completo.

## Definición técnica

Ver bloque de metadatos.

## Cuándo usar

Para excluir artefactos generados (`node_modules/`, `dist/`, archivos de
configuración local con secretos) del control de versiones.

## Ejemplo mínimo

```
node_modules/
.env
*.log
```

## Cuándo no usar

Para "sacar" del historial un archivo que ya fue commiteado antes:
`.gitignore` solo evita que se vuelva a rastrear desde ahora, no borra lo
que ya está en el historial (para eso hace falta `git rm --cached`, no
documentado en esta ronda).
