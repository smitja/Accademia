// Scala degli esami: evidenzia i livelli fino a quello scelto e ne mostra la lettura.
// Le letture sono scritte nel markup (data-a, data-b su ogni barra), così restano nei dati.
export function scala({ $$ }) {
  $$('[data-scala]').forEach((sc) => {
    const bars = Array.prototype.slice.call(sc.querySelectorAll('[data-g]'));
    const ra = sc.querySelector('[data-rd="a"]'), rb = sc.querySelector('[data-rd="b"]');
    if (!bars.length || !ra || !rb) return;
    const base = [ra.textContent, rb.textContent];
    const show = (n) => {
      bars.forEach((b) => { b.classList.toggle('hot', n > 0 && Number(b.getAttribute('data-g')) <= n); });
      const b = bars.filter((x) => Number(x.getAttribute('data-g')) === n)[0];
      if (!n || !b) { ra.textContent = base[0]; rb.textContent = base[1]; }
      else { ra.textContent = b.getAttribute('data-a'); rb.textContent = b.getAttribute('data-b'); }
    };
    bars.forEach((b) => {
      const n = Number(b.getAttribute('data-g'));
      b.addEventListener('pointerenter', () => show(n));
      b.addEventListener('focus', () => show(n));
      b.addEventListener('click', () => show(n));
    });
    sc.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(0); });
  });
}
