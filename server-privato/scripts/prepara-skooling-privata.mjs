import { copyFile, lstat, mkdir, readdir, readFile, realpath, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceArgument = process.argv[2];
const destinationArgument = process.argv[3];
if (!sourceArgument || !destinationArgument) {
  throw new Error('Uso: node scripts/prepara-skooling-privata.mjs CARTELLA-SORGENTE CARTELLA-DESTINAZIONE');
}

const source = await realpath(path.resolve(sourceArgument));
const destination = path.resolve(destinationArgument);
if (destination === source || destination.startsWith(source + path.sep)) {
  throw new Error('La destinazione deve stare fuori dalla sorgente pubblica');
}

const ignoredDirectories = new Set(['.git', '.agents', '.codex', 'test', 'tests', 'docs', 'node_modules', 'server-privato']);
const ignoredExactFiles = new Set(['CNAME', '.nojekyll', 'package.json', 'package-lock.json']);
const workFile = /^(?:RAPPORTO|FATTO|TODO|PRD|README)/i;
const testFile = /\.(?:test|spec)\.[^.]+$/i;

function ignored(relative, directory) {
  const parts = relative.split(path.sep);
  const name = parts.at(-1);
  if (directory && ignoredDirectories.has(name)) return true;
  if (name.startsWith('.')) return true;
  if (ignoredExactFiles.has(name) || workFile.test(name)) return true;
  return /\.md$/i.test(name) || testFile.test(name);
}

async function prepareDestination() {
  try {
    const entries = await readdir(destination);
    if (entries.length) throw new Error('La destinazione esiste e non è vuota: nessun file è stato cancellato');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await mkdir(destination, { recursive: false });
  }
}

let copied = 0;
async function copyTree(current, relative = '') {
  const entries = (await readdir(current, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const nextRelative = path.join(relative, entry.name);
    if (ignored(nextRelative, entry.isDirectory())) continue;
    const from = path.join(current, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Link simbolico non ammesso: ${nextRelative}`);
    if (entry.isDirectory()) {
      await mkdir(path.join(destination, nextRelative), { recursive: true });
      await copyTree(from, nextRelative);
      continue;
    }
    if (!entry.isFile()) throw new Error(`Tipo di file non ammesso: ${nextRelative}`);
    await mkdir(path.dirname(path.join(destination, nextRelative)), { recursive: true });
    await copyFile(from, path.join(destination, nextRelative));
    copied += 1;
  }
}

await prepareDestination();
await copyTree(source);

const templates = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'private-client');
for (const [template, target] of [
  ['accesso.js', 'accesso.js'],
  ['api.js', path.join('skooling', 'api.js')],
  ['skooling-config.js', 'skooling-config.js'],
  ['sw.js', path.join('skooling', 'sw.js')],
]) {
  const templatePath = path.join(templates, template);
  const info = await lstat(templatePath);
  if (!info.isFile() || info.isSymbolicLink()) throw new Error(`Template non valido: ${template}`);
  await mkdir(path.dirname(path.join(destination, target)), { recursive: true });
  await copyFile(templatePath, path.join(destination, target));
}

// Il tasto Aggiorna e il controllo della versione restano quelli del sito, con la versione del giorno.
const siteAccess = await readFile(path.join(source, 'accesso.js'), 'utf8');
const refresh = siteAccess.indexOf('/* Tasto Aggiorna');
if (refresh < 0) throw new Error('accesso.js è cambiato: aggiornare la preparazione della copia privata');
const privateAccess = path.join(destination, 'accesso.js');
await writeFile(privateAccess, `${await readFile(privateAccess, 'utf8')}\n${siteAccess.slice(refresh)}`);

// Le Scintille passano dallo stesso indirizzo, con la sessione al posto del gettone nel browser.
const sparks = path.join(destination, 'scintille.js');
let sparksSource = await readFile(sparks, 'utf8');
for (const [pattern, replacement] of [
  [/var API = "https:\/\/[^"]+";/, 'var API = location.origin;'],
  [/function tok\(\) \{[^\n]*\}\n/, 'function tok() { return "sessione"; }\n'],
]) {
  if (!pattern.test(sparksSource)) throw new Error('scintille.js è cambiato: aggiornare la preparazione della copia privata');
  sparksSource = sparksSource.replace(pattern, () => replacement);
}
await writeFile(sparks, sparksSource);

console.log(`Copia privata pronta: ${copied} file, 5 adattamenti`);
