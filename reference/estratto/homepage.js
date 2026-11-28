function mmInit(root) {
  if (!root || root.__mm) return;
  root.__mm = true;
  var $ = function (s) { return root.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Stato della segreteria (lun-ven 10-19, sab 9-12, ora di Roma)
  function orari() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var get = function (k) { return parts.filter(function (x) { return x.type === k; })[0].value; };
      var d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      var m = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
      var fascia = function (g) { return g >= 1 && g <= 5 ? [600, 1140] : g === 6 ? [540, 720] : null; };
      var ora = function (x) { return ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + (x % 60)).slice(-2); };
      var oggi = fascia(d);
      if (oggi && m >= oggi[0] && m < oggi[1]) return { on: true, breve: 'aperta fino alle ' + ora(oggi[1]), lungo: 'Segreteria aperta ora, fino alle ' + ora(oggi[1]) };
      if (oggi && m < oggi[0]) return { on: false, breve: 'apre oggi alle ' + ora(oggi[0]), lungo: 'Segreteria chiusa, apre oggi alle ' + ora(oggi[0]) };
      var nomi = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
      for (var i = 1; i <= 7; i++) {
        var n = (d + i) % 7;
        if (fascia(n)) { var q = (i === 1 ? 'domani' : nomi[n]) + ' alle ' + ora(fascia(n)[0]); return { on: false, breve: 'chiusa, riapre ' + q, lungo: 'Segreteria chiusa, riapre ' + q }; }
      }
    } catch (e) {}
    return null;
  }
  function stato() {
    var o = orari();
    if (!o) return;
    $$('[data-st]').forEach(function (el) { el.textContent = o[el.getAttribute('data-st')]; });
    $$('[data-dot]').forEach(function (el) { el.classList.toggle('on', o.on); });
    root.classList.toggle('live', o.on);
  }
  stato();
  setInterval(stato, 60000);

  // Menu mobile
  var mb = $('[data-menu]'), mnav = $('[data-mnav]');
  function menu(open) {
    mnav.classList.toggle('hid', !open);
    mb.setAttribute('aria-expanded', String(open));
    mb.textContent = open ? 'Chiudi' : 'Menu';
  }
  if (mb && mnav) {
    mb.addEventListener('click', function () { menu(mnav.classList.contains('hid')); });
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  }

  // Percorsi: selettore con cursore che scorre
  var tabs = $$('[data-tab]'), pns = $$('[data-pn]'), pps = $$('[data-pp]'), box = $('.tabs');
  function slider() {
    var a = tabs.filter(function (t) { return t.getAttribute('aria-pressed') === 'true'; })[0];
    if (!a || !box) return;
    box.style.setProperty('--x', a.offsetLeft + 'px');
    box.style.setProperty('--t', a.offsetTop + 'px');
    box.style.setProperty('--wd', a.offsetWidth + 'px');
    box.style.setProperty('--ht', a.offsetHeight + 'px');
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var k = t.getAttribute('data-tab');
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
      pns.forEach(function (p) {
        var on = p.getAttribute('data-pn') === k;
        p.classList.toggle('hid', !on);
        p.classList.remove('in');
        if (on) { void p.offsetWidth; p.classList.add('in'); }
      });
      pps.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pp') === k); });
      slider();
    });
  });
  slider();
  if (window.ResizeObserver && box) new ResizeObserver(slider).observe(box);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(slider);

  // Modulo: argomento precompilato da corsi e percorsi
  var form = $('[data-form]'), ok = $('[data-ok]');
  var sel = form && form.elements['int'];
  $$('[data-int]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!sel) return;
      sel.value = a.getAttribute('data-int');
      form.classList.remove('hid'); ok.classList.add('hid');
    });
  });
  if (form) {
    var send = $('[data-send]'), sendL = $('[data-send-l]'), sp = $('[data-sp]');
    var err = function (k, bad) {
      form.elements[k].setAttribute('aria-invalid', String(bad));
      $('[data-er="' + k + '"]').classList.toggle('hid', !bad);
    };
    ['nome', 'tel'].forEach(function (k) { form.elements[k].addEventListener('input', function () { err(k, false); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = form.elements.nome.value.trim(), tel = form.elements.tel.value;
      var eN = nome.length < 2, eT = tel.replace(/\D/g, '').length < 6;
      err('nome', eN); err('tel', eT);
      if (eN || eT) { form.elements[eN ? 'nome' : 'tel'].focus(); return; }
      send.disabled = true; sendL.textContent = 'Invio in corso'; sp.classList.remove('hid');
      setTimeout(function () {
        send.disabled = false; sendL.textContent = 'Invia la richiesta'; sp.classList.add('hid');
        $('[data-ok-n]').textContent = nome.split(' ')[0];
        $('[data-ok-t]').textContent = 'Argomento: ' + sel.value + '. La segreteria richiama al ' + tel.trim() + ' negli orari di apertura.';
        form.classList.add('hid'); ok.classList.remove('hid');
      }, 900);
    });
    $('[data-again]').addEventListener('click', function () { form.elements.msg.value = ''; ok.classList.add('hid'); form.classList.remove('hid'); });
  }

  // Copia del numero
  var cp = $('[data-copy]'), cpL = $('[data-copy-l]');
  if (cp) cp.addEventListener('click', function () {
    try {
      navigator.clipboard.writeText('0773 487181').then(function () {
        cpL.textContent = 'Numero copiato';
        setTimeout(function () { cpL.textContent = 'Copia il numero'; }, 1800);
      }).catch(function () {});
    } catch (e) {}
  });

  // Scala degli esami
  var scala = $('[data-scala]');
  if (scala) {
    var bars = $$('[data-g]'), ra = $('[data-rd="a"]'), rb = $('[data-rd="b"]');
    var base = [ra.textContent, rb.textContent];
    var show = function (n) {
      bars.forEach(function (b) { b.classList.toggle('hot', n > 0 && Number(b.getAttribute('data-g')) <= n); });
      if (!n) { ra.textContent = base[0]; rb.textContent = base[1]; }
      else if (n < 9) { ra.textContent = 'Livello ' + n + ' di 8'; rb.textContent = 'Esame graduato LCM, sostenuto in sede'; }
      else { ra.textContent = 'Diplomi'; rb.textContent = 'Performance e Teaching, University of West London'; }
    };
    bars.forEach(function (b) {
      var n = Number(b.getAttribute('data-g'));
      b.addEventListener('pointerenter', function () { show(n); });
      b.addEventListener('focus', function () { show(n); });
      b.addEventListener('click', function () { show(n); });
    });
    scala.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') show(0); });
  }

  // Numeri che contano quando entrano in vista
  var nums = $$('[data-n]');
  if (!calm && window.IntersectionObserver && nums.length) {
    var fmt = function (v, sep) { var s = String(v); return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : s; };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = Number(el.getAttribute('data-n')), from = Number(el.getAttribute('data-from') || 0), sep = el.hasAttribute('data-sep'), t0 = null;
        var step = function (t) {
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / 1400), k = 1 - Math.pow(1 - p, 4);
          el.textContent = fmt(Math.round(from + (to - from) * k), sep);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  // Dettagli per mouse: pulsante magnetico e foto che segue il puntatore
  if (fine && !calm) {
    $$('[data-mag]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
      });
      b.addEventListener('pointerleave', function () { b.style.translate = ''; });
    });
    var hero = $('.hero'), par = $('[data-par]');
    if (hero && par) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        par.style.translate = (((e.clientX - r.left) / r.width - 0.5) * -14).toFixed(1) + 'px ' + (((e.clientY - r.top) / r.height - 0.5) * -10).toFixed(1) + 'px';
      });
      hero.addEventListener('pointerleave', function () { par.style.translate = ''; });
    }
  }
}

mmInit(document.querySelector('[data-mm]'));
