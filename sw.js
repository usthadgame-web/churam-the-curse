/* CHURAM root service worker — Coming Soon lock.
   Friends' link shows only the Coming Soon page. On activate this
   deletes the old cached game (every churam-* cache except its own
   and the private preview caches) and claims clients, so anyone
   who opens the link online updates from the cached game to
   Coming Soon. Requests for the private preview path are bypassed
   entirely: never intercepted, never cached here. */
const CACHE_VERSION = 'churam-coming-soon-2026-12-30';

const CORE = [
  './',
  './index.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((name) =>
          name.startsWith('churam-') &&
          name !== CACHE_VERSION &&
          !name.startsWith('churam-preview-'))
        .map((name) => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

function isPreviewRequest(request, url) {
  if (/\/preview-[a-z0-9]+\//.test(url.pathname)) return true;
  try {
    if (request.referrer && /\/preview-[a-z0-9]+\//.test(new URL(request.referrer).pathname)) return true;
  } catch (err) { /* ignore malformed referrer */ }
  return false;
}

function isPageRequest(request, url) {
  return request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html');
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* Private preview: hands off completely. */
  if (isPreviewRequest(request, url)) return;

  if (isPageRequest(request, url)) {
    /* Page: network-first so the lock (and later the reopening)
       arrives whenever online; cache fallback shows Coming Soon
       offline instead of any old cached game. */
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
        const cached = (await cache.match('./index.html')) ||
          (await cache.match('./'));
        if (cached) return cached;
        throw err;
      }
    })());
    return;
  }

  /* Anything else same-origin (old game asset requests from a
     stale page): network only, never cached here, so the lock
     does not keep the game alive in this cache. */
  event.respondWith(fetch(request));
});
