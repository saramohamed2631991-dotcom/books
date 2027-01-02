/* Play together: lets 2 to 4 players share one of Fatima's block-world games.
   Loaded before the game code (MP.load / MP.dump guard each player's own saved game), started after it (MP.start).
   Only positions, looks, coins and ready-made phrases are sent, encrypted with the room number. No typing to others, no voice, no names typed. */
(function(){'use strict';
const PATH=location.pathname.replace(/index\.html$/,''),SK_='together:'+PATH;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ss={get(){try{return JSON.parse(sessionStorage.getItem(SK_)||'null')}catch(e){return null}},set(v){try{v?sessionStorage.setItem(SK_,JSON.stringify(v)):sessionStorage.removeItem(SK_);return true}catch(e){return false}}};
const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
const qs=new URLSearchParams(location.search);
/* what belongs to the shared world: lists and maps any player can add to; "one" keys only follow the host */
const WORLD={'fatima-shop-empire-v1':{arr:{shops:8,deco:4},map:[],one:['cert']},'fatima-fun-park-v1':{arr:{shops:8,deco:4},map:[],one:['cert']},
 'fatima-word-islands-v1':{arr:{isl:8},map:['items'],one:['cert']},'fatima-reading-worlds-v1':{arr:{isl:12},map:['items'],one:['cert']},
 'fatima-science-city-v1':{arr:{deco:9},map:[],one:['cert','les','jump','hunt']}};
let K=null,bk=null,earned=0,sess=ss.get(),role=sess?sess.role:null;
const clone=o=>JSON.parse(JSON.stringify(o));
const keysOf=()=>['coins',...Object.keys(K.arr),...K.map,...K.one];
const int=(v,a,b)=>{v=Math.round(+v);return v>=a&&v<=b?v:a};
function cleanW(w){const o={coins:Math.max(0,Math.round(+w.coins)||0)};
 for(const k in K.arr)o[k]=[...new Set((Array.isArray(w[k])?w[k]:[]).map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<K.arr[k]))];
 const map=m=>{const r={};if(m&&typeof m==='object')for(const q of Object.keys(m).slice(0,200))if(/^[\w-]{1,12}$/.test(q)&&+m[q])r[q]=+m[q];return r};
 for(const k of K.map)o[k]=map(w[k]);
 for(const k of K.one)o[k]=Array.isArray(w[k])?w[k].slice(0,60).map(n=>+n||0):map(w[k]);return o}
const MP=window.MP={
 load(S,key){K=WORLD[key];if(!K)return;if(role==='guest'&&sess.world){bk={};keysOf().forEach(k=>bk[k]=clone(S[k]));Object.assign(S,cleanW(sess.world))}},
 /* a guest's own world is never overwritten; the coins she earns are added to it as a gift */
 dump(S){return JSON.stringify(role==='guest'&&bk?Object.assign({},S,bk,{coins:bk.coins+earned}):S)},
 start(){if(K)try{start()}catch(e){console.error('together',e)}}};

/* ---------- a tiny MQTT client (public relay servers, works behind any home router) ---------- */
const HOSTS=window.TOGETHER_HOSTS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const u8=s=>new TextEncoder().encode(s),str=s=>{const b=u8(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,b)=>{const L=[];let n=b.length;do{let d=n%128;n=n>>7;if(n)d|=128;L.push(d)}while(n);const o=new Uint8Array(1+L.length+b.length);o[0]=h;o.set(L,1);o.set(b,1+L.length);return o};
class Link{constructor(u,topic,cb){Object.assign(this,{u,topic,cb,up:0,wait:1200,dead:0});this.open()}
 open(){if(this.dead)return;let w;this.up=0;this.buf=new Uint8Array(0);try{w=this.w=new WebSocket(this.u,'mqtt')}catch(e){return this.again()}w.binaryType='arraybuffer';const t=setTimeout(()=>w.close(),12000);
  w.onopen=()=>w.send(pkt(16,[...str('MQTT'),4,2,0,40,...str('fg'+rid())]));
  w.onmessage=e=>{const d=new Uint8Array(e.data),n=new Uint8Array(this.buf.length+d.length);n.set(this.buf);n.set(d,this.buf.length);this.buf=n;this.seen=Date.now();this.read(t)};
  w.onclose=()=>{clearTimeout(t);clearInterval(this.pi);if(this.w===w){this.up=0;this.again()}};w.onerror=()=>{}}
 again(){if(this.dead)return;setTimeout(()=>this.open(),this.wait);this.wait=Math.min(10000,this.wait*1.6)}
 read(t){for(;;){const b=this.buf;if(b.length<2)return;let n=0,m=1,i=1,d;do{if(i>=b.length)return;d=b[i++];n+=(d&127)*m;m*=128}while(d&128);if(n>60000)return this.w.close();if(b.length<i+n)return;const p=b.slice(i,i+n),h=b[0]>>4;this.buf=b.slice(i+n);
  if(h===2){if(p[1])return this.w.close();this.w.send(pkt(130,[0,1,...str(this.topic),0]))}
  else if(h===9){clearTimeout(t);this.up=1;this.wait=1200;this.pi=setInterval(()=>{if(Date.now()-this.seen>50000)return this.w.close();try{this.w.send(new Uint8Array([192,0]))}catch(e){}},15000)}
  else if(h===3){const q=(p[0]<<8|p[1])+2;this.cb(p.slice(q),this)}}}
 send(data){if(!this.up||this.w.readyState!==1||this.w.bufferedAmount>60000)return;const t=str(this.topic),b=new Uint8Array(t.length+data.length);b.set(t);b.set(data,t.length);this.w.send(pkt(48,b))}
 close(){this.dead=1;this.up=0;try{this.w.close()}catch(e){}}}

/* ---------- the room ---------- */
const me=ls.get('together-me')||{id:rid(),nm:-1};ls.set('together-me',me);
const SID=rid(),NM=['فاطمة','ماما','بابا','أخت فاطمة','صديقة فاطمة'];
const SAY=[['👋','السلام عليكم!'],['👏','أحسنت!'],['🏃‍♀️','تعالي معي!'],['💜','جزاك الله خيرا!'],['🛍️','هيا نفتح شيئا جديدا!'],['🏁','هيا نتسابق!'],['😄','هههه!'],['👍','حسنا!'],['⏳','انتظريني!'],['🌟','ما شاء الله!']];
let links=[],act_=new Map(),key=null,code='',seq=0,sid=SID,F=new Map(),pend=new Map(),joining=null,hostSid='',hostSeen=0,lost=0;
let last=0,cum=0,ack=0,applied={},posT=0,stT=0,lastPos='',lastSt='',race=null,inv=null,busyRx=Promise.resolve();
const nm=i=>NM[i]||NM[4],live=()=>role&&F.size>0;
async function openRoom(c){closeLinks();code=c;const seed=u8('fatima-together|'+PATH+'|'+c);
 const km=await crypto.subtle.importKey('raw',seed,'PBKDF2',false,['deriveBits']);const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u8('arabicschoolforkids'),iterations:150000},km,384));
 key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);const topic='fbw/'+Array.from(bits.slice(32),b=>b.toString(16).padStart(2,'0')).join('');
 links=HOSTS.map(u=>new Link(u,topic,(d,l)=>{busyRx=busyRx.then(()=>rx(d,l)).catch(()=>{})}))}
