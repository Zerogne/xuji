(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const root = document.documentElement;
  if (reduce) root.classList.add('reduce');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const inOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // ---------- smooth scroll ----------
  const lenis = !reduce && window.Lenis ? new window.Lenis({ lerp: 0.1 }) : null;
  const scrollToY = y => (lenis ? lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }));

  // ---------- elements ----------
  const brain = $('#brain'), paths = $$('.lines path', brain), ph = $('.brain-ph');
  const slot = $('.logo-slot'), yn = $('.yn');
  const heroText = $('.hero-text');
  const cards = $$('.card');
  const rows = $$('.row'), list = $('.list'), pill = $('.pill');
  const count = $('.count'), strip = $('.roll .strip');
  const fill = $('.rail .fill'), ticks = $$('.rail .tick');
  const footer = $('footer'), cur = $('.cursor');

  // split each card's text into words
  const cardData = cards.map(card => {
    const el = $('.words', card);
    const words = el.textContent.trim().split(/\s+/).map(w => {
      const s = document.createElement('span');
      s.textContent = w;
      return s;
    });
    el.textContent = '';
    words.forEach((s, i) => { el.append(s); if (i < words.length - 1) el.append(' '); });
    return { card, el, words, rects: $$('.card-border rect', card) };
  });

  // cards slide in from their side
  const cardIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('seen'); cardIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  cards.forEach(c => cardIO.observe(c));

  // ---------- pointer state (shared by cursor, spotlight, brain, preview) ----------
  let mx = innerWidth / 2, my = innerHeight / 2, mouseIn = false;

  // ---------- living brain: sparks ----------
  const sparkG = $('.sparks', brain), inner = $('.inner', brain);
  const sparks = paths.map(p => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    s.setAttribute('d', p.getAttribute('d'));
    s.setAttribute('pathLength', '1');
    sparkG.append(s);
    return s;
  });
  function fire(i, dur = 700 + Math.random() * 500) {
    sparks[i].animate(
      [{ strokeDashoffset: '0.07' }, { strokeDashoffset: '-1' }],
      { duration: dur, easing: 'cubic-bezier(.45,0,.55,1)' }
    );
  }
  let alive = false;
  if (!reduce) (function idle() {
    if (alive && !document.hidden) fire((Math.random() * sparks.length) | 0);
    setTimeout(idle, 260 + Math.random() * 520);
  })();

  // ---------- living brain: lines lean toward the cursor (spring) ----------
  let lean = [];
  function measureLean() {
    lean = paths.map(p => { const b = p.getBBox(); return { cx: b.x + b.width / 2, cy: b.y + b.height / 2, x: 0, y: 0, vx: 0, vy: 0 }; });
  }
  function leanTick() {
    if (reduce || !lean.length) return;
    const r = brain.getBoundingClientRect(), k = 160 / r.width;
    const lx = (mx - r.left) * k, ly = (my - r.top) * k;
    lean.forEach((L, i) => {
      let tx = 0, ty = 0;
      if (alive && mouseIn) {
        const dx = lx - L.cx, dy = ly - L.cy, d = Math.hypot(dx, dy) || 1;
        const f = clamp(1 - d / 220) * 5;
        tx = dx / d * f; ty = dy / d * f;
      }
      L.vx = (L.vx + (tx - L.x) * .12) * .78;
      L.vy = (L.vy + (ty - L.y) * .12) * .78;
      L.x += L.vx; L.y += L.vy;
      if (Math.abs(L.x) + Math.abs(L.y) + Math.abs(L.vx) + Math.abs(L.vy) > .005) {
        const t = `translate(${L.x.toFixed(2)} ${L.y.toFixed(2)})`;
        paths[i].setAttribute('transform', t);
        sparks[i].setAttribute('transform', t);
      }
    });
  }

  // ---------- living brain: click = pulse, 6 clicks = chrome ----------
  const hitsEl = $('.hits');
  let hits = 0, hitT;
  brain.addEventListener('click', () => {
    if (brain.classList.contains('docked')) return scrollToY(0);
    if (reduce) return;
    sparks.forEach((_, i) => fire(i, 520));
    inner.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }],
      { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
    hits++;
    clearTimeout(hitT);
    if (hits >= 6) {
      hits = 0;
      hitsEl.textContent = 'chrome';
      brain.classList.add('chrome');
      setTimeout(() => brain.classList.remove('chrome'), 4200);
    } else hitsEl.textContent = `${hits} / 6`;
    hitsEl.classList.add('show');
    hitT = setTimeout(() => { hits = 0; hitsEl.classList.remove('show'); }, 1600);
  });

  // ---------- name decode (load + hover) ----------
  const nameSpan = $('.name .mask > span'), NAME = nameSpan.textContent;
  const nameGlyphs = '#%&?/<>$01x';
  let decoding = false;
  function decode() {
    if (reduce || decoding) return;
    decoding = true;
    const t0 = performance.now();
    (function step() {
      const t = performance.now() - t0;
      let out = '', done = true;
      for (let i = 0; i < NAME.length; i++) {
        if (t >= 180 + i * 90) out += NAME[i];
        else { done = false; out += nameGlyphs[(Math.random() * nameGlyphs.length) | 0]; }
      }
      nameSpan.textContent = out;
      if (done) decoding = false; else setTimeout(step, 40);
    })();
  }
  $('.name').addEventListener('pointerenter', decode);

  // ---------- spotlight ----------
  const spot = $('.spot');
  let sx = mx, sy = my;
  function spotTick() {
    if (!fine || reduce) return;
    sx = lerp(sx, mx, .18); sy = lerp(sy, my, .18);
    spot.style.setProperty('--x', sx.toFixed(1) + 'px');
    spot.style.setProperty('--y', sy.toFixed(1) + 'px');
    spot.classList.toggle('on', mouseIn);
  }

  // ---------- project previews ----------
  // drop screenshots into images/01.jpg … images/06.jpg (or set data-img on a row)
  const preview = $('.preview'), pvStrip = $('.pv-strip');
  rows.forEach((r, i) => {
    const n = String(i + 1).padStart(2, '0');
    const slide = document.createElement('div');
    slide.className = 'pv-slide';
    slide.innerHTML = `<span class="pv-num mono">${n} / 06</span><span class="pv-title"></span><span class="pv-note mono">add screenshot → images/${n}.jpg</span>`;
    $('.pv-title', slide).textContent = r.querySelector('.title').textContent;
    const img = new Image();
    img.alt = '';
    img.onload = () => slide.classList.add('has-img');
    img.onerror = () => img.remove();
    img.src = r.dataset.img || `images/${n}.jpg`;
    slide.prepend(img);
    pvStrip.append(slide);
  });
  let hoverMouse = false, pvShown = false, px = 0, py = 0;
  function previewTick() {
    if (!fine || reduce) return;
    const show = hover >= 0 && hoverMouse && mouseIn && !ovOpen && !dimmed;
    const w = preview.offsetWidth, h = preview.offsetHeight;
    let tx = mx + 28, ty = my + 28;
    if (tx + w > innerWidth - 16) tx = mx - 28 - w;
    if (ty + h > innerHeight - 16) ty = my - 28 - h;
    if (show && !pvShown) { px = tx; py = ty; }
    px = lerp(px, tx, .15); py = lerp(py, ty, .15);
    preview.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0)`;
    if (show) pvStrip.style.transform = `translateY(${-hover * 100}%)`;
    if (show !== pvShown) { preview.classList.toggle('show', show); pvShown = show; }
  }

  // ---------- brain stroke drawing ----------
  function draw(stagger, dur) {
    paths.forEach(p => { p.style.transition = 'none'; p.style.strokeDashoffset = '1'; });
    brain.getBoundingClientRect();
    paths.forEach((p, i) => {
      p.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(.2,.8,.2,1) ${i * stagger}ms`;
      p.style.strokeDashoffset = '0';
    });
  }

  // ---------- measure ----------
  let G = {}, listTop = 0, rowGeo = [], docH = 1, dirty = true;
  function measure() {
    const y = scrollY;
    if (!reduce) {
      const r = ph.getBoundingClientRect(), s = slot.getBoundingClientRect();
      G = { x0: r.left, y0: r.top + y, w0: r.width, x1: s.left, y1: s.top, w1: s.width, dock: Math.max(240, innerHeight * .45) };
    }
    listTop = list.getBoundingClientRect().top + y;
    rowGeo = rows.map(r => ({ top: r.offsetTop, h: r.offsetHeight }));
    docH = Math.max(1, root.scrollHeight - innerHeight);
    cardData.forEach(({ card, rects }) => rects.forEach(r => {
      r.setAttribute('width', Math.max(0, card.offsetWidth - 1));
      r.setAttribute('height', Math.max(0, card.offsetHeight - 1));
    }));
    dirty = true;
  }

  // ---------- focus pill + counter ----------
  let focus = -1, hover = -1, dimmed = false, pendingFlash = -1;
  const glyphs = '#%&?7/<>';
  function scramble(el) {
    if (reduce) return;
    const o = el.dataset.t || (el.dataset.t = el.textContent);
    const g = () => glyphs[(Math.random() * glyphs.length) | 0];
    el.textContent = o[0] + g();
    setTimeout(() => { el.textContent = g() + g(); }, 20);
    setTimeout(() => { el.textContent = o; }, 50);
  }
  function setFocus(i) {
    if (i === focus) return;
    if (focus >= 0) rows[focus].classList.remove('on');
    focus = i;
    if (i < 0) { pill.classList.remove('show'); count.classList.remove('active'); return; }
    const g = rowGeo[i];
    const wasHidden = !pill.classList.contains('show');
    if (wasHidden) pill.style.transition = 'opacity 180ms cubic-bezier(.2,.8,.2,1)';
    pill.style.transform = `translate3d(0,${g.top}px,0)`;
    pill.style.height = g.h + 'px';
    if (wasHidden) { pill.offsetWidth; pill.style.transition = ''; }
    pill.classList.add('show');
    rows[i].classList.add('on');
    strip.style.transform = `translateY(${-(i + 1)}em)`;
    count.classList.add('active');
    scramble(rows[i].querySelector('.num'));
    if (pendingFlash === i) {
      pendingFlash = -1;
      pill.classList.remove('flash'); pill.offsetWidth; pill.classList.add('flash');
    }
  }

  // ---------- per-frame update ----------
  function update(y) {
    if (!reduce) {
      // brain flies from hero into the header
      const p = clamp(y / G.dock), e = inOut(p);
      const w = lerp(G.w0, G.w1, e);
      brain.style.width = w + 'px';
      brain.style.transform = `translate3d(${lerp(G.x0, G.x1, e)}px,${lerp(G.y0 - y, G.y1, e)}px,0) rotate(${-8 * e}deg)`;
      brain.style.setProperty('--sw', (lerp(2.2, 1.4, e) * 160 / w).toFixed(3));
      brain.classList.toggle('docked', p >= 1);
      alive = p < .02 && !brain.classList.contains('drawing');
      brain.classList.toggle('alive', alive);
      yn.style.opacity = 1 - clamp(e * 2.5);

      // name: parallax 0.6x + blur out
      const q = clamp(y / (innerHeight * .6));
      heroText.style.transform = `translate3d(0,${y * .4}px,0)`;
      heroText.style.filter = q > 0 ? `blur(${(6 * q).toFixed(2)}px)` : 'none';
      heroText.style.opacity = 1 - q;
    }

    // about: each card lights up word by word, scrubbed
    cardData.forEach(({ card, el, words }) => {
      const wr = el.getBoundingClientRect();
      if (wr.top > innerHeight * 1.2 && !card.classList.contains('lit')) return; // far below, skip work
      const ap = reduce ? 1 : clamp((innerHeight * .8 - wr.top) / (innerHeight * .35));
      const n = words.length;
      words.forEach((s, i) => { s.style.opacity = (.15 + .85 * clamp(ap * n - i)).toFixed(3); });
      card.classList.toggle('lit', ap >= 1);
    });

    // progress rail
    const prog = clamp(y / docH);
    fill.style.transform = `scaleY(${prog})`;
    ticks.forEach((t, i) => t.classList.toggle('lit', prog >= i / 5 - .001));

    // focus row: hovered, else nearest to viewport centre
    let f = -1;
    if (!dimmed && !ovOpen) {
      if (hover >= 0) f = hover;
      else {
        const c = innerHeight / 2;
        let best = Infinity;
        rowGeo.forEach((g, i) => {
          const d = Math.abs(listTop + g.top + g.h / 2 - y - c);
          if (d < best && d < g.h * 1.5) { best = d; f = i; }
        });
      }
    }
    if (!ovOpen) setFocus(f);
  }

  // ---------- loop ----------
  let lastY = -1;
  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = scrollY;
    if (dirty || y !== lastY) { update(y); lastY = y; dirty = false; }
    leanTick();
    spotTick();
    previewTick();
    requestAnimationFrame(frame);
  }

  // ---------- rows enter (stagger 60ms) ----------
  const rowIO = new IntersectionObserver(es => {
    let k = 0;
    es.filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      .forEach(e => {
        const el = e.target;
        setTimeout(() => el.classList.add('in'), reduce ? 0 : k++ * 60);
        rowIO.unobserve(el);
      });
  }, { rootMargin: '0px 0px -20% 0px' });
  rows.forEach(r => rowIO.observe(r));

  // ---------- "selected work" types in ----------
  const label = $('.work-head .type'), full = label.textContent;
  if (!reduce) {
    label.textContent = '';
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      let i = 0;
      const t = setInterval(() => { label.textContent = full.slice(0, ++i); if (i >= full.length) clearInterval(t); }, 60);
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe($('.work-head'));
  }

  // ---------- footer: dim rows, links in, brain pulse ----------
  let lastPulse = 0;
  new IntersectionObserver(es => {
    const e = es[0];
    dimmed = e.isIntersecting;
    list.classList.toggle('dim', dimmed);
    footer.classList.toggle('in', dimmed);
    if (dimmed && !reduce && performance.now() - lastPulse > 2000) { lastPulse = performance.now(); draw(16, 120); }
    dirty = true;
  }, { threshold: .35 }).observe(footer);

  // ---------- hover rows ----------
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hover = i; hoverMouse = true; dirty = true; } });
    // e.detail === 0 → activated by keyboard (Enter), not a mouse click
    r.addEventListener('click', e => { e.preventDefault(); openProject(i, e.detail === 0); });
    // keyboard focus moves the pill instead of drawing an outline
    r.addEventListener('focus', () => { if (r.matches(':focus-visible')) { hover = i; hoverMouse = false; dirty = true; } });
    r.addEventListener('blur', () => { if (hover === i) { hover = -1; dirty = true; } });
  });
  list.addEventListener('pointerleave', () => { hover = -1; dirty = true; });

  // ---------- cursor ----------
  if (fine) {
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY; mouseIn = true;
      cur.style.transform = `translate3d(${mx}px,${my}px,0)`;
      cur.classList.add('on');
      const t = e.target;
      cur.dataset.state = t.closest('.row') ? 'row' : t.closest('a,button,.brain.docked,.brain.alive') ? 'link' : '';
    }, { passive: true });
    root.addEventListener('mouseleave', () => { cur.classList.remove('on'); mouseIn = false; });
    addEventListener('pointerdown', () => {
      cur.classList.add('recoil');
      setTimeout(() => cur.classList.remove('recoil'), 60);
    });
  }

  // ---------- project overlay ----------
  const ov = $('.overlay');
  let ovOpen = false, ovFrom = -1, ovByKey = false;
  const insetOf = r => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 14px)`;
  function openProject(i, byKey = false) {
    ovByKey = byKey;
    const r = rows[i], num = r.querySelector('.num');
    $('.ov-num', ov).textContent = `${num.dataset.t || num.textContent} / 06`;
    $('.ov-title', ov).textContent = r.querySelector('.title').textContent;
    $('.ov-meta', ov).textContent = `${r.dataset.meta} — case study coming soon`;
    setFocus(i);
    ov.style.transition = 'none';
    ov.style.clipPath = insetOf(r.getBoundingClientRect());
    ov.classList.add('vis');
    ov.offsetWidth;
    ov.style.transition = '';
    ov.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    list.classList.add('away');
    ovOpen = true; ovFrom = i;
    if (lenis) lenis.stop();
    if (byKey) $('.ov-close', ov).focus({ preventScroll: true });
    else if (document.activeElement) document.activeElement.blur();
  }
  function closeProject() {
    if (!ovOpen) return;
    ovOpen = false;
    ov.classList.remove('open');
    ov.style.clipPath = insetOf(rows[ovFrom].getBoundingClientRect());
    ov.setAttribute('aria-hidden', 'true');
    list.classList.remove('away');
    if (lenis) lenis.start();
    const done = () => { if (!ovOpen) ov.classList.remove('vis'); };
    if (reduce) done();
    else ov.addEventListener('transitionend', function h(e) {
      if (e.propertyName !== 'clip-path') return;
      ov.removeEventListener('transitionend', h); done();
    });
    // only hand focus back to the row for keyboard users — mouse users get no stray ring
    if (ovByKey) rows[ovFrom].focus({ preventScroll: true });
    else if (document.activeElement) document.activeElement.blur();
    hover = -1;
    dirty = true;
  }
  $('.ov-close', ov).addEventListener('click', closeProject);

  // ---------- keys 1–6, esc ----------
  addEventListener('keydown', e => {
    if (e.key === 'Escape') return closeProject();
    if (ovOpen || e.metaKey || e.ctrlKey || e.altKey) return;
    const n = +e.key;
    if (n >= 1 && n <= 6) {
      const g = rowGeo[n - 1];
      hover = -1;
      pendingFlash = n - 1;
      if (focus === n - 1) { pendingFlash = -1; pill.classList.remove('flash'); pill.offsetWidth; pill.classList.add('flash'); }
      scrollToY(listTop + g.top + g.h / 2 - innerHeight / 2);
    }
  });

  // ---------- misc ----------
  $$('[data-copy]').forEach(a => a.addEventListener('click', async e => {
    e.preventDefault();
    let ok = true;
    try { await navigator.clipboard.writeText(a.dataset.copy); } catch (_) { ok = false; }
    if (!ok) { location.href = a.href; return; } // clipboard blocked → fall back to mail app
    const toast = $('.toast');
    toast.textContent = 'email copied';
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 1200);
  }));
  $$('[data-top]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); a.blur(); scrollToY(0); }));

  // live clock in the footer
  const clock = $('.clock');
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ulaanbaatar', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tickClock = () => { clock.textContent = fmt.format(new Date()); };
  tickClock();
  setInterval(tickClock, 1000);
  addEventListener('resize', measure);

  // ---------- start ----------
  function start() {
    measure();
    requestAnimationFrame(frame);
    if (reduce) {
      ph.appendChild(brain);
      document.body.classList.remove('is-loading');
      return;
    }
    requestAnimationFrame(() => {
      measureLean();
      brain.classList.add('ready', 'drawing');
      draw(60, 600);
      setTimeout(() => { document.body.classList.remove('is-loading'); decode(); }, 500);
      setTimeout(() => { brain.classList.remove('drawing'); measure(); }, 1600);
    });
  }
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1000))]).then(start);
})();
