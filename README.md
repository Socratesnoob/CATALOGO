# Killa — Skincare Coreano (prototipo)

Prototipo funcional de una tienda de importación de cosméticos coreanos
(skincare, maquillaje, cuidado del cabello, suplementos) con dos roles:
**Administrador** (gestiona todo el sitio) y **Cliente/Invitado** (explora,
filtra, comenta, compra por WhatsApp y rastrea su pedido).

## Arquitectura

- **Backend:** Node.js + Express. API REST (`/api/...`), sesiones con
  `express-session`, subida de imágenes/video con `multer`, contraseñas con
  `bcryptjs`, tiempo real con `socket.io` (chat + rastreo en vivo), seguridad
  con `helmet` + `express-rate-limit`.
- **Datos:** archivo JSON (`server/data/db.json`) a modo de base de datos —
  suficiente para el prototipo y fácil de migrar luego a Postgres/Mongo (la
  capa de rutas ya está desacoplada del almacenamiento vía `server/db.js`).
- **Almacenamiento de medios:** adaptador pluggable (`server/lib/storage.js`)
  — disco local por defecto, o Cloudinary con solo variables de entorno (ver
  abajo), para no depender del espacio en disco del servidor.
- **Frontend:** HTML + CSS + JavaScript "vanilla", sin build step, servido
  como estático desde `/public`. Identidad visual propia (marca **Killa**):
  tipografía script (Caveat) + Quicksand, paleta burdeos/rosa/salvia.

