import re,json,subprocess,os,shutil
from parse import load
CH,L=load()
for c in CH:
    for l in c['ls']:
        for p in l['p']:
            p.pop('raw',0)
            for q in p['q']:q.pop('raw',0)
g=open('game.js',encoding='utf8').read().split('\n')
def sec(a,b):return '\n'.join(g[a-1:b])
def rep(s,ps):
    for a,b in ps:
        assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
    return s
base=rep(sec(1,88),[("fatima-fun-park-v1","fatima-science-city-v1"),
 (re.search(r"var S=\{.*?\};",sec(1,88),re.S)[0],"var S={num:'ar',snd:1,voice:1,coins:0,les:Array(26).fill(0),jump:{},hunt:{},bad:[],ans:0,deco:[],sk:Array(14).fill(0).map(()=>({n:0,f:0})),own:['h0','o0','a0','p0'],look:{gender:'g',skin:1,hair:'h0',hc:0,out:'o0',oc:0,acc:'a0',pet:'p0'},started:0,cert:[]};"),
 ("'fatima-shop-empire-v1'","'fatima-reading-worlds-v1'"),
 ("long=girl&&o.out==='o0'","lab=o.out==='o4',long=girl&&(o.out==='o0'||lab)"),
 ("const pants=o.out==='o1'?","const pants=o.pants?o.pants:o.out==='o1'?"),
 (" if(o.apron)"," if(lab){for(const s of[-1,1]){t.add(.4,1.5,.74,s*.46,1.34,.02,'#ffffff',.08);t.add(.3,.34,.06,s*.42,1.0,.42,'#e3eaf5',.03)}t.add(1.24,1.6,.2,0,1.34,-.36,'#ffffff',.08);t.add(.1,.24,.05,.44,1.85,.41,'#3f86ee',.02)}\n if(o.apron)"),
 ("o.out==='o2'?'#ffffff':c,.08","o.out==='o2'||lab?'#ffffff':c,.08"),("long?'#ffe08a':c2,.03)});\n const aL","lab?'#e3eaf5':long?'#ffe08a':c2,.03)});\n const aL"),
 (" if(o.acc==='a5')"," if(o.acc==='a6'){h.add(1.24,.14,.9,0,.62,-.12,'#18b5c9',.05);for(const s of[-1,1]){h.add(.56,.09,.1,s*.29,.83,.58,'#18b5c9',.03);h.add(.56,.09,.1,s*.29,.37,.58,'#18b5c9',.03);h.add(.09,.5,.1,s*.55,.6,.58,'#18b5c9',.03);h.add(.07,.5,.1,s*.04,.6,.58,'#18b5c9',.03)}}\n if(o.acc==='a5')")])
