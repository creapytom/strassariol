# Strassariol

Guida ai mercatini dell'antiquariato e del collezionismo del Veneto.

- `index.html`: la pagina del sito (grafica e funzionamento)
- `dati.js`: i mercatini del calendario regionale e le visite (voti, bancarelle, consigli)
- `mappa.js`: i confini delle province e la posizione dei mercatini
- `icona.svg`, `apple-touch-icon.png`, `anteprima.png`: icona e immagine di anteprima

Per aggiungere una visita basta modificare la sezione `VIS` in `dati.js`.

Fonte dei dati: calendario dei mercatini dell'antiquariato e del collezionismo 2026, Regione Veneto. Confini delle province: openpolis/geojson-italy.

## Pagine per Google

A ogni pubblicazione Netlify esegue `node build.js` (vedi `netlify.toml`) e crea in `dist/`:
una pagina per ogni mercatino (`/mercatini/<id>/`, `/en/markets/<id>/`), una per ogni provincia
(`/provincia/<nome>/`, `/en/province/<nome>/`), `sitemap.xml` e `robots.txt`.
Le pagine si generano da `dati.js` e `index.html`: non vanno modificate a mano.
