#!/usr/bin/env node
'use strict';

// Structural audit for the original BLIVRE F4 distribution.
// This does not import text, certify translation quality, or infer expected verse totals.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'bible/source-manifest.json');
const BOOKS_PATH = path.join(ROOT, 'bible/books-pt-BR.json');
const PINNED_COMMIT = 'a315a15e9f4d01883b62206fe441d57762f126b3';
const PINNED_BASE = 'https://raw.githubusercontent.com/blivre/BibliaLivre/' + PINNED_COMMIT + '/textos/f4/tr/';

function fail(message) { throw new Error(message); }
function sha256(text) { return crypto.createHash('sha256').update(text).digest('hex'); }

function inspectF4Book(source, expectedBookId, filename) {
  const chapters = new Map();
  const lines = String(source).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  const marker = /^\\v\s+([A-Za-z0-9]+)\.(\d+)\.([0-9]+[a-z]?)(?:\s|$)/i;
  let previousChapter = 0;
  let bookCode = null;

  for (let index = 0; index < lines.length; index++) {
    const match = lines[index].trim().match(marker);
    if (!match) continue;
    const code = match[1];
    const chapter = Number(match[2]);
    const label = match[3].toLowerCase();
    const number = Number.parseInt(label, 10);
    if (!Number.isSafeInteger(chapter) || chapter < 1 || !Number.isSafeInteger(number) || number < 1) {
      fail(filename + ':' + (index + 1) + ' has an invalid verse marker.');
    }
    if (bookCode === null) bookCode = code;
    if (bookCode !== code) fail(filename + ' contains mixed book codes (' + bookCode + ', ' + code + ').');
    if (!chapters.has(chapter)) {
      if (chapter !== previousChapter + 1) fail(filename + ' has a missing or out-of-order chapter before ' + chapter + '.');
      if (number !== 1) fail(filename + ' chapter ' + chapter + ' does not begin at verse 1.');
      chapters.set(chapter, { labels: [], numbers: new Set(), first: number, last: number });
      previousChapter = chapter;
    }
    const item = chapters.get(chapter);
    if (item.labels.includes(label)) fail(filename + ' has duplicate marker ' + chapter + ':' + label + '.');
    if (number < item.last || number > item.last + 1) {
      fail(filename + ' has a numeric verse gap or reversal in chapter ' + chapter + ' at ' + label + '.');
    }
    item.labels.push(label);
    item.numbers.add(number);
    item.last = Math.max(item.last, number);
  }

  if (!chapters.size) fail(filename + ' contains no recognized F4 verse markers.');
  const report = [];
  for (const [chapter, item] of chapters) {
    const missing = [];
    for (let n = item.first; n <= item.last; n++) if (!item.numbers.has(n)) missing.push(n);
    report.push({
      bookId: expectedBookId,
      bookCode,
      chapter,
      firstVerse: item.first,
      lastVerse: item.last,
      markerCount: item.labels.length,
      distinctNumericVerses: item.numbers.size,
      missingVerses: missing
    });
  }
  return report;
}

function validateF4Corpus({ corpusDirectory, repositoryRoot = ROOT }) {
  if (!corpusDirectory || !fs.existsSync(corpusDirectory) || !fs.statSync(corpusDirectory).isDirectory()) {
    fail('Provide a directory containing the 66 original F4 .txt files.');
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'bible/source-manifest.json'), 'utf8'));
  const books = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'bible/books-pt-BR.json'), 'utf8')).books;
  if (manifest.editionId !== 'blivre-ptbr-tr' || manifest.format !== 'F4' ||
      manifest.sourceCommit !== PINNED_COMMIT || manifest.rawBase !== PINNED_BASE) {
    fail('F4 source manifest does not match the pinned original distribution.');
  }
  if (!Array.isArray(manifest.files) || manifest.files.length !== 66 || books.length !== 66) {
    fail('Expected exactly 66 manifest entries and 66 catalog books.');
  }
  if (books.reduce((sum, book) => sum + book.chapters, 0) !== 1189) {
    fail('The local canonical catalog is not the expected 1,189-chapter structure.');
  }

  const reports = [];
  const seen = new Set();
  let totalMarkers = 0;
  const corpusHash = crypto.createHash('sha256');
  for (let i = 0; i < manifest.files.length; i++) {
    const entry = manifest.files[i];
    const book = books.find(item => item.id === i + 1);
    if (!entry || entry.bookId !== i + 1 || !book ||
        !/^[a-z0-9]+\.txt$/.test(entry.file) ||
        entry.sourcePath !== 'textos/f4/tr/' + entry.file ||
        seen.has(entry.file)) fail('Invalid or duplicate F4 manifest entry at book ' + (i + 1) + '.');
    seen.add(entry.file);
    const file = path.join(corpusDirectory, entry.file);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) fail('Missing F4 source file: ' + entry.file + '.');
    const bytes = fs.readFileSync(file);
    let source;
    try { source = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch { fail(entry.file + ' is not valid UTF-8.'); }
    corpusHash.update(entry.file).update('\0').update(source).update('\0');
    const chapters = inspectF4Book(source, book.id, entry.file);
    if (chapters.length !== book.chapters) {
      fail(entry.file + ': expected ' + book.chapters + ' chapters; found ' + chapters.length + '.');
    }
    chapters.forEach((chapter, index) => {
      if (chapter.chapter !== index + 1) fail(entry.file + ': chapter sequence is incomplete at ' + (index + 1) + '.');
    });
    totalMarkers += chapters.reduce((sum, chapter) => sum + chapter.markerCount, 0);
    reports.push(...chapters);
  }

  if (reports.length !== 1189) fail('Expected 1,189 audited chapters; found ' + reports.length + '.');
  return {
    editionId: manifest.editionId,
    sourceCommit: manifest.sourceCommit,
    books: 66,
    chaptersAudited: reports.length,
    verseMarkers: totalMarkers,
    corpusSha256: corpusHash.digest('hex'),
    chapters: reports
  };
}

if (require.main === module) {
  try {
    const result = validateF4Corpus({ corpusDirectory: process.argv[2] });
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  } catch (error) {
    process.stderr.write('F4 corpus audit failed: ' + error.message + '\n');
    process.exitCode = 1;
  }
}
module.exports = { inspectF4Book, validateF4Corpus };
