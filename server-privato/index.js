// Skooling chiusa: serve il sito solo dopo l'accesso, con le stesse credenziali delle Carte.
// Server separato: le Carte e la loro API restano dove sono e non passano di qui.
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import express from 'express';
import pg from 'pg';
import { configuraSkoolingPrivata, creaSchemaSkoolingPrivata } from './skooling-privata.js';

function required(name, pattern) {
  const value = process.env[name]?.trim();
  if (!value || (pattern && !pattern.test(value))) throw new Error('Configurazione non valida: ' + name);
  return value;
}
const emailFormat = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const hashFormat = /^[a-f0-9]{32}:[a-f0-9]{64}$/;
const USERS = [
  { id: 'admin', email: required('ADMIN_EMAIL', emailFormat).toLowerCase(), hash: required('ADMIN_HASH', hashFormat), ttl: 12 * 3600e3 },
  { id: 'gabriel', email: required('GABRIEL_EMAIL', emailFormat).toLowerCase(), hash: required('GABRIEL_HASH', hashFormat), ttl: 30 * 864e5 },
];
const SECRET = Buffer.from(required('SESSION_SECRET', /^[a-f0-9]{64}$/i), 'hex');
const origins = required('SKOOLING_ORIGINI').split(',').map(value => value.trim());
const databaseUrl = required('DATABASE_URL');
const pool = new pg.Pool({ connectionString: databaseUrl, max: 4 });
pool.on?.('error', () => console.error('Connessione al database interrotta'));

const scrypt = promisify(crypto.scrypt);
async function matches(password, hash) {
  const [salt, expected] = hash.split(':');
  return crypto.timingSafeEqual(await scrypt(password, salt, 32), Buffer.from(expected, 'hex'));
}
async function verifyFamily(mail, password) {
  const user = USERS.find(item => item.email === mail);
  const valid = await matches(password, (user || USERS[0]).hash);
  return user && valid ? user.id : null;
}
// Stesso formato del server Carte: serve solo da server a server, il browser non lo vede mai.
const apiTokens = new Map();
function createApiToken(id) {
  const kept = apiTokens.get(id);
  if (kept && kept.until > Date.now()) return kept.token;
  const user = USERS.find(item => item.id === id);
  const expires = Date.now() + user.ttl;
  const signature = crypto.createHmac('sha256', SECRET).update(`v2|${id}|${expires}|${user.hash}`).digest('base64url');
  const token = `v2.${id}.${expires}.${signature}`;
  apiTokens.set(id, { token, until: Date.now() + 30 * 60e3 });
  return token;
}

const failures = new Map();
const recent = (key, ms) => (failures.get(key) || []).filter(time => time > Date.now() - ms);
function tooMany(key, max, ms) { return failures.size >= 10000 || recent(key, ms).length >= max; }
function recordFailure(key, ms) { failures.set(key, [...recent(key, ms), Date.now()]); }
setInterval(() => {
  for (const key of failures.keys()) if (!recent(key, 15 * 60e3).length) failures.delete(key);
}, 60e3).unref();

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'same-origin',
    'X-Robots-Tag': 'noindex, nofollow',
  });
  if (process.env.NODE_ENV === 'production') res.set('Strict-Transport-Security', 'max-age=31536000');
  next();
});
app.use(express.json({ limit: '8mb' }));
app.get('/health', (req, res) => res.json({ ok: true }));
configuraSkoolingPrivata({
  app, pool, origins, verifyFamily, tooMany, recordFailure, createApiToken,
  directory: required('SKOOLING_PRIVATA_DIR'),
  clearFailures: key => failures.delete(key),
  apiUrl: required('SKOOLING_API_URL'),
  carteUrl: required('CARTE_API_URL'),
});
app.use((req, res) => res.status(404).json({ errore: 'non trovato' }));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  res.status(error.status === 413 ? 413 : error.status === 400 ? 400 : 500).json({ errore: 'richiesta non riuscita' });
});

creaSchemaSkoolingPrivata(pool)
  .then(() => {
    const server = app.listen(Number(process.env.PORT || 8080), process.env.SKOOLING_BIND || '0.0.0.0', () => console.log('Skooling chiusa su porta ' + server.address().port));
  })
  .catch(() => { console.error('Avvio non riuscito'); process.exit(1); });
