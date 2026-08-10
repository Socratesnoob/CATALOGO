const express = require('express');
const bcrypt = require('bcryptjs');
const { readDb, writeDb, nextId } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function publicUser(user, db) {
  const { passwordHash, ...rest } = user;
  return {
    ...rest,
    // El frontend usa este flag para bloquear la navegación con el modal de
    // Términos y Condiciones hasta que el usuario los acepte (obligatorio al
    // registrarse/iniciar sesión, y de nuevo si el admin publica una nueva versión).
    termsAcceptanceRequired: user.termsAcceptedVersion !== db.settings.termsAndConditions.version
  };
}

// Registro de clientes. El rol siempre es "customer": el panel de admin
// solo se otorga sembrando la base de datos (server/seed.js), nunca vía API.
// Requiere aceptación explícita de los Términos y Condiciones vigentes.
router.post('/register', (req, res) => {
  const { name, email, password, acceptTerms } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nombre, email y contraseña son obligatorios.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' });
  }
  if (!acceptTerms) {
    return res.status(400).json({ error: 'Debes aceptar los Términos y Condiciones para crear una cuenta.' });
  }

  const db = readDb();
  const emailNormalized = String(email).trim().toLowerCase();
  const exists = db.users.some((u) => u.email.toLowerCase() === emailNormalized);
  if (exists) {
    return res.status(409).json({ error: 'Ya existe una cuenta con ese email.' });
  }

  const user = {
    id: nextId(db.users),
    name: String(name).trim(),
    email: emailNormalized,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'customer',
    termsAcceptedVersion: db.settings.termsAndConditions.version,
    termsAcceptedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };
  db.users.push(user);
  writeDb(db);

  req.session.user = publicUser(user, db);
  res.status(201).json({ user: publicUser(user, db) });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios.' });
  }

  const db = readDb();
  const emailNormalized = String(email).trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === emailNormalized);

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Credenciales inválidas.' });
  }

  // El login se completa igual, pero el frontend debe bloquear la app con el
  // modal de aceptación si termsAcceptanceRequired viene en true.
  req.session.user = publicUser(user, db);
  res.json({ user: publicUser(user, db) });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ ok: true });
  });
});

router.get('/me', (req, res) => {
  if (!req.session.user) return res.json({ user: null });
  // Recalcula el flag de términos por si el admin publicó una versión nueva
  // desde la última vez que se guardó la sesión.
  const db = readDb();
  const stored = db.users.find((u) => u.id === req.session.user.id);
  if (!stored) {
    req.session.user = null;
    return res.json({ user: null });
  }
  req.session.user = publicUser(stored, db);
  res.json({ user: req.session.user });
});

// Aceptación (o re-aceptación) obligatoria de los Términos y Condiciones vigentes.
router.post('/accept-terms', requireAuth, (req, res) => {
  const db = readDb();
  const user = db.users.find((u) => u.id === req.session.user.id);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado.' });

  user.termsAcceptedVersion = db.settings.termsAndConditions.version;
  user.termsAcceptedAt = new Date().toISOString();
  writeDb(db);

  req.session.user = publicUser(user, db);
  res.json({ user: req.session.user });
});

module.exports = router;
