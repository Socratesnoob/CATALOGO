const express = require('express');
const session = require('express-session');
const path = require('path');
const fs = require('fs');

const { readDb } = require('./db');
const authRoutes = require('./routes/auth');
const categoryRoutes = require('./routes/categories');
const productRoutes = require('./routes/products');
const settingsRoutes = require('./routes/settings');
const { requireAdmin } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-secret-cambia-esto-en-produccion';

// Asegura que exista la base de datos con datos de ejemplo la primera vez que se levanta.
const db = readDb();
if (db.users.length === 0) {
  console.log('No hay usuarios en la base de datos, ejecuta `npm run seed` para crear el admin y datos de ejemplo.');
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 días
      // secure: true  // activar detrás de HTTPS en producción
    }
  })
);

// --- API ---
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/settings', settingsRoutes);

// Endpoint auxiliar solo-admin para confirmar acceso al panel desde el frontend.
app.get('/api/admin/ping', requireAdmin, (req, res) => {
  res.json({ ok: true, user: req.session.user });
});

// --- Archivos estáticos (frontend + uploads) ---
app.use(express.static(path.join(__dirname, '..', 'public')));

// Manejo de errores de multer / validación de archivos.
app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ error: err.message || 'Error al procesar la solicitud.' });
  }
  next();
});

app.listen(PORT, () => {
  console.log(`Catálogo de cosméticos escuchando en http://localhost:${PORT}`);
});
