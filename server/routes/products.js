const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { readDb, writeDb, nextId } = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'public', 'uploads', 'products');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, safeName);
  }
});

const ALLOWED_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml',
  'video/mp4', 'video/webm'
]);

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(new Error('Tipo de archivo no permitido. Usa imágenes o video (mp4/webm).'));
    }
    cb(null, true);
  }
});

const VALID_STOCK_STATUS = new Set(['in_stock', 'low_stock', 'out_of_stock']);

// Catálogo de solo lectura: accesible para invitados y clientes (enlace compartido).
// Filtros soportados vía query string: category (id o slug), minPrice, maxPrice, q (texto).
router.get('/', (req, res) => {
  const db = readDb();
  const { category, minPrice, maxPrice, q } = req.query;

  let items = [...db.products];

  if (category) {
    const cat = db.categories.find(
      (c) => String(c.id) === String(category) || c.slug === category
    );
    items = items.filter((p) => cat && p.categoryId === cat.id);
  }
  if (minPrice !== undefined && minPrice !== '') {
    items = items.filter((p) => p.price >= Number(minPrice));
  }
  if (maxPrice !== undefined && maxPrice !== '') {
    items = items.filter((p) => p.price <= Number(maxPrice));
  }
  if (q && q.trim()) {
    const term = q.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        (p.description || '').toLowerCase().includes(term)
    );
  }

  // Enriquecemos con el nombre de categoría para que el frontend no tenga que cruzar datos.
  const categoriesById = new Map(db.categories.map((c) => [c.id, c]));
  const enriched = items.map((p) => ({
    ...p,
    category: categoriesById.get(p.categoryId) || null
  }));

  res.json({ products: enriched });
});

router.get('/:id', (req, res) => {
  const db = readDb();
  const product = db.products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Producto no encontrado.' });
  const category = db.categories.find((c) => c.id === product.categoryId) || null;
  res.json({ product: { ...product, category } });
});

// Alta de producto — solo administrador. Los campos de texto/precio van en el body,
// y opcionalmente hasta 6 archivos de imagen/video en el campo "media".
router.post('/', requireAdmin, upload.array('media', 6), (req, res) => {
  const { title, description, categoryId, price, currency, stockStatus } = req.body || {};

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'El título del producto es obligatorio.' });
  }
  const db = readDb();
  const catId = Number(categoryId);
  if (!db.categories.some((c) => c.id === catId)) {
    return res.status(400).json({ error: 'Categoría inválida.' });
  }
  const status = VALID_STOCK_STATUS.has(stockStatus) ? stockStatus : 'in_stock';

  const media = (req.files || []).map((f) => ({
    type: f.mimetype.startsWith('video') ? 'video' : 'image',
    url: `/uploads/products/${f.filename}`
  }));

  const product = {
    id: nextId(db.products),
    title: title.trim(),
    description: (description || '').trim(),
    categoryId: catId,
    price: Number(price) || 0,
    currency: (currency || 'USD').trim(),
    stockStatus: status,
    media: media.length ? media : [{ type: 'image', url: '/img/placeholder-product.svg' }],
    createdAt: new Date().toISOString()
  };
  db.products.push(product);
  writeDb(db);
  res.status(201).json({ product });
});

// Edición de producto — solo administrador. Los medios nuevos se agregan a los existentes;
// para reemplazar por completo, el admin puede borrar el producto y crearlo de nuevo (prototipo).
router.put('/:id', requireAdmin, upload.array('media', 6), (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const product = db.products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado.' });

  const { title, description, categoryId, price, currency, stockStatus } = req.body || {};

  if (title && title.trim()) product.title = title.trim();
  if (description !== undefined) product.description = description.trim();
  if (categoryId !== undefined) {
    const catId = Number(categoryId);
    if (db.categories.some((c) => c.id === catId)) product.categoryId = catId;
  }
  if (price !== undefined && price !== '') product.price = Number(price);
  if (currency && currency.trim()) product.currency = currency.trim();
  if (VALID_STOCK_STATUS.has(stockStatus)) product.stockStatus = stockStatus;

  const newMedia = (req.files || []).map((f) => ({
    type: f.mimetype.startsWith('video') ? 'video' : 'image',
    url: `/uploads/products/${f.filename}`
  }));
  if (newMedia.length) {
    product.media = [...(product.media || []), ...newMedia];
  }

  writeDb(db);
  res.json({ product });
});

router.delete('/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  if (db.products.length === before) {
    return res.status(404).json({ error: 'Producto no encontrado.' });
  }
  writeDb(db);
  res.json({ ok: true });
});

module.exports = router;
