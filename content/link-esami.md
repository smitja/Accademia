# Link ai programmi d'esame (LCM e RGT)

Verifica eseguita il 2026-11-28 con `curl -sSIL -m 20 -o /dev/null -w '%{http_code}'` (richiesta HEAD, seguendo i reindirizzamenti). I link con esito 404 sono stati ricontrollati anche con una richiesta GET parziale: esito identico.

## Sintesi

- Righe di download sulle due pagine: 76 (di cui 69 in /riconoscimento-lcm-e-rgt e 7 in /corsi-di-canto-riconosciuti-lmc).
- URL esterni distinti: 71 (60 su esamilcm.it, 11 su lcme.uwl.ac.uk). Alcuni URL sono usati da più righe.
- Rispondono (200, application/pdf): 37.
- Morti (404): 34, di cui 11 su lcme.uwl.ac.uk (tutti gli 11 link verso quel dominio) e 23 su esamilcm.it.
- Non verificabili: 0. Il proxy non ha bloccato nessuno dei due domini e non ci sono stati timeout.
- 1 riga ("Esami LCM / Flauto Jazz. Info – Gradi") non punta a un PDF ma a `/`, cioè alla home del sito: link rotto interno.
- Tutti i link `http://www.esamilcm.it/...` vengono reindirizzati a `https://esamilcm.it/...` (2 passaggi).
- I file che rispondono sono datati: 33 dei 37 stanno in cartelle di caricamento del 2012-2016 (le più frequenti: 2015/01 con 11 file, 2012/03 con 8, 2015/09 con 6) e gli anni citati nei nomi vanno dal 2007 al 2022. "Risponde" non significa "programma d'esame ancora in vigore": la validità dei contenuti NON è stata verificata.
- I PDF non sono stati scaricati né aperti: verificato solo lo stato HTTP e il tipo di contenuto.

## Tabella

