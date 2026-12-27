import asyncio
from playwright.async_api import async_playwright
from PIL import Image
from pt import U,ARG
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG);bad=0;shots=[]
  for w,h in((320,480),(360,640),(390,844),(844,390),(768,1024),(1024,768),(1366,768),(1920,1080),(390,292)):
   pg=await b.new_page(viewport={'width':w,'height':h},has_touch=True,is_mobile=w<900);pg.on('pageerror',lambda e:print('ERR',e.stack[:300]))
   await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await pg.evaluate("G.ren.setPixelRatio(.5);document.querySelector('#go').click();document.querySelector('#dx').click();G.step(20)")
   async def sh(n):
    f=f'z_{w}_{n}.jpg';await pg.screenshot(path=f,type='jpeg');shots.append(f)
   await sh('home')
   ov=await pg.evaluate("(()=>{const r=q=>document.querySelector(q).getBoundingClientRect(),a=['#coins','#btns','#goal','#bm'].map(q=>[q,r(q)]),o=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const x=a[i][1],y=a[j][1];if(x.left<y.right&&y.left<x.right&&x.top<y.bottom&&y.top<x.bottom)o.push(a[i][0]+a[j][0])}return o})()")
   if ov:print(w,h,'HUD overlap',ov)
   for t in('a0w0','a2s4','a7s7','e5s0','e7s7','e6w0'):
    for ty in('dict','fix','tran')if t[2]=='w'else('dict',):
     r=await pg.evaluate("""([t,ty])=>{const l=t[0]==='a'?'ar':'en';if(G.mode==='card')document.querySelector('#cx').click();G.openJob(G.IS[0].st[l]);G.setQ({id:t,ty,par:t[1]==='7'?1:0});const out=[];const m=n=>{const c=document.querySelector('#card'),r=c.getBoundingClientRect();out.push([n,c.scrollHeight-c.clientHeight,c.scrollWidth-c.clientWidth,Math.round(r.height),+c.firstChild.style.zoom])};m('q');const a=G.O.it.a;for(const c of a.slice(0,-2)+a.slice(-1)+'xx')G.type(c);G.submit();G.submit();m('hint2');window._q=1;return out}""",[t,ty])
     await pg.wait_for_timeout(420)
     rr=await pg.evaluate("(()=>{const r=document.querySelector('#card').getBoundingClientRect(),k=document.querySelector('[data-k]').getBoundingClientRect();return[Math.round(r.top),Math.round(innerHeight-r.bottom),Math.round(k.width),Math.round(k.height)]})()")
     if any(x[1]>3 or x[2]>3 for x in r) or rr[0]<0 or rr[1]<0:bad+=1;print(w,h,t,ty,r,rr)
     if t in('a7s7','e7s7'):await pg.evaluate("G.step(50)");await sh(t);print(w,h,'key',rr[2:],'zoom',r[-1][4])
   await pg.evaluate("document.querySelector('#cx').click();G.dress();document.querySelector('[data-t=pet]').click();G.step(60)");await pg.wait_for_timeout(400);await sh('dress');await pg.evaluate("document.querySelector('#dx').click();G.map()");await sh('map');await pg.evaluate("document.querySelector('#mx').click();G.startCourse('en');G.step(30)");await sh('jump')
   r=await pg.evaluate("(()=>{const r=document.querySelector('#jbar').getBoundingClientRect();return[r.left,innerWidth-r.right,document.querySelector('#jbar').scrollWidth-document.querySelector('#jbar').clientWidth]})()")
   if min(r[:2])<0 or r[2]>2:print(w,h,'jbar',r)
   await pg.close()
  print('bad',bad);await b.close()
  o=Image.new('RGB',(1980,9*300),'#222')
  for i,f in enumerate(shots):
   m=Image.open(f);m.thumbnail((326,296));o.paste(m,((i%6)*330,i//6*300))
  o.save('z.jpg',quality=85)
asyncio.run(main())
