// Adaptador de almacenamiento de archivos (imágenes/video de productos, fondo
// dinámico y galería de videos). Por defecto guarda en disco local
// (public/uploads/...), pero puede apuntar a almacenamiento en la nube
// (Cloudinary) con solo variables de entorno, sin tocar las rutas que lo usan.
//
// Activar Cloudinary:
//   STORAGE_DRIVER=cloudinary
//   CLOUDINARY_CLOUD_NAME=...
//   CLOUDINARY_API_KEY=...
//   CLOUDINARY_API_SECRET=...
//
// Con STORAGE_DRIVER=local (por defecto) los archivos van a public/uploads/<subdir>/.

const fs = require('fs');
const path = require('path');
const multer = require('multer');

const DRIVER = process.env.STORAGE_DRIVER === 'cloudinary' ? 'cloudinary' : 'local';
const PUBLIC_UPLOADS_DIR = path.join(__dirname, '..', '..', 'public', 'uploads');

let cloudinary = null;
function getCloudinary() {
  if (!cloudinary) {
    // require perezoso: si no está instalado/configurado y nadie sube nada,
    // el prototipo sigue funcionando con almacenamiento local.
    cloudinary = require('cloudinary').v2;
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET
    });
  }
  return cloudinary;
}

function localDir(subdir) {
  const dir = path.join(PUBLIC_UPLOADS_DIR, subdir);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

// multer.diskStorage para el driver local, multer.memoryStorage (buffer en RAM,
// sin límite práctico de espacio en disco del servidor) para subir a Cloudinary.
function buildMulterStorage(subdir) {
  if (DRIVER === 'cloudinary') {
    return multer.memoryStorage();
  }
  return multer.diskStorage({
    destination: (req, file, cb) => cb(null, localDir(subdir)),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    }
  });
}

function mediaType(mimetype) {
  return mimetype && mimetype.startsWith('video') ? 'video' : 'image';
}

// Tras multer.array/single, convierte cada archivo en { type, url } definitivo.
// Con driver local el archivo ya está en disco (filename generado por multer);
// con Cloudinary sube el buffer en memoria y usa la URL segura devuelta.
async function finalizeUpload(file, subdir) {
  if (DRIVER === 'cloudinary') {
    const cld = getCloudinary();
    const result = await new Promise((resolve, reject) => {
      const stream = cld.uploader.upload_stream(
        { folder: `catalogo-cosmeticos/${subdir}`, resource_type: 'auto' },
        (err, res) => (err ? reject(err) : resolve(res))
      );
      stream.end(file.buffer);
    });
    return { type: mediaType(file.mimetype), url: result.secure_url };
  }
  return { type: mediaType(file.mimetype), url: `/uploads/${subdir}/${file.filename}` };
}

async function finalizeUploads(files, subdir) {
  const items = [];
  for (const file of files || []) {
    items.push(await finalizeUpload(file, subdir));
  }
  return items;
}

module.exports = { DRIVER, buildMulterStorage, finalizeUpload, finalizeUploads, mediaType };
