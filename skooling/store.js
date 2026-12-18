import { itemKey, shouldApplyRemote } from './model.js';

const VERSION = 1;
let databasePromise;
let ownerName;

function result(request, fallback = null) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result ?? fallback);
    request.onerror = () => reject(request.error || new Error('Archivio locale non disponibile.'));
  });
}

function done(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = resolve;
    transaction.onerror = transaction.onabort = () => reject(transaction.error || new Error('Salvataggio locale interrotto.'));
  });
}

function database() {
  if (!databasePromise) throw new Error('Archivio locale non inizializzato.');
  return databasePromise;
}

export const Store = {
  async init(owner) {
    if (!/^[a-z0-9-]{1,30}$/.test(owner || '')) throw new Error('Profilo Skooling non valido.');
    if (ownerName && ownerName !== owner) throw new Error('Questo pannello appartiene a un altro profilo. Ricarica la pagina.');
    ownerName = owner;
    if (!databasePromise) databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(`bedinburgh-skooling-${owner}`, VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('items')) {
          const items = db.createObjectStore('items', { keyPath: 'key' });
          items.createIndex('store', 'store');
        }
        if (!db.objectStoreNames.contains('queue')) db.createObjectStore('queue', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'id' });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Non riesco ad aprire i dati offline.'));
    });
    await databasePromise;
    return this;
  },

  async list(store) {
    const db = await database();
    const rows = await result(db.transaction('items').objectStore('items').index('store').getAll(store), []);
    return rows.map(row => row.dati);
  },

  async get(store, id) {
    const db = await database();
    return (await result(db.transaction('items').objectStore('items').get(itemKey(store, id))))?.dati || null;
  },

  async put(store, data) {
    if (!data?.id) throw new Error('Elemento senza identificatore.');
    const db = await database();
    const tx = db.transaction(['items', 'queue'], 'readwrite');
    const envelope = { key: itemKey(store, data.id), store, id: data.id, dati: data, aggiornato: new Date().toISOString(), cancellato: false };
    tx.objectStore('items').put(envelope);
    tx.objectStore('queue').put(envelope);
    await done(tx);
    return data;
  },

  async remove(store, id) {
    const db = await database();
    const tx = db.transaction(['items', 'queue'], 'readwrite');
    const key = itemKey(store, id);
    tx.objectStore('items').delete(key);
    tx.objectStore('queue').put({ key, store, id, dati: null, aggiornato: new Date().toISOString(), cancellato: true });
    await done(tx);
  },

  async pending(limit = 100) {
    const db = await database();
    const rows = await result(db.transaction('queue').objectStore('queue').getAll(), []);
    return rows.sort((a, b) => a.aggiornato.localeCompare(b.aggiornato)).slice(0, limit);
  },

  async pendingCount() {
    const db = await database();
    return result(db.transaction('queue').objectStore('queue').count(), 0);
  },

  async reconcile(sent, serverItems) {
    if (sent.length !== serverItems.length) throw new Error('Risposta server non corrispondente.');
    const db = await database();
    const tx = db.transaction(['items', 'queue'], 'readwrite');
    const items = tx.objectStore('items');
    const queue = tx.objectStore('queue');
    sent.forEach((local, index) => {
      const request = queue.get(local.key);
      request.onsuccess = () => {
        if (request.result?.aggiornato !== local.aggiornato) return;
        const remote = { ...serverItems[index], key: itemKey(serverItems[index].store, serverItems[index].id) };
        if (remote.cancellato) items.delete(remote.key);
        else items.put(remote);
        queue.delete(local.key);
      };
    });
    await done(tx);
  },

  async apply(remoteItems) {
    if (!remoteItems.length) return;
    const db = await database();
    const tx = db.transaction(['items', 'queue'], 'readwrite');
    const items = tx.objectStore('items');
    const queue = tx.objectStore('queue');
    remoteItems.forEach(remote => {
      const key = itemKey(remote.store, remote.id);
      const request = queue.get(key);
      request.onsuccess = () => {
        const pending = new Set(request.result ? [key] : []);
        if (!shouldApplyRemote(pending, remote)) return;
        if (remote.cancellato) items.delete(key);
        else items.put({ ...remote, key });
      };
    });
    await done(tx);
  },

  async getCursor() {
    const db = await database();
    return (await result(db.transaction('meta').objectStore('meta').get('cursor')))?.value || 0;
  },

  async setCursor(value) {
    const db = await database();
    const tx = db.transaction('meta', 'readwrite');
    tx.objectStore('meta').put({ id: 'cursor', value: Number(value) || 0 });
    await done(tx);
  },
};