function closeLinks(){links.forEach(l=>l.close());links=[];act_.clear()}
let txQ=Promise.resolve();
function tx(o){if(!key)return;o.f=me.id;o.s=sid;o.q=++seq;const body=u8(JSON.stringify(o)),iv=crypto.getRandomValues(new Uint8Array(12)),k=key;
 txQ=txQ.then(async()=>{const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,body)),d=new Uint8Array(12+c.length);d.set(iv);d.set(c,12);const now=Date.now(),on=links.filter(l=>l.up&&now-(act_.get(l)||0)<12000);(on.length?on:links).forEach(l=>l.send(d))}).catch(()=>{});return txQ}
const seqs={};
async function rx(d,l){if(d.length<30||d.length>20000)return;let o;try{o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},key,d.slice(12))))}catch(e){return}
 if(o.f===me.id&&o.s===sid)return;if(typeof o.f!=='string'||!/^[0-9a-f]{16}$/.test(o.f)||!/^[0-9a-f]{16}$/.test(o.s))return;act_.set(l,Date.now());if(o.q<=(seqs[o.s]||0))return;seqs[o.s]=o.q;
 if(role==='host'&&F.size>1)links.forEach(x=>{if(x!==l&&act_.has(x))x.send(d)});
 handle(o)}
const friends=()=>ls.get('together-ok')||[];
function handle(o){const h=role==='host';
 if(o.t==='j'&&h){const ok=friends().includes(o.f);if(ok)return admit(o);if(pend.get(o.f)==='no')return tx({t:'n',to:o.f});if(F.size>=3)return tx({t:'n',to:o.f,full:1});if(!pend.has(o.f)){pend.set(o.f,o);askIn(o)}tx({t:'w',to:o.f,nm:me.nm});return}
 if(joining&&o.to===me.id){if(o.t==='w'){joining.seen=1;jmsg(`${nm(o.nm)} ترى طلبك الآن… اطلبي منها أن تضغط «نعم»`);return}if(o.t==='n'){const t=o.full?'العالم ممتلئ الآن':'لم يقبل الطلب هذه المرة';stopJoin();jmsg(t,1);return}
  if(o.t==='y'&&o.w){const ok=ss.set({role:'guest',code,host:o.f,hn:int(o.nm,0,4),world:cleanW(o.w)});if(!ok){stopJoin();jmsg('هذا المتصفح لا يسمح بالحفظ. افتحي اللعبة من الرابط مباشرة',1);return}tx({t:'b'});save();reload();return}}
 if(!role)return;
 if(h&&!friends().includes(o.f))return;if(!h&&o.t==='s'&&o.w&&o.f!==sess.host)return;
 if(o.t==='b'){drop_(o.f,1);return}
 if(o.t==='cl'&&!h&&o.f===sess.host){banner('أغلقت صاحبة العالم اللعب المشترك.',[['العودة إلى عالمي',leave_]]);return}
 if(o.t==='s'||o.t==='p'){const f=friend(o.f);f.t=Date.now();if(f.s!==o.s){f.s=o.s;f.tx=undefined}if(o.p)pos_(f,o.p);if(o.t==='s')state_(f,o);return}
 const f=F.get(o.f);if(!f)return;
 if(o.t==='e'){const s=SAY[int(o.k,0,SAY.length-1)];bubble(f,s);return}
 raceMsg(o,f)}
function friend(id){let f=F.get(id);if(!f){f={id,nm:3,look:null,e:0,x:0,y:0,z:0,ry:0,sp:0,m:0};F.set(id,f);stT=0}return f}
function admit(o){const l=friends();if(!l.includes(o.f)){l.push(o.f);ls.set('together-ok',l.slice(-12))}pend.delete(o.f);tx({t:'y',to:o.f,nm:me.nm,w:world()})}
const world=()=>{const w={};keysOf().forEach(k=>w[k]=S[k]);return w};
function askIn(o){sfx.win();banner(`<b>${nm(int(o.nm,0,4))}</b> تريد اللعب معك. هل تعرفينها؟`,[['نعم، أهلا بها',()=>admit(o)],['لا',()=>{pend.set(o.f,'no');tx({t:'n',to:o.f});setTimeout(()=>pend.delete(o.f),60000)}]],60,()=>pend.delete(o.f))}
function pos_(f,p){if(!Array.isArray(p))return;const n=p.map(v=>+v||0);f.tx=n[0]/100;f.ty=n[1]/100;f.tz=n[2]/100;f.try=n[3]/100;f.tsp=Math.min(20,Math.abs(n[4]/10));f.air=n[5]?1:0;f.m=n[6];f.cn=n[7];f.ct=n[8];f.rs=n[9]}
function myPos(){const c=typeof course!=='undefined'&&course,n=c?(c.hunt?c.n:c.n):0,m=c?3:mode==='play'?0:mode==='card'?1:2;return[pl.x*100,pl.y*100,pl.z*100,pl.ry*100,mode==='play'?pl.sp*10:0,pl.air?1:0,m,Math.max(0,n),c?(c.hunt?c.rs.length:c.tot||(typeof CN!=='undefined'?CN:10)):0,race&&race.on?race.seed:0].map(Math.round)}
function state_(f,o){const first=!f.look;f.nm=int(o.nm,0,4);const L=JSON.stringify(o.look||{}).slice(0,400);if(L!==f.lk){f.lk=L;f.look=lookOf(o.look);kill(f)}
 if(first){sfx.win();say_(`${nm(f.nm)} معك الآن في اللعبة! 🎉`)}
 const e=Math.max(0,+o.e||0);if(e>f.e&&f.av&&f.av.g.visible&&!first)burst(new T.Vector3(f.x,f.y+3.6,f.z),['#ffd34d','#ffb42e'],Math.min(12,e-f.e),6,.7);f.e=e;
 if(role==='host'){const c=Math.round(+o.c)||0,d=o.h===SID?c-(applied[o.s]||0):0;if(d){applied[o.s]=c;S.coins=Math.max(0,S.coins+d);last=S.coins;coinsUp();stT=0}if(o.a)adds(o.a,f);save()}
 else if(o.w){const now=Date.now();hostSeen=now;if(hostSid!==o.s){if(hostSid){cum-=ack;sid=rid();ack=0}hostSid=o.s}else if(o.k&&o.k[sid]!==undefined)ack=+o.k[sid];
  tick();const w=cleanW(o.w);adds(w,f);for(const k of K.one)if(k!=='cert')follow(k,w[k]);S.cert=w.cert;const c=Math.max(0,w.coins+cum-ack);if(c!==S.coins){S.coins=c;coinsUp()}last=S.coins;save()}
 chips()}
