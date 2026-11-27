
  /* =========================================================
     CADBURY BRAND-READY ADDITIONS — appended to script.js
     ========================================================= */

  // --- COCOA PERSONALITY QUIZ ---
  function initQuiz() {
    const QUIZ_RESULTS = {
      // Keys built from q0+q1 combo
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
      const pct = ((currentQ) / totalQ) * 100;
      if (progressFill) progressFill.style.width = pct + '%';
      if (stepLabel) stepLabel.textContent = currentQ < totalQ ? `Question ${currentQ + 1} of ${totalQ}` : 'Your Result';
    }

    function getResult() {
      // Simple logic based on answers
      const a0 = quizAnswers[0] || '';
      const a1 = quizAnswers[1] || '';
      const a2 = quizAnswers[2] || '';

      if (a1 === 'crunchy' || a0 === 'adventure') return QUIZ_RESULTS.nutty;
      if (a0 === 'sweet' || a1 === 'crispy' || a2 === 'daring') return QUIZ_RESULTS.berry;
      if (a0 === 'social' || a2 === 'festive') return QUIZ_RESULTS.sharing;
      return QUIZ_RESULTS.default;
    }

    function showResult() {
      const result = getResult();
      if (progressFill) progressFill.style.width = '100%';
      if (stepLabel) stepLabel.textContent = 'Your Cadbury Match';

      document.getElementById('quizResultImg').src = result.img;
      document.getElementById('quizResultImg').alt = result.name;
      document.getElementById('quizResultName').textContent = result.name;
      document.getElementById('quizResultDesc').textContent = result.desc;
      document.getElementById('quizResultCode').textContent = result.code;
      document.getElementById('btnQuizAddToCart').innerHTML = `Add to Bag &mdash; &pound;${result.price.toFixed(2)}`;
      document.getElementById('btnQuizAddToCart').dataset.quizId = result.id;
      document.getElementById('btnQuizAddToCart').dataset.quizName = result.name;
      document.getElementById('btnQuizAddToCart').dataset.quizPrice = result.price;

      if (quizQuestionsWrap) quizQuestionsWrap.style.display = 'none';
      if (quizResultPanel) quizResultPanel.style.display = 'block';

      // Auto-apply quiz promo code
      if (PROMO_CODES && PROMO_CODES[result.code]) {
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

    // Handle option clicks
    document.querySelectorAll('.quiz-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = parseInt(btn.dataset.q, 10);
        const ans = btn.dataset.a;
        quizAnswers[qIdx] = ans;

        // Visual feedback
        const siblings = document.querySelectorAll(`.quiz-option-btn[data-q="${qIdx}"]`);
        siblings.forEach(s => s.classList.remove('selected'));
        btn.classList.add('selected');

        // Animate then advance
        setTimeout(() => {
          if (qIdx + 1 < totalQ) {
            goToQuestion(qIdx + 1);
          } else {
            showResult();
          }
        }, 380);
      });
    });

    // Add to cart from quiz result
    document.getElementById('btnQuizAddToCart')?.addEventListener('click', (e) => {
      const id = e.target.dataset.quizId || 'caramel';
      const name = e.target.dataset.quizName || 'Dairy Milk Caramel';
      const price = parseFloat(e.target.dataset.quizPrice) || 3.90;
      addToCart({ id, name, price });
      bumpBagBadge();
      showToast(`Added ${name} to your bag!`);
      openCart();
    });

    // Retake
    document.getElementById('btnRetakeQuiz')?.addEventListener('click', () => {
      Object.keys(quizAnswers).forEach(k => delete quizAnswers[k]);
      document.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
      if (quizResultPanel) quizResultPanel.style.display = 'none';
      if (quizQuestionsWrap) quizQuestionsWrap.style.display = 'block';
      currentQ = 0;
      goToQuestion(0);
    });

    updateProgress();
  }

  // --- NAV SCROLL SHADOW EFFECT ---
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (lenis) lenis.scrollTo(0, { duration: 1 });
    });
  }

  // --- SCROLL REVEAL (generic data-reveal attribute) ---
  function initScrollReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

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
    if (!counters.length) return;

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

  // --- ADD STAR RATINGS TO PRODUCT CARDS ---
  const PRODUCT_RATINGS = {
    caramel: { stars: 5, count: 2847 },
    fruitnut: { stars: 5, count: 1943 },
    strawberry: { stars: 4, count: 876 },
    biscoff: { stars: 5, count: 1204 },
    tin600: { stars: 5, count: 589 },
    robins: { stars: 4, count: 234 },
    puds: { stars: 4, count: 198 }
  };

  function addProductRatings() {
    // We enhance product cards after they're rendered — hook into the store render
    const grid = document.getElementById('storeGrid');
    if (!grid) return;

    // Use MutationObserver to catch re-renders
    const observer = new MutationObserver(() => {
      grid.querySelectorAll('.product-card').forEach(card => {
        if (card.querySelector('.product-rating')) return; // already added
        const img = card.querySelector('.product-card-img');
        if (!img) return;

        // Find matching product by image src
        const src = img.src;
        let pid = null;
        for (const p of STORE_PRODUCTS) {
          if (src.includes(p.img.replace('assets/images/', ''))) { pid = p.id; break; }
        }
        const r = pid && PRODUCT_RATINGS[pid];
        if (!r) return;

        const stars = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
        const ratingEl = document.createElement('div');
        ratingEl.className = 'product-rating';
        ratingEl.innerHTML = `<span class="product-stars">${stars}</span><span class="product-review-count">(${r.count.toLocaleString()})</span>`;

        const weightEl = card.querySelector('.product-weight');
        if (weightEl) weightEl.after(ratingEl);
      });
    });

    observer.observe(grid, { childList: true });
  }
