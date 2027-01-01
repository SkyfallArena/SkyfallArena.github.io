// Réseau d'abord, copie locale hors connexion. Limité à ce dossier.
const CACHE = "sa-cheat-center-2";
const FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "anton.woff2", "barlow-400.woff2", "barlow-600.woff2", "barlow-700.woff2"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || Response.error())));
});
