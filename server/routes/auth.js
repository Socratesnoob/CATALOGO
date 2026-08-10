const express = require('express');
const bcrypt = require('bcryptjs');
const { readDb, writeDb, nextId } = require('../db');

const router = express.Router();

function publicUser(user) {
  const { passwordHash, ...rest } = user;
  return rest;
}

// Registro de clientes. El rol siempre es "customer": el panel de admin
// solo se otorga sembrando la base de datos (server/seed.js), nunca vía API.
router.post('/register', (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nombre, email y contraseña son obligatorios.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' });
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
    createdAt: new Date().toISOString()
  };
  db.users.push(user);
  writeDb(db);

  req.session.user = publicUser(user);
  res.status(201).json({ user: publicUser(user) });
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

  req.session.user = publicUser(user);
  res.json({ user: publicUser(user) });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ ok: true });
  });
});

router.get('/me', (req, res) => {
  res.json({ user: req.session.user || null });
});

module.exports = router;
