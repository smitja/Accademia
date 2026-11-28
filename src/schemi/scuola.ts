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
  // Frase di /la-scuola: {1}, {2}... sono i valori di "numeri", nell'ordine in cui compaiono lì.
  frase_numeri: z.string().optional(),
  storia: z.array(z.object({
    anno: z.string(),
    titolo: z.string(),
    testo: z.string().optional(),
    // Tappa in rilievo: anno nel cerchio e titolo più grande.
    rilievo: z.boolean().default(false),
    link: z.object({ href: z.string(), etichetta: z.string() }).optional(),
    fonte,
  })).default([]),
  sede: z.object({
    testo: z.string().optional(),
    punti: z.array(z.string()).default([]),
    // Cifre nei cerchi: valore e unità.
    cifre: z.array(z.object({ valore: z.string(), etichetta: z.string() })).default([]),
    segnaposto_foto: z.string().optional(),
    fonte,
  }).default({ punti: [], cifre: [] }),
  docenti: z.object({ testo: z.string().optional(), segnaposto: z.string().optional(), fonte }).default({}),
  riconoscimenti: z.array(z.object({
    titolo: z.string(),
    testo: z.string().optional(),
    // Etichetta maiuscola sopra il titolo, icona Lucide, elenco di luoghi (concorsi), nota in piccolo.
    etichetta: z.string().optional(),
    icona: z.string().optional(),
    luoghi: z.array(z.string()).default([]),
    nota: z.string().optional(),
    stile: z.enum(['scuro', 'celeste', 'bianco']).default('bianco'),
    fonte,
  })).default([]),
  archivio: z.array(z.object({
    file: z.string(),
    alt: z.string(),
    forma: z.enum(['cerchio', 'arco', 'card']).default('card'),
    didascalia: z.string().optional(),
    // In evidenza: entra nel mosaico grande (posti fissi, vedi la-scuola.css). Le altre vanno nella griglia piccola.
    in_evidenza: z.boolean().default(false),
    // Punto della foto da tenere nel ritaglio, come object-position ("30% 50%").
    posizione: z.string().optional(),
    fonte,
  })).default([]),
  fonte,
}).passthrough();
