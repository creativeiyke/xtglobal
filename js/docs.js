/* Contest written pages: reveal on scroll, current section in the header, print. */
(() => {
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* reveal */
  const rv = $$('.rv');
  if (RM || !('IntersectionObserver' in window)) rv.forEach((e) => e.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach((e) => io.observe(e));
  }

  /* current section in the header nav */
  const links = $$('.hd-nav a[href^="#"]');
  const secs = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (secs.length) {
    const mark = () => {
      const y = innerHeight * 0.3;
      let cur = null;
      secs.forEach((s) => { if (s.getBoundingClientRect().top < y) cur = s; });
      links.forEach((a) => a.classList.toggle('cur', !!cur && a.getAttribute('href') === '#' + cur.id));
    };
    addEventListener('scroll', mark, { passive: true }); mark();
  }

  /* print the one-page note */
  $$('.js-print').forEach((b) => b.addEventListener('click', () => {
    try { window.print(); } catch (_) { /* frames that block printing */ }
  }));

  window.XTDocs = { $$, RM };
})();
