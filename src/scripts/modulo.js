// Modulo contatti: argomento precompilato, validazione, stati di invio.
// data-modo sul form: "invio" (endpoint configurato) oppure "anteprima" (nessun invio, dichiarato).
export function modulo({ $, $$ }) {
  const form = $('[data-form]'), ok = $('[data-ok]');
  if (!form || !ok) return;
  const sel = form.elements['int'];
  const scegli = (v) => {
    if (!sel || !v) return false;
    const o = Array.prototype.filter.call(sel.options, (x) => x.value.toLowerCase() === String(v).toLowerCase())[0];
    if (o) sel.value = o.value;
    return !!o;
  };

  // Da un link nella stessa pagina (data-int) o da un'altra pagina (?interesse=).
  $$('[data-int]').forEach((a) => {
    a.addEventListener('click', () => {
      scegli(a.getAttribute('data-int'));
      form.classList.remove('hid'); ok.classList.add('hid');
    });
  });
  try { scegli(new URLSearchParams(location.search).get('interesse')); } catch (e) {}

  const send = $('[data-send]'), sendL = $('[data-send-l]'), sp = $('[data-sp]'), ko = $('[data-ko]');
  const testoInvio = sendL.textContent;
  const err = (k, bad) => {
    form.elements[k].setAttribute('aria-invalid', String(bad));
    $('[data-er="' + k + '"]').classList.toggle('hid', !bad);
  };
  ['nome', 'tel'].forEach((k) => { form.elements[k].addEventListener('input', () => err(k, false)); });

  const attesa = (on) => {
    send.disabled = on;
    sendL.textContent = on ? 'Invio in corso' : testoInvio;
    sp.classList.toggle('hid', !on);
  };
  const riuscito = (nome, tel) => {
    $('[data-ok-n]').textContent = nome.split(' ')[0];
    $('[data-ok-t]').textContent = 'Argomento: ' + sel.value + '. La segreteria richiama al ' + tel.trim() + ' negli orari di apertura.';
    form.classList.add('hid'); ok.classList.remove('hid');
    ok.setAttribute('tabindex', '-1'); ok.focus({ preventScroll: true });
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.elements.nome.value.trim(), tel = form.elements.tel.value;
    const eN = nome.length < 2, eT = tel.replace(/\D/g, '').length < 6;
    err('nome', eN); err('tel', eT);
    if (eN || eT) { form.elements[eN ? 'nome' : 'tel'].focus(); return; }
    if (ko) ko.classList.add('hid');
    attesa(true);

    if (form.getAttribute('data-modo') !== 'invio') {
      // Anteprima di design: nessun dato lascia il browser.
      setTimeout(() => { attesa(false); riuscito(nome, tel); }, 900);
      return;
    }
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); attesa(false); riuscito(nome, tel); })
      .catch(() => { attesa(false); if (ko) ko.classList.remove('hid'); });
  });
  $('[data-again]').addEventListener('click', () => {
    form.elements.msg.value = '';
    ok.classList.add('hid'); form.classList.remove('hid');
  });
}
