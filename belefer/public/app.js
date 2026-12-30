{
const B = window.Belefer;
const PUBLIC = window.BELEFER_PUBLIC === true;
const IDX = B.buildIndex(window.BELEFER_FOODS, window.BELEFER_RECIPES);
const view = B.createView(PUBLIC);            // csak memóriában, a munkamenet idejére
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const N = { kcal: ["Energia", "kcal"], ch: ["Szénhidrát", "g"], feh: ["Fehérje", "g"], zsir: ["Zsír", "g"], rost: ["Rost", "g"] };
const WHY = { ismeretlen_etel: "nincs azonosított étel", nincs_mennyiseg: "nincs mennyiség", becsult_mennyiseg: "becsült, nem mért mennyiség", nincs_megerositve: "az étel nincs megerősítve" };

let S = { screen: "start", items: [], eaten: 100, question: null, demo: false, seq: 1 };
const uid = () => S.seq++;
let photoBlob = null, photoUrl = null, sample = null;

// ---------- képernyők ----------
function show(name) {
  S.screen = name;
  for (const v of ["start", "foto", "meal", "teszt"]) $("v-" + v).hidden = v !== name;
  $("bar").hidden = name !== "meal";
  document.body.dataset.screen = name;
  window.scrollTo(0, 0);
  if (name === "meal") renderMeal();
  if (name === "teszt") runTests();
}
function renderMode() {
  $("modeBox").hidden = !view.diabAvailable;
  $("mEletmod").setAttribute("aria-pressed", view.mode === "eletmod");
  $("mDiab").setAttribute("aria-pressed", view.mode === "diab");
  $("safety").hidden = view.mode !== "diab";
}
function setMode(m) { if (view.set(m)) { renderMode(); if (S.screen === "meal") renderMeal(); } }

// ---------- étkezés ----------
const findItem = u => S.items.find(i => i.uid === u);
function newItem(id, grams, extra = {}) {
  const f = id ? IDX[id] : null;
  return { uid: uid(), id, custom: null, label: f ? f.nev : "Ismeretlen étel", grams, qty: "becsult", confirmed: false, ...extra };
}

function tiles(t) {
  return `<div class="tiles">${B.KEYS.map(k => `<div class="tile n-${k}"><span>${N[k][0]}</span><b>${B.fmt(k, t[k])}<small>${k === "kcal" ? "" : " g"}</small></b></div>`).join("")}</div>`;
}
function missList(list) {
  const seen = new Map();
  for (const m of list) seen.set(m.uid + m.ok, `<li>${esc(m.label)}: ${WHY[m.ok]}</li>`);
  return `<ul class="miss">${[...seen.values()].join("")}</ul>`;
}

const TODO = { ismeretlen_etel: "válaszd ki az ételt", nincs_mennyiseg: "add meg a grammot", becsult_mennyiseg: "mérd le", nincs_megerositve: "erősítsd meg" };
const EST = `<p class="sumnote">A tápértékek becslések. A fotón nem mindig látszik minden összetevő vagy az adag pontos mérete. Ellenőrizd a mennyiségeket és a csomagoláson szereplő adatokat.</p>`, SAFE = `<p class="sumnote safe">Az értékek tájékoztató jellegűek. Ne használd őket inzulinadag vagy más kezelés meghatározására.</p>`;
function renderSummary(meal) {
  const box = $("summary");
  if (!S.items.length) { box.innerHTML = `<h2>Összesen</h2><p class="fine">Adj hozzá ételt, és itt látod az összesítést.</p>`; return; }
  if (view.mode === "diab") {
    // Egy nagy szám felül: a becsült összes szénhidrát. Pipa csak akkor, ha minden tétel mért és megerősített.
    const ready = meal.diabReady;
    const todo = new Map();
    for (const b of meal.diabBlockers) { if (!todo.has(b.uid)) todo.set(b.uid, []); todo.get(b.uid).push(TODO[b.ok]); }
    const left = meal.rows.filter(r => !r.nutr).length, unchecked = todo.size - left, done = meal.rows.length - todo.size;
    const notes = [left ? `${left} tétel nincs benne` : "", unchecked ? `${unchecked} tétel még nem mért vagy nem megerősített` : ""].filter(Boolean);
    box.innerHTML = `<div class="hcard${ready ? "" : " est"}"><span class="badge" aria-hidden="true">${ready ? '<svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg>' : "≈"}</span>
        <div><p class="hlbl">${ready ? "Összesen · mért és megerősített" : "Becsült összesen"}</p><div class="big">${B.fmt("ch", meal.total.ch)} g <small>szénhidrát</small></div>
        ${notes.length ? `<p class="hnote">${esc(notes.join(" · "))}</p>` : ""}</div></div>
      <h2 class="sub">Tételenként</h2>
      <ul class="clist">${meal.rows.map(r => { const t = todo.get(r.uid);
        return `<li><button type="button" class="crow" data-act="goto" data-u="${r.uid}">
          <span class="cname">${esc(r.label.replace(/\s*\(.*$/, ""))}<small class="${t ? "todo" : "ok"}">${t ? esc(t.join(" · ")) : "✓ kész"}</small></span>
          <span class="cval">${r.nutr ? `<b>${B.fmt("ch", r.nutr.ch)}</b> g` : `<b>–</b>`}</span></button></li>`; }).join("")}</ul>
      ${ready ? "" : `<div class="prog" role="img" aria-label="${done} / ${meal.rows.length} tétel kész"><i style="width:${Math.round(done / meal.rows.length * 100)}%"></i></div>
      <p class="fine">Kész: ${done} / ${meal.rows.length} tétel. Mérd le és erősítsd meg a tételeket a pontosabb összeghez. Koppints egy tételre a javításhoz.</p>`}
      <details><summary>Teljes tápérték</summary>${tiles(meal.total)}</details>${EST}${SAFE}`;
    return;
  }
  const part = !meal.complete;
  box.innerHTML = `<h2>${part ? "Részösszeg" : "Összesen"} <span class="soft">becslés</span></h2>${tiles(meal.total)}
    ${part ? `<p class="fine">A részösszegből hiányzik:</p>${missList(meal.missing)}` : ""}${EST}`;
}

function itemHtml(row, it) {
  const f = row.food;
  const meta = [row.grams === null ? "mennyiség hiányzik" : `${B.fmt("ch", row.grams)} g`, it.qty === "mert" ? "mért" : "becsült"];
  if (f && f.recept) meta.push("becsült recept");
  if (it.custom) meta.push("csomagolásról");
  if (it.from === "ai") meta.push("AI-javaslat");
  if (!f) meta.push("ismeretlen étel");
  const g = it.grams === null || it.grams === undefined ? "" : it.grams;
  const diab = view.mode === "diab";
  const head = row.nutr ? (diab ? `<span class="ival n-ch"><b>${B.fmt("ch", row.nutr.ch)}</b> g szénhidrát</span>` : `<span class="ival"><b>${B.fmt("kcal", row.nutr.kcal)}</b> kcal</span>`) : "";
  const line = row.nutr ? `<div class="nut">${B.KEYS.map(k => `<span class="n-${k}"><i></i>${N[k][0]} <b>${B.fmt(k, row.nutr[k])}</b>${k === "kcal" ? " kcal" : " g"}</span>`).join("")}</div>` : "";
  const nut = row.nutr
    ? (diab ? `<details><summary>Teljes tápérték</summary>${line}</details>` : line) + `<p class="src">${esc(f.forras)}</p>`
    : `<p class="warn">${!f ? "Válassz ételt a listából, vagy írd be a csomagolás adatait." : "Add meg a mennyiséget grammban."} Addig ez a tétel nincs benne az összegben.</p>`;
  let ing = "";
  if (f && f.recept) {
    const tot = f.osszetevok.reduce((a, o) => a + o.g, 0);
    ing = `<details><summary>Összetevők (tipikus recept)</summary><ul class="ing">${f.osszetevok.map(o => `<li>${esc(IDX[o.id].nev)}: ${Math.round(o.g / tot * 100)}%</li>`).join("")}</ul>
      <button type="button" class="btn small" data-act="explode" data-u="${it.uid}">Saját összetevőket adok meg</button></details>`;
  }
  const portion = f && f.adag ? `<button type="button" class="chip" data-act="adag" data-u="${it.uid}">+ ${esc(f.adagNev)} (${f.adag} g)</button>` : "";
  const flag = !row.nutr || (diab && (!it.confirmed || it.qty !== "mert"));
  return `<li class="item${flag ? " bad" : ""}" id="it${it.uid}">
    <div class="ihead"><button type="button" class="iname" data-act="pick" data-u="${it.uid}" aria-label="Étel cseréje: ${esc(it.label)}">${esc(it.label)}</button>${head}
      <button type="button" class="del" data-act="del" data-u="${it.uid}" aria-label="${esc(it.label)} törlése">×</button></div>
    <p class="meta">${meta.join(" · ")}</p>
    ${nut}
    <div class="qrow">
      <label class="sr" for="g${it.uid}">Mennyiség grammban</label>
      <span class="gram"><input id="g${it.uid}" inputmode="decimal" type="number" min="0" step="1" value="${g}" placeholder="–" data-act="grams" data-u="${it.uid}"><span>g</span></span>
      <span class="seg" role="group" aria-label="Mennyiség típusa">
        <button type="button" data-act="qty" data-v="becsult" data-u="${it.uid}" aria-pressed="${it.qty !== "mert"}">Becsült</button>
        <button type="button" data-act="qty" data-v="mert" data-u="${it.uid}" aria-pressed="${it.qty === "mert"}">Mért</button>
      </span>
      ${portion}
    </div>
    <label class="conf"><input type="checkbox" data-act="conf" data-u="${it.uid}" ${it.confirmed ? "checked" : ""} ${f ? "" : "disabled"}> Az étel egyezik</label>
    ${ing}
  </li>`;
}

function renderQuestion() {
  const q = S.question, box = $("question");
  if (!q || !findItem(q.uid)) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="qcard"><p>${esc(q.text)}</p>${q.options.map((o, i) => `<button type="button" class="chip" data-act="ans" data-i="${i}">${esc(o.label)}</button>`).join("")}
    <button type="button" class="chip" data-act="ans" data-i="-1">Nem tudom</button></div>`;
}

function renderHero() {
  const src = photoUrl || (S.demo && S.img) || "";
  const th = $("thumb");
  th.style.backgroundImage = src ? `url("${src}")` : "";
  th.classList.toggle("has", !!src);
  $("credit").hidden = !(S.demo && S.credit && !photoUrl);
  $("credit").textContent = S.credit ? "Mintafotó: " + S.credit : "";
  const n = S.items.length;
  $("mealTitle").textContent = n ? S.items[0].label.replace(/\s*\(.*$/, "") + (n > 1 ? ` és még ${n - 1}` : "") : "Új tányér";
  $("mealDate").textContent = new Intl.DateTimeFormat("hu-HU", { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date());
}
function renderMeal() {
  const meal = B.computeMeal(S.items, IDX, S.eaten);
  $("demoTag").hidden = !S.demo; renderHero();
  renderQuestion(); renderSummary(meal);
  const byU = new Map(meal.rows.map(r => [r.uid, r]));
  const focus = document.activeElement && document.activeElement.id;
  $("items").innerHTML = S.items.map(it => itemHtml(byU.get(it.uid), it)).join("");
  $("empty").hidden = S.items.length > 0;
  document.querySelectorAll(".eaten button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.e === S.eaten));
  if (focus && $(focus)) { const el = $(focus); el.focus(); if (el.type === "number") { const v = el.value; el.value = ""; el.value = v; } }
  save();
}

// Mennyiség gépelésekor csak az összegek és a sor tápértékei frissülnek, a mező nem rajzolódik újra.
let typing = null;
document.addEventListener("input", e => {
  const t = e.target; if (t.dataset.act !== "grams") return;
  const it = findItem(+t.dataset.u); const v = t.value.trim().replace(",", ".");
  it.grams = v === "" || isNaN(+v) ? null : Math.max(0, +v);
  clearTimeout(typing); typing = setTimeout(renderMeal, 350);
  renderSummary(B.computeMeal(S.items, IDX, S.eaten));
});

document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const it = b.dataset.u ? findItem(+b.dataset.u) : null;
  switch (b.dataset.act) {
    case "del": S.items = S.items.filter(x => x !== it); break;
    case "qty": it.qty = b.dataset.v; break;
    case "conf": it.confirmed = b.checked; break;
    case "adag": { const f = it.custom ? null : IDX[it.id]; if (f) { it.grams = (it.grams || 0) + f.adag; it.qty = "becsult"; } break; }
    case "pick": openPicker(it); return;
    case "goto": { const el = $("it" + it.uid); if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1200); } return; }
    case "explode": explode(it); break;
    case "ans": answer(+b.dataset.i); break;
    default: return;
  }
  renderMeal();
});

// Recept helyett a saját összetevők: a tétel tömegéhez arányosan, szerkeszthetően.
function explode(it) {
  const f = IDX[it.id]; const tot = f.osszetevok.reduce((a, o) => a + o.g, 0); const g = it.grams ?? f.adag;
  const parts = f.osszetevok.map(o => newItem(o.id, Math.round(o.g / tot * g), { from: "recept" }));
  S.items.splice(S.items.indexOf(it), 1, ...parts);
}
function answer(i) {
  const q = S.question; const it = findItem(q.uid);
  if (i >= 0) {
    const o = q.options[i].set || {};
    if (o.id && IDX[o.id]) { it.id = o.id; it.custom = null; it.label = IDX[o.id].nev; }
    if (typeof o.grams === "number") it.grams = o.grams;
    if (o.qty === "mert" || o.qty === "becsult") it.qty = o.qty;
  }
  S.question = null;
}

$("addItem").onclick = () => openPicker(null);
$("newMeal").onclick = () => { dropPhoto(); S = { ...S, items: [], eaten: 100, question: null, demo: false }; location.hash = ""; show("start"); };
document.querySelectorAll(".eaten button").forEach(b => b.onclick = () => { S.eaten = +b.dataset.e; renderMeal(); });
$("manual").onclick = () => { dropPhoto(); S.items = []; S.question = null; S.demo = false; show("meal"); openPicker(null); };
$("home").onclick = () => { location.hash = ""; show("start"); };
$("mEletmod").onclick = () => setMode("eletmod");
$("mDiab").onclick = () => setMode("diab");

// ---------- választó (keresés, csomagolás, ismeretlen) ----------
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
let pickTarget = null;
function openPicker(it) {
  pickTarget = it;
  $("sheetTitle").textContent = it ? "Étel cseréje" : "Étel hozzáadása";
  $("sheetBody").innerHTML = `<input class="search" id="q" type="search" placeholder="Keresés, pl. kifli, rizs, főzelék" autocomplete="off" aria-label="Étel keresése">
    <ul class="res" id="res"></ul>
    <div class="actions"><button type="button" class="btn small" id="toCustom">Nincs a listában: adat a csomagolásról</button>
    <button type="button" class="btn small" id="toUnknown">Ismeretlen étel felvétele</button></div>`;
  const list = Object.values(IDX).sort((a, b) => a.nev.localeCompare(b.nev, "hu"));
  const draw = () => {
    const q = norm($("q").value.trim());
    const hits = list.filter(f => !q || norm(f.nev + " " + f.kereso).includes(q)).slice(0, 40);
    $("res").innerHTML = hits.map(f => `<li><button type="button" data-pick="${f.id}">${esc(f.nev)}<small>${f.recept ? "Becsült recept" : esc(f.forras)} · ${esc(f.adagNev)} ≈ ${f.adag} g</small></button></li>`).join("")
      || `<li class="fine">Nincs találat. Írd be a csomagolás adatait, vagy vedd fel ismeretlenként.</li>`;
  };
  $("q").oninput = draw; draw();
  $("res").onclick = e => { const b = e.target.closest("[data-pick]"); if (b) choose(b.dataset.pick); };
  $("toCustom").onclick = customForm;
  $("toUnknown").onclick = () => { const v = $("q").value.trim(); put(newItem(null, null, { label: v || "Ismeretlen étel" })); };
  $("sheet").showModal(); setTimeout(() => $("q").focus(), 50);
}
function put(item) {
  if (pickTarget) { Object.assign(pickTarget, { id: item.id, custom: item.custom, label: item.label, confirmed: !!item.id || !!item.custom }); }
  else S.items.push(item);
  $("sheet").close(); if (S.screen !== "meal") show("meal"); else renderMeal();
}
function choose(id) {
  const f = IDX[id];
  put(newItem(id, pickTarget ? pickTarget.grams : f.adag, { confirmed: true, from: "kezi" }));
}
function customForm() {
  $("sheetTitle").textContent = "Adat a csomagolásról";
  $("sheetBody").innerHTML = `<label class="full">Étel neve<input id="cNev" autocomplete="off"></label>
    <p class="fine">Írd be a csomagoláson szereplő értékeket 100 grammra.</p>
    <div class="grid2">${B.KEYS.map(k => `<label>${N[k][0]} (${N[k][1]}/100 g)<input id="c_${k}" type="number" inputmode="decimal" min="0" step="0.1"></label>`).join("")}
    <label>Elfogyasztott mennyiség (g)<input id="cG" type="number" inputmode="decimal" min="0"></label></div>
    <div class="actions"><button type="button" class="btn primary" id="cOk">Hozzáadás</button></div>`;
  $("cOk").onclick = () => {
    const per100 = {}; for (const k of B.KEYS) per100[k] = +(($("c_" + k).value || "0").replace(",", ".")) || 0;
    const nev = $("cNev").value.trim() || "Saját étel"; const g = $("cG").value.trim();
    put({ uid: uid(), id: null, custom: { nev, per100 }, label: nev, grams: g === "" ? null : +g, qty: g === "" ? "becsult" : "mert", confirmed: true, from: "kezi" });
  };
}
$("sheetClose").onclick = () => $("sheet").close();

// ---------- fotó → AI ----------
function onPhoto(file) {
  if (!file) return;
  dropPhoto();
  photoUrl = URL.createObjectURL(file); photoBlob = file;
  $("preview").src = photoUrl; $("aiMsg").hidden = true; $("analyze").disabled = false;
  show("foto");
}
$("camIn").onchange = e => { onPhoto(e.target.files[0]); e.target.value = ""; };
$("upIn").onchange = e => { onPhoto(e.target.files[0]); e.target.value = ""; };
$("cancelFoto").onclick = () => { dropPhoto(); show(S.items.length ? "meal" : "start"); };
function dropPhoto() { if (photoUrl) URL.revokeObjectURL(photoUrl); photoUrl = photoBlob = null; $("preview").removeAttribute("src"); }

// Újrarajzolás vásznon: a metaadatok (EXIF, GPS) nem kerülnek át, a kép 1024 px-re kicsinyül.
async function cleanImage(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const s = Math.min(1, 1024 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.();
  return new Promise(r => c.toBlob(r, "image/jpeg", 0.85));
}
// AI-hívás: az artifactban a beépített mintavétel, az önálló webes változatban a saját szerver.
async function aiAnalyze(img) {
  if (window.BELEFER_API) {
    const b64 = await new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1]); fr.onerror = no; fr.readAsDataURL(img); });
    const res = await fetch(window.BELEFER_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: b64 }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error("api"), { code: body.error || "failed" });
    return body;
  }
  return BeleferPrompt.normalize(await sample.json(BeleferPrompt.build(IDX), { images: [img], modelTier: "default" }), IDX);
}
$("analyze").onclick = async () => {
  const msg = $("aiMsg");
  if (!sample && !window.BELEFER_API) { msg.textContent = "Az AI-felismerés itt nem érhető el. Kézzel is felviheted az ételeket."; msg.hidden = false; return; }
  $("analyze").disabled = true; msg.hidden = false; msg.textContent = "Elemzés folyamatban…";
  try {
    const img = await cleanImage(photoBlob);
    photoBlob = null; // a hős-kép csak memóriában marad az étkezés végéig
    const r = await aiAnalyze(img);
    const items = r.items.map(x => newItem(x.id, x.grams, { label: x.id ? IDX[x.id].nev : x.name, from: "ai" }));
    S.items = items; S.demo = false; S.eaten = 100; S.question = null;
    const q = r.question;
    if (q && items[q.item]) S.question = { uid: items[q.item].uid, text: q.text, options: q.options };
    if (!items.length) { msg.textContent = "Nem ismertünk fel ételt. Add meg kézzel."; S.items = []; }
    show("meal");
  } catch (err) {
    $("analyze").disabled = false;
    msg.textContent = err?.code === "not_granted" ? "Az AI-elemzéshez nem adtál engedélyt. Kézzel is felviheted az ételeket."
      : err?.code === "rate_limited" ? "Most túl sok kérés érkezett. Próbáld újra kicsit később, vagy add meg kézzel."
      : err?.code === "daily_limit" ? "Mára elfogyott az AI-elemzések kerete. Kézzel most is felviheted az ételeket."
      : err?.code === "too_large" ? "A kép túl nagy. Próbáld újra egy másik fotóval."
      : "Az elemzés nem sikerült. Próbáld újra, vagy add meg kézzel.";
  }
};

// ---------- szimulált minták ----------
const DEMOS = {
  "minta-egyszeru": () => ({ img: "img/kifli.jpg", credit: "Hu Totya, CC BY-SA 4.0, Wikimedia Commons", items: [
      newItem("kifli", 90, { qty: "mert", confirmed: true, from: "ai", label: "Kifli (2 db)" })], q: null }),
  "minta-rakott": () => { const t = newItem("tejfol", null, { from: "ai", label: "Tejföl a tetején" });
    return { img: "img/rakott.jpg", credit: "Christo, CC BY-SA 4.0, Wikimedia Commons",
      items: [newItem("rakott_krumpli", 350, { from: "ai" }), t, newItem(null, 80, { from: "ai", label: "Házi saláta" })],
      q: { uid: t.uid, text: "Mennyi tejföl volt a tetején?", options: [{ label: "1 evőkanál (15 g)", set: { grams: 15 } }, { label: "2 evőkanál (30 g)", set: { grams: 30 } }] } }; },
  "minta-javitas": () => { const r = newItem("rizs_fott", 70, { qty: "mert", from: "ai" });
    return { img: "img/csirke.jpg", credit: "Namillionairee, CC BY 2.0, Flickr",
      items: [r, newItem("csirkemell", 120, { from: "ai" }), newItem("paradicsom", 60, { from: "ai" }), newItem("uborka", 40, { from: "ai" })],
      q: { uid: r.uid, text: "A rizst főzés előtt vagy után mérted le?", options: [{ label: "Főzés előtt", set: { id: "rizs_nyers" } }, { label: "Főzés után", set: { id: "rizs_fott" } }] } }; },
};
function route() {
  const h = location.hash.slice(1);
  if (h === "teszt") return show("teszt");
  const d = h.replace(/-(diab|utan)$/, "");
  if (DEMOS[d]) {
    const x = DEMOS[d](); S.items = x.items; S.question = x.q; S.demo = true; S.eaten = 100; S.img = x.img; S.credit = x.credit;
    if (h.endsWith("-diab")) view.set("diab"); renderMode();
    if (h.endsWith("-utan") && S.question) answer(0);
    return show("meal");
  }
  if (!h && S.screen === "meal" && S.items.length) return show("meal");
  show("start");
}
window.addEventListener("hashchange", route);

// ---------- beépített ellenőrzések (#teszt) ----------
function runTests() {
  const out = []; const ok = (n, c) => out.push(`<li>${c ? "✅" : "❌"} ${esc(n)}</li>`);
  const m1 = DEMOS["minta-egyszeru"]().items, meal = B.computeMeal(m1, IDX);
  ok("Ugyanaz az étkezés két nézetben azonos összeget ad", JSON.stringify(B.viewTotals(meal, "eletmod")) === JSON.stringify(B.viewTotals(meal, "diab")));
  const m2 = B.computeMeal(DEMOS["minta-rakott"]().items, IDX);
  ok("Hiányzó mennyiség esetén Diab módban nincs „mért és megerősített” összeg", B.viewTotals(m2, "diab") === null && m2.missing.length > 0);
  const pub = B.createView(true);
  ok("Nyilvános buildben a Diab mód nem kapcsolható be", pub.set("diab") === false && pub.mode === "eletmod");
  ok(`Ez a build: ${PUBLIC ? "nyilvános (Diab mód kikapcsolva)" : "privát prototípus"}`, true);
  $("tests").innerHTML = out.join("");
}

// ---------- állapot (csak újratöltéskor, a nézet nélkül) ----------
function save() { window.claude?.hot?.snapshot?.(() => ({ items: S.items, eaten: S.eaten, question: S.question, demo: S.demo, seq: S.seq, screen: S.screen })); }
function start(d) {
  if (d && Array.isArray(d.items)) S = { ...S, ...d };
  renderMode();
  if (location.hash) route(); else show(S.screen === "meal" && S.items.length ? "meal" : "start");
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});

(async () => {
  try {
    const s = await window.claude?.use?.("sample");
    if (s && (await s.limits())?.images) sample = s;
  } catch { sample = null; }
})();
}
