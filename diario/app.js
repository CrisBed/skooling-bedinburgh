import { diaryEntryFor, quizResult } from '../skooling/diario-model.js';
import { Store } from '../skooling/store.js';
import { $, node, saveAndSync, startStudioPage } from '../skooling/studio-page.js';

const today = new Date();
const entry = diaryEntryFor(today);
let state = null;

async function answer(index) {
  const result = quizResult(entry.contenuto, index);
  state = { ...(state || {}), id: entry.id, visto: state?.visto || Date.now(), ...result };
  await saveAndSync('diario', state);
  await render();
}

function contentBody(content) {
  const body = node('div', 'diario-corpo');
  if (content.t === 'quiz') {
    body.append(node('p', 'diario-testo', content.domanda));
    const answers = node('div', 'diario-risposte');
    content.risposte.forEach((value, index) => {
      const button = node('button', 'bottone', value);
      button.type = 'button';
      if (state?.risposta !== undefined) {
        button.disabled = true;
        if (index === content.giusta) button.classList.add('risposta-giusta');
        else if (index === state.risposta) button.classList.add('risposta-sbagliata');
      }
      button.addEventListener('click', () => answer(index));
      answers.append(button);
    });
    body.append(answers);
    if (state?.testo) body.append(node('p', 'diario-esito', state.testo));
    return body;
  }
  if (content.t === 'curiosita') body.append(node('h2', '', content.titolo), node('p', 'diario-testo', content.testo));
  else if (content.t === 'oroscopo') body.append(node('h2', '', content.segno), node('p', 'diario-testo', content.testo));
  else if (content.t === 'parola') body.append(node('h2', 'parola-diario', content.parola), node('p', 'diario-testo', content.significato));
  else body.append(node('p', 'diario-testo', content.testo));
  return body;
}

async function render() {
  state = await Store.get('diario', entry.id);
  const card = $('#diary-card');
  card.replaceChildren(node('span', 'nastro-diario', entry.data), node('p', 'diario-kicker', entry.etichetta), contentBody(entry.contenuto));
  if (!state) {
    state = { id: entry.id, visto: Date.now() };
    await Store.put('diario', state);
  }
}

await startStudioPage(render);
