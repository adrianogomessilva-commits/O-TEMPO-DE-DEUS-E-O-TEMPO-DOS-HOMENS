const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('site identifies the work under GENIALIDADE PRODUÇÕES and ARTES', () => {
  const html = read('index.html');
  for (const phrase of ['O Tempo de Deus e o Tempo dos Homens', 'GENIALIDADE PRODUÇÕES · ARTES · BÍBLIA · ESTUDOS · REFLEXÃO', 'Esta é a obra central deste site e aplicativo:', 'O Tempo de Deus e o Tempo dos Homens', 'Autor:</strong> Adriano Gomes da Silva']) {
    assert.ok(html.includes(phrase), 'missing: ' + phrase);
  }
  assert.ok(html.includes('<p class="eyebrow">AUTOR</p>'));
  assert.ok(!html.includes('AUTOR & EDITORA'));
  assert.ok(html.includes('Esta é a obra central deste site e aplicativo:'));
});

test('service worker limits offline caching to the app scope and pinned Bible source', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes("if (request.method !== 'GET') return;"));
  assert.ok(sw.includes("url.origin !== APP_SCOPE.origin"));
  assert.ok(sw.includes("!url.pathname.startsWith(APP_SCOPE.pathname)"));
  assert.ok(sw.includes("url.origin === 'https://raw.githubusercontent.com'"));
  assert.ok(sw.includes("a315a15e9f4d01883b62206fe441d57762f126b3"));
  assert.ok(sw.includes("response.type === 'cors'"));
  assert.ok(sw.includes("key.startsWith('tempo-de-deus-')"));
});

test('local study notebook sanitizes malformed, stale and oversized browser storage', () => {
  const app = read('app.js');
  assert.ok(app.includes("parsed && typeof parsed === 'object' && !Array.isArray(parsed)"));
  assert.ok(app.includes("new Set(['teologica', 'filosofica', 'matematica', 'interdisciplinar'])"));
  assert.ok(app.includes('storedNotebook.question.slice(0, 10000)'));
  assert.ok(app.includes('storedChecks[input.dataset.check] === true'));
  assert.ok(app.includes("Object.fromEntries(checks.map(input => [input.dataset.check"));
});

test('site references the original cover asset path', () => {
  assert.ok(read('index.html').includes('assets/capa-frente-tempo-de-deus.webp'));
  assert.ok(read('index.html').includes('class=\"cover-frame hero-cover\"'));
});

test('document declares author and social sharing metadata without inventing a canonical URL', () => {
  const html = read('index.html');
  for (const meta of ['name="author" content="Adriano Gomes da Silva"', 'property="og:type" content="website"', 'property="og:locale" content="pt_BR"', 'property="og:site_name" content="O Tempo de Deus e o Tempo dos Homens"', 'name="twitter:card" content="summary"']) {
    assert.ok(html.includes(meta), 'missing metadata: ' + meta);
  }
  assert.ok(!html.includes('rel="canonical"'));
});

test('PWA manifest is valid and declares Brazilian Portuguese', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.lang, 'pt-BR');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.name);
  assert.equal(manifest.name, 'O Tempo de Deus e o Tempo dos Homens');
  assert.equal(manifest.short_name, 'O Tempo de Deus');
  assert.ok(manifest.description.includes('Site e aplicativo da obra'));
  assert.ok(manifest.description.includes('Bíblia'));
  assert.ok(manifest.description.includes('caderno de pesquisa'));
});

test('service worker provides an isolated offline navigation fallback', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes("request.mode === 'navigate'"));
  assert.ok(sw.includes('cache.match(OFFLINE_DOCUMENT)'));
  assert.ok(sw.includes('cache.put(OFFLINE_DOCUMENT'));
  assert.ok(sw.includes('status: 503'));
});

test('service worker never fails a successful online response when cache storage is full or unavailable', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes('try { await cache.put(request, response.clone()); } catch {'));
  assert.ok(sw.includes('try { await cache.put(OFFLINE_DOCUMENT, response.clone()); } catch {'));
  assert.ok(sw.includes('Keep online reading available when device storage is full.'));
  assert.ok(sw.includes('Navigation must work even when offline storage is unavailable.'));
  assert.ok(sw.includes('Do not break online assets when the cache is full.'));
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
  assert.ok(html.includes('O leitor está conectado aos arquivos F4 originais da Bíblia Livre'));
  assert.ok(html.includes('A validação estrutural integral do corpus e a conferência editorial continuam pendentes.'));
  assert.ok(bibleDocs.includes('Creative Commons Atribuição'));
  assert.ok(bibleDocs.includes('Inglês, espanhol'));
  assert.ok(bibleDocs.includes('NÃO foi importado'));
});


