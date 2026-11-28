import { z } from 'astro/zod';

export const contatti = z.object({
  nome: z.string(),
  telefono: z.object({ visibile: z.string(), link: z.string() }),
  email: z.string(),
  partita_iva: z.string(),
  sede: z.object({
    via: z.string(), cap: z.string(), citta: z.string(), provincia: z.string(), regione: z.string(),
    lat: z.number(), lng: z.number(),
    // Facoltativo: link alla scheda Google Maps della scuola. Se manca, la pagina contatti cerca l'indirizzo.
    google_maps: z.string().url().optional(),
  }),
  seconda_sede: z.string().optional(),
  // Giorni: 1 lunedì ... 7 domenica. Orari nel formato "10:00".
  orari: z.array(z.object({ da: z.number().min(1).max(7), a: z.number().min(1).max(7), apre: z.string(), chiude: z.string() })),
  social: z.record(z.string(), z.string()).default({}),
});
