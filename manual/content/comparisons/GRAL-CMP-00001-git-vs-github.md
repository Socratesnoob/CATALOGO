# GRAL-CMP-00001 — Git vs GitHub

```json
{
  "id": "GRAL-CMP-00001",
  "type": "COMPARISON",
  "canonical_name": "Git vs GitHub",
  "aliases": [],
  "status": "PUBLICADO",
  "volatilidad": "BAJA",
  "created_at": "2026-08-21",
  "updated_at": "2026-08-21",
  "last_verified_at": null,
  "next_review_at": null,
  "elementos_comparados": ["Git", "GitHub"],
  "criterios": ["qué es", "dónde corre", "qué problema resuelve", "dependencia mutua"],
  "conclusion_contextual": "No son alternativas entre sí: Git es la herramienta de control de versiones que se usa con o sin GitHub; GitHub es un servicio de hosting (entre otras cosas) para repositorios Git. La pregunta 'Git o GitHub' suele malinterpretar la relación entre ambos.",
  "relations": [
    { "type": "relacionado_con", "target": "GIT-TEC-00001" }
  ],
  "claims": []
}
```

## Qué se compara — y qué NO se compara

Esta comparación existe porque "¿cuál es la diferencia entre Git y
GitHub?" es una de las preguntas de confusión más frecuentes (citada
explícitamente como ejemplo en el encargo original de este proyecto).
**No** son alternativas intercambiables: son cosas de categorías
distintas.

## Criterios

| Criterio | Git | GitHub |
|---|---|---|
| Qué es | Software de control de versiones distribuido | Servicio de hosting de repositorios (entre otras funciones: PRs, issues, CI) |
| Dónde corre | Localmente en tu máquina (y en cualquier servidor que quieras) | En los servidores de GitHub (propiedad de Microsoft) |
| Se puede usar sin el otro | Sí — Git funciona 100% local, sin ninguna cuenta ni servicio | No tiene sentido usar GitHub sin Git: aloja repositorios Git |

## Diferencias

Git es la herramienta; GitHub es un producto construido *sobre* Git,
igual que existen GitLab o Bitbucket.

## Ventajas y limitaciones de cada uno

Comparar "ventajas de Git" contra "ventajas de GitHub" no es la
pregunta correcta dado que uno depende del otro — ver conclusión.

## Casos de uso recomendados

- Usar solo Git: proyecto personal sin necesidad de colaboración remota
  ni backup en la nube.
- Usar Git + GitHub (o equivalente): cualquier colaboración con otras
  personas, o simplemente querer un respaldo remoto del historial.

## Conclusión contextual

Ver `conclusion_contextual` en el bloque de metadatos — deliberadamente
sin "ganador", porque no compiten entre sí (regla de comparación del
encargo §27: nunca declarar un ganador universal sin contexto — aquí ni
siquiera hay una competencia real que resolver).