| pagina | area | etichetta | URL | stato | anno nel nome del file | cartella di caricamento | note |
|---|---|---|---|---|---|---|---|
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Pianoforte Classico. Info – Gradi | https://lcme.uwl.ac.uk/media/238188/lcm-piano-syllabus-2021-2024.pdf | 404 (morto) | 2021-2024 |  |  |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Pianoforte Classico. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2013/03/esamilcm.it-diploma-pianoforte.pdf | 404 (morto) |  | 2013/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Tastiera Elettronica. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2014/04/elec_keyboard_grades_web_version.pdf | 200 (pdf) |  | 2014/04 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Organo Elettronico. Info – Grado | http://www.esamilcm.it/wp-content/uploads/2014/04/electronic_organ_2013.pdf | 200 (pdf) | 2013 | 2014/04 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Tastiere & Organo Elettronico. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Electronic-Keyboard-Organ-Diplomas-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Organo a Canne. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Organ-Diplomas-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Piano Jazz. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2014/04/jazz_piano_0913.pdf | 404 (morto) | 0913 (probabile 09/2013) | 2014/04 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Piano Jazz. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2015/08/jazz_dips_2011.pdf | 200 (pdf) | 2011 | 2015/08 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Pianoforte Classico. Compendio | http://www.esamilcm.it/wp-content/uploads/2014/04/music_grades_syllabus.pdf | 200 (pdf) |  | 2014/04 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | Esami LCM / Piano Jazz. Compendio | http://www.esamilcm.it/wp-content/uploads/2014/04/jazz_grades_syllabus_2012.pdf | 200 (pdf) | 2012 | 2014/04 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Percussioni. Info – Gradi | https://lcme.uwl.ac.uk/media/238331/drum-kit-syllabus-2022-final.pdf | 404 (morto) | 2022 |  |  |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Percussioni. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Percussion-Diplomas-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Batteria. Info – Gradi | https://esamilcm.it/wp-content/uploads/2022/03/drum-kit-syllabus-2022-final.pdf | 200 (pdf) | 2022 | 2022/03 |  |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Rullante. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Snare-Drum-Grades-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Timpano. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Timpani-Grades-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Percussioni a Suoni Determinato. Info – Grad | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Tuned-Percussion-Grades-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | Esami LCM / Percussioni/Batteria/Rullante/Timpano/Percussioni a suono Determinato. Compendio | http://www.esamilcm.it/wp-content/uploads/2014/04/music_grades_syllabus.pdf | 200 (pdf) |  | 2014/04 | reindirizzato a https://esamilcm.it; testo cliccabile parziale: "sami LCM / Percussioni/Batteria/Rullante/Timpano/Percussioni a suono Determinato. Compendio"; stesso URL di: Esami LCM / Pianoforte Classico. Compendio |
| riconoscimento-lcm-e-rgt | CHITARRA CLASSICA | Esami LCM / Chitarra Classica. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/classical_guitar.pdf | 404 (morto) |  | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA CLASSICA | Esami LCM / Chitarra Classica. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2013/01/Esami-LCM-Chitarra-Classica.pdf | 404 (morto) |  | 2013/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | Esami RGT – Chitarra Elettrica. Gradi, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/Electric-Guitar-Exam-Info-Booklet-2013_web.pdf | 200 (pdf) | 2013 | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | Esami RGT – Chitarra Elettrica: Gradi, Programma Esame | https://lcme.uwl.ac.uk/media/1715/electric-guitar-syllabus-2019.pdf | 404 (morto) | 2019 |  | testo cliccabile parziale: "Chitarra Elettrica: Gradi, Programma Esame" |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | Esami RGT – Chitarra Elettrica: Gradi, Struttura Programma | http://www.esamilcm.it/wp-content/uploads/2015/01/electric_bass_guitar_syllabus.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | Esami RGT – Chitarra Elettrica: Diploma Insegnamento, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/EG_Teaching_Diplomas_Booklet_Ed2_2009_web.pdf | 200 (pdf) | 2009 | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | Esami RGT – Chitarra Elettrica: Diploma Performance, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/EG_Performance_Diplomas_Booklet_Ed1_2009_web.pdf | 404 (morto) | 2009 | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | Esami RGT – Chitarra Elettrica: Diplomi, Struttura Programma | http://www.esamilcm.it/wp-content/uploads/2015/01/RGT_ElectricGuitarTeachingDiplomas.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ACUSTICA | Esami RGT – Chitarra Acustica. Gradi, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/Acoustic_Booklet_2007_low_res.pdf | 200 (pdf) | 2007 | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ACUSTICA | Esami RGT – Chitarra Acustica. Gradi, Programma Esame (Italiano) | http://www.esamilcm.it/wp-content/uploads/2015/09/traduzioni-RGT-ACUSTICA.pdf | 200 (pdf) |  | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ACUSTICA | Esami RGT – Chitarra Acustica: Gradi, Struttura Programma | https://lcme.uwl.ac.uk/media/1638/acoustic-guitar-syllabus.pdf | 404 (morto) |  |  |  |
| riconoscimento-lcm-e-rgt | CHITARRA ACUSTICA | Esami RGT – Chitarra Acustica: Diploma Performance. Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/09/www.esamilcm.itdip-acu-gui.pdf | 200 (pdf) |  | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ACUSTICA | Esami RGT – Chitarra Acustica: Diploma Insegnamento, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/RGT_AcousticGuitarTeachingDiplomas.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it; testo cliccabile parziale: "sami RGT – Chitarra Acustica: Diploma Insegnamento, Programma Esame" |
| riconoscimento-lcm-e-rgt | CHITARRA JAZZ | Esami RGT – Chitarra Jazz: Diploma Performance, Struttura Esame | https://lcme.uwl.ac.uk/media/1246/jazzguitarperfdips-revised-july-2015.pdf | 404 (morto) | 2015 |  |  |
| riconoscimento-lcm-e-rgt | CHITARRA ROCK | Esami RGT – Chitarra Rock: Gradi, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/Rock-Guitar-Booklet.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | CHITARRA ROCK | Esami RGT – Chitarra Rock: Gradi, Struttura Programma | http://www.esamilcm.it/wp-content/uploads/2015/01/rock_guitar_syllabus.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | BASSO ELETTRICO | Esami RGT – Basso Elettrico: Gradi, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/Bass-Guitar-Exam-Info-Booklet-2013_web.pdf | 200 (pdf) | 2013 | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | BASSO ELETTRICO | Esami RGT – Basso Elettrico: Gradi, Struttura Programma | http://www.esamilcm.it/wp-content/uploads/2015/01/electric_bass_guitar_syllabus1.pdf | 404 (morto) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | BASSO ELETTRICO | Esami RGT – Basso Elettrico: Diploma Insegnamento, Programma Esame | https://lcme.uwl.ac.uk/media/1288/electric_and_bass_guitar_syllabus_-_updated_september_2016.pdf | 404 (morto) | 2016 |  |  |
| riconoscimento-lcm-e-rgt | UKULELE | Esami RGT – Ukulele: Gradi, Programma Esame | http://www.esamilcm.it/wp-content/uploads/2015/01/Ukulele-Booklet-Web.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | UKULELE | Esami RGT – Ukulele: Gradi, Struttura Programma | http://www.esamilcm.it/wp-content/uploads/2015/01/Ukulele-Syllabus.pdf | 200 (pdf) |  | 2015/01 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Violino. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/Violin-Repertoire-List-rev-Jan-2015.pdf | 200 (pdf) | 2015 | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Viola. Info – Gradi | https://lcme.uwl.ac.uk/media/1464/viola-repertoire-list.pdf | 404 (morto) |  |  |  |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Violoncello. Info – Gradi | https://lcme.uwl.ac.uk/media/1462/cello-repertoire-list.pdf | 404 (morto) |  |  |  |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Contrabbasso. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Double-Bass-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Archi. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-String-Diplomas-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Arpa. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Harp-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | Esami LCM / Arpa. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Harp-Diplomas-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Tromba, Cornetta, Flicorno. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/Trumpet-Repertoire-List-rev-Jan-2015.pdf | 404 (morto) | 2015 | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Tromba Jazz. Info – Gradi | https://esamilcm.it/wp-content/uploads/2016/09/jazz_trumpet_rep_list_2016_0.pdf | 200 (pdf) | 2016 | 2016/09 |  |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Corno Francese. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-French-Horn-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Baritono, Eufonio. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Baritone-Euphonium-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Tuba. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/Tuba-Repertoire-List-rev-Jan-2015.pdf | 200 (pdf) | 2015 | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Trombone. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/Trombone-Repertoire-List-rev-Jan-2015.pdf | 200 (pdf) | 2015 | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Trombone Jazz. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Jazz-Trombone-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Ottoni. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Brass-Diplomas-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Clarinetto. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/Clarinet-Repertoire-List-rev-Jan-2015.pdf | 200 (pdf) | 2015 | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Clarinetto Jazz. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Jazz-Clarinet-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Flauto. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/09/Flute-Repertoire-List-rev-Jan-2015.pdf | 404 (morto) | 2015 | 2015/09 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Flauto Jazz. Info – Gradi | / | link interno a `/` (home): nessun file |  |  |  |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Sassofono. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Classical-Saxophone-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Sassofono Jazz. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Jazz-Saxophone-Grades-Repertoire-List.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Oboe. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Oboe-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Fagotto. Info- Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Bassoon-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Flauto Dolce. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Recorder-Grades-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Legni. Info – Diplomi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Woodwind-Diplomas-Repertoire-List.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | Esami LCM / Diplomi Jazz | http://www.esamilcm.it/wp-content/uploads/2015/08/jazz_dips_2011.pdf | 200 (pdf) | 2011 | 2015/08 | reindirizzato a https://esamilcm.it; stesso URL di: Esami LCM / Piano Jazz. Info – Diplomi |
| riconoscimento-lcm-e-rgt | TEORIA | Esami LCM / Teoria Tradizionale. Compendio – Gradi | http://www.esamilcm.it/wp-content/uploads/2015/11/Music-Literacy-Syllabus.pdf | 200 (pdf) |  | 2015/11 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | TEORIA | Esami LCM / Teoria Tradizionale. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Theory-of-Music-Information-Booklet.pdf | 404 (morto) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | TEORIA | Esami LCM / Teoria Moderna. Info – Gradi | http://www.esamilcm.it/wp-content/uploads/2012/03/Esami-LCM-Popular-Music-Theory-Information-Booklet.pdf | 200 (pdf) |  | 2012/03 | reindirizzato a https://esamilcm.it |
| riconoscimento-lcm-e-rgt | TEORIA | EsamiLCM / Teoria Musicale. Diplomi | http://www.esamilcm.it/wp-content/uploads/2015/11/Music-Literacy-Syllabus.pdf | 200 (pdf) |  | 2015/11 | reindirizzato a https://esamilcm.it; stesso URL di: Esami LCM / Teoria Tradizionale. Compendio – Gradi |
| riconoscimento-lcm-e-rgt | ESAMI LCM / TEORIA MUSICALE. DIPLOMI | Esami LCM / Composizione. Gradi e Diplomi | http://www.esamilcm.it/wp-content/uploads/2013/01/Esami-LCM-Composizione.pdf | 200 (pdf) |  | 2013/01 | reindirizzato a https://esamilcm.it |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto Moderno. Info – Gradi | https://lcme.uwl.ac.uk/media/1673/popular-music-vocals-syllabus-2017.pdf | 404 (morto) | 2017 |  |  |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto Moderno. Info – Diplomi | https://lcme.uwl.ac.uk/media/1582/popular-music-vocals-diplomas-syllabus.pdf | 404 (morto) |  |  |  |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto Classico. Info – Gradi | https://esamilcm.it/wp-content/uploads/2021/02/classical-singing-repertoire-list.pdf | 200 (pdf) |  | 2021/02 |  |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto Classico. Info – Diplomi | https://esamilcm.it/wp-content/uploads/2019/10/classical-singing-diplomas-repertoire-list.pdf | 200 (pdf) |  | 2019/10 |  |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto ‘Music Theatre’. Info – Gradi & Diplomi | https://esamilcm.it/wp-content/uploads/2018/11/music-theatre-syllabus-2019-2021.pdf | 200 (pdf) | 2019-2021 | 2018/11 |  |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto Classico. Compendio | http://www.esamilcm.it/wp-content/uploads/2014/04/music_grades_syllabus.pdf | 200 (pdf) |  | 2014/04 | reindirizzato a https://esamilcm.it; stesso URL di: Esami LCM / Pianoforte Classico. Compendio |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | Esami LCM / Canto Performance/Insegnamento. Compendio | https://lcme.uwl.ac.uk/media/1594/music-diplomas-syllabus-from-2019.pdf | 404 (morto) | 2019 |  |  |

