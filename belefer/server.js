// Belefér fotóelemző szerver. Egyetlen feladata: egy (már metaadat nélküli) JPEG-ből ételjavaslatot kérni a Claude-tól.
// Adatvédelem: a képet csak a memóriában tartja a kérés idejére, sehova nem menti, és sem a képet, sem az eredményt nem naplózza.
// Kulcs: ANTHROPIC_API_KEY környezeti változóból (az SDK olvassa) – soha ne kerüljön fájlba vagy gitbe.
import http from "node:http";
import fs from "node:fs";
import nodePath from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import Anthropic from "@anthropic-ai/sdk";

const require = createRequire(import.meta.url);
require("./foods.cjs");                       // globalThis.BELEFER_FOODS / BELEFER_RECIPES
const B = require("./calc.cjs");
const P = require("./prompt.cjs");
const IDX = B.buildIndex(globalThis.BELEFER_FOODS, globalThis.BELEFER_RECIPES);

export const config = {
  port: +(process.env.PORT || 8790),
  host: process.env.BELEFER_HOST || "127.0.0.1",
  // Ha van public/ mappa, a szerver magát az alkalmazást is kiszolgálja (egy domain, egy szolgáltatás).
  staticDir: process.env.BELEFER_STATIC_DIR || nodePath.join(nodePath.dirname(fileURLToPath(import.meta.url)), "public"),
  model: process.env.BELEFER_MODEL || "claude-opus-5-6",
  effort: process.env.BELEFER_EFFORT || "low",
  origin: process.env.BELEFER_ALLOWED_ORIGIN || "https://belefer.eselyasikerhez.hu",
  dailyLimit: +(process.env.BELEFER_DAILY_LIMIT || 300),   // költségvédelem: napi összes elemzés
  perIpHour: +(process.env.BELEFER_PER_IP_HOUR || 20),
  maxBytes: 2_500_000,
};

export function createLimiter(cfg, now = () => Date.now()) {
  let day = "", dayCount = 0; const ips = new Map(); let hour = -1;
  return function check(ip) {
    const t = now(), d = new Date(t).toISOString().slice(0, 10), h = Math.floor(t / 3_600_000);
    if (d !== day) { day = d; dayCount = 0; }
    if (h !== hour) { hour = h; ips.clear(); }           // csak az aktuális órát tartja memóriában, semmit nem ír ki
    if (dayCount >= cfg.dailyLimit) return "daily_limit";
    const n = ips.get(ip) || 0;
    if (n >= cfg.perIpHour) return "rate_limited";
    ips.set(ip, n + 1); dayCount++;
    return null;
  };
}

export async function analyze(client, cfg, b64) {
  const req = {
    model: cfg.model, max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
    output_config: { effort: cfg.effort, format: { type: "json_schema", schema: P.SCHEMA } },
    messages: [{ role: "user", content: [
      { type: "image", source: { type: "base64", media_type: "image/jpeg", data: b64 } },
      { type: "text", text: P.build(IDX) },
    ] }],
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await client.beta.messages.create(req);
    if (res.stop_reason === "schema_enforcement_failed") continue;   // eldobjuk, egyszer újrapróbáljuk
    if (res.stop_reason === "refusal") throw Object.assign(new Error("refused"), { code: "ai_refused" });
    if (res.stop_reason !== "end_turn") throw Object.assign(new Error(res.stop_reason), { code: "ai_failed" });
    const text = res.content.filter(b => b.type === "text").at(-1)?.text;
    let parsed; try { parsed = JSON.parse(text); } catch { throw Object.assign(new Error("bad json"), { code: "ai_failed" }); }
    return P.normalize(parsed, IDX);
  }
  throw Object.assign(new Error("schema"), { code: "ai_failed" });
}

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8" };
function serveStatic(cfg, urlPath, res) {
  if (!cfg.staticDir || !fs.existsSync(cfg.staticDir)) return false;
  let rel; try { rel = decodeURIComponent(urlPath); } catch { return false; }
  if (rel === "" || rel.endsWith("/")) rel += "index.html";
  const root = nodePath.resolve(cfg.staticDir), file = nodePath.resolve(root, "." + rel);
  if (!file.startsWith(root + nodePath.sep)) return false;
  let st; try { st = fs.statSync(file); } catch { return false; }
  if (!st.isFile()) return false;
  const ext = nodePath.extname(file);
  res.writeHead(200, { "Content-Type": TYPES[ext] || "application/octet-stream", "X-Content-Type-Options": "nosniff",
    "Cache-Control": ext === ".html" || file.endsWith("sw.js") ? "no-cache" : "public, max-age=3600",
    "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" });
  fs.createReadStream(file).pipe(res);
  return true;
}

