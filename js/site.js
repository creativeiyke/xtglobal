/* XTGlobal homepage prototype: interactions and motion.
   Plain script, no build step. GSAP 3.13 (ScrollTrigger, SplitText) and Lenis 1.3 are loaded before this file. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const X = 'https://xtglobal.com/';
  const HAS_GSAP = typeof gsap !== 'undefined';
  const root = document.documentElement;
  window.__xt = true;
  // always open at the header unless a section is named in the URL
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo(0, 0);
  if (RM) root.classList.add('reduce');

  /* ---------- content ---------- */
  const L = (t, slug) => ({ t, h: slug.startsWith('#') || slug.startsWith('https:') || slug.endsWith('.html') ? slug : X + slug + '/' });
  const GCC = 'gcc.html';
  const MENUS = {
    services: { intro: ['Services', 'Six lanes of work, one accountable delivery team across three offices.'], all: ['All services', X + 'digital-transformation/'], cols: [
      ['Engineering', [L('Modernization', 'modernization'), L('Digital Business Services', 'digital-business-services'), L('Mendix', 'rapid-application-development-with-mendix'), L('Oracle APEX', 'oracle-apex'), L('Power Apps', 'microsoft-power-apps'), L('Quality Engineering', 'quality-assurance')]],
      ['Managed services', [L('Hybrid Managed IT', 'hybrid-managed-it-services'), L('Cloud and Infrastructure', 'cloud-and-infrastructure'), L('Oracle Cloud', 'oracle-cloud'), L('Oracle Managed Services', 'oracle-support-services'), L('Oracle Migrations', 'oracle-data-migrations')]],
      ['Data and AI', [L('Enterprise AI', 'enterprise-ai-solutions'), L('Transformative AI', 'transformative-ai'), L('Data Engineering', 'data-engineering'), L('Databricks and Fabric', 'azure-databricks-fabric-solutions'), L('Power BI', 'microsoft-power-bi'), L('Process Automation', 'robotic-process-automation')]],
      ['Engagement models', [L('GCC-as-a-Service', GCC), L('On-Demand Talent', 'on-demand-talent-solutions'), L('Statement of Work', 'statement-of-work-sow'), L('Digital Transformation', 'digital-transformation')]]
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

  const CLIENTS = [
    [['verizon', 35, 'Verizon'], ['marriott', 41, 'Marriott'], ['cinemark', 19, 'Cinemark'], ['frontier', 47, 'Frontier'], ['hartehanks', 58, 'Harte Hanks'], ['sinclair', 35, 'Sinclair'], ['torani', 52, 'Torani'], ['masergy', 55, 'Masergy']],
    [['nch', 41, 'NCH'], ['coachnet', 40, 'Coach-Net'], ['demdaco', 36, 'Demdaco'], ['cbsrentals', 55, 'CBS Rentals'], ['capps', 41, 'Capps'], ['npc', 53, 'NPC International'], ['etc', 35, 'ETC'], ['axis', 32, 'Axis Securities']]
  ];

  const ROLES = [
    { id: 'cio', t: 'a CIO', focus: 'Scale, tenure and certifications first.', next: 'Get the Two-Page Capability Brief', href: '#credentials' },
    { id: 'eval', t: 'a vendor evaluator', focus: 'Delivery models, security posture and proof.', next: 'Request the Security Pack', href: '#credentials' },
    { id: 'inv', t: 'an investor', focus: 'Results, governance and disclosures.', next: 'Go to Investor Relations', href: '#investors' }
  ];
  const INDS = [
    { id: 'all', t: 'any industry' },
    { id: 'bfsi', t: 'banking', phrase: 'banking, financial services and insurance' },
    { id: 'hls', t: 'healthcare', phrase: 'healthcare and life sciences' },
    { id: 'ttl', t: 'transport', phrase: 'toll, transportation and logistics' },
    { id: 'tc', t: 'technology', phrase: 'technology and communications' }
  ];

  const LANES = [
    { n: '01', t: 'Application & Product Engineering', short: 'Engineering', d: 'Modernization, low-code platforms and quality engineering.', model: 'Project or dedicated team', long: 'We modernize legacy applications and build new products on proven platforms, with quality engineering built in from the first sprint.', m: '200+', ml: 'programs delivered across our history', href: X + 'modernization/', subs: [L('Modernization', 'modernization'), L('Digital Business Services', 'digital-business-services'), L('Mendix', 'rapid-application-development-with-mendix'), L('Oracle APEX', 'oracle-apex'), L('Power Apps', 'microsoft-power-apps'), L('Quality Engineering', 'quality-assurance')] },
    { n: '02', t: 'Managed Services & IT Operations', short: 'Managed Services', d: 'Hybrid managed IT, cloud and Oracle, run to agreed service levels.', model: 'Managed service, SLA based', long: 'We run your infrastructure, cloud and Oracle estate around the clock from three time zones, against service levels we report on openly.', m: '24×7', ml: 'cover from Plano and two Indian campuses', href: X + 'hybrid-managed-it-services/', subs: [L('Hybrid Managed IT', 'hybrid-managed-it-services'), L('Cloud and Infrastructure', 'cloud-and-infrastructure'), L('Cloud Enablement', 'cloud-enablement'), L('Oracle Cloud', 'oracle-cloud'), L('Oracle Managed Services', 'oracle-support-services'), L('Oracle Migrations', 'oracle-data-migrations')] },
    { n: '03', t: 'Data & Applied AI', short: 'Data and AI', d: 'Enterprise AI, data engineering, analytics and automation.', model: 'Project or managed service', long: 'We build the data platforms AI depends on, then put AI and automation to work on real processes, from document handling to IT service desks.', m: '5×', ml: 'service desk productivity for one MedTech client', href: X + 'enterprise-ai-solutions/', subs: [L('Enterprise AI', 'enterprise-ai-solutions'), L('Transformative AI', 'transformative-ai'), L('Data Engineering', 'data-engineering'), L('Databricks and Fabric', 'azure-databricks-fabric-solutions'), L('Power BI', 'microsoft-power-bi'), L('Process Automation', 'robotic-process-automation')] },
    { n: '04', t: 'GCC-as-a-Service', short: 'GCC-as-a-Service', d: 'A dedicated capability center, built and run for one client.', model: 'Build, operate, transfer', long: 'Your own team inside campuses we own, live in six to eight weeks, with the option to take it over when you are ready.', m: '6,000+', ml: 'seats across our owned campuses', href: GCC, subs: [L('Innovation pods', GCC), L('Operational pods', GCC), L('Hybrid pods', GCC), L('Build, operate, transfer', GCC), L('Facility visits', '#contact'), L('Finance and accounting ops', 'finance-and-accounting-outsourcing')] },
    { n: '05', t: 'Staffing & On-Demand Talent', short: 'Staffing', d: 'Qualified professionals and on-demand teams, ready to deploy.', model: 'Time and materials', long: 'Vetted engineers, analysts and consultants who join your teams quickly and work your way, onshore or offshore.', m: '700+', ml: 'qualified professionals', href: X + 'on-demand-talent-solutions/', subs: [L('On-Demand Talent', 'on-demand-talent-solutions'), L('Staff augmentation', 'on-demand-talent-solutions'), L('Oracle specialists', 'oracle-support-services'), L('Data specialists', 'data-engineering')] },
    { n: '06', t: 'Statement of Work Services', short: 'SoW Services', d: 'Outcome-based delivery against a defined statement of work.', model: 'Fixed scope, fixed outcome', long: 'A defined outcome, a fixed scope and one accountable owner. You buy the result rather than the hours.', m: '25+', ml: 'years of delivering to contract', href: X + 'statement-of-work-sow/', subs: [L('Statement of Work', 'statement-of-work-sow'), L('Digital Transformation', 'digital-transformation'), L('Finance Transformation', 'finance-and-accounting-outsourcing')] }
  ];

  const PODS = {
    Innovation: { b: 'Build new products and platforms', roles: ['Product engineers', 'Architects', 'QA engineers', 'UX designers', 'Data engineers', 'Delivery lead'] },
    Operational: { b: 'Run systems and services to SLA', roles: ['Service desk', 'Ops engineers', 'Cloud admins', 'QA analysts', 'SLA manager', 'Process leads'] },
    Hybrid: { b: 'Build and run in one team', roles: ['Engineers', 'Operations', 'QA', 'Data', 'Architects', 'Delivery lead'] }
  };
  const SUPPORT = ['Facilities', 'Security ops', 'Network', 'HR and payroll', 'Compliance', 'IT helpdesk'];

  const CERTS = [
    ['ISO 27001', 'Information security', 'Your data and systems are handled under an audited security management system.'],
    ['SSAE 18', 'Service controls', 'Independent SOC reporting on the controls behind every managed service.'],
    ['HIPAA', 'Health data', 'Teams trained and set up to work with protected health information.'],
    ['CMMI', 'DEV / ML3', 'A defined, measured way of building software, the same on every project.'],
    ['NMSDC', 'MBE certified', 'A certified minority business enterprise for supplier diversity programs.'],
    ['Microsoft', 'Partner', 'Cloud, data and Power Platform work backed by Microsoft partnership.'],
    ['Oracle', 'Gold Partner', 'Oracle Cloud, APEX and managed services from a long-standing partner.']
  ];
  const STEPS = [
    ['01', 'Assess', 'We map your systems, risks and goals before proposing a model.'],
    ['02', 'Mobilize', 'Teams, environments and controls stood up against a fixed plan.'],
    ['03', 'Deliver', 'One backlog and one owner across three offices.'],
    ['04', 'Run and Improve', 'Service levels reported openly and improved every quarter.']
  ];
  const QA = [
    { q: 'How fast can you stand up a GCC?', a: 'We take a dedicated capability center from signature to running in six to eight weeks. You choose an Innovation, Operational or Hybrid pod; we build the team, run the infrastructure and hand you the controls.', src: [['GCC-as-a-Service', GCC], ['Pod configurator', GCC]] },
    { q: 'Which certifications do you hold?', a: 'XTGlobal holds ISO 27001 and SSAE 18, works to HIPAA requirements, is appraised at CMMI DEV/ML3, is NMSDC MBE certified, and partners with Microsoft and Oracle.', src: [['Certifications', '#credentials'], ['Accomplishments', X + 'accreditation-certifications/']] },
    { q: 'Where are your delivery teams?', a: 'Our headquarters is in Plano, Texas, with delivery campuses we own in Visakhapatnam and Hyderabad. More than 700 qualified professionals work across the three, so work keeps moving across time zones.', src: [['Three offices', '#contact'], ['Follow the sun', '#credentials']] }
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const linkAttrs = (h) => (h.startsWith('#') ? '' : /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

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
  const hdH = () => ($('#hd').classList.contains('solid') ? 80 : 96);
  const goTo = (hash) => {
    const el = hash === '#top' ? document.body : $(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(hash === '#top' ? 0 : el, { offset: hash === '#top' ? 0 : -70, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href');
    if (h.length < 2) return;
    e.preventDefault();
    closeMenu(); closeMob();
    goTo(h);
  });
  $$('.js-top').forEach((b) => b.addEventListener('click', () => goTo('#top')));

  /* ---------- header, mega menu, mobile nav ---------- */
  const hd = $('#hd'), mega = $('.mega'), megaCols = $('.mega-cols'), megaFoot = $('.mega-foot');
  let menuOpen = null, menuTimer;
  function renderMega(k) {
    const m = MENUS[k];
    megaCols.innerHTML = `<div class="mega-intro"><h3>${esc(m.intro[0])}</h3><p>${esc(m.intro[1])}</p></div>` + m.cols.map(([h, links]) =>
      `<div><div class="gl">${esc(h)}</div>${links.map((l) => `<a class="ml" href="${l.h}"${linkAttrs(l.h)}><span>${esc(l.t)}</span><i aria-hidden="true">${l.h.startsWith('#') ? '→' : '↗'}</i></a>`).join('')}</div>`).join('');
    megaFoot.innerHTML = `<a class="mf" href="${m.all[1]}"${linkAttrs(m.all[1])}>${esc(m.all[0])} <span aria-hidden="true">→</span></a><a class="mf" href="${GCC}" target="_top" style="color:#1b5e9b">Flagship: GCC-as-a-Service <span aria-hidden="true">→</span></a>`;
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
    .replace('<details><summary>Products', '<a class="mnav-l" href="' + GCC + '" target="_top">GCC-as-a-Service</a><details><summary>Products') + '<a class="btn bs" href="#contact">Talk to Us <span aria-hidden="true">↗</span></a>';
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

  /* ---------- clients marquee ---------- */
  $$('.mq').forEach((row, i) => {
    const imgs = CLIENTS[i].map(([f, h, n]) => `<img src="img/clients/${f}.png" alt="${esc(n)}" style="height:${h}px" loading="eager">`).join('');
    row.innerHTML = imgs + imgs;
  });

  /* ---------- Vector questions ---------- */
  $$('.js-qs').forEach((box) => { box.innerHTML = QA.map((x, i) => `<button type="button" class="vq" data-q="${i}"><span>${esc(x.q)}</span><span class="qa" aria-hidden="true">→</span></button>`).join(''); });

  /* ---------- personaliser ---------- */
  const st = { role: 'cio', ind: 'all' };
  const sepList = (n, i) => (i < n - 2 ? ' / ' : i === n - 2 ? ' or ' : '');
  function renderOpts() {
    const draw = (list, key) => list.map((r, i) => `<button type="button" class="opt${st[key] === r.id ? ' on' : ''}" aria-pressed="${st[key] === r.id}" data-k="${key}" data-v="${r.id}">${esc(r.t)}</button><span class="sep">${sepList(list.length, i)}</span>`).join('');
    $('.opts[data-group="role"]').innerHTML = draw(ROLES, 'role');
    $('.opts[data-group="ind"]').innerHTML = draw(INDS, 'ind');
    const rd = ROLES.find((r) => r.id === st.role), cur = INDS.find((x) => x.id === st.ind);
    $('.iam-txt b').textContent = rd.focus;
    $('.iam-txt span').textContent = st.ind === 'all' ? 'Pick an industry and the matching work is picked out below.' : 'Our ' + cur.phrase + ' work is picked out in Industries below.';
    $('.iam-next').textContent = rd.next;
    $('.iam-btn').setAttribute('href', rd.href);
    $$('.bx').forEach((b) => b.classList.toggle('sel', b.dataset.ind === st.ind));
  }
  renderOpts();
  $('.iam').addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (!b) return;
    st[b.dataset.k] = b.dataset.v;
    renderOpts();
    if (HAS_GSAP && !RM) gsap.fromTo('.iam-txt, .iam-btn', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'expo.out' });
  });

  /* ---------- service lanes ---------- */
  let lane = 0, laneTimer = null, laneHover = false, laneVisible = false;
  const laneList = $('.lane-list'), lanePnl = $('.lane-pnl');
  laneList.innerHTML = '<div class="lab" style="display:grid;grid-template-columns:72px minmax(0,1fr);gap:28px;padding-bottom:14px;font-size:13px"><span></span><span>Service lane</span></div>' +
    LANES.map((l, i) => `<button type="button" role="tab" class="lr" data-i="${i}" aria-selected="false"><span class="ln">${l.n}</span><span class="lt">${esc(l.t)}</span><span class="ld">${esc(l.d)}</span></button>`).join('');
  function setLane(i, user) {
    lane = i;
    const l = LANES[i];
    $$('.lr', laneList).forEach((b, j) => { const on = j === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('.lr', laneList).forEach((b) => { b.classList.remove('on'); void b.offsetWidth; });
    $$('.lr', laneList)[i].classList.add('on');
    lanePnl.innerHTML = `<div class="lane-ghost" aria-hidden="true">${l.n}</div>
      <div class="lab"><span style="color:#67ccf4">${l.n} / 06</span><span>${esc(l.model)}</span></div>
      <h3>${esc(l.t)}</h3><p class="lp">${esc(l.long)}</p>
      <div class="subs">${l.subs.map((s) => `<a href="${s.h}"${linkAttrs(s.h)}>${esc(s.t)} <span aria-hidden="true">${s.h.startsWith('#') ? '→' : '↗'}</span></a>`).join('')}</div>
      <div class="lane-f"><div><div class="lane-m">${esc(l.m)}</div><div class="lane-ml">${esc(l.ml)}</div></div><a href="${l.href}"${linkAttrs(l.href)} class="btn bs mag">Explore ${esc(l.short)} <span aria-hidden="true">${l.href.startsWith('#') ? '→' : '↗'}</span></a></div>`;
    if (HAS_GSAP && !RM) {
      gsap.fromTo(lanePnl.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out' });
      gsap.fromTo($('.lane-ghost', lanePnl), { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out' });
      gsap.fromTo($$('.subs a', lanePnl), { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.03, delay: 0.15, ease: 'power3.out' });
    }
    bindMagnets(lanePnl);
    if (user) { $('.lanes').classList.add('paused'); stopLaneAuto(); }
  }
  function stopLaneAuto() { clearInterval(laneTimer); laneTimer = null; }
  function startLaneAuto() {
    if (RM || laneTimer || $('.lanes').classList.contains('paused')) return;
    laneTimer = setInterval(() => { if (!laneHover && laneVisible) setLane((lane + 1) % LANES.length); }, 6000);
  }
  laneList.addEventListener('click', (e) => { const b = e.target.closest('.lr'); if (b) setLane(+b.dataset.i, true); });
  laneList.addEventListener('mouseover', (e) => { const b = e.target.closest('.lr'); if (b && FINE && +b.dataset.i !== lane) setLane(+b.dataset.i, true); });
  $('.lanes').addEventListener('mouseenter', () => { laneHover = true; });
  $('.lanes').addEventListener('mouseleave', () => { laneHover = false; });

  /* ---------- GCC configurator ---------- */
  const gs = { pod: 'Innovation', size: 25 };
  const ringNodes = $('.ring-nodes'), spokes = $('.ring-spokes');
  const pos = (r, a) => ({ x: 50 + r * Math.cos(a * Math.PI / 180), y: 50 + r * Math.sin(a * Math.PI / 180) });
  function renderRing(animate) {
    const inner = PODS[gs.pod].roles.map((t, i) => ({ t, s: false, ...pos(27, -90 + i * 60) }));
    const outer = SUPPORT.map((t, i) => ({ t, s: true, ...pos(44, -60 + i * 60) }));
    ringNodes.innerHTML = inner.concat(outer).map((n) => `<div class="nd${n.s ? ' s' : ''}" style="left:${n.x.toFixed(2)}%;top:${n.y.toFixed(2)}%"><i></i><span>${esc(n.t)}</span></div>`).join('');
    spokes.innerHTML = inner.map((n) => `<line x1="50" y1="50" x2="${n.x.toFixed(2)}" y2="${n.y.toFixed(2)}"/>`).join('');
    $('.ring-pod').textContent = gs.pod;
    $('.ring-size').textContent = (gs.size === 100 ? '100+' : gs.size) + ' people';
    if (animate && HAS_GSAP && !RM) {
      const ins = $$('.nd:not(.s)', ringNodes);
      gsap.fromTo(ins, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'back.out(2)' });
      gsap.fromTo($$('line', spokes), { attr: { x2: 50, y2: 50 } }, { attr: (i) => ({ x2: inner[i].x, y2: inner[i].y }), duration: 0.8, stagger: 0.05, ease: 'expo.out' });
      gsap.fromTo('.ring-core', { scale: 0.85 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1,.5)', xPercent: -50, yPercent: -50, x: 0, y: 0 });
    }
  }
  function renderPods() {
    $('.pods').innerHTML = Object.keys(PODS).map((t, i) => `<button type="button" class="pm${gs.pod === t ? ' on' : ''}" aria-pressed="${gs.pod === t}" data-pod="${t}"><span class="lab" style="font-size:13px">0${i + 1}</span><span><span class="pt">${t}</span><br><span class="pb">${esc(PODS[t].b)}</span></span><span class="pd"></span></button>`).join('');
    $('.sizes').innerHTML = [10, 25, 50, 100].map((n) => `<button type="button" class="sz${gs.size === n ? ' on' : ''}" aria-pressed="${gs.size === n}" data-size="${n}">${n === 100 ? '100+' : n}</button>`).join('');
  }
  const weeksFor = (s) => (s >= 100 ? 8 : s >= 50 ? 7 : 6);
  const PHASES = ['Scope', 'Seats', 'Network', 'Hire', 'Hire', 'Onboard', 'Onboard', 'Live'];
  function renderWeeks(animate) {
    const w = weeksFor(gs.size), el = $('.wk');
    const ph = w === 6 ? ['Scope', 'Seats', 'Hire', 'Hire', 'Onboard', 'Live'] : w === 7 ? ['Scope', 'Seats', 'Network', 'Hire', 'Hire', 'Onboard', 'Live'] : PHASES;
    $('.gcc-tl').style.gridTemplateColumns = `repeat(${w},minmax(0,1fr))`;
    $('.gcc-tl').innerHTML = `<div class="gtl-l"><span>Week 1</span><span>Go live, week ${w}</span></div>` + ph.map((p) => `<div><i></i><span>${p}</span></div>`).join('');
    if (HAS_GSAP && !RM && animate) {
      const o = { v: +el.textContent };
      gsap.to(o, { v: w, duration: 0.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); } });
      gsap.to($$('.gcc-tl i'), { scaleX: 1, duration: 0.35, stagger: 0.09, ease: 'power2.inOut', onComplete() { this.targets().forEach((t) => t.parentNode.classList.add('f')); } });
    } else {
      el.textContent = w;
      $$('.gcc-tl i').forEach((t) => { t.style.transform = 'scaleX(1)'; t.parentNode.classList.add('f'); });
    }
  }
  renderPods(); renderRing(false); renderWeeks(false);
  $('.gcc-copy').addEventListener('click', (e) => {
    const p = e.target.closest('[data-pod]'), s = e.target.closest('[data-size]');
    if (p) { gs.pod = p.dataset.pod; renderPods(); renderRing(true); }
    if (s) { gs.size = +s.dataset.size; renderPods(); renderRing(false); renderWeeks(true); }
  });
  ringNodes.addEventListener('mouseover', (e) => { const n = e.target.closest('.nd'); $$('.nd', ringNodes).forEach((x) => x.classList.toggle('hot', x === n)); });

  /* ---------- Circulus calculator + flow ---------- */
  let inv = 5000;
  const rng = $('#vol'), hoursEl = $('.hours');
  const VOLS = [1000, 5000, 10000, 25000];
  function renderVols() { $('.vols').innerHTML = VOLS.map((n) => `<button type="button" class="sz${inv === n ? ' on' : ''}" aria-pressed="${inv === n}" data-v="${n}">${fmt(n)}</button>`).join(''); }
  function setInv(n, from) {
    inv = n; renderVols();
    if (from !== 'range') rng.value = n;
    rng.style.setProperty('--p', ((n - rng.min) / (rng.max - rng.min) * 100) + '%');
    const target = n * 8 / 60;
    if (HAS_GSAP && !RM) { const o = { v: parseFloat(hoursEl.textContent.replace(/,/g, '')) || 0 }; gsap.to(o, { v: target, duration: 0.8, ease: 'expo.out', overwrite: true, onUpdate: () => { hoursEl.textContent = fmt(o.v); } }); }
    else hoursEl.textContent = fmt(target);
    if (flowTl) flowTl.forEach((t) => t.timeScale(0.6 + Math.min(n, 30000) / 30000 * 2.4));
  }
  $('.vols').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) setInv(+b.dataset.v); });
  rng.addEventListener('input', () => setInv(+rng.value, 'range'));
  let flowTl = null, processed = 0;
  function buildFlow() {
    const ys = [90, 160, 230, 300, 125, 265, 370, 200];
    const a = $('.flow-a'), b = $('.flow-b');
    a.innerHTML = ys.map((y) => `<div class="doc" style="top:${y}px"><i></i><i></i><i></i></div>`).join('');
    b.innerHTML = ys.map((y) => `<div class="doc" style="top:${y}px"><svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" fill="none" stroke="#071528" stroke-width="2.4"><path d="M1 7l5 5L17 1"/></svg></div>`).join('');
    if (!HAS_GSAP || RM) return;
    const fc = $('.fc');
    flowTl = ys.map((y, i) => {
      const da = a.children[i], db = b.children[i];
      const tl = gsap.timeline({ repeat: -1, delay: i * 0.75 });
      tl.fromTo([da, db], { x: -50 }, { x: () => $('.flow').clientWidth + 50, duration: 6, ease: 'none' })
        .call(() => { processed += Math.round(inv / 400); fc.textContent = fmt(processed); }, null, 3);
      return tl;
    });
  }
  renderVols(); buildFlow(); setInv(5000);

  /* ---------- certifications, steps ---------- */
  $('.certs').innerHTML = CERTS.map(([a, b, c]) => `<div class="cr"><span><span class="cn">${esc(a)}</span></span><b>${esc(b)}</b><span>${esc(c)}</span></div>`).join('');
  $('.steps').innerHTML = STEPS.map(([n, t, b]) => `<div class="st"><span class="lab" style="font-size:13px">${n}</span><h3>${esc(t)}</h3><p>${esc(b)}</p></div>`).join('');

  /* ---------- follow the sun + office clocks ---------- */
  function offset(tz, d) {
    const p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).forEach((x) => { p[x.type] = x.value; });
    return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - d.getTime()) / 60000);
  }
  let sunDrawn = false;
  function renderSun() {
    const d = new Date(), you = -d.getTimezoneOffset(), youMin = d.getHours() * 60 + d.getMinutes();
    const cities = [
      { n: 'Plano, Texas', tz: 'America/Chicago', fill: '#1b5e9b' },
      { n: 'Visakhapatnam', tz: 'Asia/Kolkata', fill: '#1e9bd7' },
      { n: 'Hyderabad', tz: 'Asia/Kolkata', fill: '#67ccf4' }
    ].map((c) => {
      const off = offset(c.tz, d), start = (((540 - off + you) % 1440) + 1440) % 1440;
      const segs = start + 540 <= 1440 ? [[start, 540]] : [[start, 1440 - start], [0, start + 540 - 1440]];
      const local = (((d.getUTCHours() * 60 + d.getUTCMinutes() + off) % 1440) + 1440) % 1440;
      const wd = new Intl.DateTimeFormat('en-US', { timeZone: c.tz, weekday: 'short' }).format(d);
      const working = local >= 540 && local < 1080 && wd !== 'Sat' && wd !== 'Sun';
      return { ...c, segs, working, time: new Intl.DateTimeFormat('en-US', { timeZone: c.tz, hour: 'numeric', minute: '2-digit' }).format(d) };
    });
    $('.sun-you').textContent = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    $('.sun-rows').innerHTML = cities.map((c) => `<div class="sunr"><div><b>${esc(c.n)}</b><small><code>${esc(c.time)}</code> · ${c.working ? '<span class="live"></span>Working now' : 'Off shift, on call'}</small></div><div class="trk">${c.segs.map(([l, w]) => `<div class="bar" style="left:${(l / 14.4).toFixed(2)}%;width:${(w / 14.4).toFixed(2)}%;background:${c.fill}${sunDrawn || RM || !HAS_GSAP ? '' : ';transform:scaleX(0)'}"></div>`).join('')}<div class="now" style="left:${(youMin / 14.4).toFixed(2)}%"></div></div></div>`).join('');
    $('.sun-note').textContent = cities.some((c) => c.working) ? 'At least one XTGlobal office is working right now. When India closes its day, Plano opens, so your backlog keeps moving overnight.' : 'All three offices are between shifts, with on-call support covering every client. The next team starts within hours.';
    $$('.of-c').forEach((el) => {
      const t = new Intl.DateTimeFormat('en-US', { timeZone: el.dataset.tz, hour: 'numeric', minute: '2-digit', weekday: 'short' }).format(d);
      el.textContent = 'Local time ' + t;
    });
  }
  renderSun();
  setInterval(renderSun, 30000);

  /* ---------- contact tabs + form ---------- */
  const tabs = $$('.tb'), ink = $('.tab-ink');
  function moveInk() { const on = $('.tb.on'); ink.style.width = on.offsetWidth + 'px'; ink.style.transform = `translateX(${on.offsetLeft - 4}px)`; }
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    moveInk();
    const p = $('#' + t.getAttribute('aria-controls'));
    if (HAS_GSAP && !RM) gsap.from(p.children, { y: 16, opacity: 0, stagger: 0.05, duration: 0.5, ease: 'expo.out' });
    ScrollTrigger && ScrollTrigger.refresh();
  }));
  moveInk(); addEventListener('resize', moveInk);
  const form = $('.form'), sent = $('.sent');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#f-name'), email = $('#f-email'), err = $('.ferr');
    const bad = [];
    [name, email].forEach((f) => f.parentNode.classList.remove('bad'));
    if (!name.value.trim()) bad.push([name, 'your name']);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) bad.push([email, 'a valid work email']);
    if (bad.length) {
      bad.forEach(([f]) => f.parentNode.classList.add('bad'));
      err.textContent = 'Please add ' + bad.map((b) => b[1]).join(' and ') + '.';
      if (HAS_GSAP && !RM) gsap.fromTo(bad.map((b) => b[0].parentNode), { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.3)' });
      bad[0][0].focus();
      return;
    }
    err.textContent = '';
    form.hidden = true; sent.hidden = false;
    if (HAS_GSAP && !RM) {
      gsap.to('.sent circle', { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' });
      gsap.to('.sent path', { strokeDashoffset: 0, duration: 0.5, delay: 0.6, ease: 'power2.out' });
      gsap.from($$('.sent > *:not(svg)'), { y: 16, opacity: 0, stagger: 0.08, delay: 0.3, duration: 0.6, ease: 'expo.out' });
    } else $$('.sent circle, .sent path').forEach((p) => { p.style.strokeDashoffset = 0; });
  });
  $('.js-again').addEventListener('click', () => { form.reset(); sent.hidden = true; form.hidden = false; $$('.sent circle, .sent path').forEach((p) => { p.style.strokeDashoffset = ''; }); });

  /* ---------- Vector assistant ---------- */
  const pn = $('.pn'), pnb = $('.pn-b'), dock = $('.dock');
  let typing = null, waitT = null;
  // on phones, step the floating button aside while the In Focus arrows sit underneath it, so they can be tapped
  (function dockClear() {
    const nav = $('.hcard-nav');
    if (!nav || !dock) return;
    let queued = false;
    function check() {
      queued = false;
      const n = nav.getBoundingClientRect(), d = dock.getBoundingClientRect();
      const small = innerWidth <= 820 && pn.hidden;
      const hit = small && n.bottom > d.top - 8 && n.top < d.bottom + 8 && n.right > d.left - 8 && n.left < d.right + 8;
      dock.classList.toggle('dock-off', hit);
    }
    const q = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
    addEventListener('scroll', q, { passive: true });
    addEventListener('resize', q);
    setInterval(check, 600);
    check();
  })();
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
    pnb.innerHTML = `<div class="me">${esc(x.q)}</div><div class="ans" aria-label="Vector is preparing an answer"><div class="sk" style="width:92%"></div><div class="sk" style="width:76%;margin-top:8px"></div><div class="sk" style="width:86%;margin-top:8px"></div><div class="lab" style="font-size:12px;margin-top:12px">Reading 3 pages</div></div>`;
    think(true);
    waitT = setTimeout(() => {
      const ans = $('.ans', pnb);
      ans.removeAttribute('aria-label');
      ans.innerHTML = '<p class="caret"></p>';
      const p = $('p', ans);
      let k = 0;
      const done = () => {
        clearInterval(typing); p.classList.remove('caret'); p.textContent = x.a; think(false);
        ans.insertAdjacentHTML('beforeend', `<div class="src" style="margin-top:12px">${x.src.map(([t, h], j) => `<a href="${h}"${linkAttrs(h)}><i>${j + 1}</i>${esc(t)}</a>`).join('')}</div><div class="disc" style="margin-top:12px">Machine-generated from our published pages. Check the sources before relying on it.</div><div class="pn-acts" style="margin-top:12px"><a href="#contact">Talk to a Person</a><button type="button" class="qb js-reset" style="width:auto">Ask Something Else</button></div>`);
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
    if (e.target.closest('.pn-x')) closePanel();
    if (e.target.closest('.pn a[href^="#"]')) closePanel();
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
      const hot = e.target.closest('a, button, input, select, textarea, label');
      cur.classList.toggle('label', !!lab);
      lbl.textContent = lab ? lab.dataset.cursor : '';
      cur.classList.toggle('hover', !!hot && !lab);
    });
    document.addEventListener('mouseleave', () => gsap.to(cur, { opacity: 0, duration: 0.2 }));
    document.addEventListener('mouseenter', () => gsap.to(cur, { opacity: 1, duration: 0.2 }));
  }
  bindMagnets(document);

  /* ---------- motion ---------- */
  function counter(el, delay = 0) {
    const to = +el.dataset.to, o = { v: 0 };
    return gsap.to(o, { v: to, duration: to > 100 ? 2 : 1.6, delay, ease: 'expo.out', onUpdate: () => { el.textContent = to >= 1000 ? fmt(o.v) : Math.round(o.v); } });
  }
  function finalCounters() { $$('.cnt').forEach((el) => { const to = +el.dataset.to; el.textContent = to >= 1000 ? fmt(to) : to; }); }

  /* chevron geometry, taken from the logo mark: tip on the right, notch on the left */
  const NOTCH = 0.36, RATIO = 1.55;
  function chevPts(cx, cy, W) {
    const H = W * RATIO;
    return [[cx - W / 2, cy - H / 2], [cx + W / 2, cy], [cx - W / 2, cy + H / 2], [cx - W / 2 + NOTCH * W, cy]];
  }
  const ptsStr = (pts) => pts.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join(',');
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = (t) => Math.max(0, Math.min(1, t));

  function chevronReveal() {
    const stage = $('.chev-stage'), win = $('.chev-win'), svg = $('.chev-facets');
    const f1 = $('.cf1', svg), f2 = $('.cf2', svg);
    const pre = $('.chev-pre'), tint = $('.chev-tint'), img = $('.chev-win img');
    const inner = $$('.chev-in > *');
    const tiles = $$('.chev-tile');
    const sm = (t) => t * t * (3 - 2 * t);
    gsap.set(inner, { opacity: 0, y: 40 });
    let countersRun = false, entry = 0, raw = 0;
    // r is the raw pin progress. Phases: industry tiles carried over from the gallery fold into
    // the chevron (0 to 0.22), the line is read (to 0.4), then the chevron opens onto the campus.
    function draw(r) {
      const w = stage.clientWidth, h = stage.clientHeight, mob = w < 821;
      const cx0 = w * (mob ? 0.5 : 0.74), cy0 = h * (mob ? 0.68 : 0.5);
      // tiles: arrive as a strip still sliding left, like the gallery above, then gather into the chevron
      const tw = mob ? w * 0.4 : Math.max(220, Math.min(w * 0.22, 360)), th = tw * 1.3, gap = mob ? 12 : 20;
      const ent = sm(entry);
      const rowX = lerp(w * 0.98, mob ? w * 0.06 : w * 0.3, ent), rowY = h * (mob ? 0.64 : 0.56) - th / 2;
      tiles.forEach((t, i) => {
        const ci = sm(clamp01((r - i * 0.02) / 0.13));
        const x0 = rowX + i * (tw + gap) + tw / 2, y0 = rowY + th / 2;
        const x = lerp(x0, cx0, ci) - tw / 2, y = lerp(y0, cy0, ci) - th / 2;
        t.style.width = tw + 'px'; t.style.height = th + 'px';
        t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(ci * (i - 1.5) * 6).toFixed(2)}deg) scale(${lerp(1, 0.14, ci).toFixed(3)})`;
        t.style.opacity = (1 - clamp01((ci - 0.55) / 0.45)).toFixed(3);
      });
      // the chevron forms where the tiles meet
      const grow = sm(clamp01((r - 0.06) / 0.1));
      const p = clamp01((r - 0.2) / 0.8);
      const W0 = Math.min(w, h) * (mob ? 0.22 : 0.16) * Math.max(0.001, grow), W1 = Math.max(w, h * 1.4) * 9;
      const g = clamp01(p / 0.72);
      const e = g * g * (3 - 2 * g);
      const W = W0 * Math.pow(W1 / Math.max(W0, 0.01), e);
      const cx = lerp(cx0, w * 0.5, e), cy = lerp(cy0, h * 0.5, e);
      const pts = chevPts(cx, cy, W);
      win.style.clipPath = 'polygon(' + pts.map(([x, y]) => x.toFixed(1) + 'px ' + y.toFixed(1) + 'px').join(',') + ')';
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const [A, B, C, D] = pts;
      f1.setAttribute('points', ptsStr([A, B, D]));
      f2.setAttribute('points', ptsStr([D, B, C]));
      svg.style.opacity = grow * (1 - clamp01((p - 0.06) / 0.2));
      tint.style.opacity = 1 - clamp01((p - 0.04) / 0.22);
      // the campus rushes towards the viewer as the window opens, so it reads as moving forward
      img.style.transform = `scale(${lerp(1.7, 1, sm(clamp01(p / 0.8)))})`;
      img.style.filter = `blur(${((1 - clamp01(p / 0.5)) * 6).toFixed(2)}px)`;
      // the line rises in as the tiles gather, stays sharp, then blurs away as the chevron opens
      const pin = sm(clamp01((r - 0.04) / 0.12)), pout = clamp01(p / 0.24), pb = clamp01(p / 0.22);
      pre.style.opacity = pin * (1 - pout);
      pre.style.filter = `blur(${pb * 10}px)`;
      pre.style.transform = `translate(${-pb * 60}px,${(1 - pin) * 36}px) scale(${(1 + pb * 0.18).toFixed(3)})`;
      const ti = clamp01((p - 0.4) / 0.26);
      inner.forEach((el, i) => { const t = clamp01(ti * 1.6 - i * 0.12); el.style.opacity = t; el.style.transform = `translateY(${(1 - t) * 40}px)`; });
      if (ti > 0.4 && !countersRun) { countersRun = true; $$('.cnt2').forEach((el) => { const to = +el.dataset.to, o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: 'expo.out', onUpdate: () => { el.textContent = fmt(o.v); } }); }); }
    }
    draw(0);
    ScrollTrigger.create({ trigger: stage, start: 'top bottom', end: 'top top', scrub: true, onUpdate: (s) => { entry = s.progress; draw(raw); }, onRefresh: (s) => { entry = s.progress; draw(raw); } });
    ScrollTrigger.create({ trigger: stage, start: 'top top', end: () => '+=' + Math.round(innerHeight * 1.6), pin: true, scrub: true, onUpdate: (s) => { raw = s.progress; draw(raw); }, onRefresh: (s) => { raw = s.progress; draw(raw); } });
    // gentle idle pulse on the small chevron so it invites the scroll
    gsap.fromTo(svg, { scale: 1 }, { scale: 1.04, transformOrigin: '74% 50%', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  function motion() {
    const mm = gsap.matchMedia();

    // scroll progress
    gsap.to('.progress i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    // hero parallax
    gsap.to('.hero-media img', { yPercent: 14, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-in', { y: -120, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
    if (FINE) {
      const hm = $('.hero-media'), mx = gsap.quickTo(hm, 'x', { duration: 1.2, ease: 'power3.out' }), my = gsap.quickTo(hm, 'y', { duration: 1.2, ease: 'power3.out' });
      gsap.set(hm, { scale: 1.04 });
      $('.hero').addEventListener('mousemove', (e) => { mx((e.clientX / innerWidth - 0.5) * -24); my((e.clientY / innerHeight - 0.5) * -16); });
    }

    // marquees react to scroll velocity
    const rows = $$('.mq').map((el) => ({ el, x: 0, dir: +el.dataset.dir }));
    const outro = { el: $('.outro-mq'), x: 0, dir: -1 };
    let vel = 0;
    gsap.ticker.add((t, dt) => {
      const v = lenis ? lenis.velocity : 0;
      vel += (Math.abs(v) - vel) * 0.08;
      const boost = 1 + Math.min(vel, 60) * 0.12;
      rows.forEach((r) => {
        const half = r.el.scrollWidth / 2;
        if (!half) return;
        r.x -= 0.045 * dt * boost * (r.dir === -1 ? 1 : 0.8);
        if (r.x <= -half) r.x += half;
        r.el.style.transform = `translate3d(${r.dir === -1 ? r.x : -half - r.x}px,0,0)`;
      });
      const oh = outro.el.scrollWidth / 2;
      if (oh) { outro.x -= 0.06 * dt * boost; if (outro.x <= -oh) outro.x += oh; outro.el.style.transform = `translate3d(${outro.x}px,0,0) skewX(${Math.max(-12, Math.min(12, -(lenis ? lenis.velocity : 0) * 0.4))}deg)`; }
    });

    // split headings
    $$('.split').forEach((el) => {
      SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true, onSplit(self) {
        return gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      } });
    });

    // generic reveals
    ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: (b) => gsap.from(b, { y: 50, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' }) });
    gsap.from('.diffs .diff', { y: 60, clearProps: 'transform', opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.diffs', start: 'top 85%', once: true } });
    $$('.why .cnt, .stack .cnt').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => counter(el) }));

    // scroll-lit statement, pinned
    const stm = SplitText.create('.stm', { type: 'words', wordsClass: 'sw' });
    gsap.fromTo(stm.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.pin-stm', start: 'top top', end: '+=140%', pin: true, scrub: 0.5 } });

    // lanes: autoplay while in view
    ScrollTrigger.create({ trigger: '.lanes', start: 'top 70%', end: 'bottom 30%', onToggle: (s) => { laneVisible = s.isActive; if (s.isActive) startLaneAuto(); } });
    gsap.from('.lr', { x: -30, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '.lane-list', start: 'top 80%', once: true } });
    gsap.from('.lane-pnl', { clipPath: 'inset(12% 12% 12% 12% round 14px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.lane-side', start: 'top 80%', once: true } });

    // industries: horizontal pinned gallery on wide screens
    mm.add('(min-width: 821px)', () => {
      const track = $('.ind-track');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: {
        trigger: '.ind-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: (s) => { const i = Math.min(3, Math.floor(s.progress * 4.2)); $('.ind-cur').textContent = '0' + (i + 1); gsap.set('.ind-bar i', { scaleX: 0.25 + s.progress * 0.75 }); $('.ind-hint').style.opacity = s.progress > 0.92 ? 0 : 1; }
      } });
      $$('.bx').forEach((b) => {
        gsap.fromTo($('.bx-img img', b), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: b, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
        gsap.from($$('.bx-txt > *', b), { y: 40, opacity: 0, stagger: 0.06, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: b, containerAnimation: tween, start: 'left 75%', once: true } });
      });
      gsap.from('.bx', { clipPath: 'inset(8% 0 8% 0 round 14px)', duration: 1.4, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.ind-track', start: 'top 85%', once: true } });
    });
    mm.add('(max-width: 820px)', () => {
      $$('.bx, .bx-end').forEach((b) => gsap.from(b, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 90%', once: true } }));
    });

    // logo chevron opens into the campuses (created after the industries pin so its start is measured correctly)
    chevronReveal();

    // GCC ring
    gsap.to('.ring-rot', { rotation: 360, svgOrigin: '50 50', duration: 40, repeat: -1, ease: 'none' });
    gsap.to('.ring-dash', { rotation: -360, svgOrigin: '50 50', duration: 120, repeat: -1, ease: 'none' });
    const rc = $('.ring-draw'), len = 2 * Math.PI * 27;
    gsap.set(rc, { strokeDasharray: len, strokeDashoffset: len });
    const ringTl = gsap.timeline({ scrollTrigger: { trigger: '.ring', start: 'top 75%', once: true } });
    ringTl.to(rc, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
      .from('.ring .nd', { scale: 0, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(2)' }, 0.3)
      .from('.ring-spokes line', { attr: { x2: 50, y2: 50 }, duration: 0.9, stagger: 0.05, ease: 'expo.out' }, 0.5)
      .add(() => renderWeeks(true), 0.6);
    gsap.fromTo('.ring', { y: 60 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.gcc', start: 'top bottom', end: 'bottom top', scrub: true } });

    // results: stacking cards
    mm.add('(min-width: 821px)', () => {
      const cards = $$('.rc');
      cards.forEach((c, i) => {
        if (i === cards.length - 1) return;
        gsap.to($('.rc-dim', c), { opacity: c.classList.contains('rc-light') ? 0.2 : 0.55, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top ' + (hdH() + 48 + i * 24) + 'px', scrub: true } });
        gsap.to(c, { scale: 0.92 + i * 0.03, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top ' + (hdH() + 48 + i * 24) + 'px', scrub: true } });
      });
      cards.forEach((c) => { const img = $('.rc-img img', c); if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top top', scrub: true } }); });
    });

    // credentials
    ScrollTrigger.create({ trigger: '.certs', start: 'top 80%', once: true, onEnter: () => gsap.fromTo($$('.cr'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, stagger: 0.07, ease: 'expo.out' }) });
    gsap.from('.st', { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true } });
    ScrollTrigger.create({ trigger: '.sun-rows', start: 'top 85%', once: true, onEnter: () => { sunDrawn = true; gsap.to('.sun-rows .bar', { scaleX: 1, duration: 1.4, stagger: 0.15, ease: 'expo.out' }); gsap.from('.sun-rows .now', { scaleY: 0, duration: 0.8, delay: 0.6, ease: 'expo.out' }); } });

    // investors links, offices
    gsap.from('.inv-nav .ir', { x: 40, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.inv-nav', start: 'top 80%', once: true } });
    gsap.from('.circ', { clipPath: 'inset(0 0 100% 0 round 14px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.circ', start: 'top 85%', once: true } });

    // image reveals
    $$('.of-img').forEach((el) => gsap.from(el, { clipPath: 'inset(0 100% 0 0 round 10px)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  }

  function heroIntro() {
    const tl = gsap.timeline();
    const h = SplitText.create('.hero-h .hx', { type: 'chars', charsClass: 'hc' });
    tl.from('.hero-media img', { scale: 1.3, duration: 2.4, ease: 'expo.out' }, 0)
      .from('.hero-shade', { opacity: 0.4, duration: 1.6, ease: 'power2.out' }, 0)
      .from(h.chars, { yPercent: 120, rotate: 6, duration: 1.3, stagger: 0.025, ease: 'expo.out' }, 0.15)
      .from('.hero-lab', { y: 20, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.2)
      .from('.hero-p', { y: 30, opacity: 0, duration: 1, ease: 'expo.out' }, 0.55)
      .from('.hero-cta > *', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0.65)
      .from('.stat', { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0.75)
      .from('.clients, .vstrip', { opacity: 0, y: 20, duration: 1, stagger: 0.1, ease: 'expo.out' }, 0.9)
      .from('.hcard', { clipPath: 'inset(100% 0 0 0 round 14px)', duration: 1.4, ease: 'expo.inOut' }, 0.45)
      .from('.hcard-top, .hcard-bars, .hs:first-child > *', { y: 26, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, 1.0)
      .add(() => hcPlay && hcPlay(), 1.6)
      .from('.hd-bar > *', { y: -20, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.3);
    $$('.hero .cnt').forEach((el, i) => tl.add(counter(el), 0.85 + i * 0.08));
    return tl;
  }

  function loaderIntro() {
    return new Promise((resolve) => {
      const L = $('.loader'), n = $('.loader-n');
      const o = { v: 0 }, hole = { q: 0 };
      // the logo chevron opens as a window from the loader onto the hero
      function openHole() {
        const w = innerWidth, h = innerHeight, W0 = 2, W1 = Math.max(w, h * 1.4) * 9;
        const W = W0 * Math.pow(W1 / W0, hole.q);
        const pts = chevPts(w / 2, h / 2, W);
        const d = `M0 0H${w}V${h}H0Z M` + pts.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join(' L') + 'Z';
        L.style.clipPath = `path(evenodd, "${d}")`;
      }
      const tl = gsap.timeline({ onComplete: () => { L.remove(); resolve(); } });
      tl.from('.loader-word span', { yPercent: 110, duration: 1, stagger: 0.1, ease: 'expo.out' })
        .from('.loader-row', { opacity: 0, duration: 0.6 }, 0.2)
        .to(o, { v: 100, duration: 1.5, ease: 'power3.inOut', onUpdate: () => { n.textContent = String(Math.round(o.v)).padStart(3, '0'); } }, 0.1)
        .to('.loader-line i', { scaleX: 1, duration: 1.5, ease: 'power3.inOut' }, 0.1)
        .to('.loader-word span', { yPercent: -110, duration: 0.7, stagger: 0.05, ease: 'expo.in' }, 1.6)
        .to('.loader-row', { opacity: 0, duration: 0.3 }, 1.7)
        .add(() => { document.body.classList.remove('is-loading'); heroIntro(); }, 1.95)
        .to(hole, { q: 1, duration: 1.5, ease: 'power3.in', onUpdate: openHole }, 1.85);
    });
  }

  // hero outcome card: three rotating outcomes, tblocks-style white panel
  const IC = {
    gcc: '<path d="M4 21V5.5L12 3l8 2.5V21M2.5 21h19M9.5 21v-4.5h5V21M8 8.5h1.5M8 12.5h1.5M14.5 8.5H16M14.5 12.5H16"/>',
    ap: '<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2zM9 7.5h6M9 11h6M9 14.5h3.5"/>',
    gov: '<path d="M2.5 9.5 12 4l9.5 5.5M4 21h16M5.5 18V11M10 18V11M14 18V11M18.5 18V11M3 21h18"/>'
  };
  const HS = [
    { i: 'gcc', k: 'GCC-as-a-Service', h: 'Your Own Capability Center, Live in Weeks', p: 'Start from <strong>10 seats</strong> and go live in <strong>6–8 weeks</strong> on campuses we own, then build, operate and transfer on your terms.', a: ['Plan your GCC', GCC], b: ['200,000+ sq ft', 'Owned campuses in Visakhapatnam and Hyderabad'] },
    { i: 'ap', k: 'Circulus · AP Automation', h: 'Accounts Payable, Off the Keyboard', p: 'Invoices captured, matched and approved in one flow, built by <span class="nb">XTGlobal</span> for <strong>Enterprise</strong> and <strong>Mid-Market</strong> finance teams.', a: ['See Circulus', '#products'], b: ['Built by XTGlobal', 'Our own SaaS product, live at circulus.io'] },
    { i: 'gov', k: 'Public Sector', h: 'Chosen by Three US State Agencies', p: '<strong>3</strong> state agency programs won in <strong>2025–26</strong>, delivered with <strong>ISO 27001</strong> and <strong>CMMI ML3</strong> practices built in.', a: ['Talk to our team', '#contact'], b: ['NSE · BSE listed', 'Publicly listed parent company in India'] }
  ];
  let hcPlay = null;
  function heroCard() {
    const box = $('.hcard-slides'); if (!box) return;
    box.innerHTML = HS.map((d, i) => `<div class="hs" aria-hidden="${i ? 'true' : 'false'}"${i ? ' style="visibility:hidden"' : ''}><span class="hs-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[d.i]}</svg></span><span class="hs-k">${d.k}</span><h3>${d.h}</h3><p>${d.p}</p><a href="${d.a[1]}"${linkAttrs(d.a[1])}${i ? ' tabindex="-1"' : ''}><span>${d.a[0]}</span><b aria-hidden="true">→</b></a><div class="hs-badge"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="14" stroke-dasharray="2 3"/><path d="m14 20.5 4 4 8-9"/></svg><div><b>${d.b[0]}</b><span>${d.b[1]}</span></div></div></div>`).join('');
    const slides = $$('.hs', box), bars = $$('.hcard-bars button'), fills = $$('.hcard-bars i'), num = $('.hcard-n b');
    let cur = 0, prog = null;
    const parts = (el) => el.querySelectorAll('.hs-ic, .hs-k, h3, p, a, .hs-badge');
    function mark(i) {
      slides.forEach((el, j) => { el.setAttribute('aria-hidden', j === i ? 'false' : 'true'); const a = el.querySelector('a'); if (j === i) a.removeAttribute('tabindex'); else a.setAttribute('tabindex', '-1'); });
      bars.forEach((b, j) => b.setAttribute('aria-current', j === i ? 'true' : 'false'));
      num.textContent = String(i + 1).padStart(2, '0');
    }
    mark(0);
    $('.hcard-pv').addEventListener('click', () => bars[(+num.textContent - 1 + HS.length - 1) % HS.length].click());
    $('.hcard-nx').addEventListener('click', () => bars[(+num.textContent) % HS.length].click());
    if (!HAS_GSAP || RM) {
      fills[0].style.transform = 'scaleX(1)';
      bars.forEach((b, i) => b.addEventListener('click', () => {
        slides.forEach((el, j) => { el.style.visibility = j === i ? 'visible' : 'hidden'; });
        fills.forEach((f, j) => { f.style.transform = `scaleX(${j === i ? 1 : 0})`; });
        mark(i);
      }));
      return;
    }
    function run(i) {
      fills.forEach((f, j) => gsap.set(f, { scaleX: j < i ? 1 : 0 }));
      if (prog) prog.kill();
      prog = gsap.to(fills[i], { scaleX: 1, duration: 6, ease: 'none', onComplete: () => go((i + 1) % HS.length) });
    }
    function go(i) {
      if (i === cur) return;
      const out = slides[cur], inn = slides[i];
      gsap.killTweensOf([...parts(out), ...parts(inn)]);
      gsap.to(parts(out), { x: -36, opacity: 0, duration: 0.45, stagger: 0.03, ease: 'power3.in', onComplete: () => gsap.set(out, { visibility: 'hidden' }) });
      gsap.set(inn, { visibility: 'visible' });
      gsap.fromTo(parts(inn), { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.35 });
      cur = i; mark(i); run(i);
    }
    bars.forEach((b, i) => b.addEventListener('click', () => { if (i === cur) run(i); else go(i); }));
    const card = $('.hcard');
    const pause = () => prog && prog.pause(), resume = () => prog && prog.resume();
    card.addEventListener('mouseenter', pause);
    card.addEventListener('mouseleave', resume);
    card.addEventListener('focusin', pause);
    card.addEventListener('focusout', resume);
    hcPlay = () => run(0);
  }
  heroCard();

  async function start() {
    if (!HAS_GSAP || RM) {
      document.body.classList.remove('is-loading');
      const l = $('.loader'); if (l) l.remove();
      finalCounters();
      setLane(0);
      return;
    }
    await Promise.race([Promise.all(['200 1em Outfit', '300 1em Outfit', '400 1em Outfit', '400 1em "Hanken Grotesk"', '500 1em "Hanken Grotesk"', '600 1em "Hanken Grotesk"', '700 1em "Hanken Grotesk"', '400 1em "IBM Plex Mono"', '500 1em "IBM Plex Mono"'].map((f) => document.fonts.load(f).catch(() => 0))).then(() => document.fonts.ready), new Promise((r) => setTimeout(r, 2500))]);
    setLane(0);
    motion();
    const skip = location.hash && location.hash.length > 1 && $(location.hash);
    if (skip) {
      $('.loader').remove(); document.body.classList.remove('is-loading');
      heroIntro().progress(1);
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
