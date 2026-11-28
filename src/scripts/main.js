// Avvio degli script del sito. Ogni modulo migliora un contenuto già visibile senza JS.
import { segreteria } from './segreteria.js';
import { menu } from './menu.js';
import { percorsi } from './percorsi.js';
import { modulo } from './modulo.js';
import { copia } from './copia.js';
import { scala } from './scala.js';
import { contatori } from './contatori.js';
import { puntatore } from './puntatore.js';
import { tema } from './tema.js';

function avvia(root) {
  if (!root || root.__mm) return;
  root.__mm = true;
  const ctx = {
    root,
    $: (s) => root.querySelector(s),
    $$: (s) => Array.prototype.slice.call(root.querySelectorAll(s)),
    calm: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    fine: window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  };
  [segreteria, menu, percorsi, modulo, copia, scala, contatori, puntatore, tema].forEach((f) => {
    try { f(ctx); } catch (e) { console.error(e); }
  });
}

avvia(document.querySelector('[data-mm]'));
