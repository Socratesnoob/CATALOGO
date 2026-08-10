const express = require('express');
const multer = require('multer');
const { readDb, writeDb, nextId } = require('../db');
const { requireAdmin } = require('../middleware/auth');
const storage = require('../lib/storage');

const router = express.Router();

const ALLOWED_TYPES = new Set(['image/gif', 'image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']);

const upload = multer({
  storage: storage.buildMulterStorage('background'),
  limits: { fileSize: 40 * 1024 * 1024 }, // 40MB — recordar comprimir video/gif en producción
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(new Error('Formato no permitido. Usa GIF, imagen o video mp4/webm.'));
    }
    cb(null, true);
  }
});

// Público: el frontend necesita conocer toda la configuración editable
// (fondo, WhatsApp, dirección, T&C, SEO, campos personalizados) para pintarla.
router.get('/', (req, res) => {
  const db = readDb();
  res.json({ settings: db.settings });
});

// Solo administrador: sube y aplica el fondo dinámico (video en bucle o GIF animado).
router.post('/background', requireAdmin, upload.single('background'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No se recibió ningún archivo.' });

    const { type, url } = await storage.finalizeUpload(req.file, 'background');
    const gifOrType = req.file.mimetype === 'image/gif' ? 'gif' : type;

    const db = readDb();
    db.settings.background = { type: gifOrType, url };
    writeDb(db);
    res.json({ settings: db.settings });
  } catch (err) {
    next(err);
  }
});

router.delete('/background', requireAdmin, (req, res) => {
  const db = readDb();
  db.settings.background = { type: 'none', url: '' };
  writeDb(db);
  res.json({ settings: db.settings });
});

// Actualización general de la configuración del sitio — todo editable sin
// tocar código: nombre, dirección física, WhatsApp, Términos y Condiciones,
// SEO/Open Graph y el ID de Google Analytics.
router.put('/', requireAdmin, (req, res) => {
  const { siteName, tagline, officeAddress, whatsapp, termsAndConditions, seo, analytics, features } = req.body || {};
  const db = readDb();

  if (siteName && siteName.trim()) db.settings.siteName = siteName.trim();
  if (tagline !== undefined) db.settings.tagline = String(tagline).trim();
  if (officeAddress !== undefined) db.settings.officeAddress = String(officeAddress).trim();

  // Interruptores de módulos avanzados (WhatsApp, Videos, Rastreo, En Vivo).
  if (features && typeof features === 'object') {
    for (const key of Object.keys(db.settings.features)) {
      if (features[key] !== undefined) db.settings.features[key] = Boolean(features[key]);
    }
  }

  if (whatsapp) {
    if (whatsapp.phone !== undefined) db.settings.whatsapp.phone = String(whatsapp.phone).trim();
    if (whatsapp.messageTemplate !== undefined) {
      db.settings.whatsapp.messageTemplate = String(whatsapp.messageTemplate).trim();
    }
  }

  if (termsAndConditions && termsAndConditions.content !== undefined) {
    const newContent = String(termsAndConditions.content).trim();
    if (newContent !== db.settings.termsAndConditions.content) {
      // Cambiar el contenido sube la versión: todos los usuarios (incluido el
      // admin) deberán re-aceptar los términos en su próximo inicio de sesión.
      db.settings.termsAndConditions.version += 1;
    }
    db.settings.termsAndConditions.content = newContent;
    db.settings.termsAndConditions.updatedAt = new Date().toISOString();
  }

  if (seo) {
    if (seo.description !== undefined) db.settings.seo.description = String(seo.description).trim();
    if (seo.keywords !== undefined) db.settings.seo.keywords = String(seo.keywords).trim();
    if (seo.ogImage !== undefined) db.settings.seo.ogImage = String(seo.ogImage).trim();
  }

  if (analytics && analytics.googleAnalyticsId !== undefined) {
    db.settings.analytics.googleAnalyticsId = String(analytics.googleAnalyticsId).trim();
  }

  writeDb(db);
  res.json({ settings: db.settings });
});

// --- Campos personalizados: el panel de admin permite crear cualquier campo
// (clave/etiqueta/valor) que se muestra en el sitio público sin escribir código.
router.post('/custom-fields', requireAdmin, (req, res) => {
  const { key, label, value } = req.body || {};
  if (!key || !key.trim() || !label || !label.trim()) {
    return res.status(400).json({ error: 'Clave y etiqueta son obligatorias.' });
  }
  const db = readDb();
  const field = {
    id: nextId(db.settings.customFields),
    key: key.trim(),
    label: label.trim(),
    value: (value || '').trim()
  };
  db.settings.customFields.push(field);
  writeDb(db);
  res.status(201).json({ field, customFields: db.settings.customFields });
});

router.put('/custom-fields/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { key, label, value } = req.body || {};
  const db = readDb();
  const field = db.settings.customFields.find((f) => f.id === id);
  if (!field) return res.status(404).json({ error: 'Campo no encontrado.' });

  if (key && key.trim()) field.key = key.trim();
  if (label && label.trim()) field.label = label.trim();
  if (value !== undefined) field.value = String(value).trim();

  writeDb(db);
  res.json({ field, customFields: db.settings.customFields });
});

router.delete('/custom-fields/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  db.settings.customFields = db.settings.customFields.filter((f) => f.id !== id);
  writeDb(db);
  res.json({ customFields: db.settings.customFields });
});

module.exports = router;
