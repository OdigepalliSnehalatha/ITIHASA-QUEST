// Service Worker for ITIHASA QUEST — Caches Beginner Journey & Category Question Banks for offline study
const CACHE_NAME = 'itihasa-quest-offline-v1';
const OFFLINE_QUESTION_ASSETS = [
  '/',
  '/manifest.json',
  '/data/questions/ramayana.json',
  '/data/questions/mahabharata.json',
  '/data/questions/ancient_history.json',
  '/data/questions/medieval_history.json',
  '/data/questions/modern_history.json',
  '/data/questions/freedom_fighters.json',
  '/data/questions/culture_heritage.json',
  '/data/questions/science_math.json',
  '/data/questions/sacred_literature.json',
  '/data/questions/world_history.json',
  '/data/questions/constitution_gk.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_QUESTION_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // Keep API calls online-only (never serve stale multiplayer/reward state from cache)
  if (url.pathname.startsWith('/api/')) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request).then((resp) => {
          if (resp && resp.status === 200 && event.request.method === 'GET') {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
      );
    })
  );
});
