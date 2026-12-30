/* My Star Notebook. Questions live in data.js (window.NB). Progress is saved on this device and in Google Sheets. */
const $=q=>document.querySelector(q),NB=window.NB;
const CFG={
 log:{id:'1FAIpQLScRjhHCUMo3T36b9P9SYX37OAPAEu1HzxAV6NNDF0deoIIJ-w',nick:45150937,pin:1757539538,stars:1736233849,fin:1254014974,key:1270935385,data:203914438},
 sync:{id:'1FAIpQLSf6D5unyXsE0S21BS_LSZrM2iuGmFffZudaSgNvRvEAw10Tvw',key:1109810411,data:1889775478,sheet:'1Dd2vuNxpIVaidFd56dwW_Nsq1mWzef-4rER-tiyKXB8',gid:1866089531}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isAr=s=>/[\u0600-\u06ff]/.test(s),allAr=s=>isAr(s)&&!/[a-z]/i.test(s);
// keep Arabic words in the right order inside English sentences
const mix=s=>esc(s).replace(/[\u0600-\u06ff\u0640][\u0600-\u06ff\s،؟]*[\u0600-\u06ff]|[\u0600-\u06ff]/g,m=>`<bdi class="ar" style="line-height:1.4;font-size:1.15em">${m}</bdi>`);
const shuf=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k){try{return JSON.parse(localStorage.getItem('msn_'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('msn_'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('msn_'+k)}catch(e){}}};
const ALL={};NB.forEach(s=>s.ch.forEach((c,ci)=>{c.id=s.id+'-'+ci;c.a.forEach(a=>{a.s=s;a.c=c;ALL[a.k]=a})}));
const BADGES=[[3,'🌱','First star'],[15,'🌟','Rising Star'],[45,'🚀','Star Explorer'],[100,'🏅','Star Hero'],[200,'🦁','Brave Learner'],[400,'👑','Star Champion'],[Object.keys(ALL).length*3,'🏆','Whole Notebook!']];
let me=null,view='home',mute=store.get('mute')||false;
/* ---------- sounds (effects only) ---------- */
let ac;function tone(f,t0,d,v=.12,type='sine'){if(mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+t0;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const sfx={tap(){tone(620,0,.09,.08)},page(){tone(300,0,.12,.05,'triangle');tone(480,.07,.12,.05,'triangle')},ok(){tone(784,0,.18);tone(1175,.1,.28)},no(){tone(260,0,.25,.08,'triangle')},star(i){tone([784,988,1319][i],i*.25,.4)}};
/* ---------- progress ---------- */
const starsOf=k=>me&&me.p[k]||0,total=()=>Object.keys(me.p).reduce((n,k)=>n+(ALL[k]?me.p[k]:0),0);
const doneIn=a=>a.filter(x=>starsOf(x.k)>1).length,acts=s=>s.ch.flatMap(c=>c.a);
const pack=()=>Object.keys(me.p).filter(k=>me.p[k]).map(k=>k+':'+me.p[k]).join('.')||'new';
function unpack(t){const o={};(String(t).match(/[a-z]\d+:[1-3]/g)||[]).forEach(x=>{const[k,v]=x.split(':');if(ALL[k])o[k]=Math.max(o[k]||0,+v)});return o}
function merge(o){for(const k in o)me.p[k]=Math.max(me.p[k]||0,o[k])}
async function keyOf(n,p){const t='arabicschoolforkids|'+n.trim().toLowerCase().replace(/\s+/g,' ')+'|'+p;const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return 'k_'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,28)}
function lookup(key){return new Promise((res,rej)=>{const cb='nb'+Date.now()+(Math.random()*1e4|0),s=document.createElement('script'),end=()=>{clearTimeout(to);delete window[cb];s.remove()};
 const to=setTimeout(()=>{end();window[cb]=()=>{};rej()},9000);
 window[cb]=r=>{end();if(!r||r.status==='error')return rej();const w=r.table&&r.table.rows||[];res(w.length?w.map(x=>x.c[0]&&x.c[0].v||'').join('.'):null)};
 s.onerror=()=>{end();rej()};
 s.src=`https://docs.google.com/spreadsheets/d/${CFG.sync.sheet}/gviz/tq?gid=${CFG.sync.gid}&headers=1&tqx=responseHandler:${cb}&tq=${encodeURIComponent(`select C where B='${key}' order by A desc limit 3`)}&_=${Date.now()}`;document.head.append(s)})}
function post(f,o){const b=new URLSearchParams();for(const k in o)b.append('entry.'+f[k],o[k]);return fetch(`https://docs.google.com/forms/d/e/${f.id}/formResponse`,{method:'POST',mode:'no-cors',body:b})}
function report(){return NB.map(s=>{const d=acts(s).filter(a=>starsOf(a.k));return d.length?`${s.n} (${d.length}): `+d.map(a=>`${a.t} ${'★'.repeat(starsOf(a.k))}`).join(', '):''}).filter(Boolean).join('\n').slice(0,9000)||'New notebook'}
let tm;function note(t){const e=$('#save');e.textContent=t;e.style.opacity=t?1:0}
function save(now){store.set('b_'+me.key,{nick:me.nick,pin:me.pin,p:me.p,wait:1});clearTimeout(tm);const who=me;tm=setTimeout(async()=>{const d=pack();note('Saving…');
 try{await Promise.all([post(CFG.sync,{key:who.key,data:d}),post(CFG.log,{nick:who.nick,pin:who.pin,stars:total(),fin:report(),key:who.key,data:d})]);store.set('b_'+who.key,{nick:who.nick,pin:who.pin,p:who.p});note('Saved ✓');setTimeout(()=>note(''),2500)}
 catch(e){note('Saved on this device. I will try again when the internet is back.')}},now?0:900)}
addEventListener('online',()=>{if(me&&(store.get('b_'+me.key)||{}).wait)save(1)});
/* ---------- opening the notebook ---------- */
const small=()=>window.top!==window&&innerWidth<560&&innerHeight<420;
function fs(){const d=document,e=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}const f=e.requestFullscreen||e.webkitRequestFullscreen;if(f){try{const p=f.call(e);p&&p.catch&&p.catch(()=>window.open(location.href,'_blank'))}catch(x){window.open(location.href,'_blank')}}else window.open(location.href,'_blank')}
function openBook(){store.set('last',{nick:me.nick,pin:me.pin});$('#cover').style.display='none';$('#book').style.display='grid';$('#msg').textContent='';buttons();go('home')}
function buttons(h){$('#lb').innerHTML=h||'<button class="big" id="go">Open my notebook</button>'}
$('#pin').oninput=e=>e.target.value=e.target.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
['#nick','#pin'].forEach(q=>$(q).addEventListener('input',()=>{if(!$('#go')){buttons();$('#msg').textContent=''}}));
let busy=false;
$('#login').onsubmit=async e=>{e.preventDefault();if(busy)return;const nick=$('#nick').value.trim().replace(/\s+/g,' '),pin=$('#pin').value,m=$('#msg');sfx.tap();
 if(nick.length<2){m.textContent='Please write your nickname.';$('#nick').focus();return}
 if(pin.length!==4){m.textContent='Your secret number needs 4 numbers.';$('#pin').focus();return}
 if(small())fs();
 busy=true;const g=$('#go');if(g)g.disabled=true;m.textContent='Looking for your notebook…';
 try{const key=await keyOf(nick,pin),loc=store.get('b_'+key);let rem=null,off=false;try{rem=await lookup(key)}catch(x){off=true}
 const b={nick,pin,key,p:{}};
 if(rem!==null||loc){me=b;if(loc)merge(loc.p);const r=unpack(rem||'');merge(r);if(loc&&loc.wait||pack()!=='new'&&Object.keys(me.p).some(k=>me.p[k]>(r[k]||0))&&!off)save(1);openBook();if(off)note('No internet: showing what this device remembers.')}
 else if(off){m.textContent='I cannot reach the notebook shelf. Please check the internet and try again.'}
 else{m.textContent=`There is no notebook for “${nick}” with this number yet.`;buttons('<button type="button" class="big" id="new">Start a new one</button><button type="button" class="plain" id="again">Try again</button>');
  $('#new').onclick=()=>{me=b;save(1);openBook();how()};$('#again').onclick=()=>{buttons();m.textContent='';$('#pin').value='';$('#pin').focus()}}
 }catch(x){m.textContent='Something went wrong. Please try again.'}
 busy=false;if($('#go'))$('#go').disabled=false};
const last=store.get('last');if(last){$('#nick').value=last.nick;$('#pin').value=last.pin}
/* ---------- pages ---------- */
function tabs(){$('#tabs').innerHTML=[['home','🏠','#5a37bd','My notebook'],...NB.map(s=>[s.id,s.ic,s.c,s.n]),['stickers','😊','#e8821e','My stickers'],['certs','📜','#b9860b','My certificates']].map(([k,i,c,n])=>`<button data-v="${k}" style="--c:${c}" class="${view===k?'on':''}" title="${esc(n)}" aria-label="${esc(n)}">${i}</button>`).join('')}
const st=n=>`<span class="st" aria-label="${n} stars">${[1,2,3].map(i=>`<i class="${n>=i?'y':''}">⭐</i>`).join('')}</span>`;
function go(v,keep){const b=$('#body'),y=b.scrollTop;view=v;tabs();$('#who').textContent=innerWidth<560?me.nick:me.nick+"'s notebook";$('#tot').textContent='⭐ '+total();const s=NB.find(x=>x.id===v),r=$('#page').style;
 r.setProperty('--c',s?s.c:'#6a45cf');r.setProperty('--c2',s?s.c2:'#4a2ba3');r.setProperty('--l',s?s.l:'#eee7ff');
 b.innerHTML=s?section(s):v==='stickers'?stickers():v==='certs'?certs():home();if(!keep){b.scrollTop=0;b.classList.remove('in');void b.offsetWidth;b.classList.add('in')}else b.scrollTop=y}
function home(){return `<div class="hero"><div class="t"><h2>What did you finish today?</h2><div>Choose a part of the website. Answer 3 questions and win your stars!</div></div><canvas data-who="pip"></canvas></div><div class="grid two">`+NB.map(s=>{const a=acts(s),d=doneIn(a);return `<button class="sec" data-v="${s.id}" style="--c:${s.c};--c2:${s.c2};--l:${s.l}"><span class="e">${s.ic}</span><b>${esc(s.n)}</b><span class="ar">${s.ar}</span><em>${d} of ${a.length} finished</em><span class="bar"><i style="width:${d/a.length*100}%"></i></span></button>`}).join('')+'</div>'}
function section(s){const a=acts(s),d=doneIn(a),full=d===a.length;return `<div class="hero"><div class="t"><h2>${s.ic} ${esc(s.n)}</h2><div class="ar">${s.ar}</div><div class="bar"><i style="width:${d/a.length*100}%"></i></div><div>${d} of ${a.length} finished${full?' <button class="big" style="font-size:15px" data-cert="'+s.id+'">🏆 Golden certificate</button>':''}</div></div><canvas data-who="${'cgw'.includes(s.id)?'fatima':'pi'.includes(s.id)?'adam':'pip'}"></canvas></div>`+
 s.ch.map(c=>{const n=doneIn(c.a);return `<h3 class="ch"><span>${esc(c.t)}</span>${n===c.a.length?`<button class="big" data-cert="${c.id}">🎓 Certificate</button>`:`<em style="font-style:normal;font-size:15px;color:var(--soft)">${n} / ${c.a.length}</em>`}<a href="${c.u}" target="_top" style="font-size:15px">Open the page</a></h3><div class="grid">`+c.a.map(x=>`<button class="act ${starsOf(x.k)>1?'done':''} ${x.lt?'lt':''}" data-a="${x.k}"><span class="e">${x.lt||x.ic}</span><span><b>${mix(x.t)}</b>${x.ar&&!x.lt?`<span class="ar">${x.ar}</span>`:''}${st(starsOf(x.k))}</span></button>`).join('')+'</div>'}).join('')}
function stickers(){const n=total(),d=Object.values(ALL).filter(a=>starsOf(a.k)>1);return `<div class="hero"><div class="t"><h2>My stickers</h2><div>You get a sticker for everything you finish.</div></div><canvas data-who="fatima"></canvas></div><h3 class="ch"><span>Star badges</span></h3><div class="stks" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">${BADGES.map(b=>`<div class="badge ${n<b[0]?'no':''}"><span>${b[1]}</span>${b[2]}<br><small>${b[0]} stars</small></div>`).join('')}</div><h3 class="ch"><span>Stickers: ${d.length}</span></h3>`+(d.length?`<div class="stks">${d.map(a=>`<div class="stk"><span ${a.lt?'style="font-family:Naskh;line-height:1.35;filter:none;color:#1a61b3"':''}>${a.lt||a.ic}</span>${esc(a.t.replace(/^(Green Oasis )?Ep \d+: /,'').replace(/^(.{6,}?): .*/,'$1'))}</div>`).join('')}</div>`:'<div class="empty">Your first sticker is waiting for you!<br>Finish something on the website, then answer its questions.</div>')}
const wonCerts=()=>[...NB.filter(s=>doneIn(acts(s))===acts(s).length).map(s=>[s.id,'🏆',s.n+' (golden)',s]),...NB.flatMap(s=>s.ch.filter(c=>doneIn(c.a)===c.a.length).map(c=>[c.id,'🎓',c.t,s]))];
function certs(){const w=wonCerts();return `<div class="hero"><div class="t"><h2>My certificates</h2><div>Finish a whole group in any section to win its certificate.</div></div><canvas data-who="adam"></canvas></div>`+(w.length?`<div class="grid">${w.map(([k,i,n,s])=>`<button class="cert" data-cert="${k}"><span>${i}</span><div>${esc(n)}<br><small style="color:var(--soft)">${esc(s.n)}</small></div></button>`).join('')}</div>`:(()=>{const c=NB.flatMap(s=>s.ch.map(c=>({c,s,left:c.a.length-doneIn(c.a)}))).sort((x,y)=>x.left-y.left).slice(0,3);return `<div class="empty">No certificates yet. Which one will be your first?<div class="row" style="margin-top:14px">${c.map(x=>`<button class="plain" data-v="${x.s.id}">${x.s.ic} ${esc(x.c.t)}: ${x.left} to go</button>`).join('')}</div></div>`})())}
/* ---------- questions ---------- */
const secW={};NB.forEach(s=>{secW[s.id]=acts(s).flatMap(a=>a.w)});const bigW=NB.find(s=>s.id==='w').ch.flatMap(c=>c.a).flatMap(a=>a.w);
function others(w,near,i,n=2){const out=[],bad=x=>x[1]===w[1]||x[0]===w[0]||(x[2]&&x[2]===w[2])||!x[i]||out.some(o=>o[i]===x[i]||o[1]===x[1]);for(const pool of[shuf(near),shuf(bigW)])for(const x of pool){if(out.length>=n)break;if(!bad(x))out.push(x)}return out}
function qWord(w,near){const k=shuf(w[2]?['pic','mean','tap']:['mean'])[0];
 if(k==='pic')return{id:w[0],q:'Which word matches the picture?',em:w[2],o:[w[0],...others(w,near,0).map(x=>x[0])],f:`${w[0]} means “${w[1]}”.`};
 if(k==='tap')return{id:w[0],q:'Which picture matches this word?',big:w[0],o:[w[2],...others(w,near,2).map(x=>x[2])],e:1,f:`${w[0]} means “${w[1]}”.`};
 return{id:w[0],q:'What does this word mean?',big:w[0],o:[w[1],...others(w,near,1).map(x=>x[1])],f:`${w[0]} means “${w[1]}”.`}}
function qLine(d,a){const oth=i=>{const o=[];for(const x of[...shuf(a.d),...shuf(acts(a.s).flatMap(y=>y===a?[]:y.d||[]))]){if(o.length>1)break;if(x[0]!==d[0]&&x[1]!==d[1]&&!o.includes(x[i]))o.push(x[i])}return o};
 return Math.random()<.5?{id:d[0],q:a.dw?'What does this mean?':'What does this sentence mean?',big:d[0],o:[d[1],...oth(1)],f:`${d[0]} = ${d[1]}`}:{id:d[0],q:'How do we say this in Arabic?',big:d[1],o:[d[0],...oth(0)],f:`${d[0]} = ${d[1]}`}}
function qLetter(a){const L=acts(a.s),ot=shuf(L.filter(x=>x!==a)).slice(0,2),w=shuf(a.w)[0],w2=shuf(a.w)[0];return[{id:'n',q:'What is the name of this letter?',big:a.lt,o:[a.t,...ot.map(x=>x.t)],f:`This is the letter ${a.t}.`},{id:'b'+w[0],q:'Which word begins with this letter?',big:a.lt,o:[w[0],...shuf(L.filter(x=>x!==a)).slice(0,2).map(x=>shuf(x.w)[0][0])],f:`${w[0]} (${w[1]} ${w[2]}) begins with ${a.lt}`},{id:'c'+w2[0],q:`Which letter does the word for “${w2[1]}” begin with?`,big:w2[0],em:w2[2],o:[a.lt,...shuf(L.filter(x=>x!==a)).slice(0,2).map(x=>x.lt)],f:`${w2[0]} begins with ${a.lt}`}]}
function three(a){if(a.lt)return shuf(qLetter(a));const used=a.used=a.used||new Set();const fresh=l=>{const n=shuf(l.filter(x=>!used.has(x.id)));return n.concat(shuf(l.filter(x=>used.has(x.id))))};
 const A=fresh(a.q.map(q=>({id:q[0]+q[3],q:q[0],o:q[1],f:q[2],big:q[3]}))),B=fresh([...a.w.map(w=>({id:w[0],w})),...(a.d||[]).map(d=>({id:d[0],d}))]);
 let pick=[...A.slice(0,B.length?2:3)];pick=pick.concat(B.slice(0,3-pick.length));if(pick.length<3)pick=pick.concat(A.slice(2,2+3-pick.length));
 if(used.size>Math.max(0,A.length+B.length-3))used.clear();pick.forEach(x=>used.add(x.id));
 return shuf(pick.map(x=>x.w?qWord(x.w,a.w.length>3?a.w:secW[a.s.id]):x.d?qLine(x.d,a):x))}
const ov=$('#ov'),card=$('#card');let back;
function show(h,s,wide){if(ov.style.display!=='flex')back=document.activeElement;for(const[k,v]of[['--c',s?s.c:'#6a45cf'],['--c2',s?s.c2:'#4a2ba3'],['--l',s?s.l:'#eee7ff']])card.style.setProperty(k,v);card.style.width=wide?'min(100%,900px)':'';card.innerHTML='<button class="ico x" data-x aria-label="Close">✕</button>'+h;card.scrollTop=0;ov.style.display='flex';const f=card.querySelector('.big,.opts button');f&&f.focus({preventScroll:true})}
function hide(){ov.style.display='none';if(me)go(view,1);back&&back.focus&&document.contains(back)&&back.focus()}
function ask(a){const n=starsOf(a.k);show(`<div style="font-size:clamp(50px,12vmin,86px);line-height:1.2" ${a.lt?'class="ar"':''}>${a.lt||a.ic}</div><h2>${mix(a.t)}</h2>${a.ar&&!a.lt?`<div class="ar" style="font-size:24px">${a.ar}</div>`:''}<p class="lead">${n===3?'You have all 3 stars here. You can play again for fun!':n===2?'You have 2 stars. Do you want to try for 3?':`Have you ${esc(a.s.v)}?`}</p><div class="row"><button class="big" data-start="${a.k}">${n?'Ask me again!':'Yes, ask me!'}</button><a class="plain" style="text-decoration:none" href="${a.c.u}" target="_top">${n?'Open the page':'Not yet, open the page'}</a></div>`,a.s)}
let Z;function start(a){Z={a,q:three(a),i:0,ok:[],mood:0};quiz()}
function quiz(){const{a,q,i}=Z,x=q[i];Z.mood=0;const o=shuf(x.o.map((t,j)=>({t,j})));Z.o=o;Z.lock=0;
 show(`<div class="dots" aria-label="Question ${i+1} of 3">${[0,1,2].map(j=>j<Z.ok.length?(Z.ok[j]?'⭐':'💛'):j===i?'🔵':'⚪').join(' ')}</div><div class="qr"><canvas data-who="pip" data-quiz="1"></canvas><div class="bub">${mix(x.q)}</div></div>${x.em?`<div class="show em">${x.em}</div>`:''}${x.big?`<div class="show ${isAr(x.big)?'ar':'ltr'}">${esc(x.big)}</div>`:''}<div class="opts ${x.e?'e3':''}">${o.map((y,j)=>`<button data-o="${j}" class="${x.e?'em':allAr(y.t)?'ar':''}">${x.e?y.t:mix2(y.t)}</button>`).join('')}</div><div class="fact" aria-live="polite"></div>`,a.s)}
const mix2=t=>allAr(t)?esc(t):mix(t);
function answer(j,b){if(Z.lock)return;Z.lock=1;const x=Z.q[Z.i],good=Z.o[j].j===0;Z.ok.push(good);Z.mood=good?1:-1;good?sfx.ok():sfx.no();if(good)burst(b,14);
 card.querySelectorAll('.opts button').forEach((e,k)=>{if(Z.o[k].j===0)e.classList.add('ok');else e.classList.add(k===j?'no':'dim')});
 card.querySelector('.dots').textContent=[0,1,2].map(k=>k<Z.ok.length?(Z.ok[k]?'⭐':'💛'):'⚪').join(' ');
 card.querySelector('.fact').innerHTML=`<b>${good?["Masha'Allah, correct!",'Yes! Well done!','Excellent!'][Math.random()*3|0]:'Good try! Look at the green answer.'}</b>${x.f?' '+mix(x.f):''}<div style="margin-top:10px"><button class="big" data-next>${Z.i<2?'Next question':'See my stars'}</button></div>`;
 const n=card.querySelector('[data-next]');n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',behavior:'smooth'})}
function finish(){const a=Z.a,n=Z.ok.filter(Boolean).length,win=n>1?n:0,old=starsOf(a.k),t0=total(),had=new Set(wonCerts().map(x=>x[0]));if(win>old){me.p[a.k]=win;save()}
 const t1=total(),bd=BADGES.find(b=>t0<b[0]&&t1>=b[0]),nc=wonCerts().filter(x=>!had.has(x[0]));Z.mood=win?1:0;
 show((win?`<div class="stars">${[1,2,3].map(i=>`<i class="${win>=i?'y':''}">⭐</i>`).join('')}</div><h2>${win===3?"Masha'Allah! 3 stars!":'Well done! 2 stars!'}</h2><p class="lead">${old<2?`You won the ${a.lt?'letter':a.ic} sticker for “${mix(a.t)}”.`:win>old?'You beat your own score!':'You still remember it. Great!'}</p>${bd?`<div class="badge" style="max-width:260px;margin:0 auto 12px"><span>${bd[1]}</span>New badge: ${bd[2]}</div>`:''}`
 :`<div class="qr"><canvas data-who="pip"></canvas></div><h2>Almost there!</h2><p class="lead">You got ${n} of 3. Go back to the page, look at it again, then come and try new questions. You can do it, in shaa Allah!</p>`)+
 `<div class="row">${nc.map(x=>`<button class="big" data-cert="${x[0]}">${x[1]} My certificate!</button>`).join('')}${win===3?'':`<button class="${nc.length?'plain':'big'}" data-start="${a.k}">Try again</button>`}<button class="${win===3&&!nc.length?'big':'plain'}" data-x>Back to my notebook</button>${win?'':`<a class="plain" style="text-decoration:none" href="${a.c.u}" target="_top">Open the page</a>`}</div>`,a.s);
 if(win){for(let i=0;i<win;i++)sfx.star(i);rain(nc.length?170:90)}$('#tot').textContent='⭐ '+t1}
function how(){show(`<h2>How to use your notebook</h2><div style="display:grid;gap:10px;margin:14px auto;max-width:520px;text-align:left;font-size:18px">${[['🎮','Play a game, watch an episode or read a book on the website.'],['📒','Open your notebook and tap what you finished.'],['❓','Answer 3 questions about it.'],['⭐','Get 2 or 3 right to win stars and a sticker.'],['🎓','Finish a whole group to win a certificate.']].map(x=>`<div style="display:flex;gap:12px;align-items:center;background:#fff;border:3px solid #eee7ff;border-radius:18px;padding:8px 14px"><span style="font-size:30px">${x[0]}</span>${x[1]}</div>`).join('')}</div><p class="lead">Your nickname: <b>${esc(me.nick)}</b><br>Your secret number: <b>${esc(me.pin)}</b><br>Write them down, and use them on any tablet, phone or computer.</p><button class="big" data-x>Let's start!</button>`)}
/* ---------- certificates ---------- */
let CK;async function cert(k){CK=k;show(`<h2>Your certificate</h2><p style="margin:6px 0"><label for="cn">Name on the certificate</label><br><input id="cn" maxlength="28" value="${esc(store.get('cn_'+me.key)||me.nick)}"></p><img id="ci" alt="Certificate"><div class="row" style="margin-top:14px"><button class="big" id="cp">🖨️ Print</button><button class="plain" id="cs">Save as a picture</button></div>`,null,1);
 $('#cn').oninput=()=>{store.set('cn_'+me.key,$('#cn').value);draw()};$('#cp').onclick=()=>{$('#pr').innerHTML='';const i=new Image;i.onload=()=>window.print();i.src=$('#ci').src;$('#pr').append(i)};
 $('#cs').onclick=()=>{const l=document.createElement('a');l.download='My-Star-Notebook-Certificate.png';l.href=$('#ci').src;l.click()};await draw();rain(80)}
async function draw(){try{await Promise.all([document.fonts.load('800 60px Baloo'),document.fonts.load('700 60px Naskh','ش')])}catch(e){}
 const s=NB.find(x=>x.id===CK),ch=NB.flatMap(x=>x.ch.map(c=>[c,x])).find(x=>x[0].id===CK),sec=s||ch[1],gold=!!s,title=s?s.n:ch[0].t,list=s?acts(s):ch[0].a,n=list.reduce((t,a)=>t+starsOf(a.k),0);
 const c=document.createElement('canvas'),W=c.width=1600,H=c.height=1131,x=c.getContext('2d');let gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#fffef8');gr.addColorStop(1,sec.l);x.fillStyle=gr;x.fillRect(0,0,W,H);
 x.lineWidth=26;x.strokeStyle=gold?'#e9ad1c':sec.c;x.strokeRect(34,34,W-68,H-68);x.lineWidth=6;x.strokeStyle=gold?'#b9820b':sec.c2;x.strokeRect(64,64,W-128,H-128);x.setLineDash([2,20]);x.lineCap='round';x.lineWidth=9;x.strokeStyle='#ffc52e';x.strokeRect(84,84,W-168,H-168);x.setLineDash([]);
 x.textAlign='center';for(const[a,b]of[[64,64],[W-64,64],[64,H-64],[W-64,H-64]]){x.beginPath();for(let i=0;i<16;i++){const r=i%2?38:54,t=i*Math.PI/8;x.lineTo(a+Math.cos(t)*r,b+Math.sin(t)*r)}x.closePath();x.fillStyle='#ffc52e';x.fill();x.lineWidth=5;x.strokeStyle='#b9820b';x.stroke()}
 const T=(t,y,size,col,ar,mw=1160)=>{x.direction=ar?'rtl':'ltr';let z=size;do{x.font=`${ar?700:800} ${z}px ${ar?'Naskh':'Baloo'}`;z-=2}while(x.measureText(t).width>mw&&z>20);x.fillStyle=col;x.fillText(t,W/2,y)};
 const im=new Image;im.crossOrigin='anonymous';im.src='logo.webp';try{await im.decode();const h=104,w=im.width*h/im.height;x.save();x.beginPath();x.roundRect(W/2-w/2,104,w,h,20);x.clip();x.drawImage(im,W/2-w/2,104,w,h);x.restore()}catch(e){}
 T(gold?'Golden Certificate':'Certificate of Achievement',300,88,sec.c2);T('شَهَادَةُ تَقْدِيرٍ',376,54,sec.c,1);T("Masha'Allah! This certificate is for",452,36,'#5b4f7d');
 T(($('#cn')&&$('#cn').value.trim())||me.nick,562,96,'#33245c',isAr(($('#cn')&&$('#cn').value)||''));x.fillStyle='#ffc52e';x.fillRect(W/2-330,588,660,7);
 T('who finished',650,36,'#5b4f7d');T(title,728,62,sec.c2);T(gold?sec.ar:sec.n,gold?800:786,gold?46:38,sec.c,gold);T(`⭐ ${n} stars`,866,48,'#a86a00');
 T(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),930,32,'#5b4f7d');T('Teacher Sara',980,40,'#33245c');T('www.arabicschoolforkids.com',1018,24,'#7a6d9c');
 const old=g;g=x;x.textAlign='start';drawAdam({x:235,y:1010,s:.78,t:1,armR:-2.4,armL:.1,smile:1});drawPip({x:W-240,y:1010,s:.78,t:1,wingL:-2.3,wingR:.1,smile:1});g=old;
 if($('#ci'))$('#ci').src=c.toDataURL('image/png')}
/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.v){sfx.page();if(ov.style.display==='flex')ov.style.display='none';go(d.v)}else if(d.a){sfx.tap();ask(ALL[d.a])}else if(d.start){sfx.tap();start(ALL[d.start])}else if(d.o)answer(+d.o,b);else if('next'in d){sfx.tap();Z.i++;Z.i<3?quiz():finish()}else if('x'in d){sfx.tap();hide()}else if(d.cert){sfx.tap();cert(d.cert)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.style.display==='flex')hide()});
$('#help').onclick=()=>{sfx.tap();how()};$('#fs').onclick=fs;
/* full screen button on the cover too */
(()=>{const c=$('#cover');if(!c||$('#fs0'))return;const st=document.createElement('style');st.textContent='#fs0{position:absolute;left:44px;top:20px;z-index:5;width:50px;height:50px;box-shadow:0 4px 0 #3d1f8c;cursor:pointer}#fs0:active{transform:translateY(3px);box-shadow:none}@media (max-width:480px){#fs0{left:36px;top:16px;width:44px;height:44px}}@media (max-height:360px){#fs0{left:auto;right:-6px;top:-2px;width:40px;height:40px}}';document.head.append(st);const b=document.createElement('button');b.type='button';b.id='fs0';b.className='ico';b.title='Full screen';b.setAttribute('aria-label','Full screen');b.textContent='⛶';b.onclick=fs;c.append(b)})();