/* things another player built */
function adds(a,f){let t='',n=0;const V=(k,i)=>{n++;
  if(k==='shops'){S.shops.push(i);drawShop(SH[i],1);if(typeof customer==='function'){customer(SH[i]);SH[i].cust.g.position.copy(SH[i].w(3.4,0,6));SH[i].cust.g.rotation.y=SH[i].ry+Math.PI}else idle(SH[i]);t=SH[i].n}
  else if(k==='deco'){S.deco.push(i);drawDeco(i,1);t=DE[i].n;if(Math.abs(pl.z-DE[i].z)<7&&Math.abs(pl.x)<9&&mode==='play'&&!course)pl.z=DE[i].z+8}
  else if(k==='isl'){S.isl.push(i);drawIsland(IS[i],1);addFriend(IS[i]);setTimeout(coinField,2500);t=IS[i].n}
  else{const[q,j]=i.split('-').map(Number);if(!ITEMS[q]||!ITEMS[q][j])return n--;S.items[i]=1;drawItem(q,j,1);t=ITEMS[q][j].n}};
 const w=cleanW(Object.assign({},a));for(const k in K.arr)for(const i of w[k])if(!S[k].includes(i)&&(k!=='shops'||SH[i])&&(k!=='deco'||DE[i])&&(k!=='isl'||IS[i]))V(k,i);for(const k of K.map)for(const i in w[k])if(!S[k][i])V(k,i);
 if(!n)return;if(mode==='card'&&!cur&&$('#cx'))$('#cx').click();refreshPads();hud();sfx.build();stT=0;if(n<4)say_(`🎉 ${nm(f.nm)} فتحت: ${t}!`);if(role==='host')setTimeout(checkCert,3000);known=snap()}
function follow(k,v){if(JSON.stringify(v)===JSON.stringify(S[k]))return;let ch=0;if(Array.isArray(v))v.forEach((n,i)=>{if(n>(S[k][i]||0)){S[k][i]=n;ch=1}});else for(const i in v)if(!(S[k][i]>=v[i])){S[k][i]=v[i];ch=1}if(ch&&!cur&&!course){SH.forEach(s=>drawShop(s));refreshPads();hud()}}
let known='';const snap=()=>{const o={};[...Object.keys(K.arr),...K.map].forEach(k=>o[k]=S[k]);return JSON.stringify(o)};
function coinsUp(){hud();if(!cur&&!course)refreshPads()}
/* ---------- every tenth of a second ---------- */
function tick(){const d=S.coins-last;if(!d)return;last=S.coins;if(d>0){earned+=d;if(role==='guest')save();chips()}if(role==='guest')cum+=d;if(stT>300)stT=300}
function beat(){if(!role)return;const now=Date.now();tick();
 for(const[id,f]of F)if(now-f.t>14000)drop_(id);
 const was=lost;lost=role==='guest'&&now-hostSeen>7000?1:0;if(was!==lost)chips();
 if(role==='guest'&&now-hostSeen>4000&&now-(beat.h||0)>1500&&!act_.size)beat.h=now;
 const p=myPos(),ps=p.join();posT+=100;stT-=100;const s=snap();if(s!==known){known=s;stT=0}
 const sd=JSON.stringify([S.look,me.nm]);if(sd!==lastSt){lastSt=sd;stT=0}
 if(stT<=0&&(F.size||now-(beat.s||0)>1900)){beat.s=now;stT=2000;posT=0;lastPos=ps;const o={t:'s',p,look:S.look,nm:me.nm,e:earned};if(role==='host'){o.w=world();o.k=applied}else{o.c=cum;o.h=hostSid;o.a=JSON.parse(s)}tx(o)}
 else if(F.size&&(ps!==lastPos?posT>=100:posT>=1500)){posT=0;lastPos=ps;tx({t:'p',p})}
 raceTick(now)}
function drop_(id,bye){const f=F.get(id);if(!f)return;kill(f);F.delete(id);say_(bye?`${nm(f.nm)} خرجت من اللعبة`:`انقطع الاتصال مع ${nm(f.nm)}`);if(race)raceGone(f);chips()}
/* ---------- drawing the friends ---------- */
function lookOf(o){o=o||{};const w=(k,d)=>typeof o[k]==='string'&&/^\w{1,10}$/.test(o[k])?o[k]:d;return{gender:o.gender==='b'?'b':'g',skin:int(o.skin,0,3),hair:w('hair','h0'),hc:int(o.hc,0,7),out:w('out','o0'),oc:int(o.oc,0,7),acc:w('acc','a0'),pet:w('pet','p0'),veh:w('veh','v0')}}
function kill(f){if(f.av){scene.remove(f.av.g);f.av=null}if(f.pet){scene.remove(f.pet);f.pet=null}for(const k of['tag','bub','disc'])if(f[k]){scene.remove(f[k]);f[k]=null}f.rd=null}
function build(f){const L=f.look;try{f.av=avatar(Object.assign({},L))}catch(e){f.av=avatar(lookOf({}))}scene.add(f.av.g);
 if(typeof VE!=='undefined'&&L.veh!=='v0'&&VE[L.veh]){const v=VE[L.veh];f.rd=v;if(v.horse)f.rm=animal('horse',.95);else{const b=new B();v.b(b);f.rm=b.mesh()}f.av.g.add(f.rm)}
 if(L.pet!=='p0')try{f.pet=typeof petMesh==='function'?petMesh(L.pet):animal(L.pet);f.pet.position.set(f.x+1.6,0,f.z);scene.add(f.pet)}catch(e){f.pet=null}
 f.tag=sprite(textTex(nm(f.nm),{w:320,h:96,bg:'#e85fae',bd:'#fff',r:40}),2.7,.81);f.tag.renderOrder=5;scene.add(f.tag);
 const b=new B();b.add(2,.3,2,0,-.15,0,'#ffffff',.1);b.add(1.7,.06,1.7,0,.02,0,'#e85fae',.02);f.disc=b.mesh(0);scene.add(f.disc)}
