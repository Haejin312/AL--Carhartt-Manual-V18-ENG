const CACHE = 'carhartt-flow-v18-eng';  // ← v17 → v18 ENG (Global Search added)
const BASE  = '/AL--Carhartt-Manual-V18-ENG/';
const ASSETS = [
  BASE,
  BASE + 'index.html',
  BASE + 'style.css',
  BASE + 'imgs.js',
  BASE + 'data.js',
  BASE + 'fees-data.js',
  BASE + 'tnc-data.js',
  BASE + 'pom-data.js',
  BASE + 'app.js',
  BASE + 'manifest.json',
  BASE + 'icon-192.png',
  BASE + 'icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
