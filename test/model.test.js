import assert from 'node:assert/strict';
import test from 'node:test';
import { itemKey, sortSchoolItems, shouldApplyRemote } from '../skooling/model.js';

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
