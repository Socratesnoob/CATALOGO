// Lógica compartida de login.html / register.html.

bootstrapPublicPage(null).catch(() => {});

const messageEl = document.getElementById('formMessage');

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `form-message ${type}`;
}

function redirectByRole(user) {
  window.location.href = user.role === 'admin' ? '/admin.html' : '/';
}

// Enlace "Términos y Condiciones" del formulario de registro: los muestra en
// un modal de solo lectura; aceptar desde ahí también marca el checkbox.
const viewTermsLink = document.getElementById('viewTermsLink');
if (viewTermsLink) {
  viewTermsLink.addEventListener('click', async (e) => {
    e.preventDefault();
    const { settings } = await Api.getSettings();
    buildTermsModal({
      content: settings.termsAndConditions.content,
      allowClose: true,
      onAccept: async () => {
        document.getElementById('acceptTerms').checked = true;
      }
    });
  });
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    try {
      const { user } = await Api.login(email, password);
      if (user.termsAcceptanceRequired) {
        // El login ya quedó activo; se bloquea la navegación con el modal
        // hasta que acepte la versión vigente de los Términos y Condiciones.
        const { settings } = await Api.getSettings();
        buildTermsModal({
          content: settings.termsAndConditions.content,
          allowClose: false,
          onAccept: async () => {
            await Api.acceptTerms();
            redirectByRole(user);
          }
        });
        return;
      }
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
    const acceptTerms = document.getElementById('acceptTerms').checked;
    if (!acceptTerms) {
      showMessage('Debes aceptar los Términos y Condiciones para continuar.', 'error');
      return;
    }
    try {
      const { user } = await Api.register(name, email, password, acceptTerms);
      showMessage('Cuenta creada. Redirigiendo…', 'success');
      setTimeout(() => redirectByRole(user), 400);
    } catch (err) {
      showMessage(err.message, 'error');
    }
  });
}
