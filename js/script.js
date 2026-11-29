/* ============================================================
   PAIGAH JEWELLERS – SCRIPT (merged, lighter version)
   ============================================================ */
'use strict';

/* ---------- HELPERS ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const getPath = (obj, path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const IS_TOUCH = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const waLink = (message) => {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${SITE.contact.whatsappNumber}${text}`;
};
const fillTemplate = (tpl, piece) => tpl.replace('{piece}', piece);

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* hide broken photos so the dark placeholder block shows instead */
document.addEventListener('error', (e) => {
  const img = e.target;
  if (img && img.tagName === 'IMG' && img.closest('.collection-card, .product-img, .popup-card')) {
    img.style.visibility = 'hidden';
  }
}, true);

/* ---------- 1. BIND DATA TO THE PAGE ---------- */
function bindData() {
  document.title = `${SITE.brand.name} | ${SITE.brand.tagline}`;

  $$('[data-text]').forEach((el) => {
    const value = getPath(SITE, el.dataset.text);
    if (value != null) el.textContent = value;
  });

  const links = {
    whatsapp: waLink(SITE.whatsappMessages.general),
    instagram: `https://www.instagram.com/${SITE.contact.instagramHandle}/`,
    phone: `tel:+${SITE.contact.whatsappNumber}`
  };
  $$('[data-link]').forEach((el) => {
    const href = links[el.dataset.link];
    if (href) el.href = href;
  });

  const hero = $('#heroBg');
  if (hero) hero.style.backgroundImage = `url("${SITE.brand.heroImage}")`;

  const map = $('#mapFrame');
  if (map) map.src = SITE.contact.mapEmbedUrl;

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- 2. RENDER CONTENT ---------- */
function renderMarquee() {
  const track = $('#marqueeTrack');
  if (!track) return;
  const half = [...SITE.marquee, ...SITE.marquee, ...SITE.marquee];
  const html = half.map((t) => `<span>${esc(t)}</span><span class="mq-dot">&bull;</span>`).join('');
  track.innerHTML = html + html; // two identical halves = seamless loop
}

function renderAbout() {
  const box = $('#aboutParagraphs');
  if (box) box.innerHTML = SITE.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');

  const row = $('#statsRow');
  if (!row) return;
  const years = new Date().getFullYear() - SITE.brand.sinceYear;
  row.innerHTML = SITE.stats.map((s) => {
    const target = s.value === 'auto' ? years : s.value;
    const suffix = s.suffix || '';
    return `<div class="stat">
      <span class="stat-num gold-text" data-target="${target}" data-suffix="${esc(suffix)}">0${esc(suffix)}</span>
      <span class="stat-label">${esc(s.label)}</span>
    </div>`;
  }).join('');
}

function renderCollections() {
  const grid = $('#collectionsGrid');
  if (!grid) return;
  grid.innerHTML = SITE.collections.map((c) => `
    <article class="collection-card reveal" tabindex="0" role="button"
             aria-label="View ${esc(c.name)}" data-category="${esc(c.id)}">
      <img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" decoding="async" />
      <div class="collection-overlay">
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.blurb)}</p>
        <span class="collection-cta">View pieces &rarr;</span>
      </div>
    </article>`).join('');
}

function renderFilters() {
  const bar = $('#filterBar');
  if (!bar) return;
  const all = [{ id: 'all', name: 'All' }, ...SITE.collections];
  bar.innerHTML = all.map((c) => `
    <button class="filter-btn${c.id === 'all' ? ' is-active' : ''}" role="tab"
            aria-selected="${c.id === 'all'}" data-filter="${esc(c.id)}">${esc(c.name)}</button>`).join('');
}

function renderProducts() {
  const grid = $('#productGrid');
  if (!grid) return;
  grid.innerHTML = SITE.products.map((p, i) => `
    <figure class="product-card" data-category="${esc(p.category)}" data-id="${esc(p.id)}" style="--i:${i}">
      <div class="product-img" role="button" tabindex="0" aria-label="View ${esc(p.name)}">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" />
      </div>
      <figcaption>
        <h3 class="product-name">${esc(p.name)}</h3>
        <a class="btn btn-gold btn-sm" target="_blank" rel="noopener"
           href="${esc(waLink(fillTemplate(SITE.whatsappMessages.piece, p.name)))}">
          <svg class="icon"><use href="#i-whatsapp"/></svg> Order on WhatsApp
        </a>
      </figcaption>
    </figure>`).join('');
}

function renderWhy() {
  const grid = $('#whyGrid');
  if (!grid) return;
  grid.innerHTML = SITE.whyChooseUs.map((w) => `
    <div class="why-card reveal">
      <div class="why-icon" aria-hidden="true">${esc(w.icon)}</div>
      <h3>${esc(w.title)}</h3>
      <p>${esc(w.text)}</p>
    </div>`).join('');
}

function renderReviews() {
  const track = $('#reviewTrack');
  const dots = $('#reviewDots');
  if (!track) return;
  track.innerHTML = SITE.reviews.map((r) => {
    const n = Math.max(0, Math.min(5, r.stars || 5));
    return `<div class="review-slide">
      <blockquote class="review-card">
        <div class="review-stars" aria-label="${n} out of 5 stars">${'&#9733;'.repeat(n)}${'&#9734;'.repeat(5 - n)}</div>
        <p class="review-text">${esc(r.text)}</p>
        <footer class="review-name">&mdash; ${esc(r.name)}</footer>
      </blockquote>
    </div>`;
  }).join('');
  if (dots) {
    dots.innerHTML = SITE.reviews.map((_, i) =>
      `<button class="dot${i === 0 ? ' is-active' : ''}" aria-label="Go to review ${i + 1}"></button>`).join('');
  }
}

function renderSteps() {
  const box = $('#stepsList');
  if (!box) return;
  box.innerHTML = SITE.howToOrder.map((s) => `
    <div class="step reveal">
      <div class="step-num">${esc(s.step)}</div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
    </div>`).join('');
}

function renderHours() {
  const list = $('#hoursList');
  if (!list) return;
  list.innerHTML = SITE.contact.hours.map((h) =>
    `<li><span>${esc(h.days)}</span><span>${esc(h.time)}</span></li>`).join('');
}

/* ---------- 3. FILTER + COLLECTION CARDS ---------- */
function applyFilter(id) {
  $$('.filter-btn').forEach((b) => {
    const on = b.dataset.filter === id;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', on);
  });
  let n = 0;
  $$('.product-card').forEach((card) => {
    const show = id === 'all' || card.dataset.category === id;
    card.hidden = !show;
    if (show) {
      card.style.setProperty('--i', n++);
      card.style.animation = 'none';   // restart the entrance animation
      void card.offsetWidth;
      card.style.animation = '';
    }
  });
}

function initFilters() {
  const bar = $('#filterBar');
  if (bar) {
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (btn) applyFilter(btn.dataset.filter);
    });
  }

  const grid = $('#collectionsGrid');
  if (!grid) return;
  const goToPieces = (card) => {
    applyFilter(card.dataset.category);
    $('#featured').scrollIntoView({ behavior: 'smooth' });
  };
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.collection-card');
    if (!card) return;
    // on phones: first tap lifts and glows the card, second tap opens its pieces
    if (IS_TOUCH && !card.classList.contains('is-active')) {
      $$('.collection-card.is-active').forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
      return;
    }
    goToPieces(card);
  });
  grid.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.collection-card')) {
      e.preventDefault();
      goToPieces(e.target);
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.collection-card')) {
      $$('.collection-card.is-active').forEach((c) => c.classList.remove('is-active'));
    }
  });
}

