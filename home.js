import { formatSchoolDate, homeToday } from './skooling/studio-model.js';
import { Store } from './skooling/store.js';
import { node, startStudioPage, text } from './skooling/studio-page.js';

function renderList(target, items, empty) {
  target.replaceChildren();
  if (!items.length) {
    target.append(node('p', '', empty));
    return;
  }
  const list = node('ul');
  items.forEach(item => {
    const row = node('li');
    row.append(node('strong', '', text(item.materia, 'Senza materia')), document.createTextNode(`, ${text(item.descrizione, 'Compito')}`));
    if (item.verifica) row.append(node('span', 'quando', ' · verifica'));
    list.append(row);
  });
  target.append(list);
}

async function render() {
  const summary = homeToday(await Store.list('compiti'));
  renderList(document.querySelector('#home-tomorrow'), summary.domani, 'Nessun compito segnato per domani.');
  const exams = document.querySelector('#home-exams');
  exams.replaceChildren();
  if (!summary.verifiche.length) exams.append(node('p', '', 'Nessuna verifica nei prossimi sette giorni.'));
  else {
    const list = node('ul');
    summary.verifiche.forEach(item => {
      const row = node('li');
      row.append(node('span', 'quando', `${formatSchoolDate(item.consegna)}: `), document.createTextNode(`${text(item.materia, 'Senza materia')}, ${text(item.descrizione, 'Verifica')}`));
      list.append(row);
    });
    exams.append(list);
  }
}

await startStudioPage(render);
