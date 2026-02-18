// Service Worker - GMAT Focus Prep PWA
const CACHE_NAME = 'gmat-prep-v1';
const ASSETS = [
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  'https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // For API calls, always go network
  if (e.request.url.includes('anthropic.com') || e.request.url.includes('api/')) {
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(() => caches.match('/index.html')))
  );
});

// Background sync for saving answers
self.addEventListener('sync', e => {
  if (e.tag === 'sync-answers') {
    e.waitUntil(syncAnswers());
  }
});

async function syncAnswers() {
  // Sync pending answers when back online
  const pending = await getPendingAnswers();
  if (pending.length > 0) {
    // notify clients
    const clients = await self.clients.matchAll();
    clients.forEach(c => c.postMessage({ type: 'SYNC_COMPLETE', count: pending.length }));
  }
}
