/* ==========================================================================
   INVINCIBLE SOLUTION — Editorial Cinema, Morphing Navbar, AnimatedBeam,
   TextReveal, NumberTicker & Live Quotation Engine
   ========================================================================== */
(() => {
  'use strict';

  const RETAINER_FEE = 19999;
  const PHONE_WA = '918200095497';
  const EMAIL_TO = 'fdimond423@gmail.com';
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL_TO}`;
  let readActiveQuote = () => null;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const formatINR = (num) => '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');

  /* Optional frame-by-frame WebP drop-in config (used after extracting Veo 3 clips) */
  const IS_FRAME_SEQUENCE = {
    enabled: false,
    count: 144,
    path: (idx) => `assets/frames/frame_${String(idx).padStart(4, '0')}.webp`,
  };

  /* ------------------------------------------------------------------------
     1. LOGO-ONLY PRELOADER CONTROLLER
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const root = document.documentElement;
    const overlay = document.getElementById('is-preloader');
    const skipBtn = document.getElementById('preloader-skip');
    if (!overlay) {
      root.classList.remove('is-loading');
      return;
    }

    let closed = false;
    const dismiss = () => {
      if (closed) return;
      closed = true;
      overlay.classList.add('is-leaving');
      root.classList.remove('is-loading');
      setTimeout(() => { overlay.classList.add('is-done'); }, 840);
    };

    if (skipBtn) skipBtn.addEventListener('click', dismiss);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !closed) dismiss();
    });

    const minShow = new Promise((r) => setTimeout(r, 2150));
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    const heroImg = new Promise((r) => {
      const img = new Image();
      img.onload = () => (img.decode ? img.decode().catch(() => {}).then(r) : r());
      img.onerror = r;
      img.src = 'assets/hero-beat-1.jpg';
    });
    const maxCap = setTimeout(dismiss, 2850);

    Promise.all([minShow, fontsReady, heroImg]).then(() => {
      clearTimeout(maxCap);
      dismiss();
    });
  }

  /* ------------------------------------------------------------------------
     2. HERO SCROLL CINEMA CANVAS (Multi-Beat Morph OR WebP Frame Sequence)
     ------------------------------------------------------------------------ */
  function initHeroCinema() {
    const hero = document.querySelector('[data-k-hero]');
    const canvas = document.getElementById('is-hero-canvas');
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const chapterEls = [...hero.querySelectorAll('.ch-item')];
    const beatSources = ['assets/hero-beat-1.jpg', 'assets/hero-beat-2.jpg', 'assets/hero-beat-3.jpg'];
    const beatImages = new Array(3);
    let seqImages = [];
    let lastDrawnSig = '';
    let cw = 0, ch = 0, dpr = 1;
    let pointerX = 0, pointerY = 0, targetPX = 0, targetPY = 0;
    let lastProgress = -1, rafId = null;

    function loadImg(src) {
      return new Promise((resolve) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => (im.decode ? im.decode().catch(() => {}).then(() => resolve(im)) : resolve(im));
        im.onerror = () => resolve(null);
        im.src = src;
      });
    }

    function drawCover(img, alpha, scale, fx, fy) {
      if (!img || !img.naturalWidth || alpha <= 0.005) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw = cr > ir ? cw : ch * ir;
      let dh = cr > ir ? cw / ir : ch;
      dw *= scale;
      dh *= scale;
      const dx = (cw - dw) * clamp(fx, 0, 1);
      const dy = (ch - dh) * clamp(fy, 0, 1);
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, Math.round(rect.width * dpr));
      ch = Math.max(1, Math.round(rect.height * dpr));
      canvas.width = cw;
      canvas.height = ch;
      lastDrawnSig = '';
      renderFrame(readProgress());
    }

    function readProgress() {
      const raw = getComputedStyle(hero).getPropertyValue('--k-p').trim();
      const parsed = parseFloat(raw);
      if (Number.isFinite(parsed)) return clamp(parsed, 0, 1);
      const r = hero.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    }

    function updateChapters(p) {
      if (!chapterEls.length) return;
      const idx = p < 0.34 ? 0 : p < 0.70 ? 1 : 2;
      chapterEls.forEach((el, i) => el.classList.toggle('is-active', i === idx));
    }

    function renderFrame(p) {
      if (!cw || !ch) return;
      const sig = `${p.toFixed(4)}|${pointerX.toFixed(3)}|${pointerY.toFixed(3)}|${cw}x${ch}`;
      if (sig === lastDrawnSig) return;
      lastDrawnSig = sig;

      updateChapters(p);
      ctx.fillStyle = '#08090B';
      ctx.fillRect(0, 0, cw, ch);

      if (IS_FRAME_SEQUENCE.enabled && seqImages.length) {
        const idx = clamp(Math.round(p * (seqImages.length - 1)), 0, seqImages.length - 1);
        const im = seqImages[idx];
        if (im && im.complete && im.naturalWidth) {
          drawCover(im, 1, 1.02, 0.52 + pointerX * 0.015, 0.5 + pointerY * 0.015);
          return;
        }
      }

      const [b1, b2, b3] = beatImages;
      const pxShift = pointerX * 0.025;
      const pyShift = pointerY * 0.025;

      const blend12 = smoothstep(0.27, 0.41, p);
      const blend23 = smoothstep(0.63, 0.77, p);

      const a1 = 1 - blend12;
      const a2 = blend12 * (1 - blend23);
      const a3 = blend23;

      if (a1 > 0.005 && b1) {
        const t1 = clamp(p / 0.41, 0, 1);
        drawCover(b1, a1, lerp(1.02, 1.24, t1), lerp(0.54, 0.68, t1) + pxShift, lerp(0.46, 0.62, t1) + pyShift);
      }
      if (a2 > 0.005 && b2) {
        const t2 = clamp((p - 0.27) / 0.50, 0, 1);
        drawCover(b2, a2, lerp(1.18, 1.03, t2), lerp(0.58, 0.64, t2) + pxShift, lerp(0.76, 0.28, t2) + pyShift);
      }
      if (a3 > 0.005 && b3) {
        const t3 = clamp((p - 0.63) / 0.37, 0, 1);
        drawCover(b3, a3, lerp(1.10, 1.01, t3), lerp(0.52, 0.50, t3) + pxShift, lerp(0.54, 0.50, t3) + pyShift);
      }
    }

    function loop() {
      const p = readProgress();
      pointerX += (targetPX - pointerX) * 0.1;
      pointerY += (targetPY - pointerY) * 0.1;
      renderFrame(p);
      const moving = Math.abs(targetPX - pointerX) > 0.002 || Math.abs(targetPY - pointerY) > 0.002;
      if (Math.abs(p - lastProgress) > 0.0002 || moving) {
        lastProgress = p;
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    const kick = () => { if (!rafId) rafId = requestAnimationFrame(loop); };

    Promise.all(beatSources.map(loadImg)).then((imgs) => {
      imgs.forEach((im, i) => { beatImages[i] = im; });
      lastDrawnSig = '';
      renderFrame(readProgress());
    });

    if (IS_FRAME_SEQUENCE.enabled) {
      seqImages = new Array(IS_FRAME_SEQUENCE.count);
      for (let i = 0; i < IS_FRAME_SEQUENCE.count; i += 1) {
        const im = new Image();
        im.decoding = 'async';
        im.src = IS_FRAME_SEQUENCE.path(i + 1);
        seqImages[i] = im;
      }
    }

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      targetPX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPY = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      targetPX = (t.clientX / window.innerWidth - 0.5) * 1.4;
      targetPY = (t.clientY / window.innerHeight - 0.5) * 1.4;
      kick();
    }, { passive: true });

    resize();
  }

  /* ------------------------------------------------------------------------
     3. 21ST MORPHING SCROLL NAVBAR + MAGIC UI SCROLL PROGRESS + SCROLLSPY
     ------------------------------------------------------------------------ */
  function initChrome() {
    try { sessionStorage.removeItem('is_motion'); } catch (e) {}
    const header = document.getElementById('site-header');
    const progressEl = document.getElementById('scroll-progress');
    const hero = document.querySelector('[data-k-hero]');
    const expandBand = document.querySelector('.expand-band');
    const darkClosing = document.querySelector('.dark-closing-section');

    const navLinks = [...document.querySelectorAll('#primary-nav a')];
    const navGlide = document.getElementById('nav-glide');
    const openBtn = document.getElementById('menu-open');
    const closeBtn = document.getElementById('menu-close');
    const drawer = document.getElementById('mobile-drawer');

    let lastY = window.scrollY;
    let scrollDir = 'up';
    let tick = false;
    let activeLink = navLinks[0] || null;

    function moveGlide(target) {
      if (!navGlide || !target) return;
      const parentRect = target.parentElement.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      if (!rect.width) return;
      navGlide.style.width = `${rect.width.toFixed(1)}px`;
      navGlide.style.transform = `translate3d(${(rect.left - parentRect.left).toFixed(1)}px, 0, 0)`;
      navGlide.classList.add('is-visible');
    }

    function setActiveLink(link) {
      activeLink = link;
      navLinks.forEach((a) => a.classList.toggle('is-active', a === link));
      if (link) moveGlide(link);
    }

    function isOverDarkBand() {
      const checkY = 44;
      const inDark = (el) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= checkY && r.bottom >= checkY;
      };
      return inDark(hero) || inDark(expandBand) || inDark(darkClosing);
    }

    function updateNavState() {
      tick = false;
      const y = window.scrollY;
      const delta = y - lastY;
      if (delta > 5) scrollDir = 'down';
      else if (delta < -5) scrollDir = 'up';
      lastY = y;

      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const p = max > 0 ? clamp(y / max, 0, 1) : 0;
      if (progressEl) progressEl.style.transform = `scaleX(${p.toFixed(4)})`;

      if (header) {
        const floating = y > 14;
        const compact = floating && scrollDir === 'down' && y > 320;
        const onPaper = !isOverDarkBand();
        header.classList.toggle('is-floating', floating);
        header.classList.toggle('is-compact', compact);
        header.classList.toggle('is-on-paper', onPaper);
      }

      // ScrollSpy across main navigation targets
      const marker = y + window.innerHeight * 0.36;
      let next = navLinks[0] || null;
      for (const link of navLinks) {
        const id = (link.getAttribute('href') || '').slice(1);
        const sec = id ? document.getElementById(id) : null;
        if (sec && sec.offsetTop <= marker) next = link;
      }
      if (next && next !== activeLink) setActiveLink(next);
      else if (activeLink) moveGlide(activeLink);
    }

    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(updateNavState); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      updateNavState();
      if (activeLink) moveGlide(activeLink);
    }, { passive: true });

    if (navLinks.length) {
      navLinks.forEach((link) => {
        link.addEventListener('mouseenter', () => moveGlide(link));
        link.addEventListener('focus', () => moveGlide(link));
        link.addEventListener('click', () => setActiveLink(link));
      });
      const navBox = document.getElementById('primary-nav');
      if (navBox) {
        navBox.addEventListener('mouseleave', () => {
          if (activeLink) moveGlide(activeLink);
        });
      }
      setTimeout(() => { updateNavState(); if (activeLink) moveGlide(activeLink); }, 260);
    }

    // Bulletproof [data-k-in] reveal net
    const revealEls = [...document.querySelectorAll('[data-k-in]')];
    if (revealEls.length) {
      const checkVisible = () => {
        const vh = window.innerHeight;
        revealEls.forEach((el) => {
          if (el.getBoundingClientRect().top < vh * 1.04) el.classList.add('is-in');
        });
      };
      window.addEventListener('scroll', checkVisible, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(checkVisible, 80));
      setTimeout(checkVisible, 250);
    }

    // Mobile Drawer
    function openDrawer() {
      if (!drawer || !openBtn) return;
      drawer.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }
    function closeDrawer() {
      if (!drawer || !openBtn) return;
      drawer.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }
    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drawer.hidden = true;
          openBtn.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. MAGIC UI SCROLL TEXT REVEAL (Word-by-word scroll lighting)
     ------------------------------------------------------------------------ */
  function initTextReveal() {
    const track = document.getElementById('tr-track');
    const wordsWrap = document.getElementById('tr-words');
    if (!track || !wordsWrap) return;

    const rawText = wordsWrap.textContent.trim().replace(/\s+/g, ' ');
    const tokens = rawText.split(' ');
    wordsWrap.innerHTML = '';
    const spans = tokens.map((word) => {
      const s = document.createElement('span');
      s.className = 'tr-word';
      s.textContent = word;
      wordsWrap.appendChild(s);
      return s;
    });

    function updateReveal() {
      const r = track.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const p = range > 0 ? clamp(-r.top / range, 0, 1) : 1;
      const litCount = Math.round(p * spans.length);
      spans.forEach((s, idx) => s.classList.toggle('is-lit', idx <= litCount - 1));
    }

    window.addEventListener('scroll', () => requestAnimationFrame(updateReveal), { passive: true });
    window.addEventListener('resize', updateReveal, { passive: true });
    updateReveal();
  }

  /* ------------------------------------------------------------------------
     5. MAGIC UI ANIMATED BEAM FLOW DIAGRAM (SVG Bezier Signal Pulses)
     ------------------------------------------------------------------------ */
  function initAnimatedBeam() {
    const stage = document.getElementById('beam-stage');
    const svg = document.getElementById('beam-svg');
    const hub = document.getElementById('node-hub');
    const out = document.getElementById('node-out');
    const inputs = ['node-meta', 'node-google', 'node-creatives']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!stage || !svg || !hub || !out || !inputs.length) return;

    function buildBeams() {
      const cr = stage.getBoundingClientRect();
      const w = cr.width;
      const h = cr.height;
      if (!w || !h) return;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

      const isMobile = window.innerWidth <= 860;
      const curves = [];

      if (isMobile) {
        const leftOf = (el) => {
          const r = el.getBoundingClientRect();
          return { x: r.left - cr.left, y: r.top - cr.top + r.height / 2 };
        };
        const bottomCenterOf = (el) => {
          const r = el.getBoundingClientRect();
          return { x: r.left - cr.left + r.width / 2, y: r.bottom - cr.top };
        };
        const topCenterOf = (el) => {
          const r = el.getBoundingClientRect();
          return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top };
        };

        const hubLeft = leftOf(hub);
        const spineX = Math.max(10, Math.min(18, hubLeft.x * 0.45));

        inputs.forEach((inp, idx) => {
          const p = leftOf(inp);
          const hubPortY = hubLeft.y + (idx - 1) * 6;
          curves.push({
            id: `beam-grad-${idx}`,
            d: `M ${p.x},${p.y} C ${spineX},${p.y} ${spineX},${hubPortY} ${hubLeft.x},${hubPortY}`,
            axis: 'y',
            span: h,
            dur: `${2.5 + idx * 0.4}s`,
            begin: `${idx * 0.45}s`,
          });
        });

        const hBot = bottomCenterOf(hub);
        const oTop = topCenterOf(out);
        const midY = (hBot.y + oTop.y) / 2;
        curves.push({
          id: 'beam-grad-out',
          d: `M ${hBot.x},${hBot.y} C ${hBot.x},${midY} ${oTop.x},${midY} ${oTop.x},${oTop.y}`,
          axis: 'y',
          span: h,
          dur: '2.1s',
          begin: '0.15s',
        });
      } else {
        const relPoint = (el, side) => {
          const r = el.getBoundingClientRect();
          const x = side === 'right' ? (r.right - cr.left) : (r.left - cr.left);
          const y = r.top - cr.top + r.height / 2;
          return { x, y };
        };

        const hubIn = relPoint(hub, 'left');
        const hubOut = relPoint(hub, 'right');
        const outIn = relPoint(out, 'left');

        inputs.forEach((inp, idx) => {
          const p1 = relPoint(inp, 'right');
          const cx = (p1.x + hubIn.x) / 2;
          curves.push({
            id: `beam-grad-${idx}`,
            d: `M ${p1.x},${p1.y} C ${cx},${p1.y} ${cx},${hubIn.y} ${hubIn.x},${hubIn.y}`,
            axis: 'x',
            span: w,
            dur: `${2.8 + idx * 0.45}s`,
            begin: `${idx * 0.55}s`,
          });
        });

        const cxOut = (hubOut.x + outIn.x) / 2;
        curves.push({
          id: 'beam-grad-out',
          d: `M ${hubOut.x},${hubOut.y} C ${cxOut},${hubOut.y} ${cxOut},${outIn.y} ${outIn.x},${outIn.y}`,
          axis: 'x',
          span: w,
          dur: '2.4s',
          begin: '0.2s',
        });
      }

      const defs = curves.map((c) => {
        if (c.axis === 'y') {
          return `
        <linearGradient id="${c.id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${c.span}">
          <stop offset="0%" stop-color="#FF6A00" stop-opacity="0"/>
          <stop offset="50%" stop-color="#FF6A00" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#C24900" stop-opacity="0"/>
          <animate attributeName="y1" from="-${c.span * 0.45}" to="${c.span}" dur="${c.dur}" begin="${c.begin}" repeatCount="indefinite"/>
          <animate attributeName="y2" from="0" to="${c.span * 1.45}" dur="${c.dur}" begin="${c.begin}" repeatCount="indefinite"/>
        </linearGradient>`;
        }
        return `
        <linearGradient id="${c.id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${c.span}" y2="0">
          <stop offset="0%" stop-color="#FF6A00" stop-opacity="0"/>
          <stop offset="50%" stop-color="#FF6A00" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#C24900" stop-opacity="0"/>
          <animate attributeName="x1" from="-${c.span * 0.45}" to="${c.span}" dur="${c.dur}" begin="${c.begin}" repeatCount="indefinite"/>
          <animate attributeName="x2" from="0" to="${c.span * 1.45}" dur="${c.dur}" begin="${c.begin}" repeatCount="indefinite"/>
        </linearGradient>`;
      }).join('');

      const paths = curves.map((c) => `
        <path d="${c.d}" fill="none" stroke="rgba(23,24,27,0.12)" stroke-width="1.75" stroke-linecap="round"/>
        <path d="${c.d}" fill="none" stroke="url(#${c.id})" stroke-width="2.4" stroke-linecap="round"/>`).join('');

      svg.innerHTML = `<defs>${defs}</defs>${paths}`;
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(buildBeams).observe(stage);
    }
    window.addEventListener('resize', buildBeams, { passive: true });
    setTimeout(buildBeams, 150);
  }

  /* ------------------------------------------------------------------------
     6. 21ST EDITORIAL SERVICE ACCORDION
     ------------------------------------------------------------------------ */
  function initServiceAccordion() {
    const root = document.getElementById('service-accordion');
    if (!root) return;
    const items = [...root.querySelectorAll('.acc-item')];
    items.forEach((item) => {
      const btn = item.querySelector('.acc-trigger');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const wasOpen = item.classList.contains('is-open');
        items.forEach((it) => {
          it.classList.remove('is-open');
          const b = it.querySelector('.acc-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. LIVE CLIENT QUOTATION ARCHITECT + SPRING NUMBER TICKER
     ------------------------------------------------------------------------ */
  function initQuotationArchitect() {
    const clientInput = document.getElementById('q-client');
    const cityInput = document.getElementById('q-city');
    const phoneInput = document.getElementById('q-phone');
    const emailInput = document.getElementById('q-email');
    const propPills = [...document.querySelectorAll('#q-property-pills .choice-pill')];
    const chanPills = [...document.querySelectorAll('#q-channel-pills .choice-pill')];
    const budgetNum = document.getElementById('q-budget-num');
    const budgetRange = document.getElementById('q-budget-range');
    const presetBtns = [...document.querySelectorAll('.preset-btn')];
    const splitGroup = document.getElementById('q-split-group');
    const splitRange = document.getElementById('q-split-range');
    const splitLabel = document.getElementById('q-split-label');

    const outRef = document.getElementById('out-ref');
    const outDate = document.getElementById('out-date');
    const outClient = document.getElementById('out-client');
    const outSegment = document.getElementById('out-segment');
    const outChannelScope = document.getElementById('out-channel-scope');
    const outSplitBreakdown = document.getElementById('out-split-breakdown');
    const outAdBudget = document.getElementById('out-ad-budget');
    const outTotal = document.getElementById('out-total');
    const outBenchmark = document.getElementById('out-benchmark');

    const btnWa = document.getElementById('btn-wa-quote');
    const btnDirectQuote = document.getElementById('btn-direct-quote');
    const quoteStatusEl = document.getElementById('quote-send-status');
    const btnPrint = document.getElementById('btn-print-quote');
    const btnCopy = document.getElementById('btn-copy-quote');
    const copyLabel = document.getElementById('copy-btn-label');

    if (!budgetNum || !outTotal) return;

    const state = {
      client: '',
      city: '',
      phone: '',
      email: '',
      property: 'Residential Apartments',
      channel: 'Meta + Google Ads',
      adBudget: 50000,
      metaShare: 60,
      refId: `IS-QT-${String(Math.floor(1000 + Math.random() * 8999))}`,
      shownAd: 50000,
      shownTotal: 69999,
      tickerRaf: null,
    };

    const marketCpl = {
      'Residential Apartments': [380, 680],
      'Luxury Villas': [650, 1250],
      'Plotted / Land': [280, 540],
      'Commercial / Retail': [520, 980],
    };

    const today = new Date();
    const dateStr = today.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    if (outRef) outRef.textContent = `REF // ${state.refId}`;
    if (outDate) outDate.textContent = `DATE // ${dateStr.toUpperCase()}`;

    function animateNumbers(targetAd, targetTotal) {
      if (state.tickerRaf) cancelAnimationFrame(state.tickerRaf);
      const startAd = state.shownAd;
      const startTotal = state.shownTotal;
      const startTime = performance.now();
      const duration = 360;
      const step = (now) => {
        const raw = clamp((now - startTime) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - raw, 3);
        state.shownAd = raw >= 1 ? targetAd : startAd + (targetAd - startAd) * eased;
        state.shownTotal = raw >= 1 ? targetTotal : startTotal + (targetTotal - startTotal) * eased;
        if (outAdBudget) outAdBudget.textContent = formatINR(state.shownAd);
        if (outTotal) outTotal.textContent = formatINR(state.shownTotal);
        if (raw < 1) state.tickerRaf = requestAnimationFrame(step);
        else state.tickerRaf = null;
      };
      state.tickerRaf = requestAnimationFrame(step);
    }

    function buildSummaryText() {
      const total = RETAINER_FEE + state.adBudget;
      const clientDisplay = state.client.trim() || 'Real Estate Developer';
      const cityDisplay = state.city.trim() ? ` (${state.city.trim()})` : '';
      let splitLine = '';
      if (state.channel === 'Meta + Google Ads') {
        const metaAmt = Math.round(state.adBudget * (state.metaShare / 100));
        const googleAmt = state.adBudget - metaAmt;
        splitLine = `Meta Ads: ${formatINR(metaAmt)} (${state.metaShare}%) | Google Ads: ${formatINR(googleAmt)} (${100 - state.metaShare}%)`;
      } else if (state.channel === 'Meta Ads Only') {
        splitLine = `Meta Ads: ${formatINR(state.adBudget)} (100%)`;
      } else {
        splitLine = `Google Ads: ${formatINR(state.adBudget)} (100%)`;
      }

      return [
        `INVINCIBLE SOLUTION — REAL ESTATE LEAD GENERATION QUOTATION`,
        `Ref: ${state.refId} | Date: ${dateStr}`,
        `Client / Project: ${clientDisplay}${cityDisplay}`,
        `Inventory Type: ${state.property}`,
        `Platforms: ${state.channel}`,
        `---------------------------------------------`,
        `1. Agency Management Fee: ${formatINR(RETAINER_FEE)} / month`,
        `   (Includes: Qualified Leads + Ad Creatives + Post Generation)`,
        `2. Direct Platform Ad Budget (Not Included in Fee): ${formatINR(state.adBudget)} / month`,
        `   (${splitLine})`,
        `---------------------------------------------`,
        `TOTAL ESTIMATED MONTHLY INVESTMENT: ${formatINR(total)}`,
        `Contact: +91 8200095497 | fdimond423@gmail.com`,
      ].join('\n');
    }

    function updateQuotation() {
      const cleanBudget = Math.max(0, Math.round(Number(state.adBudget) || 0));
      const total = RETAINER_FEE + cleanBudget;

      const clientName = state.client.trim() || 'Real Estate Developer';
      const citySuffix = state.city.trim() ? ` — ${state.city.trim()}` : '';
      if (outClient) outClient.textContent = clientName;
      if (outSegment) outSegment.textContent = `${state.property}${citySuffix}`;
      if (outChannelScope) outChannelScope.textContent = `Campaign engineering across ${state.channel}`;
      if (splitGroup) splitGroup.hidden = state.channel !== 'Meta + Google Ads';

      if (outSplitBreakdown) {
        if (state.channel === 'Meta + Google Ads') {
          const metaAmt = Math.round(cleanBudget * (state.metaShare / 100));
          const googleAmt = cleanBudget - metaAmt;
          outSplitBreakdown.textContent = `Meta Ads: ${formatINR(metaAmt)} (${state.metaShare}%) | Google Ads: ${formatINR(googleAmt)} (${100 - state.metaShare}%)`;
          if (splitLabel) splitLabel.textContent = `${state.metaShare}% Meta / ${100 - state.metaShare}% Google`;
        } else if (state.channel === 'Meta Ads Only') {
          outSplitBreakdown.textContent = `Meta Ads Direct Spend: ${formatINR(cleanBudget)} (100%)`;
        } else {
          outSplitBreakdown.textContent = `Google Ads Direct Spend: ${formatINR(cleanBudget)} (100%)`;
        }
      }

      animateNumbers(cleanBudget, total);

      if (outBenchmark) {
        const [lowCpl, highCpl] = marketCpl[state.property] || [380, 720];
        const minLeads = Math.max(8, Math.floor(cleanBudget / highCpl));
        const maxLeads = Math.max(minLeads + 6, Math.round(cleanBudget / lowCpl));
        outBenchmark.textContent = `Indicative capacity at ${formatINR(cleanBudget)} spend: ~${minLeads} to ${maxLeads} buyer enquiries/month depending on city & ticket size (industry estimate, not a fixed guarantee).`;
      }

      presetBtns.forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.budget) === cleanBudget);
      });

      const summary = buildSummaryText();
      if (btnWa) btnWa.href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(summary)}`;
    }

    function mirrorToBrief(fieldId, val) {
      const target = document.getElementById(fieldId);
      if (target && (!target.dataset.touched || !target.value.trim())) {
        target.value = val;
      }
    }

    if (clientInput) {
      clientInput.addEventListener('input', () => {
        state.client = clientInput.value;
        mirrorToBrief('b-firm', clientInput.value);
        updateQuotation();
      });
    }
    if (cityInput) cityInput.addEventListener('input', () => { state.city = cityInput.value; updateQuotation(); });
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        state.phone = phoneInput.value;
        mirrorToBrief('b-phone', phoneInput.value);
      });
    }
    if (emailInput) {
      emailInput.addEventListener('input', () => {
        state.email = emailInput.value;
        mirrorToBrief('b-email', emailInput.value);
      });
    }

    readActiveQuote = () => {
      const cleanBudget = Math.max(0, Math.round(Number(state.adBudget) || 0));
      let splitSummary = `${state.channel} (100%)`;
      if (state.channel === 'Meta + Google Ads') {
        const metaAmt = Math.round(cleanBudget * (state.metaShare / 100));
        const googleAmt = cleanBudget - metaAmt;
        splitSummary = `Meta ${formatINR(metaAmt)} (${state.metaShare}%) / Google ${formatINR(googleAmt)} (${100 - state.metaShare}%)`;
      }
      return {
        refId: state.refId,
        client: state.client.trim(),
        city: state.city.trim(),
        property: state.property,
        channel: state.channel,
        adBudgetFormatted: formatINR(cleanBudget),
        totalOutlayFormatted: formatINR(RETAINER_FEE + cleanBudget),
        splitSummary,
        summaryText: buildSummaryText(),
      };
    };

    function selectProperty(propName) {
      state.property = propName;
      propPills.forEach((p) => {
        const active = p.dataset.prop === propName;
        p.classList.toggle('is-selected', active);
        p.setAttribute('aria-checked', active ? 'true' : 'false');
      });
      updateQuotation();
    }

    propPills.forEach((pill) => pill.addEventListener('click', () => selectProperty(pill.dataset.prop)));
    document.querySelectorAll('[data-select-property]').forEach((link) => {
      link.addEventListener('click', () => selectProperty(link.dataset.selectProperty));
    });

    chanPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.channel = pill.dataset.chan;
        chanPills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-selected', active);
          p.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        updateQuotation();
      });
    });

    budgetNum.addEventListener('input', () => {
      const val = Math.max(0, Math.min(2500000, Number(budgetNum.value) || 0));
      state.adBudget = val;
      if (budgetRange) budgetRange.value = String(clamp(val, Number(budgetRange.min), Number(budgetRange.max)));
      updateQuotation();
    });

    if (budgetRange) {
      budgetRange.addEventListener('input', () => {
        const val = Number(budgetRange.value);
        state.adBudget = val;
        budgetNum.value = String(val);
        updateQuotation();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.budget);
        state.adBudget = val;
        budgetNum.value = String(val);
        if (budgetRange) budgetRange.value = String(clamp(val, Number(budgetRange.min), Number(budgetRange.max)));
        updateQuotation();
      });
    });

    if (splitRange) {
      splitRange.addEventListener('input', () => {
        state.metaShare = Number(splitRange.value);
        updateQuotation();
      });
    }

    if (btnDirectQuote) {
      btnDirectQuote.addEventListener('click', async () => {
        const phone = (phoneInput?.value || document.getElementById('b-phone')?.value || '').trim();
        const email = (emailInput?.value || document.getElementById('b-email')?.value || '').trim();
        if (!phone) {
          if (quoteStatusEl) {
            quoteStatusEl.className = 'dossier-send-status is-error';
            quoteStatusEl.textContent = `Please enter Phone / WhatsApp on the left panel to submit directly to ${EMAIL_TO}.`;
          }
          if (phoneInput) {
            phoneInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => phoneInput.focus(), 220);
          }
          return;
        }
        const q = readActiveQuote();
        const firmLabel = q.client || 'Real Estate Developer';
        const spanEl = btnDirectQuote.querySelector('span');
        const payload = {
          _subject: `Quotation Request (${q.refId}): ${firmLabel} — ${phone}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: email || undefined,
          'Submission Source': 'Interactive Quotation Builder',
          'Quotation Ref': q.refId,
          'Firm / Developer Name': firmLabel,
          'Target City / Corridor': q.city || 'Not specified',
          'Phone / WhatsApp': phone,
          'Firm Email': email || 'Not provided',
          'Property Inventory Type': q.property,
          'Active Ad Platforms': q.channel,
          'Agency Management Fee': `${formatINR(RETAINER_FEE)} / month (Qualified Leads + Creatives + Posts)`,
          'Client Monthly Ad Budget': `${q.adBudgetFormatted} (${q.splitSummary})`,
          'Total Monthly Outlay': q.totalOutlayFormatted,
          'Submitted From': window.location.href,
          'Submitted At': new Date().toLocaleString('en-IN'),
        };
        await submitToFoundersEmail({
          payload,
          statusEl: quoteStatusEl,
          buttonEl: btnDirectQuote,
          labelEl: spanEl,
          idleLabel: 'Submit Quote to Founders',
          successMsg: `Submitted! Quotation ${q.refId} and your contact details were sent to ${EMAIL_TO}.`,
          fallbackSubject: `Quotation Request (${q.refId}) - ${firmLabel}`,
          fallbackBody: `${q.summaryText}\nPhone / WhatsApp: ${phone}\nEmail: ${email || 'Not provided'}`,
        });
      });
    }

    if (btnPrint) btnPrint.addEventListener('click', () => window.print());
    if (btnCopy) {
      btnCopy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(buildSummaryText());
          if (copyLabel) {
            copyLabel.textContent = 'Copied Quote';
            setTimeout(() => { copyLabel.textContent = 'Copy Summary'; }, 2400);
          }
        } catch (err) {
          if (copyLabel) copyLabel.textContent = 'Use Print or WhatsApp';
        }
      });
    }

    updateQuotation();
  }

  /* ------------------------------------------------------------------------
     8. SHARED DIRECT EMAIL SUBMISSION HELPER + FIRM INQUIRY DESK
     ------------------------------------------------------------------------ */
  async function submitToFoundersEmail({
    payload,
    statusEl,
    buttonEl,
    labelEl,
    idleLabel,
    successMsg,
    fallbackSubject,
    fallbackBody,
  }) {
    const cleanPayload = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined && v !== '')
    );

    if (buttonEl) buttonEl.disabled = true;
    if (labelEl) labelEl.textContent = 'Sending...';
    if (statusEl) {
      statusEl.className = statusEl.className.replace(/\bis-(ok|error)\b/g, '').trim();
      statusEl.textContent = `Delivering submission directly to ${EMAIL_TO}...`;
    }

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(cleanPayload),
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === 'true');

      if (ok) {
        if (statusEl) {
          statusEl.classList.add('is-ok');
          statusEl.textContent = successMsg;
        }
        return true;
      }

      const detail = typeof data.message === 'string' && data.message.trim()
        ? data.message.trim()
        : `Direct email relay returned status ${res.status}.`;
      throw new Error(detail);
    } catch (err) {
      if (statusEl) {
        statusEl.classList.add('is-error');
        statusEl.textContent = '';
        const msg = document.createTextNode(`${err.message || 'Network unavailable.'} `);
        const mailLink = document.createElement('a');
        mailLink.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(fallbackSubject)}&body=${encodeURIComponent(fallbackBody)}`;
        mailLink.textContent = `Open email draft to ${EMAIL_TO}`;
        statusEl.appendChild(msg);
        statusEl.appendChild(mailLink);
      }
      return false;
    } finally {
      if (buttonEl) buttonEl.disabled = false;
      if (labelEl) labelEl.textContent = idleLabel;
    }
  }

  function initBriefForm() {
    const form = document.getElementById('brief-form');
    const firmEl = document.getElementById('b-firm');
    const nameEl = document.getElementById('b-name');
    const phoneEl = document.getElementById('b-phone');
    const emailEl = document.getElementById('b-email');
    const notesEl = document.getElementById('b-notes');
    const honeyEl = document.getElementById('b-honey');
    const submitBtn = document.getElementById('brief-submit-btn');
    const waBtn = document.getElementById('brief-wa-btn');
    const status = document.getElementById('brief-status');
    if (!form) return;

    [firmEl, phoneEl, emailEl].forEach((inp) => {
      if (!inp) return;
      inp.addEventListener('input', () => { inp.dataset.touched = '1'; });
    });

    function collectBrief() {
      return {
        firm: (firmEl?.value || '').trim(),
        name: (nameEl?.value || '').trim(),
        phone: (phoneEl?.value || '').trim(),
        email: (emailEl?.value || '').trim(),
        notes: (notesEl?.value || '').trim(),
        honey: (honeyEl?.value || '').trim(),
      };
    }

    function validate({ firm, name, phone }) {
      if (!firm || !name || !phone) {
        if (status) {
          status.className = 'brief-status is-error';
          status.textContent = 'Please enter firm name, contact person, and WhatsApp/phone number.';
        }
        return false;
      }
      return true;
    }

    function formatBriefText(data, quote) {
      const lines = [
        `New Real Estate Firm Submission — Invincible Solution`,
        `Firm / Developer: ${data.firm}`,
        `Contact Person: ${data.name}`,
        `Phone / WhatsApp: ${data.phone}`,
        `Email: ${data.email || 'Not provided'}`,
        `Project & Ad Budget Notes: ${data.notes || 'Requesting callback for ₹19,999 Meta + Google Ads package'}`,
      ];
      if (quote) {
        lines.push(
          `--- Active Quotation Configuration (${quote.refId}) ---`,
          `Inventory: ${quote.property}${quote.city ? ` (${quote.city})` : ''}`,
          `Platforms: ${quote.channel}`,
          `Monthly Ad Budget: ${quote.adBudgetFormatted} | Total Outlay: ${quote.totalOutlayFormatted}`
        );
      }
      return lines.join('\n');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = collectBrief();
      if (data.honey) return;
      if (!validate(data)) return;

      const quote = typeof readActiveQuote === 'function' ? readActiveQuote() : null;
      const formatted = formatBriefText(data, quote);
      const labelEl = submitBtn?.querySelector('span');
      const payload = {
        _subject: `New Firm Inquiry: ${data.firm} (${data.name}) | Invincible Solution`,
        _template: 'table',
        _captcha: 'false',
        _replyto: data.email || undefined,
        'Submission Source': 'Contact Section — Direct Firm Form',
        'Firm / Developer Name': data.firm,
        'Contact Person': data.name,
        'Phone / WhatsApp': data.phone,
        'Firm Email': data.email || 'Not provided',
        'Project Notes': data.notes || 'Requesting callback for ₹19,999 package',
        'Selected Quote Ref': quote ? quote.refId : 'N/A',
        'Property Inventory Type': quote ? quote.property : 'Not specified',
        'Target City / Corridor': quote?.city || 'Not specified',
        'Active Ad Platforms': quote ? quote.channel : 'Meta + Google Ads',
        'Agency Management Fee': `${formatINR(RETAINER_FEE)} / month`,
        'Monthly Ad Budget': quote ? `${quote.adBudgetFormatted} (${quote.splitSummary})` : 'Not configured',
        'Total Monthly Outlay': quote ? quote.totalOutlayFormatted : formatINR(RETAINER_FEE),
        'Submitted From': window.location.href,
        'Submitted At': new Date().toLocaleString('en-IN'),
      };

      const sent = await submitToFoundersEmail({
        payload,
        statusEl: status,
        buttonEl: submitBtn,
        labelEl,
        idleLabel: 'Submit Firm Details',
        successMsg: `Submitted! Firm details from ${data.firm} were sent directly to ${EMAIL_TO}.`,
        fallbackSubject: `Real Estate Lead Gen Brief — ${data.firm} (${data.name})`,
        fallbackBody: formatted,
      });
      if (sent) {
        form.reset();
        [firmEl, phoneEl, emailEl].forEach((inp) => { if (inp) delete inp.dataset.touched; });
      }
    });

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const data = collectBrief();
        if (!validate(data)) return;
        const quote = typeof readActiveQuote === 'function' ? readActiveQuote() : null;
        window.open(`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(formatBriefText(data, quote))}`, '_blank', 'noopener,noreferrer');
        if (status) {
          status.className = 'brief-status is-ok';
          status.textContent = 'Opening WhatsApp with your firm brief to +91 8200095497.';
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initChrome();
    initHeroCinema();
    initTextReveal();
    initAnimatedBeam();
    initServiceAccordion();
    initQuotationArchitect();
    initBriefForm();
  });
})();
