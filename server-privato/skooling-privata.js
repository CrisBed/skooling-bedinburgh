import crypto from 'node:crypto';
import { isIP } from 'node:net';
import { lstat, realpath } from 'node:fs/promises';
import { realpathSync } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';

const FIFTEEN_MINUTES = 15 * 60 * 1000;
const ADMIN_SESSION = 12 * 60 * 60 * 1000;
const GABRIEL_SESSION = 30 * 24 * 60 * 60 * 1000;
const MAX_PROXY_BODY = 8 * 1024 * 1024;
const PROXY_TIMEOUT_MS = 30_000;
const PROXY_REQUEST_HEADERS = [
  'content-type',
  'range',
  'x-skooling-upload-id',
  'x-skooling-file-size',
  'x-skooling-chunk-size',
  'x-skooling-chunk-index',
  'x-skooling-chunk-count',
  'x-skooling-chunk-sha256',
];
const PROXY_RESPONSE_HEADERS = [
  'accept-ranges',
  'cache-control',
  'content-disposition',
  'content-length',
  'content-range',
  'content-type',
  'etag',
  'last-modified',
  'retry-after',
];

export async function creaSchemaSkoolingPrivata(pool) {
  await pool.query(`create table if not exists skooling_sessioni (
    token_hash text primary key,
    utente text not null,
    scade timestamptz not null,
    revocata timestamptz,
    creato timestamptz not null default now()
  )`);
  await pool.query('create index if not exists skooling_sessioni_scade on skooling_sessioni (scade)');
}

export async function verificaSchemaSkoolingPrivata(pool) {
  await pool.query('select token_hash, utente, scade, revocata from skooling_sessioni limit 0');
}

function cookieName() {
  return process.env.NODE_ENV === 'production' ? '__Host-skooling_session' : 'skooling_session_prova';
}

function sessionTtl(utente) {
  if (process.env.NODE_ENV === 'test' && /^\d+$/.test(process.env.SKOOLING_SESSION_TTL_MS || '')) {
    return Number(process.env.SKOOLING_SESSION_TTL_MS);
  }
  return utente === 'admin' ? ADMIN_SESSION : GABRIEL_SESSION;
}

function cookieValue(req) {
  const wanted = cookieName();
  for (const part of String(req.headers.cookie || '').split(';')) {
    const equal = part.indexOf('=');
    if (equal < 0 || part.slice(0, equal).trim() !== wanted) continue;
    const value = part.slice(equal + 1).trim();
    if (/^[A-Za-z0-9_-]{43}$/.test(value)) return value;
  }
  return '';
}

function tokenHash(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function setSessionCookie(res, token, maxAgeMs) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.set('Set-Cookie', `${cookieName()}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.max(0, Math.floor(maxAgeMs / 1000))}${secure}`);
}

