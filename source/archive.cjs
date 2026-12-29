'use strict';
// A single-disk ZIP32 writer. No absolute host paths, platform metadata or wall-clock
// timestamps. Sources use DEFLATE. Existing compressed images and audio travel as-is.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const hash=(data,algo='sha256')=>require('node:crypto').createHash(algo).update(data).digest('hex');
const read=f=>fs.readFileSync(f);
const json=f=>JSON.parse(read(f));
function put(file,data){
 fs.mkdirSync(path.dirname(file),{recursive:true});
 if(fs.existsSync(file)&&read(file).equals(Buffer.from(data)))return;
 const tmp=file+'.'+process.pid+'.tmp';
 fs.writeFileSync(tmp,data,{flag:'wx'});
 fs.renameSync(tmp,file)
}
function safe(name){
 assert(/^[a-zA-Z0-9._/-]+$/.test(name)&&!name.split('/').some(v=>!v||v==='.'||v==='..'),'unsafe name '+name);
 return name
}
function zip(file,entries){
 fs.mkdirSync(path.dirname(file),{recursive:true});
 const tmp=file+'.'+process.pid+'.tmp',fd=fs.openSync(tmp,'wx');
 const dirs=[],names=new Set(),digests={};
 let offset=0;
 function write(buf){fs.writeFileSync(fd,buf);offset+=buf.length;assert(offset<0xffffffff)}
 try{
  for(const name of Object.keys(entries).sort()){
   const short=safe(name).toLowerCase();assert(!names.has(short));names.add(short);
   const item=entries[name],b=typeof item==='function'?item():Buffer.from(item);
   assert(Buffer.isBuffer(b));digests[name]=hash(b);
   const f=Buffer.from(name),method=/\.(?:mp3|webp|png|jpg|zip|pack)$/i.test(name)||!b.length?0:8;
   const content=method?zlib.deflateRawSync(b,{level:b.length>10000000?3:7}):b;
   const h=Buffer.alloc(30),central=Buffer.alloc(46),start=offset;
   h.writeUInt32LE(0x04034b50);h.writeUInt16LE(20,4);h.writeUInt16LE(0x800,6);
   h.writeUInt16LE(method,8);h.writeUInt16LE((46<<9)+(12<<5)+28,12);
   h.writeUInt32LE(zlib.crc32(b),14);h.writeUInt32LE(content.length,18);
   h.writeUInt32LE(b.length,22);h.writeUInt16LE(f.length,26);
   write(h);write(f);write(content);
   central.writeUInt32LE(0x02014b50);central.writeUInt16LE(20,4);h.copy(central,6,4,30);
   central.writeUInt32LE(start,42);dirs.push(central,f)
  }
  assert(names.size>0&&names.size<65535);
  const at=offset;for(const b of dirs)write(b);
  const end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(names.size,8);end.writeUInt16LE(names.size,10);
  end.writeUInt32LE(offset-at,12);end.writeUInt32LE(at,16);write(end)
 }finally{fs.closeSync(fd)}
 fs.renameSync(tmp,file);
 return {bytes:offset,sha256:hash(read(file)),entries:digests}
}
module.exports={hash,read,json,put,safe,zip};
