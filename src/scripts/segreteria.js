// Stato della segreteria, calcolato sull'ora di Roma.
// Gli orari arrivano da src/data/contatti.yaml tramite l'attributo data-orari della radice.
export function statoSegreteria(fasce, adesso = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(adesso);
    const get = (k) => parts.filter((x) => x.type === k)[0].value;
    const d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const m = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
    const minuti = (t) => { const p = String(t).split(':'); return Number(p[0]) * 60 + Number(p[1] || 0); };
    // g: 0 domenica ... 6 sabato. Nei dati: 1 lunedì ... 7 domenica.
    const fascia = (g) => {
      const n = g === 0 ? 7 : g;
      const f = fasce.filter((x) => n >= x.da && n <= x.a)[0];
      return f ? [minuti(f.apre), minuti(f.chiude)] : null;
    };
    const ora = (x) => ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + (x % 60)).slice(-2);
    const oggi = fascia(d);
    if (oggi && m >= oggi[0] && m < oggi[1]) return { on: true, giorno: d, breve: 'aperta fino alle ' + ora(oggi[1]), lungo: 'Segreteria aperta ora, fino alle ' + ora(oggi[1]) };
    if (oggi && m < oggi[0]) return { on: false, giorno: d, breve: 'apre oggi alle ' + ora(oggi[0]), lungo: 'Segreteria chiusa, apre oggi alle ' + ora(oggi[0]) };
    const nomi = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
    for (let i = 1; i <= 7; i++) {
      const n = (d + i) % 7;
      if (fascia(n)) {
        const q = (i === 1 ? 'domani' : nomi[n]) + ' alle ' + ora(fascia(n)[0]);
        return { on: false, giorno: d, breve: 'chiusa, riapre ' + q, lungo: 'Segreteria chiusa, riapre ' + q };
      }
    }
  } catch (e) {}
  return null;
}

export function segreteria({ root, $$ }) {
  let fasce;
  try { fasce = JSON.parse(root.getAttribute('data-orari')); } catch (e) { return; }
  if (!fasce || !fasce.length) return;
  function stato() {
    const o = statoSegreteria(fasce);
    if (!o) return;
    $$('[data-st]').forEach((el) => { el.textContent = o[el.getAttribute('data-st')]; });
    $$('[data-dot]').forEach((el) => { el.classList.toggle('on', o.on); });
    // Riga di oggi nella tabella orari (pagina contatti). 1 lunedì ... 7 domenica.
    const oggi = o.giorno === 0 ? 7 : o.giorno;
    $$('[data-giorno]').forEach((el) => {
      const [da, a] = el.getAttribute('data-giorno').split('-').map(Number);
      el.classList.toggle('oggi', oggi >= da && oggi <= (a || da));
    });
    root.classList.toggle('live', o.on);
  }
  stato();
  setInterval(stato, 60000);
}
