/* XTGlobal site core: header, mega menu, smooth scroll, cursor, magnets, Vector assistant, loader.
   Shared by every template. A page script (loaded first) may set window.XTPage = { qa, init(XT), motion(XT), intro(XT, tl) }. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const X = 'https://xtglobal.com/';
  const HOME = 'index.html';
  const HAS_GSAP = typeof gsap !== 'undefined';
  const root = document.documentElement;
  const PAGE = window.XTPage || {};
  window.__xt = true;
  // always open at the header unless a section is named in the URL
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);
  if (RM) root.classList.add('reduce');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  // links: anchors on this page stay; homepage anchors go to the homepage prototype
  const LOCAL = { '#gcc': '#top', '#contact': '#talk' };
  const href = (h) => (h.startsWith('#') ? (LOCAL[h] || HOME) : h);
  const linkAttrs = (h) => (h.startsWith('#') ? '' : /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');
  const arrow = (h) => (h.startsWith('#') ? '→' : '↗');

  /* ---------- menus ---------- */
  const L = (t, slug) => ({ t, h: href(slug.startsWith('#') ? slug : X + slug + '/') });
  const MENUS = {
    services: { intro: ['Services', 'Six lanes of work, one accountable delivery team across three offices.'], all: ['All services', X + 'digital-transformation/'], cols: [
      ['Engineering', [L('Modernization', 'modernization'), L('Digital Business Services', 'digital-business-services'), L('Mendix', 'rapid-application-development-with-mendix'), L('Oracle APEX', 'oracle-apex'), L('Power Apps', 'microsoft-power-apps'), L('Quality Engineering', 'quality-assurance')]],
      ['Managed services', [L('Hybrid Managed IT', 'hybrid-managed-it-services'), L('Cloud and Infrastructure', 'cloud-and-infrastructure'), L('Oracle Cloud', 'oracle-cloud'), L('Oracle Managed Services', 'oracle-support-services'), L('Oracle Migrations', 'oracle-data-migrations')]],
      ['Data and AI', [L('Enterprise AI', 'enterprise-ai-solutions'), L('Transformative AI', 'transformative-ai'), L('Data Engineering', 'data-engineering'), L('Databricks and Fabric', 'azure-databricks-fabric-solutions'), L('Power BI', 'microsoft-power-bi'), L('Process Automation', 'robotic-process-automation')]],
      ['Engagement models', [L('GCC-as-a-Service', '#gcc'), L('On-Demand Talent', 'on-demand-talent-solutions'), L('Statement of Work', 'statement-of-work-sow'), L('Digital Transformation', 'digital-transformation')]]
    ] },
    industries: { intro: ['Industries', 'Regulated, always-on sectors where downtime has a price.'], all: ['All industries', '#industries'], cols: [
      ['Core industries', [L('Banking, Financial Services and Insurance', 'banking-financial-services-insurance'), L('Healthcare and Life Sciences', 'healthcare-and-life-sciences'), L('Toll, Transportation and Logistics', 'toll-transportation-and-logistics'), L('Technology and Communications', 'information-technology')]],
      ['Also serving', [L('Public Sector', 'public-sector'), L('Sports, Media and Entertainment', 'sports-media-and-entertainment'), L('Telecommunications', 'telecommunications')]]
    ] },
    products: { intro: ['Products', 'Software we build, own and run for finance teams.'], all: ['All products', '#products'], cols: [
      ['Finance transformation', [L('Circulus, AP Automation', 'accounts-payable-automation'), L('Finance and Accounting Outsourcing', 'finance-and-accounting-outsourcing')]],
      ['SAP', [L('SAP Managed Services', 'contact-us')]]
    ] },
    insights: { intro: ['Insights', 'Case studies, articles and downloads from our delivery teams.'], all: ['All insights', X + 'blogs/'], cols: [
      ['Read', [L('Blogs', 'blogs'), L('Case Studies', '#results')]],
      ['Download', [L('Downloads', 'downloads'), L('Accomplishments', 'accreditation-certifications')]]
    ] },
    investors: { intro: ['Investors', 'Listed on NSE and BSE. Results and disclosures in one place.'], all: ['Investor relations home', '#investors'], cols: [
      ['Reporting', [L('Financial Results', 'investors/financial-information'), L('Annual Reports', 'investors'), L('Disclosures', 'investors')]],
      ['Shareholders', [L('Shareholding Pattern', 'investors'), L('Corporate Governance', 'investors'), L('AGM and Notices', 'investors')]]
    ] },
    about: { intro: ['About', 'Founded in 1998. Headquartered in Plano, delivering from campuses we own in India.'], all: ['About XTGlobal', X + 'our-story/'], cols: [
      ['Company', [L('Our Story', 'our-story'), L('Leadership', 'leadership'), L('Board of Directors', 'board-of-directors'), L('Accomplishments', 'accreditation-certifications')]],
      ['Join and connect', [L('Careers', 'careers'), L('Contact Us', '#contact'), L('Privacy and Security', 'privacy-security')]]
    ] }
  };
  Object.values(MENUS).forEach((m) => { m.all[1] = href(m.all[1]); });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (HAS_GSAP) gsap.registerPlugin(ScrollTrigger, SplitText);
  if (!RM && typeof Lenis !== 'undefined' && HAS_GSAP) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const goTo = (hash, offset = -70) => {
    const el = hash === '#top' ? document.body : $(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(hash === '#top' ? 0 : el, { offset: hash === '#top' ? 0 : offset, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href');
    if (h.length < 2) return;
    e.preventDefault();
    closeMenu(); closeMob(); if (a.closest('.pn')) closePanel();
    goTo(h);
  });
  $$('.js-top').forEach((b) => b.addEventListener('click', () => goTo('#top')));

  /* ---------- header, mega menu, mobile nav ---------- */
  const hd = $('#hd'), mega = $('.mega'), megaCols = $('.mega-cols'), megaFoot = $('.mega-foot');
  let menuOpen = null, menuTimer;
  function renderMega(k) {
    const m = MENUS[k];
    megaCols.innerHTML = `<div class="mega-intro"><h3>${esc(m.intro[0])}</h3><p>${esc(m.intro[1])}</p></div>` + m.cols.map(([h, links]) =>
      `<div><div class="gl">${esc(h)}</div>${links.map((l) => `<a class="ml" href="${l.h}"${linkAttrs(l.h)}><span>${esc(l.t)}</span><i aria-hidden="true">${arrow(l.h)}</i></a>`).join('')}</div>`).join('');
    megaFoot.innerHTML = `<a class="mf" href="${m.all[1]}"${linkAttrs(m.all[1])}>${esc(m.all[0])} <span aria-hidden="true">${arrow(m.all[1])}</span></a><a class="mf" href="#configure" style="color:#1b5e9b">Configure your GCC pod <span aria-hidden="true">→</span></a>`;
  }
  function openMenu(k) {
    clearTimeout(menuTimer);
    if (menuOpen === k) return;
    const first = !menuOpen;
    menuOpen = k;
    renderMega(k);
    $$('.tn[data-menu]').forEach((b) => { const on = b.dataset.menu === k; b.classList.toggle('on', on); b.setAttribute('aria-expanded', on); });
    hd.classList.add('open');
    mega.hidden = false;
    if (HAS_GSAP && !RM) {
      if (first) gsap.fromTo(mega, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'expo.out' });
      gsap.from($$('.mega-intro, .mega-cols .gl, .mega-cols .ml', mega), { y: 14, opacity: 0, duration: 0.5, stagger: 0.018, ease: 'power3.out' });
    }
  }
  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = null;
    $$('.tn[data-menu]').forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); });
    hd.classList.remove('open');
    if (HAS_GSAP && !RM) gsap.to(mega, { clipPath: 'inset(0 0 100% 0)', duration: 0.4, ease: 'power3.in', onComplete: () => { if (!menuOpen) mega.hidden = true; } });
    else mega.hidden = true;
  }
  $$('.tn[data-menu]').forEach((b) => {
    b.addEventListener('mouseenter', () => FINE && openMenu(b.dataset.menu));
    b.addEventListener('click', () => (menuOpen === b.dataset.menu ? closeMenu() : openMenu(b.dataset.menu)));
  });
  $$('.hd-nav a.tn, .hd-logo, .hd-act').forEach((a) => a.addEventListener('mouseenter', () => { if (FINE) menuTimer = setTimeout(closeMenu, 120); }));
  hd.addEventListener('mouseleave', () => { if (FINE) menuTimer = setTimeout(closeMenu, 200); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenu(); closeMob(); closePanel(); } });

  const mnav = $('.mnav'), burger = $('.burger');
  $('.mnav-in').innerHTML = Object.keys(MENUS).map((k) => `<details><summary>${esc(MENUS[k].intro[0])}</summary>${MENUS[k].cols.map(([, ls]) => ls.map((l) => `<a href="${l.h}"${linkAttrs(l.h)}>${esc(l.t)}</a>`).join('')).join('')}</details>`).join('')
    .replace('<details><summary>Products', '<a class="mnav-l" href="#top" aria-current="page">GCC-as-a-Service</a><details><summary>Products') + '<a class="btn bs" href="#talk">Talk to Us <span aria-hidden="true">↗</span></a>';
  function closeMob() { if (mnav.hidden) return; mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); hd.classList.remove('open'); lenis && lenis.start(); }
  burger.addEventListener('click', () => {
    if (!mnav.hidden) return closeMob();
    mnav.hidden = false; burger.setAttribute('aria-expanded', 'true'); hd.classList.add('open'); lenis && lenis.stop();
    if (HAS_GSAP && !RM) gsap.from($$('.mnav-in > *'), { y: 30, opacity: 0, stagger: 0.04, duration: 0.6, ease: 'expo.out' });
  });

  let lastY = 0;
  function onScroll(y) {
    hd.classList.toggle('solid', y > 160);
  }
  if (lenis) lenis.on('scroll', (l) => onScroll(l.scroll)); else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  /* ---------- Vector assistant ---------- */
  const QA = PAGE.qa || [];
  const pn = $('.pn'), pnb = $('.pn-b'), dock = $('.dock');
  let typing = null, waitT = null;
  function pnHome() {
    pnb.innerHTML = '<p>Ask me anything about how we deliver. Try one of these:</p>' + QA.map((x, i) => `<button type="button" class="qb" data-q="${i}">${esc(x.q)}</button>`).join('');
  }
  function openPanel() {
    if (!pn.hidden) return;
    pn.hidden = false; dock.setAttribute('aria-expanded', 'true');
    if (HAS_GSAP && !RM) gsap.fromTo(pn, { y: 24, opacity: 0, scale: 0.97, transformOrigin: '100% 100%' }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out' });
  }
  function closePanel() {
    if (pn.hidden) return;
    dock.setAttribute('aria-expanded', 'false');
    if (HAS_GSAP && !RM) gsap.to(pn, { y: 16, opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: () => { pn.hidden = true; } });
    else pn.hidden = true;
  }
  function think(on) { $$('.vmark').forEach((v) => v.classList.toggle('think', on)); }
  function ask(i) {
    const x = QA[i];
    openPanel();
    clearInterval(typing); clearTimeout(waitT);
    pnb.innerHTML = `<div class="me">${esc(x.q)}</div><div class="ans" aria-label="Vector is preparing an answer"><div class="sk" style="width:92%"></div><div class="sk" style="width:76%;margin-top:8px"></div><div class="sk" style="width:86%;margin-top:8px"></div><div class="lab" style="font-size:12px;margin-top:12px">Reading ${x.src.length + 1} pages</div></div>`;
    think(true);
    waitT = setTimeout(() => {
      const ans = $('.ans', pnb);
      ans.removeAttribute('aria-label');
      ans.innerHTML = '<p class="caret"></p>';
      const p = $('p', ans);
      let k = 0;
      const done = () => {
        clearInterval(typing); p.classList.remove('caret'); p.textContent = x.a; think(false);
        ans.insertAdjacentHTML('beforeend', `<div class="src" style="margin-top:12px">${x.src.map(([t, h], j) => `<a href="${href(h)}"${linkAttrs(href(h))}><i>${j + 1}</i>${esc(t)}</a>`).join('')}</div><div class="disc" style="margin-top:12px">Machine-generated from our published pages. Check the sources before relying on it.</div><div class="pn-acts" style="margin-top:12px"><a href="#talk">Talk to a Person</a><button type="button" class="qb js-reset" style="width:auto">Ask Something Else</button></div>`);
        if (HAS_GSAP && !RM) gsap.from($$('.src, .disc, .pn-acts', ans), { y: 10, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'expo.out' });
      };
      if (RM) return done();
      typing = setInterval(() => { k += 3; p.textContent = x.a.slice(0, k); if (k >= x.a.length) done(); }, 18);
    }, 1100);
  }
  pnHome();
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]');
    if (q) { ask(+q.dataset.q); return; }
    if (e.target.closest('.js-reset')) { pnHome(); return; }
    if (e.target.closest('.js-ask')) { pn.hidden ? openPanel() : closePanel(); return; }
    if (e.target.closest('.pn-x') && e.target.closest('.pn')) closePanel();
  });

  /* ---------- cursor + magnetic buttons ---------- */
  function bindMagnets(scope) {
    if (!FINE || RM || !HAS_GSAP) return;
    $$('.mag', scope).forEach((el) => {
      if (el.__mag) return; el.__mag = true;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' }), yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('mousemove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.25); yTo((e.clientY - r.top - r.height / 2) * 0.35); });
      el.addEventListener('mouseleave', () => { gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.4)' }); });
    });
  }
  if (FINE && !RM && HAS_GSAP) {
    root.classList.add('has-cursor');
    const cur = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), lbl = $('.cursor-ring span');
    const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });
    addEventListener('mousemove', (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener('mouseover', (e) => {
      const lab = e.target.closest('[data-cursor]');
      const hot = e.target.closest('a, button, input, select, textarea, label, [role=button]');
      cur.classList.toggle('label', !!lab);
      lbl.textContent = lab ? lab.dataset.cursor : '';
      cur.classList.toggle('hover', !!hot && !lab);
    });
    document.addEventListener('mouseleave', () => gsap.to(cur, { opacity: 0, duration: 0.2 }));
    document.addEventListener('mouseenter', () => gsap.to(cur, { opacity: 1, duration: 0.2 }));
  }

  /* ---------- helpers for page scripts ---------- */
  function counter(el, delay = 0) {
    const to = +el.dataset.to, o = { v: 0 };
    return gsap.to(o, { v: to, duration: to > 100 ? 2 : 1.6, delay, ease: 'expo.out', onUpdate: () => { el.textContent = to >= 1000 ? fmt(o.v) : Math.round(o.v); } });
  }
  function finalCounters() { $$('.cnt').forEach((el) => { const to = +el.dataset.to; el.textContent = to >= 1000 ? fmt(to) : to; }); }
  let toastT;
  function toast(msg) {
    const t = $('.toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
  }

  const XT = { $, $$, RM, FINE, HAS_GSAP, esc, fmt, href, linkAttrs, goTo, bindMagnets, counter, toast, think, get lenis() { return lenis; } };
  window.XT = XT;

  /* ---------- shared motion ---------- */
  function sharedMotion() {
    gsap.to('.progress i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    // closing marquee reacts to scroll velocity
    const outro = { el: $('.outro-mq'), x: 0 };
    if (outro.el) gsap.ticker.add((t, dt) => {
      const v = lenis ? lenis.velocity : 0;
      const oh = outro.el.scrollWidth / 2;
      if (!oh) return;
      outro.x -= 0.06 * dt * (1 + Math.min(Math.abs(v), 60) * 0.12);
      if (outro.x <= -oh) outro.x += oh;
      outro.el.style.transform = `translate3d(${outro.x}px,0,0) skewX(${Math.max(-12, Math.min(12, -v * 0.4))}deg)`;
    });
    // split headings
    $$('.split').forEach((el) => {
      SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true, onSplit(self) {
        return gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      } });
    });
    ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: (b) => gsap.from(b, { y: 50, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' }) });
  }

  /* loader: the logo chevron opens as a window onto the page */
  const NOTCH = 0.36, RATIO = 1.55;
  function chevPts(cx, cy, W) { const H = W * RATIO; return [[cx - W / 2, cy - H / 2], [cx + W / 2, cy], [cx - W / 2, cy + H / 2], [cx - W / 2 + NOTCH * W, cy]]; }
  function loaderIntro() {
    return new Promise((resolve) => {
      const Ld = $('.loader'), n = $('.loader-n');
      const o = { v: 0 }, hole = { q: 0 };
      function openHole() {
        const w = innerWidth, h = innerHeight, W0 = 2, W1 = Math.max(w, h * 1.4) * 9;
        const W = W0 * Math.pow(W1 / W0, hole.q);
        const pts = chevPts(w / 2, h / 2, W);
        const d = `M0 0H${w}V${h}H0Z M` + pts.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join(' L') + 'Z';
        Ld.style.clipPath = `path(evenodd, "${d}")`;
      }
      const tl = gsap.timeline({ onComplete: () => { Ld.remove(); resolve(); } });
      tl.from('.loader-word span', { yPercent: 110, duration: 1, stagger: 0.1, ease: 'expo.out' })
        .from('.loader-row', { opacity: 0, duration: 0.6 }, 0.2)
        .to(o, { v: 8, duration: 1.5, ease: 'power3.inOut', onUpdate: () => { n.textContent = 'W' + String(Math.round(o.v)).padStart(2, '0'); } }, 0.1)
        .to('.loader-line i', { scaleX: 1, duration: 1.5, ease: 'power3.inOut' }, 0.1)
        .to('.loader-word span', { yPercent: -110, duration: 0.7, stagger: 0.05, ease: 'expo.in' }, 1.6)
        .to('.loader-row', { opacity: 0, duration: 0.3 }, 1.7)
        .add(() => { document.body.classList.remove('is-loading'); pageIntro(); }, 1.95)
        .to(hole, { q: 1, duration: 1.5, ease: 'power3.in', onUpdate: openHole }, 1.85);
    });
  }
  function pageIntro() {
    const tl = gsap.timeline();
    tl.from('.hd-bar > *', { y: -20, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.3);
    if (PAGE.intro) PAGE.intro(XT, tl);
    return tl;
  }

  async function start() {
    if (PAGE.init) PAGE.init(XT);
    bindMagnets(document);
    if (!HAS_GSAP || RM) {
      document.body.classList.remove('is-loading');
      const l = $('.loader'); if (l) l.remove();
      finalCounters();
      if (PAGE.still) PAGE.still(XT);
      return;
    }
    await Promise.race([Promise.all(['200 1em Outfit', '300 1em Outfit', '400 1em Outfit', '400 1em "Hanken Grotesk"', '500 1em "Hanken Grotesk"', '600 1em "Hanken Grotesk"', '700 1em "Hanken Grotesk"', '400 1em "IBM Plex Mono"', '500 1em "IBM Plex Mono"'].map((f) => document.fonts.load(f).catch(() => 0))).then(() => document.fonts.ready), new Promise((r) => setTimeout(r, 2500))]);
    sharedMotion();
    if (PAGE.motion) PAGE.motion(XT);
    const skip = location.hash && location.hash.length > 1 && $(location.hash);
    if (skip) {
      $('.loader').remove(); document.body.classList.remove('is-loading');
      pageIntro().progress(1);
      lenis && lenis.start();
      ScrollTrigger.refresh();
      goTo(location.hash);
      return;
    }
    scrollTo(0, 0);
    await loaderIntro();
    lenis && lenis.start();
    ScrollTrigger.refresh();
  }
  addEventListener('load', () => HAS_GSAP && ScrollTrigger.refresh());
  start();
}
