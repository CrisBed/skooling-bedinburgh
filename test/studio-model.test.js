import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CAMPANELLE,
  groupTasks,
  homeToday,
  normalizeSchedule,
  remindersFor,
  schoolBagFor,
  taskIsExam,
} from '../skooling/studio-model.js';

const TODAY = '2026-12-18';

test('i compiti sono divisi nei cinque gruppi richiesti', () => {
  const groups = groupTasks([
    { id: 'late', consegna: '2026-12-17', descrizione: 'Recuperare grammatica' },
    { id: 'today', consegna: TODAY, descrizione: 'Pagina 20' },
    { id: 'tomorrow', consegna: '2026-12-19', descrizione: 'Pagina 21' },
    { id: 'week', consegna: '2026-12-22', descrizione: 'Pagina 22' },
    { id: 'later', consegna: '2026-12-29', descrizione: 'Pagina 23' },
    { id: 'done', consegna: TODAY, descrizione: 'Finito', stato: 'done' },
  ], TODAY);

  assert.deepEqual(groups.oggi.map(task => task.id), ['late', 'today']);
  assert.equal(groups.oggi[0].inRitardo, true);
  assert.deepEqual(groups.domani.map(task => task.id), ['tomorrow']);
  assert.deepEqual(groups.settimana.map(task => task.id), ['week']);
  assert.deepEqual(groups.piuAvanti.map(task => task.id), ['later']);
  assert.deepEqual(groups.fatti.map(task => task.id), ['done']);
});

test('una verifica esplicita e una vecchia interrogazione sono riconosciute', () => {
  assert.equal(taskIsExam({ verifica: true, descrizione: 'Capitolo 4' }), true);
  assert.equal(taskIsExam({ descrizione: 'Interrogazione di storia' }), true);
  assert.equal(taskIsExam({ descrizione: 'Esercizi di matematica' }), false);
});

test('l’orario importato conserva ore multiple e ripulisce le materie sconosciute', () => {
  const imported = [[], [
    { materie: ['italiano'], etichetta: 'Antologia' },
    { materie: ['storia', 'geografia', 'ignota'], etichetta: '' },
  ]];
  const schedule = normalizeSchedule(imported);
  assert.equal(schedule.length, 7);
  assert.equal(schedule[1].length, CAMPANELLE.length);
  assert.deepEqual(schedule[1][0], { materie: ['italiano'], etichetta: 'Antologia' });
  assert.deepEqual(schedule[1][1], { materie: ['storia', 'geografia'], etichetta: '' });
  assert.deepEqual(schedule[1][4], { materie: [], etichetta: '' });
});

test('da ricordare unisce verifiche, cose da portare e zaino del prossimo giorno di scuola', () => {
  const schedule = normalizeSchedule([[], [
    { materie: ['inglese'], etichetta: '' },
  ]]);
  const tasks = [
    { id: 'exam', consegna: '2026-12-21', materia: 'Scienze', descrizione: 'Verifica sui vulcani' },
    { id: 'bring', consegna: '2026-12-21', materia: 'Arte', descrizione: 'Portare il cartoncino' },
    { id: 'normal', consegna: '2026-12-21', materia: 'Matematica', descrizione: 'Esercizi 1 e 2' },
  ];
  const books = [{ id: 'book-en', titolo: 'Step Up' }];
  const reminders = remindersFor({
    tasks,
    schedule,
    associations: { inglese: ['book-en'] },
    books,
    today: '2026-12-20',
  });

  assert.deepEqual(reminders.verifiche.map(item => item.id), ['exam']);
  assert.deepEqual(reminders.daPortare.map(item => item.id), ['bring']);
  assert.equal(reminders.zaino.data, '2026-12-21');
  assert.deepEqual(reminders.zaino.materie.map(item => item.nome), ['Inglese']);
  assert.deepEqual(reminders.zaino.libri.map(item => item.titolo), ['Step Up']);
});

test('lo zaino passa dal venerdì al lunedì', () => {
  const schedule = normalizeSchedule([[], [{ materie: ['italiano'] }], [], [], [], []]);
  const bag = schoolBagFor({ schedule, associations: {}, books: [], today: '2026-12-18' });
  assert.equal(bag.data, '2026-12-21');
  assert.deepEqual(bag.materie.map(item => item.nome), ['Italiano']);
});

test('la home mostra soltanto compiti di domani e verifiche vicine', () => {
  const result = homeToday([
    { id: 'tomorrow', consegna: '2026-12-19', descrizione: 'Esercizi' },
    { id: 'exam', consegna: '2026-12-21', descrizione: 'Interrogazione di storia' },
    { id: 'later', consegna: '2027-01-20', descrizione: 'Verifica lontana', verifica: true },
  ], TODAY);
  assert.deepEqual(result.domani.map(item => item.id), ['tomorrow']);
  assert.deepEqual(result.verifiche.map(item => item.id), ['exam']);
});
