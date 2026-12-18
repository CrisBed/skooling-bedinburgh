import { createId } from '../skooling/id.js';
import { formatSchoolDate, groupTasks } from '../skooling/studio-model.js';
import { Store } from '../skooling/store.js';
import { $, node, saveAndSync, startStudioPage, text } from '../skooling/studio-page.js';

const headings = {
  oggi: 'Oggi', domani: 'Domani', settimana: 'Questa settimana', piuAvanti: 'Più avanti', fatti: 'Fatti',
};
let tasks = [];

function resetForm() {
  $('#task-form').reset();
  $('#task-id').value = '';
  $('#form-title').textContent = 'Aggiungi un compito';
  $('#task-cancel').hidden = true;
}

function editTask(task) {
  $('#task-id').value = task.id;
  $('#task-subject').value = task.materia || '';
  $('#task-description').value = task.descrizione || '';
  $('#task-date').value = task.consegna || '';
  $('#task-exam').checked = task.verifica === true;
  $('#form-title').textContent = 'Modifica il compito';
  $('#task-cancel').hidden = false;
  $('#task-subject').focus();
}

async function setDone(task, done) {
  const { inRitardo, ...stored } = task;
  await saveAndSync('compiti', { ...stored, stato: done ? 'done' : 'todo', fatto: done });
  await render();
}

function taskCard(task, group) {
  const article = node('article', `compito-card${task.inRitardo ? ' in-ritardo' : ''}`);
  const header = node('div', 'compito-testa');
  header.append(node('strong', '', text(task.materia, 'Senza materia')));
  if (task.verifica) header.append(node('span', 'etichetta-verifica', 'Verifica'));
  const description = node('p', '', text(task.descrizione, 'Compito'));
  const due = node('small', '', `${task.inRitardo ? 'Da recuperare, ' : ''}${formatSchoolDate(task.consegna)}`);
  const actions = node('div', 'azioni-card');
  const done = node('button', 'bottone verde', group === 'fatti' ? 'Riapri' : 'Fatto');
  done.type = 'button';
  done.addEventListener('click', () => setDone(task, group !== 'fatti'));
  const edit = node('button', 'bottone', 'Modifica');
  edit.type = 'button';
  edit.addEventListener('click', () => editTask(task));
  actions.append(done, edit);
  article.append(header, description, due, actions);
  return article;
}

async function render() {
  tasks = await Store.list('compiti');
  const groups = groupTasks(tasks);
  const container = $('#task-groups');
  container.replaceChildren();
  for (const [key, heading] of Object.entries(headings)) {
    const section = node('section', 'gruppo-compiti');
    const title = node('h2', '', heading);
    title.append(node('span', 'contatore', String(groups[key].length)));
    section.append(title);
    if (!groups[key].length) section.append(node('p', 'vuoto-gruppo', 'Niente qui.'));
    else groups[key].forEach(task => section.append(taskCard(task, key)));
    container.append(section);
  }
}

$('#task-form').addEventListener('submit', async event => {
  event.preventDefault();
  const id = $('#task-id').value || createId('compito');
  const previous = tasks.find(task => task.id === id) || {};
  await saveAndSync('compiti', {
    ...previous,
    id,
    materia: $('#task-subject').value.trim(),
    descrizione: $('#task-description').value.trim(),
    consegna: $('#task-date').value,
    verifica: $('#task-exam').checked,
    stato: previous.stato === 'done' ? 'done' : 'todo',
    data: Date.now(),
  });
  resetForm();
  await render();
});
$('#task-cancel').addEventListener('click', resetForm);

await startStudioPage(render);
