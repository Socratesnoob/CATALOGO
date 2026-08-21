#!/usr/bin/env node
// manual/tools/validate.mjs
//
// Validador del Manual Maestro. Sin dependencias npm (solo módulos core de
// Node). Ver manual/tools/README.md para el resumen de uso y
// manual/QUALITY.md §6 para las tres capas de validación que implementa.
//
// Uso:
//   node manual/tools/validate.mjs                    → valida todo + regenera índices
//   node manual/tools/validate.mjs --next-id DOM TIPO  → siguiente ID libre (p.ej. CSS CON)
//   node manual/tools/validate.mjs --impact <ID>       → qué entidades citan/enlazan a <ID>
//
// Salida: 0 si no hay errores (warnings no bloquean); 1 si hay errores.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = join(ROOT, "content");
const REGISTRY_FILE = join(ROOT, "registry", "ids.ndjson");
const INDICES_DIR = join(ROOT, "indices", "generated");
const TODAY = new Date().toISOString().slice(0, 10);

const types = JSON.parse(readFileSync(join(ROOT, "schema", "types.json"), "utf8"));
const relationsSchema = JSON.parse(readFileSync(join(ROOT, "schema", "relations.json"), "utf8"));
const states = JSON.parse(readFileSync(join(ROOT, "schema", "states.json"), "utf8"));

const RELATION_NAMES = new Set(relationsSchema.relations.map((r) => r.name));
const RELATION_INVERSE = Object.fromEntries(
  relationsSchema.relations.filter((r) => r.inverse).map((r) => [r.name, r.inverse])
);

// SOURCE no está en schema/types.json (tiene forma propia, ver SOURCES.md).
const SOURCE_REQUIRED = ["id", "type", "url", "titulo", "tipo", "fecha_consulta", "estado", "autoridad", "area"];

const errors = [];
const warnings = [];
function err(file, msg) { errors.push(`[ERROR] ${relative(ROOT, file)}: ${msg}`); }
function warn(file, msg) { warnings.push(`[WARN]  ${relative(ROOT, file)}: ${msg}`); }

// ---------- 1. Cargar el registro de IDs (última línea por id = estado vigente) ----------

function loadRegistry() {
  const registry = new Map(); // id -> {type, domain, status, created_at}
  const raw = readFileSync(REGISTRY_FILE, "utf8").trim();
  if (!raw) return registry;
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    const row = JSON.parse(line);
    registry.set(row.id, row); // última línea gana → soporta retiro sin reutilización
  }
  return registry;
}

// ---------- 2. Recorrer el corpus y extraer el bloque ```json de cada entrada ----------

function walkMarkdown(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkMarkdown(full));
    else if (name.endsWith(".md")) out.push(full);
  }
  return out;
}

function extractMetadata(file) {
  const text = readFileSync(file, "utf8");
  const match = text.match(/```json\n([\s\S]*?)\n```/);
  if (!match) return { error: "No se encontró un bloque ```json``` de metadatos." };
  try {
    return { data: JSON.parse(match[1]) };
  } catch (e) {
    return { error: `JSON de metadatos inválido: ${e.message}` };
  }
}

// ---------- 3. Validar una entrada ----------

