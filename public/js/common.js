// Componentes compartidos entre todas las páginas públicas: navegación (que
// respeta los interruptores de módulos), pie de página con aviso de derechos
// de autor, botón flotante de WhatsApp, franja de contacto estilo tarjeta de
// marca, modal de Términos y Condiciones y fila de estrellas de calificación.
// Requiere que api.js se haya cargado antes.

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

const ICONS = {
  whatsapp:
    '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1s-.8 1-.9 1.2c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.4 7.6 9.1 7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.5c1.5.8 3.3 1.3 5.2 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.1c-1.7 0-3.3-.5-4.7-1.3l-.3-.2-3 .9.9-2.9-.2-.3C3.9 15 3.4 13.5 3.4 12 3.4 7.3 7.3 3.4 12 3.4S20.6 7.3 20.6 12 16.7 20.1 12 20.1z"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.7 5.1 6.5 6.5l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1L6.6 10.8z"/></svg>',
  location:
    '<svg viewBox="0 0 24 24"><path d="M12 2C7.6 2 4 5.6 4 10c0 5.5 7 12 8 12s8-6.5 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z"/></svg>',
  globe:
    '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 8h-3.4c-.1-1.7-.5-3.3-1.1-4.6A8 8 0 0118.9 10zM12 4.1c.8 1 1.5 2.8 1.7 5.9h-3.4c.2-3.1.9-4.9 1.7-5.9zM4.1 12c0-.7.1-1.4.2-2h3.6c0 .7-.1 1.3-.1 2s0 1.3.1 2H4.3c-.1-.6-.2-1.3-.2-2zm.5 4h3.4c.2 2.1.7 3.9 1.3 5.1A8 8 0 014.6 16zm3.4-8H4.6a8 8 0 014.7-5.1c-.6 1.2-1.1 3-1.3 5.1zM12 19.9c-.8-1-1.5-2.8-1.7-5.9h3.4c-.2 3.1-.9 4.9-1.7 5.9zm2.1-7.9H9.9c0-.7-.1-1.3-.1-2s0-1.3.1-2h4.3c0 .7.1 1.3.1 2s-.1 1.3-.1 2zm.4 7c.6-1.2 1-3 1.3-5.1h3.4a8 8 0 01-4.7 5.1zm1.4-7c0-.7.1-1.3.1-2s0-1.3-.1-2h3.6c.1.6.2 1.3.2 2s-.1 1.4-.2 2h-3.6z"/></svg>'
};

// --- Navegación: solo lista los enlaces de módulos que el admin dejó activos. ---
function siteNavHtml(features, activePath) {
  const links = [{ href: '/', label: 'Catálogo' }];
  if (features.videos) links.push({ href: '/videos.html', label: 'Videos' });
  if (features.liveStreaming) links.push({ href: '/live.html', label: 'En Vivo' });
  if (features.orderTracking) links.push({ href: '/rastreo.html', label: 'Rastrear pedido' });
  links.push({ href: '/reviews.html', label: 'Reseñas' });

  return links
    .map(
      (l) =>
        `<a href="${l.href}" class="${activePath === l.href ? 'active' : ''}">${escapeHtml(l.label)}</a>`
    )
    .join('');
}

// --- Botón flotante de WhatsApp, con referencia de pedido opcional. ---
function buildWhatsappLink(whatsapp, referencia) {
  const phone = (whatsapp.phone || '').replace(/[^\d]/g, '');
  if (!phone) return null;
  const message = (whatsapp.messageTemplate || 'Hola, quiero más información.').replace(
    '{{referencia}}',
    referencia || 'el catálogo'
  );
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function mountWhatsappFloat(settings, referencia) {
  const existing = document.getElementById('whatsappFloat');
  if (existing) existing.remove();
  if (!settings.features.whatsapp) return;
  const link = buildWhatsappLink(settings.whatsapp, referencia);
  if (!link) return;

  const a = document.createElement('a');
  a.id = 'whatsappFloat';
  a.className = 'whatsapp-float';
  a.href = link;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Escribinos por WhatsApp');
  a.innerHTML = ICONS.whatsapp;
  document.body.appendChild(a);
}

// --- Franja de contacto estilo tarjeta de marca (WhatsApp / dirección / sitio). ---
function contactStripHtml(settings) {
  const rows = [];
  if (settings.features.whatsapp && settings.whatsapp.phone) {
    const link = buildWhatsappLink(settings.whatsapp);
    rows.push(`
      <div class="contact-pill-row">
        <span class="contact-icon-badge">${ICONS.phone}</span>
        <a class="contact-pill" href="${link}" target="_blank" rel="noopener">${escapeHtml(settings.whatsapp.phone)}</a>
      </div>`);
  }
  if (settings.officeAddress) {
    rows.push(`
      <div class="contact-pill-row">
        <span class="contact-icon-badge">${ICONS.location}</span>
        <span class="contact-pill">${escapeHtml(settings.officeAddress)}</span>
      </div>`);
  }
  (settings.customFields || []).forEach((f) => {
    rows.push(`
      <div class="contact-pill-row">
        <span class="contact-icon-badge">${ICONS.globe}</span>
        <span class="contact-pill">${escapeHtml(f.label)}: ${escapeHtml(f.value)}</span>
      </div>`);
  });
  return rows.join('');
}

// --- Pie de página con copyright / propiedad intelectual. ---
function copyrightFooterHtml(siteName) {
  const year = new Date().getFullYear();
  return `© ${year} ${escapeHtml(siteName)}. Todos los derechos reservados. El código fuente,
    los componentes personalizados y la identidad visual de este sitio son de uso exclusivo de su propietario.`;
}

// --- Modal obligatorio de Términos y Condiciones (registro / login). ---
function buildTermsModal({ content, onAccept, allowClose }) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-card">
      <h2>Términos y Condiciones</h2>
      <div class="modal-body">${escapeHtml(content)}</div>
      <div style="display:flex; gap:0.6rem; justify-content:flex-end;">
        ${allowClose ? '<button class="btn btn-ghost" id="termsCloseBtn">Cerrar</button>' : ''}
        <button class="btn btn-primary" id="termsAcceptBtn">Aceptar y continuar</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  overlay.querySelector('#termsAcceptBtn').addEventListener('click', async () => {
    await onAccept();
    overlay.remove();
  });
  if (allowClose) {
    overlay.querySelector('#termsCloseBtn').addEventListener('click', () => overlay.remove());
  }
  return overlay;
}

