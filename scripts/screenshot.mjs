// Screenshot di tutte le pagine di dist/ a 390, 768 e 1440 px.
// Uso: npm run screenshot -- [--pagine=/corsi,/contatti] [--ridotte] [--nojs] [--schermata] [--out=cartella]
//   --ridotte    animazioni spente (prefers-reduced-motion: reduce)
//   --nojs       JavaScript disattivato
//   --schermata  solo la prima schermata invece della pagina intera
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { RADICE, LARGHEZZE, servi, playwright, pronta } from './_strumenti.mjs';

const arg = (n) => process.argv.find((a) => a === `--${n}` || a.startsWith(`--${n}=`));
const valore = (n, d) => { const a = arg(n); return a && a.includes('=') ? a.split('=')[1] : d; };

function pagine(dir = join(RADICE, 'dist'), base = dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f.startsWith('_') ? [] : pagine(p, base);
    if (!f.endsWith('.html')) return [];
    const r = '/' + relative(base, p).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
    return [r.replace(/\/$/, '') || '/'];
  });
}

const elenco = valore('pagine') ? valore('pagine').split(',') : pagine().sort();
const suffisso = [arg('ridotte') && 'ridotte', arg('nojs') && 'nojs', arg('schermata') && 'schermata'].filter(Boolean).join('-');
const out = join(RADICE, valore('out', 'verifiche/screenshot'));
mkdirSync(out, { recursive: true });

const { chromium } = playwright();
const server = await servi();
const browser = await chromium.launch();
for (const larghezza of LARGHEZZE) {
  const ctx = await browser.newContext({
    viewport: { width: larghezza, height: larghezza < 500 ? 844 : 900 },
    reducedMotion: arg('ridotte') ? 'reduce' : 'no-preference',
    javaScriptEnabled: !arg('nojs'),
  });
  for (const p of elenco) {
    const page = await ctx.newPage();
    await page.goto(server.url + p, { waitUntil: 'load' });
    if (!arg('nojs')) await pronta(page);
    if (!arg('schermata')) {
      // Scorre la pagina così le animazioni legate allo scorrimento arrivano a fine corsa.
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 600) { await page.mouse.wheel(0, 600); await page.waitForTimeout(60); }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(400);
    }
    const nome = (p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')) + `-${larghezza}` + (suffisso ? `-${suffisso}` : '') + '.png';
    await page.screenshot({ path: join(out, nome), fullPage: !arg('schermata') });
    console.log(nome);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
await server.chiudi();
