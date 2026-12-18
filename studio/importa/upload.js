import { Api } from '../../skooling/api.js';

export const DEFAULT_CHUNK_SIZE = 8 * 1024 * 1024;

function hex(buffer) {
  return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function digest(value) {
  const bytes = value instanceof Blob ? await value.arrayBuffer() : new TextEncoder().encode(String(value));
  return hex(await globalThis.crypto.subtle.digest('SHA-256', bytes));
}

export async function createUploadId(file, owner) {
  if (!(file instanceof Blob) || !file.size) throw new Error('Scegli un backup Skooling non vuoto.');
  const sample = 64 * 1024;
  const first = await digest(file.slice(0, Math.min(sample, file.size)));
  const last = await digest(file.slice(Math.max(0, file.size - sample), file.size));
  return digest([owner, file.name || 'backup.skooling', file.size, file.lastModified || 0, first, last].join('\0'));
}

function assertState(state) {
  if (state?.stato === 'errore') throw new Error(state.errore || 'Il backup non è stato importato.');
  return state;
}

export async function uploadBackup({
  file,
  owner,
  api = Api,
  chunkSize = DEFAULT_CHUNK_SIZE,
  onProgress = () => {},
  wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds)),
  pollInterval = 1000,
  maxPolls = 7200,
} = {}) {
  if (!(file instanceof Blob) || !file.size) throw new Error('Scegli un backup Skooling non vuoto.');
  if (!Number.isSafeInteger(chunkSize) || chunkSize <= 0) throw new Error('Dimensione dei blocchi non valida.');
  const id = await createUploadId(file, owner || 'owner');
  const chunkCount = Math.ceil(file.size / chunkSize);
  let state = assertState(await api.importState(id));
  if (state?.stato === 'completata') {
    onProgress({ fase: 'completata', valore: 1, stato: state });
    return state;
  }
  const received = new Set(state?.blocchiRicevuti || []);
  onProgress({ fase: 'caricamento', valore: Number(state?.bytesRicevuti || 0) / file.size, stato: state });

  for (let index = 0; index < chunkCount; index += 1) {
    if (received.has(index)) continue;
    const start = index * chunkSize;
    const blob = file.slice(start, Math.min(start + chunkSize, file.size));
    const hash = await digest(blob);
    state = assertState(await api.importChunk({
      id,
      fileSize: file.size,
      chunkSize,
      chunkCount,
      index,
      hash,
      blob,
    }));
    onProgress({ fase: 'caricamento', valore: Number(state.bytesRicevuti || 0) / file.size, stato: state });
  }

  for (let attempt = 0; attempt < maxPolls; attempt += 1) {
    state = assertState(await api.importState(id));
    if (!state) throw new Error('Il server ha perso lo stato del caricamento.');
    if (state.stato === 'completata') {
      onProgress({ fase: 'completata', valore: 1, stato: state });
      return state;
    }
    onProgress({ fase: 'importazione', valore: Number(state.avanzamentoImportazione || 0), stato: state });
    await wait(pollInterval);
  }
  throw new Error('L’importazione richiede troppo tempo. Riapri la pagina per controllare lo stato.');
}