test('Bible catalog and translation registry use matching stable edition IDs', () => {
  const catalog = JSON.parse(read('bible/catalog.json'));
  const registry = JSON.parse(read('bible/translations.json'));
  const catalogIds = catalog.translations.map(item => item.id).sort();
  const registryIds = registry.translations.map(item => item.id).sort();
  assert.deepEqual(catalogIds, registryIds);
  assert.equal(new Set(catalogIds).size, catalogIds.length, 'catalog IDs must be unique');
  assert.equal(catalog.schemaVersion, 1);
  for (const item of catalog.translations) {
    assert.equal(item.importStatus, 'not-imported');
    assert.equal(item.contentHash, null);
    assert.equal(item.importedAt, null);
    assert.ok(item.license.url.startsWith('https://'));
    assert.ok(item.attribution.includes('Diego Santos'));
  }
  const tr = catalog.translations.find(item => item.id === 'blivre-ptbr-tr');
  const n4 = catalog.translations.find(item => item.id === 'blivre-ptbr-n4');
  assert.equal(tr.newTestamentTextualBasis, 'Textus Receptus');
  assert.equal(n4.newTestamentTextualBasis, 'Nestle 1904 (texto crítico)');
  assert.ok(n4.source.distribution.includes('/textos/f4/n4'));
  assert.equal(n4.source.formatTarget, 'F4');
  assert.equal(n4.source.version, '2025.1.0 (Git commit a315a15e9f4d01883b62206fe441d57762f126b3)');
});

test('Bible translation registry keeps BLIVRE editions and licensing metadata separate', () => {
  const registry = JSON.parse(read('bible/translations.json'));
  assert.equal(registry.default_language, 'pt-BR');
  assert.equal(registry.translations.length, 2);
  assert.deepEqual(
    registry.translations.map(item => item.new_testament_textual_basis).sort(),
    ['Nestle 1904 (texto crítico)', 'Textus Receptus'].sort()
  );
  const [tr, n4] = registry.translations;
  for (const edition of registry.translations) {
    assert.equal(edition.license, 'CC-BY-3.0-BR');
    assert.ok(edition.license_url.includes('creativecommons.org/licenses/by/3.0/br'));
    assert.ok(edition.attribution.includes('Diego Santos'));
    assert.equal(edition.status, 'metadata-verified-text-not-imported');
    assert.equal(edition.source_sha256, null);
  }
  assert.equal(tr.source_version, null);
  assert.ok(tr.distribution_source.includes('ebible.org/porbr2018'));
  assert.equal(n4.source_version, '2025.1.0 (Git commit a315a15e9f4d01883b62206fe441d57762f126b3)');
  assert.ok(n4.distribution_source.includes('/textos/f4/n4'));
  assert.deepEqual(registry.future_languages, ['en', 'es']);
  assert.equal(registry.policy.never_mix_translations, true);
});


test('site provides a keyboard skip link and reduced-motion support', () => {
  const html = read('index.html');
  const css = read('styles.css');
  assert.ok(html.includes('class="skip-link" href="#conteudo"'));
  assert.ok(html.includes('<main id="conteudo">'));
  assert.ok(css.includes('.skip-link:focus'));
  assert.ok(css.includes(':focus-visible'));
  assert.ok(css.includes('prefers-reduced-motion:reduce'));
});


test('study notebook autosaves edits without announcing every keystroke to screen readers', () => {
  const app = read('app.js');
  assert.ok(app.includes("question?.addEventListener('input', saveNotebookAutomatically)"));
  assert.ok(app.includes("dimension?.addEventListener('change', saveNotebookAutomatically)"));
  assert.ok(app.includes('do not announce every keystroke to screen readers'));
  assert.ok(app.includes('Não foi possível salvar automaticamente.'));
  assert.ok(app.includes('Anotação salva neste dispositivo.'));
  assert.ok(!app.includes('Alterações salvas automaticamente neste dispositivo.'));
});

test('all in-page navigation targets exist', () => {
  const html = read('index.html');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  for (const target of targets) assert.ok(ids.has(target), 'missing in-page target: #' + target);
});


test('Bible section displays full BLIVRE attribution and license', () => {
  const html = read('index.html');
  for (const credit of ['Diego Santos', 'Mario Sérgio', 'Marco Teles', 'fevereiro de 2018', 'Creative Commons Atribuição 3.0 Brasil', 'CC BY 3.0 BR']) {
    assert.ok(html.includes(credit), 'missing Bible credit: ' + credit);
  }
  assert.ok(html.includes('Textos bíblicos de terceiros seguem suas respectivas licenças e atribuições.'));
});


