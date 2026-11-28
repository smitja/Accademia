// Numeri che contano quando entrano in vista. Il valore finale è già scritto nel markup.
export function contatori({ $$, calm }) {
  const nums = $$('[data-n]');
  if (calm || !window.IntersectionObserver || !nums.length) return;
  const fmt = (v, sep) => { const s = String(v); return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : s; };
  const io = new IntersectionObserver((es) => {
    es.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target, to = Number(el.getAttribute('data-n')), from = Number(el.getAttribute('data-from') || 0), sep = el.hasAttribute('data-sep');
      let t0 = null;
      const step = (t) => {
        if (t0 === null) t0 = t;
        const p = Math.min(1, (t - t0) / 1400), k = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(Math.round(from + (to - from) * k), sep);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  nums.forEach((n) => io.observe(n));
}
