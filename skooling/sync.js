import { Api } from './api.js';
import { Store } from './store.js';

let running;
let started = false;

function announce(detail) {
  if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('skooling:sync', { detail }));
}

async function synchronize() {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    const detail = { offline: true, uploaded: 0, downloaded: 0, pending: await Store.pendingCount() };
    announce(detail);
    return detail;
  }
  let uploaded = 0;
  let downloaded = 0;
  while (true) {
    const local = await Store.pending(100);
    if (!local.length) break;
    const response = await Api.push(local);
    if (!Array.isArray(response?.results) || response.results.length !== local.length) throw new Error('Risposta di sincronizzazione non valida.');
    await Store.reconcile(local, response.results.map(result => result.item));
    uploaded += local.length;
  }
  for (let pages = 0; pages < 100; pages += 1) {
    const cursor = await Store.getCursor();
    const response = await Api.pull(cursor);
    if (!Array.isArray(response?.items) || !Number.isSafeInteger(Number(response.cursor))) throw new Error('Risposta di scaricamento non valida.');
    await Store.apply(response.items);
    await Store.setCursor(response.cursor);
    downloaded += response.items.length;
    if (!response.more) break;
    if (pages === 99) throw new Error('Sincronizzazione troppo estesa. Riprova.');
  }
  const detail = { offline: false, uploaded, downloaded, pending: await Store.pendingCount() };
  announce(detail);
  return detail;
}

export const Sync = {
  isBusy: () => Boolean(running),
  run() {
    if (!running) running = synchronize().catch(error => {
      announce({ error: error.message });
      throw error;
    }).finally(() => { running = null; });
    return running;
  },
  start() {
    if (started || typeof window === 'undefined') return;
    started = true;
    window.addEventListener('online', () => this.run().catch(() => {}));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.run().catch(() => {});
    });
    setInterval(() => this.run().catch(() => {}), 30_000);
  },
};
