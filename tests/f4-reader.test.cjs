const {resolveReference,normalize}=require('../bible/reference-parser.js');
const books=require('../bible/books-pt-BR.json').books;
const test=require('node:test');const assert=require('node:assert/strict');const{parseBook,searchBook}=require('../bible/f4-reader.js');
test('F4 parser reads verses and preserves added text',()=>{const p=parseBook(['\\name-long','Gênesis','\\*name-long','\\v Gn.1.1','No princípio criou Deus os céus e a terra.','\\v Gn.1.2','A terra estava vazia.','\\added','palavra acrescentada','\\*added'].join('\n'));assert.equal(p.verseCount,2);assert.equal(p.chapters[1][0].text,'No princípio criou Deus os céus e a terra.');assert.match(p.chapters[1][1].text,/palavra acrescentada/);});
test('F4 parser separates footnotes',()=>{const p=parseBook(['\\v Gn.1.1','Texto do versículo','\\fn','Nota explicativa','\\*fn','\\v Gn.1.2','Outro texto'].join('\n'));assert.equal(p.chapters[1][0].text,'Texto do versículo');assert.deepEqual(p.chapters[1][0].footnotes,['Nota explicativa']);});
test('F4 search ignores accents',()=>{const p=parseBook(['\\v Gn.1.1','No princípio criou Deus.','\\v Gn.1.2','A terra estava vazia.'].join('\n'));const r=searchBook(p,'principio',1,'Gênesis');assert.equal(r.length,1);assert.deepEqual([r[0].bookId,r[0].chapter,r[0].verse],[1,1,1]);});
test('F4 parser rejects files without verse markers',()=>assert.throws(()=>parseBook('Arquivo sem marcadores'),/sem marcadores de versículos/));

test('F4 parser assigns Psalm superscriptions to the following Psalm',()=>{const p=parseBook(['\\v Sl.2.1','Versículo anterior.','\\psalm-title','Salmo de Davi,','quando fugia de seu filho.','\\*psalm-title','\\v Sl.3.1','Senhor, como se têm multiplicado meus adversários.'].join('\n'));assert.equal(p.chapters[2][0].text,'Versículo anterior.');assert.equal(p.metadata[3],'Salmo de Davi, quando fugia de seu filho.');assert.equal(p.chapters[3][0].text,'Senhor, como se têm multiplicado meus adversários.');});

test('reference parser resolves accented names and common abbreviations',()=>{
  assert.deepEqual(resolveReference('Gênesis 1:1',books).ref,{bookId:1,chapter:1,verse:1});
  assert.deepEqual(resolveReference('Gn 1',books).ref,{bookId:1,chapter:1,verse:null});
  assert.deepEqual(resolveReference('Sl 23',books).ref,{bookId:19,chapter:23,verse:null});
  assert.deepEqual(resolveReference('Jo 3:16',books).ref,{bookId:43,chapter:3,verse:16});
});
test('reference parser distinguishes Jó from João',()=>{
  assert.deepEqual(resolveReference('Jó 1:1',books).ref,{bookId:18,chapter:1,verse:1});
  assert.deepEqual(resolveReference('João 1:1',books).ref,{bookId:43,chapter:1,verse:1});
});
test('reference parser rejects unknown books, invalid chapters and zero verses',()=>{
  assert.ok(resolveReference('Livro inventado 1',books).error);
  assert.ok(resolveReference('Gênesis 51',books).error);
  assert.ok(resolveReference('João 3:0',books).error);
});
test('reference normalization ignores accents and punctuation',()=>{
  assert.equal(normalize('Cânticos 2:1'),'canticos2:1');
});

