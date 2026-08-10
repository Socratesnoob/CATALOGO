const express = require('express');
const multer = require('multer');
const { readDb, writeDb, nextId } = require('../db');
const { requireAdmin, requireAuth } = require('../middleware/auth');
const { requireFeature } = require('../middleware/features');
const storage = require('../lib/storage');
const { writeLimiter } = require('../lib/security');

const router = express.Router();
const videosEnabled = requireFeature('videos');

const ALLOWED_TYPES = new Set(['video/mp4', 'video/webm', 'image/gif']);

const upload = multer({
  storage: storage.buildMulterStorage('videos'),
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB — videos cortos o largos por categoría
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      return cb(new Error('Formato no permitido. Usa MP4, WEBM o GIF.'));
    }
    cb(null, true);
  }
});

function serializeVideo(video, db, userId) {
  const category = db.categories.find((c) => c.id === video.categoryId) || null;
  return {
    id: video.id,
    title: video.title,
    description: video.description,
    categoryId: video.categoryId,
    category,
    provider: video.provider,
    url: video.url,
    thumbnailUrl: video.thumbnailUrl,
    likeCount: video.likes.length,
    likedByMe: userId ? video.likes.includes(userId) : false,
    commentCount: video.comments.length,
    comments: video.comments,
    createdAt: video.createdAt
  };
}

// Galería pública de videos por categoría, con likes/comentarios ya resueltos.
router.get('/', videosEnabled, (req, res) => {
  const db = readDb();
  const { category } = req.query;
  const userId = req.session.user ? req.session.user.id : null;

  let items = [...db.videos];
  if (category) {
    const cat = db.categories.find((c) => String(c.id) === String(category) || c.slug === category);
    items = items.filter((v) => cat && v.categoryId === cat.id);
  }
  items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({ videos: items.map((v) => serializeVideo(v, db, userId)) });
});

// Alta de video — solo administrador. Acepta un archivo (guardado local o en
// Cloudinary según STORAGE_DRIVER) o, alternativamente, una URL externa ya
// alojada en un bucket/CDN/YouTube — para no depender de subir el archivo
// por el propio servidor.
router.post('/', requireAdmin, upload.single('video'), async (req, res, next) => {
  try {
    const { title, description, categoryId, url: externalUrl, thumbnailUrl } = req.body || {};

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'El título del video es obligatorio.' });
    }
    const db = readDb();
    const catId = Number(categoryId);
    if (!db.categories.some((c) => c.id === catId)) {
      return res.status(400).json({ error: 'Categoría inválida.' });
    }

    let provider = 'url';
    let finalUrl = (externalUrl || '').trim();

    if (req.file) {
      const uploaded = await storage.finalizeUpload(req.file, 'videos');
      finalUrl = uploaded.url;
      provider = storage.DRIVER === 'cloudinary' ? 'cloudinary' : 'upload';
    }

    if (!finalUrl) {
      return res.status(400).json({ error: 'Sube un archivo de video o indica una URL (Cloudinary, S3, YouTube...).' });
    }

    const video = {
      id: nextId(db.videos),
      title: title.trim(),
      description: (description || '').trim(),
      categoryId: catId,
      provider,
      url: finalUrl,
      thumbnailUrl: (thumbnailUrl || '').trim(),
      likes: [],
      comments: [],
      createdAt: new Date().toISOString()
    };
    db.videos.push(video);
    writeDb(db);
    res.status(201).json({ video: serializeVideo(video, db, req.session.user.id) });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const before = db.videos.length;
  db.videos = db.videos.filter((v) => v.id !== id);
  if (db.videos.length === before) return res.status(404).json({ error: 'Video no encontrado.' });
  writeDb(db);
  res.json({ ok: true });
});

// "Me gusta" — un toggle por usuario autenticado (cliente o admin).
router.post('/:id/like', videosEnabled, requireAuth, writeLimiter, (req, res) => {
  const id = Number(req.params.id);
  const db = readDb();
  const video = db.videos.find((v) => v.id === id);
  if (!video) return res.status(404).json({ error: 'Video no encontrado.' });

  const userId = req.session.user.id;
  const idx = video.likes.indexOf(userId);
  if (idx === -1) {
    video.likes.push(userId);
  } else {
    video.likes.splice(idx, 1);
  }
  writeDb(db);
  res.json({ likeCount: video.likes.length, likedByMe: idx === -1 });
});

// Comentarios — cualquier usuario autenticado puede comentar; el autor del
// comentario o el administrador pueden borrarlo.
router.post('/:id/comments', videosEnabled, requireAuth, writeLimiter, (req, res) => {
  const id = Number(req.params.id);
  const { text } = req.body || {};
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'El comentario no puede estar vacío.' });
  }
  const db = readDb();
  const video = db.videos.find((v) => v.id === id);
  if (!video) return res.status(404).json({ error: 'Video no encontrado.' });

  const comment = {
    id: nextId(video.comments),
    userId: req.session.user.id,
    userName: req.session.user.name,
    text: text.trim().slice(0, 500),
    createdAt: new Date().toISOString()
  };
  video.comments.push(comment);
  writeDb(db);
  res.status(201).json({ comment });
});

router.delete('/:id/comments/:commentId', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const commentId = Number(req.params.commentId);
  const db = readDb();
  const video = db.videos.find((v) => v.id === id);
  if (!video) return res.status(404).json({ error: 'Video no encontrado.' });

  const comment = video.comments.find((c) => c.id === commentId);
  if (!comment) return res.status(404).json({ error: 'Comentario no encontrado.' });

  const isOwner = comment.userId === req.session.user.id;
  const isAdmin = req.session.user.role === 'admin';
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: 'No puedes eliminar comentarios de otros usuarios.' });
  }

  video.comments = video.comments.filter((c) => c.id !== commentId);
  writeDb(db);
  res.json({ ok: true });
});

module.exports = router;
