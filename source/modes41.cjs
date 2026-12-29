'use strict';
function honours41(){
 const queue=[];
 let timer,pane;
 const entries=[
  ['ten','Плотный огонь','Rapid fire','Цепочка из 10 противников','Reach a ten-kill streak'],
  ['marksman','Снайпер','Sharpshooter','Точность 75% за главу от 20 выстрелов','Finish with 75% accuracy over at least 20 shots'],
  ['clean','Без царапин','Unscathed','Пройти главу без урона','Finish a chapter without damage'],
  ['save','Эвакуация','Medevac','Спасти троих за один вылет','Rescue three in one campaign'],
  ['won','Три вспышки','Three flashes','Победить Хор в кампании','Defeat the Choir in the campaign'],
  ['secret','Общий канал','Open channel','Услышать ответ всех спасённых','Hear every survivor answer']
 ];
 const mods=[
  ['blast','ten','Взрывной рой','Explosive bugs','burst'],
  ['big','marksman','Большие головы','Big heads','target'],
  ['one','clean','Одна жизнь','One life','heart'],
  ['mirror','save','Зеркальные маршруты','Mirrored routes','mirror'],
  ['ammo','won','Бесконечные патроны','Unlimited ammo','ammo'],
  ['bio','won','Оружие Хора','Choir weapon','fang'],
  ['vhs','won','Видеокассета','VHS filter','film'],
  ['choir','secret','Заражённый канал','Haunted comms','voice']
 ];
 const strokes={
  burst:'M13 1l1 7 7-3-4 6 6 4-8 .4-2 7-3-7-8 2 5-6-4-7 7 4z',
  target:'M12 2v5m0 10v5M2 12h5m10 0h5M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0m7 0h2',
  heart:'M12 21L3 12C-2 5 7 0 12 7c5-7 14-2 9 5ZM12 10v6',
  mirror:'M12 2v20M8 5L2 12l6 7zM16 5l6 7-6 7z',
  ammo:'M4 16c-6-6 1-13 8-4s14 2 8-4C14 3 10 21 4 16zM5 21h14',
  fang:'M12 2v14M4 5l5 4v11L4 13zM20 5l-5 4v11l5-7zM9 10h6',
  film:'M2 5h20v14H2zM5 15h14M5 10a2 2 0 1 1 4 0 2 2 0 1 1-4 0m10 0a2 2 0 1 1 4 0 2 2 0 1 1-4 0M9 10h6',
  voice:'M2 11v2m4-6v10m4-15v20m4-15v10m4-12v14m4-9v4',
  reward:'M7 3h10v5c0 10-10 10-10 0zM7 5H3c0 6 3 7 5 7m9-7h4c0 6-3 7-5 7m-4 3v5m-4 1h8',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  check:'M5 12l4 4 10-10',
  crown:'M3 9l4 11h10l4-11-6 4-3-9-3 9zM3 3l2 3m16-3-2 3'
 };
 function seal(parent,key){
  const tag=element13('span','symbol41','',parent);
  tag.setAttribute('aria-hidden','true');
  tag.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+strokes[key]+'"/></svg>';
  return tag
 }
 const feat=id=>entries.find(r=>r[0]===id),title=id=>L13(...feat(id).slice(1)),earned=()=>({...rankRead13().feats,won:progress41.total===13});
 function clear(){
  queue.length=0;clearTimeout(timer);timer=null;pane?.remove();pane=null
 }
 function reveal(){
  if(!queue.length){timer=null;pane?.remove();pane=null;return}
  if(!pane){
   pane=element13('div','','',document.body);pane.id='achievement41';
   pane.setAttribute('role','status');pane.setAttribute('aria-live','polite');pane.setAttribute('aria-atomic','true')
  }
  pane.replaceChildren();
  const id=queue.shift(),item=element13('div','award41','',pane);
  seal(item,'reward');
  const label=element13('div','','',item);
  element13('small','',L13('Достижение открыто','Achievement unlocked'),label);
  element13('strong','',title(id),label);
  const bonus=id==='won'?L13('Битва с боссами + музыка [8bit]','Boss Rush + [8bit] soundtrack'):mods.filter(m=>m[1]===id).map(m=>L13(m[2],m[3])).join(' · ');
  element13('span','',L13('Открыто · ','Unlocked · ')+bonus,label);
  if(!hold&&!muted&&AC&&fxFilter>0)foley9('lock2',.17,1.31,.26,.06,2380);
  timer=setTimeout(reveal,3750)
 }
 function award(ids,r){
  if(practice||unrated13())return;
  const rec=r||rankRead13();let fresh=false;
  for(const id of ids)if(id&&!rec.feats[id]){
   rec.feats[id]=true;fresh=true;queue.push(id)
  }
  if(fresh&&!r)keep(rankKey13,rec);
  if(fresh&&!timer)reveal()
 }
 function book(p){
  const f=earned(),count=entries.filter(a=>f[a[0]]).length;
  heading(p,L13('Достижения','Achievements'),count,entries.length);
  const grid=element13('div','cards41 feats41','',p);
  for(const [id,a,b,d,e] of entries){
   const ok=!!f[id],tile=element13('div','card41'+(ok?' earned41':''),'',grid);
   seal(tile,ok?'reward':'lock');
   const label=element13('div','caption41','',tile);
   element13('strong','',L13(a,b),label);
   element13('span','',L13(d,e),label);
   const bonus=mods.filter(m=>m[1]===id).map(m=>L13(m[2],m[3])).join(' · ');
   element13('small','',L13('Награда · ','Reward · ')+(id==='won'?L13('Боссы · [8bit] · ','Boss Rush · [8bit] · '):'')+bonus,label)
  }
 }
 function heading(p,text,n,total){
  p.classList.add('sorties41');
  const bar=element13('div','section41','',p);
  element13('b','',text,bar);const meter=element13('div','line41','',bar);meter.style.setProperty('--value41',100*n/total+'%');
  element13('span','',n+' / '+total,bar)
 }
 function modes(p,runRush,begin){
  const f=earned(),ok=f.won,temp=new Set();
  p.classList.add('sorties41');
  const header=element13('div','rush41'+(ok?' unlocked41':''),'',p);
  seal(header,'crown');
  const text=element13('div','','',header);
  element13('strong','',L13('Три босса подряд','Boss Rush'),text);
  element13('span','',L13('Матка, передатчик и Хор. Одна жизнь. Отдельный рекорд.','Queen, transmitter and Choir. One life. Separate leaderboard.'),text);
  const launch=button13(header,ok?L13('В бой','Launch'):L13('Пройдите кампанию','Finish campaign'),()=>{if(ok)runRush()},'launch41');
  launch.disabled=!ok;launch.id='bossRush13';if(!ok)seal(launch,'lock');
  const rows=stored('hf-series-13',[]);
  if(ok&&rows.length){
   const d=element13('details','ranks41','',p);
   element13('summary','',L13('Лучший результат','Highest score')+'   /   '+scoreStr(rows[0].score),d);
   for(const r of rows.slice(0,5))element13('div','row13',r.name+'   ·   '+r.score+'   /   '+timeStr(r.time),d)
  }
  heading(p,L13('Модификаторы','Modifiers'),mods.filter(m=>f[m[1]]).length,mods.length);
  const grid=element13('div','cards41 mods41','',p);
  const launchText=L13('Начать вылет','Start sortie');
  for(const [key,need,ru,en,icon] of mods){
   const ready=!!f[need];
   const card=button13(grid,'',()=>{
    if(!ready)return;
    if(temp.has(key))temp.delete(key);else temp.add(key);
    card.setAttribute('aria-pressed',String(temp.has(key)));
    start.disabled=!temp.size;start.textContent=launchText+(temp.size?'  /  '+temp.size:'')
   },'card41');
   card.dataset.mod=key;card.setAttribute('aria-pressed','false');card.disabled=!ready;
   seal(card,icon);const body=element13('span','caption41','',card);
   element13('strong','',L13(ru,en),body);
   element13('span','',ready?L13('Открыто · ','Unlocked · ')+title(need):L13(...feat(need).slice(3)),body);
   seal(card,ready?'check':'lock')
  }
  const bottom=element13('div','go41','',p);
  const copy=element13('div','','',bottom);
  button13(copy,L13('Достижения и награды','Achievements & rewards')+'  ↗',()=>featsPanel13(true),'link41');
  element13('span','',L13('Без записи рекордов и сохранений кампании.','Campaign saves and ranked scores stay unchanged.'),copy);
  const start=button13(bottom,launchText,()=>{if(temp.size)begin(temp)},'launch41');
  start.disabled=true;start.id='modsStart41'
 }
 return {book,modes,clear,award}
}
function modesPanel13(){
 const p=subPanel13(L13('ОСОБЫЕ ВЫЛЕТЫ','SPECIAL SORTIES'));
 honours.modes(p,()=>{
  const user=stored('hfpilot',{});alias=cleanName(user.alias);level=difficulty11(user.level);profile=presets[level];
  cleanRun13();seriesState13={index:0,started:0};quiet();cleanup5();clearBattle();clearStageExtras();
  practice=true;arm();newPilot();seriesEntry13()
 },temp=>{
  const u=stored('hfpilot',{});level=difficulty11(u.level);profile=presets[level];alias=cleanName(u.alias);
  cleanRun13();activeMods13=temp;beginMod13=true;start()
 });
 $('panel').scrollTop=0
}
module.exports=function modes41(src){
 const {once,all,span,finish}=require('./edit18.cjs')(src,'modes41');
 once('function completeRank13(i){sortie25.complete(i);','const honours=('+honours41.toString()+')();\nfunction completeRank13(i){sortie25.complete(i);');
 span(' if(!q.damage&&!d)r.feats.clean=true;', ' keep(rankKey13,r)'," honours.award([!q.damage&&!d&&'clean',q.chain>=10&&'ten',!arc&&n>=20&&acc>=.75&&'marksman',a.rescues>=3&&'save',a.secretEnding&&'secret',i===11&&'won'],r);\n");
 once("if(stats13&&combo>stats13.chain)stats13.chain=combo","if(stats13&&combo>stats13.chain){if(stats13.chain<10&&combo>=10)honours.award(['ten']);stats13.chain=combo}");
 once("releaseBeams(s);state.won=true;return false","releaseBeams(s);state.won=true;honours.award(['secret']);return false");
 once("state.saved|=bit;","state.saved|=bit;if(count(state.saved)>=3)honours.award(['save']);");
 once("if(success)state.saved|=1<<id;","if(success){state.saved|=1<<id;if(count(state.saved)>=3)honours.award(['save'])}");
 once('function home(){if(hold&&dialogKind=',"function home(){honours.clear();if(hold&&dialogKind=");
 span('function featsPanel13(){',' const recent=r.last19||{};', "function featsPanel13(fromModes=false){\n const p=subPanel13(L13('БОЕВОЙ ЖУРНАЛ','SERVICE RECORD'),fromModes===true?modesPanel13:missionPanel),r=rankRead13();honours.book(p);$('panel').scrollTop=0;\n element13('p','brief41',L13('Три промаха подряд снижают множитель на одну ступень. Точные попадания в слабые места дают больше очков.','Three misses in a row cost one multiplier tier. Weak-point kills pay more.'),p);\n ");
 span('function modesPanel13(){','function seriesEntry13(){',modesPanel13.toString()+'\n');
 once("button13(wrap,L13('Достижения','Feats'),featsPanel13);","button13(wrap,L13('Достижения','Achievements'),()=>featsPanel13());");
 return finish()
}
