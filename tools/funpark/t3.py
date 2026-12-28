import asyncio
from playwright.async_api import async_playwright
U='file:///home/claude/mult/out/index.html?test'
SOLVE="()=>{const o=G.O,k=o.step;for(let c=0;c<String(o.r[k]).length;c++)if(!o.ok[k][c]){G.typeD(String(Math.floor(o.r[k]/10**c)%10))}G.typeD('ok')}"
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=await b.new_page(viewport={'width':1100,'height':640});pg.on('pageerror',lambda e:print('ERR',e));ev=pg.evaluate
  await pg.goto(U);await pg.wait_for_function('window.G');await pg.click('#go');await pg.click('#dx')
  # walk with real act button
  await ev("const p=G.getPads().find(p=>p.k==='work');G.pl.x=p.x;G.pl.z=p.z;G.step(5)");await ev("document.querySelector('#act').click()");await ev("G.step(110)")
  # real keyboard, right to left, with a carry note and Arabic digit
  r=await ev("G.O.r");k=list(reversed(str(r[0])))
  await pg.keyboard.press('ArrowUp');await pg.keyboard.press('3');print('note',await ev("G.O.nt[0]"))
  for d in k:await pg.keyboard.press(d)
  await pg.keyboard.press('Enter');print('step',await ev("[G.O.step,G.S.coins]"))
  # leave and come back keeps the step
  await pg.click('#cx');await ev("G.step(5);G.openShop(G.SH[0]);G.step(110)");print('kept',await ev("[G.O.step,G.O.r]"),r)
  # three wrong answers in step 2
  for n in range(3):
   await ev("()=>{const o=G.O;for(let c=0;c<String(o.r[1]).length;c++)if(!o.ok[1][c])G.typeD(String((Math.floor(o.r[1]/10**c)+1)%10));G.typeD('ok')}")
   print('wrong',n+1,await ev("[G.O.step,G.S.coins,G.O.hint,document.querySelector('#toast').textContent]"))
  await ev(SOLVE);print('done',await ev("[G.O.done,G.O.won,G.S.coins,G.S.served]"))
  # buy with the money sum
  await ev("document.querySelector('#cx').click()")
  await ev("G.S.coins=100;G.refreshPads();const p=G.getPads().find(p=>p.k==='buy');G.pl.x=p.x;G.pl.z=p.z;G.pl.y=0;G.step(3)");await ev("document.querySelector('#act').click()")
  for d in '40':await pg.keyboard.press(d)
  await pg.keyboard.press('Enter');await ev("G.step(120)");print('bought',await ev("[G.S.shops,G.S.coins,G.mode]"));await pg.screenshot(path='q1.jpg',type='jpeg')
  # balloon
  await ev("G.S.shops=[0,1,2,3,4,5,6,7];G.S.deco=[0,1,2];G.S.coins=1600;G.refreshPads();const p=G.getPads().find(p=>p.k==='deco');G.pl.x=p.x;G.pl.z=p.z;G.pl.y=0;G.step(3)");await ev("document.querySelector('#act').click()")
  for d in '100':await pg.keyboard.press(d)
  await pg.keyboard.press('Enter');await ev("G.step(50)")
  await ev("()=>{let i=0;while(i++<900&&G.DE[3].so.top>.5)G.step(1);while(i++<1800&&G.DE[3].so.top<=.5&&G.DE[3].so.top<1)break}");await ev("G.step(20)");await pg.screenshot(path='q2.jpg',type='jpeg')
  await ev("G.pl.x=0;G.pl.z=-60;G.pl.y=1");Y=[]
  for i in range(14):
   await ev("G.step(20)");Y.append(await ev("+G.pl.y.toFixed(1)"))
   if max(Y)==Y[-1] and Y[-1]>9:await pg.screenshot(path='q3.jpg',type='jpeg')
  print('balloon',Y)
  await ev("localStorage.setItem('fatima-fun-park-v1',JSON.stringify({started:1,coins:0,shops:[0,1,2,3,4,5,6,7]}))");await pg.goto(U);await pg.wait_for_function('window.G');await ev("document.querySelector('#go').click()")
  # many full rounds on every ride with stars going up
  print('rounds',await ev("()=>{let n=0;for(let i=0;i<8;i++)for(const l of[0,5,10,15,20]){G.S.lv[i]=l;G.openShop(G.SH[i]);G.step(100);for(let k=0;k<3;k++){const o=G.O;for(let c=0;c<String(o.r[k]).length;c++)if(!o.ok[k][c])G.typeD(String(Math.floor(o.r[k]/10**c)%10));G.typeD('ok');G.step(3)}if(G.O.done==='good')n++;document.querySelector('#cx').click();G.SH[i].last=0}return n}"),'/ 40')
  await b.close()
asyncio.run(main())
