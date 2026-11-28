import { z } from 'astro/zod';
import { fonte } from './comuni';

export const certificazioni = z.object({
  // Scala degli esami: gradi numerati e gruppo dei diplomi.
  scala: z.object({
    sigla: z.string(),
    ente: z.string(),
    invito: z.object({ titolo: z.string(), testo: z.string() }),
    gradi: z.number(),
    lettura_grado: z.string(),
    diplomi: z.object({ etichetta: z.string(), asse: z.string(), lettura: z.string() }),
  }),
  enti: z.array(z.object({ sigla: z.string(), nome: z.string(), testo: z.string(), punti: z.array(z.string()).default([]), fonte })).default([]),
  livelli_diploma: z.array(z.object({ nome: z.string(), testo: z.string().optional() })).default([]),
  esami: z.array(z.object({
    area: z.string(),
    ente: z.string(),
    strumenti: z.array(z.string()).default([]),
    programmi: z.array(z.object({ etichetta: z.string(), url: z.string() })).default([]),
  })).default([]),
  fonte,
}).passthrough();
