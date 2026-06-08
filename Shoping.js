 const products = [
    { id:1, name:'Premium Smart Watch',    emoji:'⌚', cat:'Watches',      price:499,  orig:899,  rating:4.9, reviews:2841, discount:'44% OFF' },
    { id:2, name:'Wireless Earbuds Pro',   emoji:'🎧', cat:'Electronics',  price:179,  orig:299,  rating:4.8, reviews:5124, discount:'40% OFF' },
    { id:3, name:'Gaming Headset X7',      emoji:'🎮', cat:'Electronics',  price:249,  orig:399,  rating:4.7, reviews:1987, discount:'38% OFF' },
    { id:4, name:'Luxury Sneakers',        emoji:'👟', cat:'Shoes',        price:389,  orig:699,  rating:4.9, reviews:3212, discount:'44% OFF' },
    { id:5, name:'Premium Leather Jacket', emoji:'🧥', cat:'Fashion',      price:549,  orig:999,  rating:4.8, reviews:1456, discount:'45% OFF' },
    { id:6, name:'Fashion Sunglasses',     emoji:'🕶️', cat:'Accessories',  price:199,  orig:350,  rating:4.6, reviews:2103, discount:'43% OFF' },
    { id:7, name:'Premium Backpack',       emoji:'🎒', cat:'Accessories',  price:289,  orig:499,  rating:4.7, reviews:3780, discount:'42% OFF' },
    { id:8, name:'Flagship Smart Phone',   emoji:'📱', cat:'Electronics',  price:1199, orig:1599, rating:4.9, reviews:8924, discount:'25% OFF' },
  ];

  let cartCount = 0;
  const allProducts = [...products];

  // ── LOADER ────────────────────────────────────────────────────
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('hidden');
    }, 2000);
  });

  // ── RENDER PRODUCTS ───────────────────────────────────────────
  function renderProducts(list) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = list.map(p => `
      <div class="prod-card fade-in">
        <div class="prod-img-wrap">
          <span class="prod-badge">${p.discount}</span>
          <div class="prod-emoji">${p.emoji}</div>
          <button class="prod-wish" onclick="toggleWish(this)">
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>
        <div class="prod-body">
          <div class="prod-name">${p.name}</div>
          <div class="prod-rating-row">
            <span class="prod-stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
            <span class="prod-reviews">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="prod-price-row">
            <span class="prod-price">$${p.price}</span>
            <span class="prod-orig">$${p.orig}</span>
          </div>
          <button class="btn-cart" onclick="addToCart('${p.name}')">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    `).join('');
    observeFadeIns();
  }

  renderProducts(products);

  // ── CART ──────────────────────────────────────────────────────
  function addToCart(name) {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
    document.getElementById('popup-name').textContent = name;
    const pop = document.getElementById('popup');
    pop.classList.add('show');
    clearTimeout(pop._t);
    pop._t = setTimeout(() => pop.classList.remove('show'), 3200);
  }

  function scrollToCart() {
    document.getElementById('products').scrollIntoView({behavior:'smooth'});
  }

  // ── WISHLIST ──────────────────────────────────────────────────
  function toggleWish(btn) {
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    icon.classList.toggle('fa-regular');
    icon.classList.toggle('fa-solid');
  }

  // ── CATEGORY FILTER ───────────────────────────────────────────
  function filterCategory(cat) {
    const filtered = products.filter(p => p.cat === cat);
    renderProducts(filtered.length ? filtered : products);
    document.getElementById('products').scrollIntoView({behavior:'smooth'});
  }

  // ── COUNTDOWN ─────────────────────────────────────────────────
  (function startCountdown() {
    const end = new Date();
    end.setHours(end.getHours() + 11, end.getMinutes() + 47, end.getSeconds() + 33);

    function tick() {
      const now = new Date();
      const diff = Math.max(0, end - now);
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
      document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
      document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
    }
    tick();
    setInterval(tick, 1000);
  })();

  // ── NAVBAR SCROLL ─────────────────────────────────────────────
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── HAMBURGER ─────────────────────────────────────────────────
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('open');
  });
  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('mobile-menu').classList.remove('open');
    });
  });

  // ── SEARCH OVERLAY ────────────────────────────────────────────
  const searchTerms = products.map(p => p.name).concat(['Deals','New Arrivals','Electronics','Fashion','Shoes','Watches']);

  function openSearch() {
    document.getElementById('search-overlay').classList.add('open');
    document.getElementById('search-input').focus();
  }
  function closeSearch() {
    document.getElementById('search-overlay').classList.remove('open');
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
  }
  document.getElementById('open-search').addEventListener('click', openSearch);
  document.getElementById('open-search-2').addEventListener('click', openSearch);
  document.getElementById('search-close').addEventListener('click', closeSearch);
  document.getElementById('nav-search-input').addEventListener('click', openSearch);

  document.getElementById('search-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('search-overlay')) closeSearch();
  });

  document.getElementById('search-input').addEventListener('input', function() {
    const q = this.value.toLowerCase();
    const res = document.getElementById('search-results');
    if (!q) { res.innerHTML = ''; return; }
    const matches = searchTerms.filter(t => t.toLowerCase().includes(q)).slice(0,6);
    res.innerHTML = matches.length
      ? matches.map(m => `<div class="search-result-item" onclick="closeSearch()"><i class="fa-solid fa-magnifying-glass"></i><span>${m}</span></div>`).join('')
      : `<div class="search-result-item"><i class="fa-solid fa-circle-xmark"></i><span>No results found</span></div>`;
  });

  // ── CONTACT FORM VALIDATION ───────────────────────────────────
  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    let ok = true;
    const checks = [
      { id:'cf-name',    err:'err-name',    fn: v => v.trim().length >= 2 },
      { id:'cf-email',   err:'err-email',   fn: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id:'cf-subject', err:'err-subject', fn: v => v !== '' },
      { id:'cf-message', err:'err-message', fn: v => v.trim().length >= 10 },
    ];
    checks.forEach(c => {
      const el = document.getElementById(c.id);
      const valid = c.fn(el.value);
      el.classList.toggle('error', !valid);
      document.getElementById(c.err).classList.toggle('show', !valid);
      if (!valid) ok = false;
    });
    if (ok) {
      this.querySelectorAll('input,select,textarea').forEach(el => el.value = '');
      const s = document.getElementById('form-success');
      s.style.display = 'block';
      setTimeout(() => s.style.display = 'none', 4000);
    }
  });

  // Remove error on input
  ['cf-name','cf-email','cf-subject','cf-message'].forEach(id => {
    document.getElementById(id).addEventListener('input', function() {
      this.classList.remove('error');
    });
  });

  // ── FADE-IN OBSERVER ─────────────────────────────────────────
  function observeFadeIns() {
    const els = document.querySelectorAll('.fade-in:not(.visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold:0.12 });
    els.forEach(el => obs.observe(el));
  }
  observeFadeIns();