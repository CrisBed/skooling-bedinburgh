import { formatSchoolDate, normalizeSchedule, remindersFor } from '../skooling/studio-model.js';
import { Store } from '../skooling/store.js';
import { $, node, startStudioPage, text } from '../skooling/studio-page.js';

function taskLine(task) {
  const item = node('li');
  item.append(node('strong', '', text(task.materia, 'Senza materia')), document.createTextNode(`, ${text(task.descrizione, 'Da ricordare')}`), node('small', '', formatSchoolDate(task.consegna)));
  return item;
}

function listCard(title, items, empty) {
  const section = node('section', 'promemoria-card');
  section.append(node('h2', '', title));
  if (!items.length) section.append(node('p', 'vuoto-gruppo', empty));
  else {
    const list = node('ul');
    items.forEach(item => list.append(taskLine(item)));
    section.append(list);
  }
  return section;
}

async function render() {
  const [tasks, scheduleSetting, associationsSetting, books] = await Promise.all([
    Store.list('compiti'), Store.get('impostazioni', 'orario'), Store.get('impostazioni', 'materie-libri'), Store.list('libri'),
  ]);
  const reminders = remindersFor({
    tasks,
    schedule: normalizeSchedule(scheduleSetting?.valore),
    associations: associationsSetting?.valore || {},
    books,
  });
  const container = $('#reminders');
  container.replaceChildren();
  container.append(listCard('Verifiche vicine', reminders.verifiche, 'Nessuna verifica nei prossimi sette giorni.'));
  container.append(listCard('Cose da portare', reminders.daPortare, 'Nessuna cosa da portare segnata nei compiti.'));
  const bag = node('section', 'promemoria-card zaino-card');
  bag.append(node('h2', '', 'Zaino'));
  if (!reminders.zaino.data) bag.append(node('p', 'vuoto-gruppo', 'Completa l’orario per preparare lo zaino.'));
  else {
    bag.append(node('p', 'data-zaino', `${reminders.zaino.giorno}, ${formatSchoolDate(reminders.zaino.data)}`));
    const subjects = node('div', 'pillole');
    reminders.zaino.materie.forEach(subject => subjects.append(node('span', '', subject.nome)));
    bag.append(subjects);
    if (reminders.zaino.libri.length) {
      const heading = node('h3', '', 'Libri associati');
      const list = node('ul');
      reminders.zaino.libri.forEach(book => list.append(node('li', '', `${text(book.titolo, 'Libro')} · ${book.materia}`)));
      bag.append(heading, list);
    } else bag.append(node('p', 'nota-offline', 'Nessun libro è ancora associato a queste materie.'));
  }
  container.append(bag);
}

await startStudioPage(render);
