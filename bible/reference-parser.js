// Canonical Bible-reference parser. It resolves book/chapter/verse only; it never supplies verse text.
(function (root) {
  'use strict';
  const aliases = {
    1: ['gn'], 2: ['ex'], 3: ['lv'], 4: ['nm', 'nu'], 5: ['dt'],
    6: ['js'], 7: ['jz'], 8: ['rt'], 9: ['1sm', '1sam'], 10: ['2sm', '2sam'],
    11: ['1rs', '1reis'], 12: ['2rs', '2reis'], 13: ['1cr', '1cron'],
    14: ['2cr', '2cron'], 15: ['ed'], 16: ['ne'], 17: ['et'], 18: ['job'],
    19: ['sl', 'sal'], 20: ['pv', 'pr'], 21: ['ec'], 22: ['ct', 'cant'],
    23: ['is'], 24: ['jr'], 25: ['lm'], 26: ['ez'], 27: ['dn'],
    28: ['os'], 29: ['jl'], 30: ['am'], 31: ['ob'], 32: ['jn'],
    33: ['mq'], 34: ['na'], 35: ['hc'], 36: ['sf'], 37: ['ag'],
    38: ['zc'], 39: ['ml'], 40: ['mt'], 41: ['mc'], 42: ['lc'],
    43: ['jo'], 44: ['at'], 45: ['rm'], 46: ['1co'], 47: ['2co'],
    48: ['gl'], 49: ['ef'], 50: ['fp'], 51: ['cl'], 52: ['1ts'],
    53: ['2ts'], 54: ['1tm'], 55: ['2tm'], 56: ['tt'], 57: ['fm'],
    58: ['hb'], 59: ['tg'], 60: ['1pe', '1ped'], 61: ['2pe', '2ped'],
    62: ['1jo'], 63: ['2jo'], 64: ['3jo'], 65: ['jd'], 66: ['ap', 're']
  };
  const normalize = value => String(value).normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9:]/g, '');
  function resolveReference(input, books) {
    const value = normalize(input);
    const explicitJob = /^jó(?:\s|\d|:)/i.test(String(input).trim());
    const candidates = [];
    for (const book of books || []) {
      const names = [book.name, ...(aliases[book.id] || [])];
      for (const name of names) {
        const alias = normalize(name);
        if (book.id === 18 && alias === 'jo' && !explicitJob) continue;
        candidates.push({ book, alias });
      }
    }
    candidates.sort((a, b) => b.alias.length - a.alias.length);
    for (const candidate of candidates) {
      if (!candidate.alias || !value.startsWith(candidate.alias)) continue;
      const suffix = value.slice(candidate.alias.length);
      const match = suffix.match(/^(\d+)(?::(\d+))?$/);
      if (!match) continue;
      const chapter = Number(match[1]);
      const verse = match[2] ? Number(match[2]) : null;
      if (!Number.isSafeInteger(chapter) || chapter < 1 || chapter > candidate.book.chapters ||
          (verse !== null && (!Number.isSafeInteger(verse) || verse < 1))) {
        return { error: 'Capítulo fora da estrutura cadastrada ou referência inválida.' };
      }
      return { ref: { bookId: candidate.book.id, chapter, verse } };
    }
    return { error: 'Referência não reconhecida. Use o nome ou abreviação do livro e capítulo, por exemplo: João 3:16 ou Sl 23.' };
  }
  function resolveReferenceRange(input, books) {
    const raw = String(input).trim();
    const match = raw.match(/^(.*?)\s*\d+\s*:\s*\d+\s*[-–—]\s*(\d+)$/);
    if (!match) return resolveReference(input, books);
    const startMatch = raw.match(/^(.*?)\s*(\d+)\s*:\s*(\d+)\s*[-–—]\s*(\d+)$/);
    if (!startMatch) return { error: 'Intervalo inválido. Use livro capítulo:versículo inicial-final, por exemplo João 3:16-21.' };
    const start = resolveReference(startMatch[1] + ' ' + startMatch[2] + ':' + startMatch[3], books);
    if (!start.ref) return start;
    const end = Number(startMatch[4]);
    if (!Number.isSafeInteger(end) || end < start.ref.verse) {
      return { error: 'O versículo final deve ser um número válido e não pode anteceder o versículo inicial.' };
    }
    return { ref: start.ref, range: { start: start.ref.verse, end } };
  }

  // Structural span parser for references that cross chapter boundaries.
  // Verse existence is deliberately left to the source-backed F4 reader.
  function resolveReferenceSpan(input, books) {
    const raw = String(input).trim();
    const match = raw.match(/^(.*?)\\s*(\\d+)\\s*:\\s*(\\d+)\\s*[-–—]\\s*(?:(\\d+)\\s*:\\s*)?(\\d+)$/);
    if (!match) return { error: 'Intervalo inválido. Use livro capítulo:versículo inicial-final ou capítulo:versículo final.' };
    const start = resolveReference(match[1] + ' ' + match[2] + ':' + match[3], books);
    if (!start.ref) return start;
    const book = (books || []).find(item => item.id === start.ref.bookId);
    const endChapter = match[4] ? Number(match[4]) : start.ref.chapter;
    const endVerse = Number(match[5]);
    if (!Number.isSafeInteger(endChapter) || endChapter < start.ref.chapter ||
        endChapter > book.chapters || !Number.isSafeInteger(endVerse) || endVerse < 1 ||
        (endChapter === start.ref.chapter && endVerse < start.ref.verse)) {
      return { error: 'O destino do intervalo é inválido ou antecede a referência inicial.' };
    }
    return {
      ref: start.ref,
      endRef: { bookId: start.ref.bookId, chapter: endChapter, verse: endVerse },
      crossesChapter: endChapter !== start.ref.chapter
    };
  }
  function adjacentChapter(ref, books, direction) {
    if (!ref || !Array.isArray(books) || ![-1, 1].includes(direction)) return null;
    const index = books.findIndex(book => book.id === ref.bookId);
    if (index < 0 || !Number.isSafeInteger(ref.chapter)) return null;
    const book = books[index];
    if (ref.chapter < 1 || ref.chapter > book.chapters) return null;
    if (direction === 1) {
      if (ref.chapter < book.chapters) return { bookId: book.id, chapter: ref.chapter + 1, verse: null };
      const next = books[index + 1];
      return next ? { bookId: next.id, chapter: 1, verse: null } : null;
    }
    if (ref.chapter > 1) return { bookId: book.id, chapter: ref.chapter - 1, verse: null };
    const previous = books[index - 1];
    return previous ? { bookId: previous.id, chapter: previous.chapters, verse: null } : null;
  }
  const api = Object.freeze({ normalize, resolveReference, resolveReferenceRange, resolveReferenceSpan, adjacentChapter });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.BibleReferenceParser = api;
})(typeof window !== 'undefined' ? window : globalThis);
