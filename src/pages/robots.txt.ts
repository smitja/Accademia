// robots.txt: l'anteprima per il cliente non deve essere indicizzata.
import type { APIRoute } from 'astro';
import { AMBIENTE } from '../lib/sito';

export const GET: APIRoute = ({ site }) => {
  const righe = AMBIENTE === 'anteprima'
    ? ['User-agent: *', 'Disallow: /']
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`];
  return new Response(righe.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
