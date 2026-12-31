const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('site identifies the approved book, author and publisher', () => {
  const html = read('index.html');
  for (const phrase of ['O TEMPO DE DEUS', 'O TEMPO DOS HOMENS', 'Adriano Gomes da Silva', 'GENIALIDADE PRODUÇÕES']) {
    assert.ok(html.includes(phrase), 'missing: ' + phrase);
  }
});

test('site references the original cover asset path', () => {
  assert.ok(read('index.html').includes('assets/capa-oficial.jpg'));
});

test('PWA manifest is valid and declares Brazilian Portuguese', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.lang, 'pt-BR');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.name);
});

test('service worker provides an isolated offline navigation fallback', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes("request.mode === 'navigate'"));
  assert.ok(sw.includes('cache.match(OFFLINE_DOCUMENT)'));
  assert.ok(sw.includes('cache.put(OFFLINE_DOCUMENT'));
  assert.ok(sw.includes('status: 503'));
});

test('service worker confines cache reads and writes to its own cache', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes('const cache = await caches.open(CACHE_NAME)'));
  assert.ok(sw.includes('await cache.match(request)'));
  assert.ok(sw.includes('await cache.put(request'));
  assert.ok(!sw.includes('caches.match(request)'));
  assert.ok(!sw.includes('caches.match(OFFLINE_DOCUMENT)'));
});

test('service worker does not intercept sibling applications or other origins', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes('url.origin !== APP_SCOPE.origin'));
  assert.ok(sw.includes('!url.pathname.startsWith(APP_SCOPE.pathname)'));
});

test('service worker only removes caches owned by this application', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes("key.startsWith('tempo-de-deus-')"));
  assert.ok(!sw.includes('keys.filter(key => key !== CACHE_NAME)'));
});

test('app supports install prompt and service worker registration', () => {
  const app = read('app.js');
  assert.ok(app.includes('beforeinstallprompt'));
  assert.ok(app.includes('serviceWorker.register'));
});

test('study notebook is present and stores notes locally', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.ok(html.includes('id="caderno"'));
  assert.ok(html.includes('id="research-question"'));
  assert.ok(html.includes('data-check="source"'));
  assert.ok(app.includes('tempo-de-deus-notebook-v1'));
  assert.ok(app.includes('localStorage.setItem'));
});

test('installation guidance supports native prompt and manual mobile steps', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.ok(html.includes('id="install-app"'));
  assert.ok(html.includes('Adicionar à Tela de Início'));
  assert.ok(html.includes('Instalar app'));
  assert.ok(app.includes('beforeinstallprompt'));
  assert.ok(app.includes('display-mode: standalone'));
});

test('PWA manifest declares an install icon that exists', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(manifest.icons.some(icon => icon.src === './icons/app-icon.svg'));
  assert.ok(read('icons/app-icon.svg').includes('<svg'));
});


test('Bible section identifies BLIVRE and does not claim the full text is already installed', () => {
  const html = read('index.html');
  const bibleDocs = read('bible/README.md');
  assert.ok(html.includes('id="biblia"'));
  assert.ok(html.includes('Bíblia Livre'));
  assert.ok(html.includes('O texto integral ainda não foi incorporado'));
  assert.ok(bibleDocs.includes('Creative Commons Atribuição'));
  assert.ok(bibleDocs.includes('Outras línguas'));
  assert.ok(bibleDocs.includes('NÃO foi importado'));
});
