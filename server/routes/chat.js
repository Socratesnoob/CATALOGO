const express = require('express');
const { readDb } = require('../db');
const { requireFeature } = require('../middleware/features');

const router = express.Router();

// Historial reciente del chat general, para pintar los últimos mensajes al
// entrar antes de que empiecen a llegar los nuevos por Socket.IO.
router.get('/history', requireFeature('liveStreaming'), (req, res) => {
  const db = readDb();
  res.json({ messages: db.chatMessages.slice(-100) });
});

module.exports = router;
