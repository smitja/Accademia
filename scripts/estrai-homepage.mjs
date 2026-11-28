// Estrae dalla homepage approvata (reference/) font, immagini, CSS, JS e markup.
// Uso: node scripts/estrai-homepage.mjs
// Riscrive solo gli asset binari e la cartella reference/estratto/. Non tocca src/styles né i componenti.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'reference/musica-e-musica-homepage.html'), 'utf8');

// Nome di destinazione per ogni asset, riconosciuto dall'hash del contenuto.
const NOMI = {
  f94a697b: 'public/fonts/newsreader-variable.woff2',
  e97067eb: 'public/fonts/newsreader-italic-variable.woff2',
  '7c87a648': 'public/fonts/dm-sans-variable.woff2',
  c01a02d6: 'src/assets/brand/logo.png',
  f210054a: 'src/assets/provvisorie/hero-lezione-pianoforte.jpg',
  '43f2ea22': 'src/assets/provvisorie/percorso-bambini.jpg',
  '0513cde0': 'src/assets/provvisorie/canto.jpg',
  '3d3b2dc4': 'src/assets/provvisorie/chitarra.jpg',
  '2b47762e': 'src/assets/provvisorie/batteria.jpg',
  d4face72: 'src/assets/provvisorie/pianoforte.jpg',
  '3a07a35f': 'src/assets/archivio/orchestra-allievi.jpg',
};

const visti = new Map();
const re = /data:([a-z/+0-9-]+);base64,([A-Za-z0-9+/=]+)/g;
let m;
while ((m = re.exec(html))) {
  const buf = Buffer.from(m[2], 'base64');
  const hash = createHash('md5').update(buf).digest('hex').slice(0, 8);
  if (visti.has(hash)) continue;
  const dest = NOMI[hash];
  if (!dest) throw new Error(`Asset non censito: ${m[1]} ${buf.length} byte, hash ${hash}`);
  mkdirSync(join(root, dirname(dest)), { recursive: true });
  writeFileSync(join(root, dest), buf);
  visti.set(hash, dest);
  console.log(`${dest}  ${m[1]}  ${buf.length} byte`);
}

// Copie leggibili di CSS, JS e markup, senza i dati in base64.
const snello = html.replace(re, (_, tipo, dati) => {
  const hash = createHash('md5').update(Buffer.from(dati, 'base64')).digest('hex').slice(0, 8);
  return `[${visti.get(hash)}]`;
});
const tra = (s, a, b) => s.slice(s.indexOf(a) + a.length, s.indexOf(b, s.indexOf(a)));
const out = join(root, 'reference/estratto');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'homepage.css'), tra(snello, '<style>\n', '</style>'));
writeFileSync(join(out, 'homepage.js'), tra(snello, '<script>\n', '</script>'));
writeFileSync(join(out, 'homepage.body.html'), tra(snello, '<body>\n', '<script>'));
console.log(`\n${visti.size} asset estratti. CSS, JS e markup in reference/estratto/.`);
