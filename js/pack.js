/* Contest index switcher: opens the small list of entry pages before the header logo. */
(() => {
  const b = document.querySelector('.xp-b'), p = document.getElementById('xp-p');
  if (!b || !p) return;
  let t;
  const open = () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    clearTimeout(t); p.hidden = false; b.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('on')));
  };
  const close = (focus) => {
    if (b.getAttribute('aria-expanded') !== 'true') return;
    b.setAttribute('aria-expanded', 'false'); p.classList.remove('on');
    t = setTimeout(() => { p.hidden = true; }, 260);
    if (focus) b.focus();
  };
  b.addEventListener('click', (e) => { e.stopPropagation(); b.getAttribute('aria-expanded') === 'true' ? close() : open(); });
  document.addEventListener('click', (e) => { if (!p.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') close(true); });
  p.addEventListener('focusout', (e) => { if (!p.contains(e.relatedTarget) && e.relatedTarget !== b) close(); });
})();
