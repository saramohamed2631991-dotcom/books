import asyncio
from playwright.async_api import async_playwright
U='file:///home/claude/sr/out/index.html?test'
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
MOCK="""window.__rec=null;class SR{constructor(){this.r=[]}start(){window.__rec=this;this.on=1}abort(){this.on=0}stop(){this.on=0;this.onend&&this.onend()}
 feed(t,fin){if(!this.on)return;if(!this.open){this.r.push(null);this.open=1}const a=[{transcript:t}];a.isFinal=!!fin;this.r[this.r.length-1]=a;if(fin)this.open=0;this.onresult&&this.onresult({results:this.r})}}
window.SpeechRecognition=window.webkitSpeechRecognition=SR;
window.sayIt=async(t,ms=5,fin=1)=>{const w=t.split(/\\s+/);let r=window.__rec;for(let i=1;i<=w.length;i++){if(window.__rec!==r||!r)return 'recchg';r.feed(w.slice(0,i).join(' '),fin&&i===w.length);await new Promise(q=>setTimeout(q,ms))}return 'ok'};"""
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG,executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1200,'height':680});pg.on('pageerror',lambda e:print('ERR',e.stack[:600]))
  await pg.add_init_script(MOCK)
  async def s(n,w=300):
   await pg.wait_for_timeout(w);await pg.screenshot(path=f's_{n}.jpg',type='jpeg',quality=80)
  ev=pg.evaluate
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await ev("G.step(5)");await s('menu');await pg.click('#go');await ev("G.step(40)");await pg.click('#dx');await ev("G.step(50)");await s('home')
  await ev("G.openJob(G.IS[0].st.ar);G.step(60)");await s('shelf')
  await pg.click('.shelf .nx');await s('story');await pg.click('.shelf .nx');await s('read')
  await pg.click('#mic');await ev("sayIt('وجدت سلمى مفتاحا جديدا تحت السجادة')");await s('partial');print('wait miss');await pg.wait_for_timeout(3600);await s('miss')
  await ev("sayIt('قديما')");await pg.wait_for_timeout(500);print('k',await ev("G.O.k"))
  for k in range(1,6):
   print(await ev("sayIt(G.O.t.w.join(' '))"));await pg.wait_for_timeout(450)
  await ev("G.step(4)");await s('res');print(await ev("[G.S.coins,JSON.stringify(G.S.stat),JSON.stringify(G.S.miss),JSON.stringify(G.S.st)]"))
  await pg.click('#nx');await s('ask');await pg.click('#mic');await ev("sayIt(G.O.op.find(o=>!o.r).x)");await pg.wait_for_timeout(500);await s('askwrong');await ev("sayIt(G.O.op.find(o=>o.r).x)");await pg.wait_for_timeout(700);print('q',await ev("[G.O.q,G.O.miss,G.O.right]"));await ev("sayIt(G.O.op.find(o=>o.r).x)");await pg.wait_for_timeout(500);print(await ev("G.O.mode"))
  await pg.click('#nx');await pg.click('#mic');await ev("sayIt(G.O.t.w.slice(0,14).join(' '),120,0)");await s('speed',50);await ev("sayIt(G.O.t.w.join(' '),60)");await pg.wait_for_timeout(300);await ev("G.step(4)");await s('speedres');print(await ev("[JSON.stringify(G.S.best),G.S.gems,G.S.coins]"));await pg.click('#nx');await pg.click('#cx')
  await ev("G.openJob(G.IS[0].st.en);G.step(60)");await pg.click('.shelf .nx');await pg.click('.shelf .nx');await pg.click('#mic');await ev("sayIt('Omar could find only 1 shoe')");await pg.wait_for_timeout(500);await ev("sayIt('he looked')");await s('en');await pg.click('#cx');await pg.click('#cx');await pg.click('#cx')
  print('mode',await ev("G.mode"))
  for l in('ar','en'):
   await ev(f"G.startCourse('{l}');G.step(20)");await s('jump'+l)
   for k in range(12):
    if k==2 and l=='ar':
      await ev("sayIt('بيتزا')");await pg.wait_for_timeout(3000);await s('jumpmiss')
    r=await ev("(async()=>{const r=await sayIt(G.course.t.w.join(' '));G.step(30);return [r,G.course.n]})()")
    if r[1]!=k+1:print('jump problem',k,r,await ev("JSON.stringify(G.course.t)"))
    if k==5:await s('jumpmid')
   await ev("G.step(60)");await s('jumpend');await pg.wait_for_timeout(300);await ev("G.step(3)");print('course',l,await ev("[!!G.course,JSON.stringify(G.S.jb),G.S.coins,G.mode]"))
  await ev("G.openChest(G.IS[0]);G.step(60)");await s('chest0');await pg.click('#sg');await pg.wait_for_timeout(300);await pg.click('#mic');await s('chest1');await ev("sayIt(G.O.t.w.join(' '))");await pg.wait_for_timeout(500);await ev("G.step(6)");await s('chest2');await pg.click('#nx')
  for f in('report','map','settings','missions'):
   await ev(f"G.{f}()");await s(f);await pg.click('#mx')
  await ev("G.addCoins(60000);G.S.gems=50;for(let k=0;k<200;k++){const p=G.getPads().find(p=>p.cost);if(!p)break;G.pl.x=p.x;G.pl.z=p.z;G.buy(p);G.step(10)}G.step(200)")
  print(await ev("[G.S.isl.length,Object.keys(G.S.items).length,G.S.coins]"))
  for i in range(12):
   await ev(f"G.pl.x=G.IS[{i}].x;G.pl.z=G.IS[{i}].z+3;G.pl.y=0;G.step(150)");await s(f'isl{i}')
   await ev(f"for(const q of G.ren?[1]:[]){{const s=G.IS[{i}];const o=new THREE.Vector3(s.x+4,24,s.z+34);G.cam.clearViewOffset();G.cam.position.copy(o);G.cam.lookAt(s.x,0,s.z-2);G.ren.render(G.cam.parent||G.scene||window.__sc,G.cam)}}") if 0 else None
  await b.close()
asyncio.run(main())
