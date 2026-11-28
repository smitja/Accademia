// Controlli automatici su dist/: regole di design e di contenuto che non devono rompersi.
// Uso: npm run build && npm run controlli
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { RADICE } from './_strumenti.mjs';

const DIST = join(RADICE, 'dist');
const file = (dir = DIST) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? (f.startsWith('_') ? [] : file(p)) : f.endsWith('.html') ? [p] : [];
});
const url = (p) => ('/' + relative(DIST, p).replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')).replace(/(.)\/$/, '$1');

const daConfermare = existsSync(join(RADICE, 'content/DA_CONFERMARE.md'))
  ? readFileSync(join(RADICE, 'content/DA_CONFERMARE.md'), 'utf8') : '';
const chiave = (s) => s.replace(/[\[\]]/g, '').split(':')[0].trim().toUpperCase();

const pagine = file().map((p) => ({ p, url: url(p), html: readFileSync(p, 'utf8') }));
const ids = new Map(pagine.map((x) => [x.url, new Set([...x.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const errori = [], avvisi = [];
const titoli = new Map(), descrizioni = new Map();

for (const { url: u, html } of pagine) {
  const err = (m) => errori.push(`${u}  ${m}`);
  const corpo = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  const testo = corpo.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ');

  // Un solo H1.
  const h1 = (corpo.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`H1 trovati: ${h1} (deve essere uno)`);

  // Metadati.
  const titolo = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
  const descr = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!titolo) err('manca <title>');
  if (!descr) err('manca la meta description');
  if (descr && (descr.length < 70 || descr.length > 170)) avvisi.push(`${u}  meta description di ${descr.length} caratteri (consigliati 70-170)`);
  if (titolo) { if (titoli.has(titolo)) err(`title uguale a ${titoli.get(titolo)}`); titoli.set(titolo, u); }
  if (descr) { if (descrizioni.has(descr)) err(`description uguale a ${descrizioni.get(descr)}`); descrizioni.set(descr, u); }
  if (!/<link rel="canonical"/.test(html)) err('manca il canonical');

  // Il giallo sui pulsanti è riservato a "Chiama".
  for (const m of corpo.matchAll(/<(a|button)\b([^>]*class="[^"]*\bb-y\b[^"]*"[^>]*)>([\s\S]*?)<\/\1>/g)) {
    const t = m[3].replace(/<[^>]+>/g, '').trim();
    if (!/href="tel:/.test(m[2]) || !/^Chiama /.test(t)) err(`pulsante giallo non riservato a "Chiama": "${t}"`);
  }

  // Testi: niente trattini lunghi, niente emoji.
  const tratti = testo.match(/.{0,30}[\u2013\u2014].{0,30}/g);
  if (tratti) err(`trattino lungo nel testo: "${tratti[0].trim()}"` + (tratti.length > 1 ? ` (+${tratti.length - 1})` : ''));
  const emoji = testo.match(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]/gu)?.filter((c) => !'©®™'.includes(c));
  if (emoji?.length) err(`emoji nel testo: ${[...new Set(emoji)].join(' ')}`);

  // Numerazioni decorative (01, 02...) fuori dalle date.
  const senzaDate = corpo.replace(/<time[\s\S]*?<\/time>/g, '');
  const numeri = [...senzaDate.matchAll(/>\s*(0[1-9])\.?\s*</g)].map((m) => m[1]);
  if (numeri.length) err(`numerazione decorativa: ${[...new Set(numeri)].join(', ')}`);

  // Immagini con alt.
  for (const m of corpo.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) err(`immagine senza alt: ${m[0].slice(0, 90)}`);

  // Segnaposto censiti in content/DA_CONFERMARE.md.
  for (const m of testo.matchAll(/\[[A-ZÀ-Ú][A-ZÀ-Ú0-9 ,'’\/.-]{3,}(?::[^\]]*)?\]/g)) {
    if (!daConfermare.toUpperCase().includes(chiave(m[0]))) err(`segnaposto non censito in content/DA_CONFERMARE.md: ${m[0]}`);
  }

  // Link interni e ancore.
  for (const m of corpo.matchAll(/\shref="([^"]+)"/g)) {
    const h = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:)/.test(h)) continue;
    const [prima, ancora] = h.split('#');
    const percorso = prima.split('?')[0];
    if (/\.(svg|xml|png|jpg|webp|avif|woff2|css|js|txt|ico)$/.test(percorso)) continue;
    const dest = percorso === '' ? u : percorso.replace(/(.)\/$/, '$1');
    if (!ids.has(dest)) { err(`link a una pagina che non esiste: ${h}`); continue; }
    if (ancora && !ids.get(dest).has(decodeURIComponent(ancora))) err(`ancora inesistente: ${h}`);
  }

  // Dati strutturati leggibili.
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { err('JSON-LD non valido'); }
  }
}

// Redirect: ogni destinazione deve esistere, ancora compresa.
const redirect = readFileSync(join(RADICE, 'src/data/redirect.yaml'), 'utf8');
for (const m of redirect.matchAll(/id:\s*([^\s,]+),\s*a:\s*"?([^"\s}]+)"?/g)) {
  const [dest, ancora] = m[2].split('#');
  if (!ids.has(dest)) errori.push(`redirect ${m[1]} -> ${m[2]}: la pagina non esiste`);
  else if (ancora && !ids.get(dest).has(ancora)) errori.push(`redirect ${m[1]} -> ${m[2]}: l'ancora non esiste`);
}

console.log(`${pagine.length} pagine controllate.`);
avvisi.forEach((a) => console.log(`avviso  ${a}`));
errori.forEach((e) => console.log(`ERRORE  ${e}`));
if (errori.length) { console.log(`\n${errori.length} errori.`); process.exit(1); }
console.log('Nessun errore.');