test('book website preserves its place in GENIALIDADE PRODUÇÕES → ARTES', () => {
  const html = read('index.html');
  const readme = read('README.md');
  const plan = read('docs/PROJECT-PLAN.md');
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(html.includes('<title>O Tempo de Deus e o Tempo dos Homens</title>'));
  assert.ok(html.includes('class="cover-frame hero-cover"'));
  assert.ok(html.includes('assets/capa-frente-tempo-de-deus.webp'));
  assert.ok(html.includes('Esta é a obra central deste site e aplicativo:'));
  assert.ok(html.includes('GENIALIDADE PRODUÇÕES'));
  assert.ok(html.includes('GENIALIDADE PRODUÇÕES · ARTES'));
  assert.ok(!html.includes('class="platform-visual"'));
  assert.ok(readme.includes('GENIALIDADE PRODUÇÕES'));
  assert.ok(readme.includes('ARTES'));
  assert.ok(plan.includes('GENIALIDADE PRODUÇÕES'));
  assert.ok(plan.includes('ARTES'));
  assert.equal(manifest.name, 'O Tempo de Deus e o Tempo dos Homens');
  assert.equal(manifest.short_name, 'O Tempo de Deus');
});

test('Bible edition selector loads catalog metadata without pretending verses are available', () => {
  const html = read('index.html');
  const app = read('app.js');
  const catalog = JSON.parse(read('bible/catalog.json'));
  assert.ok(html.includes('id="bible-translation"'));
  assert.ok(html.includes('id="bible-catalog-status"'));
  assert.ok(app.includes("fetch('./bible/catalog.json')"));
  assert.ok(app.includes('renderTranslationDetails'));
  assert.ok(app.includes('Texto original F4 disponível'));
  assert.ok(app.includes('entry.id === translationSelect.value'));
  assert.equal(catalog.translations.every(item => item.importStatus === 'not-imported'), true);
  assert.ok(!app.includes('innerHTML = item.'));
});

test('service worker precaches Bible edition metadata for offline catalog access', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes("'./bible/catalog.json'"));
  assert.ok(sw.includes("const CACHE_NAME = 'tempo-de-deus-shell-v13'"));
  assert.ok(sw.includes('cache.addAll(APP_SHELL)'));
});


test('Bible library reports browser connectivity without claiming offline Bible text', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.ok(html.includes('id="connection-status"'));
  assert.ok(app.includes("window.addEventListener('online', updateConnectionStatus)"));
  assert.ok(app.includes("window.addEventListener('offline', updateConnectionStatus)"));
  assert.ok(app.includes('navigator.onLine'));
  assert.ok(app.includes('os livros bíblicos já baixados neste dispositivo continuam disponíveis'));
  assert.ok(app.includes("connectionStatus.dataset.connection = 'offline'"));
  assert.ok(app.includes("connectionStatus.dataset.connection = 'online'"));
});


test('Bible catalog validator accepts the current metadata and rejects unsafe import claims', () => {
  const { validateBibleCatalog } = require('../scripts/validate-bible-catalog.cjs');
  const catalog = JSON.parse(read('bible/catalog.json'));
  const registry = JSON.parse(read('bible/translations.json'));
  assert.deepEqual(validateBibleCatalog(catalog, registry), []);

  const falseImport = structuredClone(catalog);
  falseImport.translations[0].importStatus = 'imported-and-verified';
  assert.ok(validateBibleCatalog(falseImport, registry).some(message => message.includes('contentHash')));

  const duplicate = structuredClone(catalog);
  duplicate.translations[1].id = duplicate.translations[0].id;
  assert.ok(validateBibleCatalog(duplicate, registry).some(message => message.includes('duplicate edition id')));

  const mixed = structuredClone(catalog);
  mixed.translations[0].newTestamentTextualBasis = mixed.translations[1].newTestamentTextualBasis;
  assert.ok(validateBibleCatalog(mixed, registry).some(message => message.includes('textual basis')));

  const validImport = structuredClone(catalog);
  const validRegistry = structuredClone(registry);
  const imported = validImport.translations[0];
  const importedRecord = validRegistry.translations.find(item => item.id === imported.id);
  imported.importStatus = 'imported-and-verified';
  imported.contentHash = 'a'.repeat(64);
  imported.importedAt = '2026-12-31T00:00:00.000Z';
  imported.source.version = 'fixture-source-v1';
  imported.source.sha256 = 'b'.repeat(64);
  importedRecord.status = 'imported-and-verified';
  importedRecord.source_version = 'fixture-source-v1';
  importedRecord.source_sha256 = 'b'.repeat(64);
  assert.deepEqual(validateBibleCatalog(validImport, validRegistry), []);

  const missingCredit = structuredClone(catalog);
  missingCredit.translations[0].attribution = 'Diego Santos';
  assert.ok(validateBibleCatalog(missingCredit, registry).some(message => message.includes('incomplete attribution')));

  const unsafePolicy = structuredClone(registry);
  unsafePolicy.policy.never_mix_translations = false;
  assert.ok(validateBibleCatalog(catalog, unsafePolicy).some(message => message.includes('prohibit mixing')));

  const badLicense = structuredClone(catalog);
  badLicense.translations[0].license.url = 'http://example.invalid/license';
  assert.ok(validateBibleCatalog(badLicense, registry).some(message => message.includes('HTTPS license URL')));
});


