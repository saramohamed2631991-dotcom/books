import asyncio
from playwright.async_api import async_playwright
U='file:///home/claude/city/out/index.html?test'
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=A);pg=await b.new_page(viewport={'width':1366,'height':768})
  pg.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:300]))
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await pg.evaluate('G.step(5)');await pg.screenshot(path='s_menu.jpg',type='jpeg')
  await pg.evaluate("localStorage.setItem('fatima-science-city-v1',JSON.stringify({started:1,coins:900,les:Array(26).fill(3),jump:{0:1,3:1},deco:[0,1,2,3]}))")
  await pg.goto(U);await pg.wait_for_function('window.G');await pg.evaluate("document.querySelector('#go').click();G.step(20)")
  await pg.screenshot(path='s_play.jpg',type='jpeg')
  for i in range(13):
   await pg.evaluate(f"G.openCh(G.SH[{i}]);G.step(75)");await pg.screenshot(path=f's_{i}.jpg',type='jpeg');await pg.evaluate("document.querySelector('#cx').click()")
  await pg.evaluate("G.pl.x=-4;G.pl.z=-102;G.step(3)");await pg.evaluate("(()=>{G.cam.position.set(0,0,0)})();G.step(40)");await pg.screenshot(path='s_hall.jpg',type='jpeg')
  await b.close()
if __name__=="__main__":asyncio.run(main())
