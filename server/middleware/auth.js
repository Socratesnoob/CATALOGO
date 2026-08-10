// Middlewares de autorización basados en la sesión (express-session).
// req.session.user = { id, name, email, role } una vez logueado.

function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: 'No autenticado. Inicia sesión para continuar.' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: 'No autenticado. Inicia sesión para continuar.' });
  }
  if (req.session.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acceso restringido al panel de administración.' });
  }
  next();
}

module.exports = { requireAuth, requireAdmin };
