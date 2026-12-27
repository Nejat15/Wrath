// the map: roads never cross, nobody is left out, and an island straight ahead can always be reached
const R=require('../src/rules.js');let maps=0,forges=0,l0=0,l1=0,pairs=0,far=0,ok=0;
for(let s=1;s<4000;s++){const S=R.newRun(s,0,'storm',null,0,9);for(const from of [1,14]){S.stage=from;S.endless=from>1;const m=R.chart(S,from);maps++;
 m.rows.forEach((a,z)=>{const b=m.rows[z+1];if(!b)return;pairs++;const L=a.flatMap((q,i)=>q.to.map(k=>[i,k]));l1+=L.length;
  for(const [p,q] of L)for(const [x,y] of L)if((p-x)*(q-y)<0)throw 'cross '+s;
  a.forEach((q,i)=>{if(!q.to.length)throw 'dead end';});b.forEach((q,k)=>{if(!a.some(p=>p.to.includes(k)))throw 'nobody';
   a.forEach((p,i)=>{if(Math.abs(p.x-q.x)<.12&&!p.to.includes(k))throw 'straight '+s});
   if(q.p=='forge'){forges++;ok+=a.filter(p=>p.to.includes(k)).length/a.length}});});}}
console.log(maps,'maps, roads per gap',(l1/pairs).toFixed(2),'forges',forges,'reached from',(ok/forges*100).toFixed(0)+'% of the islands before it');
