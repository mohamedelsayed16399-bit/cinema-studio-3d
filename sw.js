// مسودة service worker محلية — دورة تطوير ثانية في حلقة 2026-11-30_0429 (مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل)
// المشروع: cinema-studio-3d | الكاش: cinema-studio-3d-v2 | CORE من لقطة المصدر الحقيقي (sources/cinema-studio-3d/) فقط
const CACHE = 'cinema-studio-3d-v2';
const CORE = ['./', './index.html', './app.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
