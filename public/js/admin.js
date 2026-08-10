// Lógica del panel de administración: guarda de acceso + CRUD de todos los
// módulos (productos, categorías, videos, pedidos, en vivo, reseñas,
// apariencia y configuración general/extensible). escapeHtml, STOCK_LABELS,
// formatPrice y starRowHtml vienen de api.js / common.js (cargados antes).

let categoriesCache = [];
let editingProductId = null;
let settingsCache = null;

const FEATURE_LABELS = {
  whatsapp: { name: 'Botón de WhatsApp', desc: 'Botón flotante para contacto y ventas directas.' },
  videos: { name: 'Videos Interactivos', desc: 'Galería de videos por categoría con likes y comentarios.' },
  orderTracking: { name: 'Rastreo de Pedidos', desc: 'Seguimiento de pedidos con enlace único compartible.' },
  liveStreaming: { name: 'Transmisión en Vivo', desc: 'Panel de en vivo + chat general con cupones.' }
};

// ---------------------------------------------------------------------
// Guarda de acceso: solo usuarios con role "admin" pueden ver el panel.
// ---------------------------------------------------------------------
async function guardAccess() {
  const gate = document.getElementById('gate');
  try {
    const { user } = await Api.me();
    if (!user || user.role !== 'admin') {
      gate.innerHTML = `
        <h1>Acceso restringido</h1>
        <p>Esta sección es solo para el administrador del catálogo.</p>
        <p><a class="btn btn-primary" href="/login.html">Iniciar sesión</a>
           <a class="btn btn-ghost" href="/">Volver al catálogo</a></p>
      `;
      return null;
    }
    gate.hidden = true;
    document.getElementById('adminLayout').hidden = false;
    document.getElementById('adminUserTag').textContent = user.email;
    return user;
  } catch (err) {
    gate.innerHTML = `<p>No se pudo verificar la sesión: ${escapeHtml(err.message)}</p>`;
    return null;
  }
}

// ---------------------------------------------------------------------
// Navegación entre secciones
// ---------------------------------------------------------------------
function setupNav() {
  const links = document.querySelectorAll('.admin-nav-link[data-section]');
  links.forEach((link) => {
    link.addEventListener('click', () => {
      links.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      document.querySelectorAll('.admin-section').forEach((s) => (s.hidden = true));
      document.getElementById(`section-${link.dataset.section}`).hidden = false;
      document.getElementById('sectionTitle').textContent = link.textContent.trim();
    });
  });

  document.getElementById('logoutBtn').addEventListener('click', async () => {
    await Api.logout();
    window.location.href = '/';
  });
}

// ---------------------------------------------------------------------
// Categorías
// ---------------------------------------------------------------------
async function loadCategories() {
  const { categories } = await Api.getCategories();
  categoriesCache = categories;

  const options = categories.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
  document.getElementById('categoryId').innerHTML = options;
  const videoCategorySelect = document.getElementById('videoCategoryId');
  if (videoCategorySelect) videoCategorySelect.innerHTML = options;

  const tbody = document.getElementById('categoriesTableBody');
  tbody.innerHTML = categories
    .map(
      (c) => `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td>${escapeHtml(c.slug)}</td>
        <td class="table-actions">
          <button class="btn btn-outline btn-sm" data-rename="${c.id}">Renombrar</button>
          <button class="btn btn-danger btn-sm" data-delete-category="${c.id}">Eliminar</button>
        </td>
      </tr>`
    )
    .join('');

  tbody.querySelectorAll('[data-rename]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = Number(btn.dataset.rename);
      const current = categories.find((c) => c.id === id);
      const name = prompt('Nuevo nombre de categoría:', current.name);
      if (!name || !name.trim()) return;
      try {
        await Api.updateCategory(id, name.trim());
        await Promise.all([loadCategories(), loadProducts()]);
      } catch (err) {
        alert(err.message);
      }
    });
  });

  tbody.querySelectorAll('[data-delete-category]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = Number(btn.dataset.deleteCategory);
      if (!confirm('¿Eliminar esta categoría?')) return;
      try {
        await Api.deleteCategory(id);
        await loadCategories();
      } catch (err) {
        alert(err.message);
      }
    });
  });
}

