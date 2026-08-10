const express = require('express');
const { readDb, writeDb, nextId } = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quita acentos
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Lectura pública: cualquier visitante (invitado) puede ver las categorías.
router.get('/', (req, res) => {
  const db = readDb();
  res.json({ categories: db.categories });
});

// Alta de categoría — solo administrador.
router.post('/', requireAdmin, (req, res) => {
  const { name } = req.body || {};
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'El nombre de la categoría es obligatorio.' });
  }
  const db = readDb();
  const category = {
    id: nextId(db.categories),
    name: name.trim(),
    slug: slugify(name)
  };
  db.categories.push(category);
  writeDb(db);
  res.status(201).json({ category });
});

// Edición de categoría — solo administrador.
router.put('/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body || {};
  const db = readDb();
  const category = db.categories.find((c) => c.id === id);
  if (!category) return res.status(404).json({ error: 'Categoría no encontrada.' });

  if (name && name.trim()) {
    category.name = name.trim();
    category.slug = slugify(name);
  }
  writeDb(db);
  res.json({ category });
});

// Eliminación — solo administrador. Bloquea si hay productos asociados.
router.delete('/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const inUse = db.products.some((p) => p.categoryId === id);
  if (inUse) {
    return res.status(409).json({ error: 'No se puede eliminar: hay productos en esta categoría.' });
  }
  const before = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  if (db.categories.length === before) {
    return res.status(404).json({ error: 'Categoría no encontrada.' });
  }
  writeDb(db);
  res.json({ ok: true });
});

module.exports = router;