const STATUS = { too_large: 413, bad_image: 400, rate_limited: 429, daily_limit: 503, ai_refused: 422, ai_failed: 502, not_found: 404 };

export function createServer({ client = new Anthropic(), cfg = config, limiter = createLimiter(cfg), log = () => {} } = {}) {
  return http.createServer(async (req, res) => {
    const origins = String(cfg.origin).split(",").map(x => x.trim()).filter(Boolean);
    const reqOrigin = req.headers.origin;
    const send = (code, obj) => {
      res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": origins.includes(reqOrigin) ? reqOrigin : origins[0], "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin", "X-Content-Type-Options": "nosniff" });
      res.end(JSON.stringify(obj));
    };
    const fail = code => { log(code); send(STATUS[code] || 500, { error: code }); };
    const path = (req.url || "").split("?")[0].replace(/\/+$/, "");
    if (req.method === "OPTIONS") return send(204, {});
    if (req.method === "GET" && path.endsWith("/health")) return send(200, { ok: true });
    if (req.method === "GET" && !path.startsWith("/api") && serveStatic(cfg, (req.url || "/").split("?")[0], res)) return;
    if (req.method !== "POST" || !path.endsWith("/analyze")) return fail("not_found");
    if (reqOrigin && !origins.includes(reqOrigin)) return fail("not_found");

    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > cfg.maxBytes * 1.4) return fail("too_large"); chunks.push(c); }
    let b64;
    try { b64 = JSON.parse(Buffer.concat(chunks).toString("utf8")).image; } catch { return fail("bad_image"); }
    chunks.length = 0;
    if (typeof b64 !== "string" || !/^[A-Za-z0-9+/=]+$/.test(b64)) return fail("bad_image");
    const bin = Buffer.from(b64, "base64");
    if (bin.length > cfg.maxBytes) return fail("too_large");
    if (!(bin[0] === 0xff && bin[1] === 0xd8 && bin[2] === 0xff)) return fail("bad_image");   // csak JPEG

    const ip = String(req.headers["x-real-ip"] || String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "");
    const lim = limiter(ip); if (lim) return fail(lim);
    try {
      const out = await analyze(client, cfg, b64);
      log("ok"); send(200, out);
    } catch (e) {
      if (e?.code) return fail(e.code);
      if (e instanceof Anthropic.RateLimitError) return fail("rate_limited");
      return fail("ai_failed");
    }
  });
}

// Próbamód (BELEFER_FAKE=1): nem hív AI-t, mindig ugyanazt a szimulált választ adja – csak helyi teszteléshez.
export const fakeClient = { beta: { messages: { create: async () => ({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({
  items: [{ id: "kifli", name: "Kifli", grams: 90, confidence: "magas" }, { id: "", name: "Ismeretlen feltét", grams: 30, confidence: "alacsony" }],
  question: { item: 0, text: "Hány kifli volt a tányéron?", options: [{ label: "1 db (45 g)", set: { id: "", grams: 45 } }, { label: "2 db (90 g)", set: { id: "", grams: 90 } }] } }) }] }) } } };

if (import.meta.url === `file://${process.argv[1]}`) {
  // Napló: csak eredménykód és időpont – kép, étel, IP nem.
  const fake = process.env.BELEFER_FAKE === "1";
  createServer({ ...(fake ? { client: fakeClient } : {}), log: code => console.log(new Date().toISOString(), code) })
    .listen(config.port, config.host, () => console.log(`Belefér szerver: ${config.host}:${config.port}, ${fake ? "PRÓBAMÓD (nincs AI-hívás)" : "modell: " + config.model}`));
}
