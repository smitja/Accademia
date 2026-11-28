// Genera i redirect 301 per ogni hosting a partire da src/data/redirect.yaml.
// Uso: npm run redirect
//   vercel.json                 anteprima attuale (Vercel)
//   hosting/netlify/_redirects  Netlify e Cloudflare Pages: copiare in public/
//   hosting/apache/.htaccess    hosting Apache: copiare in public/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { load } from 'js-yaml';
import { RADICE } from './_strumenti.mjs';

const lista = load(readFileSync(join(RADICE, 'src/data/redirect.yaml'), 'utf8'));
const scrivi = (file, testo) => {
  mkdirSync(join(RADICE, file, '..'), { recursive: true });
  writeFileSync(join(RADICE, file), testo);
  console.log(`scritto ${file}`);
};

// Vercel: statusCode 301 esplicito ("permanent: true" darebbe 308).
scrivi('vercel.json', JSON.stringify({
  $schema: 'https://openapi.vercel.sh/vercel.json',
  framework: 'astro',
  buildCommand: 'npm run build:anteprima',
  outputDirectory: 'dist',
  cleanUrls: true,
  trailingSlash: false,
  redirects: lista.map((r) => ({ source: r.id, destination: r.a, statusCode: 301 })),
  headers: [
    { source: '/_astro/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/fonts/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  ],
}, null, 2) + '\n');

scrivi('hosting/netlify/_redirects',
  '# Generato da npm run redirect. Non modificare a mano: cambia src/data/redirect.yaml.\n' +
  lista.map((r) => `${r.id}  ${r.a}  301`).join('\n') + '\n');

scrivi('hosting/apache/.htaccess', `# Generato da npm run redirect. Non modificare a mano: cambia src/data/redirect.yaml.
RewriteEngine On

# Redirect 301 dai vecchi indirizzi (NE conserva il # delle ancore).
${lista.map((r) => `RewriteRule ^${r.id.slice(1)}/?$ ${r.a} [R=301,L,NE]`).join('\n')}

# Indirizzi senza barra finale: /corsi serve corsi/index.html.
DirectorySlash Off
RewriteCond %{REQUEST_FILENAME} -d
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+[^/])$ $1/index.html [L]
RewriteCond %{THE_REQUEST} \\s/+(.+)/\\s
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+)/$ /$1 [R=301,L]

ErrorDocument 404 /404.html

<IfModule mod_headers.c>
  <FilesMatch "\\.(avif|webp|jpg|png|woff2|css|js)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
`);

scrivi('hosting/LEGGIMI.md', `# Redirect per l'hosting definitivo

I file di questa cartella nascono da \`src/data/redirect.yaml\` con \`npm run redirect\`.

- **Vercel** (anteprima attuale): \`vercel.json\` nella radice del progetto, già attivo.
- **Netlify o Cloudflare Pages**: copiare \`netlify/_redirects\` in \`public/\`.
- **Apache** (hosting tradizionale): copiare \`apache/.htaccess\` in \`public/\`, poi caricare il contenuto di \`dist/\`.

Le vecchie ancore non hanno bisogno di redirect: \`/contatti#formcontatti\` e le ancore numeriche di \`/eventi\`
(per esempio \`/eventi#1855566642\`) esistono ancora come id nelle nuove pagine.

Al passaggio in produzione ricordarsi di: togliere \`PUBLIC_SITE_ENV=anteprima\`, impostare \`PUBLIC_FORM_ENDPOINT\`
e \`SITE_URL\`. Vedi CLAUDE.md, sezione "Ambiente e messa online".
`);
