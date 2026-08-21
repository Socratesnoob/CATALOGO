---
name: manual-nueva-entrada
description: Añadir o actualizar una entrada del Manual Maestro (manual/) siguiendo su ontología, sistema de IDs, protocolo de veracidad y validador. Usar cuando el usuario pida documentar una tecnología, concepto, comando, atajo, error, problema, procedimiento, objetivo, comparación o decisión dentro de manual/, o pida "añadir al manual" / "documentar X en el manual".
---

# Nueva entrada del Manual Maestro

Procedimiento completo — no duplicado aquí de forma resumida, sino
referenciado paso a paso para que se siga en orden real:

1. Lee `manual/CONTRIBUTING.md` completo antes de escribir nada — tiene
   los 9 pasos exactos y la lista de "qué NO hacer nunca".
2. Antes de crear una entidad nueva, busca si ya existe: `Grep` sobre
   `manual/content/**` por el nombre canónico y por posibles aliases.
3. Consulta `manual/ONTOLOGY.md §1` para elegir el tipo correcto entre
   los 12 disponibles — no crear un tipo nuevo sin releer `ONTOLOGY.md §5`
   (qué se colapsó y por qué) y confirmar con el usuario si de verdad no
   encaja en ninguno de los 12.
4. Pide el ID con `node manual/tools/validate.mjs --next-id <DOMINIO> <TIPO>`.
   Si el dominio no existe todavía en `manual/registry/domains.json`,
   añádelo primero con una descripción de una línea.
5. Copia la plantilla de `manual/templates/<tipo>.template.md` y
   complétala en `manual/content/<carpeta>/<ID>-<slug-en-minusculas>.md`.
6. Para cada afirmación factual, sé honesto sobre su estado — este es el
   punto que más se falla si se apura: `manual/QUALITY.md §0-§1` y
   `manual/SOURCES.md §2` (protocolo de 12 pasos). Si no vas a verificar
   contra una fuente primaria ahora mismo, el claim es
   `confiabilidad: REQUIERE_VERIFICACION` con
   `evidence.method: conocimiento_general_pendiente_de_verificacion` —
   el validador rechaza forzarlo a `VERIFICADO`.
7. Si verificas una fuente (con `WebFetch`/`WebSearch` u otra
   herramienta), crea o reutiliza una entidad `SOURCE` en
   `manual/content/sources/` con su propio ID, y enlázala desde
   `claims[].evidence.source_id`. Si `WebFetch` está bloqueado por
   política de red (como ocurrió en Fase 0, ver `manual/SOURCES.md §3`),
   usa `WebSearch` y registra `evidence.method: busqueda_snippet`
   honestamente, no `fetch_directo`.
8. Declara relaciones con el vocabulario cerrado de
   `manual/schema/relations.json` — no inventes un tipo de relación nuevo
   sin extender ese archivo primero.
9. Valida: `node manual/tools/validate.mjs`. No hagas commit con errores.
   Revisa cada advertencia con criterio (un huérfano puede ser aceptable
   si de verdad no hay nada relacionado todavía; un posible duplicado casi
   nunca lo es).
10. Si el usuario pide más de un puñado de entradas en una sola sesión
    (varias decenas), detente y confirma con él antes de seguir — Fase 0
    delimitó explícitamente que este proyecto no se convierte en
    generación masiva de contenido sin decisión consciente
    (`manual/DEFINITION_OF_DONE.md`, sección "Fuera de alcance").
