// Risolve una foto dai dati ("provvisorie/pianoforte.jpg") nel file dentro src/assets/.
import type { ImageMetadata } from 'astro';

const tutte = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });

export function trovaFoto(file: string): ImageMetadata {
  const m = tutte[`/src/assets/${file}`];
  if (!m) throw new Error(`Foto non trovata in src/assets/: ${file}`);
  return m.default;
}

export const esisteFoto = (file: string) => `/src/assets/${file}` in tutte;
