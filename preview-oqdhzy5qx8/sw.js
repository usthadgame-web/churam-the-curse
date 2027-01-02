/* CHURAM preview service worker (private checking copy).
   Scope is this preview folder only (longest scope wins over the
   root worker). Precaches only the small shell; big game assets
   from ../assets/ are cached at runtime on first download, so
   after one full online load the preview opens offline.
   Only ever deletes its own churam-preview-* caches, never the
   root Coming Soon cache. Bump CACHE_VERSION when shell changes. */
const CACHE_VERSION = 'churam-preview-v2.5.11-2027-01-02';

const CORE = [
  './',
  './index.html',
  './manifest.webmanifest'
];

/* Real icon PNGs are not in the repo yet (only .b64 copies), so
   these may 404. Never let a missing icon fail the install. */
const OPTIONAL = [
  '../apple-touch-icon.png',
  '../icon-192.png',
  '../icon-512.png',
  '../favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(CORE);
    await Promise.allSettled(OPTIONAL.map((url) => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((name) => name.startsWith('churam-preview-') && name !== CACHE_VERSION)
        .map((name) => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

function isPageRequest(request, url) {
  return request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html');
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  /* Cross-origin (e.g. Google Fonts) goes straight to the network. */
  if (url.origin !== self.location.origin) return;

  if (isPageRequest(request, url)) {
    /* Page: network-first so updates arrive whenever online,
       cache fallback so the preview still opens offline. */
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          cache.put('./index.html', fresh.clone());
          cache.put('./', fresh.clone());
        }
        return fresh;
      } catch (err) {
        const cached = (await cache.match(request, { ignoreSearch: true })) ||
          (await cache.match('./index.html')) ||
          (await cache.match('./'));
        if (cached) return cached;
        throw err;
      }
    })());
    return;
  }

  /* Assets (../assets/*.js): cache-first once downloaded, stored
     at runtime on first fetch. ignoreSearch so the ?v= cache
     buster still hits the cache. */
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const fresh = await fetch(request);
    if (fresh && fresh.ok) {
      event.waitUntil(cache.put(request, fresh.clone()));
    }
    return fresh;
  })());
});
