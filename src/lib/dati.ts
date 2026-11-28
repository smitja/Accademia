// Accesso ai dati di src/data/. Le pagine usano queste funzioni, non leggono i file direttamente.
import { getCollection, getEntry } from 'astro:content';
import { etichetteOrari } from './orari';
import { dividiEventi } from './eventi';

async function singolo<C extends 'contatti' | 'scuola' | 'certificazioni'>(nome: C) {
  const e = await getEntry(nome, nome as any);
  if (!e) throw new Error(`Manca src/data/${nome}.yaml`);
  return e.data;
}

export async function contatti() {
  const c = await singolo('contatti');
  const s = c.sede;
  return {
    ...c,
    indirizzo: `${s.via}, ${s.cap} ${s.citta}`,
    indirizzoBreve: `${s.via}, ${s.citta}`,
    tel: `tel:${c.telefono.link}`,
    etichette: etichetteOrari(c.orari),
  };
}

export const scuola = () => singolo('scuola');
export const certificazioni = () => singolo('certificazioni');

// Discipline in ordine di catalogo. slug = nome del file = indirizzo della scheda.
export async function corsi() {
  const tutti = await getCollection('corsi');
  return tutti
    .map((c) => ({ slug: c.id, href: `/corsi/${c.id}`, interesse: c.data.interesse ?? c.data.nome, ...c.data }))
    .sort((a, b) => a.ordine - b.ordine || a.nome.localeCompare(b.nome, 'it'));
}

export async function percorsi() {
  return (await getCollection('percorsi')).map((p) => p.data).sort((a, b) => a.ordine - b.ordine);
}

export async function eventi() {
  const tutti = await getCollection('eventi');
  return dividiEventi(tutti);
}

// Voci del menu "Mi interessa" del modulo: discipline, percorsi, certificazioni.
export async function interessi() {
  const [c, p] = await Promise.all([corsi(), percorsi()]);
  return ['Non so ancora, consigliatemi', ...c.map((x) => x.interesse), ...p.map((x) => x.interesse), 'Certificazioni'];
}

// Link al modulo con l'argomento già scelto, da un'altra pagina.
export const linkContatto = (interesse?: string) =>
  interesse ? `/contatti?interesse=${encodeURIComponent(interesse)}#formcontatti` : '/contatti#formcontatti';

export const NAVIGAZIONE = [
  { etichetta: 'Percorsi', href: '/percorsi' },
  { etichetta: 'Corsi', href: '/corsi' },
  { etichetta: 'Certificazioni', href: '/certificazioni' },
  { etichetta: 'Eventi', href: '/eventi' },
  { etichetta: 'La scuola', href: '/la-scuola' },
];