/* ---------- 4. NAVBAR + HAMBURGER ---------- */
function initNavbar() {
  const burger = $('#hamburger');
  const links = $('#navLinks');
  if (!burger || !links) return;

  const setOpen = (open) => {
    burger.classList.toggle('is-open', open);
    links.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  burger.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });

  // highlight the link of the section in the middle of the screen
  const byId = {};
  $$('#navLinks a').forEach((a) => { byId[a.getAttribute('href').slice(1)] = a; });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      Object.values(byId).forEach((a) => a.classList.remove('is-active'));
      if (byId[entry.target.id]) byId[entry.target.id].classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => io.observe(s));
}

/* ---------- 5. SCROLL EFFECTS (lighter: one frame, transform-only) ---------- */
function initScrollEffects() {
  const nav = $('#navbar');
  const toTop = $('#backToTop');
  const heroBg = $('#heroBg');
  const heroBox = $('.hero');
  const bar = $('#scrollProgress');
  const orbs = [['.orb-1', 0.03, -0.12], ['.orb-2', -0.04, -0.22], ['.orb-3', 0.05, -0.08]]
    .map(([sel, fx, fy]) => ({ el: $(sel), fx, fy }))
    .filter((o) => o.el);

  let max = 1, heroH = 0, ticking = false, navOn = null, topOn = null;

  const measure = () => {          // measured only when the page size changes, never while scrolling
    max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    heroH = heroBox ? heroBox.offsetHeight : 0;
  };

  const update = () => {
    ticking = false;
    const y = window.scrollY;

    if (bar) bar.style.transform = `scaleX(${Math.min(y / max, 1).toFixed(3)})`;

    const scrolled = y > 40;
    if (nav && scrolled !== navOn) { navOn = scrolled; nav.classList.toggle('is-scrolled', scrolled); }
    const showTop = y > 700;
    if (toTop && showTop !== topOn) { topOn = showTop; toTop.classList.toggle('is-visible', showTop); }

    if (REDUCED) return;
    if (heroBg && y < heroH + 200) {
      heroBg.style.transform = `translate3d(0, ${(Math.min(y, 1000) * 0.25).toFixed(1)}px, 0)`;
    }
    orbs.forEach((o) => {
      o.el.style.transform = `translate3d(${(y * o.fx).toFixed(1)}px, ${(y * o.fy).toFixed(1)}px, 0)`;
    });
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); });
  window.addEventListener('load', () => { measure(); update(); });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);

  measure();
  update();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- 6. SCROLL BACKGROUND COLOUR ---------- */
