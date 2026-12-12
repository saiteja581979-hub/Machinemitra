// MachineMitra service worker: lets the site be installed and open offline with the last saved page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open("mm-v1").then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
