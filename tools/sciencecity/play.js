/* ================= Adam's voice ================= */
const AU=new Audio();AU.preload='auto';let vEnd=null,vTok=0,talk=0;
AU.onended=()=>{talk=0;const f=vEnd;vEnd=null;f&&f()};
function say(id,cb){vTok++;const k=vTok;vEnd=null;talk=0;if(!S.voice||!S.snd){cb&&cb('off');return}try{AU.pause();AU.src='a/'+id+'.mp3';vEnd=cb||null;const p=AU.play();talk=1;p&&p.catch(()=>{if(k===vTok){talk=0;const f=vEnd;vEnd=null;f&&f('err')}})}catch(e){talk=0;cb&&cb('err')}}
AU.onerror=()=>{talk=0;const f=vEnd;vEnd=null;f&&f('err')};
function hush(){vTok++;vEnd=null;talk=0;try{AU.pause()}catch(e){}}
const PRZ=()=>say(pick(['ok1','ok2','ok3','ok4']));
/* ================= HUD ================= */
const allDone=()=>S.les.filter(x=>x).length;
function hud(){$('#coins b').textContent=N(S.coins);if(course)return;const g=$('#goal'),n=allDone();let t;const i=SH.findIndex((s,i)=>i<13&&!chDone(i));
 if(i>=0){const j=done(i,0)?1:0;t=`الدرس التالي: ${CH[i].ls[j].n}`}else t=S.jump[13]?'أنت عالمة العلوم! 🎓':'اذهبي إلى قاعة التخرج!';
 g.querySelector('span').textContent=t;g.querySelector('i').style.width=n/26*100+'%'}
function addCoins(n){const a=S.coins;S.coins+=n;save();hud();$('#coins').classList.remove('pop');void $('#coins').offsetWidth;$('#coins').classList.add('pop');if(!cur&&!course&&pads.some(p=>p.k==='deco'&&a<p.d.cost&&S.coins>=p.d.cost))refreshPads()}
let tT;function toast(h,ms=2200){const t=$('#toast');t.innerHTML=h;t.className='on';clearTimeout(tT);tT=setTimeout(()=>t.className='',ms)}
/* ================= the lesson card ================= */
let O=null;const card=$('#card');
function hideNear(){near=null;$('#act').style.display='none'}
function act(){if(!near)return;const p=near;sfx.tap();if(p.k==='ch')p.s.hall?startCourse('jump',13):openCh(p.s);else if(p.k==='review')startReview();else buy(p)}
let ADM=null;
function openCh(s){hideNear();cur={s};mode='card';document.body.classList.add('busy');pl.bx=pl.x;pl.bz=pl.z;const p=s.w(-5,0,7.5);pl.x=p.x;pl.z=p.z;pl.y=0;pl.ry=s.ry+.35;P.g.position.set(pl.x,0,pl.z);P.g.rotation.y=pl.ry;
 if(!ADM){ADM=avatar({gender:'b',skin:1,hair:'h5',hc:0,out:'plain',oc:3,acc:'a2',pants:'#2b3f6b'});scene.add(ADM.g)}ADM.g.visible=true;const q=s.w(-2.7,0,7.5);ADM.g.position.copy(q);ADM.g.rotation.y=s.ry-.15;$('#toast').className='';chMenu()}