function bubble(f,s){const own=f===ME;if(f.bub)scene.remove(f.bub);f.bub=sprite(textTex(s[0]+' '+s[1],{w:640,h:130,bg:'#ffffff',bd:'#8e4fe0',r:50,col:'#3d2466'}),cam.aspect<1?3.9:5.4,cam.aspect<1?.79:1.1);f.bub.renderOrder=6;f.bt=5;scene.add(f.bub);const a=own?P:f.av;if(a){a.wave=1.6;a.hop=.9;a.set('happy');setTimeout(()=>a.set('smile'),2500)}if(!own){sfx.coin();if(mode!=='play'||Math.hypot(f.x-pl.x,f.z-pl.z)>16)say_(`<b>${nm(f.nm)}:</b> ${s[0]} ${s[1]}`)}}
const ME={};
function frame(dt){const inC=!!course;if(ME.bub){ME.bt-=dt;ME.bub.position.set(pl.x,pl.y+5,pl.z);ME.bub.visible=!cur&&mode!=='dress';if(ME.bt<0){scene.remove(ME.bub);ME.bub=null}}
 for(const f of F.values()){if(!f.look||f.tx===undefined)continue;if(!f.av){f.x=f.tx;f.y=f.ty;f.z=f.tz;build(f)}
  const far=Math.hypot(f.tx-f.x,f.tz-f.z)>14,k=far?1:1-Math.exp(-dt*11);f.x+=(f.tx-f.x)*k;f.y+=(f.ty-f.y)*(far?1:1-Math.exp(-dt*16));f.z+=(f.tz-f.z)*k;let d=((f.try-f.ry+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;f.ry+=d*(1-Math.exp(-dt*12));f.sp+=(f.tsp-f.sp)*k;
  const fc=f.m===3,same=inC?fc&&race&&race.on&&f.rs===race.seed:!fc,vis=same&&mode!=='dress';const g=f.av.g;let x=f.x,z=f.z;const nr=Math.hypot(x-pl.x,z-pl.z);if(nr<1.3&&vis){x+=inC?1.1:Math.cos(pl.ry)*1.7;if(!inC)z-=Math.sin(pl.ry)*1.7}
  g.visible=vis;g.position.set(x,f.y,z);g.rotation.y=f.ry;f.av.upd(dt,f.sp,f.air);
  if(f.rd){const r=f.rd,A=f.av;f.rm.visible=!fc&&f.m!==1;if(f.rm.visible){A.body.position.y=r.y+Math.sin(tm*6)*.03;if(r.sit){A.L.rotation.x=A.R.rotation.x=-1.35;A.aL.rotation.x=A.aR.rotation.x=-.9}else{A.L.rotation.x=.12;A.R.rotation.x=-.12}if(r.horse)f.rm.position.y=f.sp>1?Math.abs(Math.sin(tm*9))*.18:0}}
  f.disc.visible=vis&&inC&&!course.hunt;if(!f.air)f.gy=f.y;f.disc.position.set(x,Math.min(f.y,f.gy===undefined?f.y:f.gy)-.06,z);
  const ds=Math.hypot(x-cpos.x,z-cpos.z),q=Math.min(2.6,Math.max(.55,ds/15));f.tag.visible=vis&&!cur;f.tag.position.set(x,f.y+4.1+(f.rd&&!fc?f.rd.y:0)+q*.3,z);f.tag.scale.set(2.7*q,.81*q,1);
  if(f.bub){f.bt-=dt;f.bub.visible=vis&&!cur;f.bub.position.set(x,f.y+5.1+q*.9,z);f.bub.scale.set(5.4*q,1.1*q,1);if(f.bt<0){scene.remove(f.bub);f.bub=null}}
  if(f.pet){const tx_=x-Math.sin(f.ry+.7)*2,tz_=z-Math.cos(f.ry+.7)*2,px=tx_-f.pet.position.x,pz=tz_-f.pet.position.z,l=Math.hypot(px,pz);if(l>14)f.pet.position.set(tx_,0,tz_);else if(l>.3){f.pet.position.x+=px*Math.min(1,dt*3);f.pet.position.z+=pz*Math.min(1,dt*3);f.pet.rotation.y=Math.atan2(px,pz)}f.pet.visible=vis&&!fc&&!cur}}}
/* ---------- races: the same questions in the same places for everyone ---------- */
const canRace=()=>[...F.values()].filter(f=>f.look);
function seeded(h,fn){const r=Math.random;let a=h>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const ms=S.miss;if(ms)S.miss={};try{return fn()}finally{Math.random=r;if(ms)S.miss=ms}}
const okArgs=a=>Array.isArray(a)&&a.length<=2&&a.every(v=>typeof v==='number'?Number.isInteger(v)&&v>=0&&v<20:/^[a-z]{2,6}$/.test(v));
function hookCourse(){const sc=startCourse,nr=nextRow,ec=endCourse,qc=quitCourse;
 startCourse=function(...a){if(race&&race.go){return seeded(race.seed,()=>sc(...a))}if(!live()||!canRace().length)return sc(...a);chooser(a,()=>sc(...a))};
 nextRow=function(){return race&&race.on&&course?seeded(race.seed+977*(course.n+1),nr):nr()};
 if(typeof huntRound==='function'){const hr=huntRound;huntRound=function(){return race&&race.on&&course?seeded(race.seed+977*(course.n+2),hr):hr()}}
 endCourse=function(f){if(f&&race&&race.on&&!race.mine&&course&&!course.end){race.mine=(Date.now()-race.t0)/1000;send({t:'rf',id:race.id,s_:race.mine});setTimeout(raceDone,50)}return ec(f)};
 quitCourse=function(){const r=qc();if(race&&race.on&&!race.mine){send({t:'rq',id:race.id});race=null}chips();return r}}
const send=o=>tx(o);
function chooser(a,solo){const names=canRace().map(f=>nm(f.nm)).join(' و');modal(`<h2>🏁 سباق؟ <small>Race</small></h2><p>الأسئلة نفسها للجميع. من تصل أولا؟</p>${typeof SRC==='function'?'<p><small>تحتاج هذه اللعبة إلى الميكروفون، فلتكن كل واحدة في غرفة.</small></p>':''}<div class="tgc"><button class="big" id="tgR">سباق مع ${names} 🏁</button><button class="big tg2" id="tgA">وحدي</button></div>`);
 $('#tgA').onclick=()=>{$('#mx').click();solo()};$('#tgR').onclick=()=>{$('#mx').click();invite(a)}}
function invite(a){race={id:rid(),a,seed:1+Math.floor(Math.random()*9e6),host:1,T:Date.now(),res:{},inr:{}};send({t:'r',id:race.id,a,seed:race.seed});banner('⏳ ننتظر الجواب…',[['إلغاء',()=>{send({t:'rx',id:race&&race.id});race=null}]],30,()=>{if(race&&!race.on&&!race.go)race=null})}
function raceMsg(o,f){if(typeof o.id!=='string')return;
 if(o.t==='r'){if(!okArgs(o.a)||(race&&race.id===o.id)||(inv&&inv.id===o.id))return;if(race||course){return}inv={id:o.id};sfx.win();banner(`🏁 <b>${nm(f.nm)}</b> تدعوك إلى سباق قفز!`,[['هيا!',()=>{race={id:o.id,a:o.a,seed:int(o.seed,1,1e7),res:{},acc:Date.now()};inv=null;send({t:'ra',id:o.id});banner('استعدي…',[],4)}],['ليس الآن',()=>{inv=null;send({t:'rn',id:o.id})}]],28,()=>{inv=null});return}
 if(o.t==='rx'&&inv&&inv.id===o.id){inv=null;banner();return}
 if(!race||race.id!==o.id)return;
 if(o.t==='ra'&&race.host){send({t:'rg',id:race.id});go_()}
 if(o.t==='rn'&&race.host&&!race.on&&!race.go){race=null;banner(`${nm(f.nm)}: ليس الآن. العبي وحدك أو جربي بعد قليل.`,[['حسنا',()=>{}]],8)}
 if(o.t==='rg'&&!race.host)go_();
 if(o.t==='rf'){race.res[f.id]={n:f.nm,s:Math.max(1,+o.s_||1)};raceDone()}
 if(o.t==='rq'){race.res[f.id]={n:f.nm,s:0};raceDone()}}
function raceTick(now){if(!race)return;if(race.host&&!race.go&&!race.on&&now-(race.l||race.T)>1500){race.l=now;send({t:'r',id:race.id,a:race.a,seed:race.seed})}if(race.acc&&!race.go&&!race.on&&now-race.acc>700){race.acc2=(race.acc2||0)+1;race.acc=now;if(race.acc2>6){race=null;banner()}else send({t:'ra',id:race.id})}if(race&&race.on)chips()}
function toPlay(){if(mode==='menu')$('#go').click();if(mode==='modal')$('#mx').click();if(mode==='dress')$('#dx').click();if(cur){if(typeof leaveShop==='function')leaveShop();else if(typeof leaveJob==='function')leaveJob();else if(typeof leave==='function')leave()}else if(mode==='card'){if(typeof closeBuy==='function')closeBuy();else $('#cx')&&$('#cx').click()}if(course)quitCourse()}
function go_(){if(race.go||race.on)return;race.go=1;banner();toPlay();mode='modal';const c=$('#tgCount');let n=3;const r=race;const f=()=>{if(race!==r)return fin();if(n>0){c.textContent=N(n);c.className='on';void c.offsetWidth;c.classList.add('p');beep(520,0,.15,'square',.08);n--;setTimeout(f,800)}else{beep(1040,0,.35,'square',.08);fin();race.t0=Date.now();race.on=1;try{startCourse(...race.a)}finally{race&&(race.go=0)}if(!course&&race){send({t:'rq',id:race.id});race=null}chips()}},fin=()=>{c.className='';mode='play'};f()}
function raceDone(){if(!race)return;const R_=Object.values(race.res),fr=canRace().length;if(!race.mine){const w=R_.find(r=>r.s);if(w&&!race.told){race.told=1;say_(`${nm(w.n)} وصلت! أكملي أنت أيضا 💪`)}else if(R_.length&&R_.every(r=>!r.s)&&!race.told){race.told=1;say_('أنت وحدك في السباق الآن. أكملي!')}return}
 if(R_.length<fr&&!race.forced){say_('وصلت! ننتظر النتيجة…');return}
 const all=R_.filter(r=>r.s).concat([{n:me.nm,s:race.mine,me:1}]).sort((a,b)=>a.s-b.s);race=null;if(all.length<2){chips();return}setTimeout(()=>{sfx.win();banner(`🏆 <b>الأولى: ${nm(all[0].n)}</b><br>${all.map(r=>`${nm(r.n)}: ${secs(Math.round(r.s))}`).join(' · ')}<br>ما شاء الله!`,[['إغلاق',()=>{}]],14);chips()},2900)}
const secs=n=>{const m=n%100;return n===2?'ثانيتان':N(n)+(m>=3&&m<=10?' ثوان':' ثانية')};
function raceGone(f){if(race.on){race.res[f.id]={n:f.nm,s:0};raceDone()}else{race=null;banner()}}
/* ---------- easy jumping: one arrow (or two together, or a tap on a block) makes the whole jump ---------- */
let hop=null,want=null,hinted=0;const ARW={ArrowLeft:-1,ArrowUp:0,ArrowRight:1,ArrowDown:9},held={};
const jumping=()=>typeof landed==='function'&&mode==='play'&&course&&!course.hunt&&!course.end&&Array.isArray(course.row);
function leapTo(o){if(!o||o.dead||o.done){sfx.no();return}const h=o.top-pl.y,q=12.6*12.6-48*h;hop={o,c:course,t:0,T:(12.6+Math.sqrt(Math.max(0,q)))/24,x:pl.x,z:pl.z};pl.vy=12.6;pl.air=1;pl.co=0;jumpQd=0;pl.ry=Math.atan2(o.x-pl.x,o.z-pl.z);sfx.jump()}
const spot=d=>{const c=course;if(!c.row.length)return c.pf.find(p=>p.fin);return[...c.row].sort((a,b)=>a.x-b.x)[d+1]};
function hopStep(dt){if(!jumping()){hop=want=null;return}
 if(!hinted&&matchMedia('(pointer:fine)').matches){hinted=1;say_('سهم واحد يكفي للقفز: <span dir="ltr">← ↑ →</span>')}
 if(hop){if(hop.c!==course||hop.t>hop.T+.6){hop=null;return}hop.t+=dt;const k=Math.min(1,hop.t/hop.T);pl.x=hop.x+(hop.o.x-hop.x)*k;pl.z=hop.z+(hop.o.z-hop.z)*k;course.lock=1;jumpQd=0}
 else if(want){want.t-=dt;if(want.w>0){want.w-=dt;if(want.w>0)return}if(!pl.air&&!course.lock){const w=want;want=null;leapTo(w.o||spot(w.d))}else if(want.t<0)want=null}}
function hookJump(){if(typeof landed!=='function')return;const l=landed;landed=function(o){hop=null;return l(o)};
 addEventListener('keydown',e=>{if(!(e.code in ARW)||e.target.tagName==='INPUT'||!jumping())return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat||e.code==='ArrowDown')return;held[e.code]=1;const L=held.ArrowLeft,R_=held.ArrowRight;
  want={d:L&&!R_?-1:R_&&!L?1:ARW[e.code],t:.35,w:e.code==='ArrowUp'&&!L&&!R_?.09:0}},true);
 addEventListener('keyup',e=>{held[e.code]=0},true);addEventListener('blur',()=>{for(const k in held)held[k]=0});
 let d=null;const c=ren.domElement;c.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY,t:Date.now()}});
 c.addEventListener('pointerup',e=>{if(!d||!jumping()||Date.now()-d.t>350||Math.hypot(e.clientX-d.x,e.clientY-d.y)>14)return;const b=c.getBoundingClientRect(),rc=new T.Raycaster();rc.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
  const L=(course.row.length?course.row:course.pf.filter(p=>p.fin)).filter(o=>!o.dead);let best=null;for(const o of L){const h=rc.intersectObject(o.g,true)[0];if(h&&(!best||h.distance<best.h))best={h:h.distance,o}}if(best)want={o:best.o,t:.35,w:0}})}