test('Bible reference navigator contains the 66-book chapter structure without verse text', () => {
  const structure = JSON.parse(read('bible/books-pt-BR.json'));
  assert.equal(structure.contentStatus, 'reference-structure-only-no-verses');
  assert.equal(structure.books.length, 66);
  assert.equal(new Set(structure.books.map(book => book.id)).size, 66);
  assert.equal(structure.books.reduce((sum, book) => sum + book.chapters, 0), 1189);
  assert.ok(structure.books.every(book => Number.isInteger(book.chapters) && book.chapters > 0));
  assert.ok(structure.books.every(book => ['AT', 'NT'].includes(book.testament)));
  assert.ok(!structure.books.some(book => 'verses' in book || 'text' in book));
});

test('Bible workspace provides reference lookup, local favorites, highlights, notes and history', () => {
  const html = read('index.html');
  const workspace = read('bible/workspace.js');
  for (const id of ['leitor-biblico', 'bible-book', 'bible-chapter', 'bible-reference-query', 'bible-word-search', 'bible-personal-note', 'bible-favorite', 'bible-highlight', 'bible-favorites', 'bible-highlights', 'bible-history']) {
    assert.ok(html.includes('id="' + id + '"'), 'missing workspace control: ' + id);
  }
  assert.ok(workspace.includes("fetch('./bible/books-pt-BR.json')"));
  assert.ok(workspace.includes('window.BibleReferenceParser'));
  assert.ok(html.includes('src="./bible/reference-parser.js"'));
  assert.ok(workspace.includes('localStorage.setItem(storageKey()'));
  assert.ok(workspace.includes('tempo-de-deus-bible-workspace-v1:'));
  assert.ok(workspace.includes('resolveReference'));
  assert.ok(workspace.includes('history = [current'));
  assert.ok(workspace.includes('item.favorite'));
  assert.ok(workspace.includes('item.highlight'));
  assert.ok(workspace.includes('note: noteInput.value.trim()'));
  assert.ok(html.includes('Pesquisar nos 66 livros'));
  assert.ok(html.includes('id="download-bible-offline"'));
  assert.ok(html.includes('src="./bible/f4-reader.js"'));
  assert.ok(html.includes('src="./bible/reader-ui.js"'));
  assert.ok(workspace.includes('bible:reference-selected'));
  assert.ok(workspace.includes('bible:reading-position-changed'));
  assert.ok(workspace.includes('current = ref;'));
  assert.ok(workspace.includes('verseSelect.value = String(ref.verse)'));
  assert.ok(workspace.includes('updateChapterNavigation();'));
  assert.ok(html.includes('Sincronização entre dispositivos ainda não está conectada'));
  assert.ok(workspace.includes('O texto do versículo não está carregado'));
});

test('service worker caches the app shell and only the pinned BLIVRE TR F4 source for offline reading', () => {
  const sw = read('service-worker.js');
  assert.ok(sw.includes("const CACHE_NAME = 'tempo-de-deus-shell-v13'"));
  assert.ok(sw.includes("'./bible/books-pt-BR.json'"));
  assert.ok(sw.includes("'./bible/workspace.js'"));
  assert.ok(sw.includes("'./bible/reference-parser.js'"));
  assert.ok(sw.includes("'./bible/catalog.json'"));
  assert.ok(sw.includes("'./bible/f4-reader.js'"));
  assert.ok(sw.includes("'./bible/source-manifest.json'"));
  assert.ok(sw.includes("https://raw.githubusercontent.com"));
  assert.ok(sw.includes('a315a15e9f4d01883b62206fe441d57762f126b3'));
  assert.ok(sw.includes("response.type === 'cors'"));
});


test('Bible library status distinguishes live F4 reader from pending corpus validation', () => {
  const html = read('index.html');
  assert.ok(html.includes('<h3>Leitor conectado à fonte</h3>'));
  assert.ok(html.includes('carrega capítulos sob demanda'));
  assert.ok(html.includes('Leitura e pesquisa estão conectadas à fonte F4'));
  assert.ok(html.includes('A validação estrutural integral do corpus e a conferência editorial continuam pendentes.'));
  assert.ok(!html.includes('Não há versículos carregados nesta versão.'));
});

