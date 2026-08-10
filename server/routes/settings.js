const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { readDb, writeDb } = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'public', 'uploads', 'background');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `bg-${Date.now()}${ext}`);
  }
});

const ALLOWED_TYPES = new Set(['image/gif', 'image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']);

const upload = multer({
  storage,
  limits: { fileSize: 40 * 1024 * 1024 }, // 40MB — recordar comprimir video/gif en producción
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(new Error('Formato no permitido. Usa GIF, imagen o video mp4/webm.'));
    }
    cb(null, true);
  }
});

// Público: el frontend necesita conocer el fondo dinámico configurado.
router.get('/', (req, res) => {
  const db = readDb();
  res.json({ settings: db.settings });
});

// Solo administrador: sube y aplica el fondo dinámico (video en bucle o GIF animado).
router.post('/background', requireAdmin, upload.single('background'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No se recibió ningún archivo.' });

  const db = readDb();
  const type = req.file.mimetype.startsWith('video')
    ? 'video'
    : req.file.mimetype === 'image/gif'
      ? 'gif'
      : 'image';

  db.settings.background = {
    type,
    url: `/uploads/background/${req.file.filename}`
  };
  writeDb(db);
  res.json({ settings: db.settings });
});

router.delete('/background', requireAdmin, (req, res) => {
  const db = readDb();
  db.settings.background = { type: 'none', url: '' };
  writeDb(db);
  res.json({ settings: db.settings });
});

router.put('/', requireAdmin, (req, res) => {
  const { siteName } = req.body || {};
  const db = readDb();
  if (siteName && siteName.trim()) db.settings.siteName = siteName.trim();
  writeDb(db);
  res.json({ settings: db.settings });
});

module.exports = router;
