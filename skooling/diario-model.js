import { CONTENUTI_DIARIO } from '../diario/contenuti.js';

const FIRST_DAY = Date.UTC(2026, 8, 1);
const STEP = 91;

export const DIARY_LABELS = {
  battuta: 'La battuta di oggi',
  quiz: 'Quiz lampo',
  curiosita: 'Lo sapevi?',
  sfida: 'La sfida di oggi',
  oroscopo: 'L’oroscopo della scuola',
  parola: 'La parola di oggi',
};

export function dataKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dayNumber(date) {
  const localDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((localDay - FIRST_DAY) / 86_400_000);
}

export function dayIndex(date = new Date()) {
  const offset = dayNumber(date) * STEP;
  return ((offset % CONTENUTI_DIARIO.length) + CONTENUTI_DIARIO.length) % CONTENUTI_DIARIO.length;
}

export function diaryEntryFor(date = new Date()) {
  const content = CONTENUTI_DIARIO[dayIndex(date)];
  return {
    id: dataKey(date),
    data: new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }).format(date),
    etichetta: DIARY_LABELS[content.t] || 'Oggi',
    contenuto: content,
  };
}

export function quizResult(content, answer) {
  if (content?.t !== 'quiz' || !Number.isInteger(answer)) return null;
  const correct = answer === content.giusta;
  return {
    risposta: answer,
    corretta: correct,
    testo: `${correct ? 'Giusto!' : 'Non ci siamo.'} ${content.dopo}`,
  };
}
