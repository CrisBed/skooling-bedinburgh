import * as pdfjsLib from '../vendor/pdf.mjs';
import { Api } from '../skooling/api.js';
import { DrawingSurface } from '../skooling/disegno.js';
import { annotationChanges, sortSchoolItems } from '../skooling/model.js';
import { Store } from '../skooling/store.js';
import { Sync } from '../skooling/sync.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.mjs';

const $ = selector => document.querySelector(selector);
const owner = localStorage.getItem('skooling-owner');
const shelf = $('#shelf');
const library = $('#biblioteca');
const reader = $('#reader');
const loading = $('#loading');
const pdfCanvas = $('#pdf-canvas');
const inkCanvas = $('#ink-canvas');
const status = $('#sync-status');
let books = [];
let book = null;
let pdf = null;
let pageNumber = 1;
let annotations = [];
let renderTask = null;
let renderGeneration = 0;
let coverUrls = [];

const surface = new DrawingSurface(inkCanvas, {
  onChange: elements => saveAnnotations(elements),
});
surface.setDrawWithFinger(false);

function safeText(value, fallback = '') {
  return String(value || fallback).replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function setStatus(message) {
  status.textContent = message;
}

async function loadCover(image, reference) {
  if (!reference) return;
  try {
    const url = URL.createObjectURL(await Api.fileBlob(reference));
    coverUrls.push(url);
    image.src = url;
  } catch {
    image.remove();
  }
}

async function showShelf() {
  books = sortSchoolItems(await Store.list('libri'));
  coverUrls.forEach(URL.revokeObjectURL);
  coverUrls = [];
  shelf.replaceChildren();
  $('#empty').hidden = books.length > 0;
  for (const item of books) {
    const button = document.createElement('button');
    button.className = 'libro';
    button.type = 'button';
    const initials = safeText(item.titolo, 'Libro').split(' ').slice(0, 2).map(word => word[0]).join('');
    button.innerHTML = '<span class="copertina"><span class="sigla"></span><img alt="" loading="lazy"></span><h2></h2><small></small>';
    button.querySelector('.sigla').textContent = initials;
    button.querySelector('h2').textContent = safeText(item.titolo, 'Libro senza titolo');
    button.querySelector('small').textContent = safeText(item.materia, 'Materia da scegliere');
    button.addEventListener('click', () => openBook(item));
    shelf.appendChild(button);
    loadCover(button.querySelector('img'), item.copertina);
  }
}

async function openBook(selected) {
  book = selected;
  try { localStorage.setItem('skooling-ultimo-libro', JSON.stringify({ id: book.id, titolo: book.titolo || '' })); } catch {}
  pageNumber = Math.max(1, Number((await Store.get('letture', book.id))?.pagina || book.ultimaPagina || 1));
  library.hidden = true;
  reader.hidden = false;
  $('#book-title').textContent = safeText(book.titolo, 'Libro');
  $('#book-subject').textContent = safeText(book.materia, 'Materia');
  loading.hidden = false;
  try {
    const openedPdf = await pdfjsLib.getDocument({
      ...Api.fileSource(book.blob),
      wasmUrl: '/vendor/',
      cMapPacked: true,
      disableAutoFetch: true,
    }).promise;
    if (book?.id !== selected.id) { openedPdf.destroy(); return; }
    pdf = openedPdf;
    pageNumber = Math.min(pageNumber, pdf.numPages);
    await renderPage();
  } catch (error) {
    loading.textContent = navigator.onLine ? 'Non riesco ad aprire questo libro.' : 'Questo libro richiede la rete.';
    console.error(error);
  }
}

async function renderPage() {
  if (!pdf || !book) return;
  const generation = ++renderGeneration;
  const selectedBook = book;
  const selectedPage = pageNumber;
  loading.hidden = false;
  loading.textContent = 'Apro la pagina…';
  renderTask?.cancel();
  const page = await pdf.getPage(selectedPage);
  const base = page.getViewport({ scale: 1 });
  const cssWidth = Math.min(900, $('#paper').parentElement.clientWidth || 900);
  const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
  const viewport = page.getViewport({ scale: (cssWidth / base.width) * pixelRatio });
  pdfCanvas.width = Math.floor(viewport.width);
  pdfCanvas.height = Math.floor(viewport.height);
  pdfCanvas.style.aspectRatio = `${viewport.width}/${viewport.height}`;
  renderTask = page.render({ canvasContext: pdfCanvas.getContext('2d'), viewport });
  try { await renderTask.promise; } catch (error) {
    if (error?.name === 'RenderingCancelledException') return;
    throw error;
  }
  if (generation !== renderGeneration || book?.id !== selectedBook.id || pageNumber !== selectedPage) return;
  annotations = (await Store.list('annotazioni')).filter(row => row.idLibro === selectedBook.id && Number(row.pagina) === selectedPage);
  surface.setElements(annotations);
  surface.resize();
  $('#page-number').value = pageNumber;
  $('#page-total').textContent = `di ${pdf.numPages}`;
  $('#previous').disabled = pageNumber <= 1;
  $('#next').disabled = pageNumber >= pdf.numPages;
  loading.hidden = true;
  await Store.put('letture', { id: selectedBook.id, pagina: selectedPage, data: Date.now() });
  window.Scintille?.aggiungi(0, 'pagina letta', `libro|${selectedBook.id}|pagina|${selectedPage}`);
  Sync.run().catch(() => {});
}

async function saveAnnotations(elements) {
  if (!book) return;
  const delta = annotationChanges(annotations, elements, book.id, pageNumber);
  annotations = structuredClone(elements);
  await Promise.all([
    ...delta.writes.map(element => Store.put('annotazioni', element)),
    ...delta.removes.map(id => Store.remove('annotazioni', id)),
  ]);
  Sync.run().catch(() => {});
}

async function goToPage(number) {
  if (!pdf) return;
  const next = Math.max(1, Math.min(pdf.numPages, Number(number) || 1));
  if (next === pageNumber) return;
  pageNumber = next;
  await renderPage();
}

$('#close-book').addEventListener('click', () => {
  renderGeneration += 1;
  renderTask?.cancel();
  reader.hidden = true;
  library.hidden = false;
  pdf?.destroy();
  pdf = null;
  book = null;
});
$('#previous').addEventListener('click', () => goToPage(pageNumber - 1));
$('#next').addEventListener('click', () => goToPage(pageNumber + 1));
$('#page-number').addEventListener('change', event => goToPage(event.target.value));
$('#undo').addEventListener('click', () => surface.undo());
document.querySelectorAll('[data-tool]').forEach(button => button.addEventListener('click', () => {
  surface.setTool(button.dataset.tool);
  document.querySelectorAll('[data-tool]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));
document.querySelectorAll('[data-color]').forEach(button => button.addEventListener('click', () => {
  surface.setColor(button.dataset.color);
  document.querySelectorAll('[data-color]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));
document.addEventListener('skooling:sync', async event => {
  const detail = event.detail || {};
  if (detail.reauthenticate) setStatus('Accesso scaduto. Entra di nuovo dalle Carte.');
  else if (detail.error) setStatus(`Offline, ${await Store.pendingCount()} modifiche in coda`);
  else if (detail.offline) setStatus(`Offline, ${detail.pending} modifiche in coda`);
  else setStatus(detail.pending ? `${detail.pending} modifiche in coda` : 'Sincronizzato');
  if (detail.downloaded) await showShelf();
});

await Store.init(owner);
Sync.start();
await showShelf();
setStatus(books.length ? 'Controllo aggiornamenti…' : 'Cerco i libri…');
const initialSync = await Sync.run().catch(() => null);
await showShelf();
const apri = new URLSearchParams(location.search).get('apri');
if (apri) { const scelto = books.find(item => item.id === apri); if (scelto) openBook(scelto); }
if (initialSync && !initialSync.offline) setStatus(`${books.length} libri, sincronizzato`);
else setStatus(`Offline, ${await Store.pendingCount()} modifiche in coda`);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/skooling/sw.js', { scope: '/' }).catch(() => {});
