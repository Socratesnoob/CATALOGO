const express = require('express');
const crypto = require('crypto');
const { readDb, writeDb, nextId } = require('../db');
const { requireAdmin } = require('../middleware/auth');
const { requireFeature } = require('../middleware/features');
const { emitOrderUpdate } = require('../realtime');

const router = express.Router();

const VALID_STATUS = ['preparing', 'shipped', 'delivered'];
const STATUS_LABELS = {
  preparing: 'En preparación',
  shipped: 'En camino',
  delivered: 'Entregado'
};

function generateTrackingCode() {
  return crypto.randomBytes(5).toString('hex'); // 10 caracteres, difícil de adivinar
}

function publicOrderView(order) {
  // La vista pública de seguimiento no expone teléfono ni precios: solo lo
  // necesario para que el cliente sepa en qué va su pedido.
  return {
    trackingCode: order.trackingCode,
    customerName: order.customerName,
    items: order.items.map((i) => ({ title: i.title, qty: i.qty })),
    status: order.status,
    statusLabel: STATUS_LABELS[order.status],
    statusHistory: order.statusHistory.map((h) => ({ status: h.status, statusLabel: STATUS_LABELS[h.status], at: h.at, note: h.note })),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt
  };
}

// --- Administración de pedidos ---

router.get('/', requireAdmin, (req, res) => {
  const db = readDb();
  const orders = [...db.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ orders, statusLabels: STATUS_LABELS });
});

router.get('/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const order = db.orders.find((o) => o.id === Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Pedido no encontrado.' });
  res.json({ order, statusLabels: STATUS_LABELS });
});

// Alta manual de pedido (coordinado normalmente por WhatsApp): genera un
// código de seguimiento único y su enlace compartible /rastreo/:code.
router.post('/', requireAdmin, (req, res) => {
  const { customerName, customerPhone, items, status } = req.body || {};
  if (!customerName || !customerName.trim()) {
    return res.status(400).json({ error: 'El nombre del cliente es obligatorio.' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'El pedido debe tener al menos un producto.' });
  }

  const db = readDb();
  const initialStatus = VALID_STATUS.includes(status) ? status : 'preparing';
  let trackingCode = generateTrackingCode();
  while (db.orders.some((o) => o.trackingCode === trackingCode)) {
    trackingCode = generateTrackingCode();
  }

  const order = {
    id: nextId(db.orders),
    trackingCode,
    customerName: customerName.trim(),
    customerPhone: (customerPhone || '').trim(),
    items: items.map((i) => ({
      title: String(i.title || '').trim(),
      qty: Number(i.qty) || 1,
      price: Number(i.price) || 0
    })),
    status: initialStatus,
    statusHistory: [{ status: initialStatus, at: new Date().toISOString(), note: 'Pedido creado' }],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.orders.push(order);
  writeDb(db);
  res.status(201).json({ order, trackingUrl: `/rastreo/${trackingCode}` });
});

router.put('/:id/status', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { status, note } = req.body || {};
  if (!VALID_STATUS.includes(status)) {
    return res.status(400).json({ error: `Estado inválido. Usa: ${VALID_STATUS.join(', ')}.` });
  }
  const db = readDb();
  const order = db.orders.find((o) => o.id === id);
  if (!order) return res.status(404).json({ error: 'Pedido no encontrado.' });

  order.status = status;
  order.updatedAt = new Date().toISOString();
  order.statusHistory.push({ status, at: order.updatedAt, note: (note || '').trim() });
  writeDb(db);

  emitOrderUpdate(order); // avisa en vivo a quien tenga abierta la página de seguimiento
  res.json({ order });
});

router.delete('/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const before = db.orders.length;
  db.orders = db.orders.filter((o) => o.id !== id);
  if (db.orders.length === before) return res.status(404).json({ error: 'Pedido no encontrado.' });
  writeDb(db);
  res.json({ ok: true });
});

// --- Seguimiento público (sin autenticación), vía enlace compartible ---

router.get('/track/:code', requireFeature('orderTracking'), (req, res) => {
  const db = readDb();
  const order = db.orders.find((o) => o.trackingCode === req.params.code);
  if (!order) return res.status(404).json({ error: 'No existe ningún pedido con ese código de seguimiento.' });
  res.json({ order: publicOrderView(order) });
});

module.exports = router;
