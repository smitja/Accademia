// Filtri del catalogo /corsi: per strumento (famiglia) e per età.
// Senza JS il catalogo è tutto visibile e le pillole di famiglia sono ancore.
// Qui diventano pulsanti a due stati, si aggiunge il filtro per età e il numero di risultati viene annunciato.
function filtroCorsi(root) {
  const $$ = (s, da = root) => Array.prototype.slice.call(da.querySelectorAll(s));
  const pillole = $$('[data-f]');
  const sezioni = $$('[data-famiglia]');
  const lista = root.querySelector('[data-lista]');
  const conta = root.querySelector('[data-conta]');
  const vuoto = root.querySelector('[data-vuoto]');
  const barra = root.querySelector('.co-f');
  if (!pillole.length || !sezioni.length || !lista || !conta) return;

  const totale = Number(conta.getAttribute('data-totale')) || $$('[data-corso]').length;
  const calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const valori = { famiglia: [''], eta: [''] };
  pillole.forEach((p) => { valori[p.getAttribute('data-f')].push(p.getAttribute('data-v')); });
  const stato = { famiglia: '', eta: '' };
  const quanti = (n) => n + (n === 1 ? ' corso' : ' corsi');
  const nome = (f) => {
    const p = pillole.filter((x) => x.getAttribute('data-f') === f && x.getAttribute('data-v') === stato[f])[0];
    return p ? p.getAttribute('data-nome') : '';
  };

  function applica() {
    let visibili = 0;
    sezioni.forEach((sez) => {
      const fam = sez.getAttribute('data-famiglia');
      const dentro = !stato.famiglia || fam === stato.famiglia;
      let n = 0;
      $$('[data-corso]', sez).forEach((el) => {
        const ok = dentro && (!stato.eta || (' ' + el.getAttribute('data-eta') + ' ').indexOf(' ' + stato.eta + ' ') > -1);
        el.classList.toggle('hid', !ok);
        $$('[data-con="' + el.getAttribute('data-corso') + '"]', sez).forEach((x) => { x.classList.toggle('hid', !ok); });
        if (ok) n += 1;
      });
      $$('.co-cards', sez).forEach((g) => { g.classList.toggle('hid', !g.querySelector('[data-corso]:not(.hid)')); });
      sez.classList.toggle('hid', n === 0);
      const etichetta = sez.querySelector('[data-nf]');
      if (etichetta) etichetta.textContent = quanti(n);
      visibili += n;
    });

    // La propedeutica riguarda solo i bambini: con quel filtro sale in cima al catalogo.
    const prop = sezioni.filter((s) => s.getAttribute('data-famiglia') === 'propedeutica')[0];
    if (prop) {
      if (stato.eta === 'bambini') lista.insertBefore(prop, lista.firstChild);
      else lista.appendChild(prop);
    }

    pillole.forEach((p) => { p.setAttribute('aria-pressed', String(stato[p.getAttribute('data-f')] === p.getAttribute('data-v'))); });
    const attivi = [nome('famiglia'), nome('eta')].filter(Boolean);
    conta.textContent = attivi.length ? quanti(visibili) + ' su ' + totale + ': ' + attivi.join(', ') : quanti(totale);
    if (vuoto) vuoto.classList.toggle('hid', visibili > 0);
    $$('[data-azzera]').forEach((b) => { if (b.classList.contains('co-az')) b.classList.toggle('hid', !attivi.length); });
    root.classList.toggle('co-filtrato', attivi.length > 0);
  }

  // Dopo un filtro il catalogo si accorcia: se la sua testa è finita sopra la barra, la riporta in vista.
  function riallinea() {
    const sotto = barra ? barra.getBoundingClientRect().bottom : 0;
    const y = root.getBoundingClientRect().top;
    const inizio = lista.getBoundingClientRect().top;
    if (y < 0 && inizio < sotto) window.scrollTo({ top: window.scrollY + y + 1, behavior: calmo ? 'auto' : 'smooth' });
  }

  function indirizzo() {
    if (!window.history || !history.replaceState) return;
    const u = new URL(location.href);
    ['famiglia', 'eta'].forEach((k) => { if (stato[k]) u.searchParams.set(k, stato[k]); else u.searchParams.delete(k); });
    u.hash = '';
    history.replaceState(null, '', u);
  }

  function scegli(f, v) {
    // Premere di nuovo la pillola attiva toglie il filtro.
    stato[f] = stato[f] === v ? '' : v;
    applica();
    indirizzo();
    riallinea();
  }

  $$('[data-solo-js]').forEach((el) => { el.hidden = false; });
  pillole.forEach((p) => {
    if (p.tagName === 'A') {
      p.setAttribute('role', 'button');
      p.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); p.click(); } });
    }
    p.addEventListener('click', (e) => {
      e.preventDefault();
      scegli(p.getAttribute('data-f'), p.getAttribute('data-v'));
    });
  });
  $$('[data-azzera]').forEach((b) => {
    b.addEventListener('click', () => {
      stato.famiglia = ''; stato.eta = '';
      applica(); indirizzo();
      const prima = pillole[0];
      if (prima) prima.focus();
    });
  });

  // Filtri già scelti nell'indirizzo: /corsi?famiglia=archi&eta=bambini
  const iniziali = new URLSearchParams(location.search);
  ['famiglia', 'eta'].forEach((k) => {
    const v = iniziali.get(k);
    if (v && valori[k].indexOf(v) > -1) stato[k] = v;
  });
  applica();
}

const catalogo = document.querySelector('[data-catalogo]');
if (catalogo) filtroCorsi(catalogo);
