# content/ · inventario del sito attuale

Questa cartella è la fotografia dei contenuti del sito attuale dell'Accademia Moderna Musica & Musica di Latina, https://www.latinamusicaemusica.it/ (sito Duda di Italiaonline, id `52c3273f`). Serve a chi progetta le nuove pagine: si possono usare SOLO i fatti che si trovano qui. Tutto ciò che manca o è dubbio è elencato in `DA_CONFERMARE.md` con il segnaposto da usare.

## Come è stata prodotta

- Data di rilevazione: 2026-11-28 (il sorgente dichiara come ultima pubblicazione "Nov 12, 2025").
- Le 12 pagine sono state scaricate con `curl` (HTML servito al primo caricamento, senza eseguire JavaScript) e lette con un parser scritto con la sola libreria standard di Python (`html.parser`).
- Il testo è riportato alla lettera: nessuna correzione di refusi, nessun riassunto. Unica normalizzazione: spazi multipli e spazi non divisibili ridotti a uno spazio.
- Il builder duplica alcuni blocchi per desktop, tablet e mobile: le copie sono riportate una sola volta e segnalate (sezioni "Note sui duplicati", campo `altre_ancore` nella pagina eventi).
- I testi segnaposto del builder ("Slide title", "Button", "Photo By: John Doe"...) sono esclusi dal testo ed elencati in fondo a ogni pagina.
- Le righe che iniziano con `<!--` sono annotazioni dell'inventario (sfondi, slider, righe, visibilità), non testo del sito.
- Foto: per ognuna scaricati originale e variante `opt/...-2880w`, confrontate le dimensioni reali, tenuta la maggiore (sempre l'originale: il CDN non ingrandisce). Ogni file è stato guardato prima di descriverlo.
- Link d'esame: stato HTTP con `curl -sSIL -m 20`; i 404 ricontrollati con GET.
- Gli script di lavoro non sono in questa cartella (erano in una cartella temporanea).

## File

| percorso | contenuto |
|---|---|
| `pagine/<slug>.md` | una per pagina (12): frontmatter (`url`, `titolo`, `descrizione`, `data_rilevazione`, `parole`), testo integrale con livello originale dei titoli (`## [H1]`, `## [H2]`, `### [H3]`), poi `Segnaposto del builder presenti`, `Immagini`, `Link`, `Ancore`, `Incorporati` |
| `pagine/_elementi-comuni.md` | header, menu (12 voci con URL), fascia pre-footer, footer, P.I., popup legali, profili esterni, metadati comuni |
| `pagine/_popup-legali.md` | testo integrale dei tre popup Italiaonline (informazioni legali, informativa privacy del modulo, privacy e cookie policy) |
| `foto/archivio/` | 30 foto della pagina Gallery, `archivio-111.jpg` ... `archivio-140.jpg` |
| `foto/eventi/` | 20 immagini delle voci della pagina Eventi (locandine, ritagli stampa, foto) |
| `foto/loghi/` | 5 loghi (scuola, LCM, RGT, University of West London, striscia di cinque loghi) |
| `foto/sezioni/` | 55 immagini di sfondo e slider delle altre pagine |
| `foto/MANIFEST.md` | una tabella per cartella con origine, pagine, alt, dimensioni, tipo, descrizione, volti, qualità, uso suggerito; in fondo le immagini stock non scaricate |
| `link-esami.md` | i link "Scarica qui" delle due pagine di certificazione con stato HTTP |
| `DA_CONFERMARE.md` | 42 punti mancanti o dubbi, ciascuno con il segnaposto da usare |
| `README.md` | questo file |

## Numeri

- Pagine: 12 (più 2 file di elementi comuni).
- Parole del corpo delle pagine: circa 6.815 in totale.

| pagina | parole |
|---|---|
| home | 358 |
| accademia-musica | 416 |
| corsi-musicali | 425 |
| strumenti-musicali | 1.785 |
| riconoscimento-lcm-e-rgt | 702 |
| corsi-di-canto | 655 |
| corsi-di-canto-riconosciuti-lmc | 255 |
| corsi-adulti-e-bambini | 226 |
| certificazioni | 269 |
| eventi | 1.399 |
| gallery | 80 |
| contatti | 245 |

- Voci della pagina eventi: 50 distinte (17 hanno una copia per tablet).
- Strumenti descritti in /strumenti-musicali: 15.
- Immagini distinte usate dal sito: 122. Scaricate 110 (archivio 30, eventi 20, loghi 5, sezioni 55), circa 14 MB. Stock dichiarate e non scaricate: 12.
- Link d'esame: 76 righe, 71 URL esterni distinti controllati: 37 rispondono, 34 sono morti (404), 0 non verificabili; 1 riga punta alla home.
- Video YouTube incorporati: 8 distinti (2 in home, 6 in eventi); titolo recuperato per 5.

## Cosa NON è stato fatto o verificato

- Il sito non è stato aperto in un browser: non sono stati visti il banner cookie (Cookiebot), i popup aperti, i video, la mappa.
- I dati societari del popup "Informazioni Legali" non sono stati recuperati (richiedono una chiamata a un servizio esterno che non è stata eseguita).
- I PDF dei programmi d'esame non sono stati scaricati né letti; i video non sono stati guardati.
- Nessun dato è stato controllato su fonti esterne (registri delle imprese, LCM, University of West London, social).
- La classificazione "probabile stock" delle immagini di `foto/sezioni/` è un giudizio visivo, non una ricerca inversa.
- Il conteggio delle parole è approssimativo (include le etichette dei pulsanti e del modulo, esclude annotazioni e sezioni finali).