/* ---------- buttons and messages ---------- */
const CSS=`#tg{position:fixed;top:66px;right:10px;z-index:6;display:flex;flex-direction:column;align-items:flex-end;gap:8px}#tg button{width:46px;height:46px;border-radius:14px;background:#fff;box-shadow:0 4px 0 #c9b3ee;padding:0;line-height:1;font-size:22px;position:relative}#tg svg{width:30px;height:30px;vertical-align:middle}#tg .dot{position:absolute;top:-4px;left:-4px;width:14px;height:14px;border-radius:50%;border:2px solid #fff;background:#b9b2c8}#tg .dot.on{background:#2fae5b}#tg .dot.w{background:#ffb42e}
.port #tg{top:124px}.busy #tg,.jumping #tg{display:none}#tgs{background:#ffffffe8;border-radius:14px;padding:3px 11px;font-size:16px;line-height:1.5;box-shadow:0 3px 0 #c9b3ee;text-align:right}#tgs b{color:#8e4fe0}
#tgr{position:fixed;left:10px;top:66px;z-index:6;background:#fff;border-radius:14px;padding:5px 12px;font-size:16px;box-shadow:0 4px 0 #c9b3ee;display:none;min-width:150px;pointer-events:none}.port #tgr{top:128px}#tgr.on{display:block}#tgr div{display:flex;gap:8px;align-items:center}#tgr span{flex:1}#tgr i{display:block;width:70px;height:9px;border-radius:5px;background:#eee6f9;overflow:hidden;direction:rtl}#tgr i u{display:block;height:100%;background:#8e4fe0}#tgr .f i u{background:#e85fae}
#tgb{position:fixed;left:50%;top:14px;transform:translate(-50%,-160%);z-index:40;background:#fff;color:#3d2466;border-radius:22px;padding:12px 20px 14px;box-shadow:0 8px 0 #c9b3ee,0 14px 40px #3d246650;text-align:center;font-size:21px;width:max-content;max-width:94vw;transition:transform .3s;visibility:hidden}#tgb.on{transform:translate(-50%,0);visibility:visible}#tgb div{display:flex;gap:10px;justify-content:center;margin-top:8px}#tgb button{border-radius:16px;padding:5px 22px 7px;font-size:20px;font-weight:800;background:#2fae5b;color:#fff;box-shadow:0 5px 0 #1c7a3c}#tgb button+button{background:#efe5ff;color:#3d2466;box-shadow:0 5px 0 #cdb8f0}
#tgt{position:fixed;left:50%;bottom:130px;transform:translate(-50%,20px);opacity:0;z-index:31;background:#c0398a;color:#fff;border-radius:18px;padding:6px 20px;font-size:19px;transition:.25s;pointer-events:none;text-align:center;width:max-content;max-width:92vw}#tgt.on{opacity:1;transform:translate(-50%,0)}.busy #tgt{bottom:auto;top:12px}.port #tgt{bottom:220px}.port.busy #tgt{bottom:auto;top:70px}
#tgCount{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:45;font-size:min(44vmin,300px);font-weight:800;color:#fff;-webkit-text-stroke:min(3vmin,20px) #5a2f9c;paint-order:stroke fill;pointer-events:none}#tgCount.on{display:flex}#tgCount.p{animation:tgp .75s}@keyframes tgp{0%{transform:scale(.3)}30%{transform:scale(1.1)}100%{transform:scale(1)}}
#menu #tgw{display:flex;flex-direction:row;align-items:center;gap:16px;flex-wrap:wrap;justify-content:center}.port #menu #tgw{flex-direction:column;gap:4px}#menu #tgm{pointer-events:auto;width:auto;margin:0;font-size:clamp(19px,3.8vmin,28px);padding:5px 34px 8px;border-radius:22px;background:#e85fae;box-shadow:0 6px 0 #a93379}#tgm small{display:block;font-size:.55em;line-height:1}
.tgc{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px}.tgc .big{width:auto;min-width:min(270px,80vw);margin:0 0 6px}.tgc .tg2{background:#efe5ff;color:#3d2466;box-shadow:0 6px 0 #cdb8f0}.tgw{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.tgw button{background:#f5efff;border-radius:14px;padding:4px 15px;font-size:19px}.tgw button.on{background:#8e4fe0;color:#fff}.tgn{font-size:clamp(44px,12vmin,72px);font-weight:800;letter-spacing:6px;direction:ltr;color:#8e4fe0;line-height:1.25}#tgi{font:inherit;font-size:36px;font-weight:800;letter-spacing:6px;text-align:center;width:min(270px,80vw);border:4px solid #cdb8f0;border-radius:16px;direction:ltr;user-select:text;-webkit-user-select:text}.tgp{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tgp button{background:#f5efff;border-radius:16px;padding:7px 8px;font-size:19px}#mb .tgl{margin:6px 0;font-size:18px}#mb p{margin:6px 0}
@media(max-height:460px){#tg{top:58px}#tg button{width:40px;height:40px}}`;
const ICON='<svg viewBox="0 0 32 32"><circle cx="11" cy="10" r="5.5" fill="#8e4fe0"/><path d="M1.500 28c0-7 4-10.500 9.500-10.500S20.500 21 20.500 28z" fill="#8e4fe0"/><circle cx="23" cy="12" r="4.600" fill="#e85fae"/><path d="M18.500 18.700c6-3 12 .8 12 9.300h-8.200c0-3.800-1.300-7-3.800-9.300z" fill="#e85fae"/></svg>';
let bT,tT2,bEnd;
function banner(h,bs=[],sec=0,end){const b=$('#tgb');clearTimeout(bT);bEnd=null;if(!h){b.className='';return}b.innerHTML=`<span>${h}</span>${bs.length?'<div></div>':''}`;bs.forEach(([t,f])=>{const q=document.createElement('button');q.textContent=t;q.onclick=()=>{sfx.tap();banner();f()};b.lastChild.append(q)});b.className='on';if(sec)bT=setTimeout(()=>{b.className='';end&&end()},sec*1000)}
function say_(h){const t=$('#tgt');t.innerHTML=h;t.className='on';clearTimeout(tT2);tT2=setTimeout(()=>t.className='',3200)}
function chips(){const d=$('#tg .dot');if(!d)return;d.className='dot'+(role?live()&&!lost?' on':' w':'');$('#tgq').style.display=live()?'':'none';const s=$('#tgs');s.style.display=role?'':'none';
 if(role){s.innerHTML=lost?'⏳ نعيد الاتصال…':F.size?[[me.nm,earned],...[...F.values()].map(f=>[f.nm,f.e])].map(([n,e])=>`<div>${nm(n)} <b>+${N(e)}</b> <em class="co"></em></div>`).join(''):`<div dir="ltr"><b>${code}</b></div>`}
 const r=$('#tgr');if(race&&race.on&&course){const c=myPos();r.className='on';const row=(n,a,t,f)=>`<div class="${f?'f':''}"><span>${nm(n)}</span><i><u style="width:${t?Math.min(100,a/t*100):0}%"></u></i></div>`;r.innerHTML=row(me.nm,race.mine?1:c[7],race.mine?1:c[8])+[...F.values()].map(f=>row(f.nm,race.res[f.id]&&race.res[f.id].s?1:f.rs===race.seed?f.cn:0,race.res[f.id]?1:f.ct,1)).join('')}else r.className=''}
