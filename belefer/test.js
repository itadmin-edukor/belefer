// A szerver ellenőrzései hamis AI-klienssel: nem hív valódi API-t, nem kerül pénzbe.
import test from "node:test";
import assert from "node:assert/strict";
import { createServer, createLimiter, analyze, config } from "./server.js";

const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]).toString("base64");
const reply = (obj, stop = "end_turn") => ({ stop_reason: stop, content: [{ type: "text", text: JSON.stringify(obj) }] });
function fake(...replies) { const calls = []; return { calls, beta: { messages: { create: async r => { calls.push(r); const x = replies.shift(); if (x instanceof Error) throw x; return x; } } } }; }
const good = { items: [{ id: "kifli", name: "Kifli", grams: 90, confidence: "magas" }, { id: "valami", name: "Házi szósz", grams: 40, confidence: "alacsony" }],
  question: { item: 1, text: "Mennyi szósz volt?", options: [{ label: "1 evőkanál", set: { id: "", grams: 15 } }, { label: "rossz", set: { id: "", grams: 0 } }] } };

async function post(srv, body, headers = {}) {
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const { port } = srv.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/belefer/analyze`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  } finally { srv.close(); }
}

test("jó válasz: ismert azonosító marad, ismeretlen null lesz, rossz válaszlehetőség kiesik", async () => {
  const c = fake(reply(good));
  const r = await post(createServer({ client: c }), { image: JPEG });
  assert.equal(r.status, 200);
  assert.equal(r.body.items[0].id, "kifli"); assert.equal(r.body.items[1].id, null);
  assert.equal(r.body.question.options.length, 1);
});
test("a kérés a sémát, a fallbacket és a beállított modellt használja", async () => {
  const c = fake(reply(good));
  await post(createServer({ client: c }), { image: JPEG });
  const q = c.calls[0];
  assert.equal(q.model, config.model); assert.equal(q.fallbacks, "default");
  assert.equal(q.output_config.format.type, "json_schema");
  assert.equal(q.messages[0].content[0].source.media_type, "image/jpeg");
});
test("a nézet (Életmód/Diab) és semmilyen személyes adat nem kerül az AI-kérésbe", async () => {
  const c = fake(reply(good));
  await post(createServer({ client: c }), { image: JPEG, mode: "diab", name: "Teszt Elek" });
  const s = JSON.stringify(c.calls[0]);
  assert.ok(!/diab|Teszt Elek/i.test(s.replace(/"data":"[^"]*"/, "")));
});
test("nem JPEG kép elutasítva, AI-hívás nélkül", async () => {
  const c = fake();
  const r = await post(createServer({ client: c }), { image: Buffer.from("GIF89a").toString("base64") });
  assert.equal(r.status, 400); assert.equal(c.calls.length, 0);
});
test("túl nagy kép elutasítva", async () => {
  const c = fake();
  const r = await post(createServer({ client: c, cfg: { ...config, maxBytes: 4 } }), { image: JPEG });
  assert.equal(r.status, 413); assert.equal(c.calls.length, 0);
});
test("idegen oldalról érkező kérés elutasítva", async () => {
  const c = fake(reply(good));
  const r = await post(createServer({ client: c }), { image: JPEG }, { Origin: "https://rossz.example" });
  assert.equal(r.status, 404); assert.equal(c.calls.length, 0);
});
test("sémahiba után egy újrapróbálás, utána siker", async () => {
  const c = fake({ stop_reason: "schema_enforcement_failed", content: [] }, reply(good));
  const r = await post(createServer({ client: c }), { image: JPEG });
  assert.equal(r.status, 200); assert.equal(c.calls.length, 2);
});
test("elutasítás és hibás JSON érthető hibakódot ad", async () => {
  assert.equal((await post(createServer({ client: fake({ stop_reason: "refusal", content: [] }) }), { image: JPEG })).body.error, "ai_refused");
  assert.equal((await post(createServer({ client: fake({ stop_reason: "end_turn", content: [{ type: "text", text: "{nem json" }] }) }), { image: JPEG })).body.error, "ai_failed");
});
test("óránkénti és napi keret működik", () => {
  let t = Date.UTC(2027, 0, 5, 10);
  const lim = createLimiter({ dailyLimit: 3, perIpHour: 2 }, () => t);
  assert.equal(lim("a"), null); assert.equal(lim("a"), null); assert.equal(lim("a"), "rate_limited");
  assert.equal(lim("b"), null); assert.equal(lim("c"), "daily_limit");
  t += 24 * 3600_000; assert.equal(lim("a"), null);
});
test("a napló csak eredménykódot kap, ételt vagy képet nem", async () => {
  const logs = []; const c = fake(reply(good));
  await post(createServer({ client: c, log: x => logs.push(x) }), { image: JPEG });
  assert.deepEqual(logs, ["ok"]);
});
test("statikus kiszolgálás: az app betölt, a mappán kívüli fájl nem érhető el", async () => {
  const fsm = await import("node:fs"), os = await import("node:os"), p = await import("node:path");
  const dir = fsm.mkdtempSync(p.join(os.tmpdir(), "belefer-")); fsm.writeFileSync(p.join(dir, "index.html"), "<h1>ok</h1>");
  const srv = createServer({ client: fake(), cfg: { ...config, staticDir: dir } });
  await new Promise(r => srv.listen(0, "127.0.0.1", r)); const { port } = srv.address();
  try {
    const a = await fetch(`http://127.0.0.1:${port}/`); assert.equal(a.status, 200); assert.match(await a.text(), /ok/);
    assert.equal(a.headers.get("x-robots-tag"), "noindex, nofollow");
    for (const bad of ["/../server.js", "/%2e%2e/server.js", "/..%2fpackage.json"]) {
      const r = await fetch(`http://127.0.0.1:${port}${bad}`); assert.notEqual(r.status, 200, bad);
    }
  } finally { srv.close(); fsm.rmSync(dir, { recursive: true }); }
});
