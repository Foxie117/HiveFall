'use strict';
module.exports=function scenery41(source){
 const {once,all,finish}=require('./edit18.cjs')(source,'scenery41');
 // Three and ten both have an inbound dogleg and a mirrored outbound one.
 // For the latter, local Z points back along the road. Join each jamb to
 // its own bay instead of building two diagonals across the opening.
 once('const facePt=(s,x,y)=>route.at(p.d+s,p.side*x,y);','const facePt=(s,x,y)=>route.at(p.d+(p.service13===2?-s:s),p.side*x,y);');
 // Mount both signs on the outside of their beams, inside the uprights.
 once('sign(g2,0,8.27,.53,7.6,1.82,','for(const side of [-1,1])box(g2(side*2.86,8.81,.59),.28,1.2,.39,iron,g2.yaw);\n  sign(g2,0,8.22,.84,7.6,1.82,');
 once('sign(f,0,5.81,1.61,7.32,1.94,','sign(f,0,k?5.67:5.81,1.64,k?5.32:7.32,k?1.38:1.94,');
 // Stop the moving walls and their light bars at the collar. The old
 // 16.8 m shaft extended another 5.53 m into the final approach.
 once("lift?-11:2,lift?.6:.41,.45,lift?67:6.4,lift?16.8:13.9", "lift?-11:2,lift?-2.07:.41,.45,lift?67:6.4,lift?11.46:13.9");
 once('let z=lift?.6:-j*2.35+6','let z=lift?-2.07:-j*2.35+6');
 all('lift?16.8:', 'lift?11.46:');
 // Dashboard pillars belong to the cockpit, never to the stationary set.
 once('box(0x222b33,-1.16,1.737,-.489+sign*.615','panel(0x222b33,-1.16,1.737,-.489+sign*.615');
 once('box(0x252a34,-1.154,1.75+sign*.247,-.489','panel(0x252a34,-1.154,1.75+sign*.247,-.489');
 // Lead insect recoils outside the shutter. Its body used to finish
 // 35 cm from the seal with several metres of claws through the panels.
 once('const dive=S(t,(i?3.2:4.6)+i*.23,6.84+i*.29),flight=i?1:0;','const dive=S(t,(i?3.2:4.6)+i*.23,6.56+i*.29),flight=i?1:0;\n   const repel=S(t,6.46+i*.088,7.28+i*.1);');
 once('+.41*cos(t*2.7+i*.22),-27.31-2.4*i+15.54*dive);',
      '+.41*cos(t*2.7+i*.22)+repel*1.21,-27.31-2.4*i+11.31*dive-3.68*repel);');
 once('o.scale.setScalar(i?2.36:3.86);o.visible=t>1.92&&t<7.31;', 'o.scale.setScalar(i?2.36:3.86);o.visible=t>1.92&&t<7.56;');
 return finish()
}
