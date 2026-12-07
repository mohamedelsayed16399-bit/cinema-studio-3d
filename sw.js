// Service worker — cinema-studio-3d (local fix 2026-12-06; static-checked, not runtime-tested)
// Shell cache cinema-studio-3d-v4 + dedicated CDN runtime cache preserved on activate.
const CACHE = 'cinema-studio-3d-v11';
const PREFIX = 'cinema-studio-3d-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE && k !== CDN_CACHE; }
const CDN_CACHE = 'cinema-studio-3d-cdn-v1';
const CORE = ['./', './index.html', './app.js'];
const CDN_HOSTS = ['unpkg.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (CDN_HOSTS.includes(url.hostname)) {
    // Cache-first for pinned CDN assets (three@0.160.0, Google Fonts).
    e.respondWith(caches.open(CDN_CACHE).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res; }))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
