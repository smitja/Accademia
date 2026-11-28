import { z } from 'astro/zod';
import { foto, fonte } from './comuni';

export const percorso = z.object({
  id: z.string(),
  ordine: z.number(),
  etichetta: z.string(),
  titolo: z.string(),
  testo: z.string(),
  // da_confermare: il punto compare come segnaposto (cerchio vuoto) finché la scuola non lo conferma.
  punti: z.array(z.object({ testo: z.string(), da_confermare: z.boolean().default(false) })),
  interesse: z.string(),
  foto,
  // Campi usati dalla pagina /percorsi.
  per_chi: z.string().optional(),
  approfondimento: z.array(z.string()).default([]),
  corsi: z.array(z.string()).default([]),
  passo_successivo: z.string().optional(),
  fonte,
});
