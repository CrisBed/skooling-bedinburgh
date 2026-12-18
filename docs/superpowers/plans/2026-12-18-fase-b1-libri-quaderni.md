# Fase B1 Libri e Quaderni Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aggiungere alla Scuola di Bedinburgh le sezioni Libri e Quaderni, sincronizzate e utilizzabili offline, senza incorporare l'intera interfaccia Skooling 3.

**Architecture:** Due pagine statiche native della Scuola condividono un piccolo livello dati IndexedDB con coda di sincronizzazione verso le API Fase A. PDF.js apre i file tramite URL autenticato e richieste HTTP Range. Il motore vettoriale di Skooling 3 viene riusato per Apple Pencil e annotazioni.

**Tech Stack:** HTML, CSS, JavaScript ES modules, IndexedDB, PDF.js vendorizzato, Node.js test runner, Express, PGlite.

**Spec:** `/Users/macbookair15/Library/CloudStorage/GoogleDrive-cristian@cristianbedin.it/Il mio Drive/ServerNAS/Universo-Cristian/40-App-Cristian/App-Skooling-materiali/2026-12-18_PRD-Skooling-Bedinburgh.md`

## Global Constraints

1. Nessun push, deploy o risorsa Railway.
2. Token condiviso nella chiave `carte-token`.
3. I PDF si caricano a blocchi, non interamente.
4. Apple Pencil scrive. Un dito scorre. Il dito non scrive per impostazione iniziale.
5. Cache e coda conservano le modifiche quando manca la rete.
6. Le pagine esistenti cambiano solo per i collegamenti a Libri e Quaderni.
7. Aspetto della Scuola: Bangers, bordi neri spessi, ombre nette e colori vivaci.

## Design frontend

1. Colori: giallo `#FFD700`, rosa `#FF2E88`, azzurro `#00D4FF`, verde `#1F9D55`, blu notte `#1A1A2E`, carta `#FFFDF7`.
2. Tipi: Bangers per titoli e azioni, Atkinson Hyperlegible per testo e comandi.
3. Layout: scaffale a copertine per Libri, quaderni colorati raggruppati per materia, area di lavoro a foglio singolo.
4. Principio distintivo: il foglio è il protagonista. I comandi sembrano un astuccio da fumetto, non una barra SaaS.
5. Wireframe: `testata -> stato sync -> scaffale/elenco -> area foglio -> astuccio -> cambio pagina`.
6. Autocritica: niente gradienti, vetro o carte generiche. La sola decorazione forte è il bordo fumetto del foglio.

## Review Focus

1. Richiesta Range fuori dai limiti: il server risponde `416` senza leggere il file.
2. Modifica locale mentre una sincronizzazione è in corso: la versione nuova resta in coda.
3. Dati di un altro proprietario: API e database locale restano separati.
4. Rete assente al primo avvio: l'interfaccia spiega che serve una prima sincronizzazione.
5. Pagina con annotazioni cancellate o aggiunte: il server riceve elementi distinti o la singola pagina quaderno, senza sovrascrivere un libro.

---

### Task 1: Streaming PDF a richiesta

**Files:**
- Modify: `/Volumes/T7/Jarvis-Lavoro/Skooling-online/skooling-app/server/file-store.js`
- Modify: `/Volumes/T7/Jarvis-Lavoro/Skooling-online/skooling-app/server/app.js`
- Modify: `/Volumes/T7/Jarvis-Lavoro/Skooling-online/skooling-app/test/server-sync.test.js`

**Interfaces:**
- Produces: `fileStore.getStream(owner, id, { start, end })`.
- Produces: `GET /api/skooling/files/:id` con `Accept-Ranges`, `206`, `Content-Range` e `416`.

- [ ] **Step 1: Scrivere i test Range fallenti**

Testare intervallo valido, intervallo oltre fine file e separazione per owner.

- [ ] **Step 2: Eseguire il test e verificare il fallimento**

Run: `node --test test/server-sync.test.js`

Expected: FAIL perché la risposta è `200` e contiene il file intero.

- [ ] **Step 3: Implementare Range in store locale, S3 e route**

Accettare solo una forma `bytes=start-end`. Usare estremi inclusivi e la dimensione registrata nel database.

- [ ] **Step 4: Verificare test e suite**

Run: `npm test`

Expected: PASS, 0 fallimenti.

- [ ] **Step 5: Commit locale server**

