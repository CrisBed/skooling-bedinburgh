import assert from 'node:assert/strict';
import test from 'node:test';
import { annotationChanges, itemKey, nextNotebookPage, ownerDatabaseName, sameQueuedVersion, sortSchoolItems, shouldApplyRemote } from '../skooling/model.js';

test('la chiave separa archivio e identificatore senza collisioni', () => {
  assert.equal(itemKey('libri', 'libro-1'), 'libri\0libro-1');
  assert.notEqual(itemKey('libri', 'stesso'), itemKey('quaderni', 'stesso'));
});

test('libri e quaderni sono ordinati per materia e titolo in italiano', () => {
  const rows = [
    { materia: 'Storia', titolo: 'Medioevo' },
    { materia: 'Italiano', titolo: 'Grammatica' },
    { materia: 'Italiano', titolo: 'Antologia' },
  ];
  assert.deepEqual(sortSchoolItems(rows).map(row => row.titolo), ['Antologia', 'Grammatica', 'Medioevo']);
});

test('un pull non sostituisce una modifica locale ancora in coda', () => {
  assert.equal(shouldApplyRemote(new Set(['letture\0libro-1']), { store: 'letture', id: 'libro-1' }), false);
  assert.equal(shouldApplyRemote(new Set(), { store: 'letture', id: 'libro-1' }), true);
});

test('il delta annotazioni scrive i tratti nuovi e modificati', () => {
  const prima = [{ id: 'a', tipo: 'penna', colore: '#111', punti: [{ x: 0, y: 0 }] }];
  const dopo = [
    { ...prima[0], colore: '#2457d6' },
    { id: 'b', tipo: 'evidenziatore', punti: [{ x: 0.2, y: 0.3 }] },
  ];
  const delta = annotationChanges(prima, dopo, 'libro-7', 12);
  assert.deepEqual(delta.removes, []);
  assert.deepEqual(delta.writes.map(row => row.id), ['a', 'b']);
  assert.equal(delta.writes[0].idLibro, 'libro-7');
  assert.equal(delta.writes[0].pagina, 12);
});

test('il delta annotazioni elimina i tratti tolti', () => {
  const prima = [{ id: 'a', tipo: 'penna' }, { id: 'b', tipo: 'penna' }];
  const delta = annotationChanges(prima, [prima[1]], 'libro-7', 2);
  assert.deepEqual(delta.removes, ['a']);
  assert.deepEqual(delta.writes, []);
});

test('il delta annotazioni ignora i tratti invariati', () => {
  const tratto = { id: 'a', tipo: 'penna', punti: [{ x: 0.1, y: 0.2 }] };
  assert.deepEqual(annotationChanges([tratto], [structuredClone(tratto)], 'libro-7', 2), {
    writes: [], removes: [],
  });
});

test('una nuova pagina usa il numero massimo e aggiorna il quaderno', () => {
  const notebook = { id: 'q-1', titolo: 'Italiano', pagine: 2 };
  const result = nextNotebookPage(notebook, [
    { id: 'p-1', idQuaderno: 'q-1', numero: 1 },
    { id: 'p-4', idQuaderno: 'q-1', numero: 4 },
    { id: 'altro', idQuaderno: 'q-2', numero: 99 },
  ], 'pagina-nuova', 12345);
  assert.deepEqual(result.page, {
    id: 'pagina-nuova', idQuaderno: 'q-1', numero: 5, elementi: [],
    data: 12345, orientamento: 'verticale', versioneGuide: 2,
  });
  assert.equal(result.notebook.pagine, 5);
  assert.equal(notebook.pagine, 2);
});

test('ogni proprietario usa un archivio locale distinto e validato', () => {
  assert.equal(ownerDatabaseName('gabriel'), 'bedinburgh-skooling-gabriel');
  assert.equal(ownerDatabaseName('cristian'), 'bedinburgh-skooling-cristian');
  assert.throws(() => ownerDatabaseName('../gabriel'), /Profilo Skooling non valido/);
});

test('una modifica concorrente non viene tolta dalla coda', () => {
  const inviata = { aggiornato: '2026-12-18T10:00:00.000Z' };
  assert.equal(sameQueuedVersion({ aggiornato: inviata.aggiornato }, inviata), true);
  assert.equal(sameQueuedVersion({ aggiornato: '2026-12-18T10:00:01.000Z' }, inviata), false);
});
