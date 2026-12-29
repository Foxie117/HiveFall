'use strict';
// Run from any directory after node source/build.cjs. No network or browser.
const path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),zlib=require('node:zlib');
const {json,read,safe,hash}=require('./archive.cjs');
const {chipScore41,renderChip41}=require('./chip41.cjs');
const root=path.dirname(__dirname),dist=root+'/dist/',site=dist+'docs/';
const m=json(dist+'manifest.json'),base=json(__dirname+'/base/manifest.json');
const checkHosted=process.argv.includes('--match-site');
const web=process.argv.includes('--web-only');
function checkSite(){
 const files=Object.keys(m.entries);
 assert.equal(files.length,Object.keys(base.entries).length);
 for(const [name,digest] of Object.entries(m.entries)){
  const content=read(site+safe(name));assert.equal(hash(content),digest,name);
  if(checkHosted)assert.equal(hash(read(root+'/docs/'+name)),digest,'published '+name);
  if(name.endsWith('.js'))new vm.Script(content.toString(),{filename:name})
 }
 const html=read(site+'index.html').toString();
 assert.equal(hash(html),m.html);
 const tags=[...html.matchAll(/<script data-code31 src="([^"]*)" integrity="sha256-([^"]+)"><\/script>/g)];
 assert.deepEqual(tags.map(t=>t[1]),m.scripts);
 for(const [,key,sri] of tags)assert.equal(Buffer.from(sri,'base64').toString('hex'),m.entries[key]);
 const game=read(site+safe(m.scripts.at(-1))).toString();
 assert(game.includes(m.shader)&&!game.includes('__SHADER_REV41__'));
 assert(!game.includes('trackerFile19(')&&!game.includes('bossBlend25('));
 for(const marker of ['hf-completed41','hf-parked41','hfr1.shader-sweep41','[8bit] ','coverTone41','beaconReport28','saveXM41'])assert(game.includes(marker),marker);
 assert(!game.includes('hf-qa-41')&&!game.includes('window.q41='));
 console.log('Checked',files.length,'site files, script integrity and build markers.')
}
function checkOffline(){
 const doc=dist+'HiveFall.html',meta=m.offlineZip;
 assert(m.offline&&meta,'Use a full build for offline verification.');
 const page=read(doc);
 assert.equal(hash(page),m.offline);
 for(const str of [m.shader,'id="sourceData36"','[8bit] ','hf-completed41'])assert(page.includes(str),str);
 assert(!page.includes('@@HF41('));
 const zip=read(dist+safe(meta.name));assert.equal(meta.bytes,zip.length);assert.equal(hash(zip),meta.sha256);
 assert.equal(read(dist+'SHA256SUMS.txt').toString(),m.offline+'  HiveFall.html\n'+meta.sha256+'  '+meta.name+'\n');
 const names=new Set(['HiveFall.html','README.txt',...Object.keys(m.entries).filter(k=>k.startsWith('licenses/'))]);
 const n=names.size;let p=0;
 while(zip.readUInt32LE(p)===0x04034b50){
  const flags=zip.readUInt16LE(p+6),code=zip.readUInt16LE(p+8),crc=zip.readUInt32LE(p+14);
  const bytes=zip.readUInt32LE(p+18),usize=zip.readUInt32LE(p+22),size=zip.readUInt16LE(p+26);
  const name=zip.toString('utf8',p+30,p+30+size);
  assert(names.delete(name),name);assert.equal(flags,0x800);assert([0,8].includes(code));
  p+=30+size+zip.readUInt16LE(p+28);const raw=zip.subarray(p,p+bytes);p+=bytes;
  const data=code?zlib.inflateRawSync(raw,{maxOutputLength:usize}):raw;
  assert.equal(usize,data.length);assert.equal(crc,zlib.crc32(data));
  if(name==='HiveFall.html')assert(data.equals(page));
  else if(name==='README.txt')assert(data.equals(read(__dirname+'/play.txt')));
  else assert.equal(hash(data),m.entries[name],name);
 }
 assert.equal(names.size,0);assert.equal(zip.readUInt32LE(p),0x02014b50);
 assert.equal(zip.readUInt32LE(zip.length-22),0x06054b50);assert.equal(zip.readUInt16LE(zip.length-12),n);
 assert.equal(zip.readUInt32LE(zip.length-6),p);
 console.log('Checked the standalone HTML and all',n,'ZIP entries.')
}
async function checkScore(){
 const score=chipScore41(),intro=new Set();
 assert.equal(score.keys.length,35);assert.equal(new Set(score.keys).size,35);
 for(const key of score.keys){
  const b=Buffer.from(score.xm(key)),song=score.arrange(key);
  assert.equal(b.toString('ascii',0,17),'Extended Module: ');
  assert.equal(b.readUInt16LE(58),0x104);assert.equal(b.readUInt16LE(68),4);
  assert.equal(b.readUInt16LE(78),song.bpm);assert.equal(b.readUInt16LE(70),song.patterns.length);
  const first=hash(song.patterns[0]);assert(!intro.has(first),key);intro.add(first);
  const {rate,output}=await renderChip41(b);
  assert.equal(output.length,3);assert.equal(rate,22050);
  for(const a of output){
   assert.equal(a.length,output[0].length);assert(a.some(n=>Math.abs(n)>.01));
   for(const v of a)if(!Number.isFinite(v))throw Error(key+' has invalid samples')
  }
 }
 console.log('Checked and rendered all',score.keys.length,'XM tracks.')
}
async function main(){
 checkSite();if(!web)checkOffline();await checkScore();
 console.log('HiveFall',m.version,'OK')
}
main().catch(e=>{console.error(e);process.exitCode=1});
