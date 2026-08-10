// Middlewares de seguridad transversal: cabeceras (helmet), rate limiting
// en endpoints sensibles, y forzado de HTTPS detrás de un proxy/balanceador.

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// CSP queda desactivada por defecto porque el prototipo carga scripts propios
// y el snippet de Google Analytics de forma inline cuando está configurado.
// En producción conviene definir una Content-Security-Policy explícita.
const helmetMiddleware = helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
});

// Detrás de un proxy (Render, Heroku, Nginx, Cloudflare...) hay que confiar en
// x-forwarded-proto para saber si la conexión original era HTTPS.
function httpsRedirect(req, res, next) {
  if (process.env.NODE_ENV !== 'production' || process.env.DISABLE_HTTPS_REDIRECT === 'true') {
    return next();
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol;
  if (proto !== 'https') {
    return res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
  }
  next();
}

// Límite general para toda la API (protege contra scraping/abuso agresivo).
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiadas solicitudes. Intenta de nuevo en unos minutos.' }
});

// Límite estricto para login/registro (mitiga fuerza bruta y creación masiva de cuentas).
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiados intentos de acceso. Intenta de nuevo en unos minutos.' }
});

// Límite para escritura de contenido social (comentarios, likes, chat, reseñas)
// para evitar flood/spam.
const writeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Estás enviando demasiadas solicitudes, espera un momento.' }
});

module.exports = { helmetMiddleware, httpsRedirect, apiLimiter, authLimiter, writeLimiter };
