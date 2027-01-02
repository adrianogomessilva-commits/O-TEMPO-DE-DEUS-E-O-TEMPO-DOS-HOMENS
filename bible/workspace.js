// Personal Bible workspace: reference metadata and user notes only; no Bible verse text is generated.
(() => {
  'use strict';
  const bookSelect = document.getElementById('bible-book');
  const chapterSelect = document.getElementById('bible-chapter');
  const verseSelect = document.getElementById('bible-verse');
  const openButton = document.getElementById('open-bible-reference');
  const openNavigationButton = document.getElementById('open-bible-navigation');
  const navigationPanel = document.getElementById('bible-navigation-panel');
  const navigationStatus = document.getElementById('bible-navigation-status');
  const previousChapterButton = document.getElementById('bible-previous-chapter');
  const nextChapterButton = document.getElementById('bible-next-chapter');
  const queryInput = document.getElementById('bible-reference-query');
  const findButton = document.getElementById('find-bible-reference');
  const currentPanel = document.getElementById('bible-current-reference');
  const noteInput = document.getElementById('bible-personal-note');
  const noteCounter = document.getElementById('bible-note-counter');
  const MAX_NOTE_LENGTH = 10000;
  const MAX_RECORDS = 5000;
  const updateNoteCounter = () => {
    if (noteCounter && noteInput) noteCounter.textContent = noteInput.value.length.toLocaleString('pt-BR') + ' / 10.000 caracteres';
  };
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
  let booksReady = false;
  let current = null;
  let records = {};
  let history = [];

  const referenceParser = window.BibleReferenceParser;
  const editionId = () => editionSelect?.value || 'edition-not-selected';
  const storageKey = () => storagePrefix + editionId();
  const referenceKey = ref => [ref.bookId, ref.chapter, ref.verse || ''].join(':');
  const isPlainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const isValidReference = ref => {
    if (!isPlainObject(ref) || !Number.isSafeInteger(ref.bookId) || !Number.isSafeInteger(ref.chapter)) return false;
    const book = books.find(item => item.id === ref.bookId);
    return Boolean(book && ref.chapter >= 1 && ref.chapter <= book.chapters &&
      (ref.verse === null || ref.verse === undefined ||
        (Number.isSafeInteger(ref.verse) && ref.verse >= 1)));
  };
  const labelFor = ref => {
    const book = books.find(item => item.id === ref.bookId);
    return book ? book.name + ' ' + ref.chapter + (ref.verse ? ':' + ref.verse : '') : 'Referência indisponível';
  };
  const readStore = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey()) || '{}');
      records = {};
      history = [];
      if (!isPlainObject(parsed) || parsed.schemaVersion !== 1) {
        if (localStorage.getItem(storageKey()) !== null && personalStatus) {
          personalStatus.textContent = 'Os dados locais têm um formato antigo ou inválido; a área foi aberta sem carregar registros não reconhecidos.';
        }
      } else {
        if (isPlainObject(parsed.records)) {
          const storedEntries = Object.entries(parsed.records);
          for (const [key, item] of storedEntries.slice(0, MAX_RECORDS)) {
            if (!isPlainObject(item) || !isValidReference(item) || key !== referenceKey(item)) continue;
            const note = typeof item.note === 'string' ? item.note.slice(0, 10000) : '';
            const favorite = item.favorite === true;
            const highlight = item.highlight === true;
            if (note || favorite || highlight) {
              records[key] = { bookId: item.bookId, chapter: item.chapter, verse: item.verse || null, note, favorite, highlight,
                ...(typeof item.updatedAt === 'string' ? { updatedAt: item.updatedAt } : {}) };
            }
          }
          if (storedEntries.length > MAX_RECORDS && personalStatus) {
            personalStatus.textContent = 'O armazenamento excede 5.000 registros; somente os primeiros 5.000 foram carregados.';
          }
        }
        if (Array.isArray(parsed.history)) {
          history = parsed.history.filter(isValidReference)
            .map(item => ({ bookId: item.bookId, chapter: item.chapter, verse: item.verse || null }))
            .filter((item, index, all) => all.findIndex(other => referenceKey(other) === referenceKey(item)) === index)
            .slice(0, 30);
        }
      }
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
    history.forEach((item, index) => makeListItem(historyList, item, index === 0 ? 'Última posição de leitura neste dispositivo' : 'Referência recente'));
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
    noteInput.value = typeof record.note === 'string' ? record.note.slice(0, MAX_NOTE_LENGTH) : '';
    updateNoteCounter();
    favoriteInput.checked = record.favorite === true;
    highlightInput.checked = record.highlight === true;
  };
  const updateChapterNavigation = () => {
    if (!referenceParser?.adjacentChapter || !current) {
      if (previousChapterButton) previousChapterButton.disabled = true;
      if (nextChapterButton) nextChapterButton.disabled = true;
      return;
    }
    if (previousChapterButton) previousChapterButton.disabled = !referenceParser.adjacentChapter(current, books, -1);
    if (nextChapterButton) nextChapterButton.disabled = !referenceParser.adjacentChapter(current, books, 1);
  };
  const selectReference = (ref, addHistory, range, endRef) => {
    current = { bookId: ref.bookId, chapter: ref.chapter, verse: ref.verse || null };
    const book = books.find(item => item.id === current.bookId);
    if (book) {
      bookSelect.value = String(book.id);
      populateChapters(book, current.chapter);
    }
    showCurrent();
    const index = books.findIndex(item => item.id === current.bookId);
    if (previousChapterButton) previousChapterButton.disabled = current.chapter === 1 && index === 0;
    if (nextChapterButton) nextChapterButton.disabled = current.chapter === book?.chapters && index === books.length - 1;
    window.dispatchEvent(new CustomEvent("bible:reference-selected", { detail: { ...current, ...(range ? { range } : {}), ...(endRef ? { endRef } : {}) } }));
    if (addHistory) {
      const previousHistory = history;
      history = [current, ...history.filter(item => referenceKey(item) !== referenceKey(current))].slice(0, 30);
      if (!writeStore()) history = previousHistory;
      renderLists();
    }
    if (navigationStatus) navigationStatus.textContent = 'Referência selecionada. Nenhum texto bíblico foi exibido ou presumido.';
  };
  window.addEventListener('bible:reading-position-changed', event => {
    const detail = event.detail;
    const ref = detail && { bookId: Number(detail.bookId), chapter: Number(detail.chapter), verse: Number(detail.verse) };
    if (!isValidReference(ref)) return;
    // Keep navigation controls and the personal-study fields aligned with the
    // verse currently selected or narrated, without re-emitting a selection event.
    current = ref;
    const book = books.find(item => item.id === ref.bookId);
    if (book && bookSelect && chapterSelect) {
      bookSelect.value = String(book.id);
      if (Number(chapterSelect.value) !== ref.chapter || !chapterSelect.options.length) {
        populateChapters(book, ref.chapter);
      } else {
        chapterSelect.value = String(ref.chapter);
      }
      if (verseSelect && !verseSelect.disabled) verseSelect.value = String(ref.verse);
    }
    updateChapterNavigation();
    const record = records[referenceKey(ref)] || {};
    if (noteInput) noteInput.value = typeof record.note === 'string' ? record.note.slice(0, MAX_NOTE_LENGTH) : '';
    if (favoriteInput) favoriteInput.checked = record.favorite === true;
    if (highlightInput) highlightInput.checked = record.highlight === true;
    updateNoteCounter();
    const previousHistory = history;
    // Keep one most-recent position per chapter so narration does not flood the history.
    history = [ref, ...history.filter(item => item.bookId !== ref.bookId || item.chapter !== ref.chapter)].slice(0, 30);
    if (!writeStore()) {
      history = previousHistory;
      if (personalStatus) personalStatus.textContent = 'A posição de leitura não pôde ser salva neste dispositivo; o histórico anterior foi preservado.';
      return;
    }
    renderLists();
    if (personalStatus) personalStatus.textContent = 'Posição de leitura atualizada: ' + labelFor(ref) + '.';
  });

  const populateChapters = (book, selectedChapter) => {
    chapterSelect.replaceChildren();
    if (verseSelect) { verseSelect.replaceChildren(); const placeholder = document.createElement('option'); placeholder.value = ''; placeholder.textContent = 'Todos os versículos do capítulo'; verseSelect.append(placeholder); verseSelect.disabled = true; }
    for (let number = 1; number <= book.chapters; number++) {
      const option = document.createElement('option');
      option.value = String(number); option.textContent = 'Capítulo ' + number;
      chapterSelect.append(option);
    }
    chapterSelect.disabled = false;
    chapterSelect.value = String(selectedChapter || 1);
    openButton.disabled = false;
  };
  const populateVerses = detail => {
    if (!verseSelect || !detail || !Array.isArray(detail.verses)) return;
    if (!current || current.bookId !== detail.bookId || current.chapter !== detail.chapter) return;
    verseSelect.replaceChildren();
    const all = document.createElement('option');
    all.value = '';
    all.textContent = 'Todos os versículos do capítulo';
    verseSelect.append(all);
    const grouped = new Map();
    detail.verses.forEach(item => {
      if (!Number.isSafeInteger(item.number) || item.number < 1) return;
      if (!grouped.has(item.number)) grouped.set(item.number, new Set());
      grouped.get(item.number).add(String(item.label || item.number));
    });
    for (const [number, labels] of grouped) {
      const option = document.createElement('option');
      option.value = String(number);
      const suffix = [...labels].some(label => label !== String(number))
        ? ' (' + [...labels].join(', ') + ')' : '';
      option.textContent = 'Versículo ' + number + suffix;
      verseSelect.append(option);
    }
    verseSelect.disabled = grouped.size === 0;
    if (current.verse) verseSelect.value = String(current.verse);
  };
  window.addEventListener('bible:chapter-loaded', event => populateVerses(event.detail));
  const resolveReference = input => referenceParser.resolveReference(input, books);

  bookSelect?.addEventListener('change', () => {
    const book = books.find(item => item.id === Number(bookSelect.value));
    if (book) populateChapters(book, 1);
  });
  chapterSelect?.addEventListener('change', () => {
    if (navigationStatus) navigationStatus.textContent = 'Referência preparada. Toque em “Abrir leitura” quando quiser exibir o capítulo.';
  });
  openButton?.addEventListener('click', () => {
    const book = books.find(item => item.id === Number(bookSelect.value));
    if (book) selectReference({ bookId: book.id, chapter: Number(chapterSelect.value) }, true);
  });
  verseSelect?.addEventListener('change', () => {
    const book = books.find(item => item.id === Number(bookSelect.value));
    const verse = Number(verseSelect.value);
    if (book && Number.isSafeInteger(verse) && verse > 0) {
      selectReference({ bookId: book.id, chapter: Number(chapterSelect.value), verse }, true);
    } else if (book) {
      selectReference({ bookId: book.id, chapter: Number(chapterSelect.value) }, true);
    }
  });
  const moveChapter = direction => {
    if (!current) return;
    const index = books.findIndex(item => item.id === current.bookId);
    const book = books[index];
    if (!book) return;
    if (direction < 0 && current.chapter > 1) selectReference({ bookId: book.id, chapter: current.chapter - 1 }, true);
    else if (direction > 0 && current.chapter < book.chapters) selectReference({ bookId: book.id, chapter: current.chapter + 1 }, true);
    else {
      const adjacent = books[index + direction];
      if (adjacent) selectReference({ bookId: adjacent.id, chapter: direction > 0 ? 1 : adjacent.chapters }, true);
    }
  };
  previousChapterButton?.addEventListener('click', () => moveChapter(-1));
  nextChapterButton?.addEventListener('click', () => moveChapter(1));
  findButton?.addEventListener('click', () => {
    const result = referenceParser.resolveReferenceSpan
      ? referenceParser.resolveReferenceSpan(queryInput.value, books)
      : (referenceParser.resolveReferenceRange ? referenceParser.resolveReferenceRange(queryInput.value, books) : resolveReference(queryInput.value));
    if (result.ref) selectReference(result.ref, true, result.range, result.endRef);
    else if (navigationStatus) navigationStatus.textContent = result.error;
  });
  queryInput?.addEventListener('keydown', event => { if (event.key === 'Enter') findButton.click(); });
  noteInput?.addEventListener('input', updateNoteCounter);
  saveButton?.addEventListener('click', () => {
    if (!current) return;
    const key = referenceKey(current);
    noteInput.value = noteInput.value.slice(0, MAX_NOTE_LENGTH);
    updateNoteCounter();
    const previousRecord = records[key];
    if (!previousRecord && Object.keys(records).length >= MAX_RECORDS) {
      if (personalStatus) personalStatus.textContent = 'Limite de 5.000 referências pessoais atingido. Exporte um backup antes de remover ou reorganizar registros.';
      return;
    }
    const record = { ...current, note: noteInput.value.trim(), favorite: favoriteInput.checked, highlight: highlightInput.checked, updatedAt: new Date().toISOString() };
    if (!record.note && !record.favorite && !record.highlight) delete records[key];
    else records[key] = record;
    const saved = writeStore();
    if (!saved) {
      if (previousRecord) records[key] = previousRecord;
      else delete records[key];
      noteInput.value = previousRecord?.note || '';
      favoriteInput.checked = previousRecord?.favorite === true;
      highlightInput.checked = previousRecord?.highlight === true;
      updateNoteCounter();
    }
    renderLists();
    if (personalStatus) personalStatus.textContent = saved
      ? 'Anotação e marcações salvas localmente para ' + labelFor(current) + '.'
      : 'Falha ao salvar: as alterações não foram aplicadas. Verifique o espaço e as permissões do navegador.';
  });
  const exportButton = document.getElementById('export-bible-data');
  const importFileInput = document.getElementById('import-bible-file');
  const BACKUP_FORMAT = 'tempo-de-deus-bible-workspace-export';
  const MAX_BACKUP_BYTES = 1024 * 1024;
  exportButton?.addEventListener('click', () => {
    const payload = {
      format: BACKUP_FORMAT,
      schemaVersion: 1,
      editionId: editionId(),
      exportedAt: new Date().toISOString(),
      records,
      history: history.slice(0, 30)
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'biblioteca-pessoal-' + editionId() + '.json';
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (personalStatus) personalStatus.textContent = 'Backup desta edição exportado. Guarde o arquivo em local seguro.';
    } catch (error) {
      if (personalStatus) personalStatus.textContent = 'Não foi possível exportar o backup neste navegador.';
    }
  });
  importFileInput?.addEventListener('change', async () => {
    const file = importFileInput.files?.[0];
    if (!file) return;
    importFileInput.value = '';
    if (file.size > MAX_BACKUP_BYTES) {
      if (personalStatus) personalStatus.textContent = 'Arquivo acima do limite de 1 MB. Nenhum dado foi importado.';
      return;
    }
    try {
      const payload = JSON.parse(await file.text());
      if (!isPlainObject(payload) || payload.format !== BACKUP_FORMAT || payload.schemaVersion !== 1 ||
          payload.editionId !== editionId() || !isPlainObject(payload.records) ||
          Object.keys(payload.records).length > 5000 || !Array.isArray(payload.history) || payload.history.length > 30) {
        throw new Error('Formato, edição ou limites do backup inválidos.');
      }
      const importedRecords = {};
      for (const [key, item] of Object.entries(payload.records)) {
        if (!isPlainObject(item) || !isValidReference(item) || key !== referenceKey(item) ||
            (item.note !== undefined && typeof item.note !== 'string') ||
            (typeof item.note === 'string' && item.note.length > MAX_NOTE_LENGTH) ||
            (item.favorite !== undefined && typeof item.favorite !== 'boolean') ||
            (item.highlight !== undefined && typeof item.highlight !== 'boolean')) {
          throw new Error('O backup contém um registro inválido.');
        }
        const note = item.note || '';
        const favorite = item.favorite === true;
        const highlight = item.highlight === true;
        if (note || favorite || highlight) {
          importedRecords[key] = {
            bookId: item.bookId, chapter: item.chapter, verse: item.verse || null,
            note, favorite, highlight,
            ...(typeof item.updatedAt === 'string' ? { updatedAt: item.updatedAt } : {})
          };
        }
      }
      if (!payload.history.every(isValidReference)) throw new Error('O histórico do backup contém uma referência inválida.');
      const importedHistory = payload.history.map(item => ({
        bookId: item.bookId, chapter: item.chapter, verse: item.verse || null
      }));
      if (!window.confirm('Importar este backup para a edição atual? Os registros serão combinados; referências repetidas serão substituídas pelos dados importados.')) return;
      const mergedRecords = { ...records, ...importedRecords };
      if (Object.keys(mergedRecords).length > MAX_RECORDS) {
        throw new Error('A combinação ultrapassaria o limite de 5.000 registros. Exporte os dados e reduza o conjunto antes de importar.');
      }
      const previousRecords = records;
      const previousHistory = history;
      records = mergedRecords;
      history = [...importedHistory, ...history]
        .filter((item, index, all) => all.findIndex(other => referenceKey(other) === referenceKey(item)) === index)
        .slice(0, 30);
      if (!writeStore()) {
        records = previousRecords;
        history = previousHistory;
        throw new Error('Falha ao salvar no armazenamento local. Os dados anteriores foram preservados.');
      }
      renderLists();
      if (current) showCurrent();
      if (personalStatus) personalStatus.textContent = 'Backup importado e combinado com os dados locais desta edição.';
    } catch (error) {
      if (personalStatus) personalStatus.textContent = 'Importação cancelada: ' + error.message + ' Nenhum dado inválido foi aplicado.';
    }
  });

  // Keep other tabs in this browser synchronized without enabling cross-device sync.
  window.addEventListener('storage', event => {
    if (event.key !== storageKey() && event.key !== null) return;
    readStore();
    if (current) showCurrent();
    if (personalStatus) personalStatus.textContent = 'Dados locais atualizados por outra aba deste navegador.';
  });

  editionSelect?.addEventListener('change', () => {
    current = null;
    updateChapterNavigation();
    if (noteInput) { noteInput.value = ''; noteInput.disabled = true; updateNoteCounter(); }
    if (favoriteInput) { favoriteInput.checked = false; favoriteInput.disabled = true; }
    if (highlightInput) { highlightInput.checked = false; highlightInput.disabled = true; }
    if (saveButton) saveButton.disabled = true;
    if (currentPanel) currentPanel.textContent = 'Selecione uma referência nesta edição. As anotações são separadas por edição.';
    readStore();
  });

  openNavigationButton?.addEventListener('click', () => {
    if (!navigationPanel) return;
    const willOpen = navigationPanel.hidden;
    navigationPanel.hidden = !willOpen;
    openNavigationButton.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) {
      const firstAvailable = bookSelect && !bookSelect.disabled ? bookSelect : navigationPanel.querySelector('select:not(:disabled)');
      firstAvailable?.focus();
    } else {
      openNavigationButton.focus();
    }
  });

  if (bookSelect) {
    fetch('./bible/books-pt-BR.json')
      .then(response => { if (!response.ok) throw new Error('HTTP ' + response.status); return response.json(); })
      .then(data => {
        if (data.contentStatus !== 'reference-structure-only-no-verses' || !Array.isArray(data.books) || data.books.length !== 66) throw new Error('Estrutura de referência inválida.');
        books = data.books;
        bookSelect.replaceChildren();
        const placeholder = document.createElement('option');
        placeholder.value = ''; placeholder.textContent = 'Selecione um livro';
        bookSelect.append(placeholder);
        books.forEach(book => {
          const option = document.createElement('option');
          option.value = String(book.id); option.textContent = book.name;
          bookSelect.append(option);
        });
        bookSelect.value = '';
        chapterSelect.replaceChildren();
        const chapterPlaceholder = document.createElement('option');
        chapterPlaceholder.value = ''; chapterPlaceholder.textContent = 'Selecione um capítulo';
        chapterSelect.append(chapterPlaceholder); chapterSelect.disabled = true;
        if (verseSelect) { verseSelect.replaceChildren(); const versePlaceholder=document.createElement('option'); versePlaceholder.value=''; versePlaceholder.textContent='Todos os versículos do capítulo'; verseSelect.append(versePlaceholder); verseSelect.disabled=true; }
        openButton.disabled = true;
        readStore();
        booksReady = true;
        if (navigationStatus) navigationStatus.textContent = 'Escolha o livro e o capítulo. A leitura permanece fechada até você tocar em “Abrir leitura”.';
      })
      .catch(error => {
        console.warn('Não foi possível carregar a estrutura bíblica:', error);
        bookSelect.disabled = true;
        if (navigationStatus) navigationStatus.textContent = 'A estrutura de navegação não pôde ser carregada. Nenhum conteúdo bíblico foi simulado.';
      });
  }
})();