test('F4 reader validates the pinned source manifest before fetching books', () => {
  const reader = read('bible/reader-ui.js');
  assert.ok(reader.includes("m.editionId!=='blivre-ptbr-tr'"));
  assert.ok(reader.includes("m.sourceRepository!=='https://github.com/blivre/BibliaLivre'"));
  assert.ok(reader.includes("m.sourceCommit!=='a315a15e9f4d01883b62206fe441d57762f126b3'"));
  assert.ok(reader.includes("m.rawBase!==pinned"));
  assert.ok(reader.includes("m.files.length!==66"));
  assert.ok(reader.includes("e.bookId!==i+1"));
  assert.ok(reader.includes("e.sourcePath!=='textos/f4/tr/'+e.file"));
  assert.ok(reader.includes("seen.has(e.file)"));
});

test('Bible text search detects truncation beyond 100 results, including in the final book', () => {
  const reader = read('bible/reader-ui.js');
  assert.ok(reader.includes('if(results.length>100)break;'));
  assert.ok(reader.includes('101-results.length'));
  assert.ok(reader.includes('const limitReached=results.length>100'));
  assert.ok(reader.includes('const visibleResults=results.slice(0,100)'));
  assert.ok(reader.includes('Mais de 100 resultados encontrados. Exibindo os primeiros 100'));
  assert.ok(reader.includes('Pesquisa concluída nos 66 livros.'));
});

test('offline Bible download confirms service-worker control and all 66 cached F4 files', () => {
  const reader = read('bible/reader-ui.js');
  const manifest = JSON.parse(read('bible/source-manifest.json'));
  assert.equal(manifest.files.length, 66);
  assert.ok(reader.includes("navigator.serviceWorker.controller"));
  assert.ok(reader.includes("caches.open('tempo-de-deus-shell-v13')"));
  assert.ok(reader.includes("if (!await cache.match(manifest.rawBase + entry.file))"));
  assert.ok(reader.includes('O navegador não confirmou o armazenamento offline'));
  assert.ok(reader.includes('Os 66 arquivos foram confirmados no cache'));
});

test('CI workflow syntax-checks the integrated Bible workspace module', () => {
  const workflow = read('.github/workflows/validate.yml');
  assert.ok(workflow.includes('node --check bible/workspace.js'));
  assert.ok(workflow.includes('node --check bible/f4-reader.js'));
  assert.ok(workflow.includes('node --check bible/reader-ui.js'));
  assert.ok(workflow.includes('npm test'));
  assert.ok(workflow.includes('npm run validate:bible'));
});


test('Bible reference parser resolves canonical names, abbreviations and compact references', () => {
  const { resolveReference } = require('../bible/reference-parser.js');
  const books = JSON.parse(read('bible/books-pt-BR.json')).books;
  const cases = [
    ['João 3:16', { bookId: 43, chapter: 3, verse: 16 }],
    ['Jo 3:16', { bookId: 43, chapter: 3, verse: 16 }],
    ['1João3:16', { bookId: 62, chapter: 3, verse: 16 }],
    ['1 Jo 3:16', { bookId: 62, chapter: 3, verse: 16 }],
    ['Sl 23', { bookId: 19, chapter: 23, verse: null }],
    ['Salmos 23', { bookId: 19, chapter: 23, verse: null }],
    ['Gn1:1', { bookId: 1, chapter: 1, verse: 1 }],
    ['2Co 5:17', { bookId: 47, chapter: 5, verse: 17 }],
    ['Jó 1:1', { bookId: 18, chapter: 1, verse: 1 }]
  ];
  for (const [input, expected] of cases) assert.deepEqual(resolveReference(input, books).ref, expected, input);
  assert.ok(resolveReference('João 22:1', books).error);
  assert.ok(resolveReference('João 3:0', books).error);
  assert.ok(resolveReference('Livro inventado 1:1', books).error);
});

test('Bible reference parser and workspace syntax are checked in CI and parser is precached', () => {
  const workflow = read('.github/workflows/validate.yml');
  const sw = read('service-worker.js');
  assert.ok(workflow.includes('node --check bible/reference-parser.js'));
  assert.ok(workflow.includes('node --check bible/workspace.js'));
  assert.ok(sw.includes("const CACHE_NAME = 'tempo-de-deus-shell-v13'"));
  assert.ok(sw.includes("'./bible/reference-parser.js'"));
});


test('deployment preflight is wired into package scripts and CI', () => {
  const pkg = JSON.parse(read('package.json'));
  const workflow = read('.github/workflows/validate.yml');
  const preflight = read('scripts/validate-deployment-readiness.cjs');
  assert.equal(pkg.scripts['validate:deployment'], 'node scripts/validate-deployment-readiness.cjs');
  assert.ok(workflow.includes('npm run validate:deployment'));
  for (const required of ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'service-worker.js']) {
    assert.ok(preflight.includes(required), 'preflight should check ' + required);
  }
  assert.ok(preflight.includes('PWA icon'));
  assert.ok(read('manifest.webmanifest').includes('./icons/app-icon.svg'));
  assert.ok(preflight.includes('APP_SHELL'));
  assert.ok(preflight.includes('assets/capa-frente-tempo-de-deus.webp'));
  assert.ok(preflight.includes('contentHash'));
});