let jm_=()=>{};const jmsg=(t,end)=>jm_(t,end);
function stopJoin(){if(joining){clearInterval(joining.i);joining=null}closeLinks()}
const reload=()=>{try{$('#mb').innerHTML='<h2>لحظة من فضلك…</h2>'}catch(e){}setTimeout(()=>location.reload(),350)};
function who(next){return`<p class="tgl">من يلعب على هذا الجهاز؟ <small>Who is playing here?</small></p><div class="tgw">${NM.map((n,i)=>`<button data-n="${i}" class="${me.nm===i?'on':''}">${n}</button>`).join('')}</div>`}
function bindWho(){$('#mb').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{me.nm=+b.dataset.n;ls.set('together-me',me);sfx.tap();$('#mb').querySelectorAll('[data-n]').forEach(q=>q.className=q===b?'on':'')})}
const needWho=()=>{if(me.nm>=0)return false;sfx.no();say_('اختاري أولا: من يلعب على هذا الجهاز؟');return true};
function panel(){if(role==='host')return hostPanel();if(role==='guest')return guestPanel();
 modal(`<h2>👭 العبوا معا <small>Play together</small></h2>${who()}<div class="tgc" style="margin-top:16px"><button class="big" id="tgH">افتحي عالمك <small>Open my world</small></button><button class="big tg2" id="tgJ">زوري عالما آخر <small>Visit a friend's world</small></button></div><p><small>كل لاعبة على جهازها، وفي اللعبة نفسها.</small></p>`);bindWho();
 $('#tgH').onclick=()=>{if(needWho())return;sfx.ok();host()};$('#tgJ').onclick=()=>{if(needWho())return;sfx.tap();joinPanel()}}
