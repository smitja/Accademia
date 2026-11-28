import { z } from 'astro/zod';
import { foto, fonte } from './comuni';

export const FAMIGLIE = ['tastiere', 'corde', 'archi', 'fiati', 'percussioni', 'voce'] as const;
export const ETA = ['bambini', 'ragazzi', 'adulti'] as const;

// Una disciplina = un file in src/data/corsi/. Il nome del file è l'indirizzo: pianoforte.yaml -> /corsi/pianoforte
export const corso = z.object({
  nome: z.string(),
  ordine: z.number(),
  famiglia: z.enum(FAMIGLIE),
  eta: z.array(z.enum(ETA)).default(['bambini', 'ragazzi', 'adulti']),
  sottotitolo: z.string(),
  icona: z.string(),
  foto: foto.optional(),
  // Compare tra le card della homepage (massimo quattro).
  in_evidenza: z.boolean().default(false),
  // Voce del menu "Mi interessa" nel modulo. Se manca, usa il nome.
  interesse: z.string().optional(),
  introduzione: z.string().optional(),
  scheda: z.object({
    per_chi: z.string(),
    livelli: z.string(),
    modalita: z.string(),
    passo_successivo: z.string(),
  }).optional(),
  programma: z.array(z.object({
    livello: z.string(),
    testo: z.string().optional(),
    punti: z.array(z.string()).default([]),
  })).default([]),
  certificazione: z.object({
    ente: z.enum(['LCM', 'RGT']),
    testo: z.string(),
    esami: z.array(z.string()).default([]),
  }).optional(),
  descrizione_seo: z.string().optional(),
  fonte,
});