const sn=()=>$('#snd').textContent=mute?'🔇':'🔊';sn();$('#snd').onclick=()=>{mute=!mute;store.set('mute',mute);sn();sfx.tap()};
$('#out').onclick=()=>{sfx.page();me=null;store.del('last');$('#nick').value='';$('#pin').value='';$('#book').style.display='none';$('#cover').style.display=''};
/* ---------- drawing: sky, characters, confetti ---------- */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,sky=$('#sky'),fx=$('#fx');let bits=[];
function paintSky(){const D=Math.min(devicePixelRatio||1,1.5),W=innerWidth,H=innerHeight;if(!W||!H)return;for(const c of[sky,fx]){c.width=W*D;c.height=H*D}const x=sky.getContext('2d');x.scale(D,D);let q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#6cc3f2');q.addColorStop(.6,'#c9eeff');q.addColorStop(1,'#fff3cf');x.fillStyle=q;x.fillRect(0,0,W,H);
 q=x.createRadialGradient(W*.86,H*.14,10,W*.86,H*.14,H*.4);q.addColorStop(0,'#fff6b8');q.addColorStop(.25,'#ffe98a88');q.addColorStop(1,'#ffe98a00');x.fillStyle=q;x.fillRect(0,0,W,H);
 const cl=(a,b,s)=>{x.fillStyle='#ffffffd9';x.beginPath();for(const[u,v,r]of[[-46,4,24],[-14,-12,36],[26,-4,30],[52,8,18]]){x.moveTo(a+u*s+r*s,b+v*s);x.arc(a+u*s,b+v*s,r*s,0,7)}x.fill()};cl(W*.1,H*.13,1.1);cl(W*.5,H*.07,.8);cl(W*.94,H*.36,.9);cl(W*.04,H*.5,.7);
 [[.74,'#9be07f','#6cc45a',.9],[.82,'#7bd06a','#4aa84a',2.4],[.9,'#5fbd58','#2f8f43',4]].forEach(([y,a,b,p])=>{const g2=x.createLinearGradient(0,H*(y-.06),0,H);g2.addColorStop(0,a);g2.addColorStop(1,b);x.fillStyle=g2;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W+12;i+=12)x.lineTo(i,H*y+Math.sin(i/W*5+p)*H*.035);x.lineTo(W+12,H);x.fill()});
 for(let i=0;i<46;i++){const a=hash(i)*W,b=H*(.93+hash(i+99)*.06),r=3+hash(i+7)*3;x.strokeStyle='#2b8a4e';x.lineWidth=2;x.beginPath();x.moveTo(a,b+14);x.lineTo(a,b);x.stroke();x.fillStyle=['#ff8fb4','#ffd84d','#fff','#b48cff'][i%4];for(let k=0;k<5;k++){x.beginPath();x.arc(a+Math.cos(k*1.257)*r,b+Math.sin(k*1.257)*r,r*.8,0,7);x.fill()}x.fillStyle='#ffb21f';x.beginPath();x.arc(a,b,r*.6,0,7);x.fill()}}
