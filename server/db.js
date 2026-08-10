// Capa de datos muy simple basada en un archivo JSON.
// Suficiente para un prototipo: evita dependencias nativas (sqlite, etc.)
// y deja claro dónde se conectaría una base de datos real (Postgres/Mongo)
// en una siguiente iteración.

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data', 'db.json');
const TERMS_VERSION_DEFAULT = 1;

function defaultData() {
  return {
    users: [],
    categories: [],
    products: [],
    videos: [],
    orders: [],
    reviews: [],
    chatMessages: [],
    liveSession: {
      isLive: false,
      title: '',
      streamUrl: '',
      startedAt: null,
      endedAt: null,
      coupon: null // { code, description, sentAt }
    },
    settings: {
      siteName: 'Killa',
      tagline: 'Skincare Coreano',
      background: {
        type: 'none', // 'video' | 'gif' | 'image' | 'none'
        url: ''
      },
      // Interruptores ON/OFF de los módulos avanzados. Un módulo apagado no
      // carga scripts ni abre conexiones en el frontend público: no afecta
      // el rendimiento del sitio ni de los videos aunque exista el código.
      features: {
        whatsapp: true,
        videos: true,
        orderTracking: true,
        liveStreaming: true
      },
      officeAddress: '',
      whatsapp: {
        phone: '',
        messageTemplate: 'Hola, quiero más información sobre {{referencia}}.'
      },
      termsAndConditions: {
        version: TERMS_VERSION_DEFAULT,
        content: 'Términos y condiciones pendientes de redacción. Edítalos desde el panel de administración.',
        updatedAt: null
      },
      seo: {
        description: 'Catálogo de maquillaje, skincare y cremas de importación.',
        keywords: 'cosméticos, maquillaje, skincare, cremas, importación',
        ogImage: '/img/placeholder-product.svg'
      },
      analytics: {
        googleAnalyticsId: ''
      },
      // Campos extensibles definidos 100% desde el panel de admin, sin tocar código.
      customFields: []
    }
  };
}

// Combina recursivamente los datos existentes con los valores por defecto,
// para que agregar nuevas colecciones/campos (como en esta actualización)
// no rompa una base de datos ya sembrada por una versión anterior.
function migrate(data) {
  const base = defaultData();
  const merged = { ...base, ...data };
  merged.settings = { ...base.settings, ...(data.settings || {}) };
  merged.settings.background = { ...base.settings.background, ...(data.settings && data.settings.background) };
  merged.settings.features = { ...base.settings.features, ...(data.settings && data.settings.features) };
  merged.settings.whatsapp = { ...base.settings.whatsapp, ...(data.settings && data.settings.whatsapp) };
  merged.settings.termsAndConditions = {
    ...base.settings.termsAndConditions,
    ...(data.settings && data.settings.termsAndConditions)
  };
  merged.settings.seo = { ...base.settings.seo, ...(data.settings && data.settings.seo) };
  merged.settings.analytics = { ...base.settings.analytics, ...(data.settings && data.settings.analytics) };
  merged.settings.customFields = (data.settings && data.settings.customFields) || base.settings.customFields;
  merged.liveSession = { ...base.liveSession, ...(data.liveSession || {}) };
  merged.videos = data.videos || [];
  merged.orders = data.orders || [];
  merged.reviews = data.reviews || [];
  merged.chatMessages = data.chatMessages || [];
  return merged;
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
    return migrate(JSON.parse(raw));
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

module.exports = { readDb, writeDb, nextId, DB_PATH, TERMS_VERSION_DEFAULT };
