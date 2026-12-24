/* CHURAM offline service worker (GitHub Pages copy).
   Open the game once with internet and it downloads itself into the
   phone; after that it opens and plays with no internet at all.
   Bump CACHE_VERSION when the cached shell files change in a way
   that must replace the old copy immediately. */
const CACHE_VERSION = 'churam-v2-2026-12-24';

/* The game shell: page (with all 19 recorded voice clips embedded),
   the 3D library, the v2.0 model/texture data files, and the
   web-app manifest. All of these exist in the repo, so precaching
   them must succeed. */
const CORE = [
  './',
  './index.html',
  './assets/three.min.js',
  './assets/models-1.js',
  './assets/models-2.js',
  './assets/models-3.js',
  './assets/models-4.js',
  './assets/models-5.js',
  './assets/textures.js',
  './manifest.webmanifest'
];

/* Nice to have, but the real icon PNGs are not in the repo yet
   (only .b64 copies), so these may 404. Cache each one separately
   and never let a missing icon fail the install. Once the PNGs are
   uploaded they will be picked up automatically. */
const OPTIONAL = [
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png'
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
        .filter((name) => name !== CACHE_VERSION)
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
  /* Cross-origin (e.g. Google Fonts) goes straight to the network.
     Offline it simply fails and the game falls back to system fonts. */
  if (url.origin !== self.location.origin) return;

  if (isPageRequest(request, url)) {
    /* Page: network-first so updates arrive whenever Ameen is
       online, cache fallback so the game still opens offline. */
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

  /* Static assets (three.min.js, manifest, icons): cache-first for
     instant offline starts, refreshed in the background when online. */
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request, { ignoreSearch: true });
    const network = fetch(request)
      .then((fresh) => {
        if (fresh && fresh.ok) cache.put(request, fresh.clone());
        return fresh;
      })
      .catch(() => null);
    if (cached) {
      event.waitUntil(network);
      return cached;
    }
    const fresh = await network;
    if (fresh) return fresh;
    throw new Error('Offline and not cached: ' + request.url);
  })());
});
