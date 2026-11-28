---
ambito: elementi presenti su tutte le 12 pagine (header, fascia pre-footer, footer, popup legali)
sito: https://www.latinamusicaemusica.it/
data_rilevazione: 2026-11-28
---

# Elementi comuni del sito

Header e footer sono identici su tutte le 12 pagine (confronto automatico del testo e dei link: nessuna differenza, a parte la voce di menu evidenziata).

## Header

- Logo (immagine, senza link): `https://irp.cdn-website.com/52c3273f/dms3rep/multi/accademia-musica-latina-002.png` · alt "ACCADEMIA MODERNA MUSICA E MUSICA" · file locale `content/foto/loghi/logo-002-accademia.png` (300x118).
- Blocco di testo accanto al logo (classe `hide-for-medium`: nascosto su tablet), testo integrale:

  **Chiama il 0773 487181** (seguito da icona telefono Font Awesome)

  info@musicaemusica.net

  per richiedere maggiori informazioni

- Nel blocco qui sopra telefono ed e-mail sono testo semplice, non link.

## Menu principale

Menu orizzontale a un solo livello, 12 voci, nessun sottomenu.

| n. | etichetta | URL |
|---|---|---|
| 1 | Home | https://www.latinamusicaemusica.it/ |
| 2 | L' Accademia | https://www.latinamusicaemusica.it/accademia-musica |
| 3 | Corsi musicali | https://www.latinamusicaemusica.it/corsi-musicali |
| 4 | Strumenti musicali | https://www.latinamusicaemusica.it/strumenti-musicali |
| 5 | Riconoscimento LCM e RGT | https://www.latinamusicaemusica.it/riconoscimento-lcm-e-rgt |
| 6 | Corsi di canto | https://www.latinamusicaemusica.it/corsi-di-canto |
| 7 | Corsi di canto riconosciuti LCM | https://www.latinamusicaemusica.it/corsi-di-canto-riconosciuti-lmc |
| 8 | Corsi adulti e bambini | https://www.latinamusicaemusica.it/corsi-adulti-e-bambini |
| 9 | Certificazioni | https://www.latinamusicaemusica.it/certificazioni |
| 10 | Eventi | https://www.latinamusicaemusica.it/eventi |
| 11 | Gallery | https://www.latinamusicaemusica.it/gallery |
| 12 | Contatti | https://www.latinamusicaemusica.it/contatti |

