'use strict';
/* ---------- numbers & Arabic counting ---------- */
const AR='٠١٢٣٤٥٦٧٨٩';
function N(n){let s=String(n);if(n>9999)s=s.replace(/\B(?=(\d{3})+$)/g,',');return S.num==='ar'?s.replace(/\d/g,d=>AR[d]).replace(/,/g,'٬'):s}
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const nn=(s,acc,pl,f,en,enp)=>({s,acc,pl,f,en,enp:enp||en+'s',dn:f?s.slice(0,-1)+'تان':s+'ان',da:f?s.slice(0,-1)+'تين':s+'ين'});
const DIN=nn('دينار','دينارا','دنانير',0,'dinar'),CUP=nn('كوب','كوبا','أكواب',0,'cup'),PIE=nn('فطيرة','فطيرة','فطائر',1,'pie'),
NB=nn('دفتر','دفترا','دفاتر',0,'notebook'),PEN=nn('قلم','قلما','أقلام',0,'pen'),BK=nn('كتاب','كتابا','كتب',0,'book'),
APL=nn('تفاحة','تفاحة','تفاحات',1,'apple'),ORG=nn('برتقالة','برتقالة','برتقالات',1,'orange'),BAN=nn('موزة','موزة','موزات',1,'banana'),
BOX=nn('صندوق','صندوقا','صناديق',0,'box','boxes'),BAG=nn('كيس','كيسا','أكياس',0,'bag'),
SHT=nn('قميص','قميصا','قمصان',0,'shirt'),DRS=nn('فستان','فستانا','فساتين',0,'dress','dresses'),COAT=nn('معطف','معطفا','معاطف',0,'coat'),
DISH=nn('طبق','طبقا','أطباق',0,'plate'),BRD=nn('رغيف','رغيفا','أرغفة',0,'loaf','loaves'),BOT=nn('زجاجة','زجاجة','زجاجات',1,'bottle');
const WM=['','','','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'],WF=['','','','ثلاث','أربع','خمس','ست','سبع','ثماني','تسع','عشر'];
/* counted noun. c: 'a' after a verb, 'n' as subject/predicate. w: small numbers in words */
function C(n,o,c='a',w=false){
 if(n===0)return 'لا شيء';
 if(n===1)return (c==='a'?o.acc:o.s)+' '+(o.f?'واحدة':c==='a'?'واحدا':'واحد');
 if(n===2)return c==='a'?o.da:o.dn;
 const m=n%100;
 if(n<=10)return (w?(o.f?WF:WM)[n]:N(n))+' '+o.pl;
 return N(n)+' '+(m>=3&&m<=10?o.pl:m>=11?o.acc:o.s)}
const E=(n,o)=>n+' '+(n===1?o.en:o.enp);
const ONE=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'],
TEN=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'],HUN=['','مئة','مئتان','ثلاثمئة','أربعمئة','خمسمئة','ستمئة','سبعمئة','ثمانمئة','تسعمئة'];
function W999(n){const p=[],h=Math.floor(n/100),r=n%100;if(h)p.push(HUN[h]);
 if(r){if(r<20)p.push(ONE[r]);else{if(r%10)p.push(ONE[r%10]);p.push(TEN[Math.floor(r/10)])}}return p.join(' و')}
function WORDS(n){const k=Math.floor(n/1000),r=n%1000,p=[];
 if(k===1)p.push('ألف');else if(k===2)p.push('ألفان');else if(k){const m=k%100;p.push(W999(k)+(m>=3&&m<=10?' آلاف':m>=11?' ألفا':' ألف'))}
 if(r)p.push(W999(r));return p.join(' و')}