## Conteggio per area

| pagina | area | righe | 200 | 404 | altro |
|---|---|---|---|---|---|
| riconoscimento-lcm-e-rgt | PIANOFORTE -TASTIERE – ORGANO | 10 | 6 | 4 | 0 |
| riconoscimento-lcm-e-rgt | PERCUSSIONI – BATTERIA – RULLANTE – TIMPANO – PERC. A SUONO DETERM. | 7 | 6 | 1 | 0 |
| riconoscimento-lcm-e-rgt | CHITARRA CLASSICA | 2 | 0 | 2 | 0 |
| riconoscimento-lcm-e-rgt | CHITARRA ELETTRICA | 6 | 4 | 2 | 0 |
| riconoscimento-lcm-e-rgt | CHITARRA ACUSTICA | 5 | 4 | 1 | 0 |
| riconoscimento-lcm-e-rgt | CHITARRA JAZZ | 1 | 0 | 1 | 0 |
| riconoscimento-lcm-e-rgt | CHITARRA ROCK | 2 | 2 | 0 | 0 |
| riconoscimento-lcm-e-rgt | BASSO ELETTRICO | 3 | 1 | 2 | 0 |
| riconoscimento-lcm-e-rgt | UKULELE | 2 | 2 | 0 | 0 |
| riconoscimento-lcm-e-rgt | STRUMENTI A CORDA | 7 | 2 | 5 | 0 |
| riconoscimento-lcm-e-rgt | STRUMENTI A FIATO | 19 | 6 | 12 | 1 |
| riconoscimento-lcm-e-rgt | TEORIA | 4 | 3 | 1 | 0 |
| riconoscimento-lcm-e-rgt | ESAMI LCM / TEORIA MUSICALE. DIPLOMI | 1 | 1 | 0 | 0 |
| corsi-di-canto-riconosciuti-lmc | CANTO CLASSICO – CANTO MODERNO – CANTO OPERA MODERNA | 7 | 4 | 3 | 0 |
