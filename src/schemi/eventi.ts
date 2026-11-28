import { z } from 'astro/zod';
import { foto, fonte } from './comuni';

// data: "2026-12-12", "2022-07" oppure "2015" a seconda di quanto è nota.
export const evento = z.object({
  id: z.string(),
  titolo: z.string(),
  data: z.union([z.string(), z.number(), z.date()]).transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v))),
  ora: z.string().optional(),
  luogo: z.string().optional(),
  citta: z.string().optional(),
  descrizione: z.string().optional(),
  link: z.string().optional(),
  etichetta_link: z.string().optional(),
  // Come scrivere la data quando non è un giorno solo: "16 e 17 settembre 2016", "da gennaio a marzo 2012".
  // Se manca, la pagina la ricava da "data".
  quando: z.string().optional(),
  // Solo l'id del video (la parte dopo "v="): la pagina mette un link, non incorpora YouTube.
  youtube: z.string().optional(),
  // tipo: "foto" (scatto dell'evento), "locandina" o "stampa" (ritaglio di giornale): cambia taglio e didascalia.
  foto: foto.extend({ tipo: z.enum(['foto', 'locandina', 'stampa']).default('foto') }).optional(),
  // Ancore del vecchio sito (/eventi#1855566642): restano raggiungibili.
  ancore: z.array(z.union([z.string(), z.number()]).transform(String)).default([]),
  fonte,
});
