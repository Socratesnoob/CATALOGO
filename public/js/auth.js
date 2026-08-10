// Lógica compartida de login.html / register.html.

const bgEl = document.getElementById('dynamicBackground');
Api.getSettings()
  .then(({ settings }) => renderDynamicBackground(bgEl, settings && settings.background))
  .catch(() => {});

const messageEl = document.getElementById('formMessage');

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `form-message ${type}`;
}

function redirectByRole(user) {
  window.location.href = user.role === 'admin' ? '/admin.html' : '/';
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    try {
      const { user } = await Api.login(email, password);
      showMessage('¡Bienvenido/a! Redirigiendo…', 'success');
      setTimeout(() => redirectByRole(user), 400);
    } catch (err) {
      showMessage(err.message, 'error');
    }
  });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    try {
      const { user } = await Api.register(name, email, password);
      showMessage('Cuenta creada. Redirigiendo…', 'success');
      setTimeout(() => redirectByRole(user), 400);
    } catch (err) {
      showMessage(err.message, 'error');
    }
  });
}
