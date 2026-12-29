import asyncio,random,sys
from playwright.async_api import async_playwright
from t1 import A,U
SOLVE="""(bad)=>{const O=G.O,q=O.q,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let n=0;const c=e=>{if(!e)throw new Error('no btn '+q.id+' '+q.k);e.click()};
const fit=()=>{const k=$('#card'),r=k.getBoundingClientRect(),e=[...k.querySelectorAll('*')].filter(x=>x.getBoundingClientRect().width).map(x=>x.getBoundingClientRect());const o=Math.max(...e.map(x=>x.right))-r.right,l=r.left-Math.min(...e.map(x=>x.left)),b=Math.max(...e.map(x=>x.bottom))-r.bottom;if(o>1||l>1||b>1||r.top<0||r.bottom>innerHeight+1)return[q.id,q.k,Math.round(o),Math.round(l),Math.round(b),Math.round(r.top)];return null};
const F=[];const f=()=>{const x=fit();x&&F.push(x)};f();
while(!O.end&&n++<200){const w=bad&&Math.random()<.5;
if(q.k==='c'){const b=$$('[data-o]:not([disabled])');const g=b.find(x=>O.o[x.dataset.o].t===q.o[0]);c(w?b.find(x=>x!==g):g)}
else if(q.k==='n'){const a=w?'7':String(q.a);for(const d of a)c($(`[data-d="${d}"]`));c($('[data-d=ok]'))}
else if(q.k==='w'){const L=q.a.replace(/ /g,'').split('');for(let j=0;j<L.length;j++){if(O.ok[j])continue;let i=O.t.findIndex(t=>!t.u&&t.c===L[j]);if(w)i=O.t.findIndex(t=>!t.u);if(i<0)i=O.t.findIndex(t=>!t.u);c($(`[data-t="${i}"]`))}c($('#ck'))}
else if(q.k==='s'){const it=O.it[0];c($(`[data-b="${w?(it.b+1)%q.o.length:it.b}"]`))}
else if(q.k==='o'){const b=$$('[data-r]');const g=b.find(x=>x.dataset.r===q.o[O.d.length]);c(w?b.find(x=>x!==g)||g:g)}
else if(q.k==='m'){const i=O.mt.findIndex(x=>!x);c($(`[data-ml="${i}"]`));const j=w?O.mt.findIndex((x,k)=>!x&&k!==i):i;c($(`[data-mr="${j}"]`))}
f()}
if(!O.end)throw new Error('stuck '+q.id);return[O.end,n,F]}"""
async def main(w=1366,h=768,shots=True,bad=False,chs=range(13)):
 async with async_playwright() as p:
  b=await p.chromium.launch(args=A);cx=await b.new_context(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=w<1000);pg=await cx.new_page()
  pg.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:400]));nf=[];pg.on('requestfailed',lambda r:nf.append(r.url.split('/')[-1]) if 'ABORT' not in (r.failure or '') else None)
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await pg.evaluate("document.querySelector('#go').click();G.step(3)")
  if await pg.query_selector('#dress.on'):await pg.click('#dx')
  F=[];parts=0;qs=0;res={}
  for i in chs:
   if not await pg.evaluate(f"G.SH[{i}].own"):print('NOT OPEN',i);break
   for j in(0,1):
    await pg.evaluate(f"G.openCh(G.SH[{i}]);G.step(2)")
    await pg.click(f'[data-l="{j}"]')
    while True:
     if await pg.query_selector('.part'):
      parts+=1
      x=await pg.evaluate("(()=>{const k=document.querySelector('#card'),r=k.getBoundingClientRect(),e=[...k.querySelectorAll('*')].filter(x=>x.getBoundingClientRect().width&&!x.closest('svg')).map(x=>x.getBoundingClientRect());return[Math.max(...e.map(x=>x.right))-r.right,r.left-Math.min(...e.map(x=>x.left)),Math.max(...e.map(x=>x.bottom))-r.bottom,-r.top,r.bottom-innerHeight,+k.firstChild.style.zoom]})()")
      if max(x[:5])>1:F.append(('part',i,j,x))
      if shots:await pg.evaluate("G.step(24)");await pg.wait_for_timeout(900);await pg.screenshot(path=f'p_{parts}.jpg',type='jpeg',quality=80)
      await pg.evaluate("G.O.old=1;G.showPart()");await pg.click('#nx');continue
     if await pg.query_selector('.fin'):
      await pg.click('#nx');break
     k=await pg.evaluate("G.O.q.k");
     if shots and res.get(k,0)<2:
      await pg.wait_for_timeout(300);await pg.screenshot(path=f'q_{k}{res.get(k,0)}.jpg',type='jpeg',quality=80)
     r=await pg.evaluate(SOLVE,bad);qs+=1;res[k]=res.get(k,0)+1
     if r[2]:F.append(r[2][0])
     await pg.click('#nx')
    await pg.wait_for_timeout(60);await pg.evaluate("G.step(4)")
    if await pg.evaluate("G.mode")=='card':await pg.evaluate("document.querySelector('#cx').click()")
  print(w,h,'bad' if bad else 'good','parts',parts,'qs',qs,res,'coins',await pg.evaluate("G.S.coins"),'les',await pg.evaluate("G.S.les.join('')"),'hall',await pg.evaluate("G.SH[13].own"),'missing audio',len(set(nf)),'overflow',len(F),F[:5]);await b.close()
if __name__=='__main__':
 if len(sys.argv)>1:
  for a in sys.argv[1:]:
   w,h=map(int,a.split('x'));asyncio.run(main(w,h,False,True))
 else:asyncio.run(main())
