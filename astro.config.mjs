import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio canonico: si cambia con SITE_URL in fase di build (vedi CLAUDE.md, "Messa online").
const site = process.env.SITE_URL || 'https://www.latinamusicaemusica.it';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'never' },
  integrations: [sitemap()],
  image: { layout: undefined },
  devToolbar: { enabled: false },
});
