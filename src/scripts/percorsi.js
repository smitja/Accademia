// Selettore dei percorsi: cursore che scorre sotto la voce attiva.
export function percorsi({ $, $$ }) {
  const tabs = $$('[data-tab]'), pns = $$('[data-pn]'), pps = $$('[data-pp]'), box = $('.tabs');
  if (!tabs.length || !box) return;
  function slider() {
    const a = tabs.filter((t) => t.getAttribute('aria-pressed') === 'true')[0];
    if (!a) return;
    box.style.setProperty('--x', a.offsetLeft + 'px');
    box.style.setProperty('--t', a.offsetTop + 'px');
    box.style.setProperty('--wd', a.offsetWidth + 'px');
    box.style.setProperty('--ht', a.offsetHeight + 'px');
  }
  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      const k = t.getAttribute('data-tab');
      tabs.forEach((x) => { x.setAttribute('aria-pressed', String(x === t)); });
      pns.forEach((p) => {
        const on = p.getAttribute('data-pn') === k;
        p.classList.toggle('hid', !on);
        p.classList.remove('in');
        if (on) { void p.offsetWidth; p.classList.add('in'); }
      });
      pps.forEach((p) => { p.classList.toggle('on', p.getAttribute('data-pp') === k); });
      slider();
    });
  });
  slider();
  if (window.ResizeObserver) new ResizeObserver(slider).observe(box);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(slider);
}
