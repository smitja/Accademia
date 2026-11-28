// Struttura generale dei corsi (quattro livelli, materie complementari) e ordine del catalogo.
// Legge src/data/struttura-corsi.yaml e lo valida con lo schema: un errore ferma la build.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { load as caricaYaml } from 'js-yaml';
import { strutturaCorsi as schema } from '../schemi/struttura-corsi';
import { FAMIGLIE } from '../schemi/corsi';

const FILE = 'src/data/struttura-corsi.yaml';

// [30, 45, 60] -> "30, 45 o 60 minuti"
export function durata(minuti: number[]) {
  const m = minuti.map(String);
  return (m.length > 1 ? `${m.slice(0, -1).join(', ')} o ${m.at(-1)}` : m[0]) + ' minuti';
}

export function strutturaCorsi() {
  const esito = schema.safeParse(caricaYaml(readFileSync(join(process.cwd(), FILE), 'utf8')));
  if (!esito.success) {
    throw new Error(`${FILE}: ${esito.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`);
  }
  return { ...esito.data, livelli: esito.data.livelli.map((l) => ({ ...l, durata: durata(l.minuti) })) };
}

type Famiglia = (typeof FAMIGLIE)[number];

// Famiglie nell'ordine del catalogo. "icona" è l'icona Lucide della famiglia: catalogo e schede
// usano questa, una per famiglia (Lucide non ha violino, arpa, sax...).
export const FAMIGLIE_CATALOGO: Record<Famiglia, { nome: string; icona: string }> = {
  tastiere: { nome: 'Tastiere', icona: 'piano' },
  corde: { nome: 'Corde', icona: 'guitar' },
  archi: { nome: 'Archi', icona: 'music-2' },
  fiati: { nome: 'Fiati', icona: 'wind' },
  percussioni: { nome: 'Percussioni', icona: 'drum' },
  voce: { nome: 'Voce', icona: 'mic-vocal' },
};

// Ordine del catalogo: per famiglia, poi per "ordine". Vale anche per "precedente / successiva".
export function inOrdineDiCatalogo<T extends { famiglia: Famiglia; ordine: number }>(corsi: T[]) {
  return [...corsi].sort((a, b) => FAMIGLIE.indexOf(a.famiglia) - FAMIGLIE.indexOf(b.famiglia) || a.ordine - b.ordine);
}
