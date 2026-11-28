# Redirect per l'hosting definitivo

I file di questa cartella nascono da `src/data/redirect.yaml` con `npm run redirect`.

- **Vercel** (anteprima attuale): `vercel.json` nella radice del progetto, già attivo.
- **Netlify o Cloudflare Pages**: copiare `netlify/_redirects` in `public/`.
- **Apache** (hosting tradizionale): copiare `apache/.htaccess` in `public/`, poi caricare il contenuto di `dist/`.

Le vecchie ancore non hanno bisogno di redirect: `/contatti#formcontatti` e le ancore numeriche di `/eventi`
(per esempio `/eventi#1855566642`) esistono ancora come id nelle nuove pagine.

Al passaggio in produzione ricordarsi di: togliere `PUBLIC_SITE_ENV=anteprima`, impostare `PUBLIC_FORM_ENDPOINT`
e `SITE_URL`. Vedi CLAUDE.md, sezione "Ambiente e messa online".
