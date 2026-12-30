import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
globalThis.window = globalThis;
await import("../giochi.js");
await import("../settori/dati.js");
await import("../costituzione/dati.js");
const G = globalThis.Giochi, S = globalThis.SETTORI, C = globalThis.COSTITUZIONE;
test("raffiche: una sola risposta giusta, un perche e domande tutte diverse", () => {
  [S.raffica, C.raffica].forEach((r) => {
    assert.equal(new Set(r.map((d) => d[0])).size, r.length);
    r.forEach((d) => { assert.equal(d.length, 4, d[0]); assert.ok(d[2]); assert.equal(new Set([d[1], ...d[3]]).size, 3, d[0]); });
  });
});
test("smistamenti: la risposta e sempre uno dei pulsanti", () => {
  S.smista.forEach((d) => assert.ok(["Primario", "Secondario", "Terziario"].includes(d[1]) && d[2], d[0]));
  C.legge.forEach((d) => assert.ok(["Passa", "Bocciata"].includes(d[1]) && d[2], d[0]));
});
test("file: passi diversi e mai gia in ordine", () => {
  [...S.fila, ...C.fila].forEach((f) => { assert.equal(new Set(f[1]).size, f[1].length); for (let i = 0; i < 50; i++) assert.notDeepEqual(G.mischiaDiverso(f[1]), f[1]); });
});
test("i numeri scritti nelle pagine sono quelli veri e la medaglia esiste", () => {
  const leggi = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
  const s = leggi("settori/index.html"), c = leggi("costituzione/index.html"), m = leggi("scintille.js");
  assert.ok(s.includes(S.smista.length + " lavori") && s.includes(S.raffica.length + " domande"));
  assert.ok(c.includes(C.legge.length + " leggi") && c.includes(C.raffica.length + " domande"));
  assert.ok(/settori: "/.test(m) && /costituzione: "/.test(m));
});
