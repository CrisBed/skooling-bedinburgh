import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

async function workerHarness(fetchResult) {
  const listeners = {};
  const old = { body: 'vecchio' };
  const cache = { add: async () => {}, put: async () => {} };
  const context = {
    URL,
    Request,
    location: { origin: 'https://skooling.bedinburgh.net' },
    fetch: async () => {
      if (fetchResult instanceof Error) throw fetchResult;
      return fetchResult;
    },
    caches: {
      match: async () => old,
      open: async () => cache,
      keys: async () => [],
      delete: async () => true,
    },
    self: {
      addEventListener: (name, handler) => { listeners[name] = handler; },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
    },
  };
  vm.runInNewContext(await readFile(new URL('../skooling/sw.js', import.meta.url), 'utf8'), context);
  let response;
  listeners.fetch({
    request: { method: 'GET', url: 'https://skooling.bedinburgh.net/libri/app.js' },
    respondWith: promise => { response = promise; },
  });
  return response;
}

test('la shell usa la rete quando è disponibile', async () => {
  const fresh = { body: 'nuovo', ok: true, clone() { return this; } };
  assert.equal((await workerHarness(fresh)).body, 'nuovo');
});

test('la shell ripiega sulla cache quando manca la rete', async () => {
  assert.equal((await workerHarness(new Error('offline'))).body, 'vecchio');
});

test('la shell offline comprende tutte le sezioni della Fase C', async () => {
  const source = await readFile(new URL('../skooling/sw.js', import.meta.url), 'utf8');
  for (const path of ['/compiti/', '/orario/', '/ricordare/', '/diario/', '/home.js', '/skooling/studio-model.js', '/skooling/diario-model.js']) {
    assert.match(source, new RegExp(`['"]${path.replaceAll('/', '\\/')}['"]`), path);
  }
});
