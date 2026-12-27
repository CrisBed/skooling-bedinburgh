import { registerHooks } from 'node:module';

const fake = new URL('./fake-pg.mjs', import.meta.url).href;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'pg') return { url: fake, shortCircuit: true };
    return nextResolve(specifier, context);
  },
});
