(function(root){'use strict';
const clean=v=>String(v||'').replace(/\s+/g,' ').trim();
const normalize=v=>clean(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
function parseBook(source){
 const lines=String(source||'').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
 const chapters=Object.create(null),metadata=Object.create(null);let current=null,footnote=null,pendingPsalmTitle=null;
 const finishFootnote=()=>{if(footnote&&current){const n=clean(footnote.join(' '));if(n)current.footnotes.push(n);}footnote=null;};
 const finishVerse=()=>{finishFootnote();if(!current)return;current.text=clean(current.parts.join(' '));delete current.parts;(chapters[current.chapter]||(chapters[current.chapter]=[])).push(current);current=null;};
 for(const raw of lines){const line=raw.trim();if(!line)continue;
  const m=line.match(/^\\v\s+([A-Za-z0-9]+)\.(\d+)\.([0-9]+[a-z]?)(?:\s+(.*))?$/i);
  if(m){finishVerse();if(typeof pendingPsalmTitle==='string'){metadata[Number(m[2])]=pendingPsalmTitle;pendingPsalmTitle=null;}current={bookCode:m[1],chapter:Number(m[2]),number:Number.parseInt(m[3],10),verseLabel:m[3],parts:m[4]?[m[4]]:[],footnotes:[]};continue;}
  if(line==='\\fn'){footnote=[];continue;}if(line==='\\*fn'){finishFootnote();continue;}
  if(footnote){if(/^\\(?:key|ref|added|[A-Za-z][A-Za-z0-9_-]*)$/.test(line)||/^\\\*/.test(line))continue;footnote.push(raw);continue;}
  if(line==='\\psalm-title'){finishVerse();pendingPsalmTitle=[];continue;}
  if(line==='\\*psalm-title'){if(Array.isArray(pendingPsalmTitle))pendingPsalmTitle=clean(pendingPsalmTitle.join(' '));continue;}
  if(Array.isArray(pendingPsalmTitle)){pendingPsalmTitle.push(raw);continue;}
  if(/^\\(?:name-long|name-short|abbreviation|ubs-code)$/.test(line)||/^\\\*(?:name-long|name-short|abbreviation|ubs-code)$/.test(line)||/^\\[A-Za-z][A-Za-z0-9_-]*$/.test(line)||/^\\\*[A-Za-z][A-Za-z0-9_-]*$/.test(line))continue;
  if(current)current.parts.push(raw);
 }
 finishVerse();const verseCount=Object.values(chapters).reduce((s,c)=>s+c.length,0);
 if(!verseCount)throw new Error('Arquivo F4 sem marcadores de versículos reconhecíveis.');
 return {chapters,metadata,verseCount};
}
function inspectChapterBounds(parsed,chapter){
 const verses=parsed?.chapters?.[chapter];
 if(!Array.isArray(verses)||!verses.length)return {error:'Capítulo ausente na fonte selecionada.'};
 const numbers=[...new Set(verses.map(v=>v.number).filter(Number.isSafeInteger))].sort((a,b)=>a-b);
 if(!numbers.length)return {error:'Nenhum marcador numérico válido foi encontrado neste capítulo.'};
 const missing=[];
 for(let n=numbers[0];n<=numbers[numbers.length-1];n++)if(!numbers.includes(n))missing.push(n);
 return {first:numbers[0],last:numbers[numbers.length-1],markerCount:verses.length,distinctVerseCount:numbers.length,missing,continuous:missing.length===0};
}
function resolveVerseRange(parsed,chapter,start,end){
 const verses=parsed?.chapters?.[chapter];
 if(!Array.isArray(verses)||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<1||end<start)
  return {error:'Intervalo inválido ou capítulo ausente na fonte selecionada.'};
 const first=verses.findIndex(v=>v.number===start);
 let last=-1;
 for(let i=verses.length-1;i>=0;i--)if(verses[i].number===end){last=i;break;}
 if(first<0||last<first)
  return {error:'Um dos limites do intervalo não existe neste capítulo da edição selecionada.'};
 const selected=verses.slice(first,last+1);
 const selectedNumbers=new Set(selected.map(v=>v.number));
 for(let n=start;n<=end;n++)if(!selectedNumbers.has(n))
  return {error:'O intervalo contém uma lacuna no texto-fonte (versículo '+n+'). Nenhum trecho incompleto foi apresentado.'};
 return {verses:selected};
}

function resolveVerseSpan(parsed,startChapter,startVerse,endChapter,endVerse){
 if(!Number.isSafeInteger(startChapter)||!Number.isSafeInteger(endChapter)||
    !Number.isSafeInteger(startVerse)||!Number.isSafeInteger(endVerse)||
    startChapter<1||endChapter<startChapter||startVerse<1||endVerse<1||
    (startChapter===endChapter&&endVerse<startVerse))
  return {error:'Intervalo inválido ou destino anterior à referência inicial.'};
 const chapters=[];
 for(let chapter=startChapter;chapter<=endChapter;chapter++){
  const verses=parsed?.chapters?.[chapter];
  if(!Array.isArray(verses)||!verses.length)
   return {error:'O capítulo '+chapter+' está ausente na fonte selecionada. Nenhum intervalo parcial foi exibido.'};
  let first=0,last=verses.length-1;
  if(chapter===startChapter){first=verses.findIndex(v=>v.number===startVerse);if(first<0)return {error:'Versículo inicial não encontrado na fonte selecionada.'};}
  if(chapter===endChapter){last=-1;for(let i=verses.length-1;i>=0;i--)if(verses[i].number===endVerse){last=i;break;}if(last<0)return {error:'Versículo final não encontrado na fonte selecionada.'};}
  if(last<first)return {error:'Os limites do intervalo não estão em ordem na fonte selecionada.'};
  const selected=verses.slice(first,last+1);
  const nums=[...new Set(selected.map(v=>v.number).filter(Number.isSafeInteger))].sort((a,b)=>a-b);
  const low=chapter===startChapter?startVerse:nums[0];
  const high=chapter===endChapter?endVerse:nums[nums.length-1];
  for(let n=low;n<=high;n++)if(!nums.includes(n))
   return {error:'O intervalo contém uma lacuna no capítulo '+chapter+' (versículo '+n+'). Nenhum trecho incompleto foi apresentado.'};
  chapters.push({chapter,verses:selected});
 }
 return {chapters};
}
function searchBook(parsed,query,bookId,bookName,limit){const needle=normalize(query);if(needle.length<2)return[];const out=[];for(const[ch,verses]of Object.entries(parsed.chapters))for(const v of verses)if(normalize(v.text).includes(needle)){out.push({bookId,bookName,chapter:Number(ch),verse:v.number,text:v.text});if(out.length>=(limit||100))return out;}return out;}
const api={parseBook,searchBook,resolveVerseRange,resolveVerseSpan,inspectChapterBounds,normalize};root.BibleF4Reader=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
