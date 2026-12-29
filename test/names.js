// every name in the game, and the ones that are used twice
const key_=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^the/,'');const R=require('../src/rules.js');const {C,Q,GOD,B,DEF,CITY}=R;const m={},add=(n,w)=>{if(n)(m[key_(n)]=m[key_(n)]||[]).push(w)};
for(const k in C)add(C[k].n,`card ${k} (${C[k].own||'common'})`);
for(const k in Q)add(Q[k].n,`blessing ${k} (${Q[k].own||'common'})`);
for(const k in GOD)add(GOD[k].n,'god '+k);for(const k in B)add(B[k].n,'building '+k);for(const k in DEF)add(DEF[k].n,'guard '+k);for(const k in CITY)add(CITY[k].n,'island '+k);(R.PETN||[]).forEach((n,k)=>add(n,'monster '+(k+1)));
if(process.argv[2]=='all'){for(const n of Object.keys(m).sort())console.log(n,'|',m[n].join(' ; '));}
else{let k=0;for(const n in m)if(m[n].length>1&&!(m[n].some(q=>/^(building|island)/.test(q))||['sneeze','mirror'].includes(n))){console.log(n,'|',m[n].join(' ; '));k++;}console.log(k?k+' names used twice':'no name is used twice');}
