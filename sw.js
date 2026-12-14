// Parla by OBTEC - service worker.
// Prima prova internet (così vedi sempre l'ultima versione), se non c'è usa la copia salvata (funziona offline).
const CACHE = 'parla-v20';
const FILES = ['./', './index.html', './data.js', './phon.js', './firebase-config.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png', './tutors/emma.jpg', './tutors/jack.jpg', './tutors/sophie.jpg', './tutors/lucas.jpg', './tutors/christophe.jpg', './tutors/nadege.jpg', './tutors/finn.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // le chiamate al tutor AI non passano dalla cache
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, {cache: 'no-cache'});
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await c.match(e.request, {ignoreSearch: true})) || (await c.match('./index.html'));
    }
  })());
});
