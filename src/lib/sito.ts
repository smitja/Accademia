// Impostazioni di ambiente. Vedi .env.example e CLAUDE.md ("Messa online").
const env = import.meta.env;

// "produzione": sito definitivo, indicizzabile. "anteprima": presentazione al cliente, noindex.
export const AMBIENTE: 'produzione' | 'anteprima' =
  env.PUBLIC_SITE_ENV === 'anteprima' ? 'anteprima' : 'produzione';

// Indirizzo che riceve il modulo contatti (POST). Vuoto = nessun invio.
export const FORM_ENDPOINT: string = (env.PUBLIC_FORM_ENDPOINT || '').trim();

// invio: il modulo spedisce davvero. anteprima: mostra gli stati senza spedire, e lo dichiara.
// inattivo: in produzione senza endpoint il modulo non finge: rimanda a telefono ed email.
export const MODO_MODULO: 'invio' | 'anteprima' | 'inattivo' = FORM_ENDPOINT
  ? 'invio'
  : env.DEV || AMBIENTE === 'anteprima'
    ? 'anteprima'
    : 'inattivo';

export const SITO = {
  nome: 'Accademia Moderna Musica & Musica',
  titoloBase: 'Accademia Moderna Musica & Musica, Latina',
};
