// Etichette degli orari, ricavate da contatti.yaml: così l'orario si cambia in un posto solo.
export type Fascia = { da: number; a: number; apre: string; chiude: string };

const CORTI = ['', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'];
const LUNGHI = ['', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'];
const maiuscola = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const giorni = (f: Fascia, nomi: string[]) => (f.da === f.a ? nomi[f.da] : `${nomi[f.da]}-${nomi[f.a]}`);
const ore = (f: Fascia) => `${f.apre}-${f.chiude}`;

export function etichetteOrari(fasce: Fascia[]) {
  return {
    // "lun-ven 10:00-19:00"
    breve: `${giorni(fasce[0], CORTI)} ${ore(fasce[0])}`,
    // "lun-ven 10:00-19:00, sab 9:00-12:00"
    lungo: fasce.map((f) => `${giorni(f, CORTI)} ${ore(f)}`).join(', '),
    // "Lunedì-venerdì 10:00-19:00, sabato 9:00-12:00"
    esteso: maiuscola(fasce.map((f) => `${giorni(f, LUNGHI)} ${ore(f)}`).join(', ')),
    // ["Lun-ven 10:00-19:00", "Sab 9:00-12:00"]
    righe: fasce.map((f) => `${maiuscola(giorni(f, CORTI))} ${ore(f)}`),
  };
}

// Una riga per ogni giorno della settimana, per la tabella della pagina contatti.
export function settimana(fasce: Fascia[]) {
  return [1, 2, 3, 4, 5, 6, 7].map((n) => {
    const f = fasce.find((x) => n >= x.da && n <= x.a);
    return { numero: n, nome: maiuscola(LUNGHI[n]), orario: f ? ore(f) : 'Chiuso', aperto: !!f };
  });
}
