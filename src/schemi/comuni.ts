import { z } from 'astro/zod';

// Foto: percorso relativo a src/assets/. "provvisoria" marca le immagini generate, da sostituire.
export const foto = z.object({
  file: z.string(),
  alt: z.string(),
  provvisoria: z.boolean().default(false),
  posizione: z.string().optional(),
});

export const fonte = z.union([z.string(), z.array(z.string())]).optional();
