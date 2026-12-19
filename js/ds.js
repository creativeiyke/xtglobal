/* Blueprint v3 guide: builds the token tables and makes the specimens behave like the live pages. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- colour ---------- */
  const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const GROUPS = [
    ['Grounds', [
      ['ink-950', '#071528', 'Hero, statement and closing chapters.', [['#f3f1eb', 'light text']]],
      ['navy-900', '#0b1f3a', 'XTGlobal navy. Second dark ground, panels, body text on paper.', [['#f3f1eb', 'light text']]],
      ['paper-100', '#f6f4ef', 'The light chapter ground.', [['#0b1f3a', 'navy text']]],
      ['paper-50', '#fbfaf7', 'Mega menu, assistant, index panel, footer.', [['#0b1f3a', 'navy text']]],
      ['white', '#ffffff', 'Proof cards only: In Focus, week clock, light result card.', [['#1b5e9b', 'sky-700 links']]],
      ['sky-700 ground', '#1b5e9b', 'The closing GCC call to action. Nowhere else.', [['#ffffff', 'white text']]]]],
    ['Text', [
      ['paper-ink', '#f3f1eb', 'Text on ink and navy.', [['#071528', 'ink']]],
      ['slate-100', '#b8c6d8', 'Lead paragraphs on ink.', [['#071528', 'ink']]],
      ['slate-200', '#8fa6c2', 'Mono labels on ink.', [['#071528', 'ink']]],
      ['hero-muted', '#9fb4cd', 'Second clause of hero headlines.', [['#071528', 'ink']]],
      ['text-2', '#4a5b73', 'Lead and secondary copy on paper.', [['#f6f4ef', 'paper']]],
      ['navy-500', '#5d6f87', 'Small labels on paper and white.', [['#f6f4ef', 'paper'], ['#ffffff', 'white']]],
      ['slate-400', '#7a8ba2', 'Muted headline clause on paper. Large text only.', [['#f6f4ef', 'paper']]]]],
    ['Action and focus', [
      ['sky-400', '#1e9bd7', 'The action colour: primary fill with an ink label.', [['#071528', 'ink label']]],
      ['sky-300', '#67ccf4', 'Hover fill; links, keywords and live lines on ink.', [['#071528', 'ink']]],
      ['sky-700', '#1b5e9b', 'Links, current item and focus ring on paper.', [['#f6f4ef', 'paper'], ['#ffffff', 'white']]]]],
    ['Signal and state', [
      ['amber-500', '#c9731f', 'Vector and live markers only. Never a button.', [['#071528', 'ink']]],
      ['amber-text', '#8a4a10', 'Amber words on paper, such as “Please confirm”.', [['#fbeee0', 'tint']]],
      ['danger', '#b42335', 'Errors on paper, always with words.', [['#f6f4ef', 'paper']]],
      ['danger-ink', '#f4a596', 'Errors on ink, always with words.', [['#0b1f3a', 'navy']]],
      ['success', '#2b7a4b', 'Confirmations, always with words.', [['#f6f4ef', 'paper']]]]],
    ['Data: role tints for team shape', [
      ['role-1', '#d5e9fb', 'Largest role in the pod.', []], ['role-2', '#93c6ef', 'Second role.', []], ['role-3', '#5d93cc', 'Third role.', []], ['role-4', '#3c6aa6', 'Fourth role.', []], ['role-lead', '#f3f1eb', 'Pod leadership.', []]]],
    ['Logo facets: bridge chapter only', [
      ['facet-light', '#67ccf4', 'Chevron facet, light.', []], ['facet-mid', '#1e9bd7', 'Chevron facet, mid.', []], ['facet-deep', '#1b5e9b', 'Chevron facet, deep.', []], ['facet-shadow', '#2a2e5c', 'Chevron facet, shadow.', []]]]
  ];
  const sw = $('#swatches');
  if (sw) sw.innerHTML = GROUPS.map(([g, list]) => `<div class="cgrp rv"><span class="lab">${esc(g)}</span><div class="sws">${list.map(([n, hex, role, pairs]) => {
    const fg = lum(hex) > 0.4 ? '#0b1f3a' : '#f3f1eb';
    const chips = pairs.map(([b, l]) => { const r = ratio(hex, b); const cls = r >= 4.5 ? 'aa' : r >= 3 ? 'lg' : ''; return `<span class="${cls}">${r.toFixed(1)}:1 with ${esc(l)}${r >= 4.5 ? ' · AA' : r >= 3 ? ' · large only' : ''}</span>`; }).join('');
    return `<div class="sw"><div class="sw-c" style="background:${hex};color:${fg};${hex === '#ffffff' || hex === '#fbfaf7' || hex === '#f6f4ef' ? 'box-shadow:inset 0 -1px 0 #e3e7ed' : ''}"><span>${hex.toUpperCase()}</span></div><div class="sw-b"><b>${esc(n)}</b><p>${esc(role)}</p>${chips ? `<div class="cr-chips">${chips}</div>` : ''}</div></div>`;
  }).join('')}</div></div>`).join('');

  /* ---------- spacing ---------- */
  const SP = [['space-1', 8, 'Icon and chip gaps'], ['space-2', 16, 'Stack gaps in panels'], ['space-3', 24, 'Column gaps, mobile gutter'], ['space-4', 28, 'Grid gap in rows and stats'], ['space-5', 36, 'Label to headline'], ['space-6', 48, 'Card padding'], ['space-7', 72, 'Heading block to content'], ['space-8', 96, 'Gutter on wide screens'], ['space-9', 150, 'Short chapters'], ['space-10', 192, 'Chapter padding']];
  const spb = $('#spacing');
  if (spb) spb.innerHTML = SP.map(([n, v, d]) => `<div class="sp"><code>${n} · ${v}</code><i style="width:${(v / 192 * 100).toFixed(1)}%"></i><span>${esc(d)}</span></div>`).join('');

  /* reveal the swatch groups added above */
  if ('IntersectionObserver' in window && !RM) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('#swatches .rv').forEach((e) => io.observe(e));
  } else $$('#swatches .rv').forEach((e) => e.classList.add('in'));

  /* ---------- easing replay ---------- */
  const er = $('.ease-run');
  const playEase = () => { if (!er || RM) return; er.classList.remove('go'); void er.offsetWidth; er.classList.add('go'); };
  $('.js-ease') && $('.js-ease').addEventListener('click', playEase);
  if (er && 'IntersectionObserver' in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { playEase(); o.disconnect(); } }).observe(er);

  /* ---------- count-up ---------- */
  const count = () => $$('.js-count').forEach((el) => {
    const to = +el.dataset.to; if (RM) { el.textContent = to; return; }
    const t0 = performance.now(), d = 1600, ease = (x) => 1 - Math.pow(2, -10 * x);
    const step = (t) => { const p = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (p >= 1 ? 1 : ease(p))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  $('.js-recount') && $('.js-recount').addEventListener('click', count);

  /* ---------- In Focus card ---------- */
  const IF = [
    { k: 'GCC-as-a-Service', h: 'Your Own Capability Center, Live in Weeks', p: 'Start from <strong>10 seats</strong> and go live in <strong>6–8 weeks</strong> on campuses we own, then build, operate and transfer on your terms.', a: 'Plan your GCC', b: ['200,000+ sq ft', 'Owned campuses in Visakhapatnam and Hyderabad'], ic: '<path d="M4 21V5.5L12 3l8 2.5V21M2.5 21h19M9.5 21v-4.5h5V21M8 8.5h1.5M8 12.5h1.5M14.5 8.5H16M14.5 12.5H16"/>' },
    { k: 'Circulus · AP Automation', h: 'Accounts Payable, Off the Keyboard', p: 'Invoices captured, matched and approved in one flow, built by XTGlobal for <strong>Enterprise</strong> and <strong>Mid-Market</strong> finance teams.', a: 'See Circulus', b: ['Built by XTGlobal', 'Our own SaaS product, live at circulus.io'], ic: '<path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2zM9 7.5h6M9 11h6M9 14.5h3.5"/>' },
    { k: 'Public Sector', h: 'Chosen by Three US State Agencies', p: '<strong>3</strong> state agency programs won in <strong>2025–26</strong>, delivered with <strong>ISO 27001</strong> and <strong>CMMI ML3</strong> practices built in.', a: 'Talk to our team', b: ['NSE · BSE listed', 'Publicly listed parent company in India'], ic: '<path d="M2.5 9.5 12 4l9.5 5.5M4 21h16M5.5 18V11M10 18V11M14 18V11M18.5 18V11M3 21h18"/>' }
  ];
  let ifi = 0;
  const card = $('.spec .hcard:not(.clock)');
  const drawIF = () => {
    const d = IF[ifi], hs = $('.hs', card);
    hs.innerHTML = `<span class="hs-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${d.ic}</svg></span><span class="hs-k">${d.k}</span><h3>${d.h}</h3><p>${d.p}</p><a href="index.html"><span>${d.a}</span><b aria-hidden="true">→</b></a><div class="hs-badge"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="14" stroke-dasharray="2 3"/><path d="m14 20.5 4 4 8-9"/></svg><div><b>${d.b[0]}</b><span>${d.b[1]}</span></div></div>`;
    $('.hcard-n b', card).textContent = '0' + (ifi + 1);
    $$('.hcard-bars i', card).forEach((f, j) => { f.style.transform = `scaleX(${j < ifi ? 1 : j === ifi ? 0.45 : 0})`; });
    if (!RM) hs.animate([{ opacity: 0, transform: 'translateX(28px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
  if (card) {
    $$('.js-if', card).forEach((b) => b.addEventListener('click', () => { ifi = (ifi + +b.dataset.d + 3) % 3; drawIF(); }));
    $$('.hcard-bars button', card).forEach((b, i) => b.addEventListener('click', () => { ifi = i; drawIF(); }));
  }

  /* ---------- assistant answer ---------- */
  const sb = $('.js-stream');
  if (sb) sb.addEventListener('click', () => {
    const box = $('.js-ans'); sb.hidden = true;
    const svg = $('.spec .pn .pn-t'); svg.classList.add('think');
    box.innerHTML = '<div class="sk" style="width:92%"></div><div class="sk" style="width:84%;margin-top:8px"></div><div class="sk" style="width:60%;margin-top:8px"></div>';
    const txt = 'Six to eight weeks from signature to a live team. You choose an Innovation, Operational or Hybrid pod; we build the team, run the infrastructure and hand you the controls.';
    setTimeout(() => {
      svg.classList.remove('think');
      box.innerHTML = '<p class="caret"></p>';
      const p = $('p', box); let i = 0;
      const tick = () => { i += RM ? txt.length : 3; p.textContent = txt.slice(0, i); if (i < txt.length) setTimeout(tick, 16); else { p.classList.remove('caret'); box.insertAdjacentHTML('beforeend', '<div class="src" style="margin-top:12px"><a href="gcc.html"><i>1</i>GCC-as-a-Service</a><a href="gcc.html"><i>2</i>Pod configurator</a></div><div class="disc" style="margin-top:12px">Machine-generated from our published pages. Check the sources before relying on it.</div><div class="pn-acts" style="margin-top:12px"><a href="index.html">Talk to a Person</a></div>'); sb.hidden = false; $('span', sb).textContent = 'Play it again'; } };
      tick();
    }, RM ? 0 : 1100);
  });

  /* ---------- toggles ---------- */
  $$('.js-opts').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('.opt'); if (!b) return; $$('.opt', g).forEach((o) => { o.classList.toggle('on', o === b); o.setAttribute('aria-pressed', o === b); }); }));
  $$('.js-lanes').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('.lr'); if (!b) return; $$('.lr', g).forEach((o) => o.classList.toggle('on', o === b)); }));
  $$('.js-seg').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', g).forEach((o) => o.setAttribute('aria-pressed', o === b)); }));
  const rng = $('.js-rng');
  if (rng) rng.addEventListener('input', () => { $('.js-size-n').textContent = rng.value; rng.style.setProperty('--p', ((rng.value - rng.min) / (rng.max - rng.min) * 100).toFixed(1) + '%'); });
  $$('.js-faq').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const fq = b.closest('.fq'), open = !fq.classList.contains('open'); fq.classList.toggle('open', open); b.setAttribute('aria-expanded', open); $('.fa', fq).hidden = !open; }));

  /* ---------- delivery band ---------- */
  const sun = $('#sun-demo');
  if (sun) {
    const off = (tz) => { const d = new Date(), p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d).forEach((x) => { p[x.type] = x.value; }); let o = (+p.hour * 60 + +p.minute) - (d.getUTCHours() * 60 + d.getUTCMinutes()); if (o > 720) o -= 1440; if (o < -720) o += 1440; return o; };
    const here = -new Date().getTimezoneOffset();
    const C = [['Plano, Texas', 'America/Chicago', '#1b5e9b'], ['Hyderabad', 'Asia/Kolkata', '#1e9bd7'], ['Visakhapatnam', 'Asia/Kolkata', '#67ccf4']];
    const draw = () => {
      const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
      sun.innerHTML = C.map(([n, tz, fill]) => {
        const shift = (here - off(tz)) / 60, a = ((9 + shift) % 24 + 24) % 24, segs = a + 9 <= 24 ? [[a, 9]] : [[a, 24 - a], [0, a + 9 - 24]];
        const lt = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(now), h = +lt.slice(0, 2), on = h >= 9 && h < 18;
        return `<div class="sunr"><div><b>${esc(n)}</b><small><code>${lt}</code> · ${on ? '<span class="live"></span>Working now' : 'Off shift, on call'}</small></div><div class="trk">${segs.map(([l, w]) => `<div class="bar" style="left:${(l / 24 * 100).toFixed(2)}%;width:${(w / 24 * 100).toFixed(2)}%;background:${fill}"></div>`).join('')}<i class="now" style="left:${(mins / 1440 * 100).toFixed(2)}%"></i></div></div>`;
      }).join('');
    };
    draw(); setInterval(draw, 60000);
  }

  /* ---------- week clock ---------- */
  const WEEKS = [['Discovery', 'Pod Design', 'We agree roles, seats, controls and service levels with you, line by line.'], ['Contracts', 'Governance Signed', 'Contracts, governance and SLAs are signed, and your room is allocated on our campus.'], ['Fit-out', 'Your Room Takes Shape', 'Desks, access control and meeting space are set up in your dedicated suite.'], ['Hiring', 'Your Interviewers, Every Panel', 'We source to your role mix and you approve every hire. Hiring is the critical path.'], ['Network', 'A Segment of Your Own', 'Your network segment, endpoints and encrypted link back to you are built and tested.'], ['Onboarding', 'Knowledge Transfer', 'New joiners learn your systems, tools and ways of working alongside your people.'], ['Parallel run', 'Side by Side', 'The pod works your backlog in parallel with your team, against agreed measures.'], ['Go live', 'Controls Handed to You', 'The pod takes the work on, and access, code and governance sit with you.']];
  let wk = 3;
  const segs = $('.js-segs');
  const drawWk = () => {
    $('.js-wn').textContent = '0' + (wk + 1); $('.js-wk-k').textContent = WEEKS[wk][0]; $('.js-wk-h').textContent = WEEKS[wk][1]; $('.js-wk-p').textContent = WEEKS[wk][2];
    $$('button', segs).forEach((b, i) => { b.classList.toggle('on', i === wk); $('i', b).style.transform = `scaleX(${i <= wk ? 1 : 0})`; });
  };
  if (segs) {
    segs.innerHTML = WEEKS.map((w, i) => `<button type="button" aria-label="Week ${i + 1}, ${w[0]}"><i style="transition:transform .5s cubic-bezier(.16,1,.3,1)"></i>W${i + 1}</button>`).join('');
    segs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; wk = $$('button', segs).indexOf(b); drawWk(); });
    $$('.js-wk').forEach((b) => b.addEventListener('click', () => { wk = (wk + +b.dataset.d + 8) % 8; drawWk(); }));
    drawWk();
  }

  /* ---------- pod tabs and team grid ---------- */
  const ROLE_C = ['#d5e9fb', '#93c6ef', '#5d93cc', '#3c6aa6', '#f3f1eb'];
  const PODS = [
    ['Innovation', 'Build new products, platforms and AI', 'Two hours of overlap with Plano each day', [['Product engineering', 50], ['Data and applied AI', 20], ['QA and automation', 15], ['UX and design', 5]]],
    ['Operational', 'Run, support and modernise what you have', 'Around the clock on weekdays', [['Service desk and support', 40], ['Cloud and infrastructure ops', 25], ['Application maintenance', 20], ['Security monitoring', 5]]],
    ['Hybrid', 'Build and run in one dedicated team', 'A build shift plus a US-hours run shift', [['Engineering', 35], ['Run and support', 30], ['QA and automation', 15], ['Data and applied AI', 10]]]
  ];
  const mix = (m, n) => { const lead = Math.max(2, Math.round(n * 0.1)), rest = n - lead, tot = m.reduce((a, r) => a + r[1], 0), raw = m.map((r) => rest * r[1] / tot), fl = raw.map(Math.floor); let left = rest - fl.reduce((a, b) => a + b, 0); raw.map((v, i) => [v - fl[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { fl[i]++; left--; } }); return m.map((r, i) => [r[0], fl[i]]).concat([['Pod leadership', lead]]); };
  const pzT = $('.js-pz'), pzG = $('.js-pz-grid');
  let pz = 2;
  const drawPz = (anim) => {
    $$('.pz-tab', pzT).forEach((b, i) => { b.setAttribute('aria-selected', i === pz); b.tabIndex = i === pz ? 0 : -1; });
    const m = mix(PODS[pz][3], 60), cols = []; m.forEach(([, n], i) => { for (let k = 0; k < n; k++) cols.push(ROLE_C[i]); });
    $$('i', pzG).forEach((c, i) => { const go = () => { c.style.background = cols[i]; }; if (anim && !RM) setTimeout(go, i * 12); else go(); });
    $('.js-pz-leg').innerHTML = m.map(([t, n], i) => `<span><i style="background:${ROLE_C[i]}"></i>${esc(t)} <b>${n}</b></span>`).join('');
    $('.js-pz-shift').textContent = PODS[pz][2];
  };
  if (pzT) {
    pzT.innerHTML = PODS.map((p, i) => `<button type="button" role="tab" class="pz-tab" aria-selected="false"><span class="lab">Pod 0${i + 1}</span><b>${p[0]}</b><span class="pz-d">${esc(p[1])}</span><i aria-hidden="true"></i></button>`).join('');
    pzG.innerHTML = Array.from({ length: 60 }, () => '<i style="transition:background .4s"></i>').join('');
    pzT.addEventListener('click', (e) => { const b = e.target.closest('.pz-tab'); if (!b) return; pz = $$('.pz-tab', pzT).indexOf(b); drawPz(true); });
    pzT.addEventListener('keydown', (e) => { if (!/Arrow(Left|Right)/.test(e.key)) return; pz = (pz + (e.key === 'ArrowRight' ? 1 : 2)) % 3; drawPz(true); $$('.pz-tab', pzT)[pz].focus(); });
    drawPz(false);
  }

  /* ---------- build, operate, transfer ---------- */
  const BOT = [['Facility and seats', [1, 1, 0], ['On our campus, run by us', 'On our campus, run by us', 'Moves to your entity']], ['Hiring and HR', [1, 0.8, 0], ['We hire, you approve', 'We hire, you approve', 'Your HR, your people']], ['Day-to-day operations', [0.8, 0.55, 0], ['Run with your leads', 'Run to your SLAs', 'Run by your managers']], ['Code, data and IP', [0, 0, 0], ['Yours from day one', 'Yours from day one', 'Yours from day one']]];
  const bt = $('.js-bot'), br = $('.js-bot-rows');
  const drawBot = (p) => {
    br.innerHTML = BOT.map(([t, v, s]) => `<div class="br"><div class="br-h"><span>${esc(t)}</span><em>${esc(s[p])}</em></div><div class="br-k"><i class="br-x" style="width:${v[p] * 100}%"></i><i class="br-y" style="width:${(1 - v[p]) * 100}%"></i></div></div>`).join('');
    $$('button', bt).forEach((b, i) => { b.classList.toggle('on', i === p); b.setAttribute('aria-selected', i === p); });
    bt.style.setProperty('--f', p / 2);
  };
  if (bt) { bt.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) drawBot(+b.dataset.p); }); drawBot(0); }

  /* ---------- launch calendar ---------- */
  const ca = $('.js-cal-a');
  if (ca) {
    const d = new Date(), add = ((8 - d.getDay()) % 7) || 7, start = new Date(d.getFullYear(), d.getMonth(), d.getDate() + add), live = new Date(start.getTime() + 6 * 7 * 864e5);
    const f = (x) => x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    ca.textContent = f(start); $('.js-cal-b').textContent = f(live);
  }

  /* ---------- state labels for the stacked mobile matrix ---------- */
  document.querySelectorAll('.states').forEach((g) => {
    const names = ['Default', 'Hover', 'Focus', 'Disabled']; let i = -1;
    [...g.children].forEach((c) => { if (c.classList.contains('sl')) i = 0; else if (!c.classList.contains('hd-row') && i >= 0 && i < 4 && c.firstElementChild) c.dataset.s = names[i++]; });
  });
})();
