const C = 'akbar-student-202612090954';
const SHELL = ['./', 'index.html', 'manifest.json', 'logo.webp', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // SPEED (9 Dec 2026): answer from the saved copy at once and refresh it in the background (was: wait for the network every time)
  const net = fetch(e.request).then(r => { if (r && r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(m => m || net.catch(() => caches.match('index.html'))));
  e.waitUntil(net.then(() => {}, () => {}));
});
