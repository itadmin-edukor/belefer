// Belefér service worker: az alkalmazás fájljait tárolja, hogy kézi bevitelhez internet nélkül is induljon.
// Az AI-hívást (más domain, POST) soha nem tárolja.
const CACHE = "belefer-3eadbe558d";
const FILES = ["./", "app.js", "calc.js", "fonts/fonts.css", "fonts/inter-latin-UcC73FwrK3.woff2", "fonts/inter-latin-ext-UcC73FwrK3.woff2", "fonts/nunito-latin-XRXI3I6Li0.woff2", "fonts/nunito-latin-ext-XRXI3I6Li0.woff2", "foods.js", "img/csirke.jpg", "img/icon-192.png", "img/icon-512.png", "img/kifli.jpg", "img/logo.png", "img/rakott.jpg", "index.html", "manifest.webmanifest", "prompt.js", "robots.txt", "style.css"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