Nota: la voce "Corsi di canto riconosciuti LCM" punta allo slug `/corsi-di-canto-riconosciuti-lmc` (refuso "lmc" nell'indirizzo). Tre voci hanno un `<title>` di pagina che non corrisponde all'etichetta: Contatti ha title "Solfeggio | Latina | ...", Gallery ha "Eventi culturali | ...", Strumenti musicali ha "Corsi di chitarra | ...".

## Pulsante di chiamata solo mobile (in cima al corpo di ogni pagina)

Presente nel corpo di ogni pagina, visibile solo su mobile, link `tel:0773 487181` (nella pagina Gallery `tel:+39 0773 487181`). Etichetta: "Chiama ora" su tutte le pagine interne; sulla home l'etichetta è "Corsi di Strumento - Corsi di Canto - Propedeutica per Bambini - Certificazioni Universitarie". È riportato anche nei singoli file pagina.

## Fascia pre-footer

Si trova dentro il contenitore del footer, prima dei dati legali. Testo integrale nell'ordine del sorgente:

1. (solo mobile) Pulsante click-to-call: [Corsi di Strumento - Corsi di Canto - Propedeutica per Bambini - Certificazioni Universitarie](tel:0773%20487181)
2. **Per maggiori informazioni Contattaci**
3. Pulsante click-to-call: [Chiamaci](tel:0773%20487181)
4. **inviaci un mail** [**info@musicaemusica.net**](/contatti#formcontatti) **o vienici a trovare in Via Pio VI, 20 .**

Note: al punto 4 l'indirizzo e-mail non apre il programma di posta ma porta all'ancora `#formcontatti` della pagina Contatti; "inviaci un mail" e lo spazio prima del punto finale sono come sul sito.

## Footer

- Logo (stesso file dell'header, senza link).
- Testo integrale:

  Via Pio VI, 20 - 04100 Latina, Italia

  0773 487181 | [info@musicaemusica.net](mailto:info@musicaemusica.net) (si apre in nuova scheda)

  P.I. 03100610595 | Informazioni Legali | Privacy Policy e Cookie Policy

- "Informazioni Legali" e "Privacy Policy e Cookie Policy" non sono link con URL: sono `<span>` con classi `legalNotes` e `cookiePolicy` che aprono un popup (vedi sotto).
- Riga dei crediti (widget `powered_by`): "Designed by" [logo Italiaonline](https://www.italiaonline.it) "| Questa azienda è presente anche su" [logo Pagine Gialle](https://www.paginegialle.it) "e" [logo Pagine Bianche](https://www.paginebianche.it). I tre link aprono le home dei portali, non una scheda della scuola.
- Nel footer il telefono è testo semplice (non link).

## Dati legali e P.I.

- P.I. scritta nel footer: `03100610595`.
- Dato diverso restituito dal servizio Italiaonline che compila l'informativa privacy del popup (`https://websitews.italiaonline.it/products/gdpr/52c3273f`): `partitaiva` = `02629580594`, `rgs` (ragione sociale) = "Accademia Moderna Musica e Musica", `name` = "Accademia Moderna Musica e Musica", `address` = "Via Pio Vi 20 - 04100 Latina (LT)", `phone` = "+390773487181", `mail` = "info@musicaemusica.net". Le due partite IVA non coincidono: vedi `DA_CONFERMARE.md`.
- Nessuna forma giuridica (associazione, s.r.l., ditta individuale...) è scritta nelle pagine.

## Popup legali

I tre popup sono caricati dallo script Italiaonline `cookie-privacy.min.js` come iframe da `sites-policies.italiaonline.it`. Il testo completo, recuperato il 2026-11-28, è in `_popup-legali.md`.

| elemento che lo apre | dove | documento caricato |
|---|---|---|
| span `.legalNotes` "Informazioni Legali" | footer | `https://sites-policies.italiaonline.it/legal-notes.html?spon=...&alias=52c3273f&url=www.latinamusicaemusica.it` più dati societari richiesti a un secondo servizio (non recuperati) |
| span `.cookiePolicy` "Privacy Policy e Cookie Policy" | footer | `https://sites-policies.italiaonline.it/cookie-policy.html?...` |
| link `.privacyPolicy` "l’Informativa" | casella di consenso del modulo in /contatti | `https://sites-policies.italiaonline.it/privacy_policy.html?...` |

In più il sito carica il banner cookie Cookiebot (`data-cbid="a854b7ba-7720-4bde-a5a6-f8250877a176"`), il cui testo viene generato dal servizio Cookiebot e non è nel sorgente della pagina.

## Profili esterni e social

- Nessun link a profili social (Facebook, Instagram, YouTube, TikTok, X, LinkedIn, WhatsApp) in nessuna delle 12 pagine, né in header né in footer: verificato cercando i domini nel sorgente HTML.
- Gli unici riferimenti a YouTube sono i video incorporati (home ed eventi). Dai metadati oEmbed di YouTube, 4 degli 8 video distinti appartengono al canale `https://www.youtube.com/@AccMusicaeMusica` e 1 al canale `https://www.youtube.com/@EdizioniMusicaItalia`; per gli altri 3 oEmbed risponde 403 (titolo e canale non recuperabili). Il sito non linka questi canali.
- Link esterni di servizio: italiaonline.it, paginegialle.it, paginebianche.it (solo home dei portali).

## Metadati tecnici comuni

- `<html lang="it">`; ogni pagina ha `link rel="canonical"` sul proprio URL.
- Costruttore: Duda (rivenditore Italiaonline), alias sito `52c3273f`; data di ultima pubblicazione dichiarata nel sorgente: "Nov 12, 2025".
- Favicon: `https://irp.cdn-website.com/52c3273f/site_favicon_16_1734969732603.ico`.
- Dati strutturati: solo sulla home, JSON-LD di tipo `WebSite` con `name` "ACCADEMIA MODERNA MUSICA E MUSICA". Nessun `LocalBusiness`, nessun orario o indirizzo strutturato.
- `meta keywords` presente solo su home ("scuola di musica, scuola di canto a latina, lezioni di canto, corsi musicali a latina, attestati musica") e su /corsi-musicali ("corsi musicali, corsi sax, lezioni musicali, latina, corsi di flauto traverso a latina").
- Nessun `og:image` sulla home.
- Font dichiarati nel sorgente: Roboto, Source Sans Pro, Georgia.
