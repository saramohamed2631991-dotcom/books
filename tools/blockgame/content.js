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
/* ---------- orders ---------- */
const Q={
juice(t){const w=t>1&&Math.random()<.6;
 const J=pick([['البرتقال','orange'],['المانجو','mango'],['الفراولة','strawberry'],['التفاح','apple']]);
 if(t===1){const a=R(3,9),p=R(3,9);return{text:hi()+`أريد ${C(a,CUP)} من عصير ${J[0]}. ثمن الكوب الواحد ${C(p,DIN,'n')}. كم أدفع؟`,
  en:`I want ${E(a,CUP)} of ${J[1]} juice. One cup costs ${E(p,DIN)}. How much do I pay?  ${a} × ${p} = ${a*p}`,steps:[st('ثمن العصير كله',a*p,X(a,'×',p))]}}
 if(t===2||Math.random()<.5){const a=R(3,t===3?14:9),p=R(4,9),b=R(2,8),q=R(3,9);return{
  text:hi()+`أريد ${C(a,CUP,'a',w)} من عصير ${J[0]}، وأريد أيضا ${C(b,PIE,'a',w)}. ثمن الكوب ${C(p,DIN,'n',w)}، وثمن الفطيرة ${C(q,DIN,'n')}. كم أدفع؟`,
  en:`I want ${E(a,CUP)} of ${J[1]} juice and ${E(b,PIE)}. A cup costs ${p}, a pie costs ${q}.  ${a*p} + ${b*q} = ${a*p+b*q}`,
  steps:[st('ثمن العصير',a*p,X(a,'×',p)),st('ثمن الفطائر',b*q,X(b,'×',q)),st('ثمن الطلب كله',a*p+b*q,X(a*p,'+',b*q))]}}
 const f=R(4,9),b=R(2,4),p=R(3,9);return{
  text:hi()+`نحن ${N(f)} أصدقاء، وكل واحد منا يريد ${C(b,CUP,'a',true)} من عصير ${J[0]}. لكن صديقا واحدا منا لا يحب العصير ولن يشرب شيئا. ثمن الكوب ${C(p,DIN,'n')}. كم ندفع؟`,
  en:`We are ${f} friends and each wants ${E(b,CUP)}, but one friend will not drink. A cup costs ${p}.  ${f-1} × ${b} = ${(f-1)*b},  × ${p} = ${(f-1)*b*p}`,
  steps:[st('عدد الذين سيشربون',f-1,X(f,'−',1)),st('عدد الأكواب',(f-1)*b,X(f-1,'×',b)),st('المبلغ كله',(f-1)*b*p,X((f-1)*b,'×',p))]}},
books(t){const o=pick([NB,PEN,BK]),w=t>1&&Math.random()<.5,a=R(3,t===3?15:9),p=R(3,t===1?8:12),tot=a*p,m=t===1?Math.ceil(tot/50)*50+(tot%50===0?50:0):Math.ceil(tot/100)*100+(tot%100===0?100:0)+(t===3?100:0);
 if(t===3&&Math.random()<.5){const q=R(12,45),k=tot+q,mm=Math.ceil((k+1)/100)*100;return{
  text:hi()+`عمري ${N(R(11,14))} سنة، وأحب القراءة كثيرا. أريد ${C(a,o,'a',w)} وحقيبة واحدة. ثمن ال${o.s} ${C(p,DIN,'n')}، وثمن الحقيبة ${C(q,DIN,'n')}. معي ${C(mm,DIN,'n')}. كم يبقى معي؟`,
  en:`I want ${E(a,o)} at ${p} each and a bag for ${q}. I have ${mm}.  ${tot} + ${q} = ${k},  ${mm} − ${k} = ${mm-k}  (the age was a trick!)`,
  steps:[st(`ثمن ال${o.pl}`,tot,X(a,'×',p)),st('ثمن المشتريات كلها',k,X(tot,'+',q)),st('الباقي معي',mm-k,X(mm,'−',k))]}}
 return{text:hi()+(t>1?`عندي في البيت ${C(R(3,9),o,'n')}، ولكني أحتاج إلى المزيد. `:'')+`أريد أن أشتري ${C(a,o,'a',w)}. ثمن ال${o.s} الواحد ${C(p,DIN,'n')}، ومعي ${C(m,DIN,'n')}. كم يبقى معي؟`,
  en:`I want to buy ${E(a,o)} at ${p} each. I have ${m}.  ${a} × ${p} = ${tot},  ${m} − ${tot} = ${m-tot}`,
  steps:[st(`ثمن ال${o.pl}`,tot,X(a,'×',p)),st('الباقي معي',m-tot,X(m,'−',tot))]}},
fruit(t){const o=pick([APL,ORG,BAN]),bx=pick([BOX,BAG]);
 if(t===1){const k=R(3,9),q=R(3,9);return{text:hi()+`عندي ${C(k*q,o,'n')}. أريد أن أضع ${C(k,o)} في كل ${bx.s}. كم ${bx.acc} أحتاج؟`,
  en:`I have ${E(k*q,o)}. I want ${k} in each ${bx.en}. How many ${bx.enp}?  ${k*q} ÷ ${k} = ${q}`,steps:[st(`عدد ال${bx.pl}`,q,X(k*q,'÷',k))]}}
 if(t===2||Math.random()<.5){const k=R(3,9),q=R(4,t===3?25:9),r=R(1,k-1),n=k*q+r;return{
  text:hi()+`قطفنا من الحديقة ${C(n,o,'a')}. نريد أن نضع ${C(k,o,'a',true)} في كل ${bx.s}. كم ${bx.acc} نملأ؟ وكم ${o.s} تبقى؟`,
  en:`We picked ${E(n,o)}, ${k} in each ${bx.en}.  ${n} ÷ ${k} = ${q}, remainder ${r}`,
  steps:[st(`عدد ال${bx.pl} المملوءة`,q,X(n,'÷',k)),st(`عدد ال${o.pl} الباقية`,r,X(n,'−',k*q))]}}
 const b=R(3,8),c=R(6,12),f=pick([2,3,4,6].filter(x=>b*c%x===0).concat(1).filter(x=>x>1||b*c%2)),ff=f===1?b:f;const z=b*c;
 if(ff===2||z%ff)return Q.fruit(2);
 return{text:hi()+`عندي ${C(b,BOX,'n',true)}، وفي كل صندوق ${C(c,o,'n')}. أريد أن أوزع الفاكهة بالتساوي على ${N(ff)} جيران. كم ${o.s} يأخذ كل جار؟`,
  en:`I have ${E(b,BOX)} with ${c} ${o.enp} in each. I share them equally between ${ff} neighbours.  ${b} × ${c} = ${z},  ${z} ÷ ${ff} = ${z/ff}`,
  steps:[st(`عدد ال${o.pl} كلها`,z,X(b,'×',c)),st('نصيب كل جار',z/ff,X(z,'÷',ff))]}},
toys(t){const T=pick([['الدراجة','bicycle','ها'],['الروبوت','robot','ه'],['القطار','train','ه'],['السيارة الكبيرة','big car','ها'],['بيت الدمى','doll house','ه']]);
 const k=R(0,2);
 if(k===0){const n=t===1?R(1,9)*1000+R(1,9)*100+R(11,99):t===2?R(11,99)*1000+R(1,9)*100+R(11,99):(R(1,9)*100+R(11,99))*1000+R(1,9)*100+R(11,99);
  return{text:hi()+`أريد ${T[0]}. ثمن${T[2]} ${WORDS(n)} ${unitOf(n,DIN)}. اكتبي الثمن بالأرقام من فضلك.`,en:`I want the ${T[1]}. Write its price in digits:  ${n.toLocaleString('en')}`,steps:[st('الثمن بالأرقام',n,'اقرئي الآلاف أولا، ثم المئات')]}}
 if(k===1){const u=t===1?100:1000;let n=t===1?R(11,98)*100+R(3,97):t===2?R(3,97)*1000+R(30,970):R(103,980)*1000+R(30,970);if(n%u===u/2)n+=7;const a=Math.round(n/u)*u;
  return{text:hi()+`ثمن ${T[0]} ${C(n,DIN,'n')}. لا أتذكر الثمن بالضبط. قربي الثمن إلى أقرب ${u===100?'مئة':'ألف'}.`,en:`The ${T[1]} costs ${n.toLocaleString('en')}. Round it to the nearest ${u===100?'hundred':'thousand'}:  ${a.toLocaleString('en')}`,
   steps:[st(`الثمن إلى أقرب ${u===100?'مئة':'ألف'}`,a,u===100?'انظري إلى رقم العشرات':'انظري إلى رقم المئات')]}}
 const p=t===1?R(400,990):R(2100,9800),s1=R(Math.floor(p*.2),Math.floor(p*.5)),s2=R(Math.floor(p*.1),Math.floor(p*.35));
 if(t===1)return{text:hi()+`ثمن ${T[0]} ${C(p,DIN,'n')}. وفرت ${C(s1,DIN)} فقط. كم ينقصني؟`,en:`The ${T[1]} costs ${p}. I saved only ${s1}. How much is missing?  ${p} − ${s1} = ${p-s1}`,steps:[st('المبلغ الناقص',p-s1,X(p,'−',s1))]};
 return{text:hi()+`أحلم ب${T[0].replace(/^ال/,'ال')} منذ شهور. ثمن${T[2]} ${C(p,DIN,'n')}. وفرت في رمضان ${C(s1,DIN)}، ووفرت في العيد ${C(s2,DIN)}. كم ينقصني؟`,
  en:`The ${T[1]} costs ${p}. I saved ${s1} in Ramadan and ${s2} at Eid.  ${s1} + ${s2} = ${s1+s2},  ${p} − ${s1+s2} = ${p-s1-s2}`,
  steps:[st('ما وفرته كله',s1+s2,X(s1,'+',s2)),st('المبلغ الناقص',p-s1-s2,X(p,'−',s1+s2))]}},
clothes(t){const o=pick([SHT,DRS,COAT]);
 if(t===1){const p=R(12,40)*10+R(0,9),d=R(12,95);return{text:hi()+`أعجبني هذا ال${o.s}. ثمنه ${C(p,DIN,'n')}، وعليه تخفيض قدره ${C(d,DIN,'n')}. كم أدفع؟`,en:`This ${o.en} costs ${p}, with ${d} off.  ${p} − ${d} = ${p-d}`,steps:[st('الثمن بعد التخفيض',p-d,X(p,'−',d))]}}
 if(t===2){const p=R(21,95)*4,h=p/2,q=R(15,48);return{text:hi()+`كان ثمن هذا ال${o.s} ${N(p)} ${unitOf(p,DIN)}، واليوم يباع بنصف الثمن. وأريد معه وشاحا ثمنه ${C(q,DIN,'n')}. كم أدفع؟`,
  en:`The ${o.en} was ${p} and today it is half price. I also want a scarf for ${q}.  ${p} ÷ 2 = ${h},  ${h} + ${q} = ${h+q}`,steps:[st(`ثمن ال${o.s} اليوم`,h,X(p,'÷',2)),st('المبلغ كله',h+q,X(h,'+',q))]}}
 const a=R(3,7),p=R(35,95),d=R(4,19),m=Math.ceil((a*(p-d)+1)/100)*100;return{
  text:hi()+`أريد ${C(a,o,'a',true)} لأخواتي. ثمن ال${o.s} الواحد ${C(p,DIN,'n')}، ولكن اليوم ينقص ثمن كل ${o.s} ${C(d,DIN)}. سأدفع لك ${C(m,DIN)}. كم تعيدين إلي؟`,
  en:`I want ${E(a,o)}. Each is ${p}, but today ${d} less. I pay ${m}.  ${p} − ${d} = ${p-d},  × ${a} = ${a*(p-d)},  ${m} − ${a*(p-d)} = ${m-a*(p-d)}`,
  steps:[st(`ثمن ال${o.s} اليوم`,p-d,X(p,'−',d)),st(`ثمن ال${o.pl}`,a*(p-d),X(a,'×',p-d)),st('المبلغ الذي أعيده',m-a*(p-d),X(m,'−',a*(p-d)))]}},
food(t){const n=R(3,t===1?5:8),k=R(2,n-1);const T=[
 ()=>[`نحن ${N(n)} أصدقاء. كل واحد منا يريد طبق أرز وكوب عصير، وأنا وحدي أريد طبق سلطة أيضا.`,{rice:n,juice:n,salad:1},`We are ${n}. Each wants rice and juice, and only I want a salad too.`],
 ()=>[`أريد ${C(k,DISH)} من الحساء و${C(n,BRD)} من الخبز. لا أريد العصير، أحضري لي ${C(2,BOT)} من الماء بدلا منه.`,{soup:k,bread:n,water:2},`${k} soup, ${n} bread, no juice, 2 water instead.`],
 ()=>[`كنت أريد ${C(n+1,DISH)} من الأرز، ولكن أخي نام، فأنقصي طبقا واحدا. وأضيفي ${C(k,BRD)} من الخبز.`,{rice:n,bread:k},`I wanted ${n+1} rice, but take one away. Add ${k} bread.`],
 ()=>[`أختي تريد السلطة، وأخي يريد الأرز، وأنا أريد ما طلبته أختي وما طلبه أخي معا. ولا تنسي كوب عصير لكل واحد منا نحن الثلاثة.`,{salad:2,rice:2,juice:3},`Sister: salad. Brother: rice. Me: both. Juice for all three.`],
 ()=>[`نحن ${N(n+2)} أشخاص. ثلاثة منا يريدون السمك، والباقون يريدون الدجاج. ونريد زجاجة ماء لكل شخص.`,{fish:3,chicken:n-1,water:n+2},`We are ${n+2}. Three want fish, the rest chicken, and water for everyone.`],
 ()=>[`جئت مع أبي وأمي وإخوتي، وعدد إخوتي ${N(n)}. أبي وأمي يريدان السمك، وأنا وإخوتي نريد الدجاج. والجميع يريد الحساء.`,{fish:2,chicken:n+1,soup:n+3},`Father and mother: fish. My ${n} siblings and I: chicken. Soup for everyone.`],
 ()=>[`طلب جاري ${C(k,DISH)} من الدجاج و${C(3,CUP)} من العصير. أنا أريد ضعف ما طلبه من الدجاج، ونفس عدد الأكواب، ولا أريد الخبز.`,{chicken:2*k,juice:3},`My neighbour had ${k} chicken and 3 juice. I want double the chicken, the same juice, no bread.`]];
 const r=pick(t===1?T.slice(0,4):t===2?T.slice(1):T.slice(3))();return{text:hi()+r[0],tray:r[1],en:r[2]}},
signs(t){const k=pick(t===1?['pl','op']:t===2?['pl','op','past','sg']:['pl','sg','past','pres','op']);
 const lay={pl:'أريد لافتة مكتوبا عليها جمع كلمة',sg:'أريد لافتة مكتوبا عليها مفرد كلمة',op:'أريد لافتة مكتوبا عليها عكس كلمة',past:'أريد لافتة مكتوبا عليها الفعل الماضي (هو) من',pres:'أريد لافتة مكتوبا عليها الفعل المضارع (هو) من'},
 le={pl:'the plural of',sg:'the singular of',op:'the opposite of',past:'the past tense (he) of',pres:'the present tense (he) of'};
 let p=pick(k==='pl'||k==='sg'?PL:k==='op'?OP:VB),a=p[0],b=p[1];if(k==='sg'||k==='pres')[a,b]=[b,a];
 return{text:hi()+lay[k]+`: <b class="wd">${a}</b>`,word:b,en:`Write ${le[k]} "${a}":  ${b}`}},
office(t){const D=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء'],DE=['Saturday','Sunday','Monday','Tuesday','Wednesday'];
 const tally=t<3&&Math.random()<.4,sc=tally?1:t===1?10:t===2?20:50;let v;
 do v=D.map(()=>tally?R(4,18):(t===3?R(2,16)/2:R(1,8))*sc);while(new Set(v).size<5);
 const it=pick([CUP,PIE,BK]),i=R(0,4),j=(i+R(1,4))%5,hiI=v[i]>v[j]?i:j,loI=hiI===i?j:i,ch={D,v,sc,tally},G='أنا مديرة السوق. ',k=t===1?R(0,1):R(1,3);
 const ti=tally?'علامات العد':'الرسم البياني';
 if(k===0)return{text:G+`انظري إلى ${ti}. كم ${it.acc} بعنا يوم ${D[i]}؟`,chart:ch,en:`How many ${it.enp} did we sell on ${DE[i]}?  ${v[i]}`,steps:[st(`يوم ${D[i]}`,v[i],'اتبعي العمود حتى أعلاه')]};
 if(k===1)return{text:G+`انظري إلى ${ti}. كم ${it.acc} بعنا يوم ${D[i]} ويوم ${D[j]} معا؟`,chart:ch,en:`How many ${it.enp} on ${DE[i]} and ${DE[j]} together?  ${v[i]} + ${v[j]} = ${v[i]+v[j]}`,steps:[st(`يوم ${D[i]}`,v[i],'عدي بعناية'),st(`يوم ${D[j]}`,v[j],'عدي بعناية'),st('المجموع',v[i]+v[j],X(v[i],'+',v[j]))]};
 if(k===2)return{text:G+`انظري إلى ${ti}. بكم زاد البيع يوم ${D[hiI]} على البيع يوم ${D[loI]}؟`,chart:ch,en:`How many more on ${DE[hiI]} than ${DE[loI]}?  ${v[hiI]} − ${v[loI]} = ${v[hiI]-v[loI]}`,steps:[st(`يوم ${D[hiI]}`,v[hiI],'انظري جيدا'),st(`يوم ${D[loI]}`,v[loI],'انظري جيدا'),st('الفرق',v[hiI]-v[loI],X(v[hiI],'−',v[loI]))]};
 const mx=Math.max(...v),mn=Math.min(...v);return{text:G+`انظري إلى ${ti}. ما الفرق بين أكثر يوم بيعا وأقل يوم بيعا؟`,chart:ch,en:`Difference between the best day and the lowest day?  ${mx} − ${mn} = ${mx-mn}`,steps:[st('أكثر يوم بيعا',mx,'أعلى عدد'),st('أقل يوم بيعا',mn,'أصغر عدد'),st('الفرق',mx-mn,X(mx,'−',mn))]}}
};
const PL=[['كتاب','كتب'],['قلم','أقلام'],['شجرة','أشجار'],['بيت','بيوت'],['مدرسة','مدارس'],['طفل','أطفال'],['باب','أبواب'],['نجم','نجوم'],['حديقة','حدائق'],['مسجد','مساجد'],['جبل','جبال'],['طبيب','أطباء'],['معلمة','معلمات'],['سيارة','سيارات'],['صديق','أصدقاء'],['نافذة','نوافذ'],['رسالة','رسائل'],['ملعب','ملاعب'],['قصة','قصص'],['صورة','صور'],['ورقة','أوراق'],['درس','دروس'],['قلب','قلوب'],['عصفور','عصافير'],['مفتاح','مفاتيح'],['سؤال','أسئلة'],['نهر','أنهار'],['كرسي','كراسي'],['صندوق','صناديق'],['متجر','متاجر']],
OP=[['كبير','صغير'],['طويل','قصير'],['سريع','بطيء'],['قديم','جديد'],['قريب','بعيد'],['سهل','صعب'],['ليل','نهار'],['فوق','تحت'],['حار','بارد'],['قوي','ضعيف'],['غني','فقير'],['ثقيل','خفيف'],['كثير','قليل'],['مفتوح','مغلق'],['داخل','خارج'],['الصدق','الكذب'],['شجاع','جبان'],['واسع','ضيق'],['يضحك','يبكي']],
VB=[['يكتب','كتب'],['يلعب','لعب'],['يشرب','شرب'],['يذهب','ذهب'],['يقرأ','قرأ'],['يقول','قال'],['ينام','نام'],['يزور','زار'],['يبيع','باع'],['يصوم','صام'],['يمشي','مشى'],['يرمي','رمى'],['يدعو','دعا'],['يستخدم','استخدم'],['يسافر','سافر'],['يساعد','ساعد'],['ينطلق','انطلق'],['يتعلم','تعلم'],['يجد','وجد'],['يصل','وصل'],['يقف','وقف']],
VERBS=['يكتب','يلعب','يشرب','يذهب','يسافر','يساعد','يركض','يقفز','يقرأ','ينام'],NOUNS=['المدرسة','الشجرة','القمر','السوق','البحر','الكتاب','العصفور','الحديقة','السماء','الباب'],PARTS=['في','إلى','على','عن'];
const EN_OP={};
/* ---------- jump course questions ---------- */
function jumpQ(kind,i){
 if(kind==='math'){let q,a;const r=R(0,i<4?1:3);
  if(r===0||r===3&&i<7){const x=R(3,9),y=R(3,i<4?9:12);q=X(x,'×',y);a=x*y}
  else if(r===1){const x=R(3,9),y=R(3,9);q=X(x*y,'÷',x);a=y}
  else if(r===2){const x=R(2,9),y=R(3,9);q=(S.num==='ar'?`<bdi dir="rtl">${N(x)} × ؟ = ${N(x*y)}</bdi>`:`<bdi dir="ltr">${x} × ? = ${x*y}</bdi>`);a=y}
  else{const x=R(12,29),y=R(3,6);q=X(x,'×',y);a=x*y}
  const s=new Set([a]);while(s.size<3){const d=a+pick([-10,-3,-2,-1,1,2,3,10]);if(d>0)s.add(d)}return{q,a:N(a),o:shuf([...s]).map(N)}}
 const r=R(0,4);
 if(r<2){const B=r?OP:PL,p=pick(B),o=[p[1]];while(o.length<3){const z=pick(B)[pick([0,1])];if(!o.includes(z)&&z!==p[0])o.push(z)}return{q:(r?'عكس كلمة':'جمع كلمة')+` (${p[0]})`,a:p[1],o:shuf(o)}}
 if(r===4){const p=pick(VB),o=[p[1]];while(o.length<3){const z=pick(VB)[pick([0,1])];if(!o.includes(z)&&z!==p[0])o.push(z)}return{q:`الفعل الماضي من (${p[0]})`,a:p[1],o:shuf(o)}}
 const v=pick(VERBS),n=pick(NOUNS),h=pick(PARTS),k=R(0,2);return{q:['أين الفعل؟','أين الاسم؟','أين الحرف؟'][k],a:[v,n,h][k],o:shuf([v,n,h])}}
if(typeof module!=='undefined')module.exports={Q,jumpQ,WORDS,C};
