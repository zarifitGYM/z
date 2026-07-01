/* ============================================================
   Renderizado del sitio a partir de PRODUCTS (definido en products.js)
   No hace falta tocar este archivo para agregar productos.
   ============================================================ */

const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const searchInput = document.getElementById('search');

let activeCategory = 'Todos';
let searchTerm = '';

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function buildFilters() {
  const categories = ['Todos', ...new Set(PRODUCTS.map(p => p.category))];
  filtersEl.innerHTML = categories.map(cat => `
    <button class="chip${cat === activeCategory ? ' active' : ''}" data-cat="${escapeHTML(cat)}">
      ${escapeHTML(cat)}
    </button>
  `).join('');

  filtersEl.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      buildFilters();
      renderGrid();
    });
  });
}

function cardImageHTML(product) {
  if (product.image) {
    return `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">`;
  }
  const initial = product.name.trim().charAt(0).toUpperCase() || '?';
  return `<span class="placeholder">${initial}</span>`;
}

function renderGrid() {
  const term = searchTerm.trim().toLowerCase();

  const filtered = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
    const matchesSearch = !term || p.name.toLowerCase().includes(term) || p.blurb.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>No encontramos nada por acá</strong>
        Probá con otra categoría o borrá la búsqueda.
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="card">
      ${p.badge ? `<span class="card-badge">${escapeHTML(p.badge)}</span>` : ''}
      <div class="card-image">${cardImageHTML(p)}</div>
      <div class="card-body">
        <span class="card-category">${escapeHTML(p.category)}</span>
        <h3 class="card-title">${escapeHTML(p.name)}</h3>
        <p class="card-blurb">${escapeHTML(p.blurb)}</p>
        <a class="card-cta" href="${escapeHTML(p.link)}" target="_blank" rel="nofollow sponsored noopener">
          Ver en Amazon
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>
    </div>
  `).join('');
}

searchInput.addEventListener('input', (e) => {
  searchTerm = e.target.value;
  renderGrid();
});

buildFilters();
renderGrid();
