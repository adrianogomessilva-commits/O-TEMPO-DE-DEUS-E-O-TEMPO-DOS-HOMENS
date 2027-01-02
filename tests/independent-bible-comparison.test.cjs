'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { compareChapterEndpoints, EXPECTED_BOOKS, REFERENCE_COMMIT } = require('../scripts/compare-bible-f4-independent.cjs');
const books = require('../bible/books-pt-BR.json').books;

test('independent comparison maps all 66 canonical books and pinned source', () => {
  assert.equal(EXPECTED_BOOKS.length, 66);
  assert.equal(EXPECTED_BOOKS[18], 'Psalm');
  assert.equal(REFERENCE_COMMIT, '996e993487e713431865e6433c42f6d84f6580de');
  assert.equal(books.length, 66);
});

test('independent comparison counts exact chapter endpoints and reports differences without failing', () => {
  const reference = EXPECTED_BOOKS.map((book, index) => ({
    book,
    chapters: Array.from({ length: books[index].chapters }, (_, chapter) => ({
      chapter: String(chapter + 1),
      verses: '10'
    }))
  }));
  const f4 = {
    chapters: books.flatMap((book, index) =>
      Array.from({ length: book.chapters }, (_, chapter) => ({
        bookId: book.id,
        chapter: chapter + 1,
        lastVerse: index === 40 && chapter === 4 ? 18 : 10,
        missingVerses: index === 40 && chapter === 4 ? [19] : []
      }))
    )
  };
  const result = compareChapterEndpoints(f4, reference);
  assert.equal(result.comparedChapters, 1189);
  assert.equal(result.matchingEndpoints, 1188);
  assert.equal(result.differingEndpoints, 1);
  assert.deepEqual(result.differences[0], {
    bookId: 41,
    book: 'Mark',
    chapter: 5,
    f4LastMarker: 18,
    independentKjvVerseCount: 10,
    f4MissingMarkers: [19]
  });
});

test('independent comparison refuses reordered or malformed reference books', () => {
  const reference = EXPECTED_BOOKS.map((book, index) => ({
    book,
    chapters: Array.from({ length: books[index].chapters }, (_, chapter) => ({
      chapter: String(chapter + 1),
      verses: '10'
    }))
  }));
  reference[0].book = 'Wrong book';
  assert.throws(() => compareChapterEndpoints({ chapters: [] }, reference), /Unexpected independent book\/order/);
});
