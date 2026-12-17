(async () => {
'use strict';
const authReady=window.NAVI_AUTH_READY;
if(!authReady)return;
let session;
try{session=await authReady;}catch(error){return;}
if(!session?.user?.id)return;
const $ = id => document.getElementById(id);
const STORE = 'navi.intelligence.ingestion.v1:'+session.user.id;
const MAX_FILE = 15 * 1024 * 1024;
let extracted = '';
let sourceName = '';
let lastResult = null;
const say = (message, error=false) => { const el=$('ingestStatus'); if(el){el.textContent=message;el.style.color=error?'#ff9aa2':'#aec1d5';} };
const safe = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function saveHistory(result){
  try { const list=JSON.parse(localStorage.getItem(STORE)||'[]'); list.unshift(result); localStorage.setItem(STORE,JSON.stringify(list.slice(0,20))); }
  catch(e){ say('Análise concluída, mas o histórico local não pôde ser salvo. Exporte o relatório.',true); }
}
function fileText(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error('Falha ao ler o arquivo.'));
    reader.onload=()=>resolve(String(reader.result||''));
    reader.readAsText(file);
  });
}
async function extractFile(file){
  if(file.size>MAX_FILE) throw new Error('Arquivo acima do limite de 15 MB.');
  const ext=file.name.split('.').pop().toLowerCase();
  if(['txt','md','csv','json','xml','html','htm','log'].includes(ext)){
    let text=await fileText(file);
    if(['html','htm','xml'].includes(ext)){const doc=new DOMParser().parseFromString(text,'text/html');text=doc.body?.innerText||doc.documentElement?.textContent||'';}
    if(ext==='json'){try{text=JSON.stringify(JSON.parse(text),null,2)}catch(e){throw new Error('JSON inválido: '+e.message)}}
    return text;
  }
  if(ext==='pdf'){
    if(!window.pdfjsLib) throw new Error('Leitor PDF não carregou. Atualize a página e tente novamente.');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const buffer=await file.arrayBuffer(), pdf=await window.pdfjsLib.getDocument({data:buffer}).promise;
    const pages=[];
    for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i);const content=await page.getTextContent();pages.push(content.items.map(x=>x.str).join(' '));}
    return pages.join('\n\n');
  }
  if(ext==='docx'){
    if(!window.mammoth) throw new Error('Leitor DOCX não carregou. Atualize a página e tente novamente.');
    const result=await window.mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});return result.value;
  }
  if(['xlsx','xls'].includes(ext)){
    if(!window.XLSX) throw new Error('Leitor de planilhas não carregou. Atualize a página e tente novamente.');
    const workbook=window.XLSX.read(await file.arrayBuffer(),{type:'array'});
    return workbook.SheetNames.map(name=>'PLANILHA: '+name+'\n'+window.XLSX.utils.sheet_to_csv(workbook.Sheets[name])).join('\n\n');
  }
  throw new Error('Formato não suportado. Use TXT, MD, CSV, JSON, XML, HTML, LOG, PDF, DOCX, XLS ou XLSX.');
}
async function extractUrl(url){
  const parsed=new URL(url);
  if(!['http:','https:'].includes(parsed.protocol)) throw new Error('Informe um endereço HTTP ou HTTPS.');
  if(parsed.username||parsed.password) throw new Error('URLs com credenciais embutidas não são aceitas.');
  const response=await fetch(parsed.href,{method:'GET',credentials:'omit',redirect:'follow'});
  if(!response.ok) throw new Error('A fonte respondeu HTTP '+response.status+'.');
  const type=(response.headers.get('content-type')||'').toLowerCase();
  if(type.includes('application/pdf')){
    const blob=await response.blob();if(blob.size>MAX_FILE)throw new Error('Fonte acima do limite de 15 MB.');
    const file=new File([blob],'fonte.pdf',{type:'application/pdf'});return extractFile(file);
  }
  if(type.includes('json')){const value=await response.json();return JSON.stringify(value,null,2);}
  if(type.includes('text/')){
    const text=await response.text();
    if(type.includes('html')){const doc=new DOMParser().parseFromString(text,'text/html');return doc.body?.innerText||'';}
    return text;
  }
  throw new Error('Tipo de conteúdo não suportado pela leitura de link. Baixe a fonte e envie o arquivo.');
}
function analyze(text, name, kind){
  const normalized=text.replace(/\r/g,'').replace(/[ \t]+/g,' ');
  const words=normalized.trim()?normalized.trim().split(/\s+/):[];
  const lines=normalized.split('\n').map(x=>x.trim()).filter(Boolean);
  const urls=(normalized.match(/https?:\/\/[^\s"'<>]+/g)||[]);
  const dates=(normalized.match(/\b(?:20\d{2}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]20\d{2})\b/g)||[]);
  const emails=(normalized.match(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi)||[]);
  const numbers=(normalized.match(/\b\d+(?:[.,]\d+)?%?\b/g)||[]);
  const duplicates=lines.length-new Set(lines.map(x=>x.toLowerCase())).size;
  const suspicious=/(TODO|TBD|PENDENTE|A DEFINIR|XXX|Lorem ipsum)/gi;
  const placeholders=(normalized.match(suspicious)||[]).length;
  const headings=lines.filter(x=>/^#{1,6}\s|^[A-ZÁÉÍÓÚÃÕÇ0-9][A-ZÁÉÍÓÚÃÕÇ0-9 \-_:]{4,}$/.test(x)).length;
  const emptyish=words.length===0;
  const findings=[];
  if(emptyish)findings.push({level:'alto',title:'Conteúdo vazio',detail:'Não foi possível extrair texto para análise.'});
  if(words.length<100)findings.push({level:'médio',title:'Base textual reduzida',detail:'Menos de 100 palavras; conclusões abrangentes não são sustentáveis.'});
  if(duplicates>0)findings.push({level:'médio',title:'Linhas repetidas',detail:duplicates+' linha(s) repetida(s) encontradas.'});
  if(placeholders>0)findings.push({level:'médio',title:'Marcadores pendentes',detail:placeholders+' ocorrência(s) de TODO/TBD/PENDENTE ou marcador semelhante.'});
  if(!dates.length)findings.push({level:'baixo',title:'Referências temporais ausentes',detail:'Não foram detectadas datas no padrão reconhecido.'});
  if(!urls.length)findings.push({level:'baixo',title:'Referências externas não detectadas',detail:'Nenhuma URL foi identificada no conteúdo.'});
  if(emails.length)findings.push({level:'atenção',title:'Possíveis dados pessoais',detail:'Foram detectados '+emails.length+' endereço(s) de e-mail. Revise antes de compartilhar.'});
  const completeness=Math.min(100,Math.round((Math.min(words.length,500)/500*45)+(Math.min(headings,8)/8*20)+(Math.min(dates.length,5)/5*15)+(Math.min(urls.length,5)/5*10)+(lines.length>5?10:0)));
  const quality=Math.max(0,Math.min(100,completeness-Math.min(duplicates*2,15)-Math.min(placeholders*3,18)-(emptyish?100:0)));
  const result={id:(crypto.randomUUID?.()||String(Date.now())),createdAt:new Date().toISOString(),source:name,sourceType:kind,characters:normalized.length,words:words.length,lines:lines.length,dates:dates.length,urls:urls.length,numbers:numbers.length,emails:emails.length,duplicateLines:duplicates,placeholders,headings,completeness,quality,findings,excerpt:normalized.slice(0,1200),method:'Heurísticas determinísticas de estrutura e conteúdo; não é validação factual, auditoria ou certificação.'};
  return result;
}
function render(result){
  lastResult=result;
  $('ingestResults').innerHTML='<div class="grid"><div class="stat"><b>'+result.quality+'/100</b><small>Índice heurístico de organização</small></div><div class="stat"><b>'+result.words.toLocaleString('pt-BR')+'</b><small>Palavras extraídas</small></div><div class="stat"><b>'+result.findings.length+'</b><small>Achados automáticos</small></div></div>'+
  '<div class="criteria"><strong>Indicadores aferidos do conteúdo</strong><p class="muted">Caracteres: '+result.characters+' · Linhas: '+result.lines+' · Datas: '+result.dates+' · URLs: '+result.urls+' · Números: '+result.numbers+' · E-mails: '+result.emails+'</p><p class="muted">Completude estrutural estimada: '+result.completeness+'/100 · Duplicidades: '+result.duplicateLines+' · Marcadores pendentes: '+result.placeholders+'</p></div>'+
  '<h3>Achados e alertas</h3>'+(result.findings.length?result.findings.map(f=>'<div class="criteria"><strong>'+safe(f.level.toUpperCase())+' · '+safe(f.title)+'</strong><small>'+safe(f.detail)+'</small></div>').join(''):'<p class="muted">Nenhum alerta heurístico identificado. Isso não comprova exatidão dos dados.</p>')+
  '<h3>Trecho extraído</h3><div class="output">'+safe(result.excerpt)+(result.characters>1200?'\n… (trecho truncado na prévia)':'')+'</div><p class="muted">'+safe(result.method)+'</p>';
  $('ingestExport').hidden=false;
}
$('ingestFile').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 try{say('Extraindo '+file.name+'…');extracted=await extractFile(file);sourceName=file.name;$('ingestPreview').textContent=extracted.slice(0,1000);say('Arquivo extraído. Revise a prévia e execute a avaliação.');}
 catch(err){extracted='';say(err.message,true);}
});
$('ingestLoadUrl').onclick=async()=>{
 const url=$('ingestUrl').value.trim();if(!url){say('Informe um link para análise.',true);return;}
 try{say('Acessando a fonte…');extracted=await extractUrl(url);sourceName=url;$('ingestPreview').textContent=extracted.slice(0,1000);say('Conteúdo obtido. Se a fonte bloquear CORS ou exigir login, baixe o arquivo e envie-o.');}
 catch(err){extracted='';say(err.message+' Links protegidos por login ou bloqueados por CORS não podem ser lidos diretamente no navegador.',true);}
};
$('ingestRun').onclick=()=>{
 if(!extracted.trim()){say('Envie um arquivo ou carregue um link antes de avaliar.',true);return;}
 const result=analyze(extracted,sourceName,sourceName.startsWith('http')?'url':'arquivo');
 render(result);saveHistory(result);say('Avaliação concluída. Resultados derivados do conteúdo efetivamente extraído.');
};
$('ingestExport').onclick=()=>{
 if(!lastResult)return;
 const blob=new Blob([JSON.stringify({product:'NAVI Intelligence Engine',report:lastResult,sourceText:extracted},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='navi-avaliacao-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$('ingestClear').onclick=()=>{extracted='';sourceName='';lastResult=null;$('ingestFile').value='';$('ingestUrl').value='';$('ingestPreview').textContent='Aguardando fonte.';$('ingestResults').textContent='Nenhuma avaliação executada.';$('ingestExport').hidden=true;say('Dados temporários desta sessão foram limpos.');};
})();