function initBackgroundColor() {
  const sections = $$('[data-bg]').filter((el) => el !== document.body);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) document.body.style.backgroundColor = entry.target.dataset.bg;
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 }); // a thin band across the screen middle
  sections.forEach((s) => io.observe(s));
}

/* ---------- 7. REVEAL ANIMATIONS + COUNTERS ---------- */
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((i) => i.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((i) => io.observe(i));
}

function initCounters() {
  const run = (el) => {
    const target = Number(el.dataset.target) || 0;
    const suffix = el.dataset.suffix || '';
    if (REDUCED) { el.textContent = target + suffix; return; }
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { run(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  $$('.stat-num').forEach((n) => io.observe(n));
}

/* ---------- 8. TEMPORARY LOADER (replaced by paigah-loading-page.html later) ---------- */
const LOADER_MS = 7500;

function siteReady() {
  const hero = $('.hero');
  if (hero) hero.classList.add('is-ready');
  document.dispatchEvent(new CustomEvent('site:ready'));
}

function initLoader() {
  const loader = $('#loader');
  if (!loader) { siteReady(); return; }

  const box = $('#loaderSparkles');
  if (box) {
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.className = 'sparkle';
      s.style.setProperty('--x', `${Math.random() * 100}%`);
      s.style.setProperty('--size', `${3 + Math.random() * 6}px`);
      s.style.setProperty('--dur', `${5 + Math.random() * 5}s`);
      s.style.setProperty('--delay', `${Math.random() * 6}s`);
      s.style.setProperty('--drift', `${Math.random() * 80 - 40}px`);
      box.appendChild(s);
    }
  }

  window.scrollTo(0, 0);
  setTimeout(() => {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 1100);
    siteReady();
  }, LOADER_MS);
}

/* ---------- 9. LIGHTBOX (zoom + swipe) ---------- */
function initLightbox() {
  const box = $('#lightbox');
  const grid = $('#productGrid');
  if (!box || !grid) return;

  const stage = $('#lbStage');
  const img = $('#lbImage');
  const caption = $('#lbCaption');
  const order = $('#lbOrder');
  const btnClose = $('#lbClose');
  const btnPrev = $('#lbPrev');
  const btnNext = $('#lbNext');
  const btnIn = $('#lbZoomIn');
  const btnOut = $('#lbZoomOut');

  const MAX_ZOOM = 4;
  let list = [];
  let index = 0;
  let zoom = 1, tx = 0, ty = 0;
  let lastFocus = null;

  const apply = () => {
    img.style.setProperty('--zoom', zoom);
    img.style.setProperty('--tx', Math.round(tx));
    img.style.setProperty('--ty', Math.round(ty));
  };

  const clampPan = () => {
    const maxX = Math.max(0, (img.offsetWidth * zoom - stage.clientWidth) / 2);
    const maxY = Math.max(0, (img.offsetHeight * zoom - stage.clientHeight) / 2);
    tx = Math.min(maxX, Math.max(-maxX, tx));
    ty = Math.min(maxY, Math.max(-maxY, ty));
  };

  const setZoom = (z) => {
    zoom = Math.min(MAX_ZOOM, Math.max(1, Number(z.toFixed(2))));
    if (zoom === 1) { tx = 0; ty = 0; }
    clampPan();
    apply();
  };

  const show = (i) => {
    index = (i + list.length) % list.length;
    const piece = list[index];
    zoom = 1; tx = 0; ty = 0; apply();

    img.onload = () => img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease' });
    img.src = piece.image;
    img.alt = piece.name;
    caption.textContent = piece.name;
    order.href = waLink(fillTemplate(SITE.whatsappMessages.piece, piece.name));

    // preload the neighbours so swiping feels instant
    [index + 1, index - 1].forEach((k) => {
      const q = list[(k + list.length) % list.length];
      if (q) new Image().src = q.image;
    });
  };

  const open = (id) => {
    const ids = $$('.product-card:not([hidden])').map((c) => c.dataset.id);
    list = ids.map((vid) => SITE.products.find((p) => String(p.id) === vid)).filter(Boolean);
    if (!list.length) return;
    const start = list.findIndex((p) => String(p.id) === String(id));
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    const multi = list.length > 1;
    btnPrev.style.display = multi ? '' : 'none';
    btnNext.style.display = multi ? '' : 'none';
    show(start < 0 ? 0 : start);
    btnClose.focus();
  };

  const close = () => {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  /* open from the grid (click, tap, or keyboard) */
  grid.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;            // the WhatsApp button works normally
    const card = e.target.closest('.product-card');
    if (card) open(card.dataset.id);
  });
  grid.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.product-img')) {
      e.preventDefault();
      open(e.target.closest('.product-card').dataset.id);
    }
  });

  /* buttons */
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => show(index - 1));
  btnNext.addEventListener('click', () => show(index + 1));
  btnIn.addEventListener('click', () => setZoom(zoom + 0.5));
  btnOut.addEventListener('click', () => setZoom(zoom - 0.5));

  /* keyboard */
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === '+' || e.key === '=') setZoom(zoom + 0.5);
    else if (e.key === '-') setZoom(zoom - 0.5);
    else if (e.key === 'Tab') {                    // keep focus inside the lightbox
      const f = $$('button, a[href]', box).filter((el) => el.getClientRects().length > 0);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* mouse wheel zoom */
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    setZoom(zoom + (e.deltaY < 0 ? 0.3 : -0.3));
  }, { passive: false });

  /* touch + mouse gestures: swipe, drag-to-pan, pinch, double-tap, swipe-down to close */
  const pointers = new Map();
  let startDist = 0, startZoom = 1;
  let dragStart = null, moved = 0, swipeDx = 0, swipeDy = 0, lastTap = 0;

  stage.addEventListener('pointerdown', (e) => {
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.classList.add('is-dragging');
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      startDist = Math.hypot(a.x - b.x, a.y - b.y);
      startZoom = zoom;
      if (zoom === 1) { tx = 0; ty = 0; apply(); }
    } else {
      dragStart = { x: e.clientX, y: e.clientY, tx, ty };
      moved = 0; swipeDx = 0; swipeDy = 0;
    }
  });

  stage.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (startDist > 0) setZoom(startZoom * (d / startDist));
      moved = 99;
    } else if (dragStart) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      moved = Math.max(moved, Math.hypot(dx, dy));
      if (zoom > 1) {                  // zoomed in: drag moves the photo
        tx = dragStart.tx + dx; ty = dragStart.ty + dy;
        clampPan();
      } else {                         // normal size: photo follows the finger
        swipeDx = dx; swipeDy = dy;
        tx = dx; ty = dy;
      }
      apply();
    }
  });

  const endPointer = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);

    if (pointers.size === 1) {         // pinch ended, carry on as a drag
      const p = [...pointers.values()][0];
      dragStart = { x: p.x, y: p.y, tx, ty };
      swipeDx = 0; swipeDy = 0; moved = 99;
      return;
    }
    if (pointers.size > 0) return;

    stage.classList.remove('is-dragging');
    const hadDrag = dragStart;
    dragStart = null;
    if (!hadDrag) return;

    if (zoom === 1) {
      const dx = swipeDx, dy = swipeDy;
      tx = 0; ty = 0; apply();
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { show(dx > 0 ? index - 1 : index + 1); return; }
      if (dy > 110 && Math.abs(dy) > Math.abs(dx)) { close(); return; }
    }

    if (moved < 8 && e.type === 'pointerup') {       // it was a tap
      const r = img.getBoundingClientRect();
      const onImage = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!onImage) { close(); return; }              // tap on the dark area closes
      const now = Date.now();
      if (now - lastTap < 320) { setZoom(zoom > 1 ? 1 : 2.5); lastTap = 0; }   // double-tap zoom
      else lastTap = now;
    }
  };
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);

  window.addEventListener('resize', () => { if (!box.hidden) { clampPan(); apply(); } });
}

