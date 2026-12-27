/* ---------- words, spelling checks and wrong spellings ---------- */
const DATA=/*DATA*/null;
DATA.ar[4].w=DATA.ar[4].w.filter(x=>x[1]!=='عصا');/* sounds the same as عصى */
const IT={};for(const l of['ar','en'])DATA[l].forEach((d,i)=>{for(const t of['w','s'])d[t].forEach((x,j)=>{IT[x[0]]={id:x[0],l,i,t,j,a:x[1],m:x[2],bad:x.slice(3)}})});
const cleanAr=s=>s.replace(/[\u064b-\u0652\u0670\u0640]/g,'').replace(/[.,،؛:!?؟"'()\-]/g,' ').replace(/\s+/g,' ').trim();
const cleanEn=s=>s.replace(/[’']/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
/* returns ok | near (letters right; capital or end mark missing) | no */
function check(it,v){if(it.l==='ar')return cleanAr(v)===cleanAr(it.a)?'ok':'no';
 const a=cleanEn(it.a),b=cleanEn(v);if(a.toLowerCase()!==b.toLowerCase())return'no';if(it.t==='w')return'ok';
 return a===b&&v.trim().slice(-1)===it.a.slice(-1)?'ok':'near'}
/* letter by letter comparison: [char, kind] kind: ok, bad, gap */
function diff(it,v){const ar=it.l==='ar',cl=ar?cleanAr:cleanEn,a=[...cl(it.a)],b=[...cl(v)],eq=(x,y)=>ar?x===y:x.toLowerCase()===y.toLowerCase(),n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 for(let i=n;i--;)for(let j=m;j--;)L[i][j]=eq(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const o=[];let i=0,j=0;while(i<n||j<m){if(i<n&&j<m&&eq(a[i],b[j])){o.push([b[j],'ok']);i++;j++}else{let g=0,x=[];while((i<n||j<m)&&!(i<n&&j<m&&eq(a[i],b[j]))){if(j<m&&(i>=n||L[i][j+1]>=L[i+1][j])){x.push(b[j]);j++}else{g++;i++}}x.forEach(c=>o.push([c,'bad']));if(g>x.length)o.push(['','gap'])}}return o}
const SPB={'القمر':['اقمر','القمار'],'كرسي':['كرسى','كورسي'],'ذكي':['ذكى','زكي'],'قوي':['قوى','قاوي'],'هذا':['هاذا','هذى'],'لكن':['لاكن','لكين'],'هؤلاء':['هاؤلاء','هؤلاي'],'ذلك':['ذالك','ذلكا'],'هكذا':['هاكذا','هكذى'],'الذي':['اللذي','الذى'],'التي':['اللتي','التى'],'الذين':['اللاذين','الذيين'],'كتبوا':['كتبو','كتبوى'],'لعبوا':['لعبو','لعبوى']};
function badAr(w){if(SPB[w])return SPB[w].slice();const o=[],n=w.length,e=w[n-1],h=w.slice(0,-1),add=x=>{if(x!==w&&!o.includes(x))o.push(x)};
 if(/^ال/.test(w)){add('ا'+w.slice(2));if('تثدذرزسشصضطظلن'.includes(w[2]))add('ا'+w[2]+w.slice(2))}
 if(e==='ة'){add(h+'ه');add(h+'ت')}else if(e==='ه'){add(h+'ة');add(h+'ت')}else if(e==='ت')add(h+'ة');
 if(e==='ى'){add(h+'ا');add(h+'ي')}else if(e==='ي')add(h+'ى');
 if(e==='ء'){add(h);add(h+'أ')}else if(e==='ئ'){add(h+'ء');add(h+'يء')}else if(e==='ؤ'){add(h+'ء');add(h+'و')}else if(e==='أ'){add(h+'ء');add(h+'ئ')}
 if(w[0]==='أ')add('ا'+w.slice(1));else if(w[0]==='إ'){add('ا'+w.slice(1));add('أ'+w.slice(1))}else if(w[0]==='ا'&&w[1]!=='ل'){add('إ'+w.slice(1));add('أ'+w.slice(1))}
 for(let i=1;i<n-1;i++){const c=w[i],r=x=>add(w.slice(0,i)+x+w.slice(i+1));if(c==='ؤ'){r('ئ');r('وء')}else if(c==='ئ'){r('ؤ');r('ء')}else if(c==='أ'){r('ئ');r('ء')}}
 for(let i=2;i<n-1&&o.length<2;i++)if('اوي'.includes(w[i]))add(w.slice(0,i)+w.slice(i+1));
 return o}
const badOf=it=>it.l==='ar'?badAr(it.a):it.bad;
const RULE={ar:['ضعي تنوينا في آخر الكلمة: إذا سمعت التاء فهي ة أو ت، وإذا لم تسمعيها فهي ه','اللام في (ال) تكتب دائما، حتى لو لم تسمعيها','قولي (و) قبل الكلمة: إذا بقي صوت الهمزة فاكتبي أ أو إ، وإذا اختفى فاكتبي ا','الهمزة في الوسط: مع الكسرة ئ، ومع الضمة ؤ، ومع الفتحة أ','صوت الألف في آخر الكلمة قد يكتب ى بلا نقطتين، أما الياء فهي ي بنقطتين','همزة آخر الكلمة: بعد الألف أو السكون ء، وبعد الكسرة ئ، وبعد الضمة ؤ، وبعد الفتحة أ','بعد واو الجماعة ألف لا تنطق، وفي (هذا) و(ذلك) و(لكن) ألف لا تكتب','اسمعي ببطء، واكتبي كلمة بعد كلمة'],
en:['Silent e at the end makes the vowel say its own name.','Two letters, one sound: sh, ch, th, wh, ck.','Two vowels walk together: ee, ea, ai, ay, oa, ow.','A short vowel often needs a double letter before the ending.','There is a letter you cannot hear: k, w, b, t or s.','A tricky word! Say it slowly, part by part.','A long word: clap the parts and write one part at a time.','Listen slowly. Write one word, then the next.']};
if(typeof module!=='undefined')module.exports={DATA,IT,check,diff,badOf,badAr};
