const CACHE_NAME = 'sharia-sciences-hub-v1.0.10';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css?v=1.0.8',
  './js/app.js?v=1.0.7',
  './assets/pattern-header.svg',
  './assets/pattern-page.svg',
  './icons/header-logo.png?v=1.0.9',
  './icons/header-logo.png',
  './icons/icon-152.png?v=1.0.9',
  './icons/icon-192.png?v=1.0.9',
  './icons/icon-512.png?v=1.0.9'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200 && e.request.url.startsWith(self.location.origin)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request).then(
          (hit) =>
            hit ||
            (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())
        )
      )
  );
});
