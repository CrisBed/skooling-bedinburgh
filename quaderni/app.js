import { DrawingSurface } from '../skooling/disegno.js';
import { createId } from '../skooling/id.js';
import { nextNotebookPage, sortSchoolItems } from '../skooling/model.js';
import { Store } from '../skooling/store.js';
import { Sync } from '../skooling/sync.js';

const $ = selector => document.querySelector(selector);
const owner = localStorage.getItem('skooling-owner');
const notebooksView = $('#notebooks');
const editor = $('#editor');
const subjects = $('#subjects');
const status = $('#sync-status');
const paper = $('#paper');
let notebooks = [];
let pages = [];
let notebook = null;
let notebookPages = [];
let pageIndex = 0;
let currentPage = null;

const colors = ['#00D4FF', '#FFD700', '#FF2E88', '#8ee5a8', '#b9a7ff'];
const surface = new DrawingSurface($('#page-canvas'), {
  onChange: elements => savePage(elements),
});
surface.setDrawWithFinger(false);

function safeText(value, fallback = '') {
  return String(value || fallback).replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function setStatus(message) {
  status.textContent = message;
}

async function loadData() {
  [notebooks, pages] = await Promise.all([Store.list('quaderni'), Store.list('paginequaderno')]);
  notebooks = sortSchoolItems(notebooks);
}

function showNotebooks() {
  subjects.replaceChildren();
  $('#empty').hidden = notebooks.length > 0;
  const grouped = new Map();
  for (const item of notebooks) {
    const subject = safeText(item.materia, 'Senza materia');
    grouped.set(subject, [...(grouped.get(subject) || []), item]);
  }
  let colorIndex = 0;
  for (const [subject, rows] of grouped) {
    const section = document.createElement('section');
    section.className = 'gruppo-materia';
    const heading = document.createElement('h2');
    heading.textContent = subject;
    const grid = document.createElement('div');
    grid.className = 'quaderni-grid';
    for (const item of rows) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quaderno-card';
      button.style.setProperty('--colore', colors[colorIndex % colors.length]);
      colorIndex += 1;
      const title = document.createElement('h3');
      title.textContent = safeText(item.titolo, 'Quaderno');
      const count = document.createElement('p');
      const actual = pages.filter(page => page.idQuaderno === item.id).length;
      count.textContent = `${actual} ${actual === 1 ? 'pagina' : 'pagine'} · ${safeText(item.tipo, 'righe')}`;
      button.append(title, count);
      button.addEventListener('click', () => openNotebook(item));
      grid.appendChild(button);
    }
    section.append(heading, grid);
    subjects.appendChild(section);
  }
}

function paperType(type) {
  paper.className = 'foglio quaderno';
  if (type === 'quadretti') paper.classList.add('quadretti');
  if (type === 'bianco') paper.classList.add('bianco');
}

function openNotebook(selected) {
  notebook = selected;
  try { localStorage.setItem('skooling-ultimo-quaderno', JSON.stringify({ id: notebook.id, titolo: notebook.titolo || '' })); } catch {}
  notebookPages = pages.filter(page => page.idQuaderno === notebook.id).sort((a, b) => Number(a.numero) - Number(b.numero));
  pageIndex = Math.max(0, notebookPages.length - 1);
  notebooksView.hidden = true;
  editor.hidden = false;
  $('#notebook-title').textContent = safeText(notebook.titolo, 'Quaderno');
  $('#notebook-subject').textContent = safeText(notebook.materia, 'Materia');
  paperType(notebook.tipo);
  if (!notebookPages.length) addPage();
  else showPage();
}

function showPage() {
  currentPage = notebookPages[pageIndex];
  surface.setElements(currentPage?.elementi || []);
  surface.resize();
  $('#page-label').textContent = `Pagina ${currentPage?.numero || 1}`;
  $('#previous').disabled = pageIndex <= 0;
  $('#next').disabled = pageIndex >= notebookPages.length - 1;
}

async function savePage(elements) {
  if (!currentPage) return;
  currentPage = { ...currentPage, elementi: structuredClone(elements), data: Date.now() };
  notebookPages[pageIndex] = currentPage;
  const index = pages.findIndex(page => page.id === currentPage.id);
  if (index >= 0) pages[index] = currentPage;
  else pages.push(currentPage);
  await Store.put('paginequaderno', currentPage);
  if (elements.length) window.Scintille?.aggiungi(0, 'scrittura sul quaderno', `quaderno|${currentPage.id}|scrittura`);
  Sync.run().catch(() => {});
}

async function addPage() {
  const created = nextNotebookPage(notebook, pages, createId('pagina'));
  notebook = created.notebook;
  currentPage = created.page;
  pages.push(currentPage);
  notebookPages.push(currentPage);
  pageIndex = notebookPages.length - 1;
  const index = notebooks.findIndex(item => item.id === notebook.id);
  if (index >= 0) notebooks[index] = notebook;
  await Promise.all([
    Store.put('paginequaderno', currentPage),
    Store.put('quaderni', notebook),
  ]);
  showPage();
  Sync.run().catch(() => {});
}

$('#close-notebook').addEventListener('click', () => {
  editor.hidden = true;
  notebooksView.hidden = false;
  notebook = null;
  currentPage = null;
  showNotebooks();
});
$('#previous').addEventListener('click', () => { if (pageIndex > 0) { pageIndex -= 1; showPage(); } });
$('#next').addEventListener('click', () => { if (pageIndex < notebookPages.length - 1) { pageIndex += 1; showPage(); } });
$('#add-page').addEventListener('click', addPage);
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
  if (detail.downloaded) { await loadData(); showNotebooks(); }
});

await Store.init(owner);
Sync.start();
await loadData();
showNotebooks();
setStatus(notebooks.length ? 'Controllo aggiornamenti…' : 'Cerco i quaderni…');
const initialSync = await Sync.run().catch(() => null);
await loadData();
showNotebooks();
const apri = new URLSearchParams(location.search).get('apri');
if (apri) { const scelto = notebooks.find(item => item.id === apri); if (scelto) openNotebook(scelto); }
if (initialSync && !initialSync.offline) setStatus(`${notebooks.length} quaderni, sincronizzato`);
else setStatus(`Offline, ${await Store.pendingCount()} modifiche in coda`);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/skooling/sw.js', { scope: '/' }).catch(() => {});
