const contentEscape = (value = '') => String(value).replace(/[&<>"]/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[char]));
const safeExternalUrl = (value = '') => /^https?:\/\//i.test(value) ? value : '#';

async function getContent() {
  if (window.location.hostname.endsWith('github.io')) {
    return { products: [], videos: [] };
  }
  const response = await fetch('/api/content', { cache:'no-store' });
  if (!response.ok) throw new Error('Content service unavailable.');
  return response.json();
}

function specItems(specs = {}) {
  const labels = { voltage:'Voltage', power:'Power', cct:'CCT', cri:'CRI', ipRating:'IP rating', ledDensity:'LED density', pcbWidth:'PCB width' };
  return Object.entries(specs).filter(([, value]) => value).map(([key, value]) => `<li><span>${contentEscape(labels[key] || key)}</span><strong>${contentEscape(value)}</strong></li>`).join('');
}

function renderUploadedProducts(products) {
  if (!products.length || !document.querySelector('.selector-band')) return;
  let section = document.getElementById('uploaded-products');
  if (!section) {
    section = document.createElement('section');
    section.className = 'section uploaded-products';
    section.id = 'uploaded-products';
    section.innerHTML = '<div class="section-heading split-heading"><div><p class="section-label">Latest products</p><h2>New products from our content team.</h2></div><p>Uploaded product images, descriptions and specifications are published here automatically.</p></div><div class="series-grid dynamic-product-grid" id="uploaded-product-grid"></div>';
    document.querySelector('.selector-band').before(section);
  }
  const grid = document.getElementById('uploaded-product-grid');
  grid.innerHTML = products.map((item, index) => `
    <article class="series-card uploaded-product-card${item.featured ? ' series-wide' : ''}" data-category="${contentEscape(item.category)}">
      <a href="product.html?id=${encodeURIComponent(item.id)}"><img src="${contentEscape(item.image)}" alt="${contentEscape(item.name)}" /><div><span>${String(index + 10).padStart(2,'0')} / ${contentEscape(item.series || 'COOLIGHT')}</span><h2>${contentEscape(item.name)}</h2><p>${contentEscape(item.description)}</p>${item.tags?.length ? `<ul>${item.tags.slice(0,4).map((tag) => `<li>${contentEscape(tag)}</li>`).join('')}</ul>` : ''}<b>View product details</b></div></a>
    </article>`).join('');
}

function renderPublishedVideos(videos) {
  if (!videos.length || !document.querySelector('.video-hero')) return;
  const requestLibrary = document.querySelector('.video-library');
  const requestCta = document.querySelector('main > .cta-band');
  const heroButton = document.querySelector('.video-hero .button');
  if (requestLibrary) requestLibrary.hidden = true;
  if (requestCta) requestCta.hidden = true;
  if (heroButton) {
    heroButton.href = '#published-videos';
    heroButton.textContent = 'Watch Latest Videos';
  }
  let section = document.getElementById('published-videos');
  if (!section) {
    section = document.createElement('section');
    section.className = 'section published-videos';
    section.id = 'published-videos';
    section.innerHTML = '<div class="section-heading split-heading"><div><p class="section-label">Published videos</p><h2>Latest footage from COOLIGHT.</h2></div><p>Product, production, testing and installation videos published by our content team.</p></div><div class="published-video-grid" id="published-video-grid"></div>';
    document.querySelector('.video-hero').after(section);
  }
  const grid = document.getElementById('published-video-grid');
  grid.innerHTML = videos.map((item) => {
    const media = item.video
      ? `<video controls preload="metadata"${item.thumbnail ? ` poster="${contentEscape(item.thumbnail)}"` : ''}><source src="${contentEscape(item.video)}" /></video>`
      : `<a class="external-video-cover" href="${contentEscape(safeExternalUrl(item.externalUrl))}" target="_blank" rel="noopener"><img src="${contentEscape(item.thumbnail || 'assets/catalog/passion.jpg')}" alt="${contentEscape(item.title)}" /><span>Open video</span></a>`;
    return `<article class="published-video-card">${media}<div><span>${contentEscape(item.category)}</span><h3>${contentEscape(item.title)}</h3><p>${contentEscape(item.description)}</p>${item.externalUrl && item.video ? `<a class="text-link" href="${contentEscape(safeExternalUrl(item.externalUrl))}" target="_blank" rel="noopener">External video link</a>` : ''}</div></article>`;
  }).join('');
}

function renderProductDetail(products) {
  const root = document.getElementById('managed-product-detail');
  if (!root) return;
  const id = new URLSearchParams(window.location.search).get('id');
  const item = products.find((product) => product.id === id);
  if (!item) {
    root.innerHTML = '<section class="missing-product"><p class="section-label">Product catalogue</p><h1>Product not found.</h1><a class="button dark" href="products.html">Back to Products</a></section>';
    return;
  }
  document.title = `${item.name} | COOLIGHT`;
  root.innerHTML = `
    <section class="managed-detail-hero"><div class="managed-detail-image"><img src="${contentEscape(item.image)}" alt="${contentEscape(item.name)}" /></div><div><a class="back-link dark-back-link" href="products.html">Back to Products</a><p class="section-label">${contentEscape(item.series || 'COOLIGHT product')}</p><h1>${contentEscape(item.name)}</h1><p>${contentEscape(item.description)}</p><div class="detail-actions"><a class="button primary" href="contact.html?product=${encodeURIComponent(item.name)}">Request Quote</a></div></div></section>
    <section class="managed-spec-section"><div><p class="section-label">Product specifications</p><h2>Key configuration</h2></div><ul>${specItems(item.specs) || '<li><span>Configuration</span><strong>Contact sales for details</strong></li>'}</ul></section>
    ${item.tags?.length ? `<section class="managed-tag-band">${item.tags.map((tag) => `<span>${contentEscape(tag)}</span>`).join('')}</section>` : ''}
    <section class="cta-band"><div><p class="section-label">Need a sample or complete datasheet?</p><h2>Send your application and target specification.</h2></div><a class="button primary" href="contact.html?product=${encodeURIComponent(item.name)}">Discuss This Product</a></section>`;
}

getContent().then(({ products, videos }) => {
  renderUploadedProducts(products);
  renderPublishedVideos(videos);
  renderProductDetail(products);
}).catch((error) => {
  const status = document.querySelector('[data-content-status]');
  if (status) status.textContent = error.message;
});
