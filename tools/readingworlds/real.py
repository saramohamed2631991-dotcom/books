import asyncio
from playwright.async_api import async_playwright
U=''+__import__('sys').argv[1]+''
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
MOCK="""window.__rec=null;class SR{constructor(){this.r=[]}start(){window.__rec=this;this.on=1}abort(){this.on=0}stop(){this.on=0;this.onend&&this.onend()}
 feed(t,fin){if(!this.on)return;if(!this.open){this.r.push(null);this.open=1}const a=[{transcript:t}];a.isFinal=!!fin;this.r[this.r.length-1]=a;if(fin)this.open=0;this.onresult&&this.onresult({results:this.r})}}
window.SpeechRecognition=window.webkitSpeechRecognition=SR;
window.sayIt=async(t,ms=5,fin=1)=>{const w=t.split(/\\s+/);let r=window.__rec;for(let i=1;i<=w.length;i++){if(window.__rec!==r||!r)return 'recchg';r.feed(w.slice(0,i).join(' '),fin&&i===w.length);await new Promise(q=>setTimeout(q,ms))}return 'ok'};"""

async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG,executable_path='/usr/bin/google-chrome');c=await b.new_context(viewport={'width':900,'height':560});pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',e.stack[:400]));pg.on('requestfailed',lambda r:print('FAIL',r.url));await pg.add_init_script(MOCK);ev=pg.evaluate
  r=await pg.goto(U);print(r.status if r else '',await pg.title());await pg.wait_for_selector('#load',state='detached',timeout=60000);await pg.click('#go');await pg.click('#dx');await pg.wait_for_timeout(1500)
  await ev("pl.x=-37;pl.z=-3.6");await pg.wait_for_timeout(2500);print(await pg.inner_text('#act'));await pg.keyboard.press('Enter');await pg.wait_for_timeout(800)
  for _ in range(3):await pg.keyboard.press('Enter');await pg.wait_for_timeout(500)
  for k in range(6):
   await ev("sayIt(O.t.w.join(' '),60)");await pg.wait_for_timeout(1600)
  print(await ev("[O.mode,S.coins,S.words.ar]"));await pg.screenshot(path='live.jpg',type='jpeg');await pg.reload();await pg.wait_for_selector('#load',state='detached');print('saved',await ev("[S.coins,JSON.stringify(S.st)]"))
  await b.close()
asyncio.run(main())
