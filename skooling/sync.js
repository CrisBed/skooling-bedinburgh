import { Api } from './api.js';
import { Store } from './store.js';

let running;
let started = false;

function announce(detail) {
  if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('skooling:sync', { detail }));
}

export function isAuthenticationExpired(error) {
  return error?.message === 'Accesso scaduto. Rientra con le credenziali delle Carte.';
}

export async function synchronizeWith({
  store = Store,
  api = Api,
  online = typeof navigator === 'undefined' || navigator.onLine,
  notify = announce,
} = {}) {
  if (!online) {
    const detail = { offline: true, uploaded: 0, downloaded: 0, pending: await store.pendingCount() };
    notify(detail);
    return detail;
  }
  let uploaded = 0;
  let downloaded = 0;
  while (true) {
    const local = await store.pending(100);
    if (!local.length) break;
    const response = await api.push(local);
    if (!Array.isArray(response?.results) || response.results.length !== local.length) throw new Error('Risposta di sincronizzazione non valida.');
    await store.reconcile(local, response.results.map(result => result.item));
    uploaded += local.length;
  }
  for (let pages = 0; pages < 100; pages += 1) {
    const cursor = await store.getCursor();
    const response = await api.pull(cursor);
    if (!Array.isArray(response?.items) || !Number.isSafeInteger(Number(response.cursor))) throw new Error('Risposta di scaricamento non valida.');
    await store.apply(response.items);
    await store.setCursor(response.cursor);
    downloaded += response.items.length;
    if (!response.more) break;
    if (pages === 99) throw new Error('Sincronizzazione troppo estesa. Riprova.');
  }
  const detail = { offline: false, uploaded, downloaded, pending: await store.pendingCount() };
  notify(detail);
  return detail;
}

export const Sync = {
  isBusy: () => Boolean(running),
  run() {
    if (!running) running = synchronizeWith().catch(error => {
      const reauthenticate = isAuthenticationExpired(error);
      announce({ error: error.message, reauthenticate });
      if (reauthenticate && typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('skooling:auth-expired'));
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