Commit: `Codex: aggiunge streaming Range ai PDF di Skooling`

### Task 2: Dati comuni, cache e coda

**Files:**
- Create: `skooling/model.js`
- Create: `skooling/store.js`
- Create: `skooling/api.js`
- Create: `skooling/sync.js`
- Create: `skooling/id.js`
- Create: `skooling/sw.js`
- Create: `test/model.test.js`
- Create: `package.json`

**Interfaces:**
- Produces: `Store.init(owner)`, `Store.list(store)`, `Store.get(store,id)`, `Store.put(store,data)`, `Store.remove(store,id)`.
- Produces: `Sync.run()` e evento `skooling:sync`.
- Produces: `Api.fileRequest(reference, range)` e configurazione locale/produzione.

- [ ] **Step 1: Scrivere test puri fallenti per modelli e riconciliazione**

Testare chiavi, ordinamento, differenza annotazioni e nuova pagina quaderno.

- [ ] **Step 2: Verificare RED**

Run: `node --test test/model.test.js`

Expected: FAIL perché i moduli non esistono.

- [ ] **Step 3: Implementare modelli, IndexedDB, API e sincronizzazione**

La coda usa una voce per `store + id`. Un pull non sostituisce una voce locale ancora in coda.

- [ ] **Step 4: Implementare service worker dell'app shell**

Non mettere PDF o risposte API nella cache statica.

- [ ] **Step 5: Verificare test e controlli sintattici**

Run: `npm test`

Expected: PASS, 0 fallimenti.

### Task 3: Sezione Libri

**Files:**
- Create: `libri/index.html`
- Create: `libri/app.js`
- Create: `skooling/sezioni.css`
- Copy and adapt: `skooling/disegno.js`
- Copy: `skooling/musica.js`
- Copy: `vendor/pdf.mjs`, `vendor/pdf.worker.mjs`, `vendor/*.wasm`, licenze PDF.js.

**Interfaces:**
- Consumes: `Store`, `Sync`, `Api`, `DrawingSurface`.
- Produces: scaffale, apertura PDF a richiesta, annotazioni e ripresa dall'ultima pagina.

- [ ] **Step 1: Aggiungere test fallenti per il delta annotazioni**

Un tratto nuovo genera una scrittura. Un tratto tolto genera una tombstone. Un tratto invariato non genera lavoro.

- [ ] **Step 2: Verificare RED**

Run: `node --test test/model.test.js`

Expected: FAIL sul comportamento nuovo.

- [ ] **Step 3: Costruire scaffale e lettore PDF**

PDF.js riceve URL e header `Authorization`. Renderizza solo la pagina corrente.

- [ ] **Step 4: Collegare penna, evidenziatore, gomma e annulla**

Salvare ogni tratto come elemento `annotazioni`; aggiornare `letture` al cambio pagina.

- [ ] **Step 5: Verificare localmente con dati importati**

Expected: 16 libri visibili, copertine caricate a richiesta, pagina corrente e annotazioni reali.

### Task 4: Sezione Quaderni e home

**Files:**
- Create: `quaderni/index.html`
- Create: `quaderni/app.js`
- Modify: `index.html`
- Modify: `accesso.js`
- Create: `RAPPORTO-FASE-B1.md`

**Interfaces:**
- Consumes: `Store`, `Sync`, `DrawingSurface`.
- Produces: elenco per materia, foglio annotabile, navigazione e aggiunta pagina.

- [ ] **Step 1: Aggiungere test fallente per la nuova pagina**

La nuova pagina usa il numero massimo più uno e aggiorna il conteggio del quaderno.

- [ ] **Step 2: Verificare RED**

Run: `node --test test/model.test.js`

Expected: FAIL sul comportamento nuovo.

- [ ] **Step 3: Costruire elenco, editor e aggiunta pagina**

Salvare l'intero elemento `paginequaderno`, che è l'unità di conflitto della Fase A.

- [ ] **Step 4: Aggiungere Libri e Quaderni a menu e home**

Non cambiare missioni, lezioni o logica Scintille esistenti.

- [ ] **Step 5: Verifica completa e rapporto**

Run: `npm test` nel sito e nel server, controlli sintattici e prova browser locale con API `8787` e sito statico.

Expected: suite verdi, dati reali leggibili e modifiche locali in coda/sincronizzate.

- [ ] **Step 6: Commit locale sito**

Commit: `Codex: aggiunge Libri e Quaderni alla Scuola`