test('reference parser resolves the canonical first and last chapter of all 66 catalog books',()=>{
  for(const book of books){
    const first=resolveReference(book.name+' 1',books);
    assert.deepEqual(first.ref,{bookId:book.id,chapter:1,verse:null},'first chapter: '+book.name);
    const last=resolveReference(book.name+' '+book.chapters,books);
    assert.deepEqual(last.ref,{bookId:book.id,chapter:book.chapters,verse:null},'last chapter: '+book.name);
  }
});
test('reference parser rejects a chapter immediately beyond every book boundary',()=>{
  for(const book of books){
    assert.ok(resolveReference(book.name+' '+(book.chapters+1),books).error,'invalid chapter: '+book.name);
  }
});

test('Bible reader reports an absent verse instead of silently displaying the chapter',()=>{
  const fs=require('node:fs');
  const ui=fs.readFileSync(require('node:path').join(__dirname,'../bible/reader-ui.js'),'utf8');
  assert.ok(ui.includes('!verses.some(v=>v.number===ref.verse)'));
  assert.ok(ui.includes('não encontrado em'));
  assert.ok(ui.includes('nenhum versículo foi presumido'));
});


test('chapter navigation crosses book boundaries and stops at the canon edges',()=>{
  const {adjacentChapter}=require('../bible/reference-parser.js');
  assert.deepEqual(adjacentChapter({bookId:1,chapter:50},books,1),{bookId:2,chapter:1,verse:null});
  assert.deepEqual(adjacentChapter({bookId:2,chapter:1},books,-1),{bookId:1,chapter:50,verse:null});
  assert.deepEqual(adjacentChapter({bookId:43,chapter:3},books,1),{bookId:43,chapter:4,verse:null});
  assert.deepEqual(adjacentChapter({bookId:66,chapter:22},books,1),null);
  assert.deepEqual(adjacentChapter({bookId:1,chapter:1},books,-1),null);
  assert.equal(adjacentChapter({bookId:999,chapter:1},books,1),null);
  assert.equal(adjacentChapter({bookId:1,chapter:51},books,1),null);
});

