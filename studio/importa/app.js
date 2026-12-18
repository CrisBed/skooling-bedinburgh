import { uploadBackup } from './upload.js';

const form = document.getElementById('import-form');
const fileInput = document.getElementById('backup-file');
const progress = document.getElementById('import-progress');
const message = document.getElementById('import-message');
const result = document.getElementById('import-result');
const button = document.getElementById('import-button');

function owner() {
  try { return localStorage.getItem('skooling-owner') || ''; } catch { return ''; }
}

function percent(value) {
  return Math.max(0, Math.min(100, Math.round(Number(value || 0) * 100)));
}

function progressEvent(event) {
  const value = percent(event.valore);
  progress.value = value;
  progress.hidden = false;
  if (event.fase === 'caricamento') message.textContent = `Caricamento del backup: ${value}%. Se la rete cade, puoi scegliere di nuovo lo stesso file.`;
  else if (event.fase === 'importazione') message.textContent = `Backup arrivato. Importazione: ${value}%.`;
  else message.textContent = 'Importazione completata. Controllo i conteggi.';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function showCounts(state) {
  const expected = state.conteggiAttesi || {};
  const imported = state.conteggiImportati || {};
  const stores = [...new Set([...Object.keys(expected), ...Object.keys(imported)])].sort();
  const rows = stores.map(store => {
    const wanted = Number(expected[store] || 0);
    const actual = Number(imported[store] || 0);
    const status = wanted === actual ? 'Sì' : 'No';
    return `<tr><th scope="row">${escapeHtml(store)}</th><td>${wanted}</td><td>${actual}</td><td>${status}</td></tr>`;
  }).join('');
  result.innerHTML = `<h2>${state.corrisponde ? 'Tutto corrisponde' : 'I conteggi non corrispondono'}</h2>` +
    `<p>${state.corrisponde ? 'Il backup è stato importato senza doppioni.' : 'Non usare ancora questi dati. Avvisa papà e conserva il backup originale.'}</p>` +
    `<div class="tabella-wrap"><table><thead><tr><th>Archivio</th><th>Nel file</th><th>Importati</th><th>Uguali</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  result.className = state.corrisponde ? 'esito ok' : 'esito errore';
  result.hidden = false;
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  message.textContent = `${file.name}, ${(file.size / 1024 ** 3).toFixed(2)} GB. Pronto per il caricamento.`;
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  const file = fileInput.files?.[0];
  if (!file) { message.textContent = 'Scegli prima il file .skooling.'; return; }
  if (!file.name.toLowerCase().endsWith('.skooling')) { message.textContent = 'Il file deve terminare con .skooling.'; return; }
  const currentOwner = owner();
  if (!currentOwner) { message.textContent = 'Non trovo il proprietario dell’accesso. Ricarica la pagina ed entra di nuovo.'; return; }
  button.disabled = true;
  fileInput.disabled = true;
  result.hidden = true;
  try {
    const state = await uploadBackup({ file, owner: currentOwner, onProgress: progressEvent });
    showCounts(state);
  } catch (error) {
    message.textContent = error.message || 'Importazione non riuscita. Il backup originale non è stato modificato.';
    result.innerHTML = '<h2>Importazione fermata</h2><p>Il backup originale è intatto. Puoi scegliere di nuovo lo stesso file per riprendere.</p>';
    result.className = 'esito errore';
    result.hidden = false;
  } finally {
    button.disabled = false;
    fileInput.disabled = false;
  }
});