function setupCategoryForm() {
  document.getElementById('categoryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('categoryName');
    try {
      await Api.createCategory(input.value.trim());
      input.value = '';
      await loadCategories();
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------------------------------------------------------
// Productos
// ---------------------------------------------------------------------
async function loadProducts() {
  const { products } = await Api.getProducts();
  const tbody = document.getElementById('productsTableBody');

  tbody.innerHTML = products
    .map((p) => {
      const thumb = p.media && p.media[0] ? p.media[0].url : '/img/placeholder-product.svg';
      return `
      <tr>
        <td><img src="${thumb}" alt="" /></td>
        <td>${escapeHtml(p.title)}</td>
        <td>${p.category ? escapeHtml(p.category.name) : '—'}</td>
        <td>${formatPrice(p.price, p.currency)}</td>
        <td><span class="stock-badge ${p.stockStatus}">${STOCK_LABELS[p.stockStatus] || p.stockStatus}</span></td>
        <td class="table-actions">
          <button class="btn btn-outline btn-sm" data-edit="${p.id}">Editar</button>
          <button class="btn btn-danger btn-sm" data-delete="${p.id}">Eliminar</button>
        </td>
      </tr>`;
    })
    .join('');

  tbody.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = products.find((p) => p.id === Number(btn.dataset.edit));
      startEditProduct(product);
    });
  });

  tbody.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('¿Eliminar este producto?')) return;
      try {
        await Api.deleteProduct(Number(btn.dataset.delete));
        await loadProducts();
      } catch (err) {
        alert(err.message);
      }
    });
  });
}

function startEditProduct(product) {
  editingProductId = product.id;
  document.getElementById('productId').value = product.id;
  document.getElementById('title').value = product.title;
  document.getElementById('categoryId').value = product.categoryId;
  document.getElementById('price').value = product.price;
  document.getElementById('currency').value = product.currency || 'USD';
  document.getElementById('stockStatus').value = product.stockStatus;
  document.getElementById('description').value = product.description || '';
  document.getElementById('productSubmitBtn').textContent = 'Actualizar producto';
  document.getElementById('productCancelBtn').hidden = false;
  document.querySelector('[data-section="products"]').click();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetProductForm() {
  editingProductId = null;
  document.getElementById('productForm').reset();
  document.getElementById('productId').value = '';
  document.getElementById('currency').value = 'USD';
  document.getElementById('productSubmitBtn').textContent = 'Guardar producto';
  document.getElementById('productCancelBtn').hidden = true;
}

function setupProductForm() {
  document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', document.getElementById('title').value.trim());
    formData.append('description', document.getElementById('description').value.trim());
    formData.append('categoryId', document.getElementById('categoryId').value);
    formData.append('price', document.getElementById('price').value);
    formData.append('currency', document.getElementById('currency').value.trim() || 'USD');
    formData.append('stockStatus', document.getElementById('stockStatus').value);

    const files = document.getElementById('media').files;
    for (const file of files) formData.append('media', file);

    try {
      if (editingProductId) {
        await Api.updateProduct(editingProductId, formData);
      } else {
        await Api.createProduct(formData);
      }
      resetProductForm();
      await loadProducts();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('productCancelBtn').addEventListener('click', resetProductForm);
}

// ---------------------------------------------------------------------
// Videos
// ---------------------------------------------------------------------
async function loadVideosAdmin() {
  const { videos } = await Api.getVideos();
  const tbody = document.getElementById('videosTableBody');
  tbody.innerHTML = videos
    .map(
      (v) => `
      <tr>
        <td>${escapeHtml(v.title)}</td>
        <td>${v.category ? escapeHtml(v.category.name) : '—'}</td>
        <td>${v.likeCount}</td>
        <td>${v.commentCount}</td>
        <td class="table-actions"><button class="btn btn-danger btn-sm" data-delete-video="${v.id}">Eliminar</button></td>
      </tr>`
    )
    .join('');

  tbody.querySelectorAll('[data-delete-video]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('¿Eliminar este video?')) return;
      await Api.deleteVideo(Number(btn.dataset.deleteVideo));
      await loadVideosAdmin();
    });
  });
}

