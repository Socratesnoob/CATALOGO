// Lógica de la vista de cliente/invitado: catálogo de solo lectura + filtros.

const els = {
  headerActions: document.getElementById('headerActions'),
  categoryStrip: document.getElementById('categoryStrip'),
  categorySelect: document.getElementById('categorySelect'),
  searchInput: document.getElementById('searchInput'),
  minPrice: document.getElementById('minPrice'),
  maxPrice: document.getElementById('maxPrice'),
  applyFiltersBtn: document.getElementById('applyFiltersBtn'),
  clearFiltersBtn: document.getElementById('clearFiltersBtn'),
  productGrid: document.getElementById('productGrid'),
  emptyState: document.getElementById('emptyState'),
  dynamicBackground: document.getElementById('dynamicBackground')
};

let activeCategory = '';

function renderHeader(user) {
  if (user) {
    els.headerActions.innerHTML = `
      <span class="hint">Hola, ${escapeHtml(user.name)}</span>
      ${user.role === 'admin' ? '<a class="btn btn-outline btn-sm" href="/admin.html">Panel admin</a>' : ''}
      <button class="btn btn-ghost btn-sm" id="logoutBtn">Cerrar sesión</button>
    `;
    document.getElementById('logoutBtn').addEventListener('click', async () => {
      await Api.logout();
      window.location.reload();
    });
  } else {
    els.headerActions.innerHTML = `
      <a class="btn btn-ghost btn-sm" href="/login.html">Iniciar sesión</a>
      <a class="btn btn-primary btn-sm" href="/register.html">Crear cuenta</a>
    `;
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

function renderCategoryChips(categories) {
  const chips = [`<button class="category-chip ${activeCategory === '' ? 'active' : ''}" data-category="">Todas</button>`]
    .concat(
      categories.map(
        (c) =>
          `<button class="category-chip ${activeCategory === String(c.id) ? 'active' : ''}" data-category="${c.id}">${escapeHtml(c.name)}</button>`
      )
    );
  els.categoryStrip.innerHTML = chips.join('');
  els.categoryStrip.querySelectorAll('.category-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      els.categorySelect.value = activeCategory;
      loadProducts();
    });
  });

  els.categorySelect.innerHTML =
    '<option value="">Todas</option>' +
    categories.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
}

function productCardHtml(product) {
  const media = product.media && product.media[0];
  const mediaHtml =
    media && media.type === 'video'
      ? `<video src="${media.url}" muted loop autoplay playsinline></video>`
      : `<img src="${media ? media.url : '/img/placeholder-product.svg'}" alt="${escapeHtml(product.title)}" loading="lazy" />`;

  return `
    <article class="product-card">
      <div class="product-media">
        ${mediaHtml}
        <span class="stock-badge ${product.stockStatus}">${STOCK_LABELS[product.stockStatus] || product.stockStatus}</span>
      </div>
      <div class="product-body">
        <span class="product-category">${product.category ? escapeHtml(product.category.name) : 'Sin categoría'}</span>
        <h3 class="product-title">${escapeHtml(product.title)}</h3>
        <span class="product-price">${formatPrice(product.price, product.currency)}</span>
      </div>
    </article>
  `;
}

async function loadProducts() {
  const params = {
    category: activeCategory,
    q: els.searchInput.value.trim(),
    minPrice: els.minPrice.value,
    maxPrice: els.maxPrice.value
  };
  try {
    const { products } = await Api.getProducts(params);
    els.productGrid.innerHTML = products.map(productCardHtml).join('');
    els.emptyState.hidden = products.length > 0;
  } catch (err) {
    els.productGrid.innerHTML = '';
    els.emptyState.hidden = false;
    els.emptyState.textContent = `No se pudo cargar el catálogo: ${err.message}`;
  }
}

async function init() {
  const [{ user }, { categories }, { settings }] = await Promise.all([
    Api.me().catch(() => ({ user: null })),
    Api.getCategories(),
    Api.getSettings().catch(() => ({ settings: null }))
  ]);

  renderHeader(user);
  renderCategoryChips(categories);
  renderDynamicBackground(els.dynamicBackground, settings && settings.background);
  await loadProducts();

  els.categorySelect.addEventListener('change', () => {
    activeCategory = els.categorySelect.value;
    loadProducts();
  });
  els.applyFiltersBtn.addEventListener('click', loadProducts);
  els.clearFiltersBtn.addEventListener('click', () => {
    activeCategory = '';
    els.categorySelect.value = '';
    els.searchInput.value = '';
    els.minPrice.value = '';
    els.maxPrice.value = '';
    loadProducts();
  });
  els.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadProducts();
  });
}

init();