cont=open('../books/tools/funpark/content.js',encoding='utf8').read();cont=cont[:cont.index('/* math expression')]
w=open('world.js',encoding='utf8').read()
deco=sec([i+1 for i,l in enumerate(g) if l.startswith('/* decorations')][0],177)
i=deco.index('/* pads: buy, work, jump */');j=deco.index('/* floating coins */')
pads="""/* pads */
let pads=[];function pad(txt,sub,col){%s
function refreshPads(){pads.forEach(p=>scene.remove(p.g));pads=[];const add=(o,x,z,t,sub,c)=>{o.g=pad(t,sub,c);o.g.position.set(x,0,z);o.x=x;o.z=z;scene.add(o.g);pads.push(o)};
 SH.forEach(s=>{if(!s.own)return;const p=s.w(0,0,7.6),n=s.hall?0:(done(s.i,0)?1:0)+(done(s.i,1)?1:0);add({k:'ch',s},p.x*.93,p.z,s.n,s.hall?(S.jump[13]?'العبي مرة أخرى':'التحدي الأخير'):n===2?'أكملت الدرسين ✓':n?'الدرس الثاني':'الدرس الأول',s.c)});
 DE.forEach((d,i)=>{if(!S.deco.includes(i)&&nDone()>=d.need)add({k:'deco',d,i},0,d.z,d.n,N(d.cost)+' '+unitOf(d.cost,DIN),S.coins>=d.cost?'#2fae5b':'#8d86a8')});
 add({k:'review'},7.4,15.5,'بيت المراجعة','راجعي ما تعلمت','#e85fae')}
"""%(re.search(r"function pad\(txt,sub,col\)\{(.*)",sec(1,400))[1])
deco=deco[:i]+pads+deco[j:]
deco=rep(deco,[("spawnCoin(R(-8,8),1.1,R(-52,14))","spawnCoin(R(-8,8),1.1,R(-104,10))"),("coins.length<14","coins.length<20")])
mid=sec(178,240)
mid=rep(mid,[("nz=Math.max(-72,Math.min(25,nz))}","nz=Math.max(-112,Math.min(25,nz))}else if(course.hunt){nx=Math.max(course.x-12,Math.min(course.x+12,nx));nz=Math.max(-17.5,Math.min(3.5,nz))}"),
 ("a.z=R(-50,8)","a.z=R(-100,8)"),("a.z<-54","a.z<-104"),("i<6;i++){const a=avatar","i<8;i++){const a=avatar"),
 ("const s=cur.s,q=asp<1?1.15:1;tp=s.w(-5.5*q,6.6,17.6*q);tl=s.w(.7,4.1,0)","const s=cur.s,q=asp<1?1.15:1;tp=s.w(-1.5*q,10,19.5*q);tl=s.w(0,2.9,0)"),
 ("const w=cur?(cur.s===s?(s.go?1.25:0):0):.6;","const w=.8;"),("s.f(s.ph,Math.min(1,s.sp),dt)","if(Math.abs(s.z-pl.z)<46)s.F.forEach(f=>f(s.ph))"),("if(s.f){","if(s.F){"),
 ("const cant=(nr.k==='buy'&&S.coins<nr.s.cost)||(nr.k==='deco'&&S.coins<nr.d.cost)","const cant=nr.k==='deco'&&S.coins<nr.d.cost"),
 ("nr.k==='work'?'شغلي اللعبة <small>Run the ride</small>':nr.k==='jump'?'ابدئي القفز <small>Jump!</small>':cant?","nr.k==='ch'?'ادخلي <small>Enter</small>':nr.k==='review'?'راجعي <small>Review</small>':cant?"),
 ("(nr.s||nr.d).cost","nr.d.cost"),
 (re.search(r"function goal\(\)\{.*",mid)[0],"function goal(){const dd=pads.find(p=>p.k==='deco'&&S.coins>=p.d.cost);const n=pads.find(p=>p.k==='ch'&&(p.s.hall?!S.jump[13]:!chDone(p.s.i)));return n||dd||pads.find(p=>p.k==='review')}"),
 ("scene.background","scene.background") if False else ("if(course)courseStep(dt)}","GATE.visible=!cur;GT.forEach(p=>p.visible=mode!=='menu');if(ADM&&ADM.g.visible){ADM.upd(dt,0,0);const m=talk&&!AU.paused&&Math.sin(tm*17)+Math.sin(tm*9.3)>0?'happy':'smile';if(ADM.mood!==m)ADM.set(m)}if(course)courseStep(dt)}"),
])
play=open('play.js',encoding='utf8').read()
crs=sec(322,340)
crs=rep(crs,[("function startCourse(m){hideNear();$('#toast').className='';course={m,","function startCourse(m,ci){hideNear();$('#toast').className='';if(m==='hunt')return startHunt(ci);const gl=ci===13?CH.flatMap(c=>c.g):CH[ci].g,tot=ci===13?15:10;course={m,ci,tot,bank:shuf(gl).slice(0,tot),gl,"),
 ("course.cp=[CX,0,0];nextRow()}","course.cp=[CX,0,0];pl.ry=Math.PI;nextRow();say('jump')}"),
 ("c.q=jumpQ(c.m,c.n);","{const b=c.bank[c.n],same=c.ci===13?CH.find(h=>h.g.includes(b)).g:c.gl;c.q={q:b[1],a:b[0],en:b[2],o:shuf([b[0]].concat(shuf(same.filter(x=>x!==b)).slice(0,2).map(x=>x[0])))}}"),
 ("${N(c.n+1)} / ${N(10)}","${N(c.n+1)} / ${N(c.tot)}"),("if(c.n===10)","if(c.n===c.tot)"),
 ("c.n++;sfx.ok();","c.n++;sfx.ok();toast(`${c.q.a} = <span dir=\"ltr\">${c.q.en}</span>`,1500);"),
 ("w:384,h:160,bg:dark(c,.72),bd:'#fff',r:40,fs:96}),3.3,1.38","w:448,h:160,bg:dark(c,.72),bd:'#fff',r:40,fs:92}),3.8,1.36"),
 (re.search(r"function courseStep\(\)\{\}",crs)[0],open('hunt.js',encoding='utf8').read()),
 (re.search(r"function endCourse\(f\)\{.*",crs)[0],"""function endCourse(f){const c=course;if(!c||c.end)return;if(f){c.end=1;c.lock=1;const hall=c.ci===13,h=c.hunt,T_=h?S.hunt:S.jump,nw=!T_[c.ci],pay=Math.round((nw?(hall?150:h?25:40):12)+Math.max(0,10-c.miss*2));T_[c.ci]=(T_[c.ci]||0)+1;sfx.win();burst(new T.Vector3(pl.x,pl.y+2,pl.z-2),CONF,60,13);toast(`🏆 ${hall?'مبارك يا عالمة العلوم!':h?'جمعت كل العينات!':'وصلت إلى النهاية!'} + ${C(pay,DIN,'n')}`,3000);P.hop=1.5;const z=S.sk[c.ci];z.n+=h?c.need:c.tot;z.f+=Math.max(0,(h?c.need:c.tot)-c.miss);if(hall)say('grad');else PRZ();addCoins(pay);setTimeout(()=>{quitCourse();if(nw&&!h){drawShop(SH[c.ci]);refreshPads()}checkCert()},TEST?50:hall?6000:2600)}else quitCourse()}"""),
 ("c.all.forEach(g=>scene.remove(g));scene.remove(c.pool)","hush();c.all.forEach(g=>scene.remove(g));if(c.pool)scene.remove(c.pool);if(P)P.g.visible=true"),
 ("pl.x=pl.bx;pl.z=Math.min(23,pl.bz)","document.body.classList.remove('hunting');pl.x=pl.bx;pl.z=Math.min(23,pl.bz-5)"),
])
dr=sec(341,350)
dr=rep(dr,[("['o3','رياضي',60]","['o3','رياضي',60],['o4','معطف المختبر',50]"),("['a5','قبعة',30]","['a5','قبعة',30],['a6','نظارة المختبر',60]"),("'اذهبي إلى دوامة الخيل! اتبعي السهم الأصفر',3500)","'اتبعي السهم الأصفر إلى مختبر العلماء!',3800);say('hello')")])
rp=open('report.js',encoding='utf8').read()
old=sec(351,364)
rp=rp.replace('//KEEP_MODAL',re.search(r"let pm='play';function modal.*",old)[0]).replace('//KEEP_FULL','\n'.join(l for l in old.split('\n') if l.startswith("function full")or l.startswith("$('#bf')")or l.startswith("$('#bd')")or l.startswith("$('#go')")))
bt=sec(365,400)
bt=rep(bt,[("SH.forEach(s=>{s.q=[];drawShop(s);if(s.own)idle(s)})","SH.forEach(s=>drawShop(s))"),
 (re.search(r"window\.G=\{.*\}\}",bt)[0],"window.G={step:(n,dt=.033)=>{for(let i=0;i<n;i++)step(dt);ren.render(scene,cam)},S,pl,key,get O(){return O},get cur(){return cur},get course(){return course},get mode(){return mode},SH,DE,CH,act,dress,report,cert,settings,refreshPads,openCh,startCourse,buy,getPads:()=>pads,ren,cam,addCoins,drawQ,showQ,startLesson,startReview,showPart,P:()=>P,cam_:(x,y,z)=>cpos.set(x,y,z),drawShop,win,save,checkCert}}"),
 ("Promise.race","S.les=S.les.concat(Array(26).fill(0)).slice(0,26);\nPromise.race"),('"Baloo Bhaijaan 2"\',\'سوق\'','"Baloo Bhaijaan 2"\',\'سوق\'')])
js='\n'.join([cont,'const CH='+json.dumps(CH,ensure_ascii=False,separators=(',',':'))+';',open('icons.js',encoding='utf8').read().split("if(typeof module")[0],base,w,deco,mid,'P;' if False else '',play,crs,dr,rp,bt])
open('all.js','w',encoding='utf8').write(js)
sh=open('shell.html',encoding='utf8').read()
sh=sh.replace("ملاهي فاطمة | Fatima's Fun Park","مدينة العلوم | Fatima's Science City").replace("<h1>ملاهي فاطمة</h1><p>Fatima's Fun Park</p>","<h1>مدينة العلوم</h1><p>Fatima's Science City • الصف الرابع</p>").replace('</style>',open('extra.css',encoding='utf8').read()+'</style>')
open('shell2.html','w',encoding='utf8').write(sh)
s=open('../books/tools/wordislands/build2.py').read();exec(s)
os.makedirs('out/a',exist_ok=True)
for f in os.listdir('raw'):shutil.copy('raw/'+f,'out/a/'+f)
