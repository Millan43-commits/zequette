/* ── Loader ── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hide'), 2400);
});

/* ── Mobile menu ── */
const menuBtn     = document.getElementById('menu-btn');
const drawer      = document.getElementById('drawer');
const overlay     = document.getElementById('overlay');
const drawerClose = document.getElementById('drawer-close');

function openDrawer()  {
  drawer.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', openDrawer);
overlay.addEventListener('click', closeDrawer);
drawerClose.addEventListener('click', closeDrawer);
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

/* ── Cart counter ── */
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');

function addToCart() {
  cartCount++;
  cartDisplay.textContent = cartCount;
  cartDisplay.style.transform = 'scale(1.4)';
  setTimeout(() => cartDisplay.style.transform = 'scale(1)', 200);
}

/* ── Product data ── */
const products = {
  all: [
    { name: 'Black Swag Is Life Tee',      tag: 'All', img: 'images/black swag i life tee.jpg' },
    { name: 'Blue Swag Is Life Tee',       tag: 'All', img: 'images/blue swag is life tee.jpg' },
    { name: 'Dark Green Swag Is Life Tee', tag: 'All', img: 'images/dark green swag is life tee.jpg' },
    { name: 'Pink Swag Is Life Tee',       tag: 'All', img: 'images/pink swag is life Tee.jpg' },
    { name: 'Red Swag Is Life Tee',        tag: 'All', img: 'images/red swag is life tee.jpg' },
    { name: 'White Swag Is Life Tee',      tag: 'All', img: 'images/White swag is life tee.jpg' },
    { name: 'Black Psychotics T-Shirt', tag: 'All', img: 'images/black phsycotics t-shirt.jpg' },
    { name: 'White Psychotics T-Shirt', tag: 'All', img: 'images/white phsycotics t-shirt.jpg' },
  ],
  swag: [
    { name: 'Black Swag Is Life Tee',      tag: 'Swag Is Life', img: 'images/black swag i life tee.jpg' },
    { name: 'Blue Swag Is Life Tee',       tag: 'Swag Is Life', img: 'images/blue swag is life tee.jpg' },
    { name: 'Dark Green Swag Is Life Tee', tag: 'Swag Is Life', img: 'images/dark green swag is life tee.jpg' },
    { name: 'Pink Swag Is Life Tee',       tag: 'Swag Is Life', img: 'images/pink swag is life Tee.jpg' },
    { name: 'Red Swag Is Life Tee',        tag: 'Swag Is Life', img: 'images/red swag is life tee.jpg' },
    { name: 'White Swag Is Life Tee',      tag: 'Swag Is Life', img: 'images/White swag is life tee.jpg' },
  ],
  psychotics: [
    { name: 'Black Psychotics T-Shirt', tag: 'Psychotics', img: 'images/black phsycotics t-shirt.jpg' },
    { name: 'White Psychotics T-Shirt', tag: 'Psychotics', img: 'images/white phsycotics t-shirt.jpg' },
  ],
};

/* SVG shirt placeholder */
function placeholderSVG(label, img) {
  if (img) {
    return `<img src="${img}" alt="${label}" style="width:100%;height:100%;object-fit:cover;">`;
  }
  return `<div class="product-img-placeholder">
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M4 12l8-8h4c0 4.4 3.6 8 8 8s8-3.6 8-8h4l8 8-6 6-2-2v22H14V16l-2 2-8-6z"/>
    </svg>
    <span>${label}</span>
  </div>`;
}

function waLink(productName) {
  const msg = encodeURIComponent(`Hey zequette, I want to buy ${productName}. Is it still available?`);
  return `https://wa.me/2349011730019?text=${msg}`;
}

function buildGrid(gridId, items) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = items.map((p, i) => `
    <div class="product-card">
      ${i === 0 ? '<div class="badge-new">New</div>' : ''}
      <div class="product-img-wrap">
        ${placeholderSVG(p.name, p.img)}
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="card-actions">
        <button class="card-cart" onclick="addToCart()" aria-label="Add to cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
          </svg>
        </button>
        <a class="btn-whatsapp" href="${waLink(p.name)}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.546 5.877L0 24l6.303-1.524A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.37l-.36-.214-3.733.902.937-3.629-.235-.373A9.818 9.818 0 1112 21.818z"/>
          </svg>
          Order on WhatsApp
        </a>
      </div>
    </div>
  `).join('');
}

buildGrid('grid-all',       products.all);
buildGrid('grid-swag',      products.swag);
buildGrid('grid-psychotics',products.psychotics);

/* ── Active nav on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: .35 });

sections.forEach(s => io.observe(s));

/* ── Back to top ── */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Smooth scroll for all hash links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