/* ---------- 10. VIDEO (lazy load, autoplay when visible, play/pause) ---------- */
function initVideo() {
  const video = $('#craftVideo');
  const toggle = $('#videoToggle');
  const frame = $('#videoFrame');
  if (!video || !toggle || !frame) return;

  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  if (SITE.brand.posterImage) video.poster = SITE.brand.posterImage;

  let loaded = false;
  let userPaused = REDUCED;            // people who prefer less motion start paused

  const setIcon = (playing) => {
    toggle.innerHTML = `<svg class="icon"><use href="#i-${playing ? 'pause' : 'play'}"/></svg>`;
    toggle.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
  };
  const load = () => {
    if (loaded) return;
    loaded = true;
    video.preload = 'metadata';
    video.src = SITE.video.src;
    video.load();
  };
  const play = () => { load(); const p = video.play(); if (p) p.catch(() => {}); };

  video.addEventListener('play', () => setIcon(true));
  video.addEventListener('pause', () => setIcon(false));
  video.addEventListener('error', () => { if (loaded) toggle.style.display = 'none'; });
  setIcon(false);

  toggle.addEventListener('click', () => {
    if (video.paused) { userPaused = false; play(); }
    else { userPaused = true; video.pause(); }
  });

  // load and play only when the video is on screen
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { load(); if (!userPaused) play(); }
      else if (loaded) video.pause();
    });
  }, { threshold: 0.35, rootMargin: '200px 0px' });
  io.observe(frame);
}

