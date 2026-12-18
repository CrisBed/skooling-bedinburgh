const CACHE = 'skooling-b1-shell-2026-12-18b2';
const SHELL = [
  '/', '/armonia.css', '/armonia.js', '/studio/', '/accesso.js', '/scintille.js', '/skooling/sezioni.css',
  '/skooling/model.js', '/skooling/id.js', '/skooling/store.js', '/skooling/api.js', '/skooling/sync.js',
  '/skooling/disegno.js', '/skooling/musica.js', '/libri/', '/libri/app.js', '/quaderni/', '/quaderni/app.js',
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
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('skooling-b1-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  const cached = () => caches.match(event.request, { ignoreSearch: true });
  if (url.origin !== location.origin || !SHELL.includes(url.pathname)) {
    event.respondWith(fetch(event.request).catch(cached));
    return;
  }
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(url.pathname, response.clone()));
    return response;
  }).catch(cached));
});
