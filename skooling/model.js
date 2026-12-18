export function itemKey(store, id) {
  return `${store}\0${id}`;
}

export function ownerDatabaseName(owner) {
  if (!/^[a-z0-9-]{1,30}$/.test(owner || '')) throw new Error('Profilo Skooling non valido.');
  return `bedinburgh-skooling-${owner}`;
}

export function sameQueuedVersion(current, sent) {
  return Boolean(current && sent && current.aggiornato === sent.aggiornato);
}

export function sortSchoolItems(rows) {
  return [...rows].sort((a, b) => {
    const subject = String(a.materia || '').localeCompare(String(b.materia || ''), 'it', { sensitivity: 'base' });
    return subject || String(a.titolo || '').localeCompare(String(b.titolo || ''), 'it', { sensitivity: 'base' });
  });
}

export function shouldApplyRemote(pendingKeys, item) {
  return !pendingKeys.has(itemKey(item.store, item.id));
}

function sameValue(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

export function annotationChanges(previous, next, bookId, page) {
  const before = new Map(previous.map(element => [element.id, element]));
  const after = new Map(next.map(element => [element.id, element]));
  const writes = [];
  const removes = [];

  for (const [id, element] of after) {
    if (!before.has(id) || !sameValue(before.get(id), element)) {
      writes.push({ ...element, id, idLibro: bookId, pagina: Number(page) });
    }
  }
  for (const id of before.keys()) {
    if (!after.has(id)) removes.push(id);
  }
  return { writes, removes };
}

export function nextNotebookPage(notebook, pages, id, now = Date.now()) {
  const notebookPages = pages.filter(page => page.idQuaderno === notebook.id);
  const number = Math.max(0, ...notebookPages.map(page => Number(page.numero) || 0)) + 1;
  return {
    page: {
      id,
      idQuaderno: notebook.id,
      numero: number,
      elementi: [],
      data: now,
      orientamento: 'verticale',
      versioneGuide: 2,
    },
    notebook: { ...notebook, pagine: Math.max(Number(notebook.pagine) || 0, number) },
  };
}
