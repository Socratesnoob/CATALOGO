# Fuentes: modelo y protocolo de investigación

## 1. Fuente como entidad

Toda `SOURCE` (`content/sources/*.md`) registra, cuando esté disponible:

```json
{
  "id": "GRAL-SRC-00001",
  "type": "SOURCE",
  "url": "https://...",
  "titulo": "...",
  "tipo": "documentacion_oficial | especificacion | repositorio_oficial | changelog | release_notes | migration_guide | security_advisory | fuente_secundaria",
  "autor_organizacion": "...",
  "version_documentada": "...",
  "fecha_publicacion": "YYYY-MM-DD | null",
  "fecha_consulta": "YYYY-MM-DD",
  "estado": "ACTIVA | CADUCADA | INACCESIBLE",
  "autoridad": "primaria | secundaria",
  "area": "..."
}
```

Jerarquía de preferencia (encargo §5): documentación oficial >
especificación > repositorio oficial > organismo responsable > fuente
técnica de alta autoridad > fuente secundaria confiable. `autoridad:
secundaria` no es un motivo de rechazo automático, pero un claim
`VERIFICADO` respaldado solo por una fuente secundaria debe decirlo
explícitamente en `evidence.excerpt`.

## 2. Protocolo de investigación (encargo §6), aplicado

1. Identificar la afirmación exacta a verificar (no "verificar Git", sino
   "verificar qué hace `git commit` sin flags").
2. Determinar qué evidencia la demostraría (la propia definición del
   comando en la documentación oficial).
3. Buscar la fuente primaria (`git-scm.com/docs/git-commit`).
4. Si la primaria no es accesible, buscar fuentes adicionales o un método
   alternativo de verificación — ver §3, limitación real encontrada en
   este mismo Fase 0.
5. Determinar versión/contexto (¿esta documentación es de la versión de
   Git que nos importa, o de otra?).
6. Extraer evidencia (fragmento textual o paráfrasis fiel).
7-10. Registrar fuente, fecha, versión y asociarlas al claim — esto es
   exactamente la forma de `claims[].evidence` en `ONTOLOGY.md §4`.
11. Evaluar confiabilidad (primaria/secundaria, vigente/desactualizada).
12. Publicar el claim con el estado que corresponda — nunca `VERIFICADO`
   si algún paso anterior quedó incompleto.

## 3. Limitación real detectada en este entorno (transparencia, encargo §68)

Durante la Fase 0 se intentó verificar dos claims mediante `WebFetch`
directo a `developer.mozilla.org` y `git-scm.com`. Ambos fueron
bloqueados por la política de egress de red del entorno de ejecución
(`EGRESS_BLOCKED`, dominio no permitido) — no es una limitación del
Manual, es una restricción del sandbox de esta sesión. La verificación se
completó igual usando `WebSearch` (que sí tiene salida a estos dominios a
través de resultados indexados) y quedó registrada honestamente como
`method: busqueda_snippet` en vez de `fetch_directo` — ver
`content/sources/GRAL-SRC-00001-mdn-flexbox.md` y
`GRAL-SRC-00002-git-scm-git-commit.md`. Esto es importante para quien
continúe el proyecto en otro entorno: si `WebFetch` sí tiene salida a
documentación oficial ahí, se puede re-verificar con `method:
fetch_directo` y subir la confianza de la cita sin cambiar el claim en sí.

## 4. Fuentes primarias por tecnología (encargo §44)

Para cada tecnología, cuando existan, identificar y enlazar como `SOURCE`
independientes: documentación oficial, especificación, repositorio
oficial, changelog, guía de migración, avisos de seguridad, notas de
versión. No se asume que las 6 existen para toda tecnología (p. ej. una
librería pequeña puede no tener "migration guide" formal) — el validador
no exige las 6, exige que las que se citen existan como entidad `SOURCE`.

## 5. Fuentes caducadas o inaccesibles

Si una URL deja de responder o cambia de contenido de forma incompatible
con lo citado: `estado: INACCESIBLE` o `CADUCADA` en la `SOURCE`, **sin
borrarla**. Todo claim que dependía de ella pasa a `REQUIERE_VERIFICACION`
(no automáticamente a `NO_UTILIZAR`: la fuente inaccesible no prueba que
el claim sea falso) — el impact analysis de `QUALITY.md §7` es lo que
localiza esos claims.
