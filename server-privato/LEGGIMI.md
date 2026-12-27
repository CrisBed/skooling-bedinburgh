# Skooling chiusa

Serve skooling.gabrielbedin.it solo dopo l'accesso (stesse credenziali delle Carte). A ogni pubblicazione del ramo la copia privata si rifa da sola.

1. Build su Railway: `npm ci --prefix server-privato --omit=dev`
2. Avvio: `rm -rf /tmp/sito && node server-privato/scripts/prepara-skooling-privata.mjs . /tmp/sito && node server-privato/index.js`
3. Prova: `cd server-privato && npm install && npm test`
4. Se cambiano `scintille.js`, `accesso.js` o `skooling/api.js`, la preparazione si ferma o i test falliscono: si aggiorna qui, il sito online resta alla versione di prima.
5. Tornare indietro: comando di avvio `npx --yes serve@14 . -l tcp://0.0.0.0:$PORT`.
