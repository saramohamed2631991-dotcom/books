import asyncio
from playwright.async_api import async_playwright
from PIL import Image
U='file:///home/claude/mult/out/index.html?test'
SEED="localStorage.setItem('fatima-fun-park-v1',JSON.stringify({started:1,coins:300,shops:[0,1,2,3,4,5,6,7],deco:[0,1,2,3],lv:{0:0,5:20,7:20},cert:[3,6,8]}))"
SOLVE="()=>{const o=G.O,k=o.step;for(let c=0;c<String(o.r[k]).length;c++)if(!o.ok[k][c]){G.typeD(String(Math.floor(o.r[k]/10**c)%10))}G.typeD('ok')}"
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  im={};bad=0
  for w,h in((320,480),(360,640),(390,844),(844,390),(768,1024),(1024,768),(1366,768),(1920,1080),(390,292)):
   cx=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=w<900);pg=await cx.new_page();pg.on('pageerror',lambda e:print('ERR',e))
   await pg.goto(U);await pg.wait_for_function('window.G');await pg.evaluate(SEED);await pg.goto(U);await pg.wait_for_function('window.G');await pg.evaluate("document.querySelector('#go').click()");await pg.evaluate("G.step(3)")
   for i in(0,5,7):
    await pg.evaluate(f"G.openShop(G.SH[{i}]);G.step(110)")
    for st in range(4):
     await pg.evaluate("G.O.done||(G.O.hint='٦ × ٤ = ٢٤، ثم نضيف ٤ المحمول = ٢٨',G.draw())");await pg.wait_for_timeout(430)
     z=await pg.evaluate("(()=>{const c=document.querySelector('#card'),r=c.getBoundingClientRect(),q=[...c.querySelectorAll('*')].map(e=>e.getBoundingClientRect());return [c.scrollHeight-c.clientHeight,c.scrollWidth-c.clientWidth,Math.round(r.top),Math.round(innerHeight-r.bottom),+c.firstChild.style.zoom,Math.round(Math.max(...q.map(x=>x.bottom))-r.bottom),Math.round(Math.max(...q.map(x=>x.right))-r.right)]})()")
     if z[0]>2 or z[1]>2 or z[2]<0 or z[3]<0 or z[5]>0 or z[6]>0:bad+=1;print(w,h,i,st,z)
     if (i,st) in((5,1),(7,3)):
      await pg.evaluate("G.step(20)");f=f'z_{w}x{h}_{i}.jpg';await pg.screenshot(path=f,type='jpeg',quality=85);im[f]=z[4]
     if st<3:await pg.evaluate(SOLVE)
    await pg.evaluate("document.querySelector('#cx').click()")
   if w==390 and h==844:await pg.evaluate("G.pl.z=0;G.step(60)");await pg.screenshot(path='z_play.jpg',type='jpeg')
   if w==1366:
    await pg.evaluate("G.pl.x=0;G.pl.z=-60;G.pl.y=.6;G.step(420)");print('bal',await pg.evaluate("[G.pl.y,G.pl.x]"));await pg.screenshot(path='z_bal.jpg',type='jpeg');await pg.evaluate("G.pl.x=0;G.pl.z=-42;G.pl.y=0;G.step(30)");await pg.screenshot(path='z_bal2.jpg',type='jpeg')
   await cx.close()
  print('bad',bad,im)
  fs=[f'z_{a}_5.jpg' for a in('320x480','360x640','390x844','844x390','768x1024','1024x768','1366x768','390x292')]+['z_390x844_7.jpg','z_844x390_7.jpg','z_play.jpg','z_bal.jpg','z_bal2.jpg'];x=0;y=0;o=Image.new('RGB',(2100,1500))
  for f in fs:
   m=Image.open(f);k=490/m.height;k=min(k,520/m.width);m=m.resize((int(m.width*k),int(m.height*k)))
   if x+m.width>2100:x=0;y+=500
   o.paste(m,(x,y));x+=m.width+8
  o.save('sz.jpg',quality=88);await b.close()
asyncio.run(main())
