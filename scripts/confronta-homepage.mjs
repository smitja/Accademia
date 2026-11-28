// Confronta la homepage costruita (dist/) con la homepage approvata (reference/).
// Uso: npm run build:anteprima && npm run confronta
// Per ogni larghezza: screenshot a pagina intera con animazioni ridotte, differenza in pixel,
// e confronto delle posizioni degli elementi chiave. Esce con errore se la geometria cambia.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { RADICE, LARGHEZZE, servi, playwright, pronta } from './_strumenti.mjs';

const OUT = join(RADICE, 'verifiche/confronto');
mkdirSync(OUT, { recursive: true });

// Orologio fermo: lunedì 30 novembre 2026, 11:00 a Roma (segreteria aperta).
const ORA = new Date('2026-11-30T10:00:00Z');

const CHIAVE = [
  '.hd', '.logo img', '.nav a', '.hd .st', '.hd .b', '.mb', '.hero', '.hero .ey', '.hero h1', '.hl', '.hero .mk', '.hero .lead',
  '.hero .cta .b', '.hero-ph', '.hero-ph img', '.hero .ring', '.mq', '.nums', '.n', '.n .bd', '.n strong', '.n > span',
  '.perc h2', '.tabs', '.tab', '.pn:not(.hid) h3', '.pn:not(.hid) p', '.pn:not(.hid) li', '.pn:not(.hid) .b', '.pn:not(.hid) .tl',
  '.pp', '.pp-c img.on', '#corsi h2', '#corsi .b', '.cards', '.cd', '.cd-i img', '.cd .bd', '.cd-n', '.cd-s',
  '.cert h2', '.ft > div', '.cert .b', '.sc', '.lk', '.rd', '.bar-g', '.bar-d', '.ax span',
  '#eventi h2', '.evp', '.evp img', '.cap', '.sub', '.ev', '.ev time', '.ev strong', '.ev small', '#eventi .tl',
  '.bx', '.bx h2', '.bx p', '.bx .tl', '.dk', '.dk h2', '.dk .lead', '.tel', '.meta', '.meta .b', '.info li',
  '.fm', '.fm-t', '.fl', '.fl input', '.fl select', '.fl textarea', '.fm form .b', '.nt', '.ft2', '.ft2 > *', '.ft2 img', '.lg', '.bar', '.bar a',
];

async function rilievo(page) {
  return page.evaluate((sel) => {
    const out = {};
    for (const s of sel) {
      out[s] = Array.from(document.querySelectorAll(s)).map((el) => {
        const r = el.getBoundingClientRect();
        const vis = r.width > 0 && r.height > 0;
        return vis ? [r.left, r.top + scrollY, r.width, r.height].map((n) => Math.round(n * 2) / 2) : null;
      });
    }
    out.__altezza = [[0, 0, 0, document.documentElement.scrollHeight]];
    return out;
  }, CHIAVE);
}

function differenzeGeometria(a, b) {
  const diff = [];
  for (const k of Object.keys(a)) {
    if (a[k].length !== b[k].length) { diff.push(`${k}: ${a[k].length} elementi nel riferimento, ${b[k].length} nella build`); continue; }
    a[k].forEach((r, i) => {
      const q = b[k][i];
      if (JSON.stringify(r) === JSON.stringify(q)) return;
      if (r && q && r.every((n, j) => Math.abs(n - q[j]) <= 0.5)) return;
      diff.push(`${k}[${i}]: riferimento ${JSON.stringify(r)} build ${JSON.stringify(q)}`);
    });
  }
  return diff;
}

