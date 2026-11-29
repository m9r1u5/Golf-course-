// Golf Course service worker – app shell + satellite tile cache for offline play
const APP_CACHE = 'gc-app-v1';
const TILE_CACHE = 'gc-tiles-v1';
const CORE = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP_CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== APP_CACHE && k !== TILE_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Satellite tiles: cache first, then network (and store)
  if (url.hostname.endsWith('arcgisonline.com')) {
    e.respondWith(caches.open(TILE_CACHE).then(async c => {
      const hit = await c.match(req.url);
      if (hit) return hit;
      try {
        const res = await fetch(req.url, { mode: 'no-cors' });
        if (res.ok || res.type === 'opaque') c.put(req.url, res.clone());
        return res;
      } catch (err) { return new Response('', { status: 504 }); }
    }));
    return;
  }

  // App files: network first so updates arrive, cache as fallback for offline
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(APP_CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  }
  // Everything else (course search / OpenStreetMap) goes straight to the network
});
