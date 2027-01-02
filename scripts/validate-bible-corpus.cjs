'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const USFM_BOOK_CODES = [
  'GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI',
  '1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO','ECC','SNG','ISA','JER',
  'LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP',
  'HAG','ZEC','MAL','MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL',
  'EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS','1PE',
  '2PE','1JN','2JN','3JN','JUD','REV'
];
const EDITION_IDS = new Set(['blivre-ptbr-tr']);
const REQUIRED_CREDITS = ['Diego Santos', 'Mario Sérgio', 'Marco Teles'];

function fail(message) {
  const error = new Error(message);
  error.validation = true;
  throw error;
}

function readUtf8(file) {
  const bytes = fs.readFileSync(file);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    fail('Invalid UTF-8 in ' + file);
  }
}

function listUsfmFiles(directory) {
  const files = [];
  const visit = current => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) visit(full);
      else if (entry.isFile() && /\.(?:usfm|sfm)$/i.test(entry.name)) files.push(full);
    }
  };
  visit(directory);
  return files.sort();
}

function validateBibleCorpus({ repositoryRoot = path.resolve(__dirname, '..'), corpusDirectory, editionId }) {
  if (!EDITION_IDS.has(editionId)) fail('This USFM validator currently supports only the BLIVRE Textus Receptus USFM distribution; the Nestle 1904 source is F4 and requires its own validator.');
  if (!corpusDirectory || !fs.existsSync(corpusDirectory) || !fs.statSync(corpusDirectory).isDirectory()) {
    fail('A corpus directory containing the original archive, source manifest and USFM files is required.');
  }

  const catalog = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'bible/catalog.json'), 'utf8'));
  const registry = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'bible/translations.json'), 'utf8'));
  const edition = catalog.translations.find(item => item.id === editionId);
  const registryEdition = registry.translations.find(item => item.id === editionId);
  if (!edition || !registryEdition) fail('The selected edition is missing from the catalog or registry.');
  if (edition.importStatus !== 'not-imported' || edition.contentHash !== null || edition.importedAt !== null) {
    fail('The selected edition is not in the expected pre-import state; do not overwrite an existing import.');
  }
  if (registryEdition.distribution_source !== edition.source.distribution) {
    fail('Catalog and registry distribution URLs do not match.');
  }
  if (registryEdition.license !== edition.license.spdxLikeId) {
    fail('Catalog and registry license identifiers do not match.');
  }
  if (registryEdition.status !== 'metadata-verified-text-not-imported') {
    fail('The registry must continue to state that the Bible text has not been imported.');
  }
  if (typeof registryEdition.attribution !== 'string' || !REQUIRED_CREDITS.every(name => registryEdition.attribution.includes(name))) {
    fail('Registry attribution is incomplete.');
  }

  const manifestPath = path.join(corpusDirectory, 'source-manifest.json');
  if (!fs.existsSync(manifestPath)) fail('source-manifest.json is required; do not import an unidentified corpus.');
  const manifest = JSON.parse(readUtf8(manifestPath));
  if (manifest.editionId !== editionId) fail('Source manifest editionId does not match the selected edition.');
  if (manifest.sourceUrl !== edition.source.distribution) fail('Source URL does not match the registered distribution for this edition.');
  if (manifest.licenseId !== edition.license.spdxLikeId) fail('Source manifest license does not match the registered license.');
  const expectedSourceVersion = registryEdition.source_version || edition.source.sourceUpdated;
  if (typeof expectedSourceVersion !== 'string' || !expectedSourceVersion.trim()) {
    fail('The registered source version/date is missing; verify provenance before import.');
  }
  if (manifest.sourceVersion !== expectedSourceVersion) {
    fail('Source manifest version/date does not match the registered source version.');
  }
  if (manifest.attribution !== edition.attribution) {
    fail('Source manifest attribution must exactly match the full catalog attribution.');
  }
  if (typeof registryEdition.attribution !== 'string' || !REQUIRED_CREDITS.every(name => registryEdition.attribution.includes(name))) {
    fail('Translation registry must preserve all required BLIVRE credits.');
  }
  if (typeof manifest.archiveFile !== 'string' || !manifest.archiveFile.trim() || path.isAbsolute(manifest.archiveFile) || manifest.archiveFile.split(/[\\/]+/).includes('..')) {
    fail('archiveFile must be a safe relative path inside the corpus directory.');
  }
  const archivePath = path.resolve(corpusDirectory, manifest.archiveFile);
  if (!archivePath.startsWith(path.resolve(corpusDirectory) + path.sep) || !fs.existsSync(archivePath) || !fs.statSync(archivePath).isFile()) {
    fail('The unmodified original source archive must be preserved inside the corpus directory.');
  }
  const archiveHash = crypto.createHash('sha256').update(fs.readFileSync(archivePath)).digest('hex');
  if (typeof manifest.archiveSha256 !== 'string' || archiveHash !== manifest.archiveSha256.toLowerCase()) {
    fail('Original source archive SHA-256 does not match source-manifest.json.');
  }

  const files = listUsfmFiles(corpusDirectory);
  if (files.length !== 66) fail('Expected exactly 66 USFM/SFM book files; found ' + files.length + '.');
  const expectedBooks = JSON.parse(fs.readFileSync(path.join(repositoryRoot, 'bible/books-pt-BR.json'), 'utf8')).books;
  if (expectedBooks.length !== 66 || expectedBooks.reduce((sum, book) => sum + book.chapters, 0) !== 1189) {
    fail('The canonical reference structure is not the expected 66-book / 1,189-chapter structure.');
  }

  const byCode = new Map();
  let chapterTotal = 0;
  let verseMarkerTotal = 0;
  const corpusHash = crypto.createHash('sha256');

  for (const file of files) {
    const relative = path.relative(corpusDirectory, file).split(path.sep).join('/');
    const content = readUtf8(file);
    corpusHash.update(relative).update('\0').update(content).update('\0');
    const ids = [...content.matchAll(/\\id\s+([A-Z0-9]{3})\b/g)];
    if (ids.length !== 1) fail(relative + ': each file must contain exactly one USFM \\id marker.');
    const code = ids[0][1];
    if (!USFM_BOOK_CODES.includes(code)) fail(relative + ': unknown USFM book code ' + code + '.');
    if (byCode.has(code)) fail('Duplicate USFM book code: ' + code + '.');
    const bookId = USFM_BOOK_CODES.indexOf(code) + 1;
    const expectedBook = expectedBooks.find(book => book.id === bookId);
    const chapters = new Map();
    const lastVerseNumber = new Map();
    let currentChapter = null;
    let previousChapter = 0;

    for (const line of content.split(/\r?\n/)) {
      const chapterMatch = line.match(/\\c\s+(\d+)\b/);
      if (chapterMatch) {
        const chapter = Number(chapterMatch[1]);
        if (!Number.isSafeInteger(chapter) || chapter < 1 || chapter > expectedBook.chapters) {
          fail(relative + ': chapter outside expected range: ' + chapter + '.');
        }
        if (chapters.has(chapter)) fail(relative + ': duplicate chapter marker ' + chapter + '.');
        if (chapter !== previousChapter + 1) {
          fail(relative + ': chapter markers are out of order or incomplete at ' + chapter + '.');
        }
        previousChapter = chapter;
        chapters.set(chapter, new Set());
        lastVerseNumber.set(chapter, 0);
        currentChapter = chapter;
      }
      const verseMatches = [...line.matchAll(/\\v\s+(\d+[a-z]?(?:[-–]\d+[a-z]?)?)(?=\s|$)/gi)];
      for (const match of verseMatches) {
        if (currentChapter === null) fail(relative + ': verse marker appears before a chapter marker.');
        const verse = match[1].toLowerCase();
        const range = verse.match(/^(\d+)[a-z]?(?:[-–](\d+)[a-z]?)?$/i);
        const firstNumber = Number(range[1]);
        const lastNumber = Number(range[2] || range[1]);
        const previousNumber = lastVerseNumber.get(currentChapter) || 0;
        if (lastNumber < firstNumber || firstNumber < previousNumber || firstNumber > previousNumber + 1) {
          fail(relative + ': verse sequence has a gap or reversal in chapter ' + currentChapter + ' at ' + verse + '.');
        }
        const verses = chapters.get(currentChapter);
        if (verses.has(verse)) fail(relative + ': duplicate verse marker ' + currentChapter + ':' + verse + '.');
        verses.add(verse);
        lastVerseNumber.set(currentChapter, Math.max(previousNumber, lastNumber));
        verseMarkerTotal++;
      }
    }

    const chapterNumbers = [...chapters.keys()].sort((a, b) => a - b);
    if (chapterNumbers.length !== expectedBook.chapters) {
      fail(relative + ': expected ' + expectedBook.chapters + ' chapters; found ' + chapterNumbers.length + '.');
    }
    chapterNumbers.forEach((number, index) => {
      if (number !== index + 1) fail(relative + ': chapter sequence is incomplete at ' + (index + 1) + '.');
      if (chapters.get(number).size === 0) fail(relative + ': chapter ' + number + ' has no verse markers.');
    });
    chapterTotal += chapterNumbers.length;
    byCode.set(code, { bookId, chapters: chapterNumbers.length });
  }

  const missing = USFM_BOOK_CODES.filter(code => !byCode.has(code));
  if (missing.length) fail('Missing USFM books: ' + missing.join(', ') + '.');
  if (chapterTotal !== 1189 || verseMarkerTotal < 1) fail('Corpus totals failed the minimum structural checks.');

  return {
    editionId,
    books: byCode.size,
    chapters: chapterTotal,
    verseMarkers: verseMarkerTotal,
    archiveSha256: archiveHash,
    corpusSha256: corpusHash.digest('hex'),
    sourceVersion: manifest.sourceVersion,
    sourceUrl: manifest.sourceUrl,
    licenseId: manifest.licenseId
  };
}

if (require.main === module) {
  const [corpusDirectory, editionId] = process.argv.slice(2);
  try {
    const result = validateBibleCorpus({ corpusDirectory, editionId });
    process.stdout.write('Bible corpus structure validated (not yet imported into the app):\n' + JSON.stringify(result, null, 2) + '\n');
  } catch (error) {
    process.stderr.write('Bible corpus validation failed: ' + error.message + '\n');
    process.exitCode = 1;
  }
}

module.exports = { validateBibleCorpus, USFM_BOOK_CODES };
