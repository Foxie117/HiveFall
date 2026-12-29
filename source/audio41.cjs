'use strict';
const {chipScore41,renderChip41}=require('./chip41.cjs');
// Render off the main thread. A cache holds at most the audible piece and
// the next cue. A pending render shares its promise across all three stems.
function chipPlayback41(catalogue,render){
 const prefix='xm41/', jobs=new Map(), ready=new Map();
 let workerSource;
 function scene(k){
  if(chapter===11&&(k==='reactor7'||k==='pulseCore13'))return 'void';
  return k
 }
 function stems(k){return [0,1,2].map(n=>prefix+k+'/'+n)}
 function workerRender(file){
  return new Promise((ok,fail)=>{
   let url,worker,timer;
   function stop(){clearTimeout(timer);worker?.terminate();if(url)URL.revokeObjectURL(url)}
   try{
    if(!workerSource)workerSource=new Blob(['const bake=',render.toString(),';onmessage=async e=>{const x=await bake(e.data);postMessage(x,x.output.map(a=>a.buffer))}'],{type:'text/javascript'});
    url=URL.createObjectURL(workerSource);
    worker=new Worker(url);
    worker.onmessage=e=>{stop();ok(e.data)};
    worker.onerror=e=>{e.preventDefault();stop();fail(Error('Audio worker unavailable'))};
    timer=setTimeout(()=>{stop();fail(Error('Audio worker timed out'))},15000);
    worker.postMessage(file)
   }catch(e){stop();fail(e)}
  })
 }
 async function bake(key,context){
  const file=catalogue.xm(key);
  const {rate,output}=await workerRender(file).catch(()=>render(file,true));
  const parts=output.map(samples=>{
   const b=context.createBuffer(1,samples.length,rate);
   b.copyToChannel(samples,0);return b
  });
  ready.set(key,parts);
  while(ready.size>2)ready.delete(ready.keys().next().value);
  return parts
 }
 let waiting=Promise.resolve();
 async function get(name,context){
  const [,key,n]=name.split('/');
  if(!context||!catalogue.has(key))return null;
  let cache=ready.get(key);
  if(cache){ready.delete(key);ready.set(key,cache);return cache[n]}
  if(!jobs.has(key)){
   const pending=waiting.then(()=>bake(key,context)).catch(()=>null).finally(()=>jobs.delete(key));
   jobs.set(key,pending);waiting=pending.then(()=>{})
  }
  return (await jobs.get(key))?.[n]||null
 }
 function save(key){
  if(progress41.total<13||!catalogue.has(key))return;
  const no=catalogue.keys.indexOf(key),title=catalogue.titles[no];
  const a=document.createElement('a');
  a.download=String(no+1).padStart(2,'0')+' - '+title+' [8bit].xm';
  a.href=URL.createObjectURL(new Blob([catalogue.xm(key)],{type:'audio/x-xm'}));
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 function gains(key,intensity){
  const x=Math.min(1,Math.max(0,intensity)),lift=x*x*(3-2*x);
  // Dialogue-heavy sequences and long sustained notes get a gentler bed.
  // Keep the triangle and melody in phase as the toms and second pulse rise.
  const norm=key==='nightRain18'?.49:key==='eva18'?.59:/^(score|cinema)/.test(key)?.67:key==='theme'?.71:
   /^(boss|pulseCore13|void)$/.test(key)?.92:/^z[012]$/.test(key)?.95:.825;
  const impact=.045+.955*Math.max(0,(lift-.085)/.915);
  return [norm*(.71+.28*lift),norm*(.15+.83*Math.min(1,x*1.78)),norm*impact]
 }
 function mix(key,action){
  let x=action;
  if(/^(score|cinema|end7|theme)/.test(key))x=.89;
  else if(['boss','pulseCore13','void'].includes(key))x=.59+.41*x;
  else if(key==='nightRain18')x=.08+.82*x;
  else if(key==='eva18')x=.47;
  else x=.18+.82*x;
  return gains(scene(key),x)
 }
 function tension(key,value,delta){
  if(hold||!pref13.tracker18||trackName!==key)return;
  const x=Math.min(1,Math.max(0,value));
  energy+=(x-energy)*(1-Math.exp(-delta*(x>energy?4.8:.95)));setMix()
 }
 return {get,save,has:catalogue.has,scene,stems,gains,mix,tension}
}

module.exports=function audio41(source){
 const {once,span,finish}=require('./edit18.cjs')(source,'audio41');
 once('function decode(k,decoder=AC){return sound8(k,decoder)}',
  'const chip41=('+chipPlayback41.toString()+')(('+chipScore41.toString()+')(),'+renderChip41.toString()+');\n'+
  "function decode(k,decoder=AC){return typeof k==='string'&&k.startsWith('xm41/')?chip41.get(k,decoder):sound8(k,decoder)}");
 span('const trackerFile19=k=>',' function needed(k){',
  "function trackerBoss25(k){return k==='boss'||k==='pulseCore13'||k==='reactor7'&&chapter===11}\n");
 span('  if(pref13.tracker18){\n   const b=trackerBoss25(k);','if(pref13.full&&/^z[012]$/.test(k)&&SOUND',
  '  if(pref13.tracker18&&chip41.has(k))return chip41.stems(chip41.scene(k));\n  ');
 once('pref13.tracker18=!!track.hfTracker29;persistOpts13();','pref13.chip41=pref13.tracker18=!!track.hfTracker29;persistOpts13();');
 once('if((/^z[012]$/.test(k)||pref13.tracker18&&(trackerFile19(k)||trackerBoss25(k)))&&duration', 'if(!pref13.tracker18&&/^z[012]$/.test(k)&&duration');
 once('offset=phase%Math.min(duration,40)','offset=phase%duration');
 once('src.buffer=carryLoop13(k,b);','src.buffer=pref13.tracker18&&chip41.has(k)?b:carryLoop13(k,b);');
 span('function bossBlend25(v){','function pressure25(key,damage,opening,step){','');
 span('function mixTargets(){',"if(trackName==='nightRain18')return [.73]",
  "function mixTargets(){if(pref13.tracker18&&chip41.has(trackName))return chip41.mix(trackName,energy);if(trackName==='eva18')return [.89];");
 once('const progress41=campaignProgress41();',
      'const progress41=campaignProgress41();\npref13.tracker18=progress41.total===13&&!!pref13.chip41;');
 once("if(document.getElementById('tracker18'))return;",
  "if(progress41.total<13||mode!=='menu'||dialogKind!=='help'||document.getElementById('tracker18'))return;");
 once("L13('6 боевых участков и 3 босса','6 combat stages and 3 bosses')","L13('35 треков · музыка меняется в бою','35 tracks · adaptive combat music')");
 once("L13('Трекерная','Tracker')","L13('8 бит · XM','8-bit · XM')");
 once("pref13.tracker18=item.selectedIndex===1;persistOpts13();",
      "pref13.chip41=pref13.tracker18=progress41.total===13&&item.selectedIndex===1;persistOpts13();");
 once("if(trackerFile19(trackName)||trackerBoss25(trackName)){","if(chip41.has(trackName)){");
 once("music(k,at%40,{from,item})","music(k,at,{from,item})");
 span(' const trackers27=originals27.flatMap(row=>{',' const models=[',
  " const trackers27=originals27.map(([n,k,t])=>[n,k,'[8bit] '+t]);\n");
 once('let tracks=originals27,level27=1;', 'let tracks=originals27,level27=2;');
 once("element('Mix27').hidden=!!tab;","element('Mix27').hidden=!!tab||progress41.total<13;");
 once("if(next===tracks||tab)return;","if(next===tracks||tab||next===trackers27&&progress41.total<13)return;");
 once("return row[3]?bossBlend25(value):trackerGains25(row[1],value)","return chip41.gains(row[1],value)");
 once("l('Трекер','Tracker')],i=>version27","l('8 бит','8-bit')],i=>version27");
 span('  const [,key,,bossFile]=tracks[selection[0]]','   key===\'theme\'?[\'title7\']',
   '  const [,key]=tracks[selection[0]];\n  const seg=tracks===trackers27?chip41.stems(key):\n');
 once('if(clips.length>1&&total>=40&&total<40.18)','if(tracks!==trackers27&&clips.length>1&&total>=40&&total<40.18)');
 span("  element('Note').textContent=tracks===trackers27?", "seg.length===3?l('Барабаны",[
  "  if(tracks===trackers27){",
  "   element('Note').replaceChildren();",
  "   button13(element('Note'),l('↓ Скачать XM','↓ Save XM'),()=>chip41.save(key),'saveXM41')",
  "  }else element('Note').textContent="
 ].join('\n'));
 // Use the same state as the actual encounter. Pause/menu audio ignores combat.
 once('s.boost=burn||s.pad>0;s.gas=gas;s.brake=brake;carMotion6(dt);',
   "s.boost=burn||s.pad>0;s.gas=gas;s.brake=brake;carMotion6(dt);\n  chip41.tension(s.ice?'drill7':'rally',.36+(s.boost?.48:0)+(s.weather41||0)*.33+(s.shock>0?.48:0)+(s.shot>0?.28:0),dt);");
 once('if(active&&(roundId===round||part&&t===0))render()',
   "if(active&&(roundId===round||part&&t===0)){\n    chip41.tension('chip7',boss?1:.18+.098*foes.length+.043*missiles.length+(gate?.hp>0?.25:0),dt);render()\n   }");
 once('s.stationFlash>.01||s.core.hit>.001,dt);',
   "s.stationFlash>.01||s.core.hit>.001,dt);\n else chip41.tension('flight',.22+.114*s.enemies.length+.058*s.shells.length+(s.shooting?.16:0)+(s.hitCivil>0?.36:0),dt);");
 once('const extract=ease((43-p.z)/24);',
   "if(pref13.tracker18)chip41.tension('nightRain18',p.enemy.reduce((v,f)=>Math.max(v,f.alarm||0,f.search>0?.28:0),p.spotTime||0),d);\n  const extract=ease((43-p.z)/24);");
 return finish()
}
