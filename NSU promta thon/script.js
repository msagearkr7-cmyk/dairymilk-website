/**
 * CADBURY DAIRY MILK — 2D EDITORIAL SHOWCASE & BOUTIQUE
 * Zero 3D WebGL: Pure high-res PNGs, 2D layered parallax, GSAP + ScrollTrigger, Lenis
 */

(function () {
  'use strict';

  // --- HERO FEATURED EDITIONS (REAL PNG / WEBP ASSETS) ---
  const HERO_EDITIONS = {
    caramel: {
      id: 'caramel',
      name: 'Caramel 180g',
      price: 3.90,
      img: 'assets/images/caramel-bar.png',
      noteTag: 'Tasting Note',
      noteTitle: 'Golden Caramel Core · 180g',
      copy: 'Silky smooth Dairy Milk chocolate with a rich, golden flowing caramel centre. Crafted with a glass and a half of fresh British dairy milk.',
      bg: 'radial-gradient(circle at 72% 40%, #4A240C 0%, #260A42 50%, #110221 100%)',
      glow: 'radial-gradient(circle, rgba(228, 164, 41, 0.34) 0%, rgba(91, 42, 145, 0.22) 48%, transparent 72%)'
    },
    fruitnut: {
      id: 'fruitnut',
      name: 'Fruit & Nut 180g',
      price: 4.20,
      img: 'assets/images/fruit-nut-bar.png',
      noteTag: '1926 Classic',
      noteTitle: 'California Almonds & Raisins · 180g',
      copy: 'Whole roasted almonds and plump sun-dried sultanas enveloped in generous ribbons of classic velvety Cadbury milk chocolate.',
      bg: 'radial-gradient(circle at 72% 40%, #3E126E 0%, #220740 50%, #110221 100%)',
      glow: 'radial-gradient(circle, rgba(201, 162, 75, 0.26) 0%, rgba(110, 48, 175, 0.32) 48%, transparent 72%)'
    },
    strawberry: {
      id: 'strawberry',
      name: 'Strawberry Frappe',
      price: 4.10,
      img: 'assets/images/strawberry-frappe.webp',
      noteTag: 'Limited Edition',
      noteTitle: 'Crispy Strawberry & Smooth Creme',
      copy: 'Crispy strawberry flavour rice pieces folded into a smooth whipped creme layer, wrapped in classic Cadbury Dairy Milk.',
      bg: 'radial-gradient(circle at 72% 40%, #54124A 0%, #260738 50%, #110221 100%)',
      glow: 'radial-gradient(circle, rgba(232, 135, 166, 0.34) 0%, rgba(91, 42, 145, 0.22) 48%, transparent 72%)'
    },
    biscoff: {
      id: 'biscoff',
      name: 'Biscoff Pouch 230g',
      price: 4.80,
      img: 'assets/images/biscoff-pouch.webp',
      noteTag: 'Sharing Pouch',
      noteTitle: 'Lotus Biscoff Caramelised Crunch · 230g',
      copy: 'Individually wrapped Dairy Milk bites filled with spiced caramelised Biscoff spread and crisp biscuit crunch.',
      bg: 'radial-gradient(circle at 72% 40%, #571822 0%, #260A3C 50%, #110221 100%)',
      glow: 'radial-gradient(circle, rgba(201, 110, 75, 0.34) 0%, rgba(91, 42, 145, 0.22) 48%, transparent 72%)'
    }
  };

  // --- FULL BOUTIQUE STORE CATALOGUE (ALL 7 REAL ASSETS) ---
  const STORE_PRODUCTS = [
    {
      id: 'caramel',
      name: 'Dairy Milk Caramel',
      sub: '180g · Flowing Golden Core',
      cat: 'bars',
      price: 3.90,
      img: 'assets/images/caramel-bar.png',
      heroKey: 'caramel',
      desc: 'Creamy Cadbury milk chocolate generously filled with golden caramel.'
    },
    {
      id: 'fruitnut',
      name: 'Fruit & Nut',
      sub: '180g · Roasted Almond & Raisin',
      cat: 'bars',
      price: 4.20,
      img: 'assets/images/fruit-nut-bar.png',
      heroKey: 'fruitnut',
      desc: 'Crunchy whole almonds and sun-dried raisins in velvety Dairy Milk.'
    },
    {
      id: 'strawberry',
      name: 'Strawberries & Creme Frappe',
      sub: '100g · Limited Edition Bar',
      cat: 'bars',
      price: 4.10,
      img: 'assets/images/strawberry-frappe.webp',
      heroKey: 'strawberry',
      desc: 'Crispy strawberry pieces suspended in a smooth whipped creme layer.'
    },
    {
      id: 'biscoff',
      name: 'Dairy Milk & Biscoff',
      sub: '230g · Sharing Pouch',
      cat: 'sharing',
      price: 4.80,
      img: 'assets/images/biscoff-pouch.webp',
      heroKey: 'biscoff',
      desc: 'Bite-sized Dairy Milk chocolates with spiced Lotus Biscoff crunch.'
    },
    {
      id: 'tin600',
      name: 'Cadbury Keepsake Tin',
      sub: '600g · Collector Gift Tin',
      cat: 'sharing',
      price: 14.50,
      img: 'assets/images/tin-600g.webp',
      heroKey: null,
      desc: 'Embossed royal purple keepsake tin filled with assorted Dairy Milk favourites.'
    },
    {
      id: 'robins',
      name: 'Little Robins Pouch',
      sub: '77g · Chocolate Robins',
      cat: 'sharing',
      price: 2.90,
      img: 'assets/images/little-robins.webp',
      heroKey: null,
      desc: 'Solid creamy Dairy Milk chocolate robins wrapped in festive foil.'
    },
    {
      id: 'puds',
      name: 'Cadbury Puds Minis',
      sub: '33g · Truffle & Hazelnut',
      cat: 'sharing',
      price: 2.20,
      img: 'assets/images/puds-minis.webp',
      heroKey: null,
      desc: 'Velvety truffle centre with crisp rice & roasted hazelnut pieces.'
    }
  ];

  // --- VALID PROMO CODES (SHARED BETWEEN UNWRAP & CART) ---
  const PROMO_CODES = {
    CADBURY15: { rate: 0.15, label: '15% Privilege' },
    GOLDENJOY20: { rate: 0.20, label: '20% Golden Joy' },
    SILKJOY10: { rate: 0.10, label: '10% Silk Welcome' },
    VELVET25: { rate: 0.25, label: '25% Reserve' }
  };

  const UNWRAP_REWARDS = [
    { code: 'CADBURY15', quote: '"Happiness is sweetest when unwrapped slowly."' },
    { code: 'GOLDENJOY20', quote: '"A glass and a half of joy in every shared square."' },
    { code: 'SILKJOY10', quote: '"Quiet velvet indulgence, crafted since 1905."' },
    { code: 'VELVET25', quote: '"Pure chocolate, rich memories, timeless warmth."' }
  ];

  // --- STATE ---
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    currentEdition: 'caramel',
    cart: [],
    promoCode: '',
    discountRate: 0,
    atelierSlots: 4,
    atelierPrice: 16.00,
    atelierItems: [STORE_PRODUCTS[0], STORE_PRODUCTS[1], null, null],
    atelierRibbon: 'gold',
    selectedSwapSlot: null,
    isAutofilling: false,
    qvProduct: null,
    qvQty: 1,
    isTabActive: true,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 }
  };

  try {
    const saved = localStorage.getItem('cdm_2d_cart_v1');
    if (saved) state.cart = JSON.parse(saved);
    const savedPromo = localStorage.getItem('cdm_2d_promo_v1');
    if (savedPromo && PROMO_CODES[savedPromo]) {
      state.promoCode = savedPromo;
      state.discountRate = PROMO_CODES[savedPromo].rate;
    }
  } catch (e) { /* ignore storage restrictions */ }

  function saveCart() {
    try {
      localStorage.setItem('cdm_2d_cart_v1', JSON.stringify(state.cart));
      localStorage.setItem('cdm_2d_promo_v1', state.promoCode || '');
    } catch (e) { /* ignore */ }
  }

  // --- LENIS SMOOTH SCROLL ---
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }
    if (typeof gsap !== 'undefined') {
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  // --- DOM REFERENCES ---
  const preloader = document.getElementById('preloader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderCounter = document.getElementById('loaderCounter');
  const customCursor = document.getElementById('customCursor');
  const heroProductImg = document.getElementById('heroProductImg');
  const heroSpotlight = document.getElementById('heroSpotlight');
  const btnCartToggle = document.getElementById('btnCartToggle');

  // --- MOBILE NAVIGATION DRAWER & ACTIVE SECTION HIGHLIGHT ---
  const btnMobileMenu = document.getElementById('btnMobileMenu');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const btnCloseMobileNav = document.getElementById('btnCloseMobileNav');

  function toggleMobileNav(force) {
    const open = typeof force === 'boolean' ? force : !mobileNavDrawer?.classList.contains('open');
    mobileNavDrawer?.classList.toggle('open', open);
    mobileNavBackdrop?.classList.toggle('open', open);
    btnMobileMenu?.classList.toggle('open', open);
    btnMobileMenu?.setAttribute('aria-expanded', String(open));
  }

  btnMobileMenu?.addEventListener('click', () => toggleMobileNav());
  btnCloseMobileNav?.addEventListener('click', () => toggleMobileNav(false));
  mobileNavBackdrop?.addEventListener('click', () => toggleMobileNav(false));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileNav(false));
  });
  document.getElementById('btnMobileBag')?.addEventListener('click', () => {
    toggleMobileNav(false);
    openCart();
  });

  // Active nav highlight on scroll
  const navLinks = document.querySelectorAll('.nav-link-item a');
  const sections = document.querySelectorAll('#hero-top, #store, #atelier, #unwrap, #craft');
  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 140;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (pos >= top && pos < top + height) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { passive: true });

  // --- CUSTOM CURSOR & LERPED 2D PARALLAX (PROMPT 1) ---
  const parallaxLayers = document.querySelectorAll('[data-depth]');
  window.addEventListener('mousemove', (e) => {
    if (customCursor) {
      customCursor.style.left = `${e.clientX}px`;
      customCursor.style.top = `${e.clientY}px`;
    }
    state.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    state.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function attachCursorHover(root = document) {
    root.querySelectorAll('a, button, .product-card, .craft-pillar').forEach(el => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('mouseenter', () => customCursor?.classList.add('hover'));
      el.addEventListener('mouseleave', () => customCursor?.classList.remove('hover'));
    });
  }
  attachCursorHover();

  function parallaxTick() {
    requestAnimationFrame(parallaxTick);
    if (!state.isTabActive || prefersReducedMotion || window.innerWidth < 768) return;

    state.mouse.x += (state.mouse.targetX - state.mouse.x) * 0.08;
    state.mouse.y += (state.mouse.targetY - state.mouse.y) * 0.08;

    parallaxLayers.forEach(layer => {
      const depth = parseFloat(layer.getAttribute('data-depth')) || 14;
      const tx = -state.mouse.x * depth;
      const ty = -state.mouse.y * depth;
      layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    });
  }
  parallaxTick();

  document.addEventListener('visibilitychange', () => {
    state.isTabActive = !document.hidden;
  });

  // --- HERO EDITION SWITCHER, WIGGLE SPARKLE & FLY-TO-BAG (PROMPT 1) ---
  const editionPills = document.querySelectorAll('#heroEditionPills .flavour-pill');
  const activeFlavourName = document.getElementById('activeFlavourName');
  const btnHeroAdd = document.getElementById('btnHeroAdd');
  const heroCopy = document.getElementById('heroCopy');
  const heroNoteTag = document.getElementById('heroNoteTag');
  const heroNoteTitle = document.getElementById('heroNoteTitle');

  function switchHeroEdition(key) {
    const ed = HERO_EDITIONS[key];
    if (!ed) return;
    state.currentEdition = key;

    editionPills.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-edition') === key);
    });

    if (activeFlavourName) activeFlavourName.innerHTML = `${ed.name} &mdash; &pound;${ed.price.toFixed(2)}`;
    if (btnHeroAdd) btnHeroAdd.innerHTML = `Add to Bag &mdash; &pound;${ed.price.toFixed(2)}`;
    if (heroCopy) heroCopy.textContent = ed.copy;
    if (heroNoteTag) heroNoteTag.textContent = ed.noteTag;
    if (heroNoteTitle) heroNoteTitle.textContent = ed.noteTitle;

    document.body.style.background = ed.bg;
    if (heroSpotlight) heroSpotlight.style.background = ed.glow;

    if (!heroProductImg) return;
    if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
      gsap.killTweensOf(heroProductImg);
      gsap.to(heroProductImg, {
        x: -34,
        rotation: -6,
        opacity: 0,
        duration: 0.24,
        ease: 'power2.in',
        onComplete: () => {
          heroProductImg.src = ed.img;
          heroProductImg.alt = `Cadbury Dairy Milk ${ed.name}`;
          gsap.fromTo(
            heroProductImg,
            { x: 34, rotation: 6, opacity: 0 },
            { x: 0, rotation: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
          );
        }
      });
    } else {
      heroProductImg.src = ed.img;
      heroProductImg.alt = `Cadbury Dairy Milk ${ed.name}`;
    }
  }

  editionPills.forEach(pill => {
    pill.addEventListener('click', () => {
      switchHeroEdition(pill.getAttribute('data-edition'));
    });
  });

  // Hero Product Click -> Wiggle + 2D Gold Sparkles & Cocoa Crumbs
  const heroProductTrigger = document.getElementById('heroProductTrigger');
  const heroSparkleLayer = document.getElementById('heroSparkleLayer');

  function burstSparkles(originX, originY) {
    if (!heroSparkleLayer || prefersReducedMotion) return;
    const rect = heroSparkleLayer.getBoundingClientRect();
    const cx = originX - rect.left;
    const cy = originY - rect.top;
    const colors = ['#E4C16E', '#C9A24B', '#F6EEDC', '#5B2A91', '#4E2512'];

    for (let i = 0; i < 16; i++) {
      const p = document.createElement('span');
      p.className = 'sparkle-particle';
      const size = i % 3 === 0 ? 7 : 4 + Math.random() * 4;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      if (i % 2 === 0) p.style.boxShadow = '0 0 8px #E4C16E';
      heroSparkleLayer.appendChild(p);

      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
      const dist = 48 + Math.random() * 82;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;

      if (typeof gsap !== 'undefined') {
        gsap.to(p, {
          x: tx,
          y: ty,
          scale: 0,
          opacity: 0,
          duration: 0.65 + Math.random() * 0.25,
          ease: 'power3.out',
          onComplete: () => p.remove()
        });
      } else {
        setTimeout(() => p.remove(), 500);
      }
    }
  }

  heroProductTrigger?.addEventListener('click', (e) => {
    const rect = heroProductTrigger.getBoundingClientRect();
    const cx = e.clientX || rect.left + rect.width / 2;
    const cy = e.clientY || rect.top + rect.height / 2;
    burstSparkles(cx, cy);

    if (typeof gsap !== 'undefined' && !prefersReducedMotion && heroProductImg) {
      gsap.fromTo(
        heroProductImg,
        { rotation: -5, scale: 0.96 },
        { rotation: 0, scale: 1, duration: 0.55, ease: 'elastic.out(1.2, 0.4)' }
      );
    }
  });

  // Reusable Fly-to-Bag Animation
  function flyToBag(sourceImgEl) {
    if (!sourceImgEl || !btnCartToggle || prefersReducedMotion || typeof gsap === 'undefined') {
      bumpBagBadge();
      return;
    }
    const srcRect = sourceImgEl.getBoundingClientRect();
    const dstRect = btnCartToggle.getBoundingClientRect();
    if (!srcRect.width || !dstRect.width) {
      bumpBagBadge();
      return;
    }

    const clone = document.createElement('img');
    clone.src = sourceImgEl.src;
    clone.alt = '';
    clone.className = 'fly-to-bag-clone';
    clone.style.left = `${srcRect.left}px`;
    clone.style.top = `${srcRect.top}px`;
    clone.style.width = `${srcRect.width}px`;
    clone.style.height = `${srcRect.height}px`;
    document.body.appendChild(clone);

    const dx = (dstRect.left + dstRect.width / 2) - (srcRect.left + srcRect.width / 2);
    const dy = (dstRect.top + dstRect.height / 2) - (srcRect.top + srcRect.height / 2);

    gsap.to(clone, {
      x: dx,
      y: dy,
      scale: 0.14,
      rotation: 14,
      opacity: 0.2,
      duration: 0.68,
      ease: 'power3.inOut',
      onComplete: () => {
        clone.remove();
        bumpBagBadge();
      }
    });
  }

  function bumpBagBadge() {
    const badge = document.getElementById('navCartCount');
    if (!badge) return;
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 320);
  }

  btnHeroAdd?.addEventListener('click', () => {
    const ed = HERO_EDITIONS[state.currentEdition];
    addToCart({ id: ed.id, name: ed.name, price: ed.price });
    flyToBag(heroProductImg);
    showToast(`Added ${ed.name} to your bag`);
  });

  // --- TOAST HELPER ---
  function showToast(msg) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast-pill';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.35s ease';
      setTimeout(() => el.remove(), 350);
    }, 2600);
  }

  // --- STORE GRID, ANIMATED FILTERS, 2D TILT & QUICK VIEW (PROMPT 2) ---
  const quickViewModal = document.getElementById('quickViewModal');
  const quickViewBackdrop = document.getElementById('quickViewBackdrop');
  const btnCloseQuickView = document.getElementById('btnCloseQuickView');
  const qvImg = document.getElementById('qvImg');
  const qvSub = document.getElementById('qvSub');
  const qvTitle = document.getElementById('qvTitle');
  const qvPrice = document.getElementById('qvPrice');
  const qvDesc = document.getElementById('qvDesc');
  const qvQtyVal = document.getElementById('qvQtyVal');
  const btnQvAdd = document.getElementById('btnQvAdd');

  function openQuickView(prod) {
    state.qvProduct = prod;
    state.qvQty = 1;
    if (qvImg) { qvImg.src = prod.img; qvImg.alt = prod.name; }
    if (qvSub) qvSub.textContent = prod.sub;
    if (qvTitle) qvTitle.textContent = prod.name;
    if (qvPrice) qvPrice.innerHTML = `&pound;${prod.price.toFixed(2)}`;
    if (qvDesc) qvDesc.textContent = prod.desc;
    updateQvTotal();
    quickViewModal?.classList.add('open');
    quickViewBackdrop?.classList.add('open');
  }

  function closeQuickView() {
    quickViewModal?.classList.remove('open');
    quickViewBackdrop?.classList.remove('open');
  }

  function updateQvTotal() {
    if (!state.qvProduct) return;
    if (qvQtyVal) qvQtyVal.textContent = state.qvQty;
    if (btnQvAdd) {
      btnQvAdd.innerHTML = `Add to Bag &mdash; &pound;${(state.qvProduct.price * state.qvQty).toFixed(2)}`;
    }
  }

  document.getElementById('qvMinus')?.addEventListener('click', () => {
    if (state.qvQty > 1) { state.qvQty -= 1; updateQvTotal(); }
  });
  document.getElementById('qvPlus')?.addEventListener('click', () => {
    state.qvQty += 1; updateQvTotal();
  });
  btnQvAdd?.addEventListener('click', () => {
    if (!state.qvProduct) return;
    for (let i = 0; i < state.qvQty; i++) {
      addToCart({ id: state.qvProduct.id, name: state.qvProduct.name, price: state.qvProduct.price });
    }
    flyToBag(qvImg);
    showToast(`Added ${state.qvQty} × ${state.qvProduct.name}`);
    closeQuickView();
  });

  btnCloseQuickView?.addEventListener('click', closeQuickView);
  quickViewBackdrop?.addEventListener('click', closeQuickView);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeCart();
      toggleMobileNav(false);
    }
  });

  function renderStore(filter = 'all', animateTransition = false) {
    const grid = document.getElementById('storeGrid');
    if (!grid) return;

    const buildCards = () => {
      grid.innerHTML = '';
      const items = filter === 'all'
        ? STORE_PRODUCTS
        : STORE_PRODUCTS.filter(p => p.cat === filter);

      items.forEach(prod => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `${prod.name} — Quick View`);
        card.innerHTML = `
          <div>
            <div class="product-visual">
              <img src="${prod.img}" alt="${prod.name}" class="product-card-img" loading="lazy">
            </div>
            <div class="product-meta-row">
              <h3 class="product-name">${prod.name}</h3>
              <span class="product-price">&pound;${prod.price.toFixed(2)}</span>
            </div>
            <div class="product-weight">${prod.sub}</div>
            <p class="product-desc">${prod.desc}</p>
          </div>
          <div class="product-actions">
            <button class="btn-card-add">Add to Bag</button>
            ${prod.heroKey ? '<button class="btn-card-inspect">Feature</button>' : ''}
          </div>
        `;

        // 2D Hover Tilt following cursor (desktop)
        card.addEventListener('mousemove', (e) => {
          if (prefersReducedMotion || window.innerWidth < 768) return;
          const r = card.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
          card.style.transform = `perspective(800px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });

        card.addEventListener('click', () => openQuickView(prod));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openQuickView(prod);
          }
        });

        const addBtn = card.querySelector('.btn-card-add');
        addBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          addToCart({ id: prod.id, name: prod.name, price: prod.price });
          flyToBag(card.querySelector('.product-card-img'));
          showToast(`Added ${prod.name} to your bag`);
        });

        const inspectBtn = card.querySelector('.btn-card-inspect');
        if (inspectBtn && prod.heroKey) {
          inspectBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            switchHeroEdition(prod.heroKey);
          });
        }

        grid.appendChild(card);
      });

      attachCursorHover(grid);

      if (animateTransition && typeof gsap !== 'undefined' && !prefersReducedMotion) {
        gsap.fromTo(
          grid.children,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }
        );
      }
    };

    if (animateTransition && grid.children.length > 0 && typeof gsap !== 'undefined' && !prefersReducedMotion) {
      gsap.to(grid.children, {
        opacity: 0,
        y: -12,
        duration: 0.22,
        stagger: 0.03,
        ease: 'power2.in',
        onComplete: buildCards
      });
    } else {
      buildCards();
    }
  }

  document.querySelectorAll('#storeFilters .filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) return;
      document.querySelectorAll('#storeFilters .filter-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderStore(tab.getAttribute('data-filter'), true);
    });
  });

  // --- BESPOKE GIFT BOX ATELIER (PROMPT 3) ---
  function initAtelier() {
    const slotsGrid = document.getElementById('atelierSlotsGrid');
    const palette = document.getElementById('atelierPalette');
    const sizePills = document.querySelectorAll('#atelierSizeRow .size-pill');
    const ribbonPills = document.querySelectorAll('#ribbonPalette .flavour-pill');
    const ribbonStripe = document.getElementById('velvetRibbonStripe');
    const lidRibbonBand = document.getElementById('lidRibbonBand');
    const velvetLidOverlay = document.getElementById('velvetLidOverlay');
    const recipientIn = document.getElementById('atelierRecipient');
    const messageIn = document.getElementById('atelierMessage');
    const charCount = document.getElementById('atelierCharCount');
    const previewTo = document.getElementById('cardPreviewTo');
    const previewNote = document.getElementById('cardPreviewNote');
    const btnAddBox = document.getElementById('btnAddAtelierBox');
    const progressText = document.getElementById('atelierProgressCount');
    const btnHint = document.getElementById('atelierBtnHint');

    let popIndex = -1;
    let draggedSlotIndex = null;

    function updateProgressAndButton() {
      const filledCount = state.atelierItems.filter(Boolean).length;
      const remaining = state.atelierSlots - filledCount;
      if (progressText) progressText.textContent = `${filledCount} of ${state.atelierSlots} filled`;

      if (btnAddBox) {
        if (remaining === 0) {
          btnAddBox.disabled = false;
          btnAddBox.innerHTML = `Add Bespoke Box &mdash; &pound;${state.atelierPrice.toFixed(2)}`;
          if (btnHint) btnHint.textContent = 'All slots filled — ready to seal with ribbon.';
        } else {
          btnAddBox.disabled = true;
          btnAddBox.innerHTML = `Fill all ${state.atelierSlots} slots &mdash; &pound;${state.atelierPrice.toFixed(2)}`;
          if (btnHint) btnHint.textContent = `Select ${remaining} more item${remaining > 1 ? 's' : ''} to complete your bespoke box.`;
        }
      }
    }

    function swapSlots(fromIdx, toIdx) {
      if (fromIdx === toIdx || fromIdx === null || toIdx === null) return;
      const tmp = state.atelierItems[fromIdx];
      state.atelierItems[fromIdx] = state.atelierItems[toIdx];
      state.atelierItems[toIdx] = tmp;
      state.selectedSwapSlot = null;
      popIndex = toIdx;
      renderSlots();
    }

    function renderSlots() {
      if (!slotsGrid) return;
      slotsGrid.className = `atelier-slots-grid ${state.atelierSlots === 4 ? 'cols-2' : 'cols-3'}`;
      slotsGrid.innerHTML = '';

      for (let i = 0; i < state.atelierSlots; i++) {
        const prod = state.atelierItems[i];
        const slot = document.createElement('div');
        slot.className = `atelier-slot ${prod ? 'filled' : ''} ${i === popIndex ? 'slot-pop' : ''} ${state.selectedSwapSlot === i ? 'swap-selected' : ''}`;
        slot.setAttribute('data-slot', i);

        if (prod) {
          slot.draggable = true;
          slot.innerHTML = `
            <img src="${prod.img}" alt="" class="slot-thumb-img" loading="lazy">
            <span class="slot-label-filled">${prod.name}</span>
            <span class="slot-sub-remove">Remove</span>
          `;

          // Remove button inside slot
          slot.querySelector('.slot-sub-remove').addEventListener('click', (e) => {
            e.stopPropagation();
            state.atelierItems[i] = null;
            state.selectedSwapSlot = null;
            popIndex = -1;
            renderSlots();
          });

          // Tap-to-swap (especially friendly on mobile)
          slot.addEventListener('click', () => {
            if (state.selectedSwapSlot === null) {
              state.selectedSwapSlot = i;
              renderSlots();
              showToast('Tap another slot to swap, or tap Remove');
            } else if (state.selectedSwapSlot === i) {
              state.selectedSwapSlot = null;
              renderSlots();
            } else {
              swapSlots(state.selectedSwapSlot, i);
            }
          });
        } else {
          slot.innerHTML = `<span class="slot-label-empty">Slot ${i + 1}</span>`;
          slot.addEventListener('click', () => {
            if (state.selectedSwapSlot !== null) {
              swapSlots(state.selectedSwapSlot, i);
            } else {
              state.atelierItems[i] = STORE_PRODUCTS[0];
              popIndex = i;
              renderSlots();
            }
          });
        }

        // Desktop Drag-and-Drop between slots
        slot.addEventListener('dragstart', (e) => {
          draggedSlotIndex = i;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(i));
        });
        slot.addEventListener('dragover', (e) => {
          e.preventDefault();
          slot.classList.add('drag-over');
        });
        slot.addEventListener('dragleave', () => {
          slot.classList.remove('drag-over');
        });
        slot.addEventListener('drop', (e) => {
          e.preventDefault();
          slot.classList.remove('drag-over');
          if (draggedSlotIndex !== null) {
            swapSlots(draggedSlotIndex, i);
            draggedSlotIndex = null;
          }
        });

        slotsGrid.appendChild(slot);
      }

      popIndex = -1;
      updateProgressAndButton();
    }

    if (palette) {
      palette.innerHTML = '';
      STORE_PRODUCTS.slice(0, 6).forEach(prod => {
        const pill = document.createElement('button');
        pill.className = 'flavour-pill';
        pill.innerHTML = `<span>${prod.name}</span>`;
        pill.addEventListener('click', () => {
          const emptyIdx = state.atelierItems.findIndex(x => x === null);
          if (emptyIdx !== -1) {
            state.atelierItems[emptyIdx] = prod;
            popIndex = emptyIdx;
            renderSlots();
          } else {
            showToast('Box is full — tap Remove on a slot to swap');
          }
        });
        palette.appendChild(pill);
      });
    }

    sizePills.forEach(pill => {
      pill.addEventListener('click', () => {
        sizePills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.atelierSlots = parseInt(pill.getAttribute('data-slots'), 10);
        state.atelierPrice = parseFloat(pill.getAttribute('data-price'));
        state.selectedSwapSlot = null;
        while (state.atelierItems.length < state.atelierSlots) state.atelierItems.push(null);
        state.atelierItems = state.atelierItems.slice(0, state.atelierSlots);
        renderSlots();
      });
    });

    document.getElementById('btnAtelierClear')?.addEventListener('click', () => {
      state.atelierItems = Array(state.atelierSlots).fill(null);
      state.selectedSwapSlot = null;
      renderSlots();
    });

    // Staggered Signature Mix fill
    document.getElementById('btnAtelierAutofill')?.addEventListener('click', () => {
      if (state.isAutofilling) return;
      state.isAutofilling = true;
      state.selectedSwapSlot = null;
      state.atelierItems = Array(state.atelierSlots).fill(null);
      renderSlots();

      for (let i = 0; i < state.atelierSlots; i++) {
        setTimeout(() => {
          state.atelierItems[i] = STORE_PRODUCTS[i % STORE_PRODUCTS.length];
          popIndex = i;
          renderSlots();
          if (i === state.atelierSlots - 1) {
            state.isAutofilling = false;
            showToast('Filled with Signature Mix');
          }
        }, i * 110);
      }
    });

    const ribbonGradients = {
      gold: 'linear-gradient(90deg, #C9A24B, #F3D47A, #C9A24B)',
      purple: 'linear-gradient(90deg, #4A188C, #8E4FD9, #4A188C)',
      crimson: 'linear-gradient(90deg, #7A1428, #C92A47, #7A1428)'
    };

    ribbonPills.forEach(pill => {
      pill.addEventListener('click', () => {
        ribbonPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.atelierRibbon = pill.getAttribute('data-ribbon');
        const grad = ribbonGradients[state.atelierRibbon];
        if (ribbonStripe) {
          ribbonStripe.style.opacity = '0.35';
          setTimeout(() => {
            ribbonStripe.style.background = grad;
            ribbonStripe.style.opacity = '0.85';
          }, 140);
        }
        if (lidRibbonBand) lidRibbonBand.style.background = grad;
      });
    });

    // Typewriter Card Preview
    let typeTimers = { to: null, note: null };
    function typewriteText(el, fullText, key) {
      if (!el) return;
      if (typeTimers[key]) clearInterval(typeTimers[key]);
      if (prefersReducedMotion) {
        el.textContent = fullText;
        return;
      }
      let idx = 0;
      el.textContent = '';
      typeTimers[key] = setInterval(() => {
        idx += 2;
        el.textContent = fullText.slice(0, idx);
        if (idx >= fullText.length) {
          clearInterval(typeTimers[key]);
          typeTimers[key] = null;
        }
      }, 22);
    }

    recipientIn?.addEventListener('input', (e) => {
      const val = e.target.value.trim() || 'Dearest One';
      typewriteText(previewTo, `To: ${val}`, 'to');
    });

    messageIn?.addEventListener('input', (e) => {
      const val = e.target.value;
      if (charCount) charCount.textContent = `${val.length} / 120`;
      typewriteText(previewNote, `"${val}"`, 'note');
    });

    if (charCount && messageIn) {
      charCount.textContent = `${messageIn.value.length} / 120`;
    }

    btnAddBox?.addEventListener('click', () => {
      const filled = state.atelierItems.filter(Boolean);
      if (filled.length < state.atelierSlots) return;

      const recipient = recipientIn?.value.trim() || 'Dearest One';
      addToCart({
        id: 'box-' + Date.now(),
        name: `${state.atelierSlots}-Item Bespoke Box (To: ${recipient})`,
        price: state.atelierPrice
      });

      // Play velvet lid-close animation
      if (velvetLidOverlay && !prefersReducedMotion) {
        velvetLidOverlay.classList.add('closed');
        setTimeout(() => {
          velvetLidOverlay.classList.remove('closed');
        }, 1250);
      }

      bumpBagBadge();
      showToast('Bespoke Gift Box sealed & added to your bag');
    });

    renderSlots();
  }

  // --- UNWRAP A LITTLE JOY (PROMPT 5) ---
  function initUnwrap() {
    const stage = document.getElementById('unwrapStage');
    const foil = document.getElementById('unwrapFoilOverlay');
    const btnWrapAgain = document.getElementById('btnWrapAgain');
    const statusHint = document.getElementById('unwrapStatusHint');
    const quoteEl = document.getElementById('unwrapSecretQuote');
    const codeEl = document.getElementById('unwrapCodeText');
    const btnApplyCode = document.getElementById('btnCopyUnwrapCode');

    let peelPct = 0;
    let isDragging = false;
    let startX = 0;
    let startPct = 0;
    let currentReward = UNWRAP_REWARDS[0];
    let revealed = false;

    function pickReward() {
      currentReward = UNWRAP_REWARDS[Math.floor(Math.random() * UNWRAP_REWARDS.length)];
      if (quoteEl) quoteEl.textContent = currentReward.quote;
      if (codeEl) codeEl.textContent = currentReward.code;
    }

    function setPeel(pct) {
      peelPct = Math.max(0, Math.min(100, pct));
      if (foil) {
        foil.style.clipPath = `inset(0 0 0 ${peelPct}%)`;
        foil.style.pointerEvents = peelPct >= 95 ? 'none' : 'auto';
      }
      if (statusHint) statusHint.textContent = `Peel ${Math.round(peelPct)}%`;
      if (peelPct >= 70 && !revealed) {
        revealed = true;
        setPeel(100);
        showToast(`Unlocked ${currentReward.code} — apply it in your bag!`);
      }
    }

    pickReward();

    foil?.addEventListener('pointerdown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startPct = peelPct;
      foil.classList.add('is-dragging');
      foil.setPointerCapture?.(e.pointerId);
    });

    foil?.addEventListener('pointermove', (e) => {
      if (!isDragging || !stage) return;
      const dx = e.clientX - startX;
      const deltaPct = (dx / stage.offsetWidth) * 125;
      setPeel(startPct + Math.max(0, deltaPct));
    });

    foil?.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      foil.classList.remove('is-dragging');
      // If user tapped (minimal drag), peel cleanly
      if (Math.abs(e.clientX - startX) < 8) {
        setPeel(100);
      }
    });

    foil?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setPeel(100);
      }
    });

    btnWrapAgain?.addEventListener('click', () => {
      revealed = false;
      pickReward();
      setPeel(0);
    });

    btnApplyCode?.addEventListener('click', () => {
      const promoInput = document.getElementById('cartPromoInput');
      if (promoInput) promoInput.value = currentReward.code;
      applyPromoCode(currentReward.code);
      openCart();
    });
  }

  // --- CRAFT SECTION INTERACTIVE STORY (PROMPT 4) ---
  function initCraftStory() {
    const pillars = document.querySelectorAll('.craft-pillar');
    const progressFill = document.getElementById('craftProgressFill');

    function animateCounter(el) {
      if (!el || el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReducedMotion) {
        el.textContent = target.toLocaleString() + suffix;
        return;
      }
      const obj = { val: 0 };
      if (typeof gsap !== 'undefined') {
        gsap.to(obj, {
          val: target,
          duration: 1.1,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString() + suffix;
          }
        });
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    function togglePillar(pillar) {
      const isExpanded = pillar.classList.toggle('is-expanded');
      pillar.setAttribute('aria-expanded', String(isExpanded));
      if (isExpanded) {
        pillar.querySelectorAll('.craft-counter').forEach(animateCounter);
      }
    }

    pillars.forEach(p => {
      p.addEventListener('click', () => togglePillar(p));
      p.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          togglePillar(p);
        }
      });
    });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
      gsap.registerPlugin(ScrollTrigger);

      if (progressFill) {
        gsap.to(progressFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#craftStoryList',
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: true
          }
        });
      }

      pillars.forEach(p => {
        ScrollTrigger.create({
          trigger: p,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => p.classList.add('is-centered'),
          onLeave: () => p.classList.remove('is-centered'),
          onEnterBack: () => p.classList.add('is-centered'),
          onLeaveBack: () => p.classList.remove('is-centered')
        });
      });
    }
  }

  // --- SLIM CART DRAWER, PROMO VALIDATION & CONFETTI CHECKOUT (PROMPT 6) ---
  function addToCart(item) {
    const existing = state.cart.find(c => c.id === item.id);
    if (existing) existing.qty += 1;
    else state.cart.push({ ...item, qty: 1 });
    saveCart();
    updateCartBadge();
    renderCart();
  }

  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const btnCloseCart = document.getElementById('btnCloseCart');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartSubtotalValue = document.getElementById('cartSubtotalValue');
  const navCartCount = document.getElementById('navCartCount');
  const mobileBagCount = document.getElementById('mobileBagCount');
  const btnCheckout = document.getElementById('btnCheckout');
  const checkoutModal = document.getElementById('checkoutModal');

  function openCart() {
    cartDrawer?.classList.add('open');
    cartOverlay?.classList.add('open');
    renderCart();
  }

  function closeCart() {
    cartDrawer?.classList.remove('open');
    cartOverlay?.classList.remove('open');
    checkoutModal?.classList.remove('open');
  }

  btnCartToggle?.addEventListener('click', openCart);
  btnCloseCart?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  function applyPromoCode(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    const row = document.getElementById('cartPromoRow');
    const feedback = document.getElementById('promoFeedback');

    if (PROMO_CODES[code]) {
      state.promoCode = code;
      state.discountRate = PROMO_CODES[code].rate;
      saveCart();
      if (feedback) {
        feedback.textContent = `Applied ${PROMO_CODES[code].label} (${code})`;
        feedback.className = 'promo-feedback is-success';
      }
      renderCart();
      showToast(`Applied ${PROMO_CODES[code].label} discount`);
    } else {
      if (row) {
        row.classList.remove('shake');
        void row.offsetWidth;
        row.classList.add('shake');
      }
      if (feedback) {
        feedback.textContent = 'Invalid code. Try CADBURY15 or unwrap a bar for yours.';
        feedback.className = 'promo-feedback is-error';
      }
    }
  }

  document.getElementById('btnApplyPromo')?.addEventListener('click', () => {
    applyPromoCode(document.getElementById('cartPromoInput')?.value);
  });

  function updateCartBadge() {
    const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
    if (navCartCount) navCartCount.textContent = count;
    if (mobileBagCount) mobileBagCount.textContent = count;
  }

  function renderCart() {
    if (!cartItemsList) return;
    const shipFill = document.getElementById('cartShippingFill');
    const shipNote = document.getElementById('cartShippingNote');
    const shipWrapText = document.querySelector('.cart-shipping-text');
    const shipVal = document.getElementById('cartShippingVal');
    const discRow = document.getElementById('cartDiscountRow');
    const discLabel = document.getElementById('cartDiscountLabel');
    const discVal = document.getElementById('cartDiscountVal');
    const promoInput = document.getElementById('cartPromoInput');

    if (promoInput && state.promoCode && !promoInput.value) {
      promoInput.value = state.promoCode;
    }

    if (state.cart.length === 0) {
      cartItemsList.innerHTML = `<div class="cart-empty-msg">Your selection is currently empty.</div>`;
      if (cartSubtotalValue) cartSubtotalValue.innerHTML = '&pound;0.00';
      if (shipFill) shipFill.style.width = '0%';
      if (shipNote) shipNote.innerHTML = '&pound;35.00 away';
      shipWrapText?.classList.remove('unlocked');
      if (shipVal) shipVal.innerHTML = '&pound;0.00';
      if (discRow) discRow.style.display = 'none';
      if (btnCheckout) btnCheckout.disabled = true;
      return;
    }

    if (btnCheckout) btnCheckout.disabled = false;
    cartItemsList.innerHTML = '';
    let subtotal = 0;

    state.cart.forEach((item, idx) => {
      subtotal += item.price * item.qty;
      const row = document.createElement('div');
      row.className = 'cart-item-row';
      row.innerHTML = `
        <div class="cart-item-info">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">&pound;${item.price.toFixed(2)}</span>
        </div>
        <div class="cart-qty-controls">
          <button class="btn-qty btn-minus" aria-label="Decrease quantity">-</button>
          <span style="font-size:0.85rem; min-width:16px; text-align:center;">${item.qty}</span>
          <button class="btn-qty btn-plus" aria-label="Increase quantity">+</button>
          <button class="btn-cart-remove" aria-label="Remove item">&times;</button>
        </div>
      `;

      const removeItemWithAnim = () => {
        row.classList.add('is-removing');
        setTimeout(() => {
          state.cart.splice(idx, 1);
          saveCart();
          updateCartBadge();
          renderCart();
        }, 220);
      };

      row.querySelector('.btn-minus').addEventListener('click', () => {
        if (item.qty > 1) {
          item.qty -= 1;
          saveCart();
          updateCartBadge();
          renderCart();
        } else {
          removeItemWithAnim();
        }
      });

      row.querySelector('.btn-plus').addEventListener('click', () => {
        item.qty += 1;
        saveCart();
        updateCartBadge();
        renderCart();
      });

      row.querySelector('.btn-cart-remove').addEventListener('click', removeItemWithAnim);

      cartItemsList.appendChild(row);
    });

    const freeThreshold = 35.0;
    const isFree = subtotal >= freeThreshold;
    const shipping = isFree ? 0 : 3.50;
    const discount = subtotal * state.discountRate;
    const total = Math.max(0, subtotal - discount + shipping);

    if (shipFill) shipFill.style.width = `${Math.min(100, (subtotal / freeThreshold) * 100)}%`;
    if (shipNote) {
      shipNote.innerHTML = isFree ? 'Unlocked! Free Express Delivery' : `&pound;${(freeThreshold - subtotal).toFixed(2)} away`;
    }
    shipWrapText?.classList.toggle('unlocked', isFree);
    if (shipVal) shipVal.innerHTML = isFree ? 'FREE' : '&pound;3.50';

    if (discRow && discVal) {
      if (state.discountRate > 0) {
        discRow.style.display = 'flex';
        if (discLabel) discLabel.textContent = `Discount (${Math.round(state.discountRate * 100)}%)`;
        discVal.innerHTML = `-&pound;${discount.toFixed(2)}`;
      } else {
        discRow.style.display = 'none';
      }
    }

    if (cartSubtotalValue) {
      cartSubtotalValue.innerHTML = `&pound;${total.toFixed(2)}`;
    }
  }

  // Lightweight 2D Canvas Confetti Burst (Gold & Purple)
  function launchBrandConfetti() {
    const canvas = document.getElementById('checkoutConfettiCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 420;
    canvas.height = canvas.offsetHeight || 360;

    const palette = ['#C9A24B', '#E4C16E', '#5B2A91', '#3B0F6B', '#F6EEDC'];
    const pieces = Array.from({ length: 65 }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 0.8) * 9 - 2,
      w: 5 + Math.random() * 5,
      h: 4 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1
    }));

    let frames = 0;
    function step() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vRot;
        if (frames > 55) p.alpha = Math.max(0, p.alpha - 0.03);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (frames < 100) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    step();
  }

  btnCheckout?.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    cartDrawer?.classList.remove('open');
    document.getElementById('checkoutFormStep').style.display = 'block';
    document.getElementById('checkoutSuccessStep').style.display = 'none';
    document.getElementById('chkPayableTotal').innerHTML = cartSubtotalValue?.innerHTML || '&pound;0.00';
    ['errChkName', 'errChkEmail', 'errChkAddress'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
    ['chkName', 'chkEmail', 'chkAddress'].forEach(id => {
      document.getElementById(id)?.classList.remove('is-invalid');
    });
    checkoutModal?.classList.add('open');
    cartOverlay?.classList.add('open');
  });

  document.getElementById('btnCloseCheckout')?.addEventListener('click', closeCart);
  document.getElementById('btnDoneCheckout')?.addEventListener('click', closeCart);

  document.getElementById('btnPlaceOrder')?.addEventListener('click', () => {
    const nameEl = document.getElementById('chkName');
    const emailEl = document.getElementById('chkEmail');
    const addrEl = document.getElementById('chkAddress');
    const errName = document.getElementById('errChkName');
    const errEmail = document.getElementById('errChkEmail');
    const errAddr = document.getElementById('errChkAddress');

    const name = nameEl?.value.trim() || '';
    const email = emailEl?.value.trim() || '';
    const addr = addrEl?.value.trim() || '';

    let valid = true;
    if (name.length < 2) {
      valid = false;
      nameEl?.classList.add('is-invalid');
      if (errName) errName.textContent = 'Please enter your full name.';
    } else {
      nameEl?.classList.remove('is-invalid');
      if (errName) errName.textContent = '';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      valid = false;
      emailEl?.classList.add('is-invalid');
      if (errEmail) errEmail.textContent = 'Please enter a valid email address.';
    } else {
      emailEl?.classList.remove('is-invalid');
      if (errEmail) errEmail.textContent = '';
    }

    if (addr.length < 6) {
      valid = false;
      addrEl?.classList.add('is-invalid');
      if (errAddr) errAddr.textContent = 'Please enter a complete delivery address.';
    } else {
      addrEl?.classList.remove('is-invalid');
      if (errAddr) errAddr.textContent = '';
    }

    if (!valid) return;

    document.getElementById('chkOrderRef').textContent = `#CDM-${Math.floor(10000 + Math.random() * 90000)}`;
    document.getElementById('checkoutFormStep').style.display = 'none';
    document.getElementById('checkoutSuccessStep').style.display = 'block';
    state.cart = [];
    state.promoCode = '';
    state.discountRate = 0;
    saveCart();
    updateCartBadge();
    renderCart();
    launchBrandConfetti();
  });

  // --- GSAP 2D SCROLL ANIMATIONS ---
  function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.garnish-caramel', { y: -12, rotation: 6, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.garnish-hazelnut', { y: 10, rotation: -5, duration: 3.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    gsap.from('.product-card', {
      scrollTrigger: { trigger: '#store', start: 'top 78%', once: true },
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out'
    });
  }

  // --- PRELOADER ---
  function initPreloader() {
    let p = 0;
    const interval = setInterval(() => {
      p += 7;
      if (p > 100) p = 100;
      if (loaderBar) loaderBar.style.width = `${p}%`;
      if (loaderCounter) loaderCounter.textContent = `${p < 10 ? '0' + p : p}%`;

      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader?.classList.add('hidden');
          document.querySelectorAll('.mask-line').forEach((line, idx) => {
            setTimeout(() => line.classList.add('is-visible'), idx * 100);
          });
          if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
            gsap.from('.hero-product-img', { y: 30, opacity: 0, duration: 1.0, ease: 'power3.out' });
          }
        }, 120);
      }
    }, 18);
  }

  // --- BOOTSTRAP ---
  document.addEventListener('DOMContentLoaded', () => {
    renderStore('all', false);
    initAtelier();
    initUnwrap();
    initCraftStory();
    updateCartBadge();
    renderCart();
    initPreloader();
    initScrollAnimations();
    initQuiz();
    initBackToTop();
    initNavScrollEffect();
    initScrollReveal();
    initTrustCounters();
    addProductRatings();
  });

  // ================================================================
  // CADBURY BRAND-READY ADDITIONS
  // ================================================================

  // --- COCOA PERSONALITY QUIZ ---
  function initQuiz() {
    const QUIZ_RESULTS = {
      default: {
        name: 'Dairy Milk Caramel',
        img: 'assets/images/caramel-bar.png',
        desc: 'Golden caramel for the golden soul — smooth, indulgent, and always a crowd-pleaser.',
        price: 3.90,
        id: 'caramel',
        code: 'CADBURY15'
      },
      nutty: {
        name: 'Dairy Milk Fruit & Nut',
        img: 'assets/images/fruit-nut-bar.png',
        desc: 'You love texture and character — roasted almonds and plump sultanas in classic Dairy Milk.',
        price: 4.20,
        id: 'fruitnut',
        code: 'GOLDENJOY20'
      },
      berry: {
        name: 'Strawberries & Creme Frappe',
        img: 'assets/images/strawberry-frappe.webp',
        desc: 'Vibrant, fun, and a little unexpected — crispy strawberry pieces in smooth whipped creme.',
        price: 4.10,
        id: 'strawberry',
        code: 'SILKJOY10'
      },
      sharing: {
        name: 'Dairy Milk & Biscoff Pouch',
        img: 'assets/images/biscoff-pouch.webp',
        desc: 'You are the life of the party — spiced Biscoff crunch in every shareable bite.',
        price: 4.80,
        id: 'biscoff',
        code: 'VELVET25'
      }
    };

    const quizAnswers = {};
    let currentQ = 0;
    const totalQ = 3;

    const progressFill = document.getElementById('quizProgressFill');
    const stepLabel = document.getElementById('quizStepLabel');
    const quizResultPanel = document.getElementById('quizResultPanel');
    const quizQuestionsWrap = document.getElementById('quizQuestionsWrap');

    function updateProgress() {
      const pct = (currentQ / totalQ) * 100;
      if (progressFill) progressFill.style.width = pct + '%';
      if (stepLabel) stepLabel.textContent = currentQ < totalQ
        ? `Question ${currentQ + 1} of ${totalQ}`
        : 'Your Result';
    }

    function getResult() {
      const a0 = quizAnswers[0] || '';
      const a1 = quizAnswers[1] || '';
      if (a1 === 'crunchy' || a0 === 'adventure') return QUIZ_RESULTS.nutty;
      if (a0 === 'sweet' || a1 === 'crispy') return QUIZ_RESULTS.berry;
      if (a0 === 'social' || quizAnswers[2] === 'festive') return QUIZ_RESULTS.sharing;
      return QUIZ_RESULTS.default;
    }

    function showResult() {
      const result = getResult();
      if (progressFill) progressFill.style.width = '100%';
      if (stepLabel) stepLabel.textContent = 'Your Cadbury Match';

      const rImg = document.getElementById('quizResultImg');
      const rName = document.getElementById('quizResultName');
      const rDesc = document.getElementById('quizResultDesc');
      const rCode = document.getElementById('quizResultCode');
      const rBtn = document.getElementById('btnQuizAddToCart');

      if (rImg) { rImg.src = result.img; rImg.alt = result.name; }
      if (rName) rName.textContent = result.name;
      if (rDesc) rDesc.textContent = result.desc;
      if (rCode) rCode.textContent = result.code;
      if (rBtn) {
        rBtn.innerHTML = `Add to Bag &mdash; &pound;${result.price.toFixed(2)}`;
        rBtn.dataset.quizId = result.id;
        rBtn.dataset.quizName = result.name;
        rBtn.dataset.quizPrice = result.price;
      }

      if (quizQuestionsWrap) quizQuestionsWrap.style.display = 'none';
      if (quizResultPanel) quizResultPanel.style.display = 'block';

      if (PROMO_CODES[result.code]) {
        state.promoCode = result.code;
        state.discountRate = PROMO_CODES[result.code].rate;
        saveCart();
      }
      showToast(`Your match: ${result.name}! Code ${result.code} applied!`);
    }

    function goToQuestion(qIdx) {
      const panels = document.querySelectorAll('.quiz-question-panel');
      panels.forEach(p => p.classList.remove('active'));
      const target = document.querySelector(`.quiz-question-panel[data-q="${qIdx}"]`);
      if (target) target.classList.add('active');
      currentQ = qIdx;
      updateProgress();
    }

    document.querySelectorAll('.quiz-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = parseInt(btn.dataset.q, 10);
        quizAnswers[qIdx] = btn.dataset.a;
        document.querySelectorAll(`.quiz-option-btn[data-q="${qIdx}"]`)
          .forEach(s => s.classList.remove('selected'));
        btn.classList.add('selected');
        setTimeout(() => {
          if (qIdx + 1 < totalQ) goToQuestion(qIdx + 1);
          else showResult();
        }, 380);
      });
    });

    document.getElementById('btnQuizAddToCart')?.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.quizId || 'caramel';
      const name = e.currentTarget.dataset.quizName || 'Dairy Milk Caramel';
      const price = parseFloat(e.currentTarget.dataset.quizPrice) || 3.90;
      addToCart({ id, name, price });
      bumpBagBadge();
      showToast(`Added ${name} to your bag!`);
      openCart();
    });

    document.getElementById('btnRetakeQuiz')?.addEventListener('click', () => {
      Object.keys(quizAnswers).forEach(k => delete quizAnswers[k]);
      document.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
      if (quizResultPanel) quizResultPanel.style.display = 'none';
      if (quizQuestionsWrap) quizQuestionsWrap.style.display = 'block';
      goToQuestion(0);
    });

    updateProgress();
  }

  // --- NAV SCROLL SHADOW ---
  function initNavScrollEffect() {
    const nav = document.getElementById('navHeader');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 48);
    }, { passive: true });
  }

  // --- BACK TO TOP BUTTON ---
  function initBackToTop() {
    const btn = document.getElementById('btnBackToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    btn.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0, { duration: 1 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- GENERIC SCROLL REVEAL ---
  function initScrollReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
  }

  // --- TRUST BAR ANIMATED COUNTERS ---
  function initTrustCounters() {
    const counters = document.querySelectorAll('.trust-num[data-target]');
    if (!counters.length || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting || e.target.dataset.counted) return;
        e.target.dataset.counted = '1';
        const target = parseInt(e.target.dataset.target, 10);
        if (prefersReducedMotion || typeof gsap === 'undefined') {
          e.target.textContent = target.toLocaleString();
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            const v = Math.round(obj.val);
            e.target.textContent = v >= 1000 ? v.toLocaleString() : v;
          }
        });
      });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
  }

  // --- STAR RATINGS ON PRODUCT CARDS ---
  const PRODUCT_RATINGS_MAP = {
    caramel: { stars: 5, count: 2847 },
    fruitnut: { stars: 5, count: 1943 },
    strawberry: { stars: 4, count: 876 },
    biscoff: { stars: 5, count: 1204 },
    tin600: { stars: 5, count: 589 },
    robins: { stars: 4, count: 234 },
    puds: { stars: 4, count: 198 }
  };

  function addProductRatings() {
    const grid = document.getElementById('storeGrid');
    if (!grid) return;

    function injectRatings() {
      grid.querySelectorAll('.product-card').forEach(card => {
        if (card.querySelector('.product-rating')) return;
        const img = card.querySelector('.product-card-img');
        if (!img) return;
        let pid = null;
        for (const p of STORE_PRODUCTS) {
          const fname = p.img.split('/').pop();
          if (img.src && img.src.includes(fname)) { pid = p.id; break; }
        }
        const r = pid && PRODUCT_RATINGS_MAP[pid];
        if (!r) return;
        const stars = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
        const ratingEl = document.createElement('div');
        ratingEl.className = 'product-rating';
        ratingEl.innerHTML = `<span class="product-stars">${stars}</span><span class="product-review-count">(${r.count.toLocaleString()})</span>`;
        const weightEl = card.querySelector('.product-weight');
        if (weightEl) weightEl.after(ratingEl);
      });
    }

    const observer = new MutationObserver(injectRatings);
    observer.observe(grid, { childList: true });
    setTimeout(injectRatings, 120);
  }
})();
