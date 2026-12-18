import { CAMPANELLE, DAY_NAMES, SCHOOL_DAYS, SUBJECTS, lessonName, normalizeSchedule } from '../skooling/studio-model.js';
import { Store } from '../skooling/store.js';
import { $, node, saveAndSync, startStudioPage } from '../skooling/studio-page.js';

let setting = null;
let schedule = normalizeSchedule();

async function saveLesson(day, hour, form) {
  const values = new FormData(form).getAll('materia');
  schedule[day][hour] = { materie: values, etichetta: form.elements.etichetta.value.trim() };
  setting = { ...(setting || {}), id: 'orario', valore: schedule };
  await saveAndSync('impostazioni', setting);
  await render();
}

function lessonEditor(day, hour, lesson) {
  const details = node('details', 'ora-card');
  const summary = node('summary');
  summary.append(node('span', 'ora-numero', `${hour + 1}ª`), node('strong', '', lessonName(lesson)), node('small', '', `${CAMPANELLE[hour].inizio}–${CAMPANELLE[hour].fine}`));
  const form = node('form', 'modifica-ora');
  const choices = node('fieldset');
  choices.append(node('legend', '', 'Materie'));
  for (const subject of SUBJECTS) {
    const label = node('label', 'scelta-materia');
    const input = document.createElement('input');
    input.type = 'checkbox'; input.name = 'materia'; input.value = subject.id; input.checked = lesson.materie.includes(subject.id);
    label.append(input, document.createTextNode(subject.nome));
    choices.append(label);
  }
  const label = node('label', 'campo-etichetta', 'Etichetta dell’ora');
  const input = document.createElement('input');
  input.name = 'etichetta'; input.value = lesson.etichetta; input.placeholder = 'Per esempio: Antologia';
  label.append(input);
  const button = node('button', 'bottone primario', 'Salva l’ora'); button.type = 'submit';
  form.append(choices, label, button);
  form.addEventListener('submit', async event => { event.preventDefault(); await saveLesson(day, hour, form); });
  details.append(summary, form);
  return details;
}

async function render() {
  setting = await Store.get('impostazioni', 'orario');
  schedule = normalizeSchedule(setting?.valore);
  $('#schedule-empty').hidden = Boolean(setting);
  const container = $('#schedule');
  container.replaceChildren();
  for (const day of SCHOOL_DAYS) {
    const section = node('section', 'giorno-card');
    section.append(node('h2', '', DAY_NAMES[day]));
    schedule[day].forEach((lesson, hour) => section.append(lessonEditor(day, hour, lesson)));
    container.append(section);
  }
}

await startStudioPage(render);
