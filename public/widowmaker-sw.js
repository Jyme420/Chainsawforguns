/* Lets the Widowmaker Run app open and play offline. Network first, saved copy when offline. */
const CACHE = "widowmaker-v1";
const FILES = ["/widowmaker", "/game.js", "/widowmaker.webmanifest", "/icon-512.png", "/apple-touch-icon.png", "/logo.svg"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const key = url.pathname === "/widowmaker" ? "/widowmaker" : url.pathname;
  if (!FILES.includes(key)) return; // everything else (scores, logins) goes straight to the site
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return r; })
    .catch(() => caches.match(key)));
});
