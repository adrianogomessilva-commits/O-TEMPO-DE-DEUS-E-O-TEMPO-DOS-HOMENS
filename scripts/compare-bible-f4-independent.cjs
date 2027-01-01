#!/usr/bin/env node
'use strict';

// Compare observed BLIVRE F4 chapter endpoints with an independent KJV
// chapter-count dataset. Differences are findings, not automatic errors:
// the sources may follow different versification traditions.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { downloadPinnedF4Corpus } = require('./audit-pinned-bible-f4-source.cjs');
const { validateF4Corpus } = require('./validate-bible-f4-corpus.cjs');

const ROOT = path.resolve(__dirname, '..');
const REFERENCE_COMMIT = '996e993487e713431865e6433c42f6d84f6580de';
const REFERENCE_URL = 'https://raw.githubusercontent.com/bkuhl/bible-verse-counts-per-chapter/' + REFERENCE_COMMIT + '/bible.json';
const EXPECTED_BOOKS = [
  'Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth',
  '1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah',
  'Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah',
  'Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum',
  'Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts',
  'Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians',
  '1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews',
  'James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'
];

async function fetchReference({ fetchImpl = fetch } = {}) {
  const response = await fetchImpl(REFERENCE_URL, { redirect: 'error' });
  if (!response.ok) throw new Error('Independent chapter-count source returned HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length) throw new Error('Independent chapter-count source is empty.');
  let data;
  try { data = JSON.parse(bytes.toString('utf8')); }
  catch { throw new Error('Independent chapter-count source is not valid JSON.'); }
  if (!Array.isArray(data) || data.length !== 66) {
    throw new Error('Independent source must contain exactly 66 books.');
  }
  return { data, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
}

function compareChapterEndpoints(f4, reference) {
  const differences = [];
  let compared = 0;
  let matches = 0;
  if (reference.length !== EXPECTED_BOOKS.length) throw new Error('Reference book count does not match the 66-book comparison map.');
  for (let i = 0; i < EXPECTED_BOOKS.length; i++) {
    const sourceBook = reference[i];
    if (!sourceBook || sourceBook.book !== EXPECTED_BOOKS[i] || !Array.isArray(sourceBook.chapters)) {
      throw new Error('Unexpected independent book/order at position ' + (i + 1) + '.');
    }
    const chapters = f4.chapters.filter(item => item.bookId === i + 1);
    if (chapters.length !== sourceBook.chapters.length) {
      throw new Error(EXPECTED_BOOKS[i] + ': chapter-count mismatch between sources.');
    }
    for (let j = 0; j < chapters.length; j++) {
      const expectedChapter = sourceBook.chapters[j];
      const observed = chapters[j];
      const chapterNumber = j + 1;
      const referenceChapter = Number(expectedChapter.chapter);
      const referenceLastVerse = Number(expectedChapter.verses);
      if (referenceChapter !== chapterNumber || !Number.isInteger(referenceLastVerse) || referenceLastVerse < 1) {
        throw new Error(EXPECTED_BOOKS[i] + ' chapter-count reference has invalid chapter data at ' + chapterNumber + '.');
      }
      compared++;
      if (observed.lastVerse === referenceLastVerse) {
        matches++;
      } else {
        differences.push({
          bookId: i + 1,
          book: EXPECTED_BOOKS[i],
          chapter: chapterNumber,
          f4LastMarker: observed.lastVerse,
          independentKjvVerseCount: referenceLastVerse,
          f4MissingMarkers: observed.missingVerses
        });
      }
    }
  }
  return { comparedChapters: compared, matchingEndpoints: matches, differingEndpoints: differences.length, differences };
}

async function main() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'bible-independent-compare-'));
  try {
    const f4Directory = await downloadPinnedF4Corpus({ directory: path.join(temp, 'f4') });
    const f4 = validateF4Corpus({ corpusDirectory: f4Directory, repositoryRoot: ROOT });
    const reference = await fetchReference();
    const comparison = compareChapterEndpoints(f4, reference.data);
    const result = {
      comparisonType: 'observed F4 last verse marker vs independent KJV chapter verse count',
      interpretation: 'Differences are review findings, not automatic errors or permission to alter source text.',
      f4SourceCommit: f4.sourceCommit,
      independentSource: 'bkuhl/bible-verse-counts-per-chapter',
      independentSourceCommit: REFERENCE_COMMIT,
      independentSourceUrl: REFERENCE_URL,
      independentSourceSha256: reference.sha256,
      books: 66,
      chapters: comparison.comparedChapters,
      matchingEndpoints: comparison.matchingEndpoints,
      differingEndpoints: comparison.differingEndpoints,
      differences: comparison.differences
    };
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

if (require.main === module) {
  main().catch(error => {
    process.stderr.write('Independent Bible chapter comparison failed: ' + error.message + '\n');
    process.exitCode = 1;
  });
}
module.exports = { compareChapterEndpoints, fetchReference, EXPECTED_BOOKS, REFERENCE_COMMIT };
