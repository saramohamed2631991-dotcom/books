import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
U='file:///home/claude/dw/out/index.html?test'
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG);pg=await b.new_page(viewport={'width':1100,'height':640});pg.on('pageerror',lambda e:print('ERR',e.stack[:400]));names=[]
  async def s(n,w=450):
   await pg.wait_for_timeout(w);await pg.screenshot(path=f's_{n}.jpg',type='jpeg',quality=80);names.append(n)
  ev=pg.evaluate
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await ev("G.step(5)");await s('menu');await pg.click('#go');await ev("G.step(40)");await s('dress');await pg.click('#dx');await ev("G.step(50)");await s('home')
  await ev("G.openJob(G.IS[0].st.ar);G.setQ({id:'a0w0',ty:'dict'});G.step(60)")
  for c in'مكتبه':await ev(f"G.type('{c}')")
  await ev("G.submit();G.step(3)");await s('ar1')
  await ev("G.type('b');G.type('b');G.type('ة');G.submit()");await ev("G.step(5)");await s('ar2')
  await ev("G.setQ({id:'a0s1',ty:'dict'});for(const c of 'في الحديقة شجرة كبيرة')G.type(c);G.submit();G.step(8)");await s('arwin')
  await pg.click('#nx');print('next',await ev("[G.O.c.ty,G.O.done,G.S.coins]"));await pg.click('#cx')
  await ev("G.openJob(G.IS[0].st.en);G.setQ({id:'e0s0',ty:'dict'});G.step(60)")
  await pg.keyboard.type('we made a cake at home');await pg.keyboard.press('Enter');await ev("G.step(3)");await s('en1')
  for _ in range(22):await pg.keyboard.press('Backspace')
  await pg.keyboard.type('We made a cake at home.');await pg.keyboard.press('Enter');await ev("G.step(6)");await s('enwin');await pg.keyboard.press('Enter');await pg.keyboard.press('Escape')
  # keyboard layout to Arabic
  await ev("G.openJob(G.IS[0].st.ar);G.setQ({id:'a0w4',ty:'dict'})");await pg.keyboard.type('vshgm');print('typed',await ev("G.O.val"));await ev("G.submit();G.submit();G.submit()");print('reveal',await ev("[G.O.done,JSON.stringify(G.S.miss),G.O.pay]"));await s('reveal');await pg.click('#cx')
  # shop purchase
  await ev("G.addCoins(500);G.refreshPads();const p=G.getPads().find(p=>p.k==='item');G.pl.x=p.x;G.pl.z=p.z;G.step(3)");await s('padbuy');await pg.keyboard.press('Enter');await ev("G.step(14)");await s('drop');await ev("G.step(60)")
  await ev("const p=G.getPads().find(p=>p.k==='isl');G.pl.x=p.x;G.pl.z=p.z;G.step(3)");await pg.keyboard.press('Enter');await ev("G.step(40)");await s('island');await ev("G.step(80)");print('isl',await ev("[G.S.isl,G.S.coins,Object.keys(G.S.items)]"))
  # walk over the bridge
  await ev("G.pl.x=-14;G.pl.z=0;G.key.KeyD=1;for(let i=0;i<200;i++){G.pl.ry=0;G.step(1)}G.key.KeyD=0");print('walked to',await ev("[G.pl.x,G.pl.z]"))
  # chest
  await ev("G.openChest(G.IS[0]);G.step(60)");await s('chest');await ev("for(const c of G.O.it.a)G.type(c);G.submit();G.step(20)");await s('chest2');print('chest',await ev("[G.O.done,G.S.gems,G.S.chest]"));await pg.click('#nx');await ev("G.step(5)")
  await ev("G.missions()");await s('mis');await pg.click('#mx');await ev("G.map()");await s('map');await pg.click('#mx');await ev("G.report()");await s('rep');await pg.click('#mx')
  await ev("G.startCourse('ar');G.step(40)");await s('jump');await pg.click('#jx')
  # everything
  await ev("""()=>{const S=JSON.parse(localStorage.getItem('fatima-word-islands-v1'));S.isl=[0,1,2,3,4,5,6,7];S.items={};for(let i=0;i<8;i++)for(let j=0;j<6;j++)S.items[i+'-'+j]=1;S.look.veh='v5';S.look.pet='panda';S.gems=9;S.words=321;localStorage.setItem('fatima-word-islands-v1',JSON.stringify(S))}""")
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await pg.click('#go')
  for i in range(8):
   await ev(f"G.pl.x=G.IS[{i}].x+1;G.pl.z=G.IS[{i}].z+15;G.step(70)");await s(f'I{i}');print(i,await ev("[G.ren.info.render.calls,G.ren.info.render.triangles]"))
  for v in('v1','v2','v3','v4','v6'):
   await ev(f"G.S.look.veh='{v}';G.S.look.out='o4';G.pl.x=-28;G.pl.z=2;G.pl.ry=2.4;G.makePlayer();G.step(40)");await s(v)
  await ev("G.cert()");await s('cert');await pg.click('#mx');await ev("document.querySelector('#dx')||0;G.dress();document.querySelector('[data-t=pet]').click();G.step(60)");await s('pets')
  await b.close()
  for part in range(0,len(names),12):
   im=[Image.open(f's_{n}.jpg') for n in names[part:part+12]];o=Image.new('RGB',(2100,4*408))
   for i,m in enumerate(im):o.paste(m.resize((700,407)),((i%3)*700,i//3*408))
   o.save(f'm{part//12}.jpg',quality=84)
  print(names)
if __name__=="__main__":asyncio.run(main())
