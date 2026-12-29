import asyncio
from playwright.async_api import async_playwright
from t1 import A,U
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=A);pg=await b.new_page(viewport={'width':1366,'height':768})
  pg.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:400]))
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000)
  await pg.evaluate("localStorage.setItem('fatima-science-city-v1',JSON.stringify({started:1,coins:2500,les:Array(26).fill(3)}))")
  await pg.goto(U);await pg.wait_for_function('window.G');await pg.evaluate("document.querySelector('#go').click();G.step(5)")
  # jump: walk the real physics onto the right block, at several frame rates, one wrong landing first
  J="""([ci,fps,wrong])=>{G.startCourse('jump',ci);const c=G.course,dt=1/fps;let g=0,w=0;const seen=[];while(G.course===c&&!c.end&&g++<60000){let t;if(c.row.length){const right=c.row.find(r=>r.t===c.q.a),bad=c.row.find(r=>r.t!==c.q.a&&!r.dead);t=(wrong&&!w&&bad)?bad:right;if(new Set(c.q.o).size<3)return 'dup '+c.q.q}else t=c.pf.find(p=>p.fin);const n=c.n,m=c.miss;G.pl.x=t.x;G.pl.z=t.z;G.pl.y=t.top+1.2;G.pl.vy=0;c.lock=0;for(let k=0;k<fps*3&&c.n===n&&c.miss===m&&!c.end;k++)G.step(1,dt);if(c.miss>m){w=1;for(let k=0;k<fps*4;k++)G.step(1,dt)}}return[c.ok,c.miss,!!c.end,g]}"""
  for i,f in enumerate((20,60,75,120,144,60,60,60,60,60,60,60,60,60)):
   r=await pg.evaluate(J,[i,f,i%2==0]);
   if r[0]!=(15 if i==13 else 10) or not r[2]:print('JUMP BAD',i,r)
   if i==4:pass
   await pg.wait_for_timeout(120);await pg.evaluate("G.step(3)")
  print('jumps',await pg.evaluate("JSON.stringify(G.S.jump)"),await pg.evaluate("G.mode+!!G.course"))
  H="""(ci)=>{G.startCourse('hunt',ci);const c=G.course;let g=0;const names=[];let bad=0;while(G.course===c&&!c.end&&g++<400){const w=c.it.find(k=>!k.ok);if(!bad&&w){G.pl.x=w.g.position.x;G.pl.z=w.g.position.z;G.pl.y=0;G.step(2);bad=c.miss;G.pl.x=c.x;G.pl.z=1;G.step(20)}const k=c.it.find(k=>k.ok&&!k.off);if(!k){G.step(2);continue}G.pl.x=k.g.position.x;G.pl.z=k.g.position.z;G.pl.y=0;G.step(1)}return[c.rs.length,c.miss,!!c.end,c.rs.map(r=>r.t+':'+r.ok.length+'/'+r.no.length).join(' ')]}"""
  for i in range(13):
   r=await pg.evaluate(H,i);print(i,r) if (not r[2] or r[0]<2 or r[1]!=1) else None
   await pg.wait_for_timeout(120);await pg.evaluate("G.step(2)")
  print('hunts',await pg.evaluate("JSON.stringify(G.S.hunt)"))
  await pg.evaluate("G.startCourse('hunt',2);G.step(40)");await pg.screenshot(path='x_hunt.jpg',type='jpeg');await pg.click('#jx')
  await pg.evaluate("G.startCourse('jump',12);G.step(40)");await pg.screenshot(path='x_jump.jpg',type='jpeg');await pg.click('#jx')
  await pg.evaluate("G.report()");await pg.screenshot(path='x_rep.jpg',type='jpeg');await pg.click('#mx')
  await pg.evaluate("G.checkCert();G.cert()");await pg.screenshot(path='x_cert.jpg',type='jpeg');await pg.click('#mx')
  await pg.evaluate("G.settings()");await pg.screenshot(path='x_set.jpg',type='jpeg');await pg.click('#mx')
  for i in range(4):await pg.evaluate(f"(()=>{{G.S.coins=2000;const p=G.getPads().find(p=>p.k==='deco'&&p.i==={i});G.buy(p);G.step(80)}})()")
  print('deco',await pg.evaluate("G.S.deco.join()"))
  await pg.evaluate("G.S.look.out='o4';G.S.look.acc='a6';G.S.look.pet='p1';G.dress();G.step(30)");await pg.click('[data-t="out"]');await pg.click('[data-w="o3"]');await pg.click('[data-w="o4"]');await pg.evaluate("G.step(40)");await pg.screenshot(path='x_dress.jpg',type='jpeg');await pg.click('#dx')
  await pg.evaluate("G.startReview();G.step(9)");await pg.wait_for_timeout(300);await pg.screenshot(path='x_rev.jpg',type='jpeg')
  from t2 import SOLVE
  for _ in range(8):await pg.evaluate(SOLVE,False);await pg.click('#nx')
  print('review end mode',await pg.evaluate("G.mode"))
  await pg.evaluate("G.pl.x=0;G.pl.z=-92;G.pl.ry=Math.PI;G.step(60)");await pg.screenshot(path='x_hall.jpg',type='jpeg')
  await pg.evaluate("G.pl.x=0;G.pl.z=-30;G.step(60)");await pg.screenshot(path='x_mid.jpg',type='jpeg')
  await pg.evaluate("G.pl.x=0;G.pl.z=9;G.step(60)");await pg.screenshot(path='x_start.jpg',type='jpeg')
  for i in(3,7,9,12):await pg.evaluate(f"G.openCh(G.SH[{i}]);G.step(90)");await pg.screenshot(path=f'y_{i}.jpg',type='jpeg');await pg.evaluate("document.querySelector('#cx').click()")
  await b.close()
asyncio.run(main())
