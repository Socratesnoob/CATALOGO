// Capa de tiempo real con Socket.IO: chat general (usado también durante las
// transmisiones en vivo para preguntas/cupones) y notificaciones de cambio de
// estado de pedidos a quien esté viendo su página de seguimiento.
//
// Los eventos del chat quedan persistidos (acotado a los últimos 200) en el
// mismo JSON-DB para que quien entra tarde vea el historial reciente.

const { Server } = require('socket.io');
const { readDb, writeDb, nextId } = require('./db');

const CHAT_HISTORY_LIMIT = 200;
const MAX_MESSAGE_LENGTH = 500;

let io = null;

function sanitizeText(text, maxLength) {
  return String(text || '').trim().slice(0, maxLength);
}

function setupRealtime(httpServer) {
  io = new Server(httpServer, {
    cors: { origin: true, credentials: true }
  });

  io.on('connection', (socket) => {
    // Sala general de chat (texto + preguntas + cupones durante el en vivo).
    socket.on('chat:join', () => {
      socket.join('general');
    });

    socket.on('chat:message', (payload) => {
      // Si el admin apagó el módulo "En Vivo" (que incluye el chat), se
      // ignoran mensajes entrantes aunque algún cliente viejo siga conectado.
      if (!readDb().settings.features.liveStreaming) return;

      // Límite simple anti-spam: máx. 1 mensaje por segundo por conexión.
      const now = Date.now();
      if (socket._lastMessageAt && now - socket._lastMessageAt < 1000) return;
      socket._lastMessageAt = now;

      const text = sanitizeText(payload && payload.text, MAX_MESSAGE_LENGTH);
      if (!text) return;
      const userName = sanitizeText((payload && payload.userName) || 'Invitado', 60) || 'Invitado';

      const db = readDb();
      const message = {
        id: nextId(db.chatMessages),
        room: 'general',
        userName,
        text,
        type: 'message',
        createdAt: new Date().toISOString()
      };
      db.chatMessages.push(message);
      db.chatMessages = db.chatMessages.slice(-CHAT_HISTORY_LIMIT);
      writeDb(db);

      io.to('general').emit('chat:message', message);
    });

    // Quien abre /rastreo/:code se une a una sala propia de ese pedido para
    // recibir el cambio de estado al instante (sin recargar la página).
    socket.on('order:watch', (trackingCode) => {
      if (typeof trackingCode === 'string' && trackingCode.length <= 40) {
        socket.join(`order:${trackingCode}`);
      }
    });
  });

  return io;
}

function getIo() {
  return io;
}

// Helpers usados por las rutas REST para emitir eventos server → cliente.

function emitChatSystemMessage({ text, type = 'system' }) {
  if (!io) return null;
  const db = readDb();
  const message = {
    id: nextId(db.chatMessages),
    room: 'general',
    userName: db.settings.siteName,
    text: sanitizeText(text, MAX_MESSAGE_LENGTH),
    type,
    createdAt: new Date().toISOString()
  };
  db.chatMessages.push(message);
  db.chatMessages = db.chatMessages.slice(-CHAT_HISTORY_LIMIT);
  writeDb(db);
  io.to('general').emit('chat:message', message);
  return message;
}

function emitLiveUpdate(liveSession) {
  if (!io) return;
  io.to('general').emit('live:update', liveSession);
}

function emitOrderUpdate(order) {
  if (!io) return;
  io.to(`order:${order.trackingCode}`).emit('order:update', {
    trackingCode: order.trackingCode,
    status: order.status,
    statusHistory: order.statusHistory,
    updatedAt: order.updatedAt
  });
}

module.exports = { setupRealtime, getIo, emitChatSystemMessage, emitLiveUpdate, emitOrderUpdate };
