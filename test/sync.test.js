import assert from 'node:assert/strict';
import test from 'node:test';
import { isAuthenticationExpired, synchronizeWith } from '../skooling/sync.js';

test('offline conserva la coda senza chiamare il server', async () => {
  const notices = [];
  const result = await synchronizeWith({
    online: false,
    store: { pendingCount: async () => 3 },
    api: { push: async () => { throw new Error('non deve partire'); } },
    notify: detail => notices.push(detail),
  });
  assert.deepEqual(result, { offline: true, uploaded: 0, downloaded: 0, pending: 3 });
  assert.deepEqual(notices, [result]);
});

test('una modifica nata durante il push viene inviata al giro successivo', async () => {
  const first = { key: 'letture\0libro-1', store: 'letture', id: 'libro-1', aggiornato: 'a', dati: { id: 'libro-1', pagina: 2 } };
  const changed = { ...first, aggiornato: 'b', dati: { id: 'libro-1', pagina: 3 } };
  const batches = [[first], [changed], []];
  const pushed = [];
  const applied = [];
  const store = {
    pending: async () => batches.shift() || [],
    reconcile: async batch => pushed.push(batch.map(item => item.aggiornato)),
    getCursor: async () => 0,
    apply: async items => applied.push(...items),
    setCursor: async value => assert.equal(value, 9),
    pendingCount: async () => 0,
  };
  const api = {
    push: async batch => ({ results: batch.map(item => ({ item: { ...item, cancellato: false } })) }),
    pull: async () => ({ items: [{ store: 'quaderni', id: 'q-1', dati: { id: 'q-1' } }], cursor: 9, more: false }),
  };
  const result = await synchronizeWith({ store, api, online: true, notify: () => {} });
  assert.deepEqual(pushed, [['a'], ['b']]);
  assert.equal(applied.length, 1);
  assert.equal(result.uploaded, 2);
  assert.equal(result.downloaded, 1);
});

test('il token scaduto è distinto da un errore di rete', () => {
  assert.equal(isAuthenticationExpired(new Error('Accesso scaduto. Rientra con le credenziali delle Carte.')), true);
  assert.equal(isAuthenticationExpired(new Error('Connessione assente')), false);
});
