// FSE 2027 — navigation, updates bar, reveals, scroll motion, editions timeline, photo cross-fades, gallery preview.
(() => {
  document.documentElement.classList.add('js'); // set here so content stays visible if this file fails to load
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');

  // --- Mobile navigation ---
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const setMobile = (open) => {
    toggle.setAttribute('aria-expanded', open);
    toggle.querySelector('.label').textContent = open ? 'Close' : 'Menu';
    mobileNav.hidden = !open;
    document.body.classList.toggle('nav-open', open);
  };
  toggle?.addEventListener('click', () => setMobile(toggle.getAttribute('aria-expanded') !== 'true'));
  matchMedia('(min-width: 1160px)').addEventListener('change', (e) => e.matches && setMobile(false));

  // --- "More" dropdown ---
  const moreBtn = document.querySelector('.has-menu > button');
  const moreMenu = moreBtn && document.getElementById(moreBtn.getAttribute('aria-controls'));
  const setMore = (open) => { moreBtn.setAttribute('aria-expanded', open); moreMenu.hidden = !open; };
  moreBtn?.addEventListener('click', (e) => { e.stopPropagation(); setMore(moreMenu.hidden); });
  document.addEventListener('click', (e) => { if (moreMenu && !moreMenu.contains(e.target)) setMore(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (moreMenu && !moreMenu.hidden) { setMore(false); moreBtn.focus(); }
    if (mobileNav && !mobileNav.hidden) { setMobile(false); toggle.focus(); }
  });

  // --- Scroll-triggered reveals ---
  const revealables = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -10% 0px', threshold: .1 });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-in'));
  }

  // --- Updates bar: updates are written once in the HTML; copies fill the width and are hidden from screen readers ---
  const track = document.querySelector('.band-track');
  const updates = track ? [...track.children] : [];
  for (let n = 0; updates.length && n < 20 && track.scrollWidth < innerWidth * 2 + 800; n++) {
    updates.forEach((el) => { const c = el.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });
  }

  // --- Scroll-linked motion: parallax, spin, drift ---
  const movers = [...document.querySelectorAll('[data-parallax], [data-spin], [data-drift]')];
  let ticking = false;
  const update = () => {
    const y = scrollY;
    header?.classList.toggle('is-scrolled', y > 8);
    if (!reduced) movers.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const offset = innerHeight - r.top; // grows as the element moves up the screen
      const p = +el.dataset.parallax || 0, s = +el.dataset.spin || 0, d = +el.dataset.drift || 0;
      el.style.transform = `translate3d(${(offset * d).toFixed(1)}px, ${(y * p).toFixed(1)}px, 0) rotate(${(offset * s).toFixed(1)}deg)`;
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  // --- Editions timeline (tabs). Add an edition by adding a .tl-node button and a matching .edition panel. ---
  const tabs = [...document.querySelectorAll('.tl-node')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-in', on);
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
  });

  // --- Photo boxes (hero background, archive): two or more images cross-fade ---
  if (!reduced) document.querySelectorAll('.slides').forEach((box) => {
    const imgs = box.querySelectorAll('img');
    if (imgs.length < 2) return;
    let i = 0;
    const load = (img) => { if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } }; // fetch each photo just before it shows
    box.classList.add('is-cycling');
    imgs[0].classList.add('is-on');
    load(imgs[1]);
    setInterval(() => { imgs[i].classList.remove('is-on'); i = (i + 1) % imgs.length; imgs[i].classList.add('is-on'); load(imgs[(i + 1) % imgs.length]); }, 5000);
  });

  // --- Gallery preview: clicking a photo opens it large in the <dialog> ---
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const big = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-open').forEach((btn) => btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      lightbox.showModal();
    }));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); }); // click outside the photo
  }
})();
