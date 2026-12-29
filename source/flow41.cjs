'use strict';
// A checkpoint and an interrupted ranked run have different rules. Continue
// can restore either one, but a resumed run can never submit a ranked score.
function campaignProgress41(){
 const key='hf-completed41';
 let completed=Number(stored(key,0));
 if(!Number.isInteger(completed)||completed<0||completed>13)completed=0;
 const f=getPoint5();
 const previous=stored('hf-library-12',[]);
 if(clearedCampaign13)completed=13;
 if(f)completed=Math.max(completed,Number(chapterNum(f.chapter))-1);
 // 09.0 also put isolated practice clears in the gallery. Never use an
 // out-of-order entry, a preset opponent or a lone rank as campaign proof.
 if(stored(key,null)===null&&Array.isArray(previous)){
  const best=rankRead13().best;
  while(completed<13&&previous.includes(completed+1)&&best?.[chapterOrder[completed]])completed++
 }
 keep(key,completed);
 let parked=stored('hf-parked41',null);
 if(parked&&(!parked.restart41||!Object.hasOwn(presets,parked.level)||!story5[parked.chapter]||
   !Number.isInteger(parked.chapter)||parked.n!==0||!parked.id||!Number.isFinite(parked.score)||
   !Number.isInteger(parked.lives)||parked.lives<1||!Number.isFinite(parked.at)))parked=null;
 function store(f){parked=f;keep('hf-parked41',f)}
 function has(i){const n=Number(chapterNum(i));return n>0&&n<=completed}
 function mark(i){
  if(practice||unrated13())return;
  const n=Number(chapterNum(i));
  if(n>0&&n<=13&&n>completed){
   completed=n;keep(key,completed)
  }
 }
 function gate(b,i,fn){
  if(has(i)){b.onclick=()=>{if(has(i))fn()};return}
  b.disabled=true;b.classList.add('locked41');
  b.querySelector('small').textContent=HF_EN11?'Locked':'Закрыто';
  b.title=HF_EN11?'Finish this chapter in the campaign first':'Сначала пройдите эту главу в кампании'
 }
 function continueRun(){
  if($('start').disabled)return;
  const saved=getPoint5();
  if(!saved||!parked)return restorePoint(parked||saved);
  panel(HF_EN11?'CONTINUE':'ПРОДОЛЖИТЬ','<div id="runs41"></div>',HF_EN11?'Back':'Назад',home,'chapters');
  $('exit').hidden=true;
  for(const f of [parked,saved]){
   const title=f.restart41?(HF_EN11?'Chapter start':'Начало главы'):(HF_EN11?'Checkpoint':'Контрольная точка');
   button13($('runs41'),chapterNum(f.chapter)+' · '+story5[f.chapter][0]+'   /   '+title,()=>restorePoint(f))
  }
 }
 return {get total(){return completed},get parked(){return parked},store,has,mark,gate,continueRun}
}
function shaderHistory41(gl){
 // Browser-owned program binaries cannot be exported from a WebGL context.
 // A completed sweep permits a smaller startup queue on the same renderer.
 const key='hfr1.shader-sweep41';
 let fingerprint='';
 try{
  const c=gl.getContext(),info=c.getExtension('WEBGL_debug_renderer_info');
  const stamp=JSON.stringify(['__SHADER_REV41__',navigator.userAgent,c.getParameter(c.VERSION),
    c.getParameter(c.SHADING_LANGUAGE_VERSION),c.getParameter(info?.UNMASKED_VENDOR_WEBGL||c.VENDOR),
    c.getParameter(info?.UNMASKED_RENDERER_WEBGL||c.RENDERER),c.getParameter(c.MAX_TEXTURE_SIZE),
    c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),c.getSupportedExtensions()?.sort()]);
  let h=2166136261;for(let i=0;i<stamp.length;i++)h=Math.imul(h^stamp.charCodeAt(i),16777619);
  fingerprint=(h>>>0).toString(36)
 }catch{}
 function clear(){try{localStorage.removeItem(key)}catch{}}
 function accept(){if(fingerprint)try{localStorage.setItem(key,fingerprint)}catch{}}
 let hit=false;
 try{hit=!!fingerprint&&localStorage.getItem(key)===fingerprint}catch{}
 return {hit,accept,clear}
}
module.exports=function flow41(source){
 const {once,all,span,finish}=require('./edit18.cjs')(source,'campaign41');
 once('const gallery12=(()=>{',campaignProgress41.toString()+'\nconst progress41=campaignProgress41();\nconst gallery12=(()=>{');
 once("const saved=stored(storage,null),done=new Set([0,...(Array.isArray(saved)?saved:[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=13)]);",
      "const done=new Set([0]);");
 span('function restore(){\n  if(!saved){',' let root,opened=false,tab=0,',
  "for(let n=1;n<=progress41.total;n++)done.add(n);\n");
 once("if(reel13!==null)return;const n=Number(chapterNum(i));",
      "if(practice||unrated13())return;progress41.mark(i);const n=Number(chapterNum(i));");
 once('done.add(n);keep(storage,[...done]);refreshBadge()','for(let j=1;j<=n;j++)done.add(j);keep(storage,[...done]);refreshBadge()');
 once('if(!Number.isInteger(id))id=-1;', 'if(!Number.isInteger(id))id=-1;if(id>=0&&!progress41.has(id))return;');
 once('if(!stats13||unrated13()||stats13.finished||stats13.i!==i||i===13)return;', 
      'if(practice||!stats13||unrated13()||stats13.finished||stats13.i!==i||i===13)return;');
 once('function beginPractice(i){','function beginPractice(i){if(!progress41.has(i))return;');
 once('function beginBlackBox14(demo=true){','function beginBlackBox14(demo=true){if(demo&&!progress41.has(12))return false;');
 once("b.onclick=()=>pickLevel(i);$('hfMap').appendChild(b);badge13(b,i)",
      "progress41.gate(b,i,()=>pickLevel(i));$('hfMap').appendChild(b);if(!b.disabled)badge13(b,i)");
 once('b.onclick=fn;m.insertBefore(b,at||null)','progress41.gate(b,12,fn);m.insertBefore(b,at||null)');
 once('operationLinks13();for(let i of chapterOrder){',
  `operationLinks13();
  const summary=$('info').querySelector('.hfSummary');
  summary.textContent=progress41.total+' / 13  ·  '+(HF_EN11?'Campaign chapters cleared':'Глав пройдено в кампании');
  const help=$('hfMap').nextElementSibling;
  help.textContent=HF_EN11?'Finish a chapter in the campaign to replay it here. Practice leaves your campaign and scores unchanged.':'Пройдите главу в кампании, чтобы открыть повтор. Тренировка не влияет на сохранение и рекорды.';
  for(let i of chapterOrder){`);
 once('if(practice&&showChapter8&&next<story5.length&&chapter!==13){',
      'if(practice&&reel13===null&&next<story5.length&&!progress41.has(next)){endPractice();return}\n  if(practice&&showChapter8&&next<story5.length&&chapter!==13){');
 once('const target=stage+1;if(practice&&showChapter8){',
      'if(practice&&reel13===null&&!series13()&&!progress41.has(chapterOrder[chapterOrder.indexOf(chapter)+1])){endPractice();return}\n const target=stage+1;if(practice&&showChapter8){');
 once('function noPoints(){return !!run&&!run.points}',`function noPoints(){return !!run&&!run.points}
 function leave41(){
  if(practice||unrated13()||!noPoints()||!run.base||lives<1)return;
  progress41.store({...copy(run.base),restart41:true,lives,continues,mission})
 }`);
 once('return {clear,select,launch,restore,noPoints,enter,complete,finish,scores,record,capture,lose,option,pauseNote}',
      'return {clear,select,launch,restore,noPoints,enter,complete,finish,scores,record,capture,lose,option,pauseNote,leave41}');
 once('run={id:f.id,points:true,eligible:false}',"run={id:f.id,points:!f.restart41,eligible:false,base:f.restart41?copy(f):null}");
 once("function showSave(){return sortie25.noPoints()?null:getPoint5()}",
      "function showSave(){return sortie25.noPoints()?null:progress41.parked||getPoint5()}");
 once("$('continueRun').onclick=()=>restorePoint(showSave());","$('continueRun').onclick=()=>progress41.continueRun();");
 once("function home(){Race5.dropSalt28();","function home(){if(hold&&dialogKind==='pause')sortie25.leave41();Race5.dropSalt28();");
 once('function restorePoint(f){if(mode===\'menu\'&&$(\'start\').disabled)return;resume5(f)}',
      "function restorePoint(f){if(mode==='menu'&&$('start').disabled)return;if(f?.restart41)progress41.store(null);resume5(f)}");
 once("Ranked · Leaving ends this run","Ranked · Continue from chapter start unranked after leaving");
 once("В зачёт · Выход завершит вылет","В зачёт · После выхода можно продолжить с начала главы вне зачёта");
 once("Unranked · No saves","Unranked · Continue from chapter start");
 once("Вне зачёта · Без сохранений","Вне зачёта · Возврат к началу главы");
 once("Ranked in this browser only. No saves. Retry from chapter start.","Ranked locally. Leaving ends your ranked attempt. Continue from chapter start unranked.");
 once("В зачёт только в этом браузере. Без сохранений. Повтор с начала главы.","Рекорд в этом браузере. После выхода можно продолжить с начала главы вне зачёта.");
 // The shell captures language clicks before the gallery is first displayed.
 once('function shaderLaunch27(){',shaderHistory41.toString()+'\nfunction shaderLaunch27(){');
 once("const label=HF_EN11?'COMPILING SHADERS':'КОМПИЛЯЦИЯ ШЕЙДЕРОВ';",`const history41=shaderHistory41(gl);
 const opening41=()=>typeof HFWeb!=='undefined'&&HFWeb.waiting(bar);
 if(history41.hit){
  // point() continues to request the briefing, current chapter and next shot.
  // Keep the normal opening audio gate on the hosted edition.
  if(!opening41())return;
  for(const b of buttons)b.disabled=true;
  start.style.display='none';bar.hidden=false;bar.classList.add('shader27');
  const pending=setInterval(()=>{
   if(lost17||contextPending33()||opening41())return;
   clearInterval(pending);bar.hidden=true;bar.classList.remove('shader27');
   start.style.removeProperty('display');for(const b of buttons)b.disabled=false
  },100);return
 }
 const label=HF_EN11?'COMPILING SHADERS':'КОМПИЛЯЦИЯ ШЕЙДЕРОВ';`);
 once('if(complete){\n   stop();',`if(complete){
   history41.accept();stop();
   bar.setAttribute('aria-valuenow','100');$('loadPercent').textContent='100%';
   $('loadLine').style.transform='scaleX(1)';
   $('loadStep').textContent=total+' / '+total;`);
 once('if(!hasGL||failed||performance.now()-changed>60000){\n   stop();','if(!hasGL||failed||performance.now()-changed>60000){\n   history41.clear();stop();');
 once('lost17=true;trigger=queued=false;pointer=null;', "try{localStorage.removeItem('hfr1.shader-sweep41')}catch{}\n  lost17=true;trigger=queued=false;pointer=null;");
 return finish()
};


