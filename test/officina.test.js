import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
globalThis.window = globalThis;
await import("../verifiche/dati.js");
await import("../verifiche/motore.js");
const V = globalThis.OFFICINA, M = globalThis.OfficinaMotore, SEZ = ["errori", "vuote", "sistema"];
const tutti = V.flatMap((v) => SEZ.flatMap((s) => v[s].map((x, i) => [v.id + "/" + s + "/" + i, x])));

test("ogni verifica ha tre missioni non vuote e un id unico", () => {
  assert.equal(new Set(V.map((v) => v.id)).size, V.length);
  V.forEach((v) => SEZ.forEach((s) => assert.ok(v[s].length, v.id + " " + s)));
});
test("scelte: opzioni diverse e spiegazione presente", () => {
  tutti.filter(([, x]) => x.t === "c").forEach(([k, x]) => { assert.ok(x.o.length >= 2, k); assert.equal(new Set(x.o).size, x.o.length, k); assert.ok(x.s, k); });
});
test("scrivi: le risposte buone passano, la frase sbagliata no", () => {
  tutti.filter(([, x]) => x.t === "s").forEach(([k, x]) => { x.ok.forEach((o) => assert.ok(M.giusta(x, o), k + " " + o)); assert.ok(!M.giusta(x, x.sb), k); assert.ok(!M.giusta(x, ""), k); });
});
test("aperte: la risposta di esempio contiene tutte le idee, una vuota nessuna", () => {
  tutti.filter(([, x]) => x.t === "a").forEach(([k, x]) => { M.idee(x, x.m).forEach((y) => assert.ok(y.ok, k + " manca " + y.n)); assert.ok(M.idee(x, "non lo so").every((y) => !y.ok), k); });
});
test("maiuscole, spazi, punti e apostrofi curvi non contano", () => {
  assert.ok(M.giusta({ ok: ["i mezzi usano l'elettricità"] }, " I  mezzi usano l’elettricità. "));
  assert.ok(M.giusta({ ok: ["3,(6)"] }, "3, (6)"));
  assert.ok(!M.giusta({ ok: ["0,28"] }, "0,2"));
});
test("pagine pubbliche senza voti ne cognomi", () => {
  ["verifiche/dati.js", "verifiche/index.html", "vita/crescere/index.html", "arco/index.html", "vita/missioni/index.html"].forEach((f) => assert.ok(!/bedin(?!burgh)/i.test(readFileSync(new URL("../" + f, import.meta.url), "utf8").replace(/gabrielbedin\.it|gabrielbedin\\\.it/g, "")), f));
});
