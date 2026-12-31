const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('site identifies the approved book, author and publisher', () => {
  const html = read('index.html');
  assert.match(html, /O TEMPO DE DEUS/);
  assert.match(html, /O TEMPO DOS HOMENS/);
  assert.match(html, /Adriano Gomes da Silva/);
  assert.match(html, /GENIALIDADE PRODUÇÕES/);
});

test('site references the original cover asset path', () => {
  assert.match(read('index.html'), /assets\/capa-oficial\.jpg/);
});

test('PWA manifest is valid and declares Brazilian Portuguese', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.lang, 'pt-BR');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.name);
});

test('service worker has an offline navigation fallback', () => {
  const sw = read('service-worker.js');
  assert.match(sw, /caches\.open/);
  assert.match(sw, /request\.mode === 'navigate'/);
  assert.match(sw, /caches\.match\('\.\/index\.html'\)/);
});

test('app supports install prompt and service worker registration', () => {
  const app = read('app.js');
  assert.match(app, /beforeinstallprompt/);
  assert.match(app, /serviceWorker\.register/);
});

test('study notebook is present and stores notes locally', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.match(html, /id="caderno"/);
  assert.match(html, /id="research-question"/);
  assert.match(html, /data-check="source"/);
  assert.match(app, /tempo-de-deus-notebook-v1/);
  assert.match(app, /localStorage\.setItem/);
});

test('installation guidance supports native prompt and manual mobile steps', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.match(html, /id="install-app"/);
  assert.match(html, /Adicionar à Tela de Início/);
  assert.match(html, /Instalar app/);
  assert.match(app, /beforeinstallprompt/);
  assert.match(app, /display-mode: standalone/);
});

test('PWA manifest declares an install icon that exists', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(manifest.icons.some(icon => icon.src === './icons/app-icon.svg'));
  assert.match(read('icons/app-icon.svg'), /<svg/);
});

test('service worker only removes caches owned by this application', () => {
  const sw = read('service-worker.js');
  assert.match(sw, /key\.startsWith\('tempo-de-deus-'\)/);
  assert.doesNotMatch(sw, /keys\.filter\(key => key !== CACHE_NAME\)/);
});
