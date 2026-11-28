import { z } from 'astro/zod';
import { foto, fonte } from './comuni';

export const FAMIGLIE = ['tastiere', 'corde', 'archi', 'fiati', 'percussioni', 'voce'] as const;
export const ETA = ['bambini', 'ragazzi', 'adulti'] as const;

const esami = z.object({
  ente: z.enum(['LCM', 'RGT']),
  testo: z.string(),
  esami: z.array(z.string()).default([]),
});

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
  // Blocco "Cosa si studia": aree di studio o punti fermi del corso, quando il sito li descrive.
  // materie_titolo cambia il titolo del blocco (la parola marcata va tra asterischi: "Cosa si *studia.*").
  materie_titolo: z.string().optional(),
  materie: z.array(z.object({ nome: z.string(), testo: z.string() })).default([]),
  // Programma proprio dello strumento. Se manca, la scheda mostra la struttura generale
  // dei corsi (src/data/struttura-corsi.yaml) dichiarandola come tale.
  programma: z.array(z.object({
    livello: z.string(),
    // Durata della lezione individuale, per esempio "45 o 60 minuti".
    durata: z.string().optional(),
    testo: z.string().optional(),
    punti: z.array(z.string()).default([]),
  })).default([]),
  certificazione: esami.extend({
    // false se per lo strumento il sito cita solo i gradi: la scala non mostra i diplomi.
    diplomi: z.boolean().default(true),
    // false nasconde la scala grafica degli otto gradi, quando i diplomi dello strumento
    // non sono quelli che la scala racconta (Performance e Teaching). Resta l'elenco degli esami.
    scala: z.boolean().default(true),
    // Ancora di /certificazioni a cui portare. Se manca: lcm o rgt, secondo l'ente.
    ancora: z.string().optional(),
    // Secondo ente, quando lo strumento ha esami con entrambi (chitarra: RGT e LCM).
    secondo: esami.optional(),
  }).optional(),
  descrizione_seo: z.string().optional(),
  fonte,
});
