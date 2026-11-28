// Strumenti comuni agli script di verifica: server statico su dist/ e avvio di Chromium.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RADICE = join(dirname(fileURLToPath(import.meta.url)), '..');
export const LARGHEZZE = [390, 768, 1440];

const TIPI = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.json': 'application/json', '.txt': 'text/plain',
};

// Serve dist/ come farebbe l'hosting: /corsi risponde con corsi/index.html.
export async function servi(cartella = join(RADICE, 'dist'), porta = 0) {
  const server = createServer(async (req, res) => {
    const percorso = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    const candidati = [percorso, join(percorso, 'index.html'), `${percorso}.html`];
    for (const c of candidati) {
      const file = join(cartella, c);
      try {
        if ((await stat(file)).isFile()) {
          res.writeHead(200, { 'content-type': TIPI[extname(file)] || 'application/octet-stream' });
          res.end(await readFile(file));
          return;
        }
      } catch {}
    }
    try {
      res.writeHead(404, { 'content-type': TIPI['.html'] });
      res.end(await readFile(join(cartella, '404.html')));
    } catch {
      res.end('404');
    }
  });
  await new Promise((r) => server.listen(porta, '127.0.0.1', r));
  return { url: `http://127.0.0.1:${server.address().port}`, chiudi: () => new Promise((r) => server.close(r)) };
}

export function playwright() {
  const require = createRequire(import.meta.url);
  try { return require('playwright'); } catch { return require('/opt/node-tools/node_modules/playwright'); }
}

// Aspetta font e immagini, forzando il caricamento di quelle in differita.
export async function pronta(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; });
    await document.fonts.ready;
    await Promise.all(Array.from(document.images).map((i) => (i.complete && i.naturalWidth ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    await Promise.all(Array.from(document.images).map((i) => i.decode().catch(() => {})));
  });
  await page.waitForTimeout(300);
}
