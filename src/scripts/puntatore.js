// Dettagli per mouse: pulsante magnetico e foto che segue il puntatore.
export function puntatore({ $, $$, calm, fine }) {
  if (!fine || calm) return;
  $$('[data-mag]').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
  const hero = $('.hero'), par = $('[data-par]');
  if (hero && par) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      par.style.translate = (((e.clientX - r.left) / r.width - 0.5) * -14).toFixed(1) + 'px ' + (((e.clientY - r.top) / r.height - 0.5) * -10).toFixed(1) + 'px';
    });
    hero.addEventListener('pointerleave', () => { par.style.translate = ''; });
  }
}
