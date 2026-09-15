// Buildora Menu Dashboard Service Worker
const CACHE_NAME = 'buildora-dash-v1';
const ASSETS = [
  './menu-dash.html',
  './menu-dash.js',
  './menu-dash.css',
  './style.css',
  './menu.html',
  './menu.js',
  './menu.css',
  './checkout.html',
  './checkout.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
