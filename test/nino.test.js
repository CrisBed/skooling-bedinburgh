import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
globalThis.window = globalThis;
await import("../nino/dati.js");
await import("../nino/motore.js");
const N = globalThis.NINO, M = globalThis.NinoMotore;
test("ogni argomento e completo e la spiegazione buona contiene tutte le idee", () => {
  assert.equal(new Set(N.map((a) => a.id)).size, N.length);
  N.forEach((a) => { assert.ok(a.idee.length >= 4 && a.cantonate.length >= 3 && a.vita.length === 2 && a.vere.length >= 3 && a.vere.every((v) => v.length === 2), a.id); assert.deepEqual(M.manca(a, a.buona).map((i) => i[0]), [], a.id); assert.equal(M.manca(a, "boh").length, a.idee.length, a.id); });
});
test("ritorni a 1, 3 e 7 giorni, e domani se da rivedere", () => {
  const g = new Date(2026, 11, 30, 12); let s = null;
  assert.equal((s = M.dopo(s, true, g)).torna, "2026-12-31"); assert.equal((s = M.dopo(s, true, g)).torna, "2027-01-02"); assert.equal((s = M.dopo(s, true, g)).torna, "2027-01-06");
  assert.deepEqual(M.dopo(s, false, g), { volte: 0, torna: "2026-12-31" });
});
test("nessun invio in rete e nessuna Scintilla", () => {
  const t = readFileSync(new URL("../nino/motore.js", import.meta.url), "utf8");
  assert.ok(!/fetch|XMLHttpRequest|sendBeacon|WebSocket|Scintille\./.test(t));
});
