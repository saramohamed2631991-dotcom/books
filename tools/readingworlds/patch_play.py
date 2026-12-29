s=open('/home/claude/books/tools/wordislands/play_full.js',encoding='utf8').read()
def cut(a,b):
    i=s.index(a);return s[i:s.index(b,i)] if b else s[i:]
loop=cut('/* ================= loop','/* ================= HUD');hud=cut('/* ================= HUD','/* ================= writing');buy=cut('/* ================= buying','/* ================= jump course')
rest=cut('/* ================= dressing room',None)
def R(t,a,b,n=1):
    assert a in t,('MISSING',a[:90]);return t.replace(a,b) if n==0 else t.replace(a,b,n)
L=loop
L=R(L,"if(mode==='play')movePlayer(dt);","if(mode==='play'&&course)courseStep(dt);else if(mode==='play')movePlayer(dt);")
L=R(L,"seaT.offset.set(tm*.006,Math.sin(tm*.3)*.01)","seaT.offset.set(tm*.0025,tm*.001);skyStep(dt)")
i=L.index("boats.forEach(");j=L.index("for(let i=parts.length");L=L[:i]+"boats.forEach((b,i)=>{const t=tm*.02+i*.9;b.position.set(Math.sin(t)*(66+i%3*8),8+i%4*5+Math.sin(tm*.7+i)*1.2,-140+Math.cos(t)*175);b.rotation.y=tm*.1+i;b.visible=!cur&&!course});\n "+L[j:]
L=R(L,"setOff(asp<1?0:-.26,","setOff(asp<1?0:-.27,")
L=R(L,"(nr.st.l==='ar'?'ابدئي الكتابة <small>Start writing</small>':'Start writing <small>ابدئي الكتابة</small>')","(nr.st.l==='ar'?'اقرئي بالعربية <small>Read in Arabic</small>':'Read in English <small>اقرئي بالإنجليزية</small>')")
L=R(L,"'ابدئي القفز <small>Jump!</small>'","'اقفزي بصوتك <small>Voice jump</small>'")
L=R(L,"(S.isl.length>7||it.cost<IS[S.isl.length].cost*.45)","(S.isl.length>=IS.length||it.cost<IS[S.isl.length].cost*.45)")
L=R(L,"return w[(S.stat['a'+h.i]||{n:0}).n<=(S.stat['e'+h.i]||{n:0}).n?0:1]","return w[stStars('ar',h.i)<=stStars('en',h.i)?0:1]")
L=L.replace("new T.Vector3(IS[0].x,8,24)","new T.Vector3(IS[0].x,8,24)")
L=R(L,"const cpos=","""const skyC=new T.Color(IS[0].sky),fogC=new T.Color(),_w=new T.Color('#ffffff');
function skyStep(dt){const s=course?IS[Math.max(...S.isl)]:near8();skyC.lerp(_c.set(s.sky),1-Math.exp(-dt*1.4));scene.background.copy(skyC);scene.fog.color.copy(fogC.copy(skyC).lerp(_w,.35));dust.material.color.set(s.ice?'#ffffff':s.sp?'#fff3a8':s.rk?'#ffb06a':s.i===11?'#e85fae':'#fffbe0');dust.position.set(pl.x,pl.y,pl.z);const p=dust.geometry.attributes.position,v=(s.ice?-1.6:s.rk?1.1:-.35)*dt;for(let i=0;i<p.count;i++){let y=p.getY(i)+v;if(y<0)y+=14;if(y>14)y-=14;p.setY(i,y)}p.needsUpdate=true;dust.visible=!cur;sea.position.x=course?pl.x:0;sea.position.z=course?pl.z-120:-140}
const cpos=""")
H=hud
i=H.index('const MIS=');j=H.index('function mission(');H=H[:i]+"const MIS=[['ar',3,'أكملي ٣ خطوات قراءة بالعربية','Finish 3 Arabic reading steps'],['en',3,'أكملي ٣ خطوات قراءة بالإنجليزية','Finish 3 English reading steps'],['j',1,'أكملي قفزة الصوت مرة','Finish one voice jump']];\n"+H[j:]
H=R(H,"S.day={d:today(),ar:0,en:0,j:0,got:[]};","const y=new Date(Date.now()-864e5),yk=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();S.streak=S.day&&S.day.d===yk?S.streak+1:1;S.day={d:today(),ar:0,en:0,j:0,w:0,got:[]};")
H=R(H,'TOTAL=()=>8+48+','TOTAL=()=>12+48+');H=R(H,'if(nx<8)','if(nx<12)')
H=R(H,'أنت ملكة الجزر! 👑','أنت ملكة القراءة! 👑')
B=R(buy,'اكتبي أكثر!','اقرئي أكثر!');B=R(B,"n===6?'<br>أكملت بناء","n===4?'<br>أكملت بناء");B=R(B,'if(n===6)','if(n===4)')
D=rest
D=R(D,"'لوح الفضاء',8,1]]","'لوح الفضاء',8,1],['v7','طائرة صغيرة',14,1]]")
D=R(D,"اتبعي السهم الأصفر واكتبي لتربحي!","اتبعي السهم الأصفر واقرئي لتربحي!")
D=R(D,"💎 الجواهر من صناديق الكنز ومهمات اليوم","💎 الجواهر من صناديق الكنز ومهمات اليوم وإكمال القصص")
i=D.index('function map()');j=D.index('function settings()')
D=D[:i]+r'''function map(){modal(`<h2>خريطة الجزر <small>Map</small></h2><div class="mp">${IS.map((s,i)=>{const o=S.isl.includes(i),n=ITEMS[i].filter((d,j)=>has(i,j)).length;return`<button data-g="${i}" class="${o?'':'lk'}" style="--c:${s.c}"><b>${s.n}</b><small>${s.e}</small><span>${o?`🏠 ${N(n)}/${N(4)} &nbsp; ★ ${N(stStars('ar',i)+stStars('en',i))}/${N(18)}`:`🔒 ${N(s.cost)}`}</span></button>`}).join('')}</div><p class="nt">اضغطي على جزيرة مفتوحة للذهاب إليها</p>`);
 $('#mb').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const s=IS[b.dataset.g];if(!s.own){sfx.no();return}$('#mx').click();mode='play';pl.x=s.x;pl.z=s.z+7;pl.y=6;pl.vy=0;pl.ry=Math.PI;cy=0;cpos.set(s.x,9,s.z+18);clook.set(s.x,2,s.z);if(pet)pet.position.set(pl.x+2,0,pl.z);sfx.boing()})}
function spark(l){const a=S.log.filter(x=>x[1]===l).slice(-14).map(x=>x[2]);if(a.length<2)return'<p class="nt">يظهر الرسم بعد سباقين للسرعة</p>';const m=Math.max(...a)*1.15,X=i=>20+i*(360/(a.length-1)),Y=v=>104-v/m*88;return`<svg viewBox="0 0 400 124" class="spk" dir="ltr"><path d="M20 104H380" stroke="#dccff5" stroke-width="2"/><polyline points="${a.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="${l==='ar'?'#8e4fe0':'#2E7FEA'}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${a.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="${l==='ar'?'#8e4fe0':'#2E7FEA'}"/>${i===0||i===a.length-1?`<text x="${X(i)}" y="${Y(v)-10}" text-anchor="${i?'end':'start'}" font-size="16" font-weight="800" fill="#3d2466">${N(v)}</text>`:''}`).join('')}</svg>`}
function report(){const row=(n,z)=>{const p=z&&z.n?Math.round(z.f/z.n*100):0;return`<tr><td>${n}</td><td>${N(z?z.n:0)}</td><td>${z&&z.n?`<div class="bar"><i style="width:${p}%"></i></div>${N(p)}٪`:'–'}</td></tr>`},li=l=>{const a=Object.keys(S.miss).filter(k=>k.startsWith(l)).sort((x,y)=>S.miss[y]-S.miss[x]).map(k=>k.slice(2));return a.length?a.slice(0,30).map(esc).join(l==='ar'?'، ':', '):'–'},r=rankI(),nx=RK[r+1],bw=l=>{const a=S.log.filter(x=>x[1]===l).map(x=>x[2]);return a.length?N(Math.max(...a)):'–'},n=IS.filter(s=>S.isl.includes(s.i));
 modal(`<h2>كيف حالي؟ <small>Progress report</small></h2><button class="big" id="cb">🏅 الشهادة <small>Certificate</small></button><div class="tl"><div><b>${N(totW())}</b>كلمة قرأتها<small>words read</small></div><div><b>${N(S.streak||1)}</b>أيام متتالية<small>days in a row</small></div><div><b>${RK[r][1]}</b>${nx?`بقي ${N(nx[0]-totW())} للرتبة التالية`:''}<small>${RK[r][2]}</small></div></div>
 <h3>سرعة القراءة العربية <small>Arabic words per minute · best ${bw('ar')}</small></h3>${spark('ar')}<h3>سرعة القراءة الإنجليزية <small>English words per minute · best ${bw('en')}</small></h3>${spark('en')}
 <h3>الدقة في القراءة <small>Read right the first time</small></h3><table><tr><th>الجزيرة</th><th>الكلمات</th><th>صحيحة من أول مرة</th></tr>${n.map(s=>row(`<b>${s.n}</b><br><small>عربي</small>`,S.stat['a'+s.i])+row(`<b dir="ltr">${s.e}</b><br><small>English</small>`,S.stat['e'+s.i])).join('')}${row('<b>أسئلة الفهم بالعربية</b>',S.stat.qar)}${row('<b dir="ltr">English questions</b>',S.stat.qen)}${row('<b>قفزة الصوت</b>',{n:((S.stat.jar||{}).n||0)+((S.stat.jen||{}).n||0),f:((S.stat.jar||{}).f||0)+((S.stat.jen||{}).f||0)})}</table>
 <h3>كلمات تحتاج إلى تدريب <small>Words to practise</small></h3><p class="pr">${li('ar')}</p><p class="pr" dir="ltr">${li('en')}</p>`);$('#cb').onclick=()=>{sfx.tap();cert()}}
const CT=[[4,'القارئة الماهرة','Skilled Reader'],[8,'بطلة القراءة','Reading Champion'],[12,'ملكة عوالم القراءة','Queen of the Reading Worlds']];
'''+D[D.index('function checkCert()'):]
D=R(D,"C(3,nn('جزيرة'","C(4,nn('جزيرة'");D=R(D,'Open 3 islands','Open 4 islands')
a=D.index('<p>في لعبة جزر الكلمات');b=D.index('</p>',a)
D=D[:a]+"<p>في لعبة عوالم القراءة، بعد أن قرأت ${N(totW())} ${unitOf(totW(),nn('كلمة','كلمة','كلمات',1,'word'))} بالعربية والإنجليزية"+D[b:]
D=R(D,"Fatima's Word Islands","Fatima's Reading Worlds")
a=D.index('<p class="nt">يمكنك الكتابة');b=D.index('</p>',a)+4
D=D[:a]+'''<div class="mt"><button class="big" id="mt">🎤 جربي الميكروفون <small>Test the microphone</small></button><p id="mo" dir="auto">…</p></div>'''+D[b:]
D=R(D,"$('#s1').onclick=","{const f=l=>micOn(l,{hear(t,a,m){const e=$('#mo');e?e.textContent=m.raw:micOff()}});$('#mt').onclick=()=>{if(Mi.on){micOff();$('#mt').innerHTML='🎤 جربي الميكروفون'}else if(f('ar')){$('#mt').innerHTML='قولي: السلام عليكم'}}}$('#s1').onclick=")
D=R(D,"$('#mx').onclick=()=>{$('#modal').className='';mode=pm;","$('#mx').onclick=()=>{$('#modal').className='';if(!cur&&!course)micOff();mode=pm;")
i=D.index("$('#load').remove();");k=D.index('else window.G=');D=D[:k]+'''else window.G={step:(n,dt=.033)=>{for(let i=0;i<n;i++)step(dt);ren.render(scene,cam)},S,pl,key,get O(){return O},get Mi(){return Mi},get cur(){return cur},get course(){return course},get mode(){return mode},get near(){return near},IS,ITEMS,WR,SPOT,DATA,act,dress,report,cert,settings,missions,map,refreshPads,openJob,openChest,startCourse,buy,getPads:()=>pads,ren,cam,addCoins,makePlayer,save,walk,solids,inWalk,checkCert,target,align,left,nrm,same,strip,story,shelf,readAloud,answer,speedRun,leaveJob,phrases}}'''+D[D.index('\nPromise.race'):]
D=R(D,"addFriend(s)}else drawFog(s)})","addFriend(s)}else drawFog(s)})")
D=R(D,'اضغطي على الكأس','اضغطي على 📊')
open('play2.js','w',encoding='utf8').write(L+H+open('read.js',encoding='utf8').read().replace('/*DATA*/null',open('data.json',encoding='utf8').read())+B+'''function drop(g){anim.push({t:0,f(t){g.position.y-=t*.7;if(t>1.6){g.visible=false;return true}}})}
'''+D)