function host(c){code=c||ls.get('together-code:'+PATH)||String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);ls.set('together-code:'+PATH,code);role='host';ss.set({role:'host',code});last=S.coins;known=snap();earned=0;openRoom(code);chips();if(!c)hostPanel()}
function hostPanel(){const L=[...F.values()];modal(`<h2>👭 عالمك مفتوح <small>Your world is open</small></h2><p>في الجهاز الآخر: افتحي اللعبة نفسها، ثم «العبوا معا»، ثم «زوري عالما آخر»، واكتبي هذا الرقم:</p><div class="tgn">${code}</div><p>${L.length?'معك الآن: '+L.map(f=>nm(f.nm)).join('، '):'⏳ ننتظر وصولها…'}</p><div class="tgc"><button class="big" id="tgP">العبي <small>Play</small></button><button class="big tg2" id="tgX">أغلقي عالمك <small>Stop sharing</small></button></div>`);
 $('#tgP').onclick=()=>{$('#mx').click();if(mode==='menu')$('#go').click()};$('#tgX').onclick=()=>{tx({t:'cl'}).then(()=>setTimeout(closeLinks,300));role=null;ss.set(null);[...F.keys()].forEach(i=>{kill(F.get(i));F.delete(i)});race=null;banner();chips();$('#mx').click()}}