test('Bible workspace validates and sanitizes local records before rendering', () => {
  const workspace = read('bible/workspace.js');
  assert.ok(workspace.includes('const isPlainObject = value =>'));
  assert.ok(workspace.includes('const isValidReference = ref =>'));
  assert.ok(workspace.includes('parsed.schemaVersion !== 1'));
  assert.ok(workspace.includes('key !== referenceKey(item)'));
  assert.ok(workspace.includes('item.note.slice(0, 10000)'));
  assert.ok(workspace.includes('.filter(isValidReference)'));
  assert.ok(workspace.includes('.slice(0, 30)'));
});


test('Bible personal workspace enforces a 5,000-record limit on load, save and backup merge', () => {
  const workspace = read('bible/workspace.js');
  assert.ok(workspace.includes('const MAX_RECORDS = 5000'));
  assert.ok(workspace.includes('storedEntries.slice(0, MAX_RECORDS)'));
  assert.ok(workspace.includes('Object.keys(records).length >= MAX_RECORDS'));
  assert.ok(workspace.includes('Object.keys(mergedRecords).length > MAX_RECORDS'));
  assert.ok(workspace.includes('somente os primeiros 5.000 foram carregados'));
  assert.ok(workspace.includes('A combinação ultrapassaria o limite de 5.000 registros'));
});

test('Bible personal notes expose and enforce the 10,000-character limit', () => {
  const html = read('index.html');
  const workspace = read('bible/workspace.js');
  assert.ok(html.includes('maxlength="10000"'));
  assert.ok(html.includes('aria-describedby="bible-note-counter"'));
  assert.ok(html.includes('id="bible-note-counter"'));
  assert.ok(workspace.includes('const MAX_NOTE_LENGTH = 10000'));
  assert.ok(workspace.includes("noteInput?.addEventListener('input', updateNoteCounter)"));
  assert.ok(workspace.includes('noteInput.value.slice(0, MAX_NOTE_LENGTH)'));
  assert.ok(workspace.includes("toLocaleString('pt-BR')"));
});


test('Bible workspace rolls back unsaved history and note changes after storage failures', () => {
  const workspace = read('bible/workspace.js');
  assert.ok(workspace.includes('const previousHistory = history;'));
  assert.ok(workspace.includes('if (!writeStore()) history = previousHistory;'));
  assert.ok(workspace.includes('const previousRecord = records[key];'));
  assert.ok(workspace.includes('if (!saved) {'));
  assert.ok(workspace.includes("as alterações não foram aplicadas."));
  assert.ok(workspace.includes('noteInput.value = previousRecord?.note ||'));
});


test('Bible note counter resets when changing translation edition', () => {
  const workspace = read('bible/workspace.js');
  assert.ok(workspace.includes("noteInput.value = ''; noteInput.disabled = true; updateNoteCounter();"));
});

test('Bible workspace refreshes local notes and lists when another browser tab changes the same edition', () => {
  const workspace = read('bible/workspace.js');
  assert.ok(workspace.includes("window.addEventListener('storage'"));
  assert.ok(workspace.includes('event.key !== storageKey() && event.key !== null'));
  assert.ok(workspace.includes('readStore();'));
  assert.ok(workspace.includes('if (current) showCurrent();'));
  assert.ok(workspace.includes('Dados locais atualizados por outra aba deste navegador.'));
  assert.ok(workspace.includes('tempo-de-deus-bible-workspace-v1:'));
});


