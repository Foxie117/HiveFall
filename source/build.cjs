'use strict';
// Reproducible, dependency-free release builder. Run with Node 24 from the
// repository. Both editions reuse the same public content-addressed media.
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {json,hash,read,put,safe,zip}=require('./archive.cjs');
const root=path.dirname(__dirname),base=__dirname+'/base/',media=root+'/docs/',out=root+'/dist/';
const m=json(base+'manifest.json'),locale=require('./locale41.cjs');
const modules=["flow41","gameplay41","scenery41","modes41","archive41","audio41"];
const id='09.1',src=f=>read(base+f).toString('utf8');
const rev=hash([m.scripts[0],m.scripts[3],m.scripts[4],...['gameplay41','scenery41'].map(k=>hash(read(__dirname+'/'+k+'.cjs')))].join('|')).slice(0,20);
function checked(f){
 const b=read(media+safe(f));assert.equal(hash(b),m.entries[f],f);return b
}
function editRuntime(s){
 s=locale.runtime(s);
 for(const k of modules)s=require('./'+k+'.cjs')(s);
 s=s.replaceAll('__SHADER_REV41__',rev);
 assert(!s.includes('window.qa=')&&!s.includes('window.__eva='));
 return s
}
function editHead(s){
 return locale.head(s).replace('</head>',()=>'<style>\n'+read(__dirname+'/menu41.css')+'\n</style></head>')
  .replace('content="public-09.0"','content="public-'+id+'"')
  .replace('content="remake-09.0"','content="release-'+id+'"')
}
const scripts=m.scripts.slice(),entries={},changes={},buffers={};
function code(i,data){
 const b=Buffer.from(data);
 new vm.Script(data,{filename:'code-'+i+'.js'});
 const key='assets/'+hash(b)+'.js';
 changes[scripts[i]]=key;buffers[key]=b;scripts[i]=key
}
function tag(f){return '<script data-code31 src="'+f+'" integrity="sha256-'+Buffer.from(f.slice(7,71),'hex').toString('base64')+'"></script>'}
code(1,locale.bank(src('radio.js')));
code(4,editRuntime(src('campaign.js')));
let page=editHead(src('menu.html'));
for(const [f,k] of Object.entries(changes)){
 assert(page.includes(tag(f)));page=page.replace(tag(f),tag(k))
}
buffers['index.html']=Buffer.from(page);
buffers['licenses/NOTICES.txt']=read(__dirname+'/notices.txt');
const fast=process.argv.includes('--fast');
for(const [file,h] of Object.entries(m.entries)){
 const f=changes[file]||file,b=buffers[f],dest=out+'docs/'+f;
 if(!b&&fast&&fs.existsSync(dest)){entries[f]=h;continue}
 const bytes=b||checked(f);
 put(dest,bytes);entries[f]=hash(bytes)
}
const report={version:id,scripts,changes,entries,html:entries['index.html'],shader:rev};
function inflate(template){
 const parts=[];let pos=0;
 for(const x of template.matchAll(/@@HF41\(([^,]+),(base64|utf8)(?:,(\d+),(\d+))?\)@@/g)){
  let b=checked(x[1]);
  if(x[3])b=b.subarray(+x[3],+x[3]+ +x[4]);
  parts.push(Buffer.from(template.slice(pos,x.index)),x[2]==='utf8'?b:Buffer.from(b.toString('base64')));
  pos=x.index+x[0].length
 }
 parts.push(Buffer.from(template.slice(pos)));return Buffer.concat(parts)
}
if(!fast){
 const head=src('standalone.html'),tail=src('inline.js.tpl');
 assert.equal(hash(inflate(head+tail)),m.offline,'standalone base verification');
 const b=inflate(locale.bank(editHead(head))+editRuntime(tail));
 assert(b.includes('id="sourceData36"')&&!b.includes('@@HF41('));
 report.offline=hash(b);
 put(out+'HiveFall.html',b);
 if(!process.argv.includes('--nozip')){
  const contents={'HiveFall.html':()=>read(out+'HiveFall.html'),'README.txt':read(__dirname+'/play.txt')};
  for(const f of Object.keys(entries))if(f.startsWith('licenses/'))contents[f]=()=>buffers[f]||checked(f);
  const name='HiveFall-'+id+'-offline.zip',a=zip(out+name,contents);
  report.offlineZip={name,bytes:a.bytes,sha256:a.sha256};
  put(out+'SHA256SUMS.txt',report.offline+'  HiveFall.html\n'+a.sha256+'  '+name+'\n')
 }
}
put(out+'manifest.json',JSON.stringify(report,null,2)+'\n');
console.log('HiveFall',id,Object.keys(entries).length,'site files',report.html,report.offline||'web only');