function guestPanel(){modal(`<h2>👭 أنت في عالم ${nm(sess.hn)} <small>You are visiting</small></h2><p>كل نقود تربحينها تساعد هذا العالم، وتضاف إلى عالمك أيضا.</p>${who()}<div class="tgc" style="margin-top:14px"><button class="big" id="tgP">أكملي اللعب <small>Play</small></button><button class="big tg2" id="tgX">عودي إلى عالمك <small>Back to my world</small></button></div>`);bindWho();$('#tgP').onclick=()=>$('#mx').click();$('#tgX').onclick=leave_}
function leave_(){tick();save();tx({t:'b'});ss.set(null);reload()}
function joinPanel(){const old=ls.get('together-last:'+PATH)||'';modal(`<h2>زوري عالما آخر <small>Visit a friend's world</small></h2><p>اكتبي الرقم الذي يظهر في الجهاز الآخر:</p><input id="tgi" type="tel" inputmode="numeric" maxlength="7" autocomplete="off" value="${/^\d{6}$/.test(old)?old:''}" aria-label="الرقم"><div class="tgc"><button class="big" id="tgG">ادخلي <small>Join</small></button></div><p id="tgM"></p>`);
 const i=$('#tgi'),m=$('#tgM');jm_=(t,end)=>{if($('#tgM')===m){m.textContent=t;if(end)$('#tgG').disabled=false}};const mx=$('#mx'),o=mx.onclick;mx.onclick=()=>{if(joining)stopJoin();o()};
 const g=()=>{const c=i.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(c.length!==6){sfx.no();jmsg('الرقم من ٦ أرقام');return}ls.set('together-last:'+PATH,c);sfx.tap();$('#tgG').disabled=true;jmsg('⏳ نبحث عن العالم…');let n=0;const J=joining={};openRoom(c).then(()=>{if(joining!==J)return;const hi=()=>{n++;if(n>18&&!J.seen||n>60){const any=links.some(l=>l.up);stopJoin();return jmsg(any?'لم نجد هذا العالم. تأكدي من الرقم، وأن اللعبة نفسها مفتوحة في الجهاز الآخر.':'لا يوجد اتصال الآن. تأكدي من الإنترنت ثم حاولي مرة أخرى.',1)}if(links.some(l=>l.up))tx({t:'j',nm:me.nm})};J.i=setInterval(hi,1200);setTimeout(()=>joining===J&&hi(),600)}).catch(()=>{stopJoin();jmsg('هذا المتصفح لا يدعم اللعب المشترك. جربي متصفح Chrome.',1)})};
 $('#tgG').onclick=g;i.onkeydown=e=>{if(e.key==='Enter')g()};i.focus()}
function talk(){const L=[...F.values()];modal(`<h2>💬 قولي لها <small>Say something</small></h2><div class="tgp">${SAY.map((s,i)=>`<button data-k="${i}">${s[0]} ${s[1]}</button>`).join('')}</div><div class="tgc">${L.map((f,i)=>`<button class="big" data-go="${i}">اذهبي إلى ${nm(f.nm)} <small>Go to her</small></button>`).join('')}</div>`);
 $('#mb').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{$('#mx').click();bubble(ME,SAY[b.dataset.k]);tx({t:'e',k:+b.dataset.k})});
 $('#mb').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{$('#mx').click();const f=L[b.dataset.go];if(f.m===3||f.tx===undefined){say_(`${nm(f.nm)} تقفز الآن. انتظري قليلا`);return}pl.x=f.tx+Math.sin(f.try)*2.4;pl.z=f.tz+Math.cos(f.try)*2.4;pl.y=f.ty+1.5;pl.vy=0;pl.ry=f.try+Math.PI;cy=pl.ry+Math.PI;cpos.set(pl.x+Math.sin(cy)*9,pl.y+7,pl.z+Math.cos(cy)*9);clook.set(pl.x,pl.y+2,pl.z);sfx.boing()})}
function start(){const st=document.createElement('style');st.textContent=CSS;document.head.append(st);const d=document.createElement('div');d.innerHTML=`<div id="tg"><button id="tgo" aria-label="العبوا معا" title="Play together">${ICON}<i class="dot"></i></button><button id="tgq" aria-label="قولي شيئا" title="Say something" style="display:none">💬</button><div id="tgs" style="display:none"></div></div><div id="tgr"></div><div id="tgt"></div><div id="tgb"></div><div id="tgCount"></div>`;document.body.append(...d.children);
 const m=document.createElement('button');m.id='tgm';m.className='big';m.innerHTML='👭 العبوا معا <small>Play together</small>';const w=document.createElement('div');w.id='tgw';$('#go').before(w);w.append($('#go'),m);m.onclick=()=>{sfx.tap();panel()};
 $('#tgo').onclick=()=>{if(mode==='play'){sfx.tap();panel()}};$('#tgq').onclick=()=>{if(mode==='play'){sfx.tap();talk()}};
 hookJump();const os=step;step=function(dt){hopStep(dt);os(dt);if(role)frame(dt)};hookCourse();setInterval(beat,100);
 addEventListener('pagehide',()=>{if(role)save()});
 const ready=()=>{if($('#load'))return setTimeout(ready,100);last=S.coins;known=snap();
  if(role==='host')host(/^\d{6}$/.test(sess.code)?sess.code:undefined);
  else if(role==='guest'){hostSeen=Date.now();openRoom(sess.code);chips();if(!(self!==top&&innerWidth<560&&innerHeight<420))$('#go').click();say_(`أهلا بك في عالم ${nm(sess.hn)}!`);setTimeout(()=>{if(!F.size)banner(`لا نجد ${nm(sess.hn)} الآن.`,[['انتظري',()=>{}],['عودي إلى عالمك',leave_]])},20000)}};ready();
 MP._={F,tx,get role(){return role},get race(){return race},get code(){return code},links:()=>links,panel,talk,invite,get cum(){return cum},get earned(){return earned}}}
})();
