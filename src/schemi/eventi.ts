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
  youtube: z.string().optional(),
  foto: foto.optional(),
  // Ancore del vecchio sito (/eventi#1855566642): restano raggiungibili.
  ancore: z.array(z.union([z.string(), z.number()]).transform(String)).default([]),
  fonte,
});