function leave(){hush();cur=null;O=null;if(ADM)ADM.g.visible=false;pl.x=pl.bx;pl.z=pl.bz;pl.y=0;mode='play';card.className='';document.body.classList.remove('busy');refreshPads();hud()}
const st3=n=>'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>';
const top_=(t,sub,r='')=>`<div class="top"><button class="x" id="cx" aria-label="خروج">✕</button><div class="ttl">${t}<small dir="ltr">${sub}</small></div>${r}</div>`;
function put(h,cls=''){card.innerHTML='<div class="in '+cls+'">'+h+'</div>';fitCard();const x=$('#cx');if(x)x.onclick=()=>{sfx.tap();if(O&&!O.menu&&!O.buy&&!O.rev&&cur){hush();chMenu()}else if(O&&(O.buy||O.rev)&&!cur){hush();closeBuy()}else leave()}}
function chMenu(){const s=cur.s,i=s.i,c=CH[i];O={menu:1};const d=chDone(i);
 const L=c.ls.map((l,j)=>{const o=j===0||done(i,0);return`<button class="lb ${done(i,j)?'dn':o?'nw':'lk'}" data-l="${j}"><b>${o?done(i,j)?'✓':N(j+1):'🔒'}</b><span>${l.n}<small dir="ltr">${l.e}</small></span><em class="st">${st3(S.les[i*2+j]||0)}</em></button>`}).join('');
 put(top_(`${c.ic} ${c.n}`,c.e)+`<div class="lbs">${L}</div><div class="gm"><button data-g="hunt" class="${d?'':'lk'}"><i>🧺</i>جمع العينات<small>${d?S.hunt[i]?'أحسنت! العبي مرة أخرى':'امسكي الجواب الصحيح':'أكملي الدرسين أولا'}</small></button><button data-g="jump" class="${d?'':'lk'}"><i>🏃‍♀️</i>تحدي القفز<small>${d?S.jump[i]?'حصلت على النجمة الذهبية ⭐':'اربحي النجمة الذهبية':'أكملي الدرسين أولا'}</small></button></div>`);
 card.className='on';card.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const j=+b.dataset.l;if(j&&!done(i,0)){sfx.no();toast('أكملي الدرس الأول أولا');return}sfx.tap();startLesson(i,j)});
 card.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(!d){sfx.no();toast('أكملي الدرسين أولا');return}sfx.tap();const k=b.dataset.g;leave();startCourse(k,i)})}
function startLesson(i,j){O={ci:i,li:j,L:CH[i].ls[j],pi:0,qi:-1,first:0,tot:0,old:done(i,j)};showPart()}
const bar=()=>{const n=O.L.p.length;return`<div class="pb">${O.L.p.map((p,k)=>`<i class="${k<O.pi?'d':k===O.pi?'n':''}"></i>`).join('')}</div>`};
function visual(v){const k=v[0],a=v.slice(1);if(a.length===1&&k!=='c')return`<div class="vs one">${a.map(x=>`<div class="vi">${pic(x[0],'xl')}</div>`).join('')}</div>`;
 const sep=k==='r'?'':k==='u'?'<b class="ar">←</b>':'<b class="ar">←</b>';
 return`<div class="vs n${a.length}">${a.map((x,n)=>`<div class="vi" style="animation-delay:${n*.35}s">${pic(x[0])}<span>${x[1]||''}</span></div>`).join(sep)}${k==='c'?'<b class="ar lp">↺</b>':''}</div>`}
function showPart(){const p=O.L.p[O.pi];O.qi=-1;O.q=null;let ready=!!O.old;
 put(top_(O.L.n,O.L.e,`<button class="sp" id="sp" aria-label="استمعي مرة أخرى">🔊</button>`)+bar()+visual(p.v)+`<div class="say">${p.t}</div><button class="big ${ready?'':'wait'}" id="nx">${ready?'إلى السؤال <small>Next</small>':'استمعي إلى آدم… <small>Listen first</small>'}</button>`,'part');
 const go=()=>{if(ready||!O||O.qi!==-1||O.L.p[O.pi]!==p)return;ready=true;const b=$('#nx');if(b){b.className='big';b.innerHTML='إلى السؤال <small>Next</small>';sfx.tap()}};
 const est=p.t.length*(TEST?1:75);const tok=setTimeout(go,Math.max(est,TEST?30:4000)+6000);
 say('p'+p.id,r=>{if(r)setTimeout(go,TEST?30:Math.min(9000,est*.7));else{clearTimeout(tok);go()}});
 $('#sp').onclick=()=>say('p'+p.id,go);$('#nx').onclick=()=>{if(!ready){sfx.no();return}clearTimeout(tok);sfx.tap();O.qi=0;showQ(p.q[0])}}
