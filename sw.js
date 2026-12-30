const CACHE = "kikoba-v47";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png", "config.js", "vendor/xlsx.full.min.js", "vendor/neon-js-0.10.3.min.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Network first so updates arrive, cache as fallback for offline meetings
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // Sign-in and database calls go straight to Neon and are never cached
  if (new URL(e.request.url).hostname.endsWith("neon.tech")) return;
  e.respondWith(
    fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
