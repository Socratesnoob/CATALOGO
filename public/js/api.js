// Helpers compartidos por catalog.js / auth.js / admin.js para hablar con la API REST.

const Api = {
  async request(path, options = {}) {
    const res = await fetch(path, {
      credentials: 'same-origin',
      headers: options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' },
      ...options
    });
    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      // respuestas sin cuerpo (204, etc.)
    }
    if (!res.ok) {
      const message = (data && data.error) || `Error ${res.status}`;
      throw new Error(message);
    }
    return data;
  },

  me: () => Api.request('/api/auth/me'),
  login: (email, password) =>
    Api.request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password) =>
    Api.request('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  logout: () => Api.request('/api/auth/logout', { method: 'POST' }),

  getCategories: () => Api.request('/api/categories'),
  createCategory: (name) => Api.request('/api/categories', { method: 'POST', body: JSON.stringify({ name }) }),
  updateCategory: (id, name) =>
    Api.request(`/api/categories/${id}`, { method: 'PUT', body: JSON.stringify({ name }) }),
  deleteCategory: (id) => Api.request(`/api/categories/${id}`, { method: 'DELETE' }),

  getProducts: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    ).toString();
    return Api.request(`/api/products${query ? `?${query}` : ''}`);
  },
  createProduct: (formData) => Api.request('/api/products', { method: 'POST', body: formData }),
  updateProduct: (id, formData) => Api.request(`/api/products/${id}`, { method: 'PUT', body: formData }),
  deleteProduct: (id) => Api.request(`/api/products/${id}`, { method: 'DELETE' }),

  getSettings: () => Api.request('/api/settings'),
  updateSettings: (payload) => Api.request('/api/settings', { method: 'PUT', body: JSON.stringify(payload) }),
  uploadBackground: (formData) => Api.request('/api/settings/background', { method: 'POST', body: formData }),
  removeBackground: () => Api.request('/api/settings/background', { method: 'DELETE' })
};

const STOCK_LABELS = {
  in_stock: 'En stock',
  low_stock: 'Pocas unidades',
  out_of_stock: 'Agotado'
};

function formatPrice(price, currency) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: currency || 'USD' }).format(price);
}

// Pinta el fondo dinámico (video/gif/imagen) configurado por el administrador
// dentro de un contenedor con clase .dynamic-background.
function renderDynamicBackground(container, background) {
  if (!container) return;
  container.innerHTML = '';
  if (!background || background.type === 'none' || !background.url) {
    container.dataset.empty = 'true';
    return;
  }
  container.dataset.empty = 'false';

  if (background.type === 'video') {
    const video = document.createElement('video');
    video.src = background.url;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    container.appendChild(video);
  } else {
    const img = document.createElement('img');
    img.src = background.url;
    img.alt = '';
    container.appendChild(img);
  }
}
