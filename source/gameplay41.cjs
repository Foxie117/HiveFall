'use strict';
function cobalt41(mat){
 // Drone LEDs live in a streamed atlas, including its emission pass.
 // Shade just the friendly material so new texture detail keeps the same IFF.
 const base=mat.onBeforeCompile,prior=mat.customProgramCacheKey();
 mat.customProgramCacheKey=()=>prior+'-escort41';
 mat.onBeforeCompile=(shader,renderer)=>{
  base.call(mat,shader,renderer);
  for(const [chunk,v] of [['map','diffuseColor.rgb'],['emissivemap','totalEmissiveRadiance']]){
   const token='#include <'+chunk+'_fragment>';
   shader.fragmentShader=shader.fragmentShader.replace(token,token+
    '\n{vec3 ink41='+v+'; float red41=smoothstep(.04,.21,ink41.r-max(ink41.g,ink41.b));\n'+
    v+'=mix(ink41,vec3(.025,.55,1.)*ink41.r,red41);}\n')
  }
 }
}
function coverTone41(){
 if(!AC||!fxbus||muted||!fxFilter||AC.state!=='running')return;
 const now=AC.currentTime;
 // The paired descending cockpit chirp is reserved for a civilian lock.
 for(let i=0;i<2;i++){
  const t=now+.155*i,g=AC.createGain(),o=AC.createOscillator();
  o.type='sine';o.frequency.setValueAtTime(i?731:1096,t);o.frequency.exponentialRampToValueAtTime(i?610:910,t+.1);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.108,t+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t+.143);
  o.connect(g);g.connect(fxbus);o.start(t);o.stop(t+.15);
  o.onended=()=>{o.disconnect();g.disconnect()}
 }
}
function beaconReport28(){
 // Compare what the station hears with the SOS it is still repeating.
 const mask=agentFlags&7,n=3-(mask&1)-((mask>>1)&1)-((mask>>2)&1);
 const live='#ffb468',off='#80f4ec',u=Math.min(W/444,H/392,Math.max(.88,U));
 const w=400,h=72,x=Math.round(W*.5-w*u/2),y=Math.round(H*.198);
 c.save();c.translate(x,y);c.scale(u,u);
 c.fillStyle='#061521f2';c.fillRect(0,0,w,h);
 c.fillStyle='#48626c77';c.fillRect(13,35.5,w-26,1);
 c.font='800 14px Exo,Arial,sans-serif';c.textBaseline='middle';
 for(let row=0;row<2;row++){
  const on=!row||n,Y=18+row*36,color=row&&n?live:off;
  c.fillStyle=color;c.fillRect(0,36*row,3,36);
  c.textAlign='left';c.fillText(row?'SOS   /   36':HF_EN11?'RECEIVER':'ПРИЁМНИК',16,Y,99);
  c.textAlign='right';
  const state=!row?(HF_EN11?'SIGNAL IN':'ЕСТЬ СИГНАЛ'):
   n?(HF_EN11?'ON AIR  ':'В ЭФИРЕ  ')+n+'/3':HF_EN11?'OFF AIR':'ЭФИР ОТКЛ.';
  c.fillText(state,w-16,Y,110);
  c.strokeStyle=color;c.lineWidth=1.65;c.lineJoin='round';c.beginPath();
  for(let j=0;j<=126;j++){
   const phase=(j+now*49)%42,amp=on?Math.max(0,1-Math.abs(phase-21)/15):0;
   c.lineTo(129+j,Y+amp*10*Math.sin(phase*.92))
  }
  c.stroke()
 }
 c.restore()
}
module.exports=function gameplay41(source){
 const {once,all,span,finish}=require('./edit18.cjs')(source,'gameplay41');
 // The first and last chapters of the storm blend at the same rate as
 // their actual lateral wind. At a retry, fade in from a clean windshield.
 once('s.wind=section>=2&&section<3?sin(2.27*s.phase)*1.45+cos(1.09*s.phase)*1.05:0;',
  `s.weather41=ease((section-1.94)*6.5)*(1-ease((section-2.85)*6.1))*ease(s.phase/3.2);
  s.wind=s.weather41*(sin(2.27*s.phase)*1.45+cos(1.09*s.phase)*1.05);`);
 once("if(!ice&&s.cp===2){\n   c.save();c.globalCompositeOperation='screen';",
      "if(!ice&&s.weather41>.001){\n   c.save();c.globalAlpha*=s.weather41;c.globalCompositeOperation='screen';");
 once('interval(q,6,12,23,33)+.88*interval(q,99,111,125,133)', 'interval(q,4.2,13,22,34)+.88*interval(q,96,109,125,137)*ease(s.phase/3.2)');
 once('if(o.done||o.passed||!o.hp||z<.75)continue;', "if(o.k!=='drone'||o.done||o.passed||!o.hp||z<.75)continue;");
 once('s.items.push({d:t*cruise,k,x:lane,lane,w:width,hp,drift,seed:t*11.85', "s.items.push({d:t*cruise,k,x:lane,lane,w:width,hp:k==='drone'?hp:0,drift,seed:t*11.85");
 // The centre of a partial membrane is offset into two occupied lanes.
 // Its outer lane is open even with a depleted boost charge.
 once('// This membrane only opens for a boosted vehicle.', '// Offer a clear lane and a riskier boosted shortcut.');
 once("add(t,'field',0,8);add(t-1.42,'cell',main,2.14)",`const clear=(ix%2?1:-1)*mid;
     add(t,'field',-clear*.5,4.76);add(t-1.42,'cell',clear,2.14)`);
 once("if(o.k==='field'&&z>0&&z<118)s.near=o;","if(o.k==='field'&&z>0&&z<118&&abs(o.x-s.x)<=o.w)s.near=o;");
 once("if(abs(o.x-s.x)>o.w)continue;\n   o.done=o.k!=='wall'&&o.k!=='laser';",
      "if(abs(o.x-s.x)>o.w){if(o.k==='field'){driving19('driveFields');award9(45)}continue}\n   o.done=o.k==='drone'||o.k==='pad'||o.k==='cell'||o.k==='med'||(o.k==='field'&&s.boost);");
 once("s.boost&&o.hp){\n    award9(80)","s.boost&&o.k==='drone'&&o.hp){\n    award9(80)");
 once('impact(o.k===\'field\'?14:o.hp?10:17)',"impact(o.k==='field'?14:(o.k==='drone'||o.k==='box'||o.k==='crystal')?10:17)");
 once('cyl(0x353445,j*6.75,2.63,0,.73,5.41,.73);','cyl(0x353445,j*3.93,2.63,0,.56,5.41,.56);');
 once('lit(col,j*6.34,2.56,0,.21,5.25,.36)','lit(col,j*3.69,2.56,0,.21,5.25,.36)');
 once('place(g.glass,col,0,2.47,0,12.7,5,.12);','place(g.glass,col,0,2.47,0,7.44,5,.12);');
 once('0,(j*.48+t*2)%5,0,12.64,.061,.086','0,(j*.48+t*2)%5,0,7.42,.061,.086');
 once("kind==='field'?13:kind==='wall'","kind==='field'?7.8:kind==='wall'");
 once("'Cut through the barrier with the drill':'Пробейте силовой барьер буром'", "s.near.x<0?'Pass on the right or drill through':'Pass on the left or drill through':s.near.x<0?'Объезд справа или пробой':'Объезд слева или пробой'");
 once('SHOOT CRATES AND RED DRONES','FIRE AT RED DRONES ONLY');
 once('СТРЕЛЯЙТЕ ПО ЯЩИКАМ И КРАСНЫМ ДРОНАМ','ОГОНЬ ТОЛЬКО ПО КРАСНЫМ ДРОНАМ');
 once('Steer clear of striped barriers','Steer around crates and barriers');
 once('Объезжайте полосатые заграждения','Объезжайте ящики и заграждения');
 // The leading pair stays blue through Orbit's opening call. Both escort
 // models and their running lights change at the takeover, before they aim.
 once('const Race5=(()=>{',cobalt41.toString()+'\nconst Race5=(()=>{');
 once("   HFFleet15.batch(g,'drone',w*.994,a.tank?1.13:.974,.93,Math.PI,a.age,a.blink?0xffc980:a.tank?0xff9a62:0xffffff);",[
   "   if(a.hostile){",
   "    HFFleet15.batch(g,'drone',w*.994,a.tank?1.13:.974,.93,Math.PI,a.age,a.blink?0xffc980:a.tank?0xff9a62:0xffffff)",
   "   }else{",
   "    // Share geometry, pose and draw list, but give escorts a separate batch.",
   "    const friendly=g.escort41||(g.escort41=Object.create(g,{fleet15:{value:new Map()}}));",
   "    const ready=friendly.fleet15.has('drone');",
   "    HFFleet15.batch(friendly,'drone',w*.994,.974,.93,Math.PI,a.age);",
   "    if(!ready)for(const {batch} of friendly.fleet15.get('drone').pairs)cobalt41(batch.material)",
   "   }",
   "   for(const side of [-1,1])lit(hue,0,.08,side*1.28,1.14,.28,.11);"
 ].join('\n'));
 once('HFFleet15.sentry(o,.973);',[
   'const escort41=HFFleet15.sentry(o,.973);',
   '  escort41.traverse(m=>{if(m.isMesh){const old=m.material,paint=old.clone();',
   '   paint.onBeforeCompile=old.onBeforeCompile;paint.customProgramCacheKey=old.customProgramCacheKey;',
   '   cobalt41(paint);m.material=paint}});'
 ].join('\n'));
 once('bank=a.first?ease((q-7.5-a.j*.46)/1.23):1','bank=a.first?ease((q-8.74)/1.23):1');
 // Pixel shooter. Entering the screen and entering the safe firing area
 // are different events. Animate and accept shots from the first pixels.
 once('const enemyActive=q=>inLane(q,max(10,q.r));',`const enemyActive=q=>q.y+q.r>0&&q.y-q.r<hh;`);
 once("if(e.kind!=='mine'&&!isRetroFoe(e)&&e.cd<=0&&e.y>playTop+4", "if(e.kind!=='mine'&&!isRetroFoe(e)&&e.cd<=0&&e.y>playTop+max(10,e.r)");
 once('if(time>0&&time<2.36)e.y-=e.vy*dt;', 'if(time>0&&time<2.36&&e.y>playTop+e.r+2)e.y-=e.vy*dt;');
 once('if(age>=1.82&&!e.shot){','if(age>=1.82&&!e.shot&&e.y>playTop+e.r){');
 once('if(!e.shot&&age>1.92){','if(!e.shot&&age>1.92&&e.y>playTop+e.r){');
 once('if(!boss||boss.age<1.38||!inLane(boss,28))return false;', 'if(!boss||boss.y+28<=0)return false;');
 once('mirrors.find(m=>inLane(m,20)&&','mirrors.find(m=>m.y+20>0&&m.y-20<hh&&');
 once('gate.y<playTop+6||abs(b.y-gate.y)>8','gate.y+8<0||abs(b.y-gate.y)>8');
 once("if(!gate||gate.opened||gate.passed||gate.y<playTop+6)return;", "if(!gate||gate.opened||gate.passed||gate.y+8<0)return;");
 once("for(let e of mirrors)if(inLane(e,20)&&hypot(P.x-e.x,P.y-e.y)<154)", "for(let e of mirrors)if(e.y+20>0&&e.y-20<hh&&hypot(P.x-e.x,P.y-e.y)<154)");
 once("releaseGate(false);if(boss&&inLane(boss,28))", "releaseGate(false);if(boss&&boss.y+28>0)");
 // The station console and the HUD each establish their own alignment.
 once("g.font='bold 31px monospace';\n g.fillText((HF_EN11?'STATION 36'", "g.font='bold 31px monospace';g.textAlign='left';g.textBaseline='alphabetic';\n g.fillText((HF_EN11?'STATION 36'");
 span("function beaconReport28(){","function props8(chapter,i=0){",beaconReport28.toString()+'\n');
 once("academy18.vitals(s);if(s>15.6)", "if(s>15.6)");
 span(' function vitals(q){',' return {note,egress,vega,support,teamHUD,detach,vitals,team:', '');
 once('return {note,egress,vega,support,teamHUD,detach,vitals,team:', 'return {note,egress,vega,support,teamHUD,detach,team:');
 once("[32.65,'miraE'],[39.21,'sevenE']","[32.65,'miraE']");
 once("[145.95,'orbit_swarm18'],[149,'sevenK']","[146.48,'sevenK']");
 once("if(key==='orbit_swarm18'&&stamp===145.95)\n  return [0,2.12,'That’s the swarm’s voice, Seven.','Это голос роя, Седьмой.'];", '');
 // Bolt the handle to the pressure frame and let debris start at rest.
 once('bar(parts,24.66,1.46,3.54,.06,1.16,.061,amber);','bar(parts,25.39,1.46,3.54,.06,1.16,.061,amber);');
 once('bar(parts,24.82,1.46+d*.57,3.54,.38,.06,.062,steel);',`{
  bar(parts,25.55,1.46+d*.57,3.54,.38,.06,.062,steel);
  bar(parts,25.73,1.46+d*.57,3.54,.18,.19,.22,caseMat)
 }`);
 once('parts.visible=t<=7.48;if(!parts.visible)return;', 'parts.visible=t<=10.5;if(!parts.visible)return;');
 once('const w=i*.613,toss=ease((t-1.03-.31*sin(i))/1.83),fall=ease((t-4.55+.24*cos(i))/.99);',`const w=i*.613,toss=ease((t-1.03-.31*sin(i))/1.83),fall=ease((t-4.55+.24*cos(i))/.99);
   const height=(i%6===0?.109:i%3===0?.028:.002)*(.82+.18*toss)+(.02*(Math.abs(1.12*sin(i*5.33)-.15)<.93));
   m.scale.setScalar(.82+.18*toss);`);
 once('m.position.set(23.62+1.25*sin(i*5.33)+.45*air,.12+(1.13+1.06*Math.abs(cos(i*7)))*toss*(1-fall),.19+w-2.6*toss+1.64*air);',
      'm.position.set(23.85+1.12*sin(i*5.33)+.38*air,height+(1.13+1.06*Math.abs(cos(i*7)))*toss*(1-fall),1.27+w-1.94*toss+1.42*air);');
 once('m.rotation.set(w+1.62*toss+fall,4*i+toss*3.8,1.58*toss+1.55*fall)', 'm.rotation.set((i%3===0&&i%6!==0?PI*.5:0)+(w+1.62)*toss*(1-fall),4*i+toss*3.8,PI*toss*fall+1.58*toss*(1-fall))');
 // Separate escort lock audio from player hit warnings. One cue per cluster,
 // early enough to intercept, never a repeated loop over spoken dialogue.
 once('function damage(n,civil=false,debris=false){',coverTone41.toString()+'\n function damage(n,civil=false,debris=false){');
 once('if(a>b.fireAt&&a<6){',`if(b.escort&&p===0&&b.fireAt<6&&a>b.fireAt-1.46&&b.warned41!==b.fireAt){
    b.warned41=b.fireAt;
    if(l>=(s.tone41||0)){s.tone41=l+2.35;coverTone41()}
   }
   if(a>b.fireAt&&a<6){`);
 once("duration:civilian?1.25:b.kind==='heavy'?1.74:1.53,civilian,pow: civilian?(b.kind==='heavy'?9:6):b.kind==='heavy'?12:9",
      "duration:civilian?1.58:b.kind==='heavy'?1.82:1.63,civilian,pow: civilian?(b.kind==='heavy'?7:5):b.kind==='heavy'?11:8");
 once('const civilian=!!b.escort&&s.part===0,t=s.time+lead+1.25;', 'const civilian=!!b.escort&&s.part===0,t=s.time+lead+1.58;');
 once('wait<1.04&&wait>=0&&b.fireAt<6','wait<(aim18.civilian?1.46:1.04)&&wait>=0&&b.fireAt<6');
 once('size=.04+.08*(1-wait/1.04)','size=.04+.08*(1-wait/(aim18.civilian?1.46:1.04))');
 once('if(s.part===0)tag(W*sx(s.freightX),H*sy(s.freightY),base*.087,s.convoy/100,true,s.hitCivil>.36);',`if(s.part===0){
    const fx=W*sx(s.freightX),fy=H*sy(s.freightY);
    const warning=s.enemies.some(b=>!b.dead&&b.escort&&b.fireAt<6&&b.fireAt-b.age<=1.46)||s.shells.some(o=>o.civilian);
    if(warning){
     const r=base*.091;
     for(let j=0;j<4;j++)circle(fx,fy,r,amber,2.2,j*PI*.5+.23,j*PI*.5+.84)
    }
    tag(fx,fy,base*.087,s.convoy/100,true,s.hitCivil>.36)
   }`);
 once('const ink=hot?white:f<=.28?red:friendly?cyan:amber;', 'const ink=hot?white:f<=.28?red:friendly?(s.enemies.some(b=>b.escort&&b.fireAt<6&&b.fireAt-b.age<=1.46)?amber:cyan):amber;');
 return finish()
}