const unitOf=(n,o)=>{const m=n%100;return m>=3&&m<=10?o.pl:m>=11?o.acc:o.s};
/* math expression, shown in the right direction for each numeral style */
const X=(a,op,b)=>S.num==='ar'?`<bdi dir="rtl">${N(a)} ${op} ${N(b)}</bdi>`:`<bdi dir="ltr">${a} ${op} ${b}</bdi>`;
const st=(ask,ans,hint)=>({ask,ans,hint});
const hi=()=>pick(['السلام عليكم. ','السلام عليكم يا فاطمة. ','مرحبا يا فاطمة. ','صباح الخير. ']);
/* ---------- fun park questions: 2-digit x 2-digit ---------- */
const KID=nn('طفل','طفلا','أطفال',0,'child','children'),HRS=nn('حصان','حصانا','أحصنة',0,'horse'),SEAT=nn('مقعد','مقعدا','مقاعد',0,'seat'),RND=nn('جولة','جولة','جولات',1,'ride'),TIK=nn('تذكرة','تذكرة','تذاكر',1,'ticket'),MTR=nn('متر','مترا','أمتار',0,'metre'),MIN=nn('دقيقة','دقيقة','دقائق',1,'minute'),TIM=nn('مرة','مرة','مرات',1,'time'),CAB=nn('عربة','عربة','عربات',1,'cabin'),LMP=nn('مصباح','مصباحا','مصابيح',0,'lamp'),DAY=nn('يوم','يوما','أيام',0,'day'),BAL=nn('كرة','كرة','كرات',1,'ball'),SCR=nn('مسمار','مسمارا','مسامير',0,'screw'),RAIL=nn('قطعة','قطعة','قطع',1,'piece');
const sell=(t,e)=>[(a,b)=>`ثمن تذكرة ${t} ${C(a,DIN,'n')}. باعت فاطمة ${C(b,TIK)}. كم دينارا جمعت؟`,(a,b)=>`One ${e} ticket costs ${E(a,DIN)}. Fatima sold ${E(b,TIK)}. How many dinars?`];
const HR=nn('ساعة','ساعة','ساعات',1,'hour'),ROPE=nn('حبل','حبلا','حبال',0,'rope'),FLG=nn('علم','علما','أعلام',0,'flag'),ROW=nn('صف','صفا','صفوف',0,'row');
const per=(t,e)=>[(a,b)=>`${t} ${C(a,KID,'n')} في الساعة الواحدة. كم طفلا يركب في ${C(b,HR)}؟`,(a,b)=>`${E(a,KID)} ride the ${e} every hour. How many in ${E(b,HR)}?`];
const ANY=[[(a,b)=>`زينت فاطمة الملاهي. علقت ${C(a,ROPE)}، وعلى كل حبل ${C(b,FLG,'n')}. كم علما علقت؟`,(a,b)=>`Fatima hung ${E(a,ROPE)} with ${E(b,FLG)} on each. How many flags?`],
[(a,b)=>`في مخزن الملاهي ${C(a,BOX,'n')}، وفي كل صندوق ${C(b,BAL,'n')}. كم كرة في المخزن؟`,(a,b)=>`The store room has ${E(a,BOX)} with ${E(b,BAL)} in each. How many balls?`],
[(a,b)=>`في ساحة العرض ${C(a,ROW,'n')} من المقاعد، وفي كل صف ${C(b,SEAT,'n')}. كم مقعدا في الساحة؟`,(a,b)=>`The show area has ${E(a,ROW)} with ${E(b,SEAT)} in each. How many seats?`]];
const STORY={carousel:[per('يركب الدوامة','carousel'),sell('الدوامة','carousel')],cups:[per('يركب الفناجين','teacups'),sell('الفناجين','teacup')],
ship:[[(a,b)=>`تتأرجح السفينة ${C(a,TIM)} في الجولة الواحدة. كم مرة تتأرجح في ${C(b,RND)}؟`,(a,b)=>`The ship swings ${E(a,TIM)} in one ride. How many times in ${E(b,RND)}?`],sell('السفينة','ship')],
cars:[[(a,b)=>`تقطع السيارة ${C(a,MTR)} في الدقيقة الواحدة. كم مترا تقطع في ${C(b,MIN)}؟`,(a,b)=>`A car goes ${E(a,MTR)} in one minute. How far in ${E(b,MIN)}?`],sell('السيارات','bumper car')],
chairs:[per('يركب الكراسي الطائرة','flying chairs'),sell('الكراسي الطائرة','flying chairs')],
tower:[[(a,b)=>`ارتفاع البرج ${C(a,MTR,'n')}. صعدت المقاعد إلى القمة ${C(b,TIM)}. كم مترا صعدت كلها؟`,(a,b)=>`The tower is ${E(a,MTR)} high. The seats went up ${E(b,TIM)}. How many metres in all?`],sell('البرج','tower')],
wheel:[[(a,b)=>`يركب العجلة ${C(a,KID,'n')} في اليوم الواحد. كم طفلا يركبها في ${C(b,DAY)}؟`,(a,b)=>`${E(a,KID)} ride the wheel each day. How many in ${E(b,DAY)}?`],sell('العجلة','big wheel')],
coaster:[per('يركب القطار','train'),[(a,b)=>`في السكة ${C(a,RAIL,'n')}، وفي كل قطعة ${C(b,SCR,'n')}. كم مسمارا في السكة؟`,(a,b)=>`The track has ${E(a,RAIL)} with ${E(b,SCR)} in each. How many screws?`]]};
/* t 1..5: 1 no carrying, 2 small numbers with carrying, 3+ she writes the zero herself */
function makeQ(k,t){let a,b;
 if(t<=1){const m=[R(1,2),R(1,3)];const mx=Math.max(...m);const d=()=>R(1,mx===3?3:4);a=d()*10+d();b=m[0]*10+m[1];if(b===11&&Math.random()<.8)b=12;if(a===11)a=23;if(a*(b%10)%10+0>9)a=21}
 else if(t===2){a=R(1,4)*10+R(3,7);b=R(1,3)*10+R(2,5)}
 else if(t===3){a=R(2,6)*10+R(2,9);b=R(2,5)*10+R(2,6)}
 else if(t===4){a=R(2,9)*10+R(1,9);b=R(2,7)*10+R(2,9)}
 else{a=R(3,9)*10+R(0,9);b=R(3,9)*10+R(3,9)}
 const s=pick([...STORY[k],...STORY[k],...ANY]);return{a,b,text:s[0](a,b),en:s[1](a,b)+`  ${a} × ${b%10} = ${a*(b%10)},  ${a} × ${b-b%10} = ${a*(b-b%10)},  ${a*(b%10)} + ${a*(b-b%10)} = ${a*b}`,zero:t<3}}
