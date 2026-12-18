const PRODUCTION_API = 'https://api-production-d018e720.up.railway.app';
const TOKEN_KEY = 'carte-token';

export function apiBase() {
  if (globalThis.SKOOLING_API) return String(globalThis.SKOOLING_API).replace(/\/$/, '');
  if (typeof location !== 'undefined' && ['localhost', '127.0.0.1'].includes(location.hostname)) return 'http://127.0.0.1:8787';
  return PRODUCTION_API;
}

export function accessToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}

async function request(path, options = {}) {
  const response = await fetch(`${apiBase()}${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${accessToken()}`, ...(options.headers || {}) },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    if (response.status === 401) throw new Error('Accesso scaduto. Rientra con le credenziali delle Carte.');
    throw new Error(body.errore || 'Server Skooling non raggiungibile. Il lavoro resta sul dispositivo.');
  }
  return response;
}

function referenceId(reference) {
  const value = reference?.__skoolingFile || reference;
  if (!value || typeof value.id !== 'string') throw new Error('Riferimento file non valido.');
  return value.id;
}

export const Api = {
  async push(items) {
    return request('/api/skooling/sync/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: items.map(({ key, ...item }) => item) }),
    }).then(response => response.json());
  },
  async pull(cursor) {
    return request(`/api/skooling/sync/pull?cursor=${encodeURIComponent(cursor)}`).then(response => response.json());
  },
  fileUrl(reference) {
    return `${apiBase()}/api/skooling/files/${encodeURIComponent(referenceId(reference))}`;
  },
  fileSource(reference) {
    return { url: this.fileUrl(reference), httpHeaders: { Authorization: `Bearer ${accessToken()}` }, rangeChunkSize: 64 * 1024 };
  },
  async fileRequest(reference, range = {}) {
    const headers = {};
    if (range.start !== undefined) headers.Range = `bytes=${range.start}-${range.end ?? ''}`;
    return request(`/api/skooling/files/${encodeURIComponent(referenceId(reference))}`, { headers });
  },
  async fileBlob(reference) {
    return this.fileRequest(reference).then(response => response.blob());
  },
};