test('BLIVRE corpus validator checks archive provenance and all 66 USFM books and 1,189 chapters', () => {
  const fs = require('node:fs');
  const os = require('node:os');
  const crypto = require('node:crypto');
  const { validateBibleCorpus, USFM_BOOK_CODES } = require('../scripts/validate-bible-corpus.cjs');
  const books = JSON.parse(read('bible/books-pt-BR.json')).books;
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'blivre-corpus-'));
  try {
    const archive = Buffer.from('fixture-original-source-archive');
    fs.writeFileSync(path.join(temp, 'source-original.zip'), archive);
    const manifest = {
      editionId: 'blivre-ptbr-tr',
      sourceUrl: 'https://ebible.org/porbr2018/',
      sourceVersion: '2026-11-28',
      licenseId: 'CC-BY-3.0-BR',
      attribution: 'Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles, http://sites.google.com/site/biblialivre/ — fevereiro de 2018. Licença Creative Commons Atribuição 3.0 Brasil. Reprodução permitida desde que devidamente mencionados fonte e autores.',
      archiveFile: 'source-original.zip',
      archiveSha256: crypto.createHash('sha256').update(archive).digest('hex')
    };
    fs.writeFileSync(path.join(temp, 'source-manifest.json'), JSON.stringify(manifest));
    for (const book of books) {
      const code = USFM_BOOK_CODES[book.id - 1];
      const lines = ['\\id ' + code];
      for (let chapter = 1; chapter <= book.chapters; chapter++) {
        lines.push('\\c ' + chapter, '\\v 1 texto de teste');
      }
      fs.writeFileSync(path.join(temp, code + '.usfm'), lines.join('\n'), 'utf8');
    }
    assert.throws(
      () => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-n4' }),
      /USFM validator currently supports only/
    );
    const result = validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' });
    assert.equal(result.books, 66);
    assert.equal(result.chapters, 1189);
    assert.equal(result.verseMarkers, 1189);
    assert.match(result.corpusSha256, /^[a-f0-9]{64}$/);
    assert.match(result.archiveSha256, /^[a-f0-9]{64}$/);

    const genesisPath = path.join(temp, 'GEN.usfm');
    const validGenesis = fs.readFileSync(genesisPath, 'utf8');
    fs.writeFileSync(genesisPath, validGenesis.replace('\\v 1 texto de teste', '\\v 1a texto de teste\n\\v 2-3 texto de teste'));
    const suffixAndRangeResult = validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' });
    assert.equal(suffixAndRangeResult.books, 66);
    assert.equal(suffixAndRangeResult.chapters, 1189);
    assert.equal(suffixAndRangeResult.verseMarkers, 1190);
    fs.writeFileSync(genesisPath, validGenesis, 'utf8');
    fs.writeFileSync(genesisPath, validGenesis.replace('\\v 1 texto de teste', '\\v 1 texto de teste\n\\v 3 texto de teste'));
    assert.throws(
      () => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }),
      /verse sequence has a gap or reversal/
    );
    fs.writeFileSync(genesisPath, validGenesis, 'utf8');

    fs.writeFileSync(genesisPath, validGenesis.replace('\\c 1', '\\c 50'));
    assert.throws(
      () => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }),
      /chapter markers are out of order or incomplete/
    );
    fs.writeFileSync(genesisPath, validGenesis, 'utf8');

    manifest.sourceUrl = 'https://example.invalid/wrong-source';
    fs.writeFileSync(path.join(temp, 'source-manifest.json'), JSON.stringify(manifest));
    assert.throws(() => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }), /Source URL does not match/);
    manifest.sourceUrl = 'https://ebible.org/porbr2018/';
    manifest.licenseId = 'UNLICENSED';
    fs.writeFileSync(path.join(temp, 'source-manifest.json'), JSON.stringify(manifest));
    assert.throws(() => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }), /license does not match/);
    manifest.licenseId = 'CC-BY-3.0-BR';
    manifest.sourceVersion = 'versao-nao-cadastrada';
    fs.writeFileSync(path.join(temp, 'source-manifest.json'), JSON.stringify(manifest));
    assert.throws(() => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }), /version\/date does not match/);
    manifest.sourceVersion = '2026-11-28';
    manifest.attribution = 'Créditos incompletos';
    fs.writeFileSync(path.join(temp, 'source-manifest.json'), JSON.stringify(manifest));
    assert.throws(() => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }), /exactly match the full catalog attribution/);
    manifest.attribution = 'Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles, http://sites.google.com/site/biblialivre/ — fevereiro de 2018. Licença Creative Commons Atribuição 3.0 Brasil. Reprodução permitida desde que devidamente mencionados fonte e autores.';
    fs.writeFileSync(path.join(temp, 'source-manifest.json'), JSON.stringify(manifest));

    fs.unlinkSync(path.join(temp, 'REV.usfm'));
    assert.throws(() => validateBibleCorpus({ corpusDirectory: temp, editionId: 'blivre-ptbr-tr' }), /exactly 66|Missing USFM books/);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});


test('Bible personal workspace exposes edition-scoped JSON backup and safe merge import', () => {
  const html = read('index.html');
  const workspace = read('bible/workspace.js');
  for (const id of ['export-bible-data', 'import-bible-file']) assert.ok(html.includes('id="' + id + '"'));
  assert.ok(html.includes('accept="application/json,.json"'));
  assert.ok(workspace.includes("const BACKUP_FORMAT = 'tempo-de-deus-bible-workspace-export'")); 
  assert.ok(workspace.includes('payload.editionId !== editionId()'));
  assert.ok(workspace.includes('const MAX_BACKUP_BYTES = 1024 * 1024'));
  assert.ok(workspace.includes('Object.keys(payload.records).length > 5000'));
  assert.ok(workspace.includes('window.confirm('));
  const mergeIndex = workspace.indexOf('const mergedRecords = { ...records, ...importedRecords }');
  const limitIndex = workspace.indexOf('if (Object.keys(mergedRecords).length > MAX_RECORDS)');
  const applyIndex = workspace.indexOf('records = mergedRecords;');
  assert.ok(mergeIndex >= 0 && mergeIndex < limitIndex && limitIndex < applyIndex);
  assert.ok(workspace.includes('if (!writeStore())'));
  assert.ok(workspace.includes('records = previousRecords;'));
  assert.ok(workspace.includes('history = previousHistory;'));
  assert.ok(workspace.includes('URL.createObjectURL(blob)'));
  assert.ok(html.includes('substitui apenas referências repetidas'));
});


