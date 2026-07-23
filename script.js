const pageName = window.location.pathname.split('/').pop() || 'index.html';
const productPages = new Set(['products.html', 'product.html', 'product-csp.html', 'product-cob.html', 'product-neon.html', 'product-rgb.html', 'videos.html']);

const navGroups = [
  {
    label: 'Products',
    href: 'products.html',
    active: productPages.has(pageName),
    className: 'nav-dropdown-products',
    links: [
      ['Product Overview', 'products.html'],
      ['CSP LED Strip', 'product-csp.html'],
      ['COB LED Strip', 'product-cob.html'],
      ['RGB & Digital', 'product-rgb.html'],
      ['Neon Flex', 'product-neon.html'],
      ['Waterproof Series', 'products.html#waterproof'],
      ['Product Videos', 'videos.html', 'nav-video-link']
    ]
  },
  {
    label: 'Applications',
    href: 'applications.html',
    active: pageName === 'applications.html',
    links: [
      ['Architecture', 'applications.html#architecture'],
      ['Retail & Furniture', 'applications.html#retail'],
      ['Hospitality', 'applications.html#hospitality'],
      ['Outdoor & Facade', 'applications.html#outdoor']
    ]
  },
  {
    label: 'Quality',
    href: 'quality.html',
    active: pageName === 'quality.html',
    links: [
      ['Quality System', 'quality.html'],
      ['Certifications', 'quality.html#certification'],
      ['Testing Workflow', 'quality.html#workflow']
    ]
  },
  {
    label: 'Why COOLIGHT',
    href: 'why-coolight.html',
    active: pageName === 'why-coolight.html',
    links: [
      ['Company Profile', 'why-coolight.html'],
      ['Manufacturing', 'why-coolight.html#manufacturing'],
      ['Global Service', 'why-coolight.html#global-service']
    ]
  }
];

const chevron = '<svg class="nav-chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" /></svg>';
const nav = document.querySelector('.main-nav');

if (nav) {
  nav.setAttribute('aria-label', 'Main navigation');
  nav.innerHTML = `${navGroups.map((group) => `
    <div class="nav-item has-menu">
      <a class="nav-link${group.active ? ' active' : ''}" href="${group.href}">${group.label}${chevron}</a>
      <div class="nav-dropdown ${group.className || ''}">
        <p>${group.label}</p>
        <div>${group.links.map(([label, href, className = '']) => `<a class="${className}" href="${href}">${label}<span>&rarr;</span></a>`).join('')}</div>
      </div>
    </div>`).join('')}
    <a class="nav-link${pageName === 'contact.html' ? ' active' : ''}" href="contact.html">Contact</a>`;
}

const footer = document.querySelector('.site-footer');

if (footer) {
  footer.innerHTML = `
    <div class="footer-brand"><img src="assets/coolight-logo-white.png" alt="COOLIGHT" /><p>Professional flexible LED strip manufacturer since 2006.</p><a class="footer-email" href="mailto:sales@coolightled.com">sales@coolightled.com</a></div>
    <div><strong>Products</strong><a href="product-csp.html">CSP LED Strip</a><a href="product-cob.html">COB LED Strip</a><a href="products.html#bloom">SMD LED Strip</a><a href="product-rgb.html">RGB & Digital</a><a href="product-neon.html">Neon Flex</a><a href="products.html#waterproof">Waterproof</a><a href="videos.html">Product Videos</a></div>
    <div><strong>Applications</strong><a href="applications.html#architecture">Architecture</a><a href="applications.html#retail">Retail & Furniture</a><a href="applications.html#hospitality">Hospitality</a><a href="applications.html#outdoor">Outdoor & Facade</a></div>
    <div><strong>Company</strong><a href="why-coolight.html">About COOLIGHT</a><a href="why-coolight.html#manufacturing">Manufacturing</a><a href="quality.html">Quality & Certificates</a><a href="why-coolight.html#global-service">Global Service</a><a href="contact.html">Contact</a></div>
    <p class="footer-meta">&copy; 2026 Shenzhen Coolight Opt-Ele Co., Ltd.</p>`;
}

[
  ['.certification-layout', 'certification'],
  ['.dark-feature', 'workflow'],
  ['.story-section', 'manufacturing'],
  ['.global-section', 'global-service']
].forEach(([selector, id]) => {
  const section = document.querySelector(selector);
  if (section && !section.id) section.id = id;
});

const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    mainNav.classList.toggle('open', !isOpen);
  });
}

const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    document.querySelectorAll('[data-category]').forEach((card) => {
      const categories = card.dataset.category.split(' ');
      card.hidden = filter !== 'all' && !categories.includes(filter);
    });
  });
});

const demoForm = document.querySelector('[data-demo-form]');

if (demoForm) {
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = demoForm.querySelector('.form-status');
    status.textContent = 'Thank you. A sales specialist will follow up on your project.';
  });
}
