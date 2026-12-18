export function itemKey(store, id) {
  return `${store}\0${id}`;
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
