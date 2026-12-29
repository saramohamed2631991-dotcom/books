import asyncio
from playwright.async_api import async_playwright
U='file:///home/claude/sr/out/index.html?test'
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
MOCK="""window.__rec=null;class SR{constructor(){this.r=[]}start(){window.__rec=this;this.on=1}abort(){this.on=0}stop(){this.on=0;this.onend&&this.onend()}
 feed(t,fin){if(!this.on)return;if(!this.open){this.r.push(null);this.open=1}const a=[{transcript:t}];a.isFinal=!!fin;this.r[this.r.length-1]=a;if(fin)this.open=0;this.onresult&&this.onresult({results:this.r})}}
window.SpeechRecognition=window.webkitSpeechRecognition=SR;
window.sayIt=async(t,ms=5,fin=1)=>{const w=t.split(/\\s+/);let r=window.__rec;for(let i=1;i<=w.length;i++){if(window.__rec!==r||!r)return 'recchg';r.feed(w.slice(0,i).join(' '),fin&&i===w.length);await new Promise(q=>setTimeout(q,ms))}return 'ok'};"""

SZ=[(320,480),(360,640),(390,844),(844,390),(768,1024),(1024,768),(1366,768),(1920,1080),(390,292)]
CK="""()=>{const o=[];for(const q of['#card.on','#dress.on','#modal.on #mb','.jumping #jbar','#act.on','#goal','#go']){const e=document.querySelector(q);if(!e||getComputedStyle(e).display==='none')continue;const r=e.getBoundingClientRect();if(r.width&&(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1))o.push([q,Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]);if(q==='#card.on'){if(e.scrollHeight>e.clientHeight+2)o.push(['cardscroll',e.scrollHeight,e.clientHeight]);e.querySelectorAll('.w,button,b,.hint').forEach(x=>{const a=x.getBoundingClientRect();if(a.width&&(a.left<r.left-1||a.right>r.right+1))o.push(['cut',x.textContent.slice(0,20)])});const f=e.querySelector('.txt .w');if(f)o.push('font '+Math.round(parseFloat(getComputedStyle(f).fontSize)*(+e.firstChild.style.zoom||1)))}}return JSON.stringify(o)}"""
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG,executable_path='/usr/bin/google-chrome')
  for w,h in SZ:
   pg=await b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:print('ERR',e.stack[:300]));await pg.add_init_script(MOCK);ev=pg.evaluate
   await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await ev("G.step(4)")
   async def c(n):
    await ev("G.step(12)");await pg.wait_for_timeout(420);r=await ev(CK);await pg.screenshot(path=f'z_{w}x{h}_{n}.jpg',type='jpeg',quality=75)
    if 'cut' in r or '#' in r or 'cards' in r or 'font' in r:print(w,h,n,r)
   await c('menu');await pg.click('#go');await c('dress');await pg.click('#dx');await ev("G.addCoins(20000);G.S.isl.length=1;for(let k=0;k<11;k++){const p=G.getPads().find(p=>p.k==='isl');G.pl.x=p.x;G.pl.z=p.z;G.buy(p)}G.S.isl.forEach(i=>['ar','en'].forEach(l=>[0,1,2].forEach(j=>S.st[sk(l,i,j)]=[1,1,1])));$('#toast').className='';G.step(60)")
   await ev("G.pl.x=-28;G.pl.z=2;G.step(40)");await c('home')
   for l in('ar','en'):
    await ev(f"G.openJob(G.IS[11].st.{l})");await c('shelf'+l);await ev("G.story(1)");await c('story'+l)
    await ev("(()=>{G.readAloud(1);let m=0,k=0;O.d.s.forEach((s,i)=>{if(s.length>m){m=s.length;k=i}});O.k=k;nextS();const t=O.t;t.show={};t.n.forEach((x,i)=>{if(i%3===0){t.late[i]=1;if(t.l==='ar')t.show[i]=t.v[i]}});paint();hint('انظري إلى التشكيل ثم اقرئي الكلمة الحمراء','so')})()");await c('read'+l)
    await ev("G.story(1);G.answer(1)");await c('ask'+l);await ev("G.story(1);G.speedRun(1)");await c('speed'+l);await ev("G.leaveJob()")
    await ev(f"G.startCourse('{l}');course.n=9;nextRow();const _q=0");await c('jump'+l);await pg.click('#jx')
   await ev("G.openChest(G.IS[3])");await c('chest');await ev("G.leaveJob()")
   for f in('map','settings','report','cert'):
    await ev(f"G.{f}()");await c(f);await pg.click('#mx')
   await pg.close()
  await b.close()
asyncio.run(main())
