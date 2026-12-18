const CACHE = 'skooling-b1-shell-v1';
const SHELL = [
  '/', '/accesso.js', '/scintille.js', '/skooling/sezioni.css',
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
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && url.origin === location.origin && SHELL.includes(url.pathname)) caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
    return response;
  })));
});
