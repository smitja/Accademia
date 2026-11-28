// Copia del numero di telefono.
export function copia({ $$ }) {
  $$('[data-copy]').forEach((cp) => {
    const cpL = cp.querySelector('[data-copy-l]');
    const testo = cpL.textContent;
    cp.addEventListener('click', () => {
      try {
        navigator.clipboard.writeText(cp.getAttribute('data-copy') || '').then(() => {
          cpL.textContent = 'Numero copiato';
          setTimeout(() => { cpL.textContent = testo; }, 1800);
        }).catch(() => {});
      } catch (e) {}
    });
  });
}
