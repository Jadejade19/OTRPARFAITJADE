const CACHE = "kineortho-v19";
const CORE = ["./", "./index.html", "./style.css", "./ortho.css", "./kine-journal.js", "./app.js", "./ortho.js", "./cabinet-kine.js", "./bilan.js", "./ortho-data.js", "./ortho-qcm-plus.js", "./ortho-qcm-desmet.js", "./ortho-pathos-plus.js", "./parc-jeux.js", "./ortho-cadeaux.js", "./img-index.js", "./manifest.json", "./nunito.woff2", "./icon.svg", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(f => c.add(new Request(f, { cache: "reload" })))))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("kineortho-") && k !== CACHE).map(async k => {
    // v4 : les img-*.bin ont été reconstruits (images remises dans le bon ordre) : on ne garde PAS les anciens.
    // À partir de la v5, on pourra de nouveau les garder d'une version à l'autre (version 4 ou plus).
    const old = await caches.open(k), now = await caches.open(CACHE);
    if (+k.split("-v")[1] >= 4) for (const r of await old.keys()) if (/\/img-[0-9a-f]+\.bin$/.test(new URL(r.url).pathname)) { const x = await old.match(r); if (x) await now.put(r, x); }
    return caches.delete(k);
  }))).then(() => self.clients.claim()));
});
const put = (req, res) => { if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const hit = () => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }));
  // images regroupées et documents Word : cache d'abord
  if (/\/(img-[0-9a-f]+\.bin|oc-[0-9a-f]+-doc\.js)$/.test(url.pathname)) { e.respondWith(hit().then(h => h || fetch(e.request).then(r => put(e.request, r)))); return; }
  // le reste : réseau d'abord (mises à jour), cache si hors ligne
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => put(e.request, r)).catch(() => hit().then(h => h || (e.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))));
});
