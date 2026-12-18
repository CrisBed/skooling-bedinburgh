# RAPPORTO FASE B1, LIBRI E QUADERNI

Data: 18/12/2026

## 1. Esito

Fase B1 implementata nei due repository indicati. Il sito ha ora le sezioni native Libri e Quaderni nello stile della Scuola di Bedinburgh. Il server serve i PDF con richieste HTTP Range. Non sono stati eseguiti push, deploy o interventi su Railway.

## 2. Backup e rami

1. Copia precedente alle modifiche: `/Volumes/T7/Jarvis-Lavoro/Skooling-online/2026-12-18_Fase-B1-backup`.
2. Sito: ramo `sezioni-libri-quaderni`.
3. Server: ramo `skooling-online`.
4. Il file preesistente non tracciato `ARMONIA.md` è stato preservato ed escluso dai commit.

## 3. Cosa è stato costruito

1. Home: voci Libri e Quaderni nel menu e due schede nella home, senza cambiare missioni e logica Scintille esistenti.
2. Libri: scaffale con 16 copertine reali, apertura PDF con PDF.js, pagina caricata a richiesta, pagina precedente e successiva, numero pagina, ripresa dall'ultima pagina letta.
3. Annotazioni libri: penna, evidenziatore, gomma, annulla e colori. Ogni tratto resta un elemento separato nel negozio `annotazioni`.
4. Apple Pencil: la penna scrive. Il dito non scrive e resta disponibile per spostamento e gesti del browser.
5. Quaderni: 15 quaderni raggruppati per materia, 57 pagine importate, foglio a righe, quadretti o bianco, navigazione e aggiunta pagina.
6. Scrittura quaderni: l'intera `paginequaderno` è l'unità salvata e sincronizzata, come previsto dalla Fase A.
7. Offline: dati in IndexedDB separati per proprietario, una coda per `store + id`, app shell con strategia rete prima e cache di riserva, modifiche conservate senza rete.
8. Accesso: riuso della chiave `carte-token`. Le nuove sezioni verificano il proprietario con `/api/skooling/me`. Un token scaduto riapre la porta di accesso senza perdere la coda locale.
9. Scintille: una pagina nuova letta può dare Scintille una sola volta. La prima scrittura su una pagina quaderno può dare Scintille una sola volta.
10. PDF grandi: PDF.js usa URL autenticato, blocchi da 64 KiB e `disableAutoFetch`. Il server risponde `206 Partial Content` e non ricompone il file intero.

## 4. File principali

1. Interfacce: `libri/index.html`, `libri/app.js`, `quaderni/index.html`, `quaderni/app.js`.
2. Dati comuni: `skooling/store.js`, `skooling/api.js`, `skooling/sync.js`, `skooling/model.js`, `skooling/sw.js`.
3. Disegno riusato da Skooling 3: `skooling/disegno.js`, `skooling/musica.js`.
4. Aspetto comune: `skooling/sezioni.css`.
5. PDF.js e licenze: cartella `vendor`.
6. Integrazione Scuola: `index.html`, `accesso.js`, `versione.txt`.
7. Test sito: `test/model.test.js`, `test/sync.test.js`, `test/service-worker.test.js`.
8. Server: `server/app.js`, `server/file-store.js`, `test/server-sync.test.js`.

## 5. Come provarlo in locale

1. Avviare API e dati reali:

```bash
cd /Volumes/T7/Jarvis-Lavoro/Skooling-online/skooling-app
node server/prova-completa.js
```

L'API ascolta solo su `127.0.0.1:8787`. Il token locale è già gestito dal parametro di prova.

2. Servire il sito:

```bash
cd /Users/macbookair15/Universo-Cristian/Jarvis/App-Cristian/Siti-Internet/Sito-Skooling/skooling-bedinburgh
python3 -m http.server 3008 --bind 127.0.0.1
```

3. Aprire nel browser:

```text
http://127.0.0.1:3008/libri/?prova-locale=1
http://127.0.0.1:3008/quaderni/?prova-locale=1
```

## 6. Verifiche eseguite

1. Sito: `npm run check`, 14 test superati su 14, controlli sintattici superati.
2. Server: `npm test -- --test-reporter=dot`, 24 test superati su 24.
3. Range reale: richiesta `bytes=0-65535`, risposta `206`, 65.536 byte trasferiti da un PDF di 156.952.821 byte.
4. Range fuori limite: risposta `416`, zero byte trasferiti.
5. CORS locale: origine `127.0.0.1:3008`, header `Authorization` e `Range` consentiti, header Range esposti.
6. Dati reali letti dal server: 16 libri, 3.040 annotazioni, 15 quaderni e 57 pagine quaderno.
7. Risorse del sito: HTML, moduli, PDF.js, worker e WASM rispondono `200` dal server statico.
8. Revisione separata finale: nessun problema critico o importante residuo, verdetto pronto.
9. Prova visuale browser: non completata. Il browser controllato ha risposto `browser access host unavailable`; Safari non era autorizzato alla superficie di controllo. Non viene quindi dichiarato verificato il gesto reale con Apple Pencil o il risultato visivo su iPad.

## 7. Commit locali

1. Sito, base offline: `5ac9ec5 Codex: prepara dati offline per Libri e Quaderni`.
2. Sito, sezioni complete: `6e58ec8 Codex: aggiunge Libri e Quaderni alla Scuola`.
3. Server, streaming: `20bf555 Codex: aggiunge streaming Range ai PDF di Skooling`.
4. Server, prove Range: `02db2a8 Codex: completa i test Range dei PDF`.

## 8. Cosa resta aperto

1. Jarvis deve controllare in Safari e su iPad reale: layout, apertura copertina, cambio pagina, Apple Pencil, dito che scorre, gomma, annulla e aggiunta pagina.
2. Jarvis deve verificare il backend file di produzione, compreso S3 se sarà quello configurato, prima del deploy.
3. Jarvis deve controllare e pubblicare prima il server con `/api/skooling/me` e Range, poi il sito.
4. Nessun push, deploy o risorsa Railway è stato creato in questa fase.

## 9. Prossimo passo

Jarvis controlla i quattro commit locali, esegue la prova Safari e iPad, poi decide push e deploy. Codex non deve fondere i rami.
