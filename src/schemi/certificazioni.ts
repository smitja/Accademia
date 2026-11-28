import { z } from 'astro/zod';
import { fonte } from './comuni';

// Un PDF di programma d'esame. "esame" lo lega a una voce di "strumenti"; senza, vale per tutta l'area.
const programma = z.object({
  etichetta: z.string(),
  url: z.string(),
  esame: z.string().optional(),
  livello: z.enum(['gradi', 'diplomi', 'entrambi']).optional(),
  // Anno scritto nel nome del file, oppure anno della cartella di caricamento.
  anno: z.string().optional(),
  caricato: z.string().optional(),
});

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
  // Scala estesa di /certificazioni: testi del pannello di lettura.
  scala_estesa: z.object({
    invito: z.object({ titolo: z.string(), testo: z.string() }),
    grado: z.object({ con_chi: z.string(), esame: z.string() }),
    diploma: z.object({ percorsi: z.string(), esame: z.string(), fine: z.string() }),
    fonte,
  }).optional(),
  enti: z.array(z.object({
    sigla: z.string(),
    nome: z.string(),
    testo: z.string(),
    punti: z.array(z.string()).default([]),
    fonte,
    // Ancora della pagina e righe della sigla composta con la tipografia.
    id: z.string().optional(),
    righe: z.array(z.string()).optional(),
  })).default([]),
  universita: z.object({ nome: z.string(), testo: z.string(), smarrimento: z.string(), fonte }).optional(),
  esame: z.object({
    punti: z.array(z.object({ icona: z.string(), titolo: z.string(), testo: z.string(), segnaposto: z.boolean().default(false) })),
    fonte,
  }).optional(),
  livelli_diploma: z.array(z.object({ nome: z.string(), testo: z.string().optional() })).default([]),
  nomi_livelli_diploma: z.string().optional(),
  percorsi_diploma: z.array(z.object({ nome: z.string(), testo: z.string().optional() })).default([]),
  diploma_accademia: z.object({ titolo: z.string(), testo: z.string(), riconoscimento: z.string(), fonte }).optional(),
  avviso_programmi: z.string().optional(),
  esami: z.array(z.object({
    area: z.string(),
    ente: z.string(),
    strumenti: z.array(z.string()).default([]),
    programmi: z.array(programma).default([]),
    id: z.string().optional(),
    icona: z.string().optional(),
    nota: z.string().optional(),
    fonte,
  })).default([]),
  canto: z.object({ testo: z.string(), fonte }).optional(),
  fonte,
}).passthrough();
