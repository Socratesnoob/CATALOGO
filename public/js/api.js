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
  register: (name, email, password, acceptTerms) =>
    Api.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, acceptTerms })
    }),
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
  removeBackground: () => Api.request('/api/settings/background', { method: 'DELETE' }),
  createCustomField: (field) => Api.request('/api/settings/custom-fields', { method: 'POST', body: JSON.stringify(field) }),
  updateCustomField: (id, field) =>
    Api.request(`/api/settings/custom-fields/${id}`, { method: 'PUT', body: JSON.stringify(field) }),
  deleteCustomField: (id) => Api.request(`/api/settings/custom-fields/${id}`, { method: 'DELETE' }),

  acceptTerms: () => Api.request('/api/auth/accept-terms', { method: 'POST' }),

  getVideos: (category) => Api.request(`/api/videos${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  createVideo: (formData) => Api.request('/api/videos', { method: 'POST', body: formData }),
  deleteVideo: (id) => Api.request(`/api/videos/${id}`, { method: 'DELETE' }),
  likeVideo: (id) => Api.request(`/api/videos/${id}/like`, { method: 'POST' }),
  commentVideo: (id, text) =>
    Api.request(`/api/videos/${id}/comments`, { method: 'POST', body: JSON.stringify({ text }) }),
  deleteVideoComment: (id, commentId) =>
    Api.request(`/api/videos/${id}/comments/${commentId}`, { method: 'DELETE' }),

  getOrders: () => Api.request('/api/orders'),
  getOrder: (id) => Api.request(`/api/orders/${id}`),
  createOrder: (order) => Api.request('/api/orders', { method: 'POST', body: JSON.stringify(order) }),
  updateOrderStatus: (id, status, note) =>
    Api.request(`/api/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status, note }) }),
  deleteOrder: (id) => Api.request(`/api/orders/${id}`, { method: 'DELETE' }),
  trackOrder: (code) => Api.request(`/api/orders/track/${encodeURIComponent(code)}`),

  getReviews: () => Api.request('/api/reviews'),
  createReview: (rating, comment) =>
    Api.request('/api/reviews', { method: 'POST', body: JSON.stringify({ rating, comment }) }),
  deleteReview: (id) => Api.request(`/api/reviews/${id}`, { method: 'DELETE' }),

  getLive: () => Api.request('/api/live'),
  startLive: (title, streamUrl) =>
    Api.request('/api/live/start', { method: 'POST', body: JSON.stringify({ title, streamUrl }) }),
  endLive: () => Api.request('/api/live/end', { method: 'POST' }),
  sendCoupon: (code, description) =>
    Api.request('/api/live/coupon', { method: 'POST', body: JSON.stringify({ code, description }) }),

  getChatHistory: () => Api.request('/api/chat/history')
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
