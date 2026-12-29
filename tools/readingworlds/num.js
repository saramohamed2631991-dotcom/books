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
const unitOf=(n,o)=>{const m=n%100;return m>=3&&m<=10?o.pl:m>=11?o.acc:o.s};
