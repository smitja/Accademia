import { z } from 'astro/zod';
import { foto, fonte } from './comuni';

const link = z.object({ etichetta: z.string(), href: z.string() });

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
  // Parola del titolo sottolineata a pennarello: deve comparire nel titolo.
  marcata: z.string().optional(),
  per_chi: z.string().optional(),
  approfondimento: z.array(z.string()).default([]),
  // I fatti del percorso ("cosa comprende"). icona: nome Lucide.
  comprende: z.array(z.object({
    titolo: z.string(),
    testo: z.string(),
    icona: z.string().optional(),
    link: link.optional(),
  })).default([]),
  // Schede collegate: nome del file in src/data/corsi/ (pianoforte -> /corsi/pianoforte).
  corsi: z.array(z.string()).default([]),
  nota_corsi: z.string().optional(),
  collegamenti: z.array(link).default([]),
  sbocchi: z.array(z.string()).default([]),
  // Segnaposto mostrati nella fascia: tra parentesi quadre, in maiuscolo.
  da_confermare: z.array(z.string()).default([]),
  // Foto della fascia in /percorsi, se diversa da quella della "porta".
  foto_pagina: foto.extend({ didascalia: z.string().optional() }).optional(),
  passo_successivo: z.string().optional(),
  fonte,
});
