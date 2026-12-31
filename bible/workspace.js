// Personal Bible workspace: reference metadata and user notes only; no Bible verse text is generated.
(() => {
  'use strict';
  const bookSelect = document.getElementById('bible-book');
  const chapterSelect = document.getElementById('bible-chapter');
  const openButton = document.getElementById('open-bible-reference');
  const navigationStatus = document.getElementById('bible-navigation-status');
  const queryInput = document.getElementById('bible-reference-query');
  const findButton = document.getElementById('find-bible-reference');
  const currentPanel = document.getElementById('bible-current-reference');
  const noteInput = document.getElementById('bible-personal-note');
  const favoriteInput = document.getElementById('bible-favorite');
  const highlightInput = document.getElementById('bible-highlight');
  const saveButton = document.getElementById('save-bible-personal');
  const personalStatus = document.getElementById('bible-personal-status');
  const favoritesList = document.getElementById('bible-favorites');
  const highlightsList = document.getElementById('bible-highlights');
  const historyList = document.getElementById('bible-history');
  const editionSelect = document.getElementById('bible-translation');
  const storagePrefix = 'tempo-de-deus-bible-workspace-v1:';
  let books = [];
  let current = null;
  let records = {};
  let history = [];

  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
  const editionId = () => editionSelect?.value || 'edition-not-selected';
  const storageKey = () => storagePrefix + editionId();
  const referenceKey = ref => [ref.bookId, ref.chapter, ref.verse || ''].join(':');
  const labelFor = ref => {
    const book = books.find(item => item.id === ref.bookId);
    return book ? book.name + ' ' + ref.chapter + (ref.verse ? ':' + ref.verse : '') : 'Referência indisponível';
  };
  const readStore = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey()) || '{}');
      records = parsed.records && typeof parsed.records === 'object' ? parsed.records : {};
      history = Array.isArray(parsed.history) ? parsed.history.filter(item => item && Number.isInteger(item.bookId) && Number.isInteger(item.chapter)) : [];
    } catch (error) {
      records = {}; history = [];
      if (personalStatus) personalStatus.textContent = 'Não foi possível ler o armazenamento local deste dispositivo.';
    }
    renderLists();
  };
  const writeStore = () => {
    try {
      localStorage.setItem(storageKey(), JSON.stringify({ schemaVersion: 1, records, history: history.slice(0, 30) }));
      return true;
    } catch (error) {
      if (personalStatus) personalStatus.textContent = 'Falha ao salvar neste dispositivo. Verifique o espaço e as permissões do navegador.';
      return false;
    }
  };
  const makeListItem = (list, ref, actionText) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'reference-link';
    button.textContent = labelFor(ref);
    button.addEventListener('click', () => selectReference(ref, true));
    li.append(button);
    if (actionText) {
      const small = document.createElement('small');
      small.textContent = actionText;
      li.append(small);
    }
    list.append(li);
  };
  const renderLists = () => {
    if (!favoritesList || !highlightsList || !historyList) return;
    favoritesList.replaceChildren(); highlightsList.replaceChildren(); historyList.replaceChildren();
    const favorites = Object.values(records).filter(item => item.favorite);
    const highlights = Object.values(records).filter(item => item.highlight);
    if (!favorites.length) { const empty = document.createElement('li'); empty.textContent = 'Nenhum favorito salvo.'; favoritesList.append(empty); }
    favorites.forEach(item => makeListItem(favoritesList, item, 'Favorito'));
    if (!highlights.length) { const empty = document.createElement('li'); empty.textContent = 'Nenhuma marcação salva.'; highlightsList.append(empty); }
    highlights.forEach(item => makeListItem(highlightsList, item, 'Destaque'));
    if (!history.length) { const empty = document.createElement('li'); empty.textContent = 'Nenhuma referência aberta.'; historyList.append(empty); }
    history.forEach(item => makeListItem(historyList, item, 'Acesso local recente'));
  };
  const showCurrent = () => {
    if (!current || !currentPanel) return;
    const title = document.createElement('strong');
    title.textContent = labelFor(current);
    const message = document.createElement('p');
    message.textContent = 'Referência localizada na estrutura de livros e capítulos. O texto do versículo não está carregado nesta edição.';
    currentPanel.replaceChildren(title, message);
    const record = records[referenceKey(current)] || {};
    noteInput.disabled = false; favoriteInput.disabled = false; highlightInput.disabled = false; saveButton.disabled = false;
    noteInput.value = typeof record.note === 'string' ? record.note : '';
    favoriteInput.checked = record.favorite === true;
    highlightInput.checked = record.highlight === true;
  };
  const selectReference = (ref, addHistory) => {
    current = { bookId: ref.bookId, chapter: ref.chapter, verse: ref.verse || null };
    const book = books.find(item => item.id === current.bookId);
    if (book) {
      bookSelect.value = String(book.id);
      populateChapters(book, current.chapter);
    }
    showCurrent();
    if (addHistory) {
      history = [current, ...history.filter(item => referenceKey(item) !== referenceKey(current))].slice(0, 30);
      writeStore(); renderLists();
    }
    if (navigationStatus) navigationStatus.textContent = 'Referência selecionada. Nenhum texto bíblico foi exibido ou presumido.';
  };
  const populateChapters = (book, selectedChapter) => {
    chapterSelect.replaceChildren();
    for (let number = 1; number <= book.chapters; number++) {
      const option = document.createElement('option');
      option.value = String(number); option.textContent = 'Capítulo ' + number;
      chapterSelect.append(option);
    }
    chapterSelect.disabled = false;
    chapterSelect.value = String(selectedChapter || 1);
    openButton.disabled = false;
  };
  const resolveReference = input => {
    const value = normalize(input);
    const ordered = [...books].sort((a, b) => normalize(b.name).length - normalize(a.name).length);
    for (const book of ordered) {
      const name = normalize(book.name);
      if (!value.startsWith(name)) continue;
      const suffix = value.slice(name.length).trim();
      const match = suffix.match(/^(\d+)(?:\s*:\s*(\d+))?$/);
      if (!match) continue;
      const chapter = Number(match[1]);
      const verse = match[2] ? Number(match[2]) : null;
      if (chapter < 1 || chapter > book.chapters || (verse !== null && verse < 1)) return { error: 'Capítulo fora da estrutura cadastrada ou referência inválida.' };
      return { ref: { bookId: book.id, chapter, verse } };
    }
    return { error: 'Referência não reconhecida. Use o nome do livro e capítulo, por exemplo: João 3:16.' };
  };
  bookSelect?.addEventListener('change', () => {
    const book = books.find(item => item.id === Number(bookSelect.value));
    if (book) populateChapters(book, 1);
  });
  openButton?.addEventListener('click', () => {
    const book = books.find(item => item.id === Number(bookSelect.value));
    if (book) selectReference({ bookId: book.id, chapter: Number(chapterSelect.value) }, true);
  });
  findButton?.addEventListener('click', () => {
    const result = resolveReference(queryInput.value);
    if (result.ref) selectReference(result.ref, true);
    else if (navigationStatus) navigationStatus.textContent = result.error;
  });
  queryInput?.addEventListener('keydown', event => { if (event.key === 'Enter') findButton.click(); });
  saveButton?.addEventListener('click', () => {
    if (!current) return;
    const key = referenceKey(current);
    const record = { ...current, note: noteInput.value.trim(), favorite: favoriteInput.checked, highlight: highlightInput.checked, updatedAt: new Date().toISOString() };
    if (!record.note && !record.favorite && !record.highlight) delete records[key];
    else records[key] = record;
    const saved = writeStore();
    renderLists();
    if (personalStatus) personalStatus.textContent = saved
      ? 'Anotação e marcações salvas localmente para ' + labelFor(current) + '.'
      : 'Não foi possível salvar. Os dados permanecem apenas na tela enquanto você não sair.';
  });
  editionSelect?.addEventListener('change', () => {
    current = null;
    if (noteInput) { noteInput.value = ''; noteInput.disabled = true; }
    if (favoriteInput) { favoriteInput.checked = false; favoriteInput.disabled = true; }
    if (highlightInput) { highlightInput.checked = false; highlightInput.disabled = true; }
    if (saveButton) saveButton.disabled = true;
    if (currentPanel) currentPanel.textContent = 'Selecione uma referência nesta edição. As anotações são separadas por edição.';
    readStore();
  });

  if (bookSelect) {
    fetch('./bible/books-pt-BR.json')
      .then(response => { if (!response.ok) throw new Error('HTTP ' + response.status); return response.json(); })
      .then(data => {
        if (data.contentStatus !== 'reference-structure-only-no-verses' || !Array.isArray(data.books) || data.books.length !== 66) throw new Error('Estrutura de referência inválida.');
        books = data.books;
        bookSelect.replaceChildren();
        books.forEach(book => {
          const option = document.createElement('option');
          option.value = String(book.id); option.textContent = book.name + ' (' + book.chapters + ')';
          bookSelect.append(option);
        });
        const first = books[0];
        bookSelect.value = String(first.id);
        populateChapters(first, 1);
        readStore();
        if (navigationStatus) navigationStatus.textContent = '66 livros e estrutura de capítulos carregados. Texto bíblico integral ainda indisponível.';
      })
      .catch(error => {
        console.warn('Não foi possível carregar a estrutura bíblica:', error);
        bookSelect.disabled = true;
        if (navigationStatus) navigationStatus.textContent = 'A estrutura de navegação não pôde ser carregada. Nenhum conteúdo bíblico foi simulado.';
      });
  }
})();