test('Bible backup interface clearly warns that exported notes are not encrypted', () => {
  const html = read('index.html');
  const css = read('styles.css');
  assert.ok(html.includes('id="bible-backup-help"'));
  assert.ok(html.includes('aria-describedby="bible-backup-help"'));
  assert.ok(html.includes('o arquivo pode conter suas anotações pessoais'));
  assert.ok(html.includes('não é criptografado pelo aplicativo'));
  assert.ok(css.includes('.backup-privacy'));
  assert.ok(css.includes('.bible-backup-tools input[type=file]'));
});


test('choosing a Bible verse sets the narration cursor without claiming audio has started', () => {
  const reader = read('bible/reader-ui.js');
  assert.ok(reader.includes('const markCurrent=(narrating=false)=>'));
  assert.ok(reader.includes('if(narrating)audioStatus.textContent=\'Narrando \''));
  assert.ok(reader.includes('markCurrent(true);const text=speechRows[speechIndex]'));
  assert.ok(reader.includes('row.focus({preventScroll:true});markCurrent(false);'));
  assert.ok(reader.includes('A narração ainda não começou; toque em Ouvir para iniciar daqui.'));
  assert.ok(!reader.includes("markCurrent();const text=speechRows[speechIndex]"));
});

test('F4 reader renders Psalm superscriptions before the correct chapter text', () => {
  const reader = read('bible/reader-ui.js');
  const css = read('styles.css');
  assert.ok(reader.includes('parsed.metadata[group.chapter]'));
  assert.ok(reader.includes("subtitle.className='bible-psalm-title'"));
  assert.ok(css.includes('.bible-psalm-title'));
});


test('offline Bible reader uses the same versioned cache as the service worker', () => {
  const sw = read('service-worker.js');
  const reader = read('bible/reader-ui.js');
  const match = sw.match(/const CACHE_NAME = ['\"]([^'\"]+)['\"]/);
  assert.ok(match, 'service worker must declare a cache name');
  assert.ok(reader.includes("caches.open('" + match[1] + "')"), 'offline reader must open the same cache');
});

test('hero cover declares intrinsic dimensions and high-priority decoding to reduce layout shift', () => {
  const html = read('index.html');
  assert.ok(html.includes('width="722" height="1024"'));
  assert.ok(html.includes('fetchpriority="high"'));
  assert.ok(html.includes('decoding="async"'));
});

test('book cover hero and book details section are responsive', () => {
  const html = read('index.html');
  const css = read('styles.css');
  assert.ok(html.includes('<div class="cover-frame hero-cover">'));
  assert.ok(html.includes('<section class="section" id="artes">'));
  assert.ok(css.includes('.hero-cover{'));
  assert.ok(css.includes('.arts-feature{'));
  assert.ok(css.includes('.arts-feature{grid-template-columns:1fr;gap:24px}'));
});

test('book cover fallback is explicit while the original binary is unavailable', () => {
  const html = read('index.html');
  assert.ok(html.includes('assets/capa-frente-tempo-de-deus.webp'));
  assert.ok(html.includes('onerror="this.hidden=true;this.nextElementSibling.hidden=false"'));
  assert.ok(html.includes('A capa frontal original ainda não foi incluída neste preview.'));
});


test('primary interface keeps unique IDs and accessible names for controls and images', () => {
  const html = read('index.html');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'HTML IDs must be unique');

  const buttons = [...html.matchAll(/<button\b[^>]*>[\s\S]*?<\/button>/gi)].map(match => match[0]);
  assert.ok(buttons.length > 0, 'expected interactive buttons');
  for (const button of buttons) {
    const text = button.replace(/<[^>]*>/g, '').trim();
    assert.ok(text || /\baria-label="[^"]+"/i.test(button), 'button needs an accessible name: ' + button);
  }

  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
  assert.ok(images.length > 0, 'expected meaningful images');
  for (const image of images) {
    assert.match(image, /\balt="[^"]+"/i, 'image needs alternative text: ' + image);
  }

  const newTabLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)].map(match => match[0]);
  for (const link of newTabLinks) {
    assert.match(link, /\brel="[^"]*noopener[^"]*"/i, 'new-tab link needs noopener protection: ' + link);
  }
});