/* ---------- questions ---------- */
const EXTRA='بتسرملنكقعد';
const letters=q=>q.a.replace(/ /g,'').split('');
function showQ(q){O.q=q;O.miss=0;O.end=0;O.hint='';hush();
 if(q.k==='w'){const a=letters(q),ex=shuf(EXTRA.split('').filter(c=>!a.includes(c))).slice(0,a.length>8?2:3);O.t=shuf(a.concat(ex)).map(c=>({c,u:0}));O.v=a.map(()=>-1);O.ok=a.map(()=>0)}
 if(q.k==='n')O.val='';
 if(q.k==='c')O.o=shuf(q.o).map(t=>({t,x:0}));
 if(q.k==='s'){O.it=shuf(q.o.flatMap(([b,l],i)=>l.map(t=>({t,b:i,m:0}))));O.bk=q.o.map(()=>[])}
 if(q.k==='o'){do O.o=shuf(q.o);while(O.o.every((x,i)=>x===q.o[i]));O.d=[];O.sm=0}
 if(q.k==='m'){O.l=shuf(q.o.map((x,i)=>i));O.r=shuf(q.o.map((x,i)=>i));O.sel=-1;O.mt=q.o.map(()=>0)}
 drawQ();card.className='on';say('q'+q.id)}
function body(q){let h='';
 if(q.k==='w'){h+=`<div class="slots">${O.v.map((v,i)=>`<button data-sl="${i}" class="${O.ok[i]?'g':v>=0?'f':''}">${v>=0?O.t[v].c:''}</button>`).join('')}</div>`;if(!O.end)h+=`<div class="tiles">${O.t.map((t,i)=>`<button data-t="${i}" ${t.u?'disabled':''}>${t.c}</button>`).join('')}</div><div class="two"><button class="big del" id="bk">⌫</button><button class="big okb" id="ck">✓</button></div>`}
 if(q.k==='n'){h+=`<div class="wordb">${O.val===''?'<i>اكتبي العدد</i>':N(O.val)}</div>`;if(!O.end)h+=`<div class="np" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}">${N(d)}</button>`).join('')}<button data-d="b" class="del">⌫</button><button data-d="0">${N(0)}</button><button data-d="ok" class="okb">✓</button></div>`}
 if(q.k==='c')h+=`<div class="ops">${O.o.map((o,i)=>`<button data-o="${i}" class="${o.x?'x_':''} ${O.end&&o.t===q.o[0]?'g':''}" ${o.x||O.end?'disabled':''}>${o.t}</button>`).join('')}</div>`;
 if(q.k==='s'){const it=O.it[0];h+=it?`<div class="cur">${it.t}<small>بقي ${N(O.it.length)}</small></div>`:'';h+=`<div class="bins b${q.o.length}">${q.o.map(([b],i)=>`<button data-b="${i}" class="bn${i}" ${O.end?'disabled':''}><b>${b}</b>${O.bk[i].map(t=>`<span>${t}</span>`).join('')}</button>`).join('')}</div>`}
 if(q.k==='o'){h+=`<ol class="ord">${q.o.map((_,i)=>`<li class="${O.d[i]?'g':i===O.d.length?'now':''}"><b>${N(i+1)}</b>${O.d[i]||''}</li>`).join('')}</ol>`;if(!O.end)h+=`<div class="ops tw">${O.o.filter(t=>!O.d.includes(t)).map(t=>`<button data-r="${t}" class="${O.hl===t?'hl':''}">${t}</button>`).join('')}</div>`}
 if(q.k==='m')h+=`<div class="mt"><div>${O.l.map(i=>`<button data-ml="${i}" class="${O.mt[i]?'g c'+i:O.sel===i?'sel':''}" ${O.mt[i]?'disabled':''}>${q.o[i][0]}</button>`).join('')}</div><div>${O.r.map(i=>`<button data-mr="${i}" class="${O.mt[i]?'g c'+i:''}" ${O.mt[i]?'disabled':''}>${q.o[i][1][0]==='@'?pic(q.o[i][1]):q.o[i][1]}</button>`).join('')}</div></div>`;
 return h}
const HOW={w:'رتبي الحروف لتكوني الكلمة',n:'اكتبي العدد',c:'اختاري الجواب الصحيح',s:'اضغطي على الصندوق المناسب لكل كلمة',o:'اضغطي على الخطوات بالترتيب',m:'اضغطي على كلمة، ثم على ما يناسبها'};
function drawQ(){const q=O.q;let h=O.rev?top_('بيت المراجعة',"Review",`<div class="cn">${N(O.ri+1)} / ${N(O.rl.length)}</div>`):top_(O.L.n,O.L.e,`<button class="sp" id="sp" aria-label="استمعي إلى السؤال">🔊</button>`)+bar();
 h+=`<div class="say qq">${q.q}</div>`+body(q);
 if(O.end)h+=`<div class="res ${O.end}"><b>${O.msg}</b>${O.pay?` <span><em class="co"></em> +${N(O.pay)}</span>`:''}${q.en?`<div class="en" dir="ltr">${q.a} = ${q.en}</div>`:''}</div><button class="big" id="nx">التالي <small>Next</small></button>`;
 else h+=`<div class="hint">${O.hint?'💡 '+O.hint:HOW[q.k]}</div>`+(O.miss&&!O.rev?`<button class="again" id="ag">📖 أعيدي الشرح</button>`:'');
 put(h,'q');const on=(a,f)=>card.querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=()=>f(b.dataset[a]));
 const sp=$('#sp');if(sp)sp.onclick=()=>say('q'+q.id);const ag=$('#ag');if(ag)ag.onclick=()=>{say('p'+O.L.p[O.pi].id);O.hint=O.L.p[O.pi].t;drawQ()};
 on('t',tile);on('d',digit);on('o',choose);on('b',bin);on('r',step_);on('ml',i=>{O.sel=+i;sfx.tap();drawQ()});on('mr',match_);on('sl',i=>{i=+i;if(O.end||O.ok[i]||O.v[i]<0)return;O.t[O.v[i]].u=0;O.v[i]=-1;sfx.tap();drawQ()});
 const ck=$('#ck');if(ck)ck.onclick=checkW;const bk=$('#bk');if(bk)bk.onclick=back;const nx=$('#nx');if(nx)nx.onclick=()=>{sfx.tap();nextQ()}}
function shake(){card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake')}
function wrong(h1,h2){O.miss++;sfx.no();say(O.miss>1?'no2':'no1');P.set('sad');setTimeout(()=>P&&P.set('smile'),1400);O.hint=O.miss===1?h1:h2;if(O.miss>=3)return true;drawQ();shake();return false}
function win(shown){const q=O.q;O.end=shown?'so':'good';const f=O.miss===0;O.msg=shown?'هذا هو الجواب الصحيح':f?pick(['ممتازة يا فاطمة!','أحسنت!','رائع!','جواب صحيح!']):'أحسنت! لم تستسلمي';O.pay=shown?0:f?(O.old?2:5):O.miss===1?(O.old?1:3):1;
 const ci=O.rev?+q.id.slice(0,2):O.ci,z=S.sk[ci];z.n++;if(f)z.f++;if(!O.rev){O.tot++;if(f)O.first++}
 const k=S.bad.indexOf(q.id);if(!f&&k<0)S.bad.push(q.id);if(f&&k>=0)S.bad.splice(k,1);if(S.bad.length>60)S.bad.shift();S.ans++;save();
 if(O.pay){addCoins(O.pay);sfx.coin()}if(shown)say('shown');else{sfx.ok();P.hop=.6;P.set('happy');setTimeout(()=>P&&P.set('smile'),1500);if(ADM)ADM.wave=1;if(cur)burst(cur.s.w(-2,3.5,5),CONF,f?22:10,8,.8);PRZ()}drawQ()}
function tile(i){i=+i;if(O.end||O.t[i].u)return;const j=O.v.findIndex((v,k)=>v<0&&!O.ok[k]);if(j<0)return;O.v[j]=i;O.t[i].u=1;sfx.tap();drawQ()}
function back(){if(O.end)return;for(let j=O.v.length-1;j>=0;j--)if(!O.ok[j]&&O.v[j]>=0){O.t[O.v[j]].u=0;O.v[j]=-1;break}sfx.tap();drawQ()}
function fillW(){const a=letters(O.q);O.t.forEach(t=>t.u=0);a.forEach((c,j)=>{const i=O.t.findIndex(t=>!t.u&&t.c===c);O.t[i].u=1;O.v[j]=i;O.ok[j]=1})}
function checkW(){if(O.end)return;const a=letters(O.q);if(O.v.some(v=>v<0)){O.hint='املئي كل المربعات أولا';sfx.no();drawQ();return shake()}
 if(a.every((c,j)=>O.t[O.v[j]].c===c)){O.ok=O.ok.map(()=>1);return win()}
 a.forEach((c,j)=>{if(O.t[O.v[j]].c===c)O.ok[j]=1});O.v.forEach((v,j)=>{if(!O.ok[j]){O.t[v].u=0;O.v[j]=-1}});
 if(wrong('الحروف الخضراء في مكانها الصحيح. أكملي الباقي',`الكلمة تبدأ بـ «${O.q.a.slice(0,Math.min(4,Math.ceil(a.length/2)))}»`)){fillW();win(1)}}
function digit(d){if(O.end)return;if(d==='b')O.val=O.val.slice(0,-1);else if(d==='ok'){if(O.val==='')return;if(+O.val===+O.q.a)return win();O.val='';if(wrong('فكري في الشرح، ثم حاولي',`الجواب بين ${N(Math.max(0,+O.q.a-2))} و ${N(+O.q.a+2)}`)){O.val=O.q.a;win(1)}return}else if(O.val.length<4)O.val=(O.val==='0'?'':O.val)+d;sfx.tap();drawQ()}
function choose(i){const o=O.o[+i];if(O.end||o.x)return;if(o.t===O.q.o[0])return win();o.x=1;if(O.o.filter(x=>!x.x).length===1){O.miss=2;wrong('','');return win(1)}wrong('بقي جوابان. فكري جيدا','')}
function bin(i){i=+i;const it=O.it[0];if(O.end||!it)return;if(it.b===i){O.bk[i].push(it.t);O.it.shift();if(!O.it.length)return O.miss>=3?win(1):win();sfx.ok();return drawQ()}
 it.m++;O.miss++;sfx.no();if(it.m>1||O.q.o.length===2){O.hint=`«${it.t}» مكانها: ${O.q.o[it.b][0]}`;}else O.hint=`«${it.t}» ليست هنا. جربي صندوقا آخر`;drawQ();shake()}
function step_(t){if(O.end)return;if(t===O.q.o[O.d.length]){O.d.push(t);O.sm=0;O.hl='';if(O.d.length===O.q.o.length-1)O.d.push(O.q.o[O.d.length]);if(O.d.length===O.q.o.length)return O.miss>=3?win(1):win();sfx.ok();return drawQ()}
 O.miss++;O.sm++;sfx.no();if(O.sm>1){O.hl=O.q.o[O.d.length];O.hint='انظري إلى الخطوة الصفراء'}else O.hint=O.d.length?`ماذا يأتي بعد: ${O.d[O.d.length-1]}؟`:'ما الذي يحدث أولا؟';drawQ();shake()}
function match_(i){i=+i;if(O.end)return;if(O.sel<0){sfx.no();O.hint='اختاري أولا كلمة من اليمين';drawQ();return}
 if(O.sel===i||O.q.o[O.sel][1]===O.q.o[i][1]){O.mt[O.sel]=1;O.sel=-1;const l=O.mt.map((x,k)=>x?-1:k).filter(k=>k>=0);if(l.length===1)O.mt[l[0]]=1;if(O.mt.every(x=>x))return O.miss>=3?win(1):win();sfx.ok();return drawQ()}
 O.miss++;sfx.no();O.hint=`هذا لا يناسب «${O.q.o[O.sel][0]}». حاولي مرة أخرى`;drawQ();shake()}
function nextQ(){hush();if(O.rev){O.ri++;if(O.ri<O.rl.length)return showQ(O.rl[O.ri]);toast('🏅 أحسنت! انتهت المراجعة',2600);sfx.win();addCoins(10);return closeBuy()}
 const p=O.L.p[O.pi];if(++O.qi<p.q.length)return showQ(p.q[O.qi]);if(++O.pi<O.L.p.length)return showPart();endLesson()}
function endLesson(){const{ci,li}=O,k=ci*2+li,r=O.first/O.tot,st=r>=.8?3:r>=.5?2:1,was=S.les[k]||0,wasCh=chDone(ci);S.les[k]=Math.max(was,st);const pay=was?5:20;addCoins(pay);save();sfx.win();const s=cur.s;
 put(top_(O.L.n,O.L.e)+`<div class="fin"><div class="cs">${st3(st)}</div><h2>مبارك! أكملت الدرس</h2><p>الصحيح من أول مرة: ${N(O.first)} من ${N(O.tot)}</p><p><em class="co"></em> +${N(pay)}</p></div><button class="big" id="nx">${!was?'انظري ماذا بنيت!':'متابعة'} <small>Continue</small></button>`);
 say('done');P.hop=1.2;burst(s.w(0,6,2),CONF,50,12);const nw=!was;if(nw)drawShop(s,li+1);
 $('#nx').onclick=()=>{sfx.tap();hush();if(!wasCh&&chDone(ci)&&nw){leave();const t=SH[ci===12?13:ci+1];drawShop(t,3);refreshPads();toast(`🎉 فتحت: ${t.n}!`,3600);say('open');checkCert()}else if(nw){card.className='';O={menu:1};setTimeout(()=>{if(cur)chMenu()},TEST?10:2600)}else chMenu();checkCert()}}
/* review house */
function startReview(){const all={};CH.forEach((c,i)=>c.ls.forEach((l,j)=>l.p.forEach(p=>p.q.forEach(q=>{all[q.id]=q;q.dn=done(i,j)}))));let l=shuf(S.bad.filter(i=>all[i])).slice(0,8).map(i=>all[i]);if(l.length<8)l=l.concat(shuf(Object.values(all).filter(q=>q.dn&&!l.includes(q))).slice(0,8-l.length));
 if(!l.length){toast('أكملي درسا أولا، ثم عودي للمراجعة');return}hideNear();mode='card';document.body.classList.add('busy');O={rev:1,rl:l,ri:0,old:1};showQ(l[0])}
function closeBuy(){O=null;card.className='';mode='play';document.body.classList.remove('busy');refreshPads();hud()}
function fitCard(){const c=card.firstChild;if(!c)return;c.style.zoom=1;const H=card.clientHeight-parseFloat(getComputedStyle(card).paddingTop)*2;if(!H)return;const pt=document.body.classList.contains('port'),mx=innerHeight*(pt?.72:1)-(pt?34:document.body.classList.contains('short')?34:112);let z=1;for(let i=0;i<24&&c.getBoundingClientRect().height>mx&&z>.42;i++){z-=.03;c.style.zoom=z}}
addEventListener('resize',()=>{if(mode==='card')setTimeout(fitCard,50)});
function cardKey(e){const k=e.key;if(k==='Escape'){$('#cx')&&$('#cx').click();return}if(!O)return;if(k==='Enter'){e.preventDefault();const b=$('#nx')||$('#ck');if(b)b.click();else if(O.q&&O.q.k==='n')digit('ok');return}if(!O.q||O.end)return;
 if(O.q.k==='n'){const d=/^[0-9]$/.test(k)?k:AR.includes(k)&&k.length===1?String(AR.indexOf(k)):k==='Backspace'?'b':null;if(d!==null){e.preventDefault();digit(d)}}
 if(O.q.k==='w'){if(k==='Backspace'){e.preventDefault();back()}else{const i=O.t.findIndex(t=>!t.u&&t.c===k);if(i>=0)tile(i)}}
 if(O.q.k==='c'&&/^[1-3]$/.test(k)&&O.o[k-1])choose(k-1)}
/* buying */
function buy(p){const d=p.d;if(S.coins<d.cost){sfx.no();toast(`تحتاجين إلى ${C(d.cost-S.coins,DIN)} أخرى. أكملي الدروس!`);return}hideNear();S.coins-=d.cost;S.deco.push(p.i);save();drawDeco(p.i,1);pl.z+=6;refreshPads();hud();sfx.build();setTimeout(()=>{sfx.win();burst(new T.Vector3(p.x,5,p.z),CONF,50,13)},1900);toast(`🎉 مبارك! ${d.n} في مدينتك الآن`,3400)}