test('continuous Bible chapter navigation is available and respects book boundaries',()=>{const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');const workspace=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','bible/workspace.js'),'utf8');const css=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','styles.css'),'utf8');assert.ok(html.includes('id="bible-previous-chapter"'));assert.ok(html.includes('id="bible-next-chapter"'));assert.ok(workspace.includes("books[index + direction]"));assert.ok(workspace.includes("direction > 0 ? 1 : adjacent.chapters"));assert.ok(workspace.includes("current.chapter === 1 && index === 0"));assert.ok(workspace.includes("index === books.length - 1"));assert.ok(css.includes('.bible-chapter-navigation{'));});


test('reference parser resolves same-chapter verse intervals without inventing endpoints',()=>{
  const {resolveReferenceRange}=require('../bible/reference-parser.js');
  assert.deepEqual(resolveReferenceRange('João 3:16-21',books),{
    ref:{bookId:43,chapter:3,verse:16},range:{start:16,end:21}
  });
  assert.deepEqual(resolveReferenceRange('Sl 23:1–6',books),{
    ref:{bookId:19,chapter:23,verse:1},range:{start:1,end:6}
  });
  assert.ok(resolveReferenceRange('João 3:21-16',books).error);
  assert.deepEqual(resolveReferenceRange('João 3:16',books).ref,{bookId:43,chapter:3,verse:16});
});

test('F4 reader validates both interval endpoints against the real chapter',()=>{
  const {resolveVerseRange}=require('../bible/f4-reader.js');
  const parsed=parseBook(['\\v Gn.1.1','Primeiro versículo.','\\v Gn.1.2','Segundo versículo.','\\v Gn.1.3','Terceiro versículo.'].join('\n'));
  assert.deepEqual(resolveVerseRange(parsed,1,1,2).verses.map(v=>v.number),[1,2]);
  assert.deepEqual(resolveVerseRange(parsed,1,2,3).verses.map(v=>v.text),['Segundo versículo.','Terceiro versículo.']);
  assert.match(resolveVerseRange(parsed,1,1,4).error,/limites do intervalo/);
  assert.match(resolveVerseRange(parsed,1,3,2).error,/Intervalo inválido/);
  assert.match(resolveVerseRange(parsed,2,1,1).error,/capítulo ausente/);
});

test('Bible reader passes parsed verse intervals through to source validation',()=>{
  const ui=require('node:fs').readFileSync(require('node:path').join(__dirname,'../bible/reader-ui.js'),'utf8');
  const workspace=require('node:fs').readFileSync(require('node:path').join(__dirname,'../bible/workspace.js'),'utf8');
  assert.ok(ui.includes('resolveVerseRange(parsed,ref.chapter,ref.range.start,ref.range.end)'));
  assert.ok(ui.includes('selected=result.verses'));
  assert.ok(workspace.includes('resolveReferenceRange(queryInput.value, books)'));
  assert.ok(workspace.includes('...(range ? { range } : {})'));
});


test('F4 chapter bound audit reports observed numbering and gaps',()=>{
  const {inspectChapterBounds}=require('../bible/f4-reader.js');
  const complete=parseBook(['\\v Gn.1.1','Um.','\\v Gn.1.2','Dois.','\\v Gn.1.3','Três.'].join('\n'));
  assert.deepEqual(inspectChapterBounds(complete,1),{first:1,last:3,markerCount:3,distinctVerseCount:3,missing:[],continuous:true});
  const gap=parseBook(['\\v Gn.1.1','Um.','\\v Gn.1.3','Três.'].join('\n'));
  assert.deepEqual(inspectChapterBounds(gap,1),{first:1,last:3,markerCount:2,distinctVerseCount:2,missing:[2],continuous:false});
  assert.match(inspectChapterBounds(gap,2).error,/Capítulo ausente/);
});

test('F4 range includes all subverse markers and refuses numbering gaps',()=>{
  const {resolveVerseRange}=require('../bible/f4-reader.js');
  const parsed=parseBook(['\\v Gn.1.1','Um.','\\v Gn.1.2','Dois.','\\v Gn.1.3a','Três A.','\\v Gn.1.3b','Três B.','\\v Gn.1.4','Quatro.'].join('\n'));
  const range=resolveVerseRange(parsed,1,2,3);
  assert.deepEqual(range.verses.map(v=>v.verseLabel),['2','3a','3b']);
  const gap=parseBook(['\\v Gn.1.1','Um.','\\v Gn.1.3','Três.'].join('\n'));
  assert.match(resolveVerseRange(gap,1,1,3).error,/lacuna/);
});

test('reference span parser recognizes same-chapter and cross-chapter endpoints structurally',()=>{
  const {resolveReferenceSpan}=require('../bible/reference-parser.js');
  assert.deepEqual(resolveReferenceSpan('João 3:16-21',books),{
    ref:{bookId:43,chapter:3,verse:16},
    endRef:{bookId:43,chapter:3,verse:21},
    crossesChapter:false
  });
  assert.deepEqual(resolveReferenceSpan('João 3:16–4:2',books),{
    ref:{bookId:43,chapter:3,verse:16},
    endRef:{bookId:43,chapter:4,verse:2},
    crossesChapter:true
  });
  assert.ok(resolveReferenceSpan('João 3:16-99:2',books).error);
  assert.ok(resolveReferenceSpan('João 3:16-2:2',books).error);
  assert.ok(resolveReferenceSpan('João 3:16-3:15',books).error);
});

test('F4 reader resolves cross-chapter spans from observed source markers and rejects missing chapters or gaps',()=>{
 const {resolveVerseSpan}=require('../bible/f4-reader.js');
 const parsed=parseBook(['\\v Jo.3.16','Dezesseis.','\\v Jo.3.17','Dezessete.','\\v Jo.3.18','Dezoito.','\\v Jo.4.1','Um.','\\v Jo.4.2','Dois.'].join('\n'));
 const result=resolveVerseSpan(parsed,3,17,4,2);
 assert.deepEqual(result.chapters.map(group=>[group.chapter,group.verses.map(v=>v.number)]),[[3,[17,18]],[4,[1,2]]]);
 assert.match(resolveVerseSpan(parsed,3,17,5,2).error,/capítulo 5 está ausente/);
 const gap=parseBook(['\\v Jo.3.16','Dezesseis.','\\v Jo.3.18','Dezoito.','\\v Jo.4.1','Um.','\\v Jo.4.2','Dois.'].join('\n'));
 assert.match(resolveVerseSpan(gap,3,16,4,2).error,/lacuna/);
 assert.match(resolveVerseSpan(parsed,3,19,4,2).error,/inicial não encontrado/);
 assert.match(resolveVerseSpan(parsed,3,17,4,3).error,/final não encontrado/);
});
test('Bible reader and workspace pass cross-chapter endpoints to source-backed rendering',()=>{
 const fs=require('node:fs'),path=require('node:path');
 const ui=fs.readFileSync(path.join(__dirname,'../bible/reader-ui.js'),'utf8');
 const workspace=fs.readFileSync(path.join(__dirname,'../bible/workspace.js'),'utf8');
 assert.ok(ui.includes('resolveVerseSpan(parsed,ref.chapter,ref.verse,ref.endRef.chapter,ref.endRef.verse)'));
 assert.ok(ui.includes("heading.textContent='Capítulo '+group.chapter"));
 assert.ok(workspace.includes('resolveReferenceSpan(queryInput.value, books)'));
 assert.ok(workspace.includes('...(endRef ? { endRef } : {})'));
});

test('Bible search detects a 101st match before presenting the first 100 as complete',()=>{
 const fs=require('node:fs'),path=require('node:path');
 const ui=fs.readFileSync(path.join(__dirname,'../bible/reader-ui.js'),'utf8');
 assert.ok(ui.includes('searchBook(p,q,entry.bookId,b.name,101-results.length)'));
 assert.ok(ui.includes('const limitReached=results.length>100'));
 assert.ok(ui.includes('const visibleResults=results.slice(0,100)'));
 assert.ok(ui.includes('Mais de 100 resultados encontrados. Exibindo os primeiros 100'));
});


test('F4 corpus audit records chapter boundaries from original verse markers',()=>{
  const {inspectF4Book}=require('../scripts/validate-bible-f4-corpus.cjs');
  const report=inspectF4Book([
    '\\v Gn.1.1 No princípio.',
    '\\v Gn.1.2 A terra.',
    '\\v Gn.2.1 Outro capítulo.'
  ].join('\n'),1,'gen.txt');
  assert.deepEqual(report.map(x=>[x.chapter,x.firstVerse,x.lastVerse,x.markerCount,x.missingVerses]),[
    [1,1,2,2,[]],[2,1,1,1,[]]
  ]);
});

test('F4 corpus audit rejects missing chapter and verse sequences',()=>{
  const {inspectF4Book}=require('../scripts/validate-bible-f4-corpus.cjs');
  const gap=inspectF4Book([
    '\\v Gn.1.1 Primeiro.',
    '\\v Gn.1.3 Terceiro.'
  ].join('\n'),1,'gen.txt');
  assert.deepEqual(gap[0].missingVerses,[2]);
  assert.equal(gap[0].hasNumberingGap,true);
  assert.throws(()=>inspectF4Book([
    '\\v Gn.1.1 Primeiro.',
    '\\v Gn.1.3 Terceiro.',
    '\\v Gn.1.2 Reversão.'
  ].join('\n'),1,'gen.txt'),/numeric verse reversal/);
  assert.throws(()=>inspectF4Book([
    '\\v Gn.1.1 Primeiro.',
    '\\v Gn.3.1 Terceiro capítulo.'
  ].join('\n'),1,'gen.txt'),/missing or out-of-order chapter/);
  assert.throws(()=>inspectF4Book('\\v Gn.1.2 Não começa no versículo 1.',1,'gen.txt'),/does not begin at verse 1/);
});

test('BLIVRE F4 Mark 5:19 segmentation is restored from wording already in the pinned source',()=>{
 const source=[
  '\\v Mc.5.18',
  'E quando ele entrava no barco, o que estivera endemoninhado rogou-lhe que estivesse com ele.',
  'Porém Jesus não lhe permitiu, mas lhe disse: “Vai para tua casa, aos teus, e anuncia-lhes quão grandes coisas o Senhor fez',
  'contigo, e como teve misericórdia de ti”.',
  '\\v Mc.5.20',
  'Então ele foi embora, e começou a anunciar em Decápolis quão grandes coisas Jesus havia feito com ele; e todos se admiravam.'
 ].join('\n');
 const parsed=parseBook(source);
 assert.deepEqual(parsed.chapters[5].map(v=>v.number),[18,19,20]);
 assert.equal(parsed.chapters[5][0].text,'E quando ele entrava no barco, o que estivera endemoninhado rogou-lhe que estivesse com ele.');
 assert.equal(parsed.chapters[5][1].text,'Porém Jesus não lhe permitiu, mas lhe disse: “Vai para tua casa, aos teus, e anuncia-lhes quão grandes coisas o Senhor fez contigo, e como teve misericórdia de ti”.');
 assert.equal(parsed.chapters[5][2].number,20);
 assert.equal(parsed.verseCount,2,'raw source marker count remains separately visible');
 assert.equal(parsed.displayVerseCount,3,'reader display count includes the documented segmentation repair');
 assert.equal(parsed.corrections.length,1);
 assert.equal(parsed.corrections[0].sourceMarkerMissing,true);
 assert.equal(parsed.corrections[0].sourceCommit,'a315a15e9f4d01883b62206fe441d57762f126b3');
});

test('BLIVRE F4 segmentation repair does not run when verse 19 already has a marker',()=>{
 const parsed=parseBook([
  '\\v Mc.5.18','Texto de 18.',
  '\\v Mc.5.19','Texto de 19.',
  '\\v Mc.5.20','Texto de 20.'
 ].join('\n'));
 assert.deepEqual(parsed.chapters[5].map(v=>v.number),[18,19,20]);
 assert.equal(parsed.corrections.length,0);
});


test('Bible book selector shows names without chapter totals and chapter selector exposes every chapter',()=>{
 const fs=require('node:fs'),path=require('node:path');
 const workspace=fs.readFileSync(path.join(__dirname,'../bible/workspace.js'),'utf8');
 assert.ok(workspace.includes('option.textContent = book.name;'));
 assert.ok(!workspace.includes("book.name + ' (' + book.chapters + ')'"));
 assert.ok(workspace.includes('for (let number = 1; number <= book.chapters; number++)'));
});
test('Bible verse selector is populated from the selected chapter source and ignores stale chapter loads',()=>{
 const fs=require('node:fs'),path=require('node:path');
 const workspace=fs.readFileSync(path.join(__dirname,'../bible/workspace.js'),'utf8');
 const reader=fs.readFileSync(path.join(__dirname,'../bible/reader-ui.js'),'utf8');
 assert.ok(workspace.includes('current.bookId !== detail.bookId || current.chapter !== detail.chapter'));
 assert.ok(workspace.includes('grouped.get(item.number).add(String(item.label || item.number))'));
 assert.ok(reader.includes('const chapterVerses=p.chapters[e.detail.chapter]||[]'));
 assert.ok(reader.includes("new CustomEvent('bible:chapter-loaded'"));
 assert.ok(reader.indexOf("new CustomEvent('bible:chapter-loaded'") < reader.indexOf('render(e.detail,p)'));
});
