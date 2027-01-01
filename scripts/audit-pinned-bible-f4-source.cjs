#!/usr/bin/env node
'use strict';

// Downloads the exact, pinned public F4 source files to a temporary directory
// and runs the structural auditor. No Bible text is committed to this repository.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { validateF4Corpus } = require('./validate-bible-f4-corpus.cjs');

const ROOT = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'bible/source-manifest.json'), 'utf8'));

async function downloadPinnedF4Corpus({ fetchImpl = fetch, directory, concurrency = 6 } = {}) {
  const target = directory || fs.mkdtempSync(path.join(os.tmpdir(), 'blivre-f4-audit-'));
  fs.mkdirSync(target, { recursive: true });
  if (!Array.isArray(manifest.files) || manifest.files.length !== 66) {
    throw new Error('The pinned manifest must contain exactly 66 F4 files.');
  }

  let next = 0;
  const errors = [];
  async function worker() {
    while (true) {
      const index = next++;
      if (index >= manifest.files.length) return;
      const entry = manifest.files[index];
      const url = manifest.rawBase + entry.file;
      try {
        const response = await fetchImpl(url, { redirect: 'error' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const bytes = Buffer.from(await response.arrayBuffer());
        if (!bytes.length) throw new Error('empty response');
        // Reject HTML/error pages masquerading as source text.
        const sample = bytes.toString('utf8', 0, Math.min(bytes.length, 4096));
        if (!sample.includes('\\v ') || sample.includes('<html')) {
          throw new Error('response does not look like an F4 text file');
        }
        fs.writeFileSync(path.join(target, entry.file), bytes, { flag: 'wx' });
      } catch (error) {
        errors.push(entry.file + ': ' + error.message);
      }
    }
  }
  const workers = Array.from({ length: Math.max(1, Math.min(concurrency, 12)) }, () => worker());
  await Promise.all(workers);
  if (errors.length) throw new Error('Could not download the complete pinned F4 corpus:\n' + errors.join('\n'));
  return target;
}

async function main() {
  const directory = await downloadPinnedF4Corpus();
  const result = validateF4Corpus({ corpusDirectory: directory, repositoryRoot: ROOT });
  const summary = {
    editionId: result.editionId,
    sourceCommit: result.sourceCommit,
    books: result.books,
    chaptersAudited: result.chaptersAudited,
    verseMarkers: result.verseMarkers,
    corpusSha256: result.corpusSha256,
    bookChapterCounts: [...new Set(result.chapters.map(item => item.bookId))].length,
    chaptersWithNumberingGaps: result.chapters.filter(item => item.hasNumberingGap).length,
    missingVerseMarkers: result.chapters.flatMap(item => item.missingVerses.length ? [{ bookId: item.bookId, chapter: item.chapter, missingVerses: item.missingVerses }] : [])
  };
  process.stdout.write(JSON.stringify(summary, null, 2) + '\n');
}

if (require.main === module) {
  main().catch(error => {
    process.stderr.write('Pinned F4 source audit failed: ' + error.message + '\n');
    process.exitCode = 1;
  });
}
module.exports = { downloadPinnedF4Corpus };