function validateEntity(file, data, registry, allIds, seenIds) {
  const idPattern = new RegExp(types.id_pattern);

  if (!data.id) { err(file, "Falta el campo 'id'."); return; }
  if (!idPattern.test(data.id)) err(file, `ID '${data.id}' no cumple el formato ${types.id_pattern}.`);

  if (seenIds.has(data.id)) err(file, `ID duplicado: '${data.id}' ya fue declarado en ${relative(ROOT, seenIds.get(data.id))}.`);
  else seenIds.set(data.id, file);

  const reg = registry.get(data.id);
  if (!reg) err(file, `ID '${data.id}' no está en registry/ids.ndjson (todo ID debe registrarse antes de usarse).`);
  else if (reg.status !== "ACTIVO") warn(file, `ID '${data.id}' está registrado con estado '${reg.status}', no ACTIVO.`);
  else if (reg.type !== data.type) err(file, `ID '${data.id}' registrado como tipo '${reg.type}' pero la entrada declara type '${data.type}'.`);

  if (data.type === "SOURCE") {
    for (const field of SOURCE_REQUIRED) {
      if (data[field] === undefined) err(file, `SOURCE: falta el campo obligatorio '${field}'.`);
    }
    if (data.estado && !states.source_estado.includes(data.estado)) err(file, `estado '${data.estado}' inválido para SOURCE.`);
    if (data.autoridad && !states.source_autoridad.includes(data.autoridad)) err(file, `autoridad '${data.autoridad}' inválida para SOURCE.`);
    return; // SOURCE no tiene relations/claims/status de ciclo de vida completo
  }

  const typeDef = types.types[data.type];
  if (!typeDef) { err(file, `type '${data.type}' no reconocido en schema/types.json.`); return; }

  for (const field of types.common_required) {
    if (data[field] === undefined) err(file, `Falta el campo común obligatorio '${field}'.`);
  }
  for (const field of typeDef.required || []) {
    if (data[field] === undefined) err(file, `Falta el campo obligatorio de ${data.type}: '${field}'.`);
  }

  const allStatus = [...states.lifecycle_status.chain, ...states.lifecycle_status.side_states];
  if (data.status && !allStatus.includes(data.status)) err(file, `status '${data.status}' no es un estado de ciclo de vida válido.`);
  if (data.volatilidad && !Object.keys(states.volatilidad).includes(data.volatilidad)) err(file, `volatilidad '${data.volatilidad}' inválida.`);

  if (data.status === "PUBLICADO" && data.next_review_at && data.next_review_at < TODAY) {
    warn(file, `next_review_at (${data.next_review_at}) ya venció — candidato a VERIFICACION_VENCIDA (QUALITY.md §2).`);
  }

  // --- relaciones ---
  for (const rel of data.relations || []) {
    if (!rel.type || !RELATION_NAMES.has(rel.type)) err(file, `Relación con tipo inválido: '${rel.type}' (ver schema/relations.json).`);
    if (!rel.target) { err(file, `Relación '${rel.type}' sin 'target'.`); continue; }
    if (!allIds.has(rel.target) && !registry.has(rel.target)) {
      err(file, `Relación '${rel.type}' apunta a '${rel.target}', que no existe en el corpus ni en el registro (referencia rota).`);
    }
  }

  // --- claims ---
  const seenKeys = new Set();
  for (const claim of data.claims || []) {
    if (!claim.key) { err(file, "Claim sin 'key'."); continue; }
    if (seenKeys.has(claim.key)) err(file, `Claim con key duplicada: '${claim.key}'.`);
    seenKeys.add(claim.key);

    if (!claim.kind || !states.claim_kind.includes(claim.kind)) err(file, `Claim '${claim.key}': kind '${claim.kind}' inválido.`);
    if (!claim.confiabilidad || !states.claim_confiabilidad.includes(claim.confiabilidad)) err(file, `Claim '${claim.key}': confiabilidad '${claim.confiabilidad}' inválida.`);

    const method = claim.evidence?.method;
    if (!method || !states.evidence_method.includes(method)) err(file, `Claim '${claim.key}': evidence.method '${method}' inválido.`);

    if (claim.confiabilidad === "VERIFICADO") {
      if (states.claim_kind_incompatible_with_verificado.includes(claim.kind)) {
        err(file, `Claim '${claim.key}': kind '${claim.kind}' no puede tener confiabilidad VERIFICADO (QUALITY.md §1).`);
      }
      if (states.evidence_method_incompatible_with_verificado.includes(method)) {
        err(file, `Claim '${claim.key}': method '${method}' no puede tener confiabilidad VERIFICADO (falta evidencia real).`);
      }
      const srcId = claim.evidence?.source_id;
      if (!srcId) {
        err(file, `Claim '${claim.key}': confiabilidad VERIFICADO exige evidence.source_id.`);
      } else {
        const srcReg = registry.get(srcId);
        if (!srcReg || srcReg.type !== "SOURCE") {
          err(file, `Claim '${claim.key}': evidence.source_id '${srcId}' no resuelve a una entidad SOURCE registrada.`);
        }
      }
    }
  }
}

// ---------- 4. Huérfanos y duplicados de nombre ----------

function detectOrphansAndDuplicates(entities) {
  const referenced = new Set();
  for (const e of entities) for (const r of e.relations || []) if (r.target) referenced.add(r.target);

  for (const e of entities) {
    if (e.type === "SOURCE") continue;
    const hasOutgoing = (e.relations || []).length > 0;
    const hasIncoming = referenced.has(e.id);
    if (!hasOutgoing && !hasIncoming) {
      warn(e.__file, `Entidad huérfana: sin relaciones entrantes ni salientes ('${e.id}').`);
    }
  }

  const byNameType = new Map();
  for (const e of entities) {
    const key = `${e.type}::${(e.canonical_name || "").toLowerCase()}`;
    if (!e.canonical_name) continue;
    if (byNameType.has(key)) {
      warn(e.__file, `Posible duplicado: mismo canonical_name+type que '${byNameType.get(key)}'.`);
    } else byNameType.set(key, e.id);
  }
}

// ---------- 5. Generar índices ----------

