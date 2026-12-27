import asyncio
from playwright.async_api import async_playwright
from PIL import Image
U='file://'+__import__('os').getcwd()+'/out/index.html?test'
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=await b.new_page(viewport={'width':1100,'height':640});pg.on('pageerror',lambda e:print('ERR',e))
  names=[]
  async def s(n,w=350):
   await pg.wait_for_timeout(w);await pg.screenshot(path=f's_{n}.jpg',type='jpeg',quality=80);names.append(n)
  await pg.goto(U);await pg.wait_for_function('window.G');await pg.click('#go');await pg.click('#dx')
  ev=pg.evaluate
  # real play: solve juice through UI, right and wrong
  await ev("G.openShop(G.SH[0]);G.step(90)")
  await ev("G.num('1');G.num('ok')");await s('wrong')
  await ev("while(!G.O.done){String(G.O.q.steps[G.O.step].ans).split('').forEach(d=>G.num(d));G.num('ok')}G.step(8)");await s('win')
  print('coins',await ev("G.S.coins"))
  await pg.click('#nx');await ev("G.step(160)");print('next',await ev("[!!G.O&&!G.O.done,G.mode]"));await pg.click('#cx')
  # purchase flow
  await ev("G.S.coins=100;G.refreshPads();const p=G.getPads().find(p=>p.k==='buy');G.pl.x=p.x;G.pl.z=p.z;G.pl.y=0;G.step(3)");await s('buypad')
  await ev("document.querySelector('#act').click()");await s('buycard');await ev("String(40).split('').forEach(d=>G.num(d));G.num('ok');G.step(25)");await s('drop');await ev("G.step(90)");print('shops',await ev("[G.S.shops,G.S.coins]"))
  # jump by keys
  await ev("""()=>{G.startCourse('math');G.step(20);window.RR=[];for(let n=0;n<11&&G.course;n++){const c=G.course;const t=c.n<10?c.row.find(r=>r.t===c.q.a):c.pf.find(p=>p.fin);const n0=c.n;let j=0;for(let i=0;i<120&&G.course&&(c.n===n0&&!c.end);i++){const dx=t.x-G.pl.x,dz=t.z-G.pl.z;const k=G.key;k.KeyD=dx>.25;k.KeyA=dx<-.25;k.KeyW=dz<-.25;k.KeyS=dz>.4;const src=c.pf.filter(p=>!p.dead&&Math.abs(p.x-G.pl.x)<p.w/2+.2&&Math.abs(p.z-G.pl.z)<p.d/2+.2&&Math.abs(p.top-G.pl.y)<.2)[0];if(src&&src!==t&&G.pl.z<src.z-src.d/2+.6){dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}))}G.step(1)}RR.push([c.n,c.miss])}for(const k in G.key)G.key[k]=0}""")
  print('jump',await ev("[JSON.stringify(RR),G.S.best,G.S.coins]"));await pg.wait_for_timeout(300)
  await ev("G.startCourse('word');G.step(30)");await s('course');await ev("G.key.KeyA=1;G.key.KeyW=1;G.step(18);dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));G.step(10);");await s('course2');await ev("G.key.KeyA=0;G.key.KeyW=0;G.step(120)");print('after fall y',await ev("[G.pl.y,G.course&&G.course.miss]"));await pg.click('#jx')
  # everything owned
  await ev("""()=>{const S=JSON.parse(localStorage.getItem('fatima-shop-empire-v1'));S.shops=[0,1,2,3,4,5,6,7];S.deco=[0,1,2,3];S.lv={0:12,1:12,2:12,3:12,4:12,5:12,6:12,7:12};S.coins=2345;S.look.pet='p1';S.look.hair='h3';S.look.out='o1';S.look.oc=0;S.look.acc='a3';S.look.hc=0;localStorage.setItem('fatima-shop-empire-v1',JSON.stringify(S))}""")
  await pg.goto(U);await pg.wait_for_function('window.G');await pg.click('#go');await ev("G.pl.z=2;G.step(60)");await s('full');print('calls',await ev("[G.ren.info.render.calls,G.ren.info.render.triangles]"))
  await ev("G.pl.z=-34;G.pl.x=2;G.step(60)");await s('palace')
  for i in(3,4,7,5):
   await ev(f"G.openShop(G.SH[{i}]);G.step(110)");await s(f'sh{i}');await pg.click('#cx')
  await ev("G.report()");await s('report');await pg.click('#mx');await ev("G.cert()");await s('cert')
  im=[Image.open(f's_{n}.jpg') for n in names];rows=(len(im)+2)//3;o=Image.new('RGB',(2400,rows*466))
  for i,m in enumerate(im):o.paste(m.resize((800,466)),((i%3)*800,i//3*466))
  o.save('m.jpg',quality=84);print(names)
  # sizes: overflow check
  bad=0
  for w,h in((320,480),(360,640),(390,844),(844,390),(768,1024),(1024,768),(1366,768),(1920,1080),(390,292)):
   await pg.close();pg=await b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=w<900);pg.on('pageerror',lambda e:print('ERR',e))
   await pg.goto(U);await pg.wait_for_function('window.G');await pg.evaluate("document.querySelector('#go').click()");await pg.evaluate("G.step(3)")
   await pg.screenshot(path=f'z_{w}x{h}_p.jpg',type='jpeg')
   for i in range(8):
    for t in(0,20):
     await pg.evaluate(f"G.S.lv[{i}]={t};G.openShop(G.SH[{i}]);G.step(110);G.O.hint='لاختبار التلميح هنا';G.draw()");await pg.wait_for_timeout(420)
     z=await pg.evaluate("(()=>{const c=document.querySelector('#card'),r=c.getBoundingClientRect(),n=c.firstChild.getBoundingClientRect();return [c.scrollHeight-c.clientHeight,c.scrollWidth-c.clientWidth,Math.round(r.top),Math.round(innerHeight-r.bottom),+c.firstChild.style.zoom]})()")
     if z[0]>3 or z[1]>3 or z[2]<0 or z[3]<0:bad+=1;print(w,h,i,t,z)
     if (i,t) in((4,0),(7,20)):await pg.screenshot(path=f'z_{w}x{h}_{i}.jpg',type='jpeg')
     await pg.evaluate("document.querySelector('#cx').click()")
   await pg.evaluate("G.dress();G.step(60)");await pg.wait_for_timeout(400);await pg.screenshot(path=f'z_{w}x{h}_d.jpg',type='jpeg')
  print('bad',bad);await b.close()
asyncio.run(main())
