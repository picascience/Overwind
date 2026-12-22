// Hors-ligne : la page d'abord depuis le réseau, le reste depuis le cache.
const C = 'overwind-6';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './manifest.webmanifest', './icon.svg', './icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('overwind-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const put = x => { if (x.ok) { const c = x.clone(); caches.open(C).then(q => q.put(r, c)); } return x; };
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match('./'))));
  else e.respondWith(caches.match(r).then(x => x || fetch(r).then(put)));
});
