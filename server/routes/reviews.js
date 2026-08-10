const express = require('express');
const { readDb, writeDb, nextId } = require('../db');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

function aggregate(reviews) {
  if (reviews.length === 0) return { average: 0, count: 0 };
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return { average: Math.round((sum / reviews.length) * 10) / 10, count: reviews.length };
}

// Calificación general de la experiencia de compra y del sitio (no por producto).
router.get('/', (req, res) => {
  const db = readDb();
  const reviews = [...db.reviews].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ reviews, ...aggregate(db.reviews) });
});

// Un usuario autenticado puede dejar (o actualizar) su propia reseña.
router.post('/', requireAuth, (req, res) => {
  const { rating, comment } = req.body || {};
  const numericRating = Number(rating);
  if (!numericRating || numericRating < 1 || numericRating > 5) {
    return res.status(400).json({ error: 'La calificación debe ser un número entre 1 y 5.' });
  }

  const db = readDb();
  const existing = db.reviews.find((r) => r.userId === req.session.user.id);

  if (existing) {
    existing.rating = numericRating;
    existing.comment = (comment || '').trim().slice(0, 600);
    existing.updatedAt = new Date().toISOString();
    writeDb(db);
    return res.json({ review: existing });
  }

  const review = {
    id: nextId(db.reviews),
    userId: req.session.user.id,
    userName: req.session.user.name,
    rating: numericRating,
    comment: (comment || '').trim().slice(0, 600),
    createdAt: new Date().toISOString(),
    updatedAt: null
  };
  db.reviews.push(review);
  writeDb(db);
  res.status(201).json({ review });
});

router.delete('/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const before = db.reviews.length;
  db.reviews = db.reviews.filter((r) => r.id !== id);
  if (db.reviews.length === before) return res.status(404).json({ error: 'Reseña no encontrada.' });
  writeDb(db);
  res.json({ ok: true });
});

module.exports = router;
