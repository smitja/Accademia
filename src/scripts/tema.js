// Varianti di colore per la presentazione: tasti 1, 2, 3. Nessun controllo visibile a schermo.
// Attivo solo se la radice ha data-temi (build di anteprima e sviluppo). La scelta resta tra una pagina e l'altra.
const CHIAVE = 'mm-tema';

export function tema({ root }) {
  if (!root.hasAttribute('data-temi')) return;
  const html = document.documentElement;
  let timer;
  const applica = (t) => {
    clearTimeout(timer);
    html.classList.add('cambio-tema');
    if (t === '1') html.removeAttribute('data-tema');
    else html.setAttribute('data-tema', t);
    try { if (t === '1') localStorage.removeItem(CHIAVE); else localStorage.setItem(CHIAVE, t); } catch (e) {}
    timer = setTimeout(() => html.classList.remove('cambio-tema'), 500);
  };
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === '1' || e.key === '2' || e.key === '3') applica(e.key);
  });
}
