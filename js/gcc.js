/* XTGlobal GCC-as-a-Service template: page content, modules and motion.
   Loaded before core.js; core calls init (build the DOM), motion (scroll work) and intro (first screen). */
window.XTPage = (() => {
  const X = 'https://xtglobal.com/';
  let XT, $, $$, esc, RM, FINE, G;

  /* ---------- content ---------- */
  const QA = [
    { q: 'How fast can you stand up a GCC?', a: 'Six to eight weeks from signature to a live team. Six is the base; larger teams, regulated controls or a second site each add about a week. Pods over 60 people launch with a core team and ramp in waves.', src: [['Pod configurator', '#configure'], ['GCC-as-a-Service', X + 'gcc-as-a-service/']] },
    { q: 'How is our team kept apart from other clients?', a: 'Your pod gets its own secured room with badge access for your team only, its own network segment and encrypted link to your environment, and support layers assigned to you alone. Only amenities such as the cafeteria are shared.', src: [['The campus', '#campus'], ['Privacy and Security', X + 'privacy-security/']] },
    { q: 'Can we take the center over later?', a: 'Yes. Access, code and IP, and governance are yours from day one, and under build, operate, transfer the whole center moves to your own entity when you choose. Assisted, Joint Venture and Virtual GCC models are also available.', src: [['Your controls', '#controls'], ['GCC-as-a-Service', X + 'gcc-as-a-service/']] }
  ];
  const WEEKS = [
    ['Discovery', 'Pod Design', 'We agree roles, seats, controls and service levels with you, line by line.'],
    ['Contracts', 'Governance Signed', 'Contracts, governance and SLAs are signed, and your room is allocated on our campus.'],
    ['Fit-out', 'Your Room Takes Shape', 'Desks, access control and meeting space are set up in your dedicated suite.'],
    ['Hiring', 'Your Interviewers, Every Panel', 'We source to your role mix and you approve every hire. Hiring is the critical path.'],
    ['Network', 'A Segment of Your Own', 'Your network segment, endpoints and encrypted link back to you are built and tested.'],
    ['Onboarding', 'Knowledge Transfer', 'New joiners learn your systems, tools and ways of working alongside your people.'],
    ['Parallel run', 'Side by Side', 'The pod works your backlog in parallel with your team, against agreed measures.'],
    ['Go live', 'Controls Handed to You', 'The pod takes the work on, and access, code and governance sit with you.']
  ];
  const ROLE_C = ['#d5e9fb', '#93c6ef', '#5d93cc', '#3c6aa6', '#f3f1eb'];
  const PODS = {
    innovation: { name: 'Innovation', d: 'Build new products, platforms and AI', best: 'New products, platforms and modernization programs', team: 'Product engineers, architects, QA and a delivery lead', own: 'Roadmap, backlog priority, and all code and IP', run: 'Hiring, facility, tooling and delivery management', shift: 'Two hours of overlap with Plano each day',
      mix: [['Product engineering', 50], ['Data and applied AI', 20], ['QA and automation', 15], ['UX and design', 5]] },
    operational: { name: 'Operational', d: 'Run, support and modernize what you have', best: 'Steady-state IT operations, support and back-office services', team: 'Operations engineers, a service desk and an SLA lead', own: 'Service levels, priorities and change approval', run: 'Shifts, monitoring, reporting and continuous improvement', shift: 'Around the clock on weekdays',
      mix: [['Service desk and support', 40], ['Cloud and infrastructure ops', 25], ['Application maintenance', 20], ['Security monitoring', 5]] },
    hybrid: { name: 'Hybrid', d: 'Build and run in one dedicated team', best: 'Teams that should build and run what they ship', team: 'An engineering core with a run-and-support layer', own: 'Product direction and operating standards', run: 'The center, the people and the handover plan', shift: 'A build shift plus a US-hours run shift',
      mix: [['Engineering', 35], ['Run and support', 30], ['QA and automation', 15], ['Data and applied AI', 10]] }
  };
  const LOCS = { hyd: 'Hyderabad', vsk: 'Visakhapatnam', both: 'Both sites' };
  const REGS = { std: 'Standard', reg: 'Regulated' };
  const LAYERS = ['Facilities and power', 'Security operations', 'IT helpdesk', 'HR and payroll', 'Compliance and audit'];
  const BOT = [
    ['Facility and seats', [1, 1, 0], ['On our campus, run by us', 'On our campus, run by us', 'Moves to your entity']],
    ['Hiring and HR', [1, 0.8, 0], ['We hire, you approve', 'We hire, you approve', 'Your HR, your people']],
    ['Day-to-day operations', [0.8, 0.55, 0], ['Run with your leads', 'Run to your SLAs', 'Run by your managers']],
    ['Governance and service levels', [0.35, 0.2, 0], ['Set by you', 'Reported to you', 'Fully yours']],
    ['Code, data and IP', [0, 0, 0], ['Yours from day one', 'Yours from day one', 'Yours from day one']]
  ];
  const BOT_SAY = [
    'We stand up the room, network and team while you set the rules. Your code and data are yours before the first commit.',
    'The pod runs your work to your service levels. You steer priorities and we run the center around it.',
    'When you are ready, the center, its people and its operations transfer to your own entity, with no break in service.'
  ];
  const SCOPE = [
    ['Product and Platform Engineering', 'New builds, modernization and quality engineering', 'technology.jpg'],
    ['IT Operations and Service Desk', 'Round-the-clock run of cloud, infrastructure and Oracle estates', 'campus.jpg'],
    ['Data and Applied AI', 'Data platforms, analytics and process automation', 'hero.jpg'],
    ['Finance and Accounting', 'Payables, receivables, close and reconciliation, with Circulus', 'bfsi.jpg'],
    ['Healthcare Revenue Cycle', 'Coding, billing, claims and medical image review', 'healthcare.jpg'],
    ['Logistics and Insurance Operations', 'Waybills, document processing and policy servicing', 'transport.jpg'],
    ['HR Operations', 'Onboarding, payroll and employee services', 'glass.jpg']
  ];
  const FAQ = [
    ['How fast can you really go live?', 'Six to eight weeks from signature to a live team. Six weeks is the base. A team of 40 or more, regulated controls, or a second site each add about a week, capped at eight. Pods above 60 people launch with a core of 40 and add the rest in waves.'],
    ['What is the smallest pod you will build?', 'Ten seats. Many clients start there and grow once the pod has proved itself, without moving rooms or rebuilding the network.'],
    ['Who owns the code, data and intellectual property?', 'You do, from the first day. Your repositories, your data and your work product sit under your ownership and your access rules, whatever the engagement model.'],
    ['Can we take the center over?', 'Yes. Under build, operate, transfer the center, its people and its operations move to your own entity when you choose. Assisted, Joint Venture and Virtual GCC models are also available if you want to share or keep less of it.'],
    ['How is our work kept separate from other clients?', 'A dedicated room with badge access for your team only, a dedicated network segment with its own encrypted link, and support layers assigned to your pod. Only amenities such as the cafeteria and parking are shared.'],
    ['Which certifications cover our pod?', 'Your pod runs under the same audited controls as the rest of XTGlobal: ISO 27001, SSAE 18, HIPAA practices for health data, and CMMI DEV/ML3 for how we build software.'],
    ['Can we visit before we sign?', 'Yes, and we recommend it. We will walk you through the room your pod would use in Visakhapatnam or Hyderabad, and introduce the people who would support it.']
  ];

  /* ---------- state ---------- */
  let S = { pod: 'hybrid', size: 25, loc: 'vsk', reg: 'std' };
  let prev = null;

  /* ---------- model (indicative; to confirm with XTGlobal) ---------- */
  function mixFor(podKey, n) {
    const lead = Math.max(2, Math.round(n * 0.1)), rest = n - lead, m = PODS[podKey].mix, tot = m.reduce((a, r) => a + r[1], 0);
    const raw = m.map((r) => rest * r[1] / tot), fl = raw.map(Math.floor);
    let left = rest - fl.reduce((a, b) => a + b, 0);
    raw.map((v, i) => [v - fl[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { fl[i]++; left--; } });
    return m.map((r, i) => [r[0], fl[i]]).concat([['Pod leadership', lead]]);
  }
  function plan() {
    const raw = 6 + (S.size >= 40 ? 1 : 0) + (S.reg === 'reg' ? 1 : 0) + (S.loc === 'both' ? 1 : 0);
    const T = Math.min(8, raw), fit = S.loc === 'vsk' ? 2 : 3, phased = raw > 8 || S.size > 60;
    const rows = [
      ['Discovery and pod design', 0, 1, ''],
      ['Contracts, governance and SLAs', 0.5, 2, ''],
      [S.loc === 'both' ? 'Fit-out of two dedicated rooms' : 'Dedicated room fit-out', 1, 1 + fit, ''],
      ['Segregated network and endpoints', 1.5, T - 2, ''],
      ['Hiring to ' + (phased ? Math.min(S.size, 40) + ' core seats' : S.size + ' seats'), 1, T - 1.5, 'crit']
    ];
    if (S.reg === 'reg') rows.push(['HIPAA and SSAE 18 control review', T - 3, T - 1, '']);
    rows.push(['Onboarding and knowledge transfer', T - 3, T - 0.5, ''], ['Go live, controls to you', T - 0.5, T, 'ms']);
    const done = phased ? 8 + Math.ceil((S.size - 40) / 20) * 2 : T;
    return { T, rows, phased, done };
  }
  function planoOffset() {
    const d = new Date(), p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d).forEach((x) => { p[x.type] = x.value; });
    let off = (+p.hour % 24 * 60 + +p.minute) - (d.getUTCHours() * 60 + d.getUTCMinutes());
    if (off > 720) off -= 1440; if (off < -720) off += 1440;
    return off;
  }
  function shifts() {
    const off = planoOffset(), diff = (330 - off) / 60, tz = off === -300 ? 'CDT' : 'CST';
    const toP = (h) => ((h - diff) % 24 + 24) % 24;
    const build = [12.5, 21.5], run = [19.5, 28.5];
    const P = { innovation: [['Build shift', [build]]], hybrid: [['Build shift', [build]], ['Run shift', [run]]], operational: [['Three shifts', [[0, 24]]]] }[S.pod];
    const segs = (r) => { if (r[1] - r[0] >= 24) return [[0, 24]]; const a = toP(r[0]), b = a + (r[1] - r[0]); return b <= 24 ? [[a, b]] : [[a, 24], [0, b - 24]]; };
    return { rows: [['Plano office', [[8, 17]], 'plano']].concat(P.map(([l, rs]) => [l, rs.flatMap(segs), 'pod'])), tz };
  }
  function narrate(pl, m) {
    const p = PODS[S.pod].name;
    if (!prev) return `A ${p} pod of ${S.size} in ${LOCS[S.loc]} goes live in week ${pl.T}. Change anything and I will tell you what it does to the plan.`;
    const out = [];
    if (prev.pod !== S.pod) out.push(`${p} reshapes the team: ${m[0][1]} ${m[0][0].toLowerCase()} seats now lead the mix.`);
    if (prev.loc !== S.loc) out.push(S.loc === 'both' ? 'Two sites add a week for the second room, and keep you running if one site is disrupted.' : S.loc === 'vsk' ? 'Visakhapatnam has ready-built suites, so fit-out drops to two weeks.' : 'Hyderabad gives you the deepest market for specialist hires.');
    if (prev.reg !== S.reg) out.push(S.reg === 'reg' ? 'Regulated controls add a HIPAA and SSAE 18 review before go-live.' : 'Standard controls remove the extra compliance review.');
    if (prev.size !== S.size) out.push(pl.phased ? `At ${S.size} people we launch a core of 40 first, then add the rest in waves, complete by week ${pl.done}.` : `${S.size} people: hiring stays inside the window.`);
    if (prev.T !== pl.T) out.push(`Go-live moves ${pl.T > prev.T ? 'out' : 'in'} to week ${pl.T}.`);
    return out.join(' ') || `No change to the dates: week ${pl.T} still holds.`;
  }

  /* ---------- hero: launch clock ---------- */
  let ckCur = 0, ckProg = null, ckGo;
  function clock() {
    const segs = $('.ck-segs');
    segs.innerHTML = WEEKS.map((w, i) => `<button type="button" aria-label="Week ${i + 1}, ${esc(w[0])}"><i></i><span>W${i + 1}</span></button>`).join('');
    const btns = $$('button', segs), fills = $$('i', segs), parts = $$('.ck-stage, .ck-h, .ck-p');
    function paint(i) {
      $('.ck-n').textContent = String(i + 1).padStart(2, '0');
      $('.ck-stage').textContent = WEEKS[i][0]; $('.ck-h').textContent = WEEKS[i][1]; $('.ck-p').textContent = WEEKS[i][2];
      btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); b.setAttribute('aria-current', j === i ? 'step' : 'false'); });
    }
    paint(0);
    ckGo = (i, auto) => {
      i = (i + WEEKS.length) % WEEKS.length;
      ckCur = i;
      if (!G || RM) { paint(i); fills.forEach((f, j) => { f.style.transform = `scaleX(${j <= i ? 1 : 0})`; }); return; }
      gsap.to(parts, { y: -14, opacity: 0, duration: 0.25, stagger: 0.03, ease: 'power2.in', onComplete: () => {
        paint(i);
        gsap.fromTo(parts, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
      } });
      gsap.fromTo('.ck-n', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, delay: 0.2, ease: 'expo.out' });
      fills.forEach((f, j) => gsap.set(f, { scaleX: j < i ? 1 : 0 }));
      if (ckProg) ckProg.kill();
      ckProg = gsap.to(fills[i], { scaleX: 1, duration: i === WEEKS.length - 1 ? 4.5 : 2.8, ease: 'none', onComplete: () => ckGo(i + 1, true) });
      if (!auto && hovering) ckProg.pause();
    };
    let hovering = false;
    btns.forEach((b, i) => b.addEventListener('click', () => ckGo(i)));
    $('.ck-pv').addEventListener('click', () => ckGo(ckCur - 1));
    $('.ck-nx').addEventListener('click', () => ckGo(ckCur + 1));
    const card = $('.clock');
    card.addEventListener('mouseenter', () => { hovering = true; ckProg && ckProg.pause(); });
    card.addEventListener('mouseleave', () => { hovering = false; ckProg && ckProg.resume(); });
    card.addEventListener('focusin', () => ckProg && ckProg.pause());
    if (!G || RM) fills[0].style.transform = 'scaleX(1)';
  }

  /* ---------- campus story: desks and layers ---------- */
  function buildPlan() {
    const desks = $('.desks');
    const m = mixFor('hybrid', 25);
    const roles = []; m.forEach(([, n], i) => { for (let k = 0; k < n; k++) roles.push(i); });
    let s = '';
    roles.forEach((r, i) => {
      const c = i % 5, row = Math.floor(i / 5);
      s += `<rect class="desk" x="${118 + c * 62}" y="${232 + row * 32}" width="48" height="20" rx="3" fill="${ROLE_C[r]}"/>`;
    });
    desks.innerHTML = s;
    $('.layers').innerHTML = LAYERS.map((t, i) => {
      const y = 430 + i * 34;
      return `<g class="layer"><rect x="90" y="${y}" width="350" height="26" rx="3" fill="rgba(30,155,215,${0.22 - i * 0.03})" stroke="rgba(103,204,244,.5)"/><text class="t-l" x="104" y="${y + 18}">${t.toUpperCase()}</text><text class="t-s" x="428" y="${y + 18}" text-anchor="end">DEDICATED</text></g>`;
    }).join('') + '<rect class="amen" x="470" y="450" width="260" height="146" rx="4" fill="url(#hatch)" stroke="rgba(143,166,194,.45)"/><text class="t-s amen-t" x="484" y="474">SHARED AMENITIES ONLY</text><text class="t-s amen-t" x="484" y="494">CAFETERIA · PARKING · TRANSPORT</text>';
  }

  /* ---------- pod models ---------- */
  let pzPod = 'innovation';
  function pods() {
    $('.pz-tabs').innerHTML = Object.entries(PODS).map(([k, p], i) => `<button type="button" role="tab" class="pz-tab" data-pz="${k}" aria-selected="${k === pzPod}"><span class="lab">Pod 0${i + 1}</span><b>${p.name}</b><span class="pz-d">${esc(p.d)}</span><i aria-hidden="true"></i></button>`).join('');
    $('.pz-grid').innerHTML = Array.from({ length: 60 }, () => '<i></i>').join('');
    renderPz(false);
    $('.pz-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-pz]'); if (b && b.dataset.pz !== pzPod) { pzPod = b.dataset.pz; renderPz(true); } });
    $('.pz-tabs').addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const keys = Object.keys(PODS), i = keys.indexOf(pzPod) + (e.key === 'ArrowRight' ? 1 : -1);
      pzPod = keys[(i + 3) % 3]; renderPz(true); $(`[data-pz="${pzPod}"]`).focus();
    });
  }
  function renderPz(animate) {
    const p = PODS[pzPod], m = mixFor(pzPod, 60);
    $$('.pz-tab').forEach((b) => { const on = b.dataset.pz === pzPod; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    const roles = []; m.forEach(([, n], i) => { for (let k = 0; k < n; k++) roles.push(i); });
    const dots = $$('.pz-grid i');
    dots.forEach((d, i) => {
      const c = ROLE_C[roles[i]];
      if (animate && G && !RM) gsap.to(d, { backgroundColor: c, duration: 0.5, delay: (i % 12) * 0.025 + Math.floor(i / 12) * 0.04, ease: 'power2.out', keyframes: { scale: [1, 0.4, 1] } });
      else d.style.backgroundColor = c;
    });
    $('.pz-legend').innerHTML = m.map(([t, n], i) => `<span><i style="background:${ROLE_C[i]}"></i>${esc(t)} <b>${n}</b></span>`).join('');
    $('.pz-shift').textContent = p.shift;
    const rows = [['Best for', p.best], ['Team', p.team], ['You own', p.own], ['We run', p.run]];
    $('.pz-rows').innerHTML = rows.map(([k, v]) => `<div><dt class="lab">${k}</dt><dd>${esc(v)}</dd></div>`).join('') + `<div class="pz-go"><a href="#configure" class="tl js-pz-cfg"><span>Configure ${/^[AEIOU]/.test(p.name) ? 'an' : 'a'} ${p.name} pod</span> <b aria-hidden="true">→</b></a></div>`;
    if (animate && G && !RM) {
      gsap.fromTo('.pz-rows > div', { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
      gsap.fromTo('.pz-legend span', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'expo.out' });
    }
  }

  /* ---------- configurator ---------- */
  const PRESETS = [[10, 'Starter'], [25, 'Core'], [50, 'Scale'], [100, 'Center']];
  function segBtns(box, obj, key, labels) {
    box.innerHTML = Object.entries(obj).map(([k, v]) => `<button type="button" data-k="${key}" data-v="${k}" aria-pressed="${S[key] === k}">${labels ? labels(k, v) : esc(v)}</button>`).join('');
  }
  function cfgControls() {
    segBtns($('.seg-pod'), PODS, 'pod', (k, v) => `<b>${v.name}</b><span>${esc(v.d)}</span>`);
    segBtns($('.seg-loc'), LOCS, 'loc');
    segBtns($('.seg-reg'), REGS, 'reg', (k, v) => (k === 'reg' ? 'Regulated <span>HIPAA, SSAE 18</span>' : 'Standard'));
    $('.presets').innerHTML = PRESETS.map(([n, l]) => `<button type="button" data-n="${n}" aria-pressed="${S.size === n}">${l} · ${n}</button>`).join('');
  }
  function syncControls() {
    $$('.cfg-in [data-k]').forEach((b) => b.setAttribute('aria-pressed', S[b.dataset.k] === b.dataset.v));
    $$('.presets [data-n]').forEach((b) => b.setAttribute('aria-pressed', S.size === +b.dataset.n));
    const r = $('#size'); r.value = S.size;
    r.style.setProperty('--p', ((S.size - 10) / 110 * 100) + '%');
    $('.size-n').textContent = S.size;
  }
  let vxT;
  function say(text) {
    const el = $('.vx-t');
    clearInterval(vxT);
    if (!G || RM) { el.textContent = text; return; }
    XT.think(true);
    let k = 0; el.textContent = '';
    vxT = setInterval(() => { k += 2; el.textContent = text.slice(0, k); if (k >= text.length) { clearInterval(vxT); XT.think(false); } }, 16);
  }
  let goTween;
  function renderCfg(animate) {
    const pl = plan(), m = mixFor(S.pod, S.size), sh = shifts();
    // weeks
    const wEl = $('.go-w');
    if (animate && G && !RM) {
      const o = { v: +wEl.textContent };
      if (goTween) goTween.kill();
      goTween = gsap.to(o, { v: pl.T, duration: 0.5, ease: 'power2.out', onUpdate: () => { wEl.textContent = Math.round(o.v); } });
      if (prev && prev.T !== pl.T) gsap.fromTo('.go-n', { y: pl.T > prev.T ? -10 : 10 }, { y: 0, duration: 0.5, ease: 'expo.out' });
    } else wEl.textContent = pl.T;
    $('.go-d').textContent = `A ${S.size}-person ${PODS[S.pod].name} pod in ${S.loc === 'both' ? 'Visakhapatnam and Hyderabad' : LOCS[S.loc]}${pl.phased ? `, fully ramped by week ${pl.done}` : ''}.`;
    // gantt
    const g = $('.gantt');
    const pct = (w) => (w / 8 * 100).toFixed(2) + '%';
    g.innerHTML = `<div class="gt-axis lab">${Array.from({ length: 8 }, (_, i) => `<span>W${i + 1}</span>`).join('')}</div>` +
      pl.rows.map(([t, a, b, c]) => `<div class="gt-r ${c}"><span class="gt-t">${esc(t)}</span><span class="gt-k">${c === 'ms' ? `<i class="gt-ms" style="left:${pct(b)}"></i>` : `<i class="gt-b" style="left:${pct(a)};width:${pct(b - a)}"></i>`}</span></div>`).join('') +
      `<div class="gt-live" style="left:calc(var(--gt-l) + (100% - var(--gt-l)) * ${pl.T / 8})"><span class="lab">Live, W${pl.T}</span></div>`;
    if (animate && G && !RM) {
      gsap.from($$('.gt-b', g), { scaleX: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out' });
      gsap.from($$('.gt-ms', g), { scale: 0, rotate: 0, duration: 0.4, delay: 0.3, ease: 'back.out(3)' });
      gsap.from($('.gt-live', g), { opacity: 0, duration: 0.4, delay: 0.25 });
    }
    // team shape
    const total = m.reduce((a, r) => a + r[1], 0);
    const bar = $('.shape-bar');
    if (bar.children.length !== m.length) bar.innerHTML = m.map((_, i) => `<i style="background:${ROLE_C[i]}"></i>`).join('');
    [...bar.children].forEach((el, i) => {
      const w = (m[i][1] / total * 100) + '%';
      if (animate && G && !RM) gsap.to(el, { width: w, duration: 0.5, ease: 'expo.out' }); else el.style.width = w;
    });
    $('.shape-key').innerHTML = m.map(([t, n], i) => `<span><i style="background:${ROLE_C[i]}"></i>${esc(t)} <b>${n}</b></span>`).join('');
    // coverage
    $('.cover-tz').textContent = 'Shown in Plano time, ' + sh.tz;
    $('.cover-rows').innerHTML = sh.rows.map(([t, segs, k]) => `<div class="cv-r"><span>${esc(t)}</span><span class="cv-k">${segs.map(([a, b]) => `<i class="cv-${k}" style="left:${(a / 24 * 100).toFixed(2)}%;width:${((b - a) / 24 * 100).toFixed(2)}%"></i>`).join('')}</span></div>`).join('');
    if (animate && G && !RM) gsap.from('.cv-k i', { scaleX: 0, duration: 0.5, stagger: 0.05, ease: 'expo.out' });
    say(narrate(pl, m));
    prev = { ...S, T: pl.T };
    calendar(pl);
  }
  function cfg() {
    cfgControls(); syncControls(); renderCfg(false);
    $('.cfg-in').addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]'), n = e.target.closest('[data-n]');
      if (b && S[b.dataset.k] !== b.dataset.v) { S[b.dataset.k] = b.dataset.v; syncControls(); renderCfg(true); }
      if (n && S.size !== +n.dataset.n) { S.size = +n.dataset.n; syncControls(); renderCfg(true); }
    });
    let rT;
    $('#size').addEventListener('input', (e) => {
      S.size = +e.target.value; syncControls();
      clearTimeout(rT); rT = setTimeout(() => renderCfg(true), 120);
    });
    document.addEventListener('click', (e) => {
      const a = e.target.closest('.js-pz-cfg');
      if (a) { S.pod = pzPod; syncControls(); renderCfg(true); }
    });
    $('.js-copy').addEventListener('click', () => {
      const t = planText();
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => XT.toast('Plan copied. Paste it into an email or your notes.'), () => XT.toast('Copying is blocked here. Use Build My One-Page Plan instead.'));
    });
    $('.js-build').addEventListener('click', openSheet);
  }
  function planText() {
    const pl = plan(), m = mixFor(S.pod, S.size);
    return [`XTGlobal GCC-as-a-Service: indicative plan`, `${PODS[S.pod].name} pod, ${S.size} people, ${LOCS[S.loc]}, ${REGS[S.reg]} controls`, `Go live: week ${pl.T}${pl.phased ? `, fully ramped by week ${pl.done}` : ''}`, `Team: ${m.map(([t, n]) => `${t} ${n}`).join(', ')}`, ...pl.rows.map(([t, a, b]) => `- ${t}: week ${Math.floor(a) + 1} to ${Math.ceil(b)}`), 'Talk to a GCC lead: +1 972.755.1800, info@xtglobal.com'].join('\n');
  }

  /* ---------- launch calendar in the closing band ---------- */
  function calendar(pl) {
    const d = new Date(), day = d.getDay(), add = ((8 - day) % 7) || 7;
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate() + add);
    const live = new Date(start.getTime() + pl.T * 7 * 864e5);
    const f = (x) => x.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    $('.cal-a').textContent = f(start); $('.cal-b').textContent = f(live);
    $('.cal-n').textContent = `Based on your configurator choices: a ${S.size}-person ${PODS[S.pod].name} pod, ${pl.T} weeks. Indicative only.`;
  }

  /* ---------- engagement builder: one-page plan ---------- */
  let lastFocus = null;
  function openSheet() {
    const pl = plan(), m = mixFor(S.pod, S.size), wrap = $('.sheet-wrap');
    $('.sh-h').innerHTML = `Your ${esc(PODS[S.pod].name)} Pod, <span class="mu">Live in Week ${pl.T}</span>`;
    $('.sh-sub').textContent = `${S.size} people in ${S.loc === 'both' ? 'Visakhapatnam and Hyderabad' : LOCS[S.loc]}, with ${S.reg === 'reg' ? 'regulated controls (HIPAA, SSAE 18)' : 'standard controls'}. ${PODS[S.pod].d}.`;
    $('.sh-grid').innerHTML = [
      ['Go live', `Week ${pl.T}`], ['Fully ramped', `Week ${pl.done}`], ['Location', S.loc === 'both' ? 'Two sites' : LOCS[S.loc]], ['Controls', REGS[S.reg]]
    ].map(([k, v]) => `<div><span class="lab">${k}</span><b>${esc(v)}</b></div>`).join('') +
      `<div class="sh-team"><span class="lab">Team shape</span>${m.map(([t, n]) => `<p><span>${esc(t)}</span><b>${n}</b></p>`).join('')}</div>` +
      `<div class="sh-own"><span class="lab">You own</span><p>${esc(PODS[S.pod].own)}</p><span class="lab" style="margin-top:14px">We run</span><p>${esc(PODS[S.pod].run)}</p></div>`;
    $('.sh-gantt').innerHTML = `<div class="lab">Launch plan</div>` + pl.rows.map(([t, a, b, c]) => `<div class="sg-r ${c}"><span>${esc(t)}</span><span class="sg-k">${Array.from({ length: 8 }, (_, w) => `<i class="${w + 1 > a && w < b ? 'f' : ''}"></i>`).join('')}</span></div>`).join('');
    $('.sh-date').textContent = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    $('.sheet-form').hidden = false; $('.sheet-form').reset(); $('.ferr').textContent = '';
    const done = $('.sheet-done'); if (done) done.remove();
    lastFocus = document.activeElement;
    wrap.hidden = false;
    XT.lenis && XT.lenis.stop();
    document.body.style.overflow = 'hidden';
    if (G && !RM) {
      gsap.fromTo('.sheet-bg', { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.fromTo('.sheet', { y: 80, rotate: -2, opacity: 0, transformOrigin: '50% 100%' }, { y: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'expo.out' });
      gsap.from('.sheet > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.06, delay: 0.25, ease: 'expo.out' });
      gsap.from('.sg-k i.f', { scaleX: 0, transformOrigin: 'left', duration: 0.3, stagger: 0.012, delay: 0.5, ease: 'power2.out' });
      gsap.fromTo('.sheet-form', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.4, ease: 'expo.out' });
    }
    setTimeout(() => $('.sheet-x').focus(), 50);
  }
  function closeSheet() {
    const wrap = $('.sheet-wrap');
    if (wrap.hidden) return;
    const fin = () => { wrap.hidden = true; document.body.style.overflow = ''; XT.lenis && XT.lenis.start(); lastFocus && lastFocus.focus(); };
    if (G && !RM) { gsap.to('.sheet-box', { y: 40, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => { gsap.set('.sheet-box', { clearProps: 'all' }); fin(); } }); gsap.to('.sheet-bg', { opacity: 0, duration: 0.3 }); }
    else fin();
  }
  function sheet() {
    $('.sheet-x').addEventListener('click', closeSheet);
    $('.sheet-bg').addEventListener('click', closeSheet);
    $('.js-print').addEventListener('click', () => {
      // In the live WordPress build this button becomes "Download as PDF" (window.print with the print stylesheet below).
      (navigator.clipboard ? navigator.clipboard.writeText(planText()) : Promise.reject()).then(() => XT.toast('Plan copied as text.'), () => XT.toast('Copying is blocked in this preview.'));
    });
    document.addEventListener('keydown', (e) => {
      if ($('.sheet-wrap').hidden) return;
      if (e.key === 'Escape') closeSheet();
      if (e.key === 'Tab') { // keep focus in the dialog
        const f = $$('.sheet-box button, .sheet-box input').filter((x) => x.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    $('.sheet-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#s-name'), email = $('#s-email'), err = $('.sheet-form .ferr');
      const bad = [];
      [name, email].forEach((f) => f.parentNode.classList.remove('bad'));
      if (!name.value.trim()) bad.push([name, 'your name']);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) bad.push([email, 'a valid work email']);
      if (bad.length) {
        bad.forEach(([f]) => f.parentNode.classList.add('bad'));
        err.textContent = 'Please add ' + bad.map((b) => b[1]).join(' and ') + '.';
        if (G && !RM) gsap.fromTo(bad.map((b) => b[0].parentNode), { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,.3)' });
        bad[0][0].focus();
        return;
      }
      const f = $('.sheet-form');
      f.hidden = true;
      f.insertAdjacentHTML('afterend', `<div class="sheet-done" tabindex="-1"><svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="#1e9bd7" stroke-width="2"/><path d="M20 33l8 8 16-18" fill="none" stroke="#1e9bd7" stroke-width="3"/></svg><div><b>Thank you, ${esc(name.value.trim().split(' ')[0])}.</b><p>In the live site your plan would go to ${esc(email.value.trim())} and a GCC lead would reply within one working day. Prototype only: nothing was sent.</p></div></div>`);
      const d = $('.sheet-done'); d.focus();
      if (G && !RM) gsap.from(d, { y: 20, opacity: 0, duration: 0.6, ease: 'expo.out' });
    });
  }

  /* ---------- build, operate, transfer ---------- */
  let botF = 0;
  function bot() {
    $('.bot-rows').innerHTML = BOT.map(([t]) => `<div class="br"><div class="br-h"><span>${esc(t)}</span><em></em></div><div class="br-k"><i class="br-x"></i><i class="br-y"></i></div></div>`).join('');
    drawBot(0);
    $('.bot-phases').addEventListener('click', (e) => {
      const b = e.target.closest('[data-p]'); if (!b) return;
      const p = +b.dataset.p;
      const st = ScrollTrigger.getById && ScrollTrigger.getById('bot');
      if (st && G && !RM) { XT.lenis ? XT.lenis.scrollTo(st.start + (st.end - st.start) * (p / 2) + 2, { duration: 1.2 }) : scrollTo(0, st.start + (st.end - st.start) * (p / 2)); }
      else if (G && !RM) { const o = { f: botF }; gsap.to(o, { f: p, duration: 0.9, ease: 'expo.out', onUpdate: () => drawBot(o.f) }); }
      else drawBot(p);
    });
  }
  function drawBot(f) {
    botF = f;
    const i0 = Math.min(1, Math.floor(f)), t = f - i0, near = Math.round(f);
    $$('.br').forEach((row, r) => {
      const v = BOT[r][1], x = v[i0] + (v[Math.min(2, i0 + 1)] - v[i0]) * t;
      row.querySelector('.br-x').style.width = (x * 100) + '%';
      row.querySelector('.br-y').style.width = ((1 - x) * 100) + '%';
      const em = row.querySelector('em'); const txt = BOT[r][2][near];
      if (em.textContent !== txt) em.textContent = txt;
    });
    $$('.bot-phases [data-p]').forEach((b) => { const on = +b.dataset.p === near; b.setAttribute('aria-selected', on); b.classList.toggle('on', on); });
    const say = $('.bot-say');
    if (say.dataset.p !== String(near)) {
      say.dataset.p = near; say.textContent = BOT_SAY[near];
      if (G && !RM) gsap.fromTo(say, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
    }
    const bar = $('.bot-phases'); bar.style.setProperty('--f', f / 2);
  }

  /* ---------- scope: hover list with a photo that follows the cursor ---------- */
  function scope() {
    $('.scope').innerHTML = SCOPE.map(([t, d, img], i) => `<div class="sc" role="listitem" data-img="img/${img}"><span class="sc-n lab">${String(i + 1).padStart(2, '0')}</span><span class="sc-t">${esc(t)}</span><span class="sc-d">${esc(d)}</span><span class="sc-a" aria-hidden="true">→</span><img class="sc-m" src="img/${img}" alt="" loading="lazy"></div>`).join('');
    const peek = $('.peek'), inner = $('.peek-in');
    inner.innerHTML = SCOPE.map(([, , img]) => `<img src="img/${img}" alt="">`).join('');
    if (!FINE || RM || !G) return;
    const px = gsap.quickTo(peek, 'x', { duration: 0.6, ease: 'power3.out' }), py = gsap.quickTo(peek, 'y', { duration: 0.6, ease: 'power3.out' });
    const list = $('.scope');
    let on = false, cur = -1;
    list.addEventListener('mousemove', (e) => { px(e.clientX); py(e.clientY); });
    list.addEventListener('mouseover', (e) => {
      const r = e.target.closest('.sc'); if (!r) return;
      const i = $$('.sc', list).indexOf(r);
      if (!on) { on = true; gsap.set(peek, { x: e.clientX, y: e.clientY }); gsap.to(peek, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' }); }
      if (i !== cur) {
        const imgs = $$('img', inner);
        gsap.to(imgs, { opacity: 0, duration: 0.3, overwrite: true });
        gsap.fromTo(imgs[i], { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out', overwrite: true });
        gsap.to(peek, { rotate: (i % 2 ? 4 : -4), duration: 0.6, ease: 'expo.out' });
        cur = i;
      }
    });
    list.addEventListener('mouseleave', () => { on = false; cur = -1; gsap.to(peek, { scale: 0.6, opacity: 0, duration: 0.4, ease: 'power3.in' }); });
  }

  /* ---------- FAQ ---------- */
  function faq() {
    $('.faq').innerHTML = FAQ.map(([q, a], i) => `<div class="fq"><h3><button type="button" aria-expanded="false" aria-controls="fa${i}" id="fq${i}"><span class="fq-n lab">${String(i + 1).padStart(2, '0')}</span><span class="fq-q">${esc(q)}</span><span class="fq-i" aria-hidden="true"></span></button></h3><div class="fa" id="fa${i}" role="region" aria-labelledby="fq${i}" hidden><p>${esc(a)}</p></div></div>`).join('');
    $('.faq').addEventListener('click', (e) => {
      const b = e.target.closest('button[aria-controls]'); if (!b) return;
      const open = b.getAttribute('aria-expanded') === 'true', panel = $('#' + b.getAttribute('aria-controls'));
      b.setAttribute('aria-expanded', !open);
      b.closest('.fq').classList.toggle('open', !open);
      if (!G || RM) { panel.hidden = open; return; }
      if (open) gsap.to(panel, { height: 0, duration: 0.45, ease: 'expo.inOut', onComplete: () => { panel.hidden = true; panel.style.height = ''; ScrollTrigger.refresh(); } });
      else { panel.hidden = false; gsap.fromTo(panel, { height: 0 }, { height: 'auto', duration: 0.6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() }); gsap.fromTo($('p', panel), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.1, ease: 'expo.out' }); }
    });
  }

  /* ---------- campus clocks ---------- */
  function clocks() {
    const d = new Date();
    $$('.camp-c').forEach((el) => {
      const t = new Intl.DateTimeFormat('en-US', { timeZone: el.dataset.tz, hour: 'numeric', minute: '2-digit', weekday: 'short' }).format(d);
      const h = +new Intl.DateTimeFormat('en-US', { timeZone: el.dataset.tz, hour: 'numeric', hourCycle: 'h23' }).format(d);
      el.innerHTML = `<span class="live"></span>Local time ${esc(t)} · ${h >= 9 && h < 22 ? 'Teams on shift' : 'Night shift and on-call'}`;
    });
  }

  /* ---------- reduced motion / no GSAP: show everything finished ---------- */
  function still() {
    $$('.story-fig .dr').forEach((p) => { p.style.strokeDasharray = 'none'; });
    $('.seat-n').textContent = '25 SEATS';
    $$('.sstep').forEach((s) => s.classList.add('on'));
    $$('.hot').forEach((h) => h.classList.add('seen'));
  }

  /* ---------- motion ---------- */
  function motion() {
    const mm = gsap.matchMedia();

    // hero
    gsap.to('.gh .hero-media img', { yPercent: 12, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.gh', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.gh .hero-in', { y: -100, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.gh', start: '35% top', end: 'bottom top', scrub: true } });
    if (FINE) {
      const hm = $('.gh .hero-media'), mx = gsap.quickTo(hm, 'x', { duration: 1.2, ease: 'power3.out' }), my = gsap.quickTo(hm, 'y', { duration: 1.2, ease: 'power3.out' });
      gsap.set(hm, { scale: 1.04 });
      $('.gh').addEventListener('mousemove', (e) => { mx((e.clientX / innerWidth - 0.5) * -24); my((e.clientY / innerHeight - 0.5) * -16); });
    }

    // statement lit word by word, pinned
    const stm = SplitText.create('.stm-p', { type: 'words', wordsClass: 'sw' });
    gsap.fromTo(stm.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.why-g .pin-stm', start: 'top top', end: '+=140%', pin: true, scrub: 0.5 } });

    // ----- campus story: the plan builds with the scroll -----
    const fig = $('.story-fig');
    $$('.dr', fig).forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; p.__l = l; });
    const draw = (sel) => ({ strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', stagger: 0.1 });
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const at = (k) => k * 1.4;
    const seat = { v: 0 };
    tl.addLabel('c1', at(0))
      .to('.c1 .dr', draw(), at(0))
      .from('.c1 text, .c1 .compass', { opacity: 0, y: 10, stagger: 0.1, duration: 0.5 }, at(0) + 0.4)
      .addLabel('c2', at(1))
      .from('.c2 .others', { opacity: 0, scale: 0.8, transformOrigin: '50% 50%', stagger: 0.08, duration: 0.5 }, at(1))
      .from('.c2 .others-t', { opacity: 0, duration: 0.3 }, at(1) + 0.3)
      .to('.c2 .suite-wall', { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, at(1) + 0.2)
      .from('.c2 .suite-fill', { opacity: 0, duration: 0.6 }, at(1) + 0.6)
      .from('.c2 .door, .c2 .t-y, .c2 .door-t', { opacity: 0, y: -6, stagger: 0.1, duration: 0.4 }, at(1) + 0.8)
      .addLabel('c3', at(2))
      .to('.c3 .net-other', { strokeDashoffset: 0, duration: 0.6, stagger: 0.1 }, at(2))
      .to('.c3 .net-yours', { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, at(2) + 0.2)
      .from('.c3 .sw, .c3 .hq', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.25, ease: 'back.out(2)' }, at(2) + 0.4)
      .from('.c3 text, .c3 rect:not(.dr)', { opacity: 0, duration: 0.4 }, at(2) + 0.6)
      .from('.c3 .net-flow', { opacity: 0, duration: 0.3 }, at(2) + 1.1)
      .addLabel('c4', at(3))
      .from('.c4 .desk', { scale: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: { each: 0.035, from: 'start' }, ease: 'back.out(2.5)' }, at(3))
      .to(seat, { v: 25, duration: 0.9, ease: 'none', onUpdate: () => { $('.seat-n').textContent = Math.round(seat.v) + ' SEATS'; } }, at(3))
      .from('.c4 .seat-n', { opacity: 0, duration: 0.3 }, at(3))
      .addLabel('c5', at(4))
      .from('.c5 .layer rect', { scaleX: 0, transformOrigin: '0% 50%', duration: 0.5, stagger: 0.1 }, at(4))
      .from('.c5 .layer text', { opacity: 0, x: -10, duration: 0.4, stagger: 0.1 }, at(4) + 0.2)
      .from('.c5 .amen, .c5 .amen-t', { opacity: 0, duration: 0.5 }, at(4) + 0.6)
      .addLabel('c6', at(5))
      .to('.c6 .ctl', { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, at(5))
      .from('.c6 .chip', { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.12, ease: 'back.out(2)' }, at(5) + 0.4)
      .from('.c6 .yours-t', { opacity: 0, duration: 0.5 }, at(5) + 0.6)
      .to('.c2 .suite-fill', { fill: 'rgba(30,155,215,.32)', duration: 0.5 }, at(5) + 0.6)
      .to({}, { duration: 0.4 });
    const steps = $$('.sstep');
    const setStep = (i) => {
      steps.forEach((s, j) => s.classList.toggle('on', j === i));
      $$('.hot').forEach((h, j) => { h.classList.toggle('cur', j === i); h.classList.toggle('seen', j <= i); });
      $('.fig-step b').textContent = String(i + 1).padStart(2, '0');
    };
    setStep(0);
    ScrollTrigger.create({
      trigger: '.story-steps', start: 'top 65%', end: 'bottom 75%', scrub: 0.8,
      onUpdate: (s) => { tl.progress(s.progress); $('.fig-bar i').style.transform = `scaleX(${s.progress})`; },
      onRefresh: (s) => tl.progress(s.progress)
    });
    steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: (t) => t.isActive && setStep(i) }));
    gsap.from('.fig-frame', { clipPath: 'inset(10% 10% 10% 10% round 16px)', opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.story', start: 'top 80%', once: true } });
    const jump = (h) => { const i = +h.dataset.i; XT.goTo('.sstep[data-i="' + i + '"]', -innerHeight * 0.3); };
    $$('.hot').forEach((h) => {
      h.addEventListener('click', () => jump(h));
      h.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(h); } });
    });

    // ----- pods -----
    gsap.from('.pz-grid i', { scale: 0, duration: 0.5, stagger: { each: 0.012, grid: [5, 12], from: 'start' }, ease: 'back.out(2)', scrollTrigger: { trigger: '.pz', start: 'top 75%', once: true } });
    gsap.from('.pz-tab', { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.pz', start: 'top 85%', once: true } });

    // ----- configurator -----
    gsap.from('.cfg-in fieldset', { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.cfg', start: 'top 80%', once: true } });
    gsap.from('.cfg-out', { clipPath: 'inset(0 0 100% 0 round 14px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.cfg', start: 'top 80%', once: true, onEnter: () => { prev = null; renderCfg(true); } } });

    // ----- build, operate, transfer: the controls move across with the scroll -----
    mm.add('(min-width: 1101px)', () => {
      const st = ScrollTrigger.create({ id: 'bot', trigger: '.bot', start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (s) => drawBot(gsap.utils.clamp(0, 2, (s.progress - 0.08) / 0.84 * 2)) });
      gsap.fromTo('.bot-media img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.bot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
      return () => st.kill();
    });
    gsap.from('.br', { x: 60, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.bot-rows', start: 'top 85%', once: true } });

    // ----- scope -----
    gsap.from('.sc', { y: 40, opacity: 0, duration: 1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.scope', start: 'top 85%', once: true } });

    // ----- campuses -----
    $$('.camp').forEach((c, i) => {
      gsap.from($('.camp-img', c), { clipPath: i ? 'inset(0 0 0 100% round 14px)' : 'inset(0 100% 0 0 round 14px)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: c, start: 'top 85%', once: true } });
      gsap.fromTo($('.camp-img img', c), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from($$('.camp-t > *', c), { y: 30, opacity: 0, duration: 1, stagger: 0.06, delay: 0.4, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 85%', once: true } });
    });
    ScrollTrigger.create({ trigger: '.post-list', start: 'top 85%', once: true, onEnter: () => gsap.fromTo('.pr', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, stagger: 0.08, ease: 'expo.out' }) });

    // ----- FAQ and CTA -----
    gsap.from('.fq', { y: 30, opacity: 0, duration: 0.9, stagger: 0.05, ease: 'expo.out', scrollTrigger: { trigger: '.faq', start: 'top 85%', once: true } });
    gsap.from('.cal-line i', { scaleX: 0, duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.cal', start: 'top 85%', once: true } });
    gsap.from('.talk-a > *', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.talk', start: 'top 75%', once: true } });

    // ----- section rail -----
    const rail = $('.rail');
    ScrollTrigger.create({ trigger: '#campus', start: 'top 60%', endTrigger: '#faq', end: 'bottom 40%', onToggle: (s) => rail.classList.toggle('show', s.isActive) });
    $$('a', rail).forEach((a) => {
      const sec = $('#' + a.dataset.s); if (!sec) return;
      ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => { if (s.isActive) { $$('a', rail).forEach((x) => x.classList.toggle('on', x === a)); rail.classList.toggle('dark', !sec.classList.contains('paper')); } } });
    });
  }

  function intro(XTref, tl) {
    const h = SplitText.create('.gh-h .hx', { type: 'chars', charsClass: 'hc' });
    tl.from('.gh .hero-media img', { scale: 1.3, duration: 2.4, ease: 'expo.out' }, 0)
      .from('.gh .hero-shade', { opacity: 0.4, duration: 1.6, ease: 'power2.out' }, 0)
      .from(h.chars, { yPercent: 120, rotate: 6, duration: 1.3, stagger: 0.018, ease: 'expo.out' }, 0.15)
      .from('.crumb, .hero-lab', { y: 20, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.2)
      .from('.gh .hero-p', { y: 30, opacity: 0, duration: 1, ease: 'expo.out' }, 0.6)
      .from('.gh .hero-cta > *', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0.7)
      .from('.gh .stat', { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0.8)
      .from('.clock', { clipPath: 'inset(100% 0 0 0 round 14px)', duration: 1.4, ease: 'expo.inOut' }, 0.45)
      .from('.clock .hcard-top, .ck-big, .ck-face > *:not(.ck-big), .ck-segs, .clock .hs-badge', { y: 26, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' }, 1.0)
      .add(() => ckGo(0, true), 1.6);
    $$('.gh .cnt').forEach((el, i) => tl.add(XT.counter(el), 0.85 + i * 0.08));
  }

  function init(core) {
    XT = core; ({ $, $$, esc, RM, FINE } = core); G = core.HAS_GSAP;
    clock(); buildPlan(); pods(); cfg(); sheet(); bot(); scope(); faq(); clocks();
    setInterval(clocks, 30000);
    if (!G || RM) still();
  }

  return { qa: QA, init, motion, intro, still: () => {} };
})();
