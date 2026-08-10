// Página de rastreo de pedidos: formulario de búsqueda por código y, si la
// URL ya trae el código (/rastreo/:code, el enlace único compartible que
// genera el admin), consulta directa + actualización en vivo por Socket.IO.

const STATUS_ORDER = ['preparing', 'shipped', 'delivered'];

function timelineHtml(order) {
  const currentIdx = STATUS_ORDER.indexOf(order.status);
  return STATUS_ORDER.map((status, idx) => {
    const historyEntry = order.statusHistory.find((h) => h.status === status);
    const state = idx < currentIdx ? 'done' : idx === currentIdx ? 'current' : '';
    const label = { preparing: 'En preparación', shipped: 'En camino', delivered: 'Entregado' }[status];
    return `
      <div class="tracking-step ${state}">
        <span class="tracking-dot">${idx < currentIdx ? '✓' : idx + 1}</span>
        <div>
          <div class="tracking-label">${label}</div>
          ${historyEntry ? `<div class="tracking-time">${new Date(historyEntry.at).toLocaleString('es-ES')}</div>` : ''}
        </div>
      </div>`;
  }).join('');
}

function renderOrder(order) {
  document.getElementById('notFound').hidden = true;
  document.getElementById('orderResult').hidden = false;
  document.getElementById('orderTitle').textContent = `Pedido de ${order.customerName}`;
  document.getElementById('orderItems').textContent = order.items.map((i) => `${i.qty}× ${i.title}`).join(', ');
  document.getElementById('timeline').innerHTML = timelineHtml(order);
}

async function lookup(code) {
  try {
    const { order } = await Api.trackOrder(code);
    renderOrder(order);
    watchLive(code);
  } catch (err) {
    document.getElementById('orderResult').hidden = true;
    document.getElementById('notFound').hidden = false;
    document.getElementById('notFound').textContent = err.message;
  }
}

function watchLive(code) {
  const script = document.createElement('script');
  script.src = '/socket.io/socket.io.js';
  script.onload = () => {
    const socket = io();
    socket.emit('order:watch', code);
    socket.on('order:update', () => lookup(code)); // vuelve a consultar el detalle público completo
  };
  document.body.appendChild(script);
}

async function init() {
  const { settings } = await bootstrapPublicPage('/rastreo.html');

  if (!settings.features.orderTracking) {
    document.getElementById('moduleOffState').hidden = false;
    document.getElementById('lookupForm').hidden = true;
    return;
  }

  document.getElementById('lookupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('codeInput').value.trim();
    if (code) lookup(code);
  });

  // Si se accedió por el enlace único /rastreo/:code, precarga directamente.
  const match = window.location.pathname.match(/^\/rastreo\/(.+)$/);
  if (match) {
    const code = decodeURIComponent(match[1]);
    document.getElementById('codeInput').value = code;
    document.getElementById('lookupForm').hidden = true;
    await lookup(code);
  }
}

init();
