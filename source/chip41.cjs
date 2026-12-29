'use strict';
// Four-channel score. All note lines and percussion are original to this
// edition. The game and the XM download render the very same song data.
// A phrase contains two measures of eighth notes. Digits are scale degrees,
// x/y/z are the pickups below the tonic, a/b/c reach into the next octave.
// A dash ties a note. Dots are rests. Pattern effects use six ticks per row.
function chipScore41(){
 const scales={
  m:[0,2,3,5,7,8,10],d:[0,2,3,5,7,9,10],p:[0,1,3,5,7,8,10],
  h:[0,2,3,5,7,8,11],l:[0,2,4,6,7,9,11],M:[0,2,4,5,7,9,11],
  x:[0,2,4,5,7,9,10],a:[0,1,3,4,6,8,10]
 };
 // Key, title, MIDI tonic, scale, tempo, bars, ensemble, chord sequence,
 // two contrasting phrases and a four-note turnaround.
 const tunes=[
 ['theme','HiveFall',62,'d',117,32,'orbit','05263415','0-4- 271- 2-4z 0---','6-5- 2-04 35-2 1-z-','4271'],
 ['z0','Ashfall',57,'m',144,24,'strike','00650326','40-2 6.43 204- .201','5-80 .447 6-5- 34yz','2064'],
 ['cinema','Last Orders',58,'d',87,24,'memory','02503641','0--- x-z- 1--- --.2','3--1 4--- 1--- z--.','2z10'],
 ['scoreBrief16','Eyes on Me',60,'m',112,20,'bridge','00352064','.2-- 0--z .2-- 14--','3-66 --42 1--0 2--.','4602'],
 ['scoreDrop16','Atmospheric Entry',60,'d',140,36,'strike','05026341','0.24 7-6. 2-13 401.','0-58 7-34 2.2- 4.71','7120'],
 ['rally','Salt Storm',55,'d',160,32,'motor','00265043','70.4 2174 0.6- 435.','3-05 13.5 68-4 5-23','7046'],
 ['scoredepot7','Last Train',55,'m',119,56,'rail','52063046','.0.0 4--1 0.5. 61--','22-3 401. z-2- 1-4-','201z'],
 ['z1','Emergency Lights',59,'p',156,28,'alarm','01054016','4010 .450 10-4 .2z1','6-43 50.2 6-54 101.','z410'],
 ['chip7','Spark',60,'x',177,32,'game','03406235','0.17 4-25 43.1 072.','64.2 568- 04.1 73.1','7304'],
 ['key7','Forgot Password',65,'l',183,28,'game','03142561','347- 139. 4586 .301','6469 8.73 4371 2.46','8631'],
 ['z2','Hive Pulse',56,'h',135,24,'crawl','03040541','0-z- 0203 .2.4 0-1.','5.65 2-43 21-4 .1z.','z403'],
 ['scorelast7','Vegas Voice',62,'m',81,32,'memory','25063014','4--- .2-1 0--y z--.','2--6 5--1 2--4 --12','5z10'],
 ['scoreRelay16','Last Transmission',62,'p',94,12,'signal','02645130','0.0. 1--- --4- .3--','6--- 2.21 --0- ----','412z'],
 ['boss','The Queen',53,'h',170,36,'hunt','05041064','0406 0-27 010z 230.','7.56 2704 .891 6.4z','6104'],
 ['nightRain18','While It Rains',58,'d',72,24,'rain','05460235','..2- ---- .1-- 4---','6--- ---- .2-- -z-.','5z02'],
 ['scoreatlas7','Atlas',58,'d',101,36,'bridge','02505463','2--4 50-- ..2- 0-z-','05-- .2-4 6--- 04--','5314'],
 ['eva18','Beyond the Airlock',63,'l',79,24,'stars','01362541','4--- -.1- 3--- --.6','1--- 0--- ..5- 4--.','3164'],
 ['scoreLantern16','Pressure Loss',58,'p',130,24,'alarm','00150134','04.1 04.2 30.5 1-01','7-6. 4-53 4.21 4-z1','1401'],
 ['scoreWing16','Launch Rail',58,'x',149,36,'pilot','03253406','.47- 1564 2-07 86-.','4--7 a-9. 846- 5-42','7942'],
 ['flight','Beacons Wing',62,'M',168,32,'pilot','05234164','24.7 469- 804. 61-4','6-9a 8-47 3427 5.3-','8074'],
 ['pulseCore13','Orbit Zero',59,'a',168,32,'hunt','01060315','7-47 106. 4107 864.','1371 .471 .34z 101.','0147'],
 ['shelf7','Snowblind',65,'m',126,24,'frost','02460351','8-72 ..46 .3-2 0--.','152- 8-43 .2-0 5-46','1784'],
 ['scorethreshold7','Backtrace',65,'d',96,32,'stars','06432150','4--2 1-.0 2--- --4-','8--- .7-5 .3-- 1---','8701'],
 ['vault7','Squad Memories',61,'p',132,24,'signal','01453021','0-10 4..0 51-0 .34.','77.6 43-. 1.5- 4-20','1z40'],
 ['drill7','Inversion',54,'h',163,32,'motor','04305146','.046 2070 654. 604.','1-42 076. 5.73 8646','6072'],
 ['scoreengine7','Redline',54,'d',145,28,'rail','03205634','4.02 420. 3-65 0.43','7-45 875. 44.1 0--2','4730'],
 ['reactor7','Beneath the Ice',56,'a',126,24,'crawl','02104163','041. .20. 610- 317.','64-- 3.12 5-41 .204','5210'],
 ['void','Voice of the Choir',56,'p',171,44,'hunt','01043615','1.04 3010 7401 .640','7-01 a.91 7-06 45.1','7014'],
 ['scorehope7','Hold On Seven',62,'m',83,16,'memory','53026041','20-- 4--. .26- 1---','5--4 21-- 0--- z.0-','2514'],
 ['scoreReturn13','Return Channel',62,'d',88,12,'signal','04052610','4--- 2-1- 4--- 5.3-','7-62 1--- --4- 2-0-','1405'],
 ['scoreMotors17','Three Names',61,'m',100,20,'bridge','52030614','0-2- 4--- .1-5 -2--','6--- 4.26 5-4- 1--z','4102'],
 ['scoreMirror17','Ice Inverted',54,'p',120,24,'frost','04120536','0--4 .10. 4--5 3.2.','5-67 4.1- ..32 1--0','6421'],
 ['scorePromise17','What Did She Call Me',56,'m',86,28,'memory','03620514','..4- --.2 1--3 0---','5-2- 4--- ..71 2--.','0724'],
 ['scoreEvac16','Three Flashes',62,'d',122,24,'orbit','03526410','0.2. 4--- 1.5. 6--4','7-49 8--5 2-4- 0---','4271'],
 ['end7','Still Here',62,'M',121,32,'orbit','05236410','0-4- 271- 2-54 7--.','79-a 8--4 35-2 0---','4720']
 ];
 // Tuning and rhythm are local to each ensemble. In particular rain and
 // EVA leave space for the radio, while the two bosses use odd accents.
 // [lead pulse, answer pulse, bass gates, arpeggio, noise, displacement]
 const groups={
  orbit:[2,1,'0--.4-0.7--.4.0.','02474214','K.t.S.t.Kkt.S.tt',1],
  memory:[2,3,'0-------4--.0---','420.7.42','K.......t...s...',0],
  bridge:[3,2,'0--.0--.4.0-7---','02.40.24','K...t..kk..St...',0],
  signal:[1,3,'0--...0-7--.4--.','7.0.4.20','K...t.k.S...tt..',1],
  strike:[3,2,'0-0.4.707.404.20','04247.42','K.tKStt.Ktk.S.tK',2],
  alarm:[1,2,'0.074.0-0.4.07.2','70412704','K.tkS.KttKt.Skk.',3],
  motor:[3,1,'0.0.470.0.704020','40724021','KtktStktKttKSttk',2],
  rail:[2,3,'0-.0.0740-.04-70','40.24724','K.ttS.tKkt.tSt.t',1],
  game:[1,2,'07.47.0-27.40-70','04792474','Ktt.S.tKKt.KSttt',3],
  crawl:[3,1,'0--.070.4-0.4.2.','0.140.27','K..K.tt.S.K.tst.',2],
  hunt:[1,3,'070.074.02040704','04721470','KtkKStKtKkttSTtk',3],
  rain:[1,2,'0-----------4---','7..4..2.','k...t.....t...s.',0],
  stars:[2,1,'0------.7---4--.','4.92..7.','k........t...t..',0],
  pilot:[2,3,'0.7.4.707.0-42.4','0427.924','K.ttStk.KttKStt.',2],
  frost:[2,1,'0--.72.40-0.4-7.','4702.427','K.s.t..KSTt.k.t.',1]
 };
 const index=new Map(tunes.map((song,i)=>[song[0],i]));
 const notes='0123456789abc',degree=c=>c==='z'?-1:c==='y'?-2:c==='x'?-3:notes.indexOf(c);
 function voices(){
  // Periodic 32-sample tables. The delta-coded XM samples are also the
  // only waveform data consumed by the offline Web Audio renderer.
  const table=(n,fn)=>Int8Array.from({length:n},(_,i)=>Math.round(Math.max(-126,Math.min(126,fn(i)))));
  const pulse=n=>table(32,i=>(i<n?1:-1)*97);
  let seed=0x5bdd;
  function noise(){seed=(seed>>>1)|(((seed^(seed>>>1))&1)<<14);return seed&1?1:-1}
  const ramp=t=>2/Math.PI*Math.asin(Math.sin(t));
  let p=0;
  return [
   ['Pulse 12.5',pulse(4),1],['Pulse 25',pulse(8),1],['Pulse 50',pulse(16),1],
   ['Triangle',table(32,i=>((i<16?i:31-i)-7.5)*15.9),1],
   ['Low click',table(1230,i=>{p+=.038+.28*Math.exp(-i/129);return (119*ramp(p)+noise()*34*Math.exp(-i/26))*Math.exp(-i/393)}),0],
   ['Noise snap',table(1294,i=>(102*noise()+44*ramp(.174*i))*Math.exp(-i/352)),0],
   ['Short hat',table(395,i=>noise()*111*Math.exp(-i/89)),0],
   ['Open noise',table(1924,i=>noise()*94*Math.exp(-i/391)),0],
   ['Tick',table(515,i=>(noise()*78+31*ramp(.41*i))*Math.exp(-i/139)),0]
  ]
 }
 function arrange(key){
  const [id,title,tonic,mode,bpm,bars,style,roots,p1,p2,turn]=tunes[index.get(key)];
  const [lead,reply,base,arp,kit,drive]=groups[style],scale=scales[mode];
  const leadA=p1.replaceAll(' ',''),leadB=p2.replaceAll(' ','');
  const pitch=d=>tonic+scale[(d+70)%7]+12*Math.floor(d/7)-11;
  const patterns=[],chapter=index.get(key),soft=drive===0;
  const drum={K:[49,5,61],k:[52,5,43],t:[55,7,23],T:[47,8,32],S:[49,6,54],s:[51,9,38]};
  const finite=id.startsWith('score')||id==='cinema';
  const sections=bars/4;
  for(let block=0;block<sections;block++){
   // Each four-bar phrase breathes, answers or restates its opening. The
   // middle eight strips back the kit. The last phrase resolves or loops.
   const middle=block===Math.floor(sections*.55)&&sections>=5;
   const last=block===sections-1,answer=block%4===1||block%4===2||middle;
   const buildup=block===0&&drive<=1,fill=block%2===1||last;
   const pat=new Uint8Array(64*4*5);
   function write(row,ch,note,ins=0,vol=-1,fx=0,param=0){
    if(row<0||row>=64)return;
    const at=(row*4+ch)*5;
    pat.set([note,ins,vol<0?0:16+Math.min(64,Math.max(0,Math.round(vol))),fx,param],at)
   }
   for(let b=0;b<4;b++){
    const bar=b+block*4,cell=bar%8;
    const root=+roots[cell],bass=root>3?root-7:root;
    const line=answer?(b<2?leadB:leadA):(b<2?leadA:leadB);
    const dynamic=(buildup?.82:middle?.75:1)*(last&&finite?[1,.92,.82,.59][b]:1);
    let voice=middle?reply:lead;
    if(block%4===3&&!last&&b>=2)voice=1+(voice%3);
    const seq=bar%2?8:0;
    for(let i=0;i<16;i++){
     const row=b*16+i,step=i>>1,off=i%2;
     const c=line[seq+step],next=line[(seq+step+1)%16];
     const tail=last&&b===3;
     const noteVol=(i===0?36:i%4?27:32)*dynamic;
     // Melody, with short echo retriggers and delayed turnarounds.
     if(tail&&finite&&i>=8){
      if(i===8)write(row,0,pitch(0),2,26);
      else if(i>=11)write(row,0,0,0,Math.max(0,(15-i)*5))
     }else if(!off){
      const end=(b===3&&step>3&&fill&&(!last||!finite));
      const sym=end?turn[step-4]:c;
      if(sym==='.')write(row,0,97);
      else if(sym!=='-'){
       const down=middle&&b<2?-7:0;
       const diff=(block%4===2&&b===2&&!middle&&i<6)?2:0;
       write(row,0,pitch(degree(sym)+down+diff),voice,noteVol)
      }else if(i>1)write(row,0,0,0,(soft?19:15)*dynamic)
     }else if(next==='-'&&c!=='-')write(row,0,0,0,noteVol*.78);
     else if(next!=='-'&&c!=='-'&&c!=='.'&&drive>=2&&bar%2===0&&i===13)write(row,0,pitch(degree(c)+1),reply,noteVol*.56);
     else if(c!=='.')write(row,0,0,0,(next==='-'?15:c==='-'?11:drive>=2?7:13)*dynamic);
     // Second pulse. Counterpoint in the open measures, chord runs
     // under percussion. The duty cycle changes on phrase boundaries.
     const dodge=soft?i%2===1:drive===1&&i%2===0;
     const token=arp[(i+(bar%2?4:0)+2*(chapter%3))%8];
     if(tail&&finite&&i>=10){if(i===10)write(row,1,97)}
     else if(middle&&i%4===0){
      const original=leadA[(step+seq+2)%16];
      if(original!=='-'&&original!=='.')write(row,1,pitch(degree(original)),lead,20)
     }else if(!dodge&&(!buildup||b>=1)){
      if(token==='.'||(drive===3&&i%8===7))write(row,1,97);
      else write(row,1,pitch(bass+degree(token)+(soft?7:0)),reply,((i%4===2?18:13)+(b===2?2:0))*dynamic)
     }else if(dodge&&(!buildup||b>=1))write(row,1,0,0,8*dynamic);
     // Triangle ostinato. Double-time approaches at the ends of phrases.
     let low=base[i];
     if((middle||buildup)&&i>0&&i<8)low='-';
     if(fill&&b===3&&i>=12)low=last&&finite?'-':(drive>1?'0472':'4-2.')[i-12];
     if(tail&&finite&&i===8)low='0';
     if(tail&&finite&&i>=12&&i<15)low='-';
     if(low==='.')write(row,2,97);
     else if(low!=='-')write(row,2,pitch((tail&&finite&&i>=8?0:bass)+degree(low)-14),4,(i%4?45:55)*dynamic);
     // One monophonic percussion channel. Hits choke the previous noise.
     let hit=kit[i];
     if(fill&&b===3&&i>=10&&!soft)hit=drive>=2?'skStST'[i-10]:'t.tkTs'[i-10];
     if(b===2&&off&&drive>=2&&i%4===3&&hit==='.')hit='t';
     if(i===0&&b===0&&block>0&&block%3===0)hit='T';
     if(middle||buildup)hit=i%8?'.':soft?'t':'k';
     if(tail&&finite&&i>=8)hit='.';
     if(hit!=='.'){
      const [n,k,vel]=drum[hit];write(row,3,n,k,vel*dynamic*(i%4===0?1:.87))
     }
    }
   }
   patterns.push(pat)
  }
  return {key,title,bpm,bars,patterns}
 }
 function xm(key){
  const {title,bpm,patterns}=arrange(key),instruments=voices();
  const data=new Uint8Array(336+patterns.length*(9+64*4*5)+instruments.reduce((n,[,wave])=>n+303+wave.length,0));
  const dv=new DataView(data.buffer);
  function put(pos,s,n){for(let i=0;i<n;i++)data[pos+i]=s.charCodeAt(i)||32}
  const put16=(offset,n)=>dv.setUint16(offset,n,true),put32=(offset,n)=>dv.setUint32(offset,n,true);
  put(0,'Extended Module: ',17);put(17,title,20);data[37]=26;put(38,'HiveFall / 8bit',20);
  put16(58,0x104);put32(60,276);put16(64,patterns.length);put16(66,0);
  put16(68,4);put16(70,patterns.length);put16(72,instruments.length);
  put16(74,1);put16(76,6);put16(78,bpm);
  let pos=336;
  for(const [i,p] of patterns.entries()){
   data[80+i]=i;put32(pos,9);put16(pos+5,64);put16(pos+7,p.length);data.set(p,pos+9);pos+=9+p.length
  }
  for(const [name,wave,loop] of instruments){
   put32(pos,263);put(pos+4,name,22);put16(pos+27,1);put32(pos+29,40);pos+=263;
   put32(pos,wave.length);put32(pos+8,loop?wave.length:0);data[pos+12]=64;
   data[pos+14]=loop;data[pos+15]=128;put(pos+18,name,22);pos+=40;
   let last=0;for(const sample of wave){data[pos++]=sample-last;last=sample}
  }
  return data
 }
 return {xm,arrange,keys:[...index.keys()],has:key=>index.has(key),titles:tunes.map(r=>r[1])}
}
// Narrow XM 1.04 renderer for the emitted files. This is intentionally not
// a parser for arbitrary user files. Four mono channels, linear frequency,
// uncompressed rows, one eight-bit sample per instrument and volume column.
async function renderChip41(file,yielding=false){
 const v=new DataView(file.buffer,file.byteOffset,file.byteLength);
 const u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
 if(u16(58)!==260||u16(68)!==4||u16(74)!==1)throw Error('Incorrect chip module');
 const rate=22050,count=u16(64),seconds=u16(76)*2.5/u16(78),length=Math.round(count*64*seconds*rate);
 const output=[0,1,2].map(()=>new Float32Array(length)),tables=[],patches=[null];
 let at=60+u32(60);
 for(let i=0;i<u16(70);i++){
  if(u16(at+5)!==64||u16(at+7)!==1280)throw Error('Unexpected pattern');
  at+=u32(at);tables.push(at);at+=1280
 }
 for(let i=0;i<u16(72);i++){
  at+=u32(at);
  const n=u32(at),loop=file[at+14]===1,pcm=new Float32Array(n+1);at+=40;
  let d=0;
  for(let j=0;j<n;j++){d=((d+file[at++])<<24)>>24;pcm[j]=d/128}
  if(loop)pcm[n]=pcm[0];patches.push({pcm,n,loop})
 }
 // Cross each boundary on the same integer output sample for all voices.
 // A dezipper on the DAC and a DC blocker soften the hard pulse edges.
 const increments=Array.from({length:97},(_,i)=>8363/rate*2**((i-49)/12));
 const amps=[.47,.445,.495,.56],layers=[0,1,0,2];
 let slice=performance.now();
 for(let ch=0;ch<4;ch++){
  const out=output[layers[ch]],amp=amps[ch];
  let sample=patches[1],phase=0,rateStep=1,vol=0,gate=false,start=0,gain=0,dc=0,dac=0;
  for(let bar=0;bar<count;bar++){
   let cell=tables[file[80+bar]]+ch*5;
   for(let row=0;row<64;row++,cell+=20){
    const note=file[cell],inst=file[cell+1],column=file[cell+2];
    if(inst)sample=patches[inst];
    if(note===97){vol=0;gate=false}
    else if(note){rateStep=increments[note];phase=0;gate=true}
    if(column>=16&&column<=80)vol=(column-16)/64*amp;
    const target=gate?vol:0,finish=Math.round((bar*64+row+1)*rate*seconds);
    const {pcm,n,loop}=sample;
    for(let i=start;i<finish;i++){
     if(phase>=n){
      if(loop)phase-=n;else{phase=n;gate=false}
     }
     let value=0;
     if(phase<n){
      const j=phase|0;value=pcm[j]+(pcm[j+1]-pcm[j])*(phase-j);phase+=rateStep
     }
     gain+=(target-gain)*.037;dac+=(value*gain-dac)*.68;dc+=.0064*(dac-dc);
     out[i]+=dac-dc
    }
    start=finish;
    if(yielding&&row%4===3&&performance.now()-slice>6){await new Promise(r=>setTimeout(r,0));slice=performance.now()}
   }
  }
 }
 for(const channel of output)for(let i=0;i<116;i++){
  channel[i]*=i/116;channel[length-i-1]*=i/116
 }
 return {rate,output}
}
module.exports={chipScore41,renderChip41};

