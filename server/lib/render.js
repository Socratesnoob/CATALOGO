// Renderiza las páginas públicas inyectando metaetiquetas dinámicas
// (título, descripción, Open Graph/Twitter Card para WhatsApp/Facebook/Google)
// y el snippet de Google Analytics si está configurado, tomando los valores
// desde la configuración editable en el panel de administración.
//
// Las plantillas HTML (public/*.html) incluyen dos comentarios que actúan
// como puntos de inyección:
//   <!--SEO_META-->   → dentro de <head>, se reemplaza por las metaetiquetas
//   <!--ANALYTICS-->  → antes de </head>, se reemplaza por el script de GA

const fs = require('fs');
const path = require('path');
const { readDb } = require('../db');

const PUBLIC_DIR = path.join(__dirname, '..', '..', 'public');

function escapeAttr(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function absoluteUrl(req, pathname) {
  const proto = req.headers['x-forwarded-proto'] || req.protocol;
  return `${proto}://${req.headers.host}${pathname}`;
}

function absoluteAsset(req, url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return absoluteUrl(req, url);
}

// Construye los valores de meta por defecto a partir de la configuración global.
// `overrides` permite que una ruta puntual (p. ej. el seguimiento de un pedido)
// personalice título/descripción/imagen para esa página específica.
function buildMeta(req, overrides = {}) {
  const db = readDb();
  const { settings } = db;
  const title = overrides.title || settings.siteName;
  const description = overrides.description || settings.seo.description;
  const image = absoluteAsset(req, overrides.image || settings.seo.ogImage);
  const url = absoluteUrl(req, req.originalUrl);
  const robots = overrides.robots || 'index, follow';

  return { title, description, image, url, robots, keywords: settings.seo.keywords, ga: settings.analytics.googleAnalyticsId };
}

function metaHtml(meta) {
  return `
  <title>${escapeAttr(meta.title)}</title>
  <meta name="description" content="${escapeAttr(meta.description)}" />
  <meta name="keywords" content="${escapeAttr(meta.keywords)}" />
  <meta name="robots" content="${escapeAttr(meta.robots)}" />
  <link rel="canonical" href="${escapeAttr(meta.url)}" />

  <!-- Open Graph (WhatsApp, Facebook) -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeAttr(meta.title)}" />
  <meta property="og:description" content="${escapeAttr(meta.description)}" />
  <meta property="og:image" content="${escapeAttr(meta.image)}" />
  <meta property="og:url" content="${escapeAttr(meta.url)}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeAttr(meta.title)}" />
  <meta name="twitter:description" content="${escapeAttr(meta.description)}" />
  <meta name="twitter:image" content="${escapeAttr(meta.image)}" />`;
}

function analyticsHtml(gaId) {
  if (!gaId) return '';
  const safeId = escapeAttr(gaId);
  return `
  <script async src="https://www.googletagmanager.com/gtag/js?id=${safeId}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${safeId}');
  </script>`;
}

// Lee la plantilla, inyecta meta + analytics, y responde. Se lee del disco en
// cada request (no hay build step) para que los cambios de admin se reflejen
// sin reiniciar el servidor.
function renderPage(res, req, templateName, overrides = {}) {
  const filePath = path.join(PUBLIC_DIR, templateName);
  fs.readFile(filePath, 'utf-8', (err, html) => {
    if (err) return res.status(404).send('Página no encontrada');
    const meta = buildMeta(req, overrides);
    const out = html
      .replace('<!--SEO_META-->', metaHtml(meta))
      .replace('<!--ANALYTICS-->', analyticsHtml(meta.ga));
    res.set('Content-Type', 'text/html; charset=utf-8').send(out);
  });
}

module.exports = { renderPage, buildMeta };
