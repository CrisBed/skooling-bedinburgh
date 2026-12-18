import assert from 'node:assert/strict';
import test from 'node:test';
import { Api } from '../skooling/api.js';
import { createUploadId, uploadBackup } from '../studio/importa/upload.js';

function fileOf(text, properties = {}) {
  const blob = new Blob([text], { type: 'application/octet-stream' });
  Object.defineProperties(blob, {
    name: { value: properties.name || 'backup.skooling' },
    lastModified: { value: properties.lastModified || 1_766_000_000_000 },
  });
  return blob;
}

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join('');
}

test('l’identificatore è stabile per lo stesso file e separato per owner', async () => {
  const file = fileOf('contenuto');
  const first = await createUploadId(file, 'alice');
  assert.equal(first, await createUploadId(file, 'alice'));
  assert.notEqual(first, await createUploadId(file, 'bob'));
  assert.match(first, /^[a-f0-9]{64}$/);
});

test('l’identificatore distingue due backup con estremi uguali e centro diverso', async () => {
  const edge = 'a'.repeat(64 * 1024);
  const first = fileOf(`${edge}centro-a${edge}`);
  const second = fileOf(`${edge}centro-b${edge}`);
  assert.notEqual(await createUploadId(first, 'alice'), await createUploadId(second, 'alice'));
});

test('la ripresa salta i blocchi già ricevuti e invia soltanto quelli mancanti', async () => {
  const file = fileOf('abcdefghij');
  const firstHash = await sha256('abcd');
  const sent = [];
  let polls = 0;
  const api = {
    async importState() {
      polls += 1;
      if (polls === 1) return { stato: 'caricamento', blocchiRicevuti: [0], hashBlocchi: { 0: firstHash }, bytesRicevuti: 4 };
      return {
        stato: 'completata', blocchiRicevuti: [0, 1, 2], bytesRicevuti: 10,
        avanzamentoImportazione: 1, conteggiAttesi: { libri: 1 }, conteggiImportati: { libri: 1 }, corrisponde: true,
      };
    },
    async importChunk(metadata) {
      sent.push({ index: metadata.index, text: await metadata.blob.text(), hash: metadata.hash });
      return { stato: 'caricamento', blocchiRicevuti: [0, ...sent.map(item => item.index)], bytesRicevuti: 4 + sent.reduce((sum, item) => sum + item.text.length, 0) };
    },
  };

  const result = await uploadBackup({ file, owner: 'alice', api, chunkSize: 4, wait: async () => {} });
  assert.deepEqual(sent.map(item => item.index), [1, 2]);
  assert.deepEqual(sent.map(item => item.text), ['efgh', 'ij']);
  assert.ok(sent.every(item => /^[a-f0-9]{64}$/.test(item.hash)));
  assert.equal(result.corrisponde, true);
});

test('pubblica avanzamento di caricamento e importazione fino ai conteggi finali', async () => {
  const file = fileOf('abcdef');
  const events = [];
  const states = [
    null,
    { stato: 'importazione', blocchiRicevuti: [0, 1], bytesRicevuti: 6, avanzamentoImportazione: 0.5 },
    { stato: 'completata', blocchiRicevuti: [0, 1], bytesRicevuti: 6, avanzamentoImportazione: 1, conteggiAttesi: { libri: 2 }, conteggiImportati: { libri: 2 }, corrisponde: true },
  ];
  const api = {
    async importState() { return states.shift(); },
    async importChunk(metadata) {
      return { stato: metadata.index === 1 ? 'importazione' : 'caricamento', blocchiRicevuti: metadata.index === 1 ? [0, 1] : [0], bytesRicevuti: metadata.index === 1 ? 6 : 3 };
    },
  };
  const result = await uploadBackup({ file, owner: 'alice', api, chunkSize: 3, wait: async () => {}, onProgress: event => events.push(event) });
  assert.ok(events.some(event => event.fase === 'caricamento' && event.valore === 0.5));
  assert.ok(events.some(event => event.fase === 'importazione' && event.valore === 0.5));
  assert.equal(events.at(-1).valore, 1);
  assert.deepEqual(result.conteggiImportati, { libri: 2 });
});

test('propaga un errore di importazione con il messaggio del server', async () => {
  const file = fileOf('abc');
  const api = {
    async importState() { return null; },
    async importChunk() { return { stato: 'errore', errore: 'Conteggi non corrispondenti' }; },
  };
  await assert.rejects(
    uploadBackup({ file, owner: 'alice', api, chunkSize: 3, wait: async () => {} }),
    /Conteggi non corrispondenti/,
  );
});

test('Api invia metadati e hash del blocco negli header concordati', async t => {
  const originalFetch = globalThis.fetch;
  const originalBase = globalThis.SKOOLING_API;
  globalThis.SKOOLING_API = 'https://skooling-api.example';
  t.after(() => { globalThis.fetch = originalFetch; globalThis.SKOOLING_API = originalBase; });
  let captured;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return new Response(JSON.stringify({ stato: 'caricamento', bytesRicevuti: 3 }), { status: 202, headers: { 'Content-Type': 'application/json' } });
  };
  const blob = new Blob(['abc']);
  await Api.importChunk({ id: 'id-1', fileSize: 3, chunkSize: 3, chunkCount: 1, index: 0, hash: 'a'.repeat(64), blob });
  assert.equal(captured.url, 'https://skooling-api.example/api/skooling/importa');
  assert.equal(captured.options.method, 'POST');
  assert.equal(captured.options.body, blob);
  assert.equal(captured.options.headers['X-Skooling-Upload-Id'], 'id-1');
  assert.equal(captured.options.headers['X-Skooling-File-Size'], '3');
  assert.equal(captured.options.headers['X-Skooling-Chunk-Sha256'], 'a'.repeat(64));
});

test('Api interpreta come assente uno stato non trovato', async t => {
  const originalFetch = globalThis.fetch;
  const originalBase = globalThis.SKOOLING_API;
  globalThis.SKOOLING_API = 'https://skooling-api.example';
  t.after(() => { globalThis.fetch = originalFetch; globalThis.SKOOLING_API = originalBase; });
  globalThis.fetch = async () => new Response('', { status: 404 });
  assert.equal(await Api.importState('assente'), null);
});
