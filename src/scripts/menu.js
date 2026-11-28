// Menu mobile.
export function menu({ $ }) {
  const mb = $('[data-menu]'), mnav = $('[data-mnav]');
  if (!mb || !mnav) return;
  const apri = (open) => {
    mnav.classList.toggle('hid', !open);
    mb.setAttribute('aria-expanded', String(open));
    mb.textContent = open ? 'Chiudi' : 'Menu';
  };
  mb.addEventListener('click', () => apri(mnav.classList.contains('hid')));
  mnav.addEventListener('click', (e) => { if (e.target.closest('a')) apri(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mnav.classList.contains('hid')) { apri(false); mb.focus(); }
  });
}
