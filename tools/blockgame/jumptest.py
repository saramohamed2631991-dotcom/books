import asyncio,re,sys
from playwright.async_api import async_playwright
src=open('playtest.py').read();js=re.search(r'await ev\("""(\(\)=>\{G.startCourse.*?)"""\)',src,re.S).group(1)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=await b.new_page(viewport={'width':200,'height':150});pg.on('pageerror',lambda e:print('ERR',e))
  await pg.goto('file://'+__import__('os').getcwd()+'/out/index.html?test');await pg.wait_for_function('window.G');await pg.evaluate("document.querySelector('#go').click();document.querySelector('#dx').click();G.ren.render=()=>{}")
  for hz in(20,25):
   out=[]
   for i in range(4):
    j=js.replace("n<11","n<22").replace("'math'","'math'" if i%2 else "'word'").replace('i<120',f'i<{hz*5}').replace('G.step(1)',f'G.step(1,1/{hz})')
    await pg.evaluate(j);out.append(await pg.evaluate("RR[RR.length-1][0]+(G.course&&!G.course.end?' STUCK':' done')"));await pg.wait_for_timeout(120);await pg.evaluate("G.course&&document.querySelector('#jx').click()")
   # one landing on a wrong answer must drop her and bring her back
   w=await pg.evaluate(f"(()=>{{let ok=0;for(let k=0;k<20;k++){{G.startCourse('math');G.step(10);const w=G.course.row.find(r=>r.t!==G.course.q.a);G.pl.x=w.x;G.pl.z=w.z;G.pl.y=w.top+1+Math.random();G.pl.vy=0;G.step({hz*4},1/{hz});if(G.course.miss===1&&G.course.n===0&&G.pl.z===0)ok++;document.querySelector('#jx').click()}}return ok}})()")
   print(hz,'Hz',out,'wrong handled',w,'/20')
  await b.close()
asyncio.run(main())