addEventListener('resize',paintSky);paintSky();
const SZ={pip:[330,470],adam:[300,500],fatima:[270,430]};
function chars(t){document.querySelectorAll('canvas[data-who]').forEach((c,i)=>{if(!c.offsetParent)return;const w=c.dataset.who,[W,H]=SZ[w],D=1.6*Math.min(devicePixelRatio||1,2)*(c.clientHeight||120)/H/1.6;const cw=Math.round(W*D),ch=Math.round(H*D);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cw,ch);x.scale(D,D);const o=g;g=x;
 const tt=t+i*1.7,blink=(tt%4.1)<.13?1:0,m=c.dataset.quiz&&Z?Z.mood:0,wave=Math.sin(tt*1.1)>.3;const b={x:W/2,y:H-14,s:1,t:tt,blink,mouth:0,smile:1};
 if(w==='pip')drawPip({...b,s:.92,wingL:m>0?-2.4+Math.sin(tt*14)*.3:.08,wingR:m>0?-2.4+Math.sin(tt*14)*.3:wave?-2.1+Math.sin(tt*8)*.3:.08,brow:m>0?.8:0,headTilt:m<0?.16:Math.sin(tt*.8)*.05,air:m>0?Math.abs(Math.sin(tt*7))*18:0});
 else if(w==='adam')drawAdam({...b,armL:.1,armR:wave?-2.3+Math.sin(tt*8)*.3:.1,headTilt:Math.sin(tt*.7)*.04});
 else drawFatima({...b,armL:wave?.1:-2.4+Math.sin(tt*8)*.3,armR:.1,headTilt:Math.sin(tt*.9)*.04});g=o})}
