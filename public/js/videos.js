// Galería de videos por categoría con "Me gusta" y comentarios.
// Reproducción optimizada: cada tarjeta usa preload="none" y solo se
// carga/reproduce cuando entra en pantalla (IntersectionObserver), y se
// pausa al salir — así varios videos en la grilla no compiten por ancho de
// banda ni CPU al mismo tiempo.

let currentUser = null;
let activeCategory = '';
const playObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        if (!video.src && video.dataset.src) video.src = video.dataset.src;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  },
  { threshold: 0.5 }
);

function isEmbeddable(url) {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url || '');
}

function toEmbedUrl(url) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
}

function videoMediaHtml(video) {
  if (!video.url) {
    return `<div class="live-offline">Video pendiente</div>`;
  }
  if (isEmbeddable(video.url)) {
    return `<iframe src="${toEmbedUrl(video.url)}" loading="lazy" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
  return `<video data-src="${video.url}" muted loop playsinline controls preload="none" poster="${video.thumbnailUrl || ''}"></video>`;
}

function videoCardHtml(video) {
  return `
    <article class="video-card" data-video-id="${video.id}">
      <div class="video-media">${videoMediaHtml(video)}</div>
      <div class="video-body">
        <span class="video-category">${video.category ? escapeHtml(video.category.name) : ''}</span>
        <h3 class="video-title">${escapeHtml(video.title)}</h3>
        <p class="hint">${escapeHtml(video.description || '')}</p>
        <div class="video-actions">
          <button class="like-btn ${video.likedByMe ? 'liked' : ''}" data-like="${video.id}">
            ♥ <span class="like-count">${video.likeCount}</span>
          </button>
          <span class="comment-count">${video.commentCount} comentario(s)</span>
        </div>
        <div class="comment-list">
          ${video.comments
            .map(
              (c) =>
                `<div class="comment-item"><span class="comment-author">${escapeHtml(c.userName)}:</span>${escapeHtml(c.text)}</div>`
            )
            .join('') || '<span class="hint">Sé el primero en comentar.</span>'}
        </div>
        ${
          currentUser
            ? `<form class="comment-form" data-comment-form="${video.id}">
                 <input type="text" placeholder="Escribe un comentario..." maxlength="500" required />
                 <button type="submit" class="btn btn-sage btn-sm">Enviar</button>
               </form>`
            : `<p class="hint"><a href="/login.html">Inicia sesión</a> para comentar o dar me gusta.</p>`
        }
      </div>
    </article>
  `;
}

function wireCardEvents(container) {
  container.querySelectorAll('video[data-src]').forEach((v) => playObserver.observe(v));

  container.querySelectorAll('[data-like]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!currentUser) return (window.location.href = '/login.html');
      try {
        const { likeCount, likedByMe } = await Api.likeVideo(Number(btn.dataset.like));
        btn.classList.toggle('liked', likedByMe);
        btn.querySelector('.like-count').textContent = likeCount;
      } catch (err) {
        alert(err.message);
      }
    });
  });

  container.querySelectorAll('[data-comment-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      try {
        await Api.commentVideo(Number(form.dataset.commentForm), input.value.trim());
        await loadVideos();
      } catch (err) {
        alert(err.message);
      }
    });
  });
}

async function loadVideos() {
  const grid = document.getElementById('videoGrid');
  const empty = document.getElementById('emptyState');
  try {
    const { videos } = await Api.getVideos(activeCategory);
    grid.innerHTML = videos.map(videoCardHtml).join('');
    empty.hidden = videos.length > 0;
    wireCardEvents(grid);
  } catch (err) {
    grid.innerHTML = '';
    empty.hidden = false;
    empty.textContent = `No se pudo cargar la galería: ${err.message}`;
  }
}

function renderCategoryChips(categories) {
  const strip = document.getElementById('categoryStrip');
  const chips = [`<button class="category-chip active" data-category="">Todas</button>`].concat(
    categories.map((c) => `<button class="category-chip" data-category="${c.id}">${escapeHtml(c.name)}</button>`)
  );
  strip.innerHTML = chips.join('');
  strip.querySelectorAll('.category-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      strip.querySelectorAll('.category-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      loadVideos();
    });
  });
}

async function init() {
  const { user, settings } = await bootstrapPublicPage('/videos.html');
  currentUser = user;

  if (!settings.features.videos) {
    document.getElementById('moduleOffState').hidden = false;
    document.getElementById('categoryStrip').hidden = true;
    return;
  }

  const { categories } = await Api.getCategories();
  renderCategoryChips(categories);
  await loadVideos();
}

init();
