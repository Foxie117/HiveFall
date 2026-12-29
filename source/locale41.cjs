'use strict';
// A single language state for the shell, caption bank and game. Keep the renderer,
// active loader, unlocks, gallery selection and audio graph alive across switches.
function liveText41(words){
 const listeners=[],key='hfr1.hf-lang';
 const controls=document.querySelectorAll('#hfLanguages button');
 const tag=location.hash.match(/^#lang=(en|ru)$/);
 let lang=/^ru(?:-|$)/i.test(navigator.language||'ru')?'ru':'en';
 try{const value=localStorage.getItem(key);if(value==='ru'||value==='en')lang=value}catch{}
 if(tag)lang=tag[1];
 function on(fn){listeners.push(fn)}
 function bind(fn){on(fn);fn()}
 // These are static data definitions. Only translatable text is refreshed.
 // Keep object identities for references held by inventory, radio and difficulty.
 function table(make){
  const value=make();
  function sync(a,b){
   for(const k of Object.keys(b)){
    if(typeof b[k]==='string'&&typeof a[k]==='string')a[k]=b[k];
    else if(a[k]&&b[k]&&typeof b[k]==='object'&&typeof a[k]==='object')sync(a[k],b[k])
   }
  }
  on(()=>sync(value,make()));
  return value
 }
 function collect(node){
  if(node.nodeType===3){
   const ru=node.nodeValue,word=ru.trim();
   if(Object.hasOwn(words,word)){
    const en=ru.replace(word,words[word]);
    on(()=>{if(node.isConnected)node.nodeValue=HF_EN11?en:ru})
   }
   return
  }
  if(node.nodeType!==1||/^(SCRIPT|STYLE|SVG)$/i.test(node.tagName))return;
  for(const attr of ['aria-label','title','placeholder']){
   const ru=node.getAttribute(attr);
   if(ru&&Object.hasOwn(words,ru))on(()=>node.setAttribute(attr,HF_EN11?words[ru]:ru))
  }
  for(const child of node.childNodes)collect(child)
 }
 function render(){
  HF_EN11=lang==='en';document.documentElement.lang=lang;
  for(const b of controls)b.setAttribute('aria-pressed',String(b.dataset.language===lang));
  for(const fn of listeners)fn()
 }
 collect(document.body);
 render();
 for(const button of controls)button.onclick=()=>{
  const next=button.dataset.language;
  if(next===lang)return;
  lang=next;
  let saved=false;
  try{localStorage.setItem(key,lang);saved=localStorage.getItem(key)===lang}catch{}
  if(tag||!saved){
   try{history.replaceState(history.state,'','#lang='+lang)}catch{location.hash='lang='+lang}
  }
  render()
 };
 return {on,bind,table}
}
function change(s,old,updated){
 const at=s.indexOf(old);
 if(at<0||s.indexOf(old,at+1)>=0)throw Error('Missing or ambiguous locale anchor '+old.slice(0,65));
 return s.slice(0,at)+updated+s.slice(at+old.length)
}
// Wrap specific data literals only. Never scan into inline models, audio or code.
function literal(s,prefix,first=''){
 const index=s.indexOf(prefix+first);
 if(index<0)throw Error('Missing data '+prefix+first);
 const start=index+prefix.length;
 if(!'[{'.includes(s[start]))throw Error('Expected data '+prefix);
 let depth=0,quote='';
 for(let i=start;i<start+220000&&i<s.length;i++){
  const c=s[i];
  if(quote){if(c==='\\')i++;else if(c===quote)quote='';continue}
  if(c==='"'||c==="'"){quote=c;continue}
  if(c==='['||c==='{')depth++;
  if((c===']'||c==='}')&&!--depth){
   const data=s.slice(start,i+1);
   if(!/HF_EN11|\bL\(/.test(data))throw Error('Untranslated '+prefix);
   return s.slice(0,start)+'HFText41.table(()=>('+data+'))'+s.slice(i+1)
  }
 }
 throw Error('Unbalanced '+prefix)
}
function head(s){
 const a=s.indexOf('const HF_EN11=(()=>{'),b=s.indexOf("return lang==='en'\n})();",a);
 if(a<0||b<a||b-a>12000)throw Error('Unexpected language switch');
 const words=s.slice(a,b).match(/const words=(\{[^\n]+\});/)[1];
 JSON.parse(words);
 return s.slice(0,a)+'let HF_EN11;const HFText41=('+liveText41.toString()+')('+words+');'+s.slice(b+"return lang==='en'\n})();".length)
}
function bank(s){
 for(const key of ['RADIO','BRIEF','CHAT'])s=literal(s,'const '+key+'=');
 return s
}
function runtime(s){
 const once=(a,b)=>{s=change(s,a,b)};
 for(const [key,first] of [
  ['const buffers={},subs='],['paths=[76,79,80],zones='],['const presets=','{'],
  ['const lootData='],['const gear=','[\n {short:'],['gear.push(',"{short:'MR-12'"],
  ['const callsign=','{capt:'],['const tokens8='],['const badgeNames8='],['const tagWords8='],
  ['const story5='],['const marks7='],['const NAMES=','[[(HF_EN11?'],['const TITLE=','[(HF_EN11?'],
  [',GOAL=','[(HF_EN11?'],[',names=','[(HF_EN11?"THE FEEDING CHANNEL"'],['const deepNames='],
  ['const reels5='],['const lines=','{\n    orbit_swarm18:'],[',titles=','[(HF_EN11?"ESCORT"'],
  ['const names=',"[L('РЕМОНТНАЯ СЛУЖБА'"]
 ])s=literal(s,key,first);
 once('storyReels7();','HFText41.bind(storyReels7);');
 once('const starter7=gear.map(g=>({...g}));',
      'const starter7=gear.map(g=>({...g}));HFText41.on(()=>{for(const g of starter7){const original=gear.find(x=>x.short===g.short);if(original)g.name=original.name}});');
 // Replay caption overrides in their original registration order. Never restart audio.
 let count=0;
 s=s.replace(/^((?:for\(const \[(?:key|id|k),\[[^\n]*?\]\] of Object.entries\([^\n]*?\))?RADIO(?:\.\w+|\[\w+\])=\[[^\n]*?HF_EN11\?[^\n]*?\];)$/gm,(_,line)=>{
  count++;return 'HFText41.bind(()=>{'+line+'});'
 });
 if(count!==32)throw Error('Unexpected radio rows '+count);
 once('const say18=(k,len,ru,en)=>{RADIO[k]=[len,HF_EN11?en:ru]};',
      'const say18=(k,len,ru,en)=>HFText41.bind(()=>{RADIO[k]=[len,HF_EN11?en:ru]});');
 once('if(!HF_EN11){\n RADIO.larkB','HFText41.bind(()=>{if(!HF_EN11){\n RADIO.larkB');
 once('\n}\n// Optional action beats','\n}});\n// Optional action beats');
 once('entry.append(personal);',`entry.append(personal);
 HFText41.on(()=>{
  label.textContent=HF_EN11?'Leaderboard':'Таблица лидеров';
  entry.setAttribute('aria-label',label.textContent);
  personal.firstChild.nodeValue=HF_EN11?'Personal best':'Мой рекорд'
 });`);
 const credits="title=L('Авторы и лицензии','Credits & licenses'),closeLabel=L('Закрыть','Close')";
 once('const '+credits,'let '+credits);
 once('document.body.append(dialog);\n function view(){',
  "document.body.append(dialog);\n HFText41.on(()=>{"+credits+";trigger.title=trigger.lastChild.textContent=title;trigger.setAttribute('aria-label',title);dialog.replaceChildren()});\n function view(){");
 once('const en=HF_EN11, l=(ru,eng)=>en?eng:ru,','const l=(ru,eng)=>HF_EN11?eng:ru,');
 once('const originals27=[','const {originals27,trackers27,models}=HFText41.table(()=>{\n const originals27=[');
 const tracks='let tracks=originals27,level27=1;';
 once(tracks,'');
 const sort='models.sort((a,b)=>a[0]-b[0]);';
 once(sort,sort+'\n return {originals27,trackers27,models}\n });\n '+tracks);
 once("const name=l('Галерея','Gallery'),pad=","let name=l('Галерея','Gallery');const pad=");
 const play="playText=l('Воспроизвести','Play'),pauseText=l('Пауза','Pause')";
 once('const '+play+';',"let "+play+";\n HFText41.on(()=>{"+play+";btn.childNodes[1].nodeValue=name=l('Галерея','Gallery');tabNames[0]=l('Музыка','Music');tabNames[1]=l('Модели','Models')});");
 // The same interlock covers startup and a recovered WebGL context, including
 // keyboard activation and the gallery entry points in chapter extras.
 once("buttons=[start,$('chapterBtn'),$('continueRun')]","buttons=[start,$('chapterBtn'),$('continueRun'),$('galleryBtn12')]");
 s=s.replaceAll("['start','chapterBtn','continueRun']","['start','chapterBtn','continueRun','galleryBtn12']");
 once("if(opened||mode!=='menu'||hold||!HFLoad.ready)return;","if(btn.disabled||$('start').disabled||opened||mode!=='menu'||hold||!HFLoad.ready)return;");
 once("model13(id){\n   const i=models.findIndex","model13(id){\n   if(btn.disabled||$('start').disabled||!HFLoad.ready)return false;\n   const i=models.findIndex");
 once("function shaderLaunch27(){",`HFText41.on(()=>{
  $('sound').setAttribute('aria-label',muted?(HF_EN11?'Unmute':'Включить звук'):(HF_EN11?'Mute':'Выключить звук'));
  $('quickLoad13').setAttribute('aria-label',HF_EN11?'Reload · R':'Перезарядка · R');
  menuSave();
  const bar=$('assetLoader');
  if(!bar.classList.contains('shader27'))return;
  const retry=$('shaderRetry41');
  const label=retry?(HF_EN11?'SHADER ERROR':'ОШИБКА ШЕЙДЕРОВ'):(HF_EN11?'COMPILING SHADERS':'КОМПИЛЯЦИЯ ШЕЙДЕРОВ');
  $('loadText').textContent=label;bar.setAttribute('aria-label',label);
  if(retry){
   retry.textContent=HF_EN11?'Retry':'Повторить';
   $('loadStep').textContent=HF_EN11?'Restart to retry':'Перезапустите для повтора'
  }else if(!Number(bar.dataset.total))$('loadStep').textContent=HF_EN11?'Preparing…':'Подготовка…'
 });
function shaderLaunch27(){`);
 once('retry.onclick=()=>location.reload();bar.after(retry);','retry.id="shaderRetry41";retry.onclick=()=>location.reload();bar.after(retry);');
 return s
}
module.exports={head,bank,runtime};
