# Catálogo Cosméticos — prototipo

Prototipo funcional de una tienda de importación de cosméticos (maquillaje,
skincare, cremas) con dos roles: **Administrador** (gestiona el catálogo) y
**Cliente/Invitado** (explora y filtra, solo lectura, vía enlace compartido).

## Arquitectura

- **Backend:** Node.js + Express. API REST (`/api/...`), sesiones con
  `express-session`, subida de imágenes/video con `multer`, contraseñas con
  `bcryptjs`.
- **Datos:** archivo JSON (`server/data/db.json`) a modo de base de datos —
  suficiente para el prototipo y fácil de migrar luego a Postgres/Mongo.
- **Frontend:** HTML + CSS + JavaScript "vanilla", sin build step, servido
  como estático desde `/public`.

```
server/
  index.js            → arranque de Express, sesión, montaje de rutas
  db.js                → lectura/escritura del "JSON DB"
  seed.js               → crea admin + categorías + productos de ejemplo
  middleware/auth.js    → requireAuth / requireAdmin
  routes/
    auth.js              → registro, login, logout, /me
    categories.js         → CRUD de categorías (alta/edición solo admin)
    products.js            → catálogo público + CRUD (alta/edición solo admin) + upload de medios
    settings.js             → fondo dinámico (video/gif) y nombre del sitio

public/
  index.html            → catálogo del cliente/invitado (grid + filtros)
  login.html / register.html
  admin.html             → panel de administración (protegido)
  css/styles.css
  js/api.js               → helpers fetch compartidos
  js/catalog.js, auth.js, admin.js
  uploads/products, uploads/background → archivos subidos por el admin
```

## Puesta en marcha

```bash
npm install
npm run seed     # crea el usuario admin y datos de ejemplo (idempotente)
npm start         # http://localhost:3000
```

Credenciales de administrador de ejemplo (cámbialas antes de producción):

```
admin@catalogo.com / Admin123!
```

Para reiniciar los datos de ejemplo: `node server/seed.js --force`.

## Roles y permisos

| Acción                                   | Invitado | Cliente | Admin |
|-------------------------------------------|:--------:|:-------:|:-----:|
| Ver catálogo y filtrar                     | ✅       | ✅      | ✅    |
| Crear cuenta / iniciar sesión              | ✅       | —       | —     |
| Guardar sesión / perfil                    | —        | ✅      | ✅    |
| Crear/editar/eliminar categorías           | —        | —       | ✅    |
| Crear/editar/eliminar productos y subir media | —      | —       | ✅    |
| Configurar fondo dinámico (video/GIF)      | —        | —       | ✅    |

El panel `/admin.html` verifica en el cliente (vía `/api/auth/me`) que la
sesión activa tenga `role: "admin"`; además **todas** las rutas de escritura
(`POST/PUT/DELETE` de categorías, productos y settings) están protegidas en
el servidor con el middleware `requireAdmin`, así que no basta con conocer la
URL del panel.

## Fondo dinámico

Desde **Panel admin → Apariencia / Fondo** se puede subir un video en bucle
(MP4/WEBM) o un GIF animado liviano. El archivo se guarda en
`public/uploads/background/` y se referencia en `server/data/db.json →
settings.background`. El frontend (`renderDynamicBackground` en
`public/js/api.js`) inyecta un `<video autoplay loop muted>` o `<img>` de
fondo con una capa de oscurecimiento (scrim) para mantener el texto legible.

## Próximos pasos sugeridos

- Migrar `server/db.js` a una base de datos real (Postgres/Mongo) cuando el
  catálogo crezca — la capa de rutas ya está desacoplada del almacenamiento.
- Servir los archivos de `uploads/` desde un bucket (S3/GCS) + CDN en
  producción, en vez de disco local.
- Agregar recuperación de contraseña, roles adicionales (p. ej. "editor") y
  verificación de email si se abre el registro a público general.
