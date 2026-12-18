import { Store } from './store.js';
import { Sync } from './sync.js';

export const $ = selector => document.querySelector(selector);

export function text(value, fallback = '') {
  return String(value || fallback).replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

export async function statusFromSync(detail = {}) {
  const status = $('#sync-status');
  if (!status) return;
  if (detail.reauthenticate) status.textContent = 'Accesso scaduto. Entra di nuovo.';
  else if (detail.error || detail.offline) status.textContent = `Offline, ${await Store.pendingCount()} modifiche in coda`;
  else status.textContent = detail.pending ? `${detail.pending} modifiche in coda` : 'Sincronizzato';
}

export async function startStudioPage(render) {
  const owner = localStorage.getItem('skooling-owner');
  await Store.init(owner);
  Sync.start();
  document.addEventListener('skooling:sync', async event => {
    await statusFromSync(event.detail);
    if (event.detail?.downloaded) await render();
  });
  await render();
  const status = $('#sync-status');
  if (status) status.textContent = 'Controllo aggiornamenti…';
  const result = await Sync.run().catch(() => null);
  await render();
  if (result) await statusFromSync(result);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/skooling/sw.js', { scope: '/' }).catch(() => {});
}

export async function saveAndSync(store, data) {
  await Store.put(store, data);
  await statusFromSync({ offline: !navigator.onLine, pending: await Store.pendingCount() });
  Sync.run().catch(() => {});
}
