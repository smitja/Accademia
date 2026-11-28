import { z } from 'astro/zod';
import { fonte } from './comuni';

// Struttura generale dei corsi: i quattro livelli e le materie complementari.
// File dati: src/data/struttura-corsi.yaml. La usano /corsi#come-funziona e le schede
// degli strumenti che non hanno un programma proprio.
export const strutturaCorsi = z.object({
  livelli: z.array(z.object({
    nome: z.string(),
    // Durate possibili della lezione individuale, in minuti.
    minuti: z.array(z.number()).min(1),
    testo: z.string(),
    lezioni: z.array(z.string()).default([]),
    facoltative: z.array(z.string()).default([]),
  })).min(1),
  materie: z.object({
    sempre: z.array(z.string()),
    facoltative: z.array(z.string()),
    nota: z.string().optional(),
  }),
  fonte,
});
