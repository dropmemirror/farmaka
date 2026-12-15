// Φαρμακαποθήκη: service worker για εγκατάσταση ως εφαρμογή.
// Πάντα φέρνει τη νεότερη σελίδα από το internet· την αποθηκευμένη τη δείχνει μόνο χωρίς σύνδεση.
const CACHE = "fa-shell-v1";
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || r.mode !== "navigate") return;
  e.respondWith(
    fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; })
            .catch(() => caches.match(r).then(m => m || caches.match("./")))
  );
});