function setupVideoForm() {
  document.getElementById('videoForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', document.getElementById('videoTitle').value.trim());
    formData.append('description', document.getElementById('videoDescription').value.trim());
    formData.append('categoryId', document.getElementById('videoCategoryId').value);
    formData.append('thumbnailUrl', document.getElementById('videoThumbnail').value.trim());
    formData.append('url', document.getElementById('videoUrl').value.trim());
    const file = document.getElementById('videoFile').files[0];
    if (file) formData.append('video', file);

    try {
      await Api.createVideo(formData);
      document.getElementById('videoForm').reset();
      await loadVideosAdmin();
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------------------------------------------------------
// Pedidos
// ---------------------------------------------------------------------
const ORDER_STATUS_LABELS = { preparing: 'En preparación', shipped: 'En camino', delivered: 'Entregado' };

function parseOrderItemsInput(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [title, qty, price] = line.split(',').map((s) => s.trim());
      return { title, qty: Number(qty) || 1, price: Number(price) || 0 };
    });
}

async function loadOrdersAdmin() {
  const { orders } = await Api.getOrders();
  const tbody = document.getElementById('ordersTableBody');
  tbody.innerHTML = orders
    .map(
      (o) => `
      <tr>
        <td>${escapeHtml(o.customerName)}</td>
        <td><code>${escapeHtml(o.trackingCode)}</code></td>
        <td>
          <select data-status="${o.id}">
            ${Object.entries(ORDER_STATUS_LABELS)
              .map(([value, label]) => `<option value="${value}" ${value === o.status ? 'selected' : ''}>${label}</option>`)
              .join('')}
          </select>
        </td>
        <td class="table-actions">
          <a class="btn btn-outline btn-sm" href="/rastreo/${o.trackingCode}" target="_blank" rel="noopener">Ver enlace</a>
          <button class="btn btn-sage btn-sm" data-whatsapp-order="${o.id}">WhatsApp</button>
          <button class="btn btn-danger btn-sm" data-delete-order="${o.id}">Eliminar</button>
        </td>
      </tr>`
    )
    .join('');

  tbody.querySelectorAll('[data-status]').forEach((select) => {
    select.addEventListener('change', async () => {
      try {
        await Api.updateOrderStatus(Number(select.dataset.status), select.value);
      } catch (err) {
        alert(err.message);
      }
    });
  });

  tbody.querySelectorAll('[data-delete-order]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('¿Eliminar este pedido?')) return;
      await Api.deleteOrder(Number(btn.dataset.deleteOrder));
      await loadOrdersAdmin();
    });
  });

  tbody.querySelectorAll('[data-whatsapp-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const order = orders.find((o) => o.id === Number(btn.dataset.whatsappOrder));
      const trackingUrl = `${window.location.origin}/rastreo/${order.trackingCode}`;
      const link = buildWhatsappLink(
        settingsCache.whatsapp,
        `tu pedido — puedes ver el estado aquí: ${trackingUrl}`
      );
      if (!link) return alert('Configura el número de WhatsApp en Configuración primero.');
      window.open(link, '_blank');
    });
  });
}

