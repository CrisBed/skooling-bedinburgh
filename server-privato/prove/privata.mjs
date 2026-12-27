import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import http from 'node:http';
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const privata = path.join(mkdtempSync(path.join(tmpdir(), 'skooling-')), 'sito');
const hash = value => { const salt = crypto.randomBytes(16).toString('hex'); return `${salt}:${crypto.scryptSync(value, salt, 32).toString('hex')}`; };
let child, base, fake, seen = [];

before(async () => {
  execFileSync(process.execPath, [path.join(here, '..', 'scripts', 'prepara-skooling-privata.mjs'), root, privata]);
  fake = http.createServer((req, res) => {
    let body = ''; req.on('data', x => { body += x; }).on('end', () => {
      seen.push({ method: req.method, url: req.url, headers: req.headers, body });
      res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ dati: { ver: 3 } }));
    });
  });
  await new Promise(done => fake.listen(0, '127.0.0.1', done));
  const upstream = `http://127.0.0.1:${fake.address().port}`;
  child = spawn(process.execPath, ['--import', path.join(here, 'pg-hook.mjs'), path.join(here, '..', 'index.js')], {
    env: { PATH: process.env.PATH, PORT: '0', SKOOLING_BIND: '127.0.0.1', NODE_ENV: 'production', DATABASE_URL: 'postgres://finto/finto',
      SESSION_SECRET: crypto.randomBytes(32).toString('hex'), ADMIN_EMAIL: 'papa@example.invalid', GABRIEL_EMAIL: 'gabriel@example.invalid',
      ADMIN_HASH: hash('finta-papa'), GABRIEL_HASH: hash('finta-gabriel'), SKOOLING_ORIGINI: 'https://prova.example',
      SKOOLING_PRIVATA_DIR: privata, SKOOLING_API_URL: upstream, CARTE_API_URL: upstream },
  });
  base = await new Promise((done, fail) => {
    child.stdout.on('data', data => { const port = /porta (\d+)/.exec(data)?.[1]; if (port) done(`http://127.0.0.1:${port}`); });
    child.stderr.on('data', data => fail(new Error(String(data))));
  });
});
after(() => { child?.kill(); fake?.close(); });

const files = (dir, prefix = '') => readdirSync(dir, { withFileTypes: true }).flatMap(item => item.isDirectory() ? files(path.join(dir, item.name), `${prefix}/${item.name}`) : [`${prefix}/${item.name}`]);
const enter = (email, password, headers = {}) => fetch(base + '/api/skooling/accesso', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://prova.example', ...headers }, body: JSON.stringify({ email, password }) });
const cookie = response => response.headers.get('set-cookie').split(';')[0];
const get = (url, headers = {}) => fetch(base + url, { headers, redirect: 'manual' });

test('ogni file è chiuso senza accesso e si apre con l\'accesso', async () => {
  const login = await enter('gabriel@example.invalid', 'finta-gabriel');
  assert.equal(login.status, 200);
  assert.match(login.headers.get('set-cookie'), /^__Host-skooling_session=.*HttpOnly.*SameSite=Lax.*Secure/);
  const all = files(privata);
  assert.ok(all.length > 80, `solo ${all.length} file`);
  assert.ok(!all.some(file => file.includes('server-privato') || file.endsWith('.md')));
  for (const file of all) {
    const url = file.split('/').map(encodeURIComponent).join('/');
    const closed = await get(url);
    assert.ok([302, 401].includes(closed.status), `${file} aperto: ${closed.status}`);
    const open = await get(url, { cookie: cookie(login) });
    assert.equal(open.status, 200, file);
    assert.ok(Buffer.from(await open.arrayBuffer()).equals(readFileSync(path.join(privata, file))), file);
  }
});

test('una pagina senza barra finale rimanda a quella giusta', async () => {
  const session = cookie(await enter('papa@example.invalid', 'finta-papa'));
  const response = await get('/libri?x=1', { cookie: session });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), '/libri/?x=1');
  const doubled = await get('//example.com', { cookie: session });
  assert.ok(!(doubled.headers.get('location') || '').startsWith('//'));
  assert.match((await get('/libri')).headers.get('location'), /^\/accesso\?ritorno=/);
});

test('le Scintille passano dal server, senza gettoni nel browser', async () => {
  const session = cookie(await enter('gabriel@example.invalid', 'finta-gabriel'));
  assert.equal((await get('/api/scintille')).status, 401);
  seen = [];
  assert.equal((await get('/api/scintille', { cookie: session, authorization: 'Bearer sessione' })).status, 200);
  assert.match(seen[0].headers.authorization, /^Bearer v2\.gabriel\.\d{13}\.[\w-]{43}$/);
  assert.equal(seen[0].headers.cookie, undefined);
  const put = headers => fetch(base + '/api/scintille', { method: 'PUT', headers: { cookie: session, 'content-type': 'application/json', ...headers }, body: '{"dati":{"ver":4}}' });
  assert.equal((await put({ origin: 'https://altro.example' })).status, 403);
  assert.equal((await put({ origin: 'https://prova.example' })).status, 200);
  assert.equal(seen.at(-1).body, '{"dati":{"ver":4}}');
  const source = readFileSync(path.join(privata, 'scintille.js'), 'utf8');
  assert.ok(!source.includes('railway.app') && !source.includes('getItem(TOKEN)'));
});

test('uscita, altre rotte e limite dei tentativi', async () => {
  const session = cookie(await enter('papa@example.invalid', 'finta-papa'));
  assert.equal((await get('/api/me', { cookie: session })).status, 404);
  assert.equal((await fetch(base + '/api/skooling/uscita', { method: 'POST', headers: { cookie: session, origin: 'https://prova.example' } })).status, 204);
  assert.equal((await get('/scintille.js', { cookie: session })).status, 401);
  const wrong = [];
  for (let i = 0; i < 6; i++) wrong.push((await enter('papa@example.invalid', 'sbagliata', { 'x-real-ip': '203.0.113.9' })).status);
  assert.deepEqual(wrong, [401, 401, 401, 401, 401, 429]);
  assert.equal((await get('/health')).status, 200);
});