// Si hay sesión activa y el usuario no aceptó la versión vigente de los
// Términos, bloquea la navegación con el modal hasta que los acepte.
async function enforceTermsAcceptance(user) {
  if (!user || !user.termsAcceptanceRequired) return;
  const { settings } = await Api.getSettings();
  buildTermsModal({
    content: settings.termsAndConditions.content,
    allowClose: false,
    onAccept: async () => {
      await Api.acceptTerms();
    }
  });
}

// --- Cabecera compartida: sesión (login/registro o saludo + salir). ---
function renderSiteHeader(user) {
  const container = document.getElementById('headerActions');
  if (!container) return;
  if (user) {
    container.innerHTML = `
      <span class="hint">Hola, ${escapeHtml(user.name)}</span>
      ${user.role === 'admin' ? '<a class="btn btn-outline btn-sm" href="/admin.html">Panel admin</a>' : ''}
      <button class="btn btn-ghost btn-sm" id="logoutBtn">Cerrar sesión</button>
    `;
    document.getElementById('logoutBtn').addEventListener('click', async () => {
      await Api.logout();
      window.location.reload();
    });
  } else {
    container.innerHTML = `
      <a class="btn btn-ghost btn-sm" href="/login.html">Iniciar sesión</a>
      <a class="btn btn-primary btn-sm" href="/register.html">Crear cuenta</a>
    `;
  }
}

// Carga común a (casi) todas las páginas públicas: usuario + configuración,
// pinta marca/nav/footer/whatsapp y aplica el modal de Términos si aplica.
async function bootstrapPublicPage(activePath) {
  const [{ user }, { settings }] = await Promise.all([
    Api.me().catch(() => ({ user: null })),
    Api.getSettings()
  ]);

  renderSiteHeader(user);
  const brandName = document.getElementById('brandName');
  const brandTagline = document.getElementById('brandTagline');
  if (brandName) brandName.textContent = settings.siteName;
  if (brandTagline) brandTagline.textContent = settings.tagline || '';
  const nav = document.getElementById('siteNav');
  if (nav) nav.innerHTML = siteNavHtml(settings.features, activePath);
  const footer = document.getElementById('copyrightFooter');
  if (footer) footer.textContent = copyrightFooterHtml(settings.siteName);
  const bg = document.getElementById('dynamicBackground');
  if (bg) renderDynamicBackground(bg, settings.background);
  mountWhatsappFloat(settings);

  if (user) await enforceTermsAcceptance(user);
  return { user, settings };
}

// --- Estrellas de calificación (solo lectura o interactiva). ---
function starRowHtml(rating, interactive) {
  const rounded = Math.round(rating);
  let html = `<span class="star-row${interactive ? ' interactive' : ''}"${interactive ? ' id="starInput"' : ''}>`;
  for (let i = 1; i <= 5; i++) {
    html += `<span data-star="${i}">${i <= rounded ? '★' : '☆'}</span>`;
  }
  html += '</span>';
  return html;
}

function wireStarInput(container, onSelect) {
  let selected = 0;
  container.querySelectorAll('[data-star]').forEach((el) => {
    el.addEventListener('click', () => {
      selected = Number(el.dataset.star);
      container.querySelectorAll('[data-star]').forEach((s) => {
        s.textContent = Number(s.dataset.star) <= selected ? '★' : '☆';
      });
      onSelect(selected);
    });
  });
}
