const CACHE_NAME = 'tempo-de-deus-shell-v7';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './bible/catalog.json',
  './bible/books-pt-BR.json',
  './bible/reference-parser.js',
  './bible/workspace.js',
  './icons/app-icon.svg'
];

const APP_SCOPE = new URL(self.registration.scope);
const OFFLINE_DOCUMENT = new URL('./index.html', APP_SCOPE).href;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith('tempo-de-deus-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Do not intercept other origins or sibling applications on the same origin.
  if (url.origin !== APP_SCOPE.origin || !url.pathname.startsWith(APP_SCOPE.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(OFFLINE_DOCUMENT, response.clone());
        return response;
      } catch {
        const offlinePage = await cache.match(OFFLINE_DOCUMENT);
        if (offlinePage) return offlinePage;
        return new Response('Você está offline. Conecte-se à internet para abrir esta página.', {
          status: 503,
          statusText: 'Offline',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok && response.type === 'basic') {
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