function setupOrderForm() {
  document.getElementById('orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const items = parseOrderItemsInput(document.getElementById('orderItems').value);
    if (items.length === 0) return alert('Agrega al menos un producto (título, cantidad, precio).');
    try {
      const { trackingUrl } = await Api.createOrder({
        customerName: document.getElementById('orderCustomerName').value.trim(),
        customerPhone: document.getElementById('orderCustomerPhone').value.trim(),
        items
      });
      document.getElementById('orderForm').reset();
      await loadOrdersAdmin();
      alert(`Pedido creado. Enlace de seguimiento: ${window.location.origin}${trackingUrl}`);
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------------------------------------------------------
// En vivo
// ---------------------------------------------------------------------
async function loadLiveAdmin() {
  const { live } = await Api.getLive();
  const tag = document.getElementById('liveStatusTag');
  tag.textContent = live.isLive ? `🔴 En vivo: ${live.title}` : 'Sin transmisión activa';
  document.getElementById('liveTitleInput').value = live.title || '';
  document.getElementById('liveUrlInput').value = live.streamUrl || '';
}

function setupLiveForms() {
  document.getElementById('liveStartForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await Api.startLive(document.getElementById('liveTitleInput').value.trim(), document.getElementById('liveUrlInput').value.trim());
      await loadLiveAdmin();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('liveEndBtn').addEventListener('click', async () => {
    await Api.endLive();
    await loadLiveAdmin();
  });

  document.getElementById('couponForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await Api.sendCoupon(document.getElementById('couponCode').value.trim(), document.getElementById('couponDescription').value.trim());
      document.getElementById('couponForm').reset();
      alert('Cupón enviado al chat en vivo.');
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------------------------------------------------------
// Reseñas
// ---------------------------------------------------------------------
async function loadReviewsAdmin() {
  const { reviews, average, count } = await Api.getReviews();
  document.getElementById('adminRatingAverage').textContent = count ? average.toFixed(1) : '—';
  document.getElementById('adminRatingCount').textContent = count ? `(${count} reseña(s))` : 'Sin reseñas todavía';

  const tbody = document.getElementById('reviewsTableBody');
  tbody.innerHTML = reviews
    .map(
      (r) => `
      <tr>
        <td>${escapeHtml(r.userName)}</td>
        <td>${starRowHtml(r.rating, false)}</td>
        <td>${escapeHtml(r.comment || '')}</td>
        <td><button class="btn btn-danger btn-sm" data-delete-review="${r.id}">Eliminar</button></td>
      </tr>`
    )
    .join('');

  tbody.querySelectorAll('[data-delete-review]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('¿Eliminar esta reseña?')) return;
      await Api.deleteReview(Number(btn.dataset.deleteReview));
      await loadReviewsAdmin();
    });
  });
}

// ---------------------------------------------------------------------
// Apariencia / Fondo dinámico
// ---------------------------------------------------------------------
async function loadAppearance() {
  const { settings } = await Api.getSettings();
  const preview = document.getElementById('currentBackgroundPreview');
  if (!settings.background || settings.background.type === 'none') {
    preview.innerHTML = '<p class="hint">No hay fondo configurado actualmente.</p>';
  } else if (settings.background.type === 'video') {
    preview.innerHTML = `<video src="${settings.background.url}" autoplay loop muted playsinline style="width:100%; border-radius:12px;"></video>`;
  } else {
    preview.innerHTML = `<img src="${settings.background.url}" style="width:100%; border-radius:12px;" alt="Fondo actual" />`;
  }
}

function setupAppearanceForms() {
  document.getElementById('backgroundForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById('backgroundFile');
    if (!fileInput.files[0]) return;
    const formData = new FormData();
    formData.append('background', fileInput.files[0]);
    try {
      await Api.uploadBackground(formData);
      fileInput.value = '';
      await loadAppearance();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('removeBackgroundBtn').addEventListener('click', async () => {
    if (!confirm('¿Quitar el fondo dinámico actual?')) return;
    await Api.removeBackground();
    await loadAppearance();
  });
}

// ---------------------------------------------------------------------
// Configuración general (extensible): módulos, identidad/contacto, T&C, SEO, campos personalizados
// ---------------------------------------------------------------------
function renderFeatureToggles(features) {
  const list = document.getElementById('featureToggleList');
  list.innerHTML = Object.entries(FEATURE_LABELS)
    .map(
      ([key, meta]) => `
      <div class="feature-toggle-row">
        <div>
          <div class="feature-name">${meta.name}</div>
          <div class="feature-desc">${meta.desc}</div>
        </div>
        <label class="switch">
          <input type="checkbox" data-feature="${key}" ${features[key] ? 'checked' : ''} />
          <span class="switch-track"></span>
        </label>
      </div>`
    )
    .join('');

  list.querySelectorAll('[data-feature]').forEach((input) => {
    input.addEventListener('change', async () => {
      try {
        const { settings } = await Api.updateSettings({ features: { [input.dataset.feature]: input.checked } });
        settingsCache = settings;
      } catch (err) {
        alert(err.message);
        input.checked = !input.checked;
      }
    });
  });
}

function renderCustomFields(fields) {
  const list = document.getElementById('customFieldsList');
  list.innerHTML = fields
    .map(
      (f) => `
      <div class="custom-field-row">
        <input type="text" value="${escapeHtml(f.key)}" data-cf-key="${f.id}" />
        <input type="text" value="${escapeHtml(f.label)}" data-cf-label="${f.id}" />
        <input type="text" value="${escapeHtml(f.value)}" data-cf-value="${f.id}" />
        <button class="btn btn-outline btn-sm" data-cf-save="${f.id}">Guardar</button>
        <button class="btn btn-danger btn-sm" data-cf-delete="${f.id}">✕</button>
      </div>`
    )
    .join('');

  list.querySelectorAll('[data-cf-save]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.cfSave;
      try {
        await Api.updateCustomField(id, {
          key: list.querySelector(`[data-cf-key="${id}"]`).value.trim(),
          label: list.querySelector(`[data-cf-label="${id}"]`).value.trim(),
          value: list.querySelector(`[data-cf-value="${id}"]`).value.trim()
        });
        alert('Campo actualizado.');
      } catch (err) {
        alert(err.message);
      }
    });
  });

  list.querySelectorAll('[data-cf-delete]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await Api.deleteCustomField(btn.dataset.cfDelete);
      await loadSettingsAdmin();
    });
  });
}

