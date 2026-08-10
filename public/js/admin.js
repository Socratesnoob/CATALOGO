// Lógica del panel de administración: guarda de acceso + CRUD de categorías/productos + fondo.

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str ?? '';
  return div.innerHTML;
}

let categoriesCache = [];
let editingProductId = null;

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

  const select = document.getElementById('categoryId');
  select.innerHTML = categories.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');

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
// Apariencia / Fondo dinámico
// ---------------------------------------------------------------------
async function loadAppearance() {
  const { settings } = await Api.getSettings();
  document.getElementById('siteName').value = settings.siteName || '';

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

  document.getElementById('siteNameForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await Api.updateSettings({ siteName: document.getElementById('siteName').value.trim() });
      alert('Nombre del sitio actualizado.');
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
  setupAppearanceForms();

  await loadCategories();
  await loadProducts();
  await loadAppearance();
})();
