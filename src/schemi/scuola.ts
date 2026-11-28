import { z } from 'astro/zod';
import { fonte } from './comuni';

export const scuola = z.object({
  numeri: z.array(z.object({
    valore: z.number(),
    parte_da: z.number().default(0),
    prima: z.string().default(''),
    dopo: z.string().default(''),
    migliaia: z.boolean().default(false),
    icona: z.string(),
    testo: z.string(),
  })),
  storia: z.array(z.object({ anno: z.string(), titolo: z.string(), testo: z.string().optional(), fonte })).default([]),
  sede: z.object({ testo: z.string().optional(), punti: z.array(z.string()).default([]) }).default({ punti: [] }),
  docenti: z.object({ testo: z.string().optional(), segnaposto: z.string().optional() }).default({}),
  riconoscimenti: z.array(z.object({ titolo: z.string(), testo: z.string().optional(), fonte })).default([]),
  archivio: z.array(z.object({ file: z.string(), alt: z.string(), forma: z.enum(['cerchio', 'arco', 'card']).default('card') })).default([]),
  fonte,
}).passthrough();
