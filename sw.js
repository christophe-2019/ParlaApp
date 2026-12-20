// Parla by OBTEC - service worker.
// Apre subito con la copia salvata (veloce e offline) e intanto controlla gli aggiornamenti in background.
// Quando c'è una versione nuova, il service worker cambia e l'app si ricarica da sola una volta.
const CACHE = 'parla-v36';
const FILES = ['./', './index.html', './data.js', './phon.js', './extra.js', './privacy.html', './termini.html', './firebase-config.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png', './tutors/emma.jpg', './tutors/jack.jpg', './tutors/sophie.jpg', './tutors/lucas.jpg', './tutors/christophe.jpg', './tutors/nadege.jpg', './tutors/finn.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONTS && k !== 'parla-meta').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const FONTS = 'parla-fonts';
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  // caratteri Google: salvati una volta e poi sempre dalla memoria
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; })));
    return;
  }
  if (url.origin !== location.origin) return; // le chiamate al tutor AI non passano dalla cache
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: req.mode === 'navigate' });
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || (await c.match('./index.html')) || Response.error();
  })());
});

// Promemoria con notifiche: l'app manda qui l'ora del promemoria e se oggi hai già fatto pratica.
const META = 'parla-meta';
const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
async function getMeta() { try { const r = await (await caches.open(META)).match('meta'); return r ? await r.json() : null; } catch (e) { return null; } }
async function setMeta(m) { await (await caches.open(META)).put('meta', new Response(JSON.stringify(m))); }
self.addEventListener('message', e => { if (e.data && e.data.type === 'meta') e.waitUntil(getMeta().then(old => setMeta(Object.assign({}, old || {}, e.data.m)))); });
async function maybeRemind() {
  const m = await getMeta(); if (!m || !m.on) return;
  const [hh, mm] = String(m.remind || '19:00').split(':').map(Number), n = new Date(), t = day();
  if (n.getHours() * 60 + n.getMinutes() < hh * 60 + mm || m.last === t || m.shown === t) return;
  m.shown = t; await setMeta(m);
  await self.registration.showNotification('È ora di parlare!', { body: (m.tutor || 'Il tuo tutor') + ' ti aspetta: bastano 5 minuti' + (m.name ? ', ' + m.name : '') + '.', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'parla-remind', data: { url: './?a=lesson' } });
}
async function maybeMorning() {
  const m = await getMeta(); if (!m || !m.on || !m.mon || !m.phrases || !m.phrases.length) return;
  const [hh, mm] = String(m.morning || '08:00').split(':').map(Number), n = new Date(), t = day();
  if (n.getHours() * 60 + n.getMinutes() < hh * 60 + mm || n.getHours() >= 12 || m.mshown === t) return;
  const idx = Math.max(0, Math.min(m.phrases.length - 1, Math.floor(Date.now() / 864e5) - (m.pday || 0)));
  const p = m.phrases[idx]; m.mshown = t; await setMeta(m);
  await self.registration.showNotification('Frase del giorno', { body: p[0] + '\n' + p[1], icon: 'icon-192.png', badge: 'icon-192.png', tag: 'parla-phrase', data: { url: './?a=phrase&p=' + encodeURIComponent(p[0]) + '&t=' + encodeURIComponent(p[1]) } });
}
self.addEventListener('periodicsync', e => { if (e.tag === 'parla-remind') e.waitUntil(maybeMorning().then(maybeRemind)); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) { if ('focus' in c) { c.navigate(url).catch(() => {}); return c.focus(); } } return self.clients.openWindow(url); }));
});
