const express = require('express');
const { readDb, writeDb } = require('../db');
const { requireAdmin } = require('../middleware/auth');
const { requireFeature } = require('../middleware/features');
const { emitLiveUpdate, emitChatSystemMessage } = require('../realtime');

const router = express.Router();
router.use(requireFeature('liveStreaming'));

// Estado público de la transmisión en vivo (para pintar el reproductor y el badge "EN VIVO").
router.get('/', (req, res) => {
  const db = readDb();
  res.json({ live: db.liveSession });
});

// El admin define título + URL del stream (YouTube/Instagram/Facebook Live
// embebible, o un video propio) para lanzar ofertas y promociones.
router.post('/start', requireAdmin, (req, res) => {
  const { title, streamUrl } = req.body || {};
  if (!streamUrl || !streamUrl.trim()) {
    return res.status(400).json({ error: 'Indica la URL de la transmisión.' });
  }
  const db = readDb();
  db.liveSession = {
    isLive: true,
    title: (title || 'Transmisión en vivo').trim(),
    streamUrl: streamUrl.trim(),
    startedAt: new Date().toISOString(),
    endedAt: null,
    coupon: null
  };
  writeDb(db);
  emitLiveUpdate(db.liveSession);
  emitChatSystemMessage({ text: `🔴 ¡Comenzó el en vivo "${db.liveSession.title}"!`, type: 'system' });
  res.json({ live: db.liveSession });
});

router.post('/end', requireAdmin, (req, res) => {
  const db = readDb();
  db.liveSession.isLive = false;
  db.liveSession.endedAt = new Date().toISOString();
  writeDb(db);
  emitLiveUpdate(db.liveSession);
  emitChatSystemMessage({ text: 'La transmisión en vivo ha finalizado. ¡Gracias por acompañarnos!', type: 'system' });
  res.json({ live: db.liveSession });
});

// Envía un cupón de descuento al chat general durante el en vivo.
router.post('/coupon', requireAdmin, (req, res) => {
  const { code, description } = req.body || {};
  if (!code || !code.trim()) {
    return res.status(400).json({ error: 'Indica el código del cupón.' });
  }
  const db = readDb();
  db.liveSession.coupon = {
    code: code.trim().toUpperCase(),
    description: (description || '').trim(),
    sentAt: new Date().toISOString()
  };
  writeDb(db);
  emitLiveUpdate(db.liveSession);
  emitChatSystemMessage({
    text: `🎟️ ¡Cupón especial! Usa el código ${db.liveSession.coupon.code}${description ? ` — ${description}` : ''}`,
    type: 'coupon'
  });
  res.json({ live: db.liveSession });
});

module.exports = router;
