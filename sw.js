/* H.MISHRA0001 - Simple service worker for installable PWA */
const CACHE_NAME = 'hmishra0001-v62';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './chatbot.css',
  './chatbot.js',
  './manifest.json',
  './assets/logo.jpeg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/promo.mp4',
  './privacy.html',
  './terms.html',
  './thanks.html',
  './demo.html',
  './assets/demo-ai.jpg',
  './assets/demo-web.jpg',
  './assets/demo-brand.jpg',
  './assets/hero-ai-1.jpg',
  './assets/hero-ai-2.jpg',
  './assets/hero-ai-3.jpg',
  './robots.txt',
  './sitemap.xml'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  if (isHTML) {
    // Network-first for pages so updates show everywhere.
    event.respondWith(
      fetch(req).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        return response;
      }).catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static assets.
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((response) => {
        const copy = response.clone();
        if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        return response;
      });
    })
  );
});
























