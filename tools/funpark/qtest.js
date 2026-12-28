global.S={num:'ar'};const fs=require('fs');eval(fs.readFileSync('content.js','utf8').replace("'use strict';",'').replace(/^const /gm,'var '));
let bad=0;for(const k in STORY)for(let t=1;t<6;t++)for(let i=0;i<3000;i++){const q=makeQ(k,t),{a,b}=q;let e=0;if(a<11||a>99||b<11||b>99||b%10===0||/undefined|NaN/.test(q.text+q.en))e=1;
 if(t===1&&((a%10)*(b%10)>9||(a%10)*(b/10|0)>9))e=2;const p=[a*(b%10),a*(b-b%10),a*b];p.forEach((v,r)=>{for(let c=0;c<String(v).length;c++)if(/undefined|NaN/.test(cellHint(a,b,r,c)))e=3});if(p[0]+p[1]!==p[2])e=4;if(e){bad++;if(bad<6)console.log(e,k,t,a,b)}if(i===0&&(t===1||t===4))console.log(t,q.text,'|',q.en)}
for(const [r,c] of[[0,0],[0,1],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2],[2,3]])console.log(r,c,cellHint(47,36,r,c));
for(const k of['tab','tens'])for(let i=0;i<5000;i++){const j=jumpQ(k,i%10);if(new Set(j.o).size!==3||!j.o.includes(j.a)){bad++;console.log(j)}}console.log('bad',bad)
