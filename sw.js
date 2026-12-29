// Zapisuje aplikację w telefonie; przy połączeniu z siecią pobiera w tle nową wersję.
const CACHE = 'dart-licznik';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // tylko adres aplikacji to strona startowa; otwarta osobno ikona czy inny plik nie może jej zastąpić
  const home = new URL('./', location).pathname, path = new URL(r.url).pathname;
  const key = path === home || path === home + 'index.html' ? './' : r;
  const fresh = fetch(r).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