function generateIndices(entities) {
  mkdirSync(INDICES_DIR, { recursive: true });
  const header = (desc) => `GENERADO AUTOMÁTICAMENTE por manual/tools/validate.mjs el ${TODAY}. NO EDITAR A MANO.\n${desc}\n`;

  const porTipo = {};
  for (const e of entities) (porTipo[e.type] ??= []).push(e.id);
  writeFileSync(join(INDICES_DIR, "por-tipo.json"), JSON.stringify({ _generado: header("Índice por tipo de entidad."), tipos: porTipo }, null, 2));

  const porDominio = {};
  for (const e of entities) {
    const dom = e.id.split("-")[0];
    (porDominio[dom] ??= []).push(e.id);
  }
  writeFileSync(join(INDICES_DIR, "por-dominio.json"), JSON.stringify({ _generado: header("Índice por dominio (prefijo del ID)."), dominios: porDominio }, null, 2));

  const alfabetico = entities
    .filter((e) => e.canonical_name)
    .sort((a, b) => a.canonical_name.localeCompare(b.canonical_name, "es"))
    .map((e) => `- **${e.canonical_name}** (\`${e.id}\`, ${e.type})`);
  writeFileSync(join(INDICES_DIR, "alfabetico.md"), `<!-- ${header("Índice alfabético.")} -->\n\n${alfabetico.join("\n")}\n`);

  const relacionesInversas = {};
  for (const e of entities) {
    for (const r of e.relations || []) {
      const inv = RELATION_INVERSE[r.type];
      if (!inv || !r.target) continue;
      (relacionesInversas[r.target] ??= []).push({ type: inv, target: e.id });
    }
  }
  writeFileSync(join(INDICES_DIR, "relations-inversas.json"), JSON.stringify({ _generado: header("Relaciones inversas derivadas — no mantener a mano la dirección opuesta."), inversas: relacionesInversas }, null, 2));

  const fuentesClaims = {};
  for (const e of entities) {
    for (const c of e.claims || []) {
      const src = c.evidence?.source_id;
      if (!src) continue;
      (fuentesClaims[src] ??= []).push(`${e.id}#${c.key}`);
    }
  }
  writeFileSync(join(INDICES_DIR, "fuentes-claims.json"), JSON.stringify({ _generado: header("Qué claims cita cada SOURCE — usado para impact analysis."), fuentes: fuentesClaims }, null, 2));
}

// ---------- 6. CLI: --next-id / --impact ----------

function cmdNextId(domain, typeCode, registry) {
  const nums = [...registry.values()]
    .filter((r) => r.id.startsWith(`${domain}-${typeCode}-`))
    .map((r) => parseInt(r.id.split("-")[2], 10));
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  console.log(`${domain}-${typeCode}-${String(next).padStart(5, "0")}`);
}

function cmdImpact(targetId, entities) {
  console.log(`Entidades que referencian '${targetId}':\n`);
  let found = false;
  for (const e of entities) {
    const rel = (e.relations || []).find((r) => r.target === targetId);
    if (rel) { console.log(`  ${e.id} --${rel.type}--> ${targetId}`); found = true; }
    for (const c of e.claims || []) {
      if (c.evidence?.source_id === targetId) { console.log(`  ${e.id}#${c.key} cita ${targetId} como fuente`); found = true; }
    }
  }
  if (!found) console.log("  (ninguna)");
}

// ---------- main ----------

function main() {
  const args = process.argv.slice(2);
  const registry = loadRegistry();
  const files = walkMarkdown(CONTENT_DIR);

  const entities = [];
  const seenIds = new Map();
  for (const file of files) {
    const { data, error } = extractMetadata(file);
    if (error) { err(file, error); continue; }
    entities.push({ ...data, __file: file });
  }
  const allIds = new Set(entities.map((e) => e.id).filter(Boolean));

  if (args[0] === "--next-id") { cmdNextId(args[1], args[2], registry); return; }
  if (args[0] === "--impact") { cmdImpact(args[1], entities); return; }

  for (const e of entities) validateEntity(e.__file, e, registry, allIds, seenIds);
  detectOrphansAndDuplicates(entities);
  generateIndices(entities);

  console.log(`Manual Maestro — validación de ${entities.length} entradas (${files.length} archivos .md).\n`);
  for (const w of warnings) console.log(w);
  for (const e2 of errors) console.log(e2);
  console.log(`\n${errors.length} error(es), ${warnings.length} advertencia(s).`);
  console.log(errors.length ? "❌ Validación FALLIDA." : "✅ Validación OK. Índices regenerados en manual/indices/generated/.");

  process.exit(errors.length ? 1 : 0);
}

main();
