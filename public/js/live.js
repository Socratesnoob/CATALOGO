// Transmisión en vivo (embed de la URL que defina el admin) + chat general
// en tiempo real vía Socket.IO. La conexión de socket solo se abre si el
// módulo "En Vivo" está activo, para no gastar recursos cuando está apagado.

function isEmbeddable(url) {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url || '');
}

function toEmbedUrl(url) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&mute=1`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&muted=1`;
  return url;
}

function renderLiveState(live) {
  document.getElementById('liveBadge').hidden = !live.isLive;
  document.getElementById('liveTitle').textContent = live.title || '';

  const wrap = document.getElementById('livePlayerWrap');
  if (live.isLive && live.streamUrl) {
    wrap.innerHTML = isEmbeddable(live.streamUrl)
      ? `<iframe src="${toEmbedUrl(live.streamUrl)}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
      : `<video src="${live.streamUrl}" autoplay muted controls playsinline></video>`;
  } else {
    wrap.innerHTML = '<div class="live-offline">Sin transmisión en este momento</div>';
  }

  const banner = document.getElementById('couponBanner');
  banner.innerHTML = live.coupon
    ? `<div class="chat-message coupon" style="margin-top:0.75rem;">🎟️ Cupón activo: <strong>${escapeHtml(live.coupon.code)}</strong> ${escapeHtml(live.coupon.description || '')}</div>`
    : '';
}

function chatMessageHtml(msg) {
  if (msg.type === 'system') return `<div class="chat-message system">${escapeHtml(msg.text)}</div>`;
  if (msg.type === 'coupon') return `<div class="chat-message coupon">${escapeHtml(msg.text)}</div>`;
  return `<div class="chat-message"><span class="chat-author">${escapeHtml(msg.userName)}:</span>${escapeHtml(msg.text)}</div>`;
}

function appendChatMessage(msg) {
  const box = document.getElementById('chatMessages');
  box.insertAdjacentHTML('beforeend', chatMessageHtml(msg));
  box.scrollTop = box.scrollHeight;
}

async function init() {
  const { user, settings } = await bootstrapPublicPage('/live.html');

  if (!settings.features.liveStreaming) {
    document.getElementById('moduleOffState').hidden = false;
    return;
  }
  document.getElementById('liveContent').hidden = false;

  const [{ live }, { messages }] = await Promise.all([Api.getLive(), Api.getChatHistory()]);
  renderLiveState(live);
  document.getElementById('chatMessages').innerHTML = messages.map(chatMessageHtml).join('');
  document.getElementById('chatMessages').scrollTop = 999999;

  // Carga perezosa del cliente de Socket.IO: solo cuando el módulo está activo.
  const script = document.createElement('script');
  script.src = '/socket.io/socket.io.js';
  script.onload = () => {
    const socket = io();
    socket.emit('chat:join');
    socket.on('chat:message', appendChatMessage);
    socket.on('live:update', renderLiveState);

    document.getElementById('chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!user) return (window.location.href = '/login.html');
      const input = document.getElementById('chatInput');
      const text = input.value.trim();
      if (!text) return;
      socket.emit('chat:message', { userName: user.name, text });
      input.value = '';
    });
  };
  document.body.appendChild(script);
}

init();
