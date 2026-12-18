export const SUBJECTS = [
  { id: 'italiano', nome: 'Italiano' },
  { id: 'matematica', nome: 'Matematica' },
  { id: 'geometria', nome: 'Geometria' },
  { id: 'storia', nome: 'Storia' },
  { id: 'geografia', nome: 'Geografia' },
  { id: 'inglese', nome: 'Inglese' },
  { id: 'scienze', nome: 'Scienze' },
  { id: 'musica', nome: 'Musica' },
  { id: 'arte', nome: 'Arte' },
  { id: 'tecnologia', nome: 'Tecnologia' },
];

export const CAMPANELLE = [
  { inizio: '8:30', fine: '9:25' },
  { inizio: '9:25', fine: '10:20' },
  { inizio: '10:40', fine: '11:35' },
  { inizio: '11:35', fine: '12:30' },
  { inizio: '12:30', fine: '13:25' },
];

export const SCHOOL_DAYS = [1, 2, 3, 4, 5];
export const DAY_NAMES = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];

const SUBJECT_BY_ID = new Map(SUBJECTS.map(subject => [subject.id, subject]));
const DAY = 86_400_000;

export function localDateKey(value = new Date()) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.valueOf())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateAtNoon(key) {
  return new Date(`${key}T12:00:00`);
}

function plusDays(key, amount) {
  const date = dateAtNoon(key);
  date.setDate(date.getDate() + amount);
  return localDateKey(date);
}

function daysBetween(left, right) {
  const start = dateAtNoon(left);
  const end = dateAtNoon(right);
  return Math.round((end.valueOf() - start.valueOf()) / DAY);
}

function dueDate(task) {
  return localDateKey(task?.consegna ?? task?.perQuando ?? task?.data);
}

export function taskIsDone(task) {
  return ['done', 'fatto', 'completato'].includes(String(task?.stato || '').toLocaleLowerCase('it')) || task?.fatto === true;
}

export function taskIsExam(task) {
  return task?.verifica === true || /\b(verifica|interrogazione)\b/iu.test(String(task?.descrizione || task?.cosa || ''));
}

export function normalizeTask(task) {
  const consegna = dueDate(task);
  return {
    ...task,
    materia: String(task?.materia || '').trim(),
    descrizione: String(task?.descrizione || task?.cosa || '').trim(),
    consegna,
    verifica: taskIsExam(task),
  };
}

function sortTasks(tasks) {
  return [...tasks].sort((left, right) => {
    return left.consegna.localeCompare(right.consegna)
      || left.materia.localeCompare(right.materia, 'it', { sensitivity: 'base' })
      || left.descrizione.localeCompare(right.descrizione, 'it', { sensitivity: 'base' });
  });
}

export function groupTasks(tasks, today = localDateKey()) {
  const groups = { oggi: [], domani: [], settimana: [], piuAvanti: [], fatti: [] };
  for (const raw of tasks || []) {
    const task = normalizeTask(raw);
    if (!task.id || !task.consegna) continue;
    if (taskIsDone(task)) {
      groups.fatti.push(task);
      continue;
    }
    const distance = daysBetween(today, task.consegna);
    if (distance <= 0) groups.oggi.push({ ...task, inRitardo: distance < 0 });
    else if (distance === 1) groups.domani.push(task);
    else if (distance <= 7) groups.settimana.push(task);
    else groups.piuAvanti.push(task);
  }
  Object.keys(groups).forEach(key => { groups[key] = sortTasks(groups[key]); });
  return groups;
}

function normalizeLesson(value) {
  const subjects = Array.isArray(value?.materie) ? value.materie : [];
  return {
    materie: [...new Set(subjects.filter(subject => SUBJECT_BY_ID.has(subject)))],
    etichetta: typeof value?.etichetta === 'string' ? value.etichetta.trim() : '',
  };
}

export function normalizeSchedule(value) {
  const days = Array.isArray(value) ? value : [];
  return Array.from({ length: 7 }, (_, day) => {
    if (!SCHOOL_DAYS.includes(day)) return [];
    const lessons = Array.isArray(days[day]) ? days[day] : [];
    return Array.from({ length: CAMPANELLE.length }, (_, hour) => normalizeLesson(lessons[hour]));
  });
}

export function lessonName(lesson) {
  const names = (lesson?.materie || []).map(id => SUBJECT_BY_ID.get(id)?.nome).filter(Boolean);
  if (!names.length) return 'Ora libera';
  const base = names.join(' / ');
  return lesson.etichetta ? `${base} (${lesson.etichetta})` : base;
}

function lessonSubjects(schedule, day) {
  const seen = new Set();
  const result = [];
  for (const lesson of normalizeSchedule(schedule)[day] || []) {
    for (const id of lesson.materie) {
      if (seen.has(id)) continue;
      seen.add(id);
      result.push(SUBJECT_BY_ID.get(id));
    }
  }
  return result;
}

function nextSchoolDay(schedule, today) {
  for (let offset = 1; offset <= 7; offset += 1) {
    const key = plusDays(today, offset);
    const day = dateAtNoon(key).getDay();
    if (lessonSubjects(schedule, day).length) return { data: key, giorno: day };
  }
  return null;
}

export function schoolBagFor({ schedule, associations = {}, books = [], today = localDateKey() }) {
  const next = nextSchoolDay(schedule, today);
  if (!next) return { data: '', giorno: '', materie: [], libri: [] };
  const materie = lessonSubjects(schedule, next.giorno);
  const booksById = new Map((books || []).map(book => [book.id, book]));
  const seen = new Set();
  const zaino = [];
  for (const subject of materie) {
    const ids = Array.isArray(associations?.[subject.id]) ? associations[subject.id] : [];
    for (const id of ids) {
      const book = booksById.get(id);
      if (!book || seen.has(id)) continue;
      seen.add(id);
      zaino.push({ ...book, materia: subject.nome });
    }
  }
  return { data: next.data, giorno: DAY_NAMES[next.giorno], materie, libri: zaino };
}

export function remindersFor({ tasks = [], schedule, associations, books, today = localDateKey() }) {
  const upcoming = sortTasks(tasks.map(normalizeTask).filter(task => {
    if (!task.id || !task.consegna || taskIsDone(task)) return false;
    const distance = daysBetween(today, task.consegna);
    return distance >= 0 && distance <= 7;
  }));
  return {
    verifiche: upcoming.filter(taskIsExam),
    daPortare: upcoming.filter(task => /\b(portare|zaino|cartellina)\b/iu.test(task.descrizione)),
    zaino: schoolBagFor({ schedule, associations, books, today }),
  };
}

export function homeToday(tasks, today = localDateKey()) {
  const normalized = sortTasks((tasks || []).map(normalizeTask).filter(task => task.id && task.consegna && !taskIsDone(task)));
  return {
    domani: normalized.filter(task => daysBetween(today, task.consegna) === 1).slice(0, 5),
    verifiche: normalized.filter(task => {
      const distance = daysBetween(today, task.consegna);
      return taskIsExam(task) && distance >= 1 && distance <= 7;
    }).slice(0, 3),
  };
}

export function formatSchoolDate(key) {
  if (!key) return '';
  return new Intl.DateTimeFormat('it-IT', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Rome',
  }).format(new Date(`${key}T12:00:00Z`));
}
