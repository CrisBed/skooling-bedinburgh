const CACHE = 'skooling-c-shell-2026-12-18c1';
const SHELL = [
  '/', '/armonia.css', '/armonia.js', '/studio/', '/studio/importa/', '/studio/importa/app.js', '/studio/importa/upload.js',
  '/accesso.js', '/skooling-config.js', '/scintille.js', '/skooling/sezioni.css',
  '/skooling/model.js', '/skooling/id.js', '/skooling/store.js', '/skooling/api.js', '/skooling/sync.js',
  '/skooling/disegno.js', '/skooling/musica.js', '/skooling/studio-model.js', '/skooling/diario-model.js', '/skooling/studio-page.js',
  '/libri/', '/libri/app.js', '/quaderni/', '/quaderni/app.js',
  '/compiti/', '/compiti/app.js', '/orario/', '/orario/app.js', '/ricordare/', '/ricordare/app.js',
  '/diario/', '/diario/app.js', '/diario/contenuti.js', '/home.js',
  '/vendor/pdf.mjs', '/vendor/pdf.worker.mjs', '/vendor/openjpeg.wasm', '/vendor/jbig2.wasm', '/vendor/qcms_bg.wasm',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    for (const url of SHELL) {
      try { await cache.add(new Request(url, { cache: 'reload' })); } catch { /* disponibile al giro successivo */ }
    }
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('skooling-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  const cached = () => caches.match(event.request, { ignoreSearch: true });
  // rete prima e sempre ricontrollata col server: niente pagine vecchie dalla cache del browser
  const fresca = () => event.request.mode === 'navigate' ? fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(event.request, { cache: 'no-cache' });
  if (url.origin !== location.origin || !SHELL.includes(url.pathname)) {
    event.respondWith(fresca().catch(cached));
    return;
  }
  event.respondWith(fresca().then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(url.pathname, response.clone()));
    return response;
  }).catch(cached));
});
