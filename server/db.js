// Capa de datos muy simple basada en un archivo JSON.
// Suficiente para un prototipo: evita dependencias nativas (sqlite, etc.)
// y deja claro dónde se conectaría una base de datos real (Postgres/Mongo)
// en una siguiente iteración.

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data', 'db.json');

function defaultData() {
  return {
    users: [],
    categories: [],
    products: [],
    settings: {
      siteName: 'Catálogo Cosméticos',
      background: {
        type: 'none', // 'video' | 'gif' | 'image' | 'none'
        url: ''
      }
    }
  };
}

function ensureDbFile() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData(), null, 2));
  }
}

function readDb() {
  ensureDbFile();
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error('DB corrupta, restaurando valores por defecto', err);
    const fresh = defaultData();
    writeDb(fresh);
    return fresh;
  }
}

function writeDb(data) {
  // Escritura "atómica" simple: escribe a un archivo temporal y renombra.
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2));
  fs.renameSync(tmpPath, DB_PATH);
}

function nextId(items) {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

module.exports = { readDb, writeDb, nextId, DB_PATH };
