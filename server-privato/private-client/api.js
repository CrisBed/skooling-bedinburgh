export function apiBase() {
  return typeof location === 'undefined' ? '' : location.origin;
}

async function request(path, options = {}, { allowNotFound = false } = {}) {
  const response = await fetch(`${apiBase()}${path}`, {
    ...options,
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { ...(options.headers || {}) },
  });
  if (allowNotFound && response.status === 404) return null;
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    if (response.status === 401) {
      if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('skooling:auth-expired'));
      throw new Error('Accesso scaduto. Rientra con le credenziali delle Carte.');
    }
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
  async importState(id) {
    const response = await request(`/api/skooling/importa/stato?id=${encodeURIComponent(id)}`, {}, { allowNotFound: true });
    return response ? response.json() : null;
  },
  async importChunk({ id, fileSize, chunkSize, chunkCount, index, hash, blob }) {
    return request('/api/skooling/importa', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/octet-stream',
        'X-Skooling-Upload-Id': id,
        'X-Skooling-File-Size': String(fileSize),
        'X-Skooling-Chunk-Size': String(chunkSize),
        'X-Skooling-Chunk-Index': String(index),
        'X-Skooling-Chunk-Count': String(chunkCount),
        'X-Skooling-Chunk-Sha256': hash,
      },
      body: blob,
    }).then(response => response.json());
  },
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
    return { url: this.fileUrl(reference), withCredentials: true, rangeChunkSize: 64 * 1024 };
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