```
server/
  index.js                → arranque de Express, sesión, seguridad, Socket.IO, montaje de rutas
  db.js                    → lectura/escritura del "JSON DB" + migración de esquema
  realtime.js               → Socket.IO: chat general, cupones, actualización en vivo de pedidos
  seed.js                    → crea admin + categorías + productos + configuración de ejemplo
  lib/
    security.js               → helmet, rate limiting, forzado de HTTPS
    storage.js                 → adaptador de almacenamiento (local / Cloudinary)
    render.js                  → inyección de metaetiquetas SEO/Open Graph + Google Analytics
  middleware/
    auth.js                    → requireAuth / requireAdmin
    features.js                 → requireFeature (apaga rutas de módulos desactivados)
  routes/
    auth.js                      → registro, login, logout, /me, aceptación de Términos
    categories.js                 → CRUD de categorías (alta/edición solo admin)
    products.js                    → catálogo público + CRUD (solo admin) + upload de medios
    settings.js                     → configuración extensible (ver más abajo)
    videos.js                        → galería de videos por categoría + likes + comentarios
    orders.js                         → pedidos + rastreo con enlace único compartible
    reviews.js                         → calificación general de la experiencia
    live.js                            → transmisión en vivo + cupones
    chat.js                             → historial del chat general

public/
  index.html                → catálogo del cliente/invitado (grid + filtros)
  login.html / register.html → con checkbox obligatorio de Términos y Condiciones
  videos.html                → galería de videos por categoría (likes/comentarios)
  live.html                   → transmisión en vivo + chat general
  reviews.html                 → reseñas de la experiencia de compra
  tracking.html                 → buscador de pedido (/rastreo.html) y detalle (/rastreo/:code)
  admin.html                     → panel de administración (protegido, todo editable sin tocar código)
  css/styles.css
  js/api.js                        → helpers fetch compartidos
  js/common.js                      → nav/footer/whatsapp/modal de términos/estrellas (compartido)
  js/catalog.js, auth.js, admin.js, videos.js, live.js, reviews.js, tracking.js
  uploads/products, uploads/background, uploads/videos → archivos subidos (driver local)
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

### Variables de entorno opcionales

| Variable | Uso |
|---|---|
| `SESSION_SECRET` | Firma de la cookie de sesión (obligatoria en producción) |
| `NODE_ENV=production` | Activa forzado de HTTPS y cookies `secure` |
| `STORAGE_DRIVER=cloudinary` | Cambia el almacenamiento de medios de disco local a Cloudinary |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Credenciales de Cloudinary |

El ID de Google Analytics y el resto de la configuración (WhatsApp, dirección,
Términos y Condiciones, SEO...) se editan **desde el panel de administración**,
no por variables de entorno.

## Roles y permisos

| Acción | Invitado | Cliente | Admin |
|---|:---:|:---:|:---:|
| Ver catálogo, videos, reseñas y filtrar | ✅ | ✅ | ✅ |
| Crear cuenta / iniciar sesión (con aceptación de T&C) | ✅ | — | — |
| Dar "Me gusta", comentar videos, dejar reseña, chatear en vivo | — | ✅ | ✅ |
| Rastrear un pedido por su enlace único | ✅ | ✅ | ✅ |
| CRUD de categorías, productos, videos, pedidos | — | — | ✅ |
| Configurar módulos, WhatsApp, T&C, SEO, fondo, en vivo | — | — | ✅ |

El panel `/admin.html` verifica en el cliente (vía `/api/auth/me`) que la
sesión activa tenga `role: "admin"`; además **todas** las rutas de escritura
están protegidas en el servidor con el middleware `requireAdmin`, así que no
basta con conocer la URL del panel.

## Módulos avanzados (activables/desactivables)

Desde **Panel admin → Configuración → Módulos avanzados** el administrador
enciende o apaga, con un interruptor, cada uno de estos módulos:

- **WhatsApp** — botón flotante persistente; número y mensaje predeterminado
  (con `{{referencia}}`, por ejemplo el enlace de un pedido) editables.
- **Videos Interactivos** — galería por categoría con "Me gusta" y
  comentarios; reproducción perezosa (`IntersectionObserver`, `preload="none"`)
  para que varios videos en pantalla no compitan por ancho de banda/CPU.
- **Rastreo de Pedidos** — estado ("En preparación" / "En camino" /
  "Entregado") con enlace único compartible (`/rastreo/:code`) y
  actualización en vivo por Socket.IO.
- **Transmisión en Vivo** — panel para lanzar el en vivo (embed de
  YouTube/Vimeo o video propio) + chat general en tiempo real con envío de
  cupones de descuento.

Un módulo apagado no es solo un enlace oculto: sus endpoints devuelven `404`
(`server/middleware/features.js`) y su página no abre conexión de Socket.IO,
así que no consume recursos del sitio ni del servidor mientras está inactivo.

## Configuración extensible sin tocar código

Además de los campos predefinidos (nombre, eslogan, dirección, WhatsApp,
Términos y Condiciones, SEO/Open Graph, Google Analytics), el panel incluye
un editor de **campos personalizados** (`Configuración → Campos
personalizados`): el admin puede crear cualquier clave/etiqueta/valor
adicional (horario, redes sociales, políticas de envío...) y se muestra en el
sitio público sin necesidad de escribir código.

## Términos y Condiciones

El contenido se edita desde `Configuración → Términos y Condiciones`. Cambiar
el texto sube la versión (`settings.termsAndConditions.version`); todo
usuario cuya versión aceptada no coincida ve un modal bloqueante
(`enforceTermsAcceptance` en `public/js/common.js`) tanto al registrarse como
la próxima vez que inicia sesión, y no puede continuar sin aceptar.

## Fondo dinámico

Desde **Panel admin → Apariencia / Fondo** se puede subir un video en bucle
(MP4/WEBM) o un GIF animado liviano. El frontend (`renderDynamicBackground`
en `public/js/api.js`) inyecta un `<video autoplay loop muted>` o `<img>` de
fondo con una capa de oscurecimiento (scrim) para mantener el texto legible.

## SEO, Open Graph y analítica

Las páginas públicas (`/`, `/login.html`, `/videos.html`, `/live.html`,
`/reviews.html`, `/rastreo.html`, `/rastreo/:code`) se sirven mediante una
ruta explícita (`server/lib/render.js`) que inyecta título, descripción,
imagen de previsualización y metaetiquetas Open Graph/Twitter Card leyendo la
configuración vigente en cada request — así el enlace se ve bien al
compartirlo por WhatsApp, Facebook o en resultados de Google. Si se configura
un ID de Google Analytics, su snippet se inyecta automáticamente. El panel de
administración se sirve con `robots: noindex, nofollow`.

## Seguridad

- **Rate limiting** (`express-rate-limit`): límite general por IP en toda la
  API, límite estricto en login/registro, límite de escritura en
  comentarios/likes/reseñas, y anti-spam por conexión en el chat de Socket.IO.
- **Cabeceras de seguridad** vía `helmet`.
- **HTTPS forzado** en producción (`NODE_ENV=production`) detrás de un
  proxy/balanceador, con `trust proxy` y cookies `secure`.
- **Contraseñas** con hash `bcrypt`; sesiones firmadas con `SESSION_SECRET`.

## Propiedad intelectual

El código fuente, los componentes personalizados y la identidad visual
desarrollados en este proyecto son de uso exclusivo de su propietario (aviso
también visible en el pie de página de cada vista pública).

## Próximos pasos sugeridos

- Migrar `server/db.js` a una base de datos real (Postgres/Mongo) cuando el
  catálogo crezca.
- Configurar `STORAGE_DRIVER=cloudinary` en producción para servir medios
  desde un CDN en vez de disco local.
- Agregar recuperación de contraseña, roles adicionales (p. ej. "editor") y
  verificación de email si se abre el registro a público general.
- Persistir el chat/historial en una base de datos con TTL en vez del JSON
  plano si el volumen de mensajes crece.