function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.set('Set-Cookie', `${cookieName()}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
}

function visitorAddress(req) {
  const real = String(req.headers['x-real-ip'] || '').trim();
  return isIP(real) ? real : req.ip;
}

function returnPath(req) {
  const value = typeof req.query.ritorno === 'string' ? req.query.ritorno : '/';
  return value.startsWith('/') && !value.startsWith('//') && !value.includes('\\') ? value : '/';
}

function accessPage() {
  return `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Accesso | Skooling</title>
<style>:root{--giallo:#FFD700;--rosa:#FF69B4;--scuro:#1a1a2e;--bianco:#FFFDF7}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:18px;background:var(--scuro);color:#222;font:17px/1.5 system-ui,sans-serif}form{width:min(420px,100%);display:grid;gap:9px;padding:24px;background:var(--bianco);border:4px solid #222;border-radius:18px;box-shadow:7px 7px 0 var(--rosa)}h1{margin:0;font:700 40px/1 Impact,sans-serif;letter-spacing:.02em}input,button{min-height:48px;padding:9px 12px;border:3px solid #222;border-radius:11px;font:inherit}button{margin-top:5px;background:var(--giallo);font-weight:800;cursor:pointer}.errore{min-height:1.5em;margin:4px 0 0;color:#b00035;font-weight:700}</style></head>
<body><form id="accesso"><h1>Scuola di Bedinburgh</h1><p>Area riservata a Gabriel e papà.</p><label for="email">Mail</label><input id="email" name="email" type="email" autocomplete="username" required><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required><button>Entra</button><p class="errore" id="errore" aria-live="polite"></p></form>
<script>(async function(){if('serviceWorker'in navigator){const registrations=await navigator.serviceWorker.getRegistrations().catch(()=>[]);await Promise.all(registrations.filter(registration=>{try{return new URL(registration.scope).origin===location.origin}catch{return false}}).map(registration=>registration.unregister()))}if('caches'in window){const keys=await caches.keys().catch(()=>[]);await Promise.all(keys.filter(key=>key.startsWith('skooling-')).map(key=>caches.delete(key)))}})();document.getElementById('accesso').addEventListener('submit',async function(event){event.preventDefault();const errore=document.getElementById('errore');errore.textContent='Controllo…';try{const response=await fetch('/api/skooling/accesso',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:this.email.value,password:this.password.value})});const body=await response.json().catch(()=>({}));if(!response.ok){errore.textContent=body.errore||'Accesso non riuscito.';return}const value=new URLSearchParams(location.search).get('ritorno')||'/';location.replace(value.startsWith('/')&&!value.startsWith('//')&&!value.includes('\\\\')?value:'/')}catch{errore.textContent='Connessione assente: riprova.'}});</script></body></html>`;
}

function isPage(pathname) {
  return pathname.endsWith('/') || !path.posix.basename(pathname).includes('.') || pathname.toLowerCase().endsWith('.html');
}

function noCache(res) {
  res.set('Cache-Control', 'no-store, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
}

function safeRequestPath(root, pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return null; }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;
  const segments = decoded.split('/').filter(Boolean);
  if (segments.some(segment => segment === '.' || segment === '..' || segment.startsWith('.'))) return null;
  const relative = segments.join(path.sep);
  const candidate = path.resolve(root, relative);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) return null;
  return decoded.endsWith('/') || candidate === root ? path.join(candidate, 'index.html') : candidate;
}

async function existingPrivateFile(root, pathname) {
  let candidate = safeRequestPath(root, pathname);
  if (!candidate) return null;
  try {
    let stat = await lstat(candidate);
    if (stat.isSymbolicLink()) return null;
    if (stat.isDirectory()) {
      candidate = path.join(candidate, 'index.html');
      stat = await lstat(candidate);
    }
    if (!stat.isFile() || stat.isSymbolicLink()) return null;
    const resolved = await realpath(candidate);
    if (!resolved.startsWith(root + path.sep)) return null;
    return resolved;
  } catch {
    return null;
  }
}

function upstreamBase(value) {
  if (!value) return null;
  const parsed = new URL(value);
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error('SKOOLING_API_URL non valido');
  }
  return parsed;
}

function upstreamTarget(upstream, originalUrl) {
  const incoming = new URL(originalUrl, 'http://richiesta-locale.invalid');
  const target = new URL(upstream);
  target.pathname = incoming.pathname;
  target.search = incoming.search;
  target.hash = '';
  return target;
}

async function requestBody(req) {
  if (!['POST', 'PUT', 'PATCH'].includes(req.method)) return undefined;
  let body;
  if (req.is('application/json')) {
    body = Buffer.from(JSON.stringify(req.body));
  } else {
    const declared = Number(req.get('content-length'));
    if (Number.isFinite(declared) && declared > MAX_PROXY_BODY) {
      throw Object.assign(new Error('corpo troppo grande'), { status: 413 });
    }
    const chunks = [];
    let bytes = 0;
    for await (const chunk of req) {
      bytes += chunk.length;
      if (bytes > MAX_PROXY_BODY) throw Object.assign(new Error('corpo troppo grande'), { status: 413 });
      chunks.push(chunk);
    }
    body = Buffer.concat(chunks);
  }
  if (body.length > MAX_PROXY_BODY) throw Object.assign(new Error('corpo troppo grande'), { status: 413 });
  return body;
}

export function configuraSkoolingPrivata({
  app,
  pool,
  directory,
  origins,
  verifyFamily,
  tooMany,
  recordFailure,
  clearFailures,
  apiUrl,
  carteUrl,
  createApiToken,
}) {
  const root = realpathSync(path.resolve(directory));
  const upstream = upstreamBase(apiUrl);
  const carte = upstreamBase(carteUrl);

  function validOrigin(req) {
    const origin = req.get('Origin');
    if (!origin) return false;
    if (origins.includes(origin)) return true;
    return process.env.NODE_ENV !== 'production' && origin === `${req.protocol}://${req.get('host')}`;
  }

  function requireOrigin(req, res, next) {
    if (!validOrigin(req)) return res.status(403).json({ errore: 'origine non consentita' });
    next();
  }

  async function session(req) {
    const token = cookieValue(req);
    if (!token) return null;
    const result = await pool.query(
      'select utente, scade from skooling_sessioni where token_hash = $1 and revocata is null and scade > now()',
      [tokenHash(token)],
    );
    return result.rows[0] || null;
  }

  const proxy = (req, res) => forward(req, res, upstream);
  const proxyCarte = (req, res) => forward(req, res, carte);

  async function forward(req, res, destination) {
    let current;
    try {
      current = await session(req);
    } catch {
      return res.status(503).json({ errore: 'accesso temporaneamente non disponibile' });
    }
    if (!current) return res.status(401).json({ errore: 'accesso richiesto' });

    try {
      const headers = { Authorization: `Bearer ${createApiToken(current.utente)}` };
      for (const name of PROXY_REQUEST_HEADERS) {
        const value = req.get(name);
        if (value !== undefined) headers[name] = value;
      }
      const response = await fetch(upstreamTarget(destination, req.originalUrl), {
        method: req.method,
        headers,
        body: await requestBody(req),
        redirect: 'manual',
        signal: AbortSignal.timeout(PROXY_TIMEOUT_MS),
      });
      res.status(response.status);
      for (const name of PROXY_RESPONSE_HEADERS) {
        const value = response.headers.get(name);
        if (value !== null) res.set(name, value);
      }
      if (!response.body) return res.end();
      const stream = Readable.fromWeb(response.body);
      stream.on('error', error => res.destroy(error));
      stream.pipe(res);
    } catch (error) {
      if (error?.status === 413) return res.status(413).json({ errore: 'dati troppo grandi' });
      if (error?.name === 'TimeoutError') return res.status(504).json({ errore: 'servizio Skooling non ha risposto in tempo' });
      return res.status(502).json({ errore: 'servizio Skooling temporaneamente non disponibile' });
    }
  }

  app.get('/accesso', (req, res) => {
    noCache(res);
    res.type('html').send(accessPage(returnPath(req)));
  });

  app.post('/api/skooling/accesso', requireOrigin, async (req, res) => {
    try {
      const mail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
      const password = req.body?.password;
      const address = visitorAddress(req);
      const userKey = `skooling:user-ip:${crypto.createHmac('sha256', process.env.SESSION_SECRET).update(`${mail}|${address}`).digest('hex')}`;
      const addressKey = `skooling:ip:${address}`;
      const throttle = () => res.set('Retry-After', '900').status(429).json({ errore: 'troppi tentativi, riprova tra 15 minuti' });
      if (tooMany(userKey, 5, FIFTEEN_MINUTES) || tooMany(addressKey, 20, FIFTEEN_MINUTES)) return throttle();
      const utente = typeof password === 'string' && password.length <= 256 ? await verifyFamily(mail, password) : null;
      if (!utente) {
        recordFailure(userKey, FIFTEEN_MINUTES);
        recordFailure(addressKey, FIFTEEN_MINUTES);
        return res.status(401).json({ errore: 'mail o password sbagliata' });
      }
      clearFailures(userKey);
      const token = crypto.randomBytes(32).toString('base64url');
      const ttl = sessionTtl(utente);
      const expires = new Date(Date.now() + ttl);
      await pool.query('insert into skooling_sessioni (token_hash, utente, scade) values ($1, $2, $3)', [tokenHash(token), utente, expires]);
      setSessionCookie(res, token, ttl);
      noCache(res);
      res.json({ ok: true });
    } catch {
      res.status(503).json({ errore: 'accesso temporaneamente non disponibile' });
    }
  });

  app.get('/api/skooling/sessione', async (req, res) => {
    try {
      const current = await session(req);
      if (!current) return res.status(401).json({ errore: 'accesso richiesto' });
      res.json({ utente: current.utente });
    } catch {
      res.status(503).json({ errore: 'accesso temporaneamente non disponibile' });
    }
  });

  app.post('/api/skooling/uscita', requireOrigin, async (req, res) => {
    try {
      const token = cookieValue(req);
      if (token) await pool.query('update skooling_sessioni set revocata = now() where token_hash = $1', [tokenHash(token)]);
      clearSessionCookie(res);
      noCache(res);
      res.status(204).end();
    } catch {
      res.status(503).json({ errore: 'accesso temporaneamente non disponibile' });
    }
  });

  if (upstream) {
    app.get('/api/skooling/importa/stato', proxy);
    app.post('/api/skooling/importa', requireOrigin, proxy);
    app.post('/api/skooling/sync/push', requireOrigin, proxy);
    app.get('/api/skooling/sync/pull', proxy);
    app.get('/api/skooling/files/:id', proxy);
  }

  // Le Scintille stanno sul server delle Carte: solo leggere e salvare, niente altro.
  if (carte) {
    app.get('/api/scintille', proxyCarte);
    app.put('/api/scintille', requireOrigin, proxyCarte);
  }

  app.use(async (req, res, next) => {
    if (!['GET', 'HEAD'].includes(req.method) || req.path.startsWith('/api/')) return next();
    let current;
    try { current = await session(req); } catch { return res.status(503).send('Accesso temporaneamente non disponibile'); }
    if (!current) {
      noCache(res);
      if (isPage(req.path)) return res.redirect(302, `/accesso?ritorno=${encodeURIComponent(req.originalUrl)}`);
      return res.status(401).type('text').send('Accesso richiesto');
    }
    const file = await existingPrivateFile(root, req.path);
    // Senza la barra finale i collegamenti della pagina punterebbero alla cartella sbagliata.
    if (file && !req.path.endsWith('/') && path.basename(file) === 'index.html' && path.posix.basename(req.path) !== 'index.html') {
      return res.redirect(302, req.path.replace(/^\/+/, '/') + '/' + (req.originalUrl.includes('?') ? '?' + req.originalUrl.split('?')[1] : ''));
    }
    if (!file) return res.status(404).type('text').send('File non trovato');
    noCache(res);
    res.sendFile(file);
  });
}