/* ---------- 11. REVIEWS CAROUSEL (auto-slide + arrows + dots + swipe) ---------- */
function initCarousel() {
  const root = $('#reviewCarousel');
  const track = $('#reviewTrack');
  const viewport = $('.carousel-viewport', root || document);
  const slides = $$('.review-slide');
  const dots = $$('#reviewDots .dot');
  const prev = $('#reviewPrev');
  const next = $('#reviewNext');
  if (!root || !track || !slides.length) return;

  const n = slides.length;
  const DELAY = 5000;
  let index = 0;
  let timer = null;

  const go = (i) => {
    index = (i + n) % n;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, k) => d.classList.toggle('is-active', k === index));
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (REDUCED || n < 2) return;
    timer = setInterval(() => go(index + 1), DELAY);
  };

  if (prev) prev.addEventListener('click', () => { go(index - 1); start(); });
  if (next) next.addEventListener('click', () => { go(index + 1); start(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));

  // pause while someone is reading or touching it
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  // swipe on phones
  let sx = 0, sy = 0, down = false;
  viewport.style.touchAction = 'pan-y';
  viewport.addEventListener('pointerdown', (e) => { down = true; sx = e.clientX; sy = e.clientY; stop(); });
  viewport.addEventListener('pointerup', (e) => {
    if (!down) return;
    down = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? index + 1 : index - 1);
    start();
  });
  viewport.addEventListener('pointercancel', () => { down = false; start(); });

  go(0);
  start();
}

/* ---------- START ---------- */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof SITE === 'undefined') {
    console.error('js/data.js did not load. Check the file name and the <script> order in index.html.');
    return;
  }
  bindData();
  renderMarquee();
  renderAbout();
  renderCollections();
  renderFilters();
  renderProducts();
  renderWhy();
  renderReviews();
  renderSteps();
  renderHours();

  initFilters();
  initNavbar();
  initScrollEffects();
  initBackgroundColor();
  initReveal();
  initCounters();
  initLightbox();
  initVideo();
  initCarousel();
  initLoader();
});