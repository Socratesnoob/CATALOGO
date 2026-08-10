const express = require('express');
const session = require('express-session');
const path = require('path');
const http = require('http');

const { readDb } = require('./db');
const { renderPage } = require('./lib/render');
const { helmetMiddleware, httpsRedirect, apiLimiter, authLimiter, writeLimiter } = require('./lib/security');
const { setupRealtime } = require('./realtime');

const authRoutes = require('./routes/auth');
const categoryRoutes = require('./routes/categories');
const productRoutes = require('./routes/products');
const settingsRoutes = require('./routes/settings');
const videoRoutes = require('./routes/videos');
const orderRoutes = require('./routes/orders');
const reviewRoutes = require('./routes/reviews');
const liveRoutes = require('./routes/live');
const chatRoutes = require('./routes/chat');
const { requireAdmin } = require('./middleware/auth');

const app = express();
const httpServer = http.createServer(app);
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-secret-cambia-esto-en-produccion';
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Asegura que exista la base de datos con datos de ejemplo la primera vez que se levanta.
const db = readDb();
if (db.users.length === 0) {
  console.log('No hay usuarios en la base de datos, ejecuta `npm run seed` para crear el admin y datos de ejemplo.');
}
if (SESSION_SECRET === 'dev-secret-cambia-esto-en-produccion' && IS_PRODUCTION) {
  console.warn('⚠️  Define la variable de entorno SESSION_SECRET antes de desplegar a producción.');
}

// Detrás de un proxy/balanceador (Render, Nginx, Cloudflare...) para que
// req.protocol / x-forwarded-proto y las cookies "secure" funcionen bien.
if (IS_PRODUCTION) app.set('trust proxy', 1);

app.use(httpsRedirect);
app.use(helmetMiddleware);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: IS_PRODUCTION, // requiere HTTPS (ver httpsRedirect + trust proxy arriba)
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 días
    }
  })
);

// --- API ---
app.use('/api/', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', writeLimiter, reviewRoutes);
app.use('/api/live', liveRoutes);
app.use('/api/chat', chatRoutes);

// Endpoint auxiliar solo-admin para confirmar acceso al panel desde el frontend.
app.get('/api/admin/ping', requireAdmin, (req, res) => {
  res.json({ ok: true, user: req.session.user });
});

// --- Páginas públicas con metaetiquetas dinámicas (SEO/Open Graph/Analytics) ---
// Se sirven mediante una ruta explícita (en vez de dejar que express.static
// entregue el archivo tal cual) para poder inyectar título, descripción,
// imagen de vista previa y el snippet de Google Analytics leyendo la
// configuración vigente en cada request.
const PAGE_ROUTES = ['/', '/login.html', '/register.html', '/videos.html', '/live.html', '/reviews.html', '/rastreo.html'];
const PAGE_FILES = {
  '/': 'index.html',
  '/login.html': 'login.html',
  '/register.html': 'register.html',
  '/videos.html': 'videos.html',
  '/live.html': 'live.html',
  '/reviews.html': 'reviews.html',
  '/rastreo.html': 'tracking.html'
};
PAGE_ROUTES.forEach((route) => {
  app.get(route, (req, res) => renderPage(res, req, PAGE_FILES[route]));
});

// Seguimiento de pedido — enlace único compartible, con metaetiquetas que
// reflejan el estado actual (útil para la vista previa al compartir por WhatsApp).
app.get('/rastreo/:code', (req, res) => {
  const dbNow = readDb();
  const order = dbNow.orders.find((o) => o.trackingCode === req.params.code);
  const overrides = order
    ? {
        title: `Pedido de ${order.customerName} — ${dbNow.settings.siteName}`,
        description: `Estado del pedido: ${
          { preparing: 'En preparación', shipped: 'En camino', delivered: 'Entregado' }[order.status]
        }.`,
        robots: 'noindex, nofollow'
      }
    : { title: 'Pedido no encontrado', robots: 'noindex, nofollow' };
  renderPage(res, req, 'tracking.html', overrides);
});

// El panel de admin no necesita SEO ni debe indexarse.
app.get('/admin.html', (req, res) =>
  renderPage(res, req, 'admin.html', { robots: 'noindex, nofollow', title: 'Panel de administración' })
);

// --- Archivos estáticos (CSS/JS/uploads); index:false porque '/' ya se sirve arriba con SEO dinámico.
app.use(express.static(path.join(__dirname, '..', 'public'), { index: false }));

// 404 de API en JSON (evita que caiga en el estático y devuelva HTML confuso).
app.use('/api', (req, res) => res.status(404).json({ error: 'Recurso no encontrado.' }));

// Manejo de errores de multer / validación de archivos / rutas async.
app.use((err, req, res, next) => {
  if (err) {
    console.error(err);
    return res.status(400).json({ error: err.message || 'Error al procesar la solicitud.' });
  }
  next();
});

setupRealtime(httpServer);

httpServer.listen(PORT, () => {
  console.log(`Catálogo de cosméticos escuchando en http://localhost:${PORT}`);
});