async function loadSettingsAdmin() {
  const { settings } = await Api.getSettings();
  settingsCache = settings;

  renderFeatureToggles(settings.features);

  document.getElementById('siteName').value = settings.siteName || '';
  document.getElementById('tagline').value = settings.tagline || '';
  document.getElementById('officeAddress').value = settings.officeAddress || '';
  document.getElementById('whatsappPhone').value = settings.whatsapp.phone || '';
  document.getElementById('whatsappTemplate').value = settings.whatsapp.messageTemplate || '';

  document.getElementById('termsContent').value = settings.termsAndConditions.content || '';
  document.getElementById('termsVersionTag').textContent = `Versión vigente: ${settings.termsAndConditions.version}`;

  document.getElementById('seoDescription').value = settings.seo.description || '';
  document.getElementById('seoKeywords').value = settings.seo.keywords || '';
  document.getElementById('seoOgImage').value = settings.seo.ogImage || '';
  document.getElementById('gaId').value = settings.analytics.googleAnalyticsId || '';

  renderCustomFields(settings.customFields);
}

function setupSettingsForms() {
  document.getElementById('generalSettingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await Api.updateSettings({
        siteName: document.getElementById('siteName').value.trim(),
        tagline: document.getElementById('tagline').value.trim(),
        officeAddress: document.getElementById('officeAddress').value.trim(),
        whatsapp: {
          phone: document.getElementById('whatsappPhone').value.trim(),
          messageTemplate: document.getElementById('whatsappTemplate').value.trim()
        }
      });
      alert('Identidad y contacto actualizados.');
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('termsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const { settings } = await Api.updateSettings({
        termsAndConditions: { content: document.getElementById('termsContent').value.trim() }
      });
      document.getElementById('termsVersionTag').textContent = `Versión vigente: ${settings.termsAndConditions.version}`;
      alert('Términos y Condiciones actualizados. Los usuarios deberán aceptarlos de nuevo.');
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('seoForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await Api.updateSettings({
        seo: {
          description: document.getElementById('seoDescription').value.trim(),
          keywords: document.getElementById('seoKeywords').value.trim(),
          ogImage: document.getElementById('seoOgImage').value.trim()
        },
        analytics: { googleAnalyticsId: document.getElementById('gaId').value.trim() }
      });
      alert('SEO y analítica actualizados.');
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('customFieldForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await Api.createCustomField({
        key: document.getElementById('customFieldKey').value.trim(),
        label: document.getElementById('customFieldLabel').value.trim(),
        value: document.getElementById('customFieldValue').value.trim()
      });
      document.getElementById('customFieldForm').reset();
      await loadSettingsAdmin();
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------
(async function init() {
  const user = await guardAccess();
  if (!user) return;

  setupNav();
  setupCategoryForm();
  setupProductForm();
  setupVideoForm();
  setupOrderForm();
  setupLiveForms();
  setupAppearanceForms();
  setupSettingsForms();

  await loadCategories();
  await Promise.all([
    loadProducts(),
    loadVideosAdmin(),
    loadOrdersAdmin(),
    loadLiveAdmin(),
    loadReviewsAdmin(),
    loadAppearance(),
    loadSettingsAdmin()
  ]);
})();
