# Confronto homepage: build contro riferimento approvato

Generato da `npm run confronta`. Orologio fermo a lunedì 30 novembre 2026, ore 11:00 di Roma.
"calmo": pagina intera con animazioni ridotte. "animato": prima schermata con animazioni accese, a ingresso finito.
"Pixel diversi" usa una soglia bassa e risente della ricompressione delle foto (AVIF al posto del JPEG incorporato);
"forti" conta solo le differenze nette. "Geometria": elementi chiave con posizione o misura diversa (tolleranza 0,5 px).

| Stato | Larghezza | Altezza pagina (rif. / build) | Pixel diversi | Forti | Geometria |
|---|---|---|---|---|---|
| calmo | 390 | 8014 / 8014 | 0.111% | 0.001% | 0 |
| calmo | 768 | 8257 / 8257 | 0.073% | 0.000% | 0 |
| calmo | 1440 | 5333 / 5333 | 0.056% | 0.000% | 0 |
| animato | 390 | 900 / 900 | 0.015% | 0.000% | n/d |
| animato | 768 | 900 / 900 | 0.012% | 0.000% | n/d |
| animato | 1440 | 900 / 900 | 0.047% | 0.000% | n/d |

Immagini affiancate e mappe delle differenze in `verifiche/confronto/` (non versionate).