const COL=['#ffc52e','#ff7fa8','#5cc8ff','#7be07b','#a678ff','#ff9d4d'];
function burst(b,n){const r=b.getBoundingClientRect();for(let i=0;i<n;i++)bits.push({x:r.left+r.width/2,y:r.top+r.height/2,vx:(Math.random()-.5)*460,vy:-Math.random()*420-90,r:5+Math.random()*6,c:COL[i%6],a:Math.random()*6,l:1.1,s:1})}
function rain(n){if(still)return;for(let i=0;i<n;i++)bits.push({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.6,vx:(Math.random()-.5)*60,vy:120+Math.random()*190,r:5+Math.random()*7,c:COL[i%6],a:Math.random()*6,l:4.5,s:i%3===0})}
let pt=0,fr=0;function loop(ms){const t=ms/1000,dt=Math.min(.05,t-pt);pt=t;if(!still&&fr++%2===0)chars(t);if(bits.length||fx.dirty){const x=fx.getContext('2d'),D=fx.width/innerWidth;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,innerWidth,innerHeight);fx.dirty=bits.length;bits=bits.filter(p=>(p.l-=dt)>0&&p.y<innerHeight+30);for(const p of bits){p.vy+=dt*(p.s?500:40);p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*4;x.save();x.globalAlpha=Math.min(1,p.l*2);x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.beginPath();if(p.s)for(let i=0;i<10;i++){const r=i%2?p.r*.45:p.r,a=i*Math.PI/5;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}else x.rect(-p.r/2,-p.r/3,p.r,p.r*.66);x.fill();x.restore()}}requestAnimationFrame(loop)}
requestAnimationFrame(loop);if(still)setInterval(()=>chars(1),700);
