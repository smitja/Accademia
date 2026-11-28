# Accademia Moderna Musica & Musica · sito

Sito statico della scuola di musica di Latina (dal 1992). Sostituisce https://www.latinamusicaemusica.it.
La homepage approvata dal cliente è in `reference/musica-e-musica-homepage.html`: è la **fonte di verità** per lo stile.

## Comandi

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Sviluppo su http://localhost:4321 (il modulo è in modalità anteprima) |
| `npm run build` | Build di produzione in `dist/` |
| `npm run build:anteprima` | Build per la presentazione al cliente: `noindex` e modulo dimostrativo |
| `npm run confronta` | Confronta la homepage costruita con quella approvata a 390, 768, 1440 px (serve una build anteprima) |
| `npm run controlli` | Regole di design e contenuto su `dist/`: pulsanti gialli, trattini lunghi, emoji, H1, alt, segnaposto |
| `npm run screenshot` | Screenshot di tutte le pagine a 390, 768, 1440 px in `verifiche/screenshot/` |
| `npm run redirect` | Rigenera `vercel.json`, `public/_redirects`, `public/.htaccess` da `src/data/redirect.yaml` |
| `npm run estrai` | Riestrae font e immagini dal file di riferimento |

Prima di dire "fatto": `npm run build:anteprima && npm run confronta && npm run controlli`.

## Stack e struttura

Astro 7 statico, CSS puro con custom properties, JS vanilla. Niente Tailwind, niente framework UI.

```
reference/            homepage approvata + estratto leggibile (CSS, JS, markup senza base64)
content/              inventario grezzo del sito attuale: testi, foto, punti da confermare
src/data/             CONTENUTI (YAML): quello che la scuola aggiorna
src/schemi/           schema di ogni file dati: un errore ferma la build indicando file e campo
src/lib/              dati.ts (accesso ai dati), orari.ts, eventi.ts, foto.ts, sito.ts, strutturati.ts
src/components/       componenti condivisi (elenco sotto)
src/layouts/Base.astro  head, metadati, JSON-LD, header, chiusura scura, footer, barra "Chiama"
src/pages/            una pagina per file
src/styles/           CSS estratto dalla homepage + estensioni.css + pagine/<pagina>.css
src/scripts/          moduli JS, avviati da main.js
src/assets/           brand/ (marchio), provvisorie/ (foto generate), archivio/ (foto reali)
scripts/              estrazione, redirect, confronto, screenshot, controlli
verifiche/            report delle verifiche
```

## Regole di progetto

