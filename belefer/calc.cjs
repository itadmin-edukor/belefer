// Belefér – közös számítás. Mindkét nézet (Életmód, Diab mód) ugyanezt használja;
// a nézet csak a megjelenítést változtatja, a számokat soha.
(function (root) {
  const KEYS = ["kcal", "ch", "feh", "zsir", "rost"];
  const zero = () => ({ kcal: 0, ch: 0, feh: 0, zsir: 0, rost: 0 });
  const add = (a, b, f = 1) => { for (const k of KEYS) a[k] += (b[k] || 0) * f; return a; };

  // Élelmiszer- és receptindex. A recept 100 g-ra jutó értéke az összetevőkből számolódik.
  function buildIndex(foods, recipes) {
    const idx = {};
    for (const f of foods) idx[f.id] = { ...f, recept: false };
    for (const r of recipes) {
      const sum = zero(); let g = 0;
      for (const o of r.osszetevok) { add(sum, idx[o.id].per100, o.g / 100); g += o.g; }
      const per100 = zero(); add(per100, sum, 100 / g);
      idx[r.id] = { ...r, per100, recept: true };
    }
    return idx;
  }

  // Egy tétel: { uid, id|null, custom|null ({nev, per100}), label, grams|null,
  //   qty: "becsult"|"mert", confirmed: bool }
  function foodOf(item, idx) {
    if (item.custom) return { nev: item.custom.nev, per100: item.custom.per100, forras: "Csomagolás (saját adat)" };
    return item.id && idx[item.id] ? idx[item.id] : null;
  }

  // eatenPct: az étkezésből elfogyasztott rész (0–100), minden tételre egyformán.
  function computeMeal(items, idx, eatenPct = 100) {
    const f = Math.max(0, Math.min(100, eatenPct)) / 100;
    const rows = [], missing = [], diabBlockers = [];
    const total = zero();
    for (const it of items) {
      const food = foodOf(it, idx);
      const g = typeof it.grams === "number" && it.grams >= 0 ? it.grams * f : null;
      let nutr = null;
      if (food && g !== null) { nutr = add(zero(), food.per100, g / 100); add(total, nutr); }
      if (!food) missing.push({ uid: it.uid, label: it.label, ok: "ismeretlen_etel" });
      else if (g === null) missing.push({ uid: it.uid, label: it.label, ok: "nincs_mennyiseg" });
      if (!food || g === null) diabBlockers.push({ uid: it.uid, label: it.label, ok: !food ? "ismeretlen_etel" : "nincs_mennyiseg" });
      else {
        if (it.qty !== "mert") diabBlockers.push({ uid: it.uid, label: it.label, ok: "becsult_mennyiseg" });
        if (!it.confirmed) diabBlockers.push({ uid: it.uid, label: it.label, ok: "nincs_megerositve" });
      }
      rows.push({ uid: it.uid, label: it.label, grams: g, food, nutr, qty: it.qty, confirmed: !!it.confirmed });
    }
    return {
      rows, total, missing, diabBlockers,
      complete: items.length > 0 && missing.length === 0,
      diabReady: items.length > 0 && diabBlockers.length === 0,
    };
  }

  // Nézetállapot: csak a munkamenet memóriájában él, sehova nem küldjük.
  function createView(publicBuild) {
    let mode = "eletmod";
    return {
      get mode() { return mode; },
      diabAvailable: !publicBuild,
      set(m) {
        if (m === "diab" && publicBuild) return false; // nyilvános buildben nem érhető el
        if (m !== "diab" && m !== "eletmod") return false;
        mode = m; return true;
      },
    };
  }

  // Amit a nézet megmutathat: ugyanabból a computeMeal-eredményből.
  function viewTotals(meal, mode) {
    if (mode === "diab") return meal.diabReady ? meal.total : null;
    return meal.total; // Életmód: mindig mutatjuk, hiány esetén „részösszeg” felirattal
  }

  const nf1 = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 1, minimumFractionDigits: 0 });
  const nf0 = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 0 });
  const fmt = (k, v) => (k === "kcal" ? nf0.format(v) : nf1.format(Math.round(v * 10) / 10));

  const api = { KEYS, buildIndex, computeMeal, createView, viewTotals, fmt, zero };
  root.Belefer = api;
  if (typeof module !== "undefined") module.exports = api;
})(globalThis);
