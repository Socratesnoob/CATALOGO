// Guarda de "módulo apagado": si el administrador desactivó un módulo
// avanzado (WhatsApp, Videos, Rastreo de pedidos, En Vivo) desde el panel,
// sus rutas dejan de responder por completo — no solo se oculta en el
// frontend — para que un módulo inactivo no consuma recursos ni quede expuesto.

const { readDb } = require('../db');

function requireFeature(name) {
  return (req, res, next) => {
    const db = readDb();
    if (!db.settings.features[name]) {
      return res.status(404).json({ error: 'Este módulo está desactivado actualmente.' });
    }
    next();
  };
}

module.exports = { requireFeature };
