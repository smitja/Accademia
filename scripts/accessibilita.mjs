// Accessibilità: axe-core su tutte le pagine di dist/ (390 e 1440 px) e bersagli tattili sotto i 44 px.
// Uso: npm run accessibilita -- [--pagine=/corsi,/contatti]
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';
import { RADICE, servi, playwright, pronta } from './_strumenti.mjs';

const require = createRequire(import.meta.url);
const { AxeBuilder } = require('@axe-core/playwright');
const arg = process.argv.find((a) => a.startsWith('--pagine='));

function pagine(dir = join(RADICE, 'dist'), base = dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f.startsWith('_') ? [] : pagine(p, base);
    if (!f.endsWith('.html')) return [];
    const r = '/' + relative(base, p).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
    return [r.replace(/\/$/, '') || '/'];
  });
}

const elenco = arg ? arg.split('=')[1].split(',') : pagine().sort();
const { chromium } = playwright();
const server = await servi();
const browser = await chromium.launch();
const righe = [];
let problemi = 0;

for (const larghezza of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: larghezza, height: 900 }, reducedMotion: 'reduce' });
  for (const p of elenco) {
    const page = await ctx.newPage();
    await page.goto(server.url + p, { waitUntil: 'load' });
    await pronta(page);
    const esito = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice']).analyze();
    for (const v of esito.violations) {
      problemi++;
      const dove = v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ');
      righe.push(`${p} @${larghezza}  [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length})  ${dove}`);
    }
    // Bersagli: link e pulsanti visibili più piccoli di 44 px in entrambe le direzioni utili.
    const piccoli = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('a[href], button, select, input:not([type=hidden]), textarea, summary').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden') return;
        // I link dentro un paragrafo sono esclusi dal criterio (WCAG 2.5.8, eccezione "inline").
        const inRiga = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.parentElement && el.parentElement.textContent.trim().length > el.textContent.trim().length + 8;
        if (inRiga) return;
        if (r.height >= 43.5 && r.width >= 43.5) return;
        // Area sensibile reale: può essere più grande del riquadro (pseudo-elementi che la allargano).
        el.scrollIntoView({ block: 'center' });
        const q = el.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2;
        const tocca = (x, y) => { const t = document.elementFromPoint(x, y); return !!t && (t === el || el.contains(t)); };
        const alto = Math.max(q.height, tocca(cx, cy - 21.5) && tocca(cx, cy + 21.5) ? 44 : 0);
        const largo = Math.max(q.width, tocca(cx - 21.5, cy) && tocca(cx + 21.5, cy) ? 44 : 0);
        if (alto < 43.5 || largo < 43.5) out.push(`${el.tagName.toLowerCase()}${el.className ? '.' + String(el.className).split(' ').join('.') : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(largo)}x${Math.round(alto)}`);
      });
      return out;
    });
    piccoli.forEach((t) => { problemi++; righe.push(`${p} @${larghezza}  [bersaglio < 44px] ${t}`); });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
await server.chiudi();
writeFileSync(join(RADICE, 'verifiche/accessibilita.txt'), righe.join('\n') + '\n');
righe.forEach((r) => console.log(r));
console.log(`\n${elenco.length} pagine, ${problemi} segnalazioni. Dettaglio in verifiche/accessibilita.txt`);
