import asyncio
from playwright.async_api import async_playwright
from pt import ARG
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG[:-1]);pg=await b.new_page(viewport={'width':500,'height':330});pg.on('pageerror',lambda e:print('ERR',e.stack[:300]))
  bad=[];pg.on('requestfailed',lambda r:bad.append(r.url));req=[];pg.on('request',lambda r:req.append(r.url) if '.mp3' in r.url else None)
  await pg.goto('http://localhost:8123/emb.html');f=pg.frames[1];await f.wait_for_selector('#go');await f.wait_for_function("!document.querySelector('#load')");await f.evaluate("()=>{const o=HTMLMediaElement.prototype.play;window.PLOG=[];HTMLMediaElement.prototype.play=function(){const p=o.call(this);p.then(()=>PLOG.push('ok '+this.src.split('/').pop()+' '+this.playbackRate),e=>PLOG.push(e.name+' '+this.src.split('/').pop()));return p}}")
  await f.click('#go');await f.click('#dx')
  for _ in range(90):
   x,z,c,n=await f.evaluate("[pl.x,pl.z,cy,near&&near.k]")
   if n=='work':break
   import math
   dx,dz=-37-x,-3.6-z;ix=math.cos(c)*dx-math.sin(c)*dz;iy=-math.sin(c)*dx-math.cos(c)*dz
   k=('d' if ix>0 else 'a') if abs(ix)>abs(iy) else ('w' if iy>0 else 's')
   await pg.keyboard.down(k);await pg.wait_for_timeout(260);await pg.keyboard.up(k)
  print('near',n,x,z)
  if 'block' in await f.evaluate("document.querySelector('#act').style.display"):
   await pg.keyboard.press('Enter');await pg.wait_for_timeout(2500)
   if await f.query_selector('[data-s="1"]'):
    await f.click('[data-s="1"]');await pg.wait_for_timeout(1500)
    for c in'مكت':await f.click(f'[data-k="{c}"]')
    print('val',await f.inner_text('#inp'));await f.click('[data-k=ok]');await pg.wait_for_timeout(1500)
  await pg.screenshot(path='real.png');print(await f.evaluate("PLOG"),bad[:3],req[:5]);await b.close()
asyncio.run(main())