function confrontaPng(bufA, bufB, file) {
  const a = PNG.sync.read(bufA), b = PNG.sync.read(bufB);
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const ritaglia = (p) => { const o = new PNG({ width: w, height: h }); PNG.bitblt(p, o, 0, 0, w, h, 0, 0); return o; };
  const A = ritaglia(a), B = ritaglia(b), D = new PNG({ width: w, height: h });
  const diversi = pixelmatch(A.data, B.data, D.data, w, h, { threshold: 0.1 });
  // Differenze "forti": escludono la ricompressione delle foto (AVIF contro JPEG originale).
  const forti = pixelmatch(A.data, B.data, null, w, h, { threshold: 0.35 });
  writeFileSync(file, PNG.sync.write(D));
  return { diversi, forti, totale: w * h, stessaAltezza: a.height === b.height, altezze: [a.height, b.height] };
}

const { chromium } = playwright();
const server = await servi();
const browser = await chromium.launch();
const riferimento = pathToFileURL(join(RADICE, 'reference/musica-e-musica-homepage.html')).href;
const righe = [];
let errori = 0;

for (const stato of ['calmo', 'animato']) {
  for (const larghezza of LARGHEZZE) {
    const scatti = {}, rilievi = {};
    for (const [nome, url] of [['riferimento', riferimento], ['build', server.url + '/']]) {
      const ctx = await browser.newContext({
        viewport: { width: larghezza, height: 900 },
        reducedMotion: stato === 'calmo' ? 'reduce' : 'no-preference',
      });
      const page = await ctx.newPage();
      await page.clock.setFixedTime(ORA);
      await page.goto(url, { waitUntil: 'load' });
      await pronta(page);
      if (stato === 'animato') {
        // Animazioni accese: si aspetta che l'ingresso finisca e si ferma la fascia scorrevole.
        await page.addStyleTag({ content: '.mq-t{animation:none!important}' });
        await page.waitForTimeout(3500);
        scatti[nome] = await page.screenshot({ fullPage: false });
      } else {
        rilievi[nome] = await rilievo(page);
        scatti[nome] = await page.screenshot({ fullPage: true });
      }
      writeFileSync(join(OUT, `${stato}-${larghezza}-${nome}.png`), scatti[nome]);
      await ctx.close();
    }
    const px = confrontaPng(scatti.riferimento, scatti.build, join(OUT, `${stato}-${larghezza}-differenza.png`));
    const geo = stato === 'calmo' ? differenzeGeometria(rilievi.riferimento, rilievi.build) : [];
    const pct = (n) => ((n / px.totale) * 100).toFixed(3) + '%';
    righe.push(`| ${stato} | ${larghezza} | ${px.altezze.join(' / ')} | ${pct(px.diversi)} | ${pct(px.forti)} | ${stato === 'calmo' ? geo.length : 'n/d'} |`);
    console.log(`${stato} ${larghezza}px  altezza ${px.altezze.join('/')}  pixel diversi ${pct(px.diversi)}  forti ${pct(px.forti)}  geometria: ${stato === 'calmo' ? geo.length + ' differenze' : 'n/d'}`);
    geo.slice(0, 25).forEach((d) => console.log('   ' + d));
    if (geo.length || !px.stessaAltezza) errori++;
  }
}

await browser.close();
await server.chiudi();

writeFileSync(join(RADICE, 'verifiche/confronto-homepage.md'), `# Confronto homepage: build contro riferimento approvato

Generato da \`npm run confronta\`. Orologio fermo a lunedì 30 novembre 2026, ore 11:00 di Roma.
"calmo": pagina intera con animazioni ridotte. "animato": prima schermata con animazioni accese, a ingresso finito.
"Pixel diversi" usa una soglia bassa e risente della ricompressione delle foto (AVIF al posto del JPEG incorporato);
"forti" conta solo le differenze nette. "Geometria": elementi chiave con posizione o misura diversa (tolleranza 0,5 px).

| Stato | Larghezza | Altezza pagina (rif. / build) | Pixel diversi | Forti | Geometria |
|---|---|---|---|---|---|
${righe.join('\n')}

Immagini affiancate e mappe delle differenze in \`verifiche/confronto/\` (non versionate).
`);
if (errori) { console.error(`\n${errori} confronti con differenze di geometria o altezza.`); process.exit(1); }
console.log('\nGeometria identica a tutte le larghezze.');