const dg=(n,c)=>Math.floor(n/10**c)%10;
/* a clear hint for one wrong box. r: 0 ones row, 1 tens row, 2 sum */
const cellHint=(a,b,r,c)=>cellHint0(a,b,r,c).replace(/[\d٠-٩]+(?: [+×=] [\d٠-٩]+| المحمول(?= =))+/g,m=>S.num==='ar'?m:`<bdi dir="ltr">${m}</bdi>`);
function cellHint0(a,b,r,c){const W=(v,k)=>v>9&&!k?`${N(v)}. نكتب ${N(v%10)} ونحمل ${N(Math.floor(v/10))}`:N(v);
 if(r===2){const p=a*(b%10),q=a*(b-b%10);let cr=0;for(let i=0;i<c;i++)cr=Math.floor((dg(p,i)+dg(q,i)+cr)/10);const v=dg(p,c)+dg(q,c)+cr,last=10**(c+1)>a*b;return`${N(dg(p,c))} + ${N(dg(q,c))}${cr?` + ${N(cr)} المحمول`:''} = ${W(v,last)}`}
 if(r===1){if(!c)return'نضرب في العشرات، فنكتب صفرا في خانة الآحاد أولا';c--}
 const m=r?Math.floor(b/10):b%10,p0=m*(a%10),cr=Math.floor(p0/10);if(!c)return`${N(m)} × ${N(a%10)} = ${W(p0)}`;
 const p1=m*Math.floor(a/10);return`${N(m)} × ${N(Math.floor(a/10))} = ${N(p1)}${cr?`، ثم نضيف ${N(cr)} المحمول = ${N(p1+cr)}`:''}`}
function jumpQ(m,i){let a,b,an,w;if(m==='tab'){a=R(3,i<4?6:9);b=R(3,9);an=a*b;w=[an+a,an-a,an+b,an-b,an+10,an-10,an+1,an+2]}else{a=i<4?R(2,9):R(11,i<7?24:48);b=R(2,i<7?4:6)*10;an=a*b;w=[an/10,an+b,an-b,an+100,an*10]}
 w=shuf([...new Set(w)].filter(x=>x>0&&x!==an)).slice(0,2);return{q:X(a,'×',b),a:N(an),o:shuf([an,...w]).map(N)}}
if(typeof module!=='undefined'&&module.exports)module.exports={};
