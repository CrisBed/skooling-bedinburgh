import assert from 'node:assert/strict';
import test from 'node:test';
import {
  dataKey,
  dayIndex,
  diaryEntryFor,
  quizResult,
} from '../skooling/diario-model.js';

test('la stessa data produce sempre lo stesso contenuto', () => {
  const first = diaryEntryFor(new Date(2026, 11, 18));
  const second = diaryEntryFor(new Date(2026, 11, 18));
  assert.deepEqual(first, second);
  assert.equal(first.id, '2026-12-18');
});

test('il giro usa tutti i contenuti prima di ripetersi', () => {
  const seen = new Set();
  for (let day = 0; day < 240; day += 1) seen.add(dayIndex(new Date(2026, 8, 1 + day)));
  assert.equal(seen.size, 240);
  assert.equal(dayIndex(new Date(2026, 8, 1)), dayIndex(new Date(2026, 8, 241)));
});

test('la chiave del diario usa la data locale', () => {
  assert.equal(dataKey(new Date(2026, 0, 5)), '2026-01-05');
});

test('il quiz produce un risultato sincronizzabile', () => {
  const content = { t: 'quiz', giusta: 1, dopo: 'La spiegazione.' };
  assert.deepEqual(quizResult(content, 1), { risposta: 1, corretta: true, testo: 'Giusto! La spiegazione.' });
  assert.deepEqual(quizResult(content, 0), { risposta: 0, corretta: false, testo: 'Non ci siamo. La spiegazione.' });
});
