# Manual Maestro Funcional de Desarrollo, Tecnología e Inteligencia Artificial

> Estado del proyecto: **Fase 0 completa** (arquitectura — ver
> `FASE-0-INFORME.md`) **+ Fases 1-6 de contenido real en curso** (ver
> `CHANGELOG.md` para el detalle de cada una). El usuario autorizó
> explícitamente continuar más allá del punto de detención de Fase 0 y
> encadenar fases sin pausar a pedir aprobación en cada una. Hoy: 74
> entradas (fundamentos de Git, HTML, CSS, JavaScript y Python), todas
> validadas, con trazabilidad claim→fuente real donde se indica
> `VERIFICADO`.

## Qué es esto

Una base de conocimiento técnica — no un curso, no un libro lineal, no una
copia de documentación existente — que combina enciclopedia, diccionario
técnico, cheat sheet, banco de errores, catálogo de comandos y sistema de
comparaciones/decisiones, todo con **trazabilidad claim → evidencia →
fuente** y estados explícitos de confiabilidad.

Sirve dos modos de uso con el mismo conocimiento subyacente:

- **Modo aprendizaje**: el usuario quiere entender algo desde cero
  (`nivel`, `prerequisitos`, `siguiente_concepto`).
- **Modo consulta**: el usuario ya conoce el concepto y necesita una
  respuesta rápida (`referencia_rápida`, comandos, atajos, definiciones).

## Por qué vive aquí, separado de la app

Este repositorio (`CATALOGO`) aloja actualmente un prototipo de e-commerce
de cosméticos (`server/`, `public/`) sin relación temática con el Manual.
La rama de trabajo (`claude/manual-maestro-dev-ia-2rl2q3`) fue creada
específicamente para este nuevo proyecto, así que se construyó como un
árbol independiente bajo `manual/` para no interferir con la aplicación
existente. Ver `FASE-0-INFORME.md §1` para el detalle de esta decisión.

## Mapa del directorio

```
manual/
  README.md              → este archivo
  ARCHITECTURE.md         → arquitectura física y capas del sistema
  ONTOLOGY.md              → entidades, relaciones, sistema de IDs
  QUALITY.md                → veracidad, estados, volatilidad, ciclo de vida
  SOURCES.md                 → modelo de fuentes y protocolo de investigación
  CONTRIBUTING.md             → cómo añadir/actualizar una entrada
  CHANGELOG.md                 → historial de cambios de la infraestructura
  DEFINITION_OF_DONE.md         → checklist formal de Fase 0
  FASE-0-INFORME.md              → informe final de Fase 0 (36 secciones)

  registry/               → ledger de IDs (fuente de verdad anti-colisión)
  schema/                  → tipos, relaciones y estados en formato máquina
  templates/                → una plantilla .md por tipo de entidad
  content/                  → entradas reales (ahora: solo 13 de ejemplo)
  indices/generated/         → índices generados por el validador — NO EDITAR
  tools/                       → validate.mjs y sus módulos
```

## Cómo consultar

Todavía no hay buscador. Con 13 entradas, `grep`/`Grep` sobre `manual/content`
es más que suficiente; ver `ARCHITECTURE.md §Búsqueda` para el umbral en el
que esto deja de ser cierto y qué se hace entonces.

## Cómo validar

```bash
node manual/tools/validate.mjs
```

Revisa formato de IDs, unicidad, referencias rotas, vocabulario de
relaciones, estados válidos, trazabilidad claim→fuente cuando
`confiabilidad: VERIFICADO`, huérfanos y duplicados; y regenera
`manual/indices/generated/`. Ver `manual/tools/README.md`.

## Cómo añadir una entrada nueva

Ver `CONTRIBUTING.md`. Resumen: elegir plantilla → pedir ID al registro →
redactar → clasificar claims → citar fuente si aplica → validar → commit.
