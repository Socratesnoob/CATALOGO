// Calificación general de la experiencia de compra y del sitio.

let selectedRating = 0;

function reviewItemHtml(review) {
  const date = new Date(review.createdAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' });
  return `
    <div class="review-item">
      <div>
        <span class="review-author">${escapeHtml(review.userName)}</span>
        <span class="review-date"> · ${date}</span>
      </div>
      ${starRowHtml(review.rating, false)}
      ${review.comment ? `<p style="margin:0.4rem 0 0;">${escapeHtml(review.comment)}</p>` : ''}
    </div>
  `;
}

async function loadReviews() {
  const { reviews, average, count } = await Api.getReviews();
  document.getElementById('ratingAverage').textContent = count ? average.toFixed(1) : '—';
  document.getElementById('ratingStars').innerHTML = starRowHtml(average, false);
  document.getElementById('ratingCount').textContent = count ? `${count} reseña(s)` : 'Todavía no hay reseñas';
  document.getElementById('reviewList').innerHTML = reviews.map(reviewItemHtml).join('');
}

async function init() {
  const { user } = await bootstrapPublicPage('/reviews.html');

  if (user) {
    document.getElementById('reviewFormPanel').hidden = false;
    const starWrap = document.getElementById('starInputWrap');
    starWrap.innerHTML = starRowHtml(0, true);
    wireStarInput(starWrap, (value) => {
      selectedRating = value;
    });

    document.getElementById('reviewForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!selectedRating) return alert('Selecciona una calificación de 1 a 5 estrellas.');
      try {
        await Api.createReview(selectedRating, document.getElementById('reviewComment').value.trim());
        document.getElementById('reviewComment').value = '';
        await loadReviews();
      } catch (err) {
        alert(err.message);
      }
    });
  } else {
    document.getElementById('loginPrompt').hidden = false;
  }

  await loadReviews();
}

init();
