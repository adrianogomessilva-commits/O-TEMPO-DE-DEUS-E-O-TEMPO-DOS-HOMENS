const CACHE_NAME = 'tempo-de-deus-shell-v13';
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
  './bible/f4-reader.js',
  './bible/reader-ui.js',
  './bible/source-manifest.json',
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
  const pinnedBibleSource = url.origin === 'https://raw.githubusercontent.com' &&
    url.pathname.startsWith('/blivre/BibliaLivre/a315a15e9f4d01883b62206fe441d57762f126b3/textos/f4/tr/') && url.pathname.endsWith('.txt');
  if (pinnedBibleSource) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok && response.type === 'cors') {
          try { await cache.put(request, response.clone()); } catch { /* Keep online reading available when device storage is full. */ }
        }
        return response;
      } catch {
        return new Response('Este livro ainda não foi baixado para leitura offline.', {
          status: 503, statusText: 'Offline', headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }
  // Do not intercept other origins or sibling applications on the same origin.
  if (url.origin !== APP_SCOPE.origin || !url.pathname.startsWith(APP_SCOPE.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok) {
          try { await cache.put(OFFLINE_DOCUMENT, response.clone()); } catch { /* Navigation must work even when offline storage is unavailable. */ }
        }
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
      try { await cache.put(request, response.clone()); } catch { /* Do not break online assets when the cache is full. */ }
    }
    return response;
  })());
});
