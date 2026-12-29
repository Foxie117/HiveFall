'use strict';
// Archive, illustrations, music and turntables share a single modal. A film
// alone leaves this screen, and returns to the selected film on completion.
function archiveTab13(root,change){
 const nav=root.querySelector('nav');
 const pictures=['M3 4h18v16H3zM3 16l5-6 4 5 3-3 6 6M16 8h1','M3 7h18v14H3zM2 3h20v4H2zM9 11h6'];
 for(const [i,title] of [L13('Эскизы','Art'),L13('Архив','Archives')].entries()){
  const b=button13(nav,title,()=>change(i+2),'libSection41');
  b.id=i?'libArchive13':'libArt41';
  b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+pictures[i]+'"/></svg>')
 }
 element13('div','archive41','',root).hidden=true
}
function archivePanel13(section='crew',fromMap=true){
 if($('start').disabled||mode!=='menu')return;
 archiveGallery13=fromMap;
 hold=false;dialogKind='';display();
 gallery12.showArchive(section)
}
module.exports=function archive41(src){
 const {once,all,span,finish}=require('./edit18.cjs')(src,'archive41');
 span('function archiveTab13(root,close){','function archiveLaunch13(index,epilogue=false){',archiveTab13.toString()+'\n');
 once("function finishReel13(){home();archivePanel13('cinema')}", "function finishReel13(){const back=archiveGallery13;home();archivePanel13('cinema',back)}");
 once('archiveStop13(false);arm();quiet();cleanRun13();','archiveStop13(false);gallery12.close(true);arm();quiet();cleanRun13();');
 span("function archivePanel13(section='crew'){"," const tabs=element13('div','arcTabs13','',box);",archivePanel13.toString()+"\nfunction archiveContent41(box,section,selectSection){\n const l=L13;archiveStop13(false);box.replaceChildren();box.dataset.page=section;\n");
 once("for(const [id,title] of things){\n  const btn=button13(tabs,title,()=>archivePanel13(id),'arcTab13');", "for(const [id,title] of things){\n  if(id==='art'||section==='art')continue;\n  const btn=button13(tabs,title,()=>selectSection(id),'arcTab13');");
 once(" $('panel').scrollTop=0;indicator.textContent=", " rack.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});info.scrollTop=0;indicator.textContent=");
 once("if(restore&&AC&&mode==='menu'&&hold)music('theme')","if(restore&&AC&&mode==='menu'&&hold&&dialogKind!=='library12')music('theme')");
 once("if(previous?.key===key){music('theme');return}", "if(previous?.key===key)return;");
 once("archiveGallery13=false;gallery12.model13(id)", "gallery12.model13(id)");
 once('let root,opened=false,tab=0,selection=[0,0],active,frameId,stamp,dirty=false;',"let section41='crew';\n let root,opened=false,tab=0,selection=[0,0],active,frameId,stamp,dirty=false;");
 once('function change(n){\n  tab=n;root.classList.toggle(\'models12\',!!n);',[
  "function drawArchive41(id){section41=id;archiveContent41(root.querySelector('.archive41'),id,drawArchive41)}",
  " function change(n){",
  "  const archives=n>=2;",
  "  archiveStop13(false);",
  "  const slot=root.querySelector('.archive41'),regular=root.querySelector('main');",
  "  regular.hidden=archives;slot.hidden=!archives;",
  "  $('libArchive13').setAttribute('aria-pressed',String(n===3));$('libArt41').setAttribute('aria-pressed',String(n===2));",
  "  tab=n;root.classList.toggle('models12',n===1);",
  "  root.classList.toggle('reading41',archives);",
  "  if(archives){",
  "   if(playing||waitPlay){point=playPos();halt();waitPlay=false}",
  "   if(typeof GalleryModels12!=='undefined')GalleryModels12.hide();",
  "   for(let i=0;i<2;i++)element('Tab'+i).setAttribute('aria-pressed','false');",
  "   sync();element('Mini').hidden=true;",
  "   if(n===2)archiveContent41(slot,'art',drawArchive41);else drawArchive41(section41);",
  "   return",
  "  }",
  "  slot.replaceChildren();"
 ].join('\n'));
 once("element('Mini').hidden=tab===0;","element('Mini').hidden=tab!==1;");
 once("if(playing&&playPos()>=total-.001){halt();point=0;if(repeat)play();else move(1,0)}","if(tab>=2)return;\n  if(playing&&playPos()>=total-.001){halt();point=0;if(repeat)play();else move(1,0)}");
 once('function close(){\n  if(!opened)return;opened=false;', 'function close(replay=false){\n  if(!opened)return;archiveStop13(false);opened=false;');
 once("hold=false;dialogKind='';last=performance.now();display();if(AC){arm();music('theme')}btn.focus({preventScroll:true})",[
  "hold=false;dialogKind='';last=performance.now();",
  "  if(replay===true)return;",
  "  display();if(AC){arm();music('theme')}",
  "  if(archiveGallery13)missionPanel();else btn.focus({preventScroll:true})"
 ].join('\n'));
 once('if(!opened)return;\n  e.stopImmediatePropagation();if(e.metaKey','if(!opened||document.querySelector(".arcZoom13"))return;\n  e.stopImmediatePropagation();if(e.metaKey');
 once("if(e.target.closest?.('#libMix27,#libIntensity27')&&e.code==='Space')return;",[
  "if(tab>=2){",
  "   if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();root.querySelectorAll('.arcMove13')[e.code==='ArrowLeft'?0:1]?.click()}",
  "   return",
  "  }",
  "  if(e.target.closest?.('button')&&e.code==='Space')return;"
 ].join('\n'));
 once('archiveTab13(root,close);mount27();','archiveTab13(root,change);mount27();');
 once('btn.onclick=open;\n return {open,close,mark,has13:n=>done.has(n),',"btn.onclick=()=>{archiveGallery13=false;open()};\n return {open,close,mark,has13:n=>done.has(n),showArchive(section){section41=section==='art'?'crew':section;tab=section==='art'?2:3;open()},");
 once("selection[1]=i;tab=1;hold=false;dialogKind='';display();open();return opened","selection[1]=i;if(opened){change(1);return true}tab=1;hold=false;dialogKind='';display();open();return opened");
 // Do not resume a pending asynchronous song while reading a dossier.
 once('function play(){\n  if(!tracks[selection[0]]', 'function play(){\n  if(tab>=2){waitPlay=false;return}\n  if(!tracks[selection[0]]');
 return finish()
}
