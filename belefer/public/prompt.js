// Közös AI-utasítás és válaszséma: a böngésző (Claude-artifact) és a szerver is ezt használja.
(function (root) {
  function foodList(idx) {
    return Object.values(idx).map(f => `${f.id}: ${f.nev}${f.recept ? " (kész étel)" : ""}`).join("\n");
  }
  function build(idx) {
    return `Egy magyar ételtápérték-alkalmazásnak segítesz. A fotón egy étkezés látható.
Feladat: sorold fel a látható ételeket és becsüld meg a tömegüket grammban. Csak az alábbi listából válassz azonosítót; ha valami nincs benne, az id legyen üres szöveg (""), és adj rövid magyar nevet.
Ha egy kész étel (pl. rakott krumpli, főzelék, rántott hús) látható, a kész étel azonosítóját használd, ne bontsd szét.
Ne minősítsd az ételeket, ne adj egészségügyi vagy étkezési tanácsot.
Ha a fotón nincs étel, az items lista legyen üres.
Ha egy fontos dolog nem dönthető el a fotóból, tegyél fel EGY rövid, hasznos magyar kérdést 2–3 válaszlehetőséggel (a „Nem tudom” lehetőséget nem kell megadnod). Ha nincs kérdés, a question.text legyen üres szöveg.
A question.item a kérdéses tétel sorszáma az items listában (0-tól). Egy válasz beállíthat új azonosítót (set.id, különben "") és/vagy grammot (set.grams, különben 0).
Válasz csak JSON, ebben a formában:
{"items":[{"id":"kifli","name":"Kifli","grams":45,"confidence":"magas|közepes|alacsony"}],
 "question":{"item":0,"text":"kérdés vagy üres","options":[{"label":"válasz","set":{"id":"","grams":30}}]}}
Azonosítók:
${foodList(idx)}`;
  }
  const SCHEMA = {
    type: "object", additionalProperties: false, required: ["items", "question"],
    properties: {
      items: { type: "array", items: { type: "object", additionalProperties: false, required: ["id", "name", "grams", "confidence"],
        properties: { id: { type: "string" }, name: { type: "string" }, grams: { type: "number" },
          confidence: { type: "string", enum: ["magas", "közepes", "alacsony"] } } } },
      question: { type: "object", additionalProperties: false, required: ["item", "text", "options"],
        properties: { item: { type: "integer" }, text: { type: "string" },
          options: { type: "array", items: { type: "object", additionalProperties: false, required: ["label", "set"],
            properties: { label: { type: "string" }, set: { type: "object", additionalProperties: false, required: ["id", "grams"],
              properties: { id: { type: "string" }, grams: { type: "number" } } } } } } } },
    },
  };
  // Bármilyen (akár hibás) AI-válaszból biztonságos, egységes alakot készít.
  function normalize(r, idx) {
    const items = (Array.isArray(r?.items) ? r.items : []).slice(0, 15).map(x => {
      const id = x && typeof x.id === "string" && idx[x.id] ? x.id : null;
      const g = Number.isFinite(+x?.grams) && +x.grams > 0 && +x.grams < 5000 ? Math.round(+x.grams) : null;
      return { id, name: String(x?.name || (id ? idx[id].nev : "Ismeretlen étel")).slice(0, 60), grams: g,
        confidence: ["magas", "közepes", "alacsony"].includes(x?.confidence) ? x.confidence : "alacsony" };
    });
    let question = null;
    const q = r?.question;
    if (q && typeof q.text === "string" && q.text.trim() && Number.isInteger(q.item) && items[q.item]) {
      const options = (Array.isArray(q.options) ? q.options : []).slice(0, 4).map(o => {
        const sid = typeof o?.set?.id === "string" && idx[o.set.id] ? o.set.id : undefined;
        const sg = Number.isFinite(+o?.set?.grams) && +o.set.grams > 0 && +o.set.grams < 5000 ? Math.round(+o.set.grams) : undefined;
        return { label: String(o?.label || "").slice(0, 60), set: { id: sid, grams: sg } };
      }).filter(o => o.label && (o.set.id || o.set.grams));
      if (options.length) question = { item: q.item, text: q.text.slice(0, 160), options };
    }
    return { items, question };
  }
  const api = { build, SCHEMA, normalize };
  root.BeleferPrompt = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(globalThis);