1. **Il CSS della homepage non si riscrive.** `src/styles/base.css`, `componenti/*.css`, `hover.css`, `animazioni.css`, `responsive.css` sono estratti alla lettera e importati nello stesso ordine del sorgente (`global.css`). Non modificarli e non ridefinire le loro classi altrove. Serve una variante? Crea una classe nuova in `estensioni.css` (se è di sistema) o in `pagine/<pagina>.css` (se serve a una pagina sola).
2. **Niente `<style>` scoped di Astro**: riscriverebbero i selettori. Solo fogli globali.
3. **La homepage deve restare identica** al riferimento: dopo ogni modifica a componenti o stili condivisi, `npm run confronta` deve dare zero differenze di geometria.
4. **I contenuti stanno in `src/data/`**, non nei componenti. I testi propri di una pagina (titoli, occhielli) possono stare nella pagina.
5. **Un solo H1 per pagina.** Metadati (`titolo`, `descrizione`) obbligatori nel layout.
6. **Nessun contenuto dipende dal JS per essere visibile.** Il JS migliora: stato della segreteria, filtri, selettori, contatori. Ogni animazione sta dentro `@media (prefers-reduced-motion: no-preference)`; quelle legate allo scorrimento anche dentro `@supports (animation-timeline: view())`.
7. **Container query, non media query**: il layout risponde alla larghezza di `.mm` (`@container page (max-width: 900px)` per il mobile, `1180px` per l'header). Le dimensioni fluide usano `cqw`, non `vw`. Le media query restano solo per `hover` e `prefers-reduced-motion`.
8. Ogni pagina ha una **composizione propria**: stesso sistema, layout diversi. Non clonare le sezioni della homepage.

## Sistema di design

### Token (`src/styles/tokens.css`)
| Token | Valore | Uso |
|---|---|---|
| `--ink` | `#142027` | inchiostro: testo, fondi scuri, pulsante principale |
| `--iv` | `#F7F6F2` | avorio: fondo pagina |
| `--sky` | `#D4EAF1` | celeste: hero, card, cerchi, box |
| `--y` | `#F9D51C` | giallo: vedi regola sotto |
| `--mu` | `#4E6068` | testo secondario |
| `--ln` | `#CBD1D1` | linee e bordi |
| `--se` | Newsreader | titoli, peso 500, `letter-spacing: -.025em` |
| `--sa` | DM Sans | testo, 17px/1.55 |
| `--e` | `cubic-bezier(.16,1,.3,1)` | curva di tutte le transizioni |

Altri colori presenti nel sorgente (non tokenizzati, usali così): `#fff` superfici bianche, `#33454D` testo piccolo su celeste, `#CED8DA` testo su fondo scuro, `#1C2B34` pannello su fondo scuro, `#2FA864` pallino "aperta", `#FFB4A2` errore su scuro.

### Regole da non violare
- **Il giallo sui pulsanti è riservato a "Chiama 0773 487181"** (`PulsanteChiama`, classe `.b-y`) e alla barra mobile. Altrove il giallo è solo decorazione: sottolineatura a pennarello (`.mk`), anelli e archi (`.ring`), trattino degli occhielli (`.ey`), pallini di spunta (`.kb`), stati hover e livello attivo della scala. `npm run controlli` fallisce se trova un `.b-y` che non è una chiamata.
- **"Chiama" è sempre raggiungibile**: nell'header su desktop, nella barra fissa in basso su mobile. Lo stato della segreteria si calcola sugli orari di `contatti.yaml`, ora di Roma.
- **Segni ricorrenti**: grandi cerchi e archi; card con raggio 26-32 px (22-26 su mobile); pulsanti a pillola (`border-radius: 99px`, altezza 54 px, minimo 44); la "&" del marchio come elemento grafico (`.amp`, `.mq-t b`).
- **Testi**: niente trattini lunghi, niente emoji, niente numerazioni decorative (01, 02...). Punto medio `·` negli occhielli.
- **Accessibilità**: contrasto AA, focus visibile (già globale), tutto raggiungibile da tastiera, bersagli da almeno 44 px.

### Classi del sistema (dal sorgente)
- Layout: `.w` contenitore 1280 px · `.sec` sezione (padding verticale fluido) · `.g` griglia a 12 colonne (colonna singola sotto 900 px) · `.two` due colonne · `.cg` testo + card.
- Testo: `.se` titolo serif · `.h2` · `.ey` occhiello con trattino giallo · `.lead` · `.mu` secondario · `.mk` sottolineatura a pennarello (una per titolo, sulla parola chiave) · `.sub` etichetta maiuscola · `.cap` didascalia.
- Pulsanti: `.b` + `.b-k` (inchiostro, principale) · `.b-o` (contorno) · `.b-l` (chiaro su scuro) · `.b-g` (fantasma su scuro) · `.b-y` (solo Chiama) · `.tl` link testuale con freccia.
- Segni: `.ring` anello giallo · `.blob` cerchio celeste · `.bd` cerchio con icona · `.kb` spunta · `.amp` "&" gigante.
- Blocchi: `.cd` card corso · `.bx` + `.s`/`.w2` box · `.sc` pannello scala · `.ev` riga evento · `.ck` elenco con spunte · `.tabs`/`.tab` selettore a pillola · `.dk` blocco scuro · `.fm` pannello modulo · `.ph-n` nota segnaposto.
- Movimento: `.rv` comparsa allo scorrimento · `.px` deriva lenta · `.gr` crescita dal basso · `.ld` ingresso.
- Estensioni (`estensioni.css`): `.vh` solo lettori di schermo · `.und` link nel testo · `.da-conf` segnaposto · `.fc` chiusura compatta · `.salta` salta al contenuto.

### Componenti (`src/components/`)
`Header` · `BarraChiama` · `Footer` · `StatoSegreteria` · `PulsanteChiama` · `Hero` · `Marquee` · `Numeri` · `SelettorePercorsi` · `CardCorso` · `ScalaEsami` · `RigaEvento` · `ModuloContatti` · `FasciaContatti` · `Icon` · `Freccia` · `Foto` · `Logo`.

- `Icon nome="..."`: icone **Lucide**. Quelle della homepage sono in `src/lib/icone.ts`, le altre vengono lette da `lucide-static`. Non disegnare icone nuove: se Lucide non ha lo strumento, usa l'icona della famiglia.
- `Foto file="cartella/nome.jpg" alt="..."`: genera AVIF, WebP e ripiego. `file` è relativo a `src/assets/`.
- `Base` (layout): `chiusura="modulo"` (telefono + modulo), `"compatta"` (telefono + link, predefinita), `"nessuna"`; `interesse` preseleziona l'argomento del modulo.
- `linkContatto('Arpa')` da `src/lib/dati.ts`: link a `/contatti` con l'argomento già scelto.

## Contenuti

- **Solo fatti presenti sul sito attuale** (inventario in `content/pagine/`, con URL di provenienza) o nella homepage approvata. Quello che manca diventa un segnaposto tra parentesi quadre in maiuscolo, per esempio `[ETÀ MINIMA: da confermare]`, e va censito in `content/DA_CONFERMARE.md`.
- **Niente volti generati** per i docenti. Finché non arrivano profili e ritratti, slot segnaposto.
- **Foto provvisorie**: quelle in `src/assets/provvisorie/` sono generate (hero e corsi). Nei dati hanno `provvisoria: true`. Vanno sostituite con foto reali prima della messa online o confermate dal cliente.
- **Foto reali**: `src/assets/archivio/` (dall'archivio della scuola). Le immagini stock del sito attuale (Getty, Unsplash, Pexels) non si riusano.
- **Marchio**: `src/assets/brand/logo.png` è a bassa risoluzione (300×118). Quando arriva il vettoriale, salvarlo come `src/assets/brand/logo.svg`: `Logo.astro` lo usa da solo.

### Come si aggiornano i dati
| Cosa | Dove | Note |
|---|---|---|
| Telefono, email, indirizzo, orari | `src/data/contatti.yaml` | cambia header, barra, footer, contatti e stato "aperta/chiusa" |
| Un corso | `src/data/corsi/<nome>.yaml` | il nome del file è l'indirizzo: `arpa.yaml` → `/corsi/arpa` |
| Un nuovo corso | nuovo file in `src/data/corsi/` | compare da solo nel catalogo e nel modulo |
| Un evento | `src/data/eventi.yaml` | copia un blocco; il sito lo mette tra i prossimi o in archivio in base alla data |
| Percorsi | `src/data/percorsi.yaml` | |
| Certificazioni | `src/data/certificazioni.yaml` | |
| Numeri, storia, archivio foto | `src/data/scuola.yaml` | |
| Redirect dai vecchi indirizzi | `src/data/redirect.yaml` | poi `npm run redirect` |

Dopo ogni modifica ai dati serve una nuova build (o una nuova pubblicazione sull'hosting).

## Varianti di colore (solo anteprima)

Per la presentazione al cliente, nella build di anteprima e in sviluppo i tasti **1, 2, 3** cambiano palette, senza nessun controllo a schermo (`src/scripts/tema.js`, `src/styles/temi.css`). La scelta resta tra una pagina e l'altra (localStorage); digitare nei campi del modulo non cambia tema. In produzione non è attivo.
- **1** predefinita: palette approvata. `temi.css` non ha regole per lei, quindi la homepage resta identica al riferimento.
- **2** Azzurro: l'azzurro dell'header del sito attuale (#007DC6) su header e hero, celeste sostituito da una tinta di quell'azzurro (#D5E7F5). Sui fondi con testo si usa #006FB3 (avorio 4,95:1); #007DC6 con avorio arriva a 4,09:1, sotto AA.
- **3** Spartito: inchiostro invariato, celeste sostituito da un rosa sabbia (#F1DFD0), avorio più caldo (#FAF7F1).
Se una pagina nuova scrive a mano una sfumatura di celeste, aggiungere in `temi.css` la regola per le varianti 2 e 3.

## Ambiente e messa online

Variabili (vedi `.env.example`):
- `PUBLIC_SITE_ENV`: `anteprima` aggiunge `noindex` e abilita il modulo dimostrativo. Predefinito: produzione.
- `PUBLIC_FORM_ENDPOINT`: indirizzo che riceve il modulo (POST). Senza endpoint, in produzione il modulo **non simula nulla**: mostra "modulo non ancora attivo" con telefono ed email.
- `SITE_URL`: dominio canonico (predefinito `https://www.latinamusicaemusica.it`).

Oggi l'anteprima per il cliente è su Vercel (`vercel.json` imposta `PUBLIC_SITE_ENV=anteprima`). L'hosting definitivo è da decidere: `npm run redirect` produce i redirect per Vercel, Netlify/Cloudflare e Apache.

## Stato dei contenuti

Aggiornare questa tabella a ogni fase.

| Pagina | Percorso | Stato | Segnaposto aperti |
|---|---|---|---|
| Homepage | `/` | fatta, identica al riferimento | età minima bambini; profili docenti; informativa privacy; conferma "unica scuola in provincia"; eventi del 12/12/2026 e 3/1/2027 |
| Catalogo corsi | `/corsi` | prototipo presentabile | fasce d'età per disciplina |
| Scheda corso | `/corsi/[disciplina]` (16) | prototipo presentabile | da rivedere a 768 px e senza JS |
| Percorsi | `/percorsi` | prototipo presentabile | età, orari, prezzi, lezione di prova |
| Certificazioni | `/certificazioni` | prototipo presentabile | nomi dei quattro livelli di diploma, date delle sessioni |
| La scuola | `/la-scuola` | prototipo presentabile | seconda sede, foto di sede e aule, profili docenti |
| Eventi | `/eventi` | prototipo presentabile | eventi dic 2026 e gen 2027; foto saggio 2022 con minori |
| Contatti | `/contatti` | prototipo presentabile | seconda sede, informativa privacy |

Prototipo presentabile = costruita, controlli automatici superati, vista a 1440 e 390 px. Manca ancora: revisione indipendente, verifica a 768 px, senza JS, con animazioni ridotte, da tastiera.

Differenze volute tra homepage costruita e file approvato (nessuna visibile): i link di navigazione portano alle pagine vere; le card dei corsi portano alle schede; l'indirizzo nel footer è un link a `/contatti`; le immagini sono `<picture>` AVIF/WebP; il modulo ha un invio reale configurabile; aggiunti link "salta al contenuto" e dati strutturati.
