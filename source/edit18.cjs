'use strict';
module.exports=function edit18(source,unit){
 let s=source;
 function pos(a,start=0){const i=s.indexOf(a,start);if(i<0)throw Error(unit+' missing '+a);return i}
 function once(a,b){const i=pos(a);if(s.indexOf(a,i+a.length)!==-1)throw Error(unit+' ambiguous '+a);s=s.slice(0,i)+b+s.slice(i+a.length)}
 function span(a,b,body){const i=pos(a),j=pos(b,i+a.length);s=s.slice(0,i)+body+s.slice(j)}
 function all(a,b){pos(a);s=s.split(a).join(b)}
 return {once,span,all,finish:()=>s}
}
