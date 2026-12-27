import asyncio
from playwright.async_api import async_playwright
from pt import U,ARG
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG);pg=await b.new_page(viewport={'width':300,'height':200});pg.on('pageerror',lambda e:print('ERR',e.stack[:500]))
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await pg.evaluate("G.ren.render=()=>{};document.querySelector('#go').click();document.querySelector('#dx').click();HTMLMediaElement.prototype.play=()=>Promise.resolve()")
  # full playthrough: write, earn, buy everything; report number of answers
  print(await pg.evaluate("""()=>{let q=0,log=[],ty={};const all=()=>G.S.isl.length===8&&Object.keys(G.S.items).length===48;const seen=new Set();
   while(!all()&&q<6000){for(const l of['ar','en']){const st=G.IS[G.S.isl[G.S.isl.length-1]].st[l];G.openJob(st);for(let k=0;k<5;k++){const O=G.O;q++;seen.add(O.it.id);ty[O.c.ty]=(ty[O.c.ty]||0)+1;if(Math.random()<.25){G.type(l==='ar'?'ب':'b');G.submit();while(G.O.val)G.type('b')}for(const c of O.it.a)G.type(c);if(G.O.val!==O.it.a&&l==='en'){G.O.val=O.it.a}G.submit();if(G.O.done!=='good')return'FAIL '+JSON.stringify([O.it,G.O.val,G.O.hint]);document.querySelector('#nx').click();G.step(1)}document.querySelector('#cx').click()}
    for(let z=0;z<9;z++){const p=G.getPads().find(p=>p.k==='isl'&&G.S.coins>=p.cost)||G.getPads().find(p=>p.k==='item'&&G.S.coins>=p.cost&&(G.S.isl.length>7||p.cost<60));if(!p)break;G.pl.x=p.x;G.pl.z=p.z;G.pl.y=0;G.buy(p);G.step(30);if(p.k==='isl')log.push([p.s.i,q])}}
   return JSON.stringify({q,log,ty,words:G.S.words,seen:seen.size,coins:G.S.coins})}"""))
  # every pad is reachable on foot and nobody gets stuck (flood fill with real collision boxes)
  print(await pg.evaluate("""()=>{const a=.55,ok=(x,z)=>G.inWalk(x,z)&&!G.solids.some(s=>s.top>1.05&&Math.abs(x-s.x)<s.w/2+a&&Math.abs(z-s.z)<s.d/2+a);const S=new Set(),q=[[-28,9]],st=.6;const K=(x,z)=>Math.round(x/st)+','+Math.round(z/st);S.add(K(-28,9));while(q.length){const[x,z]=q.pop();for(const[dx,dz]of[[st,0],[-st,0],[0,st],[0,-st]]){const X=x+dx,Z=z+dz,k=K(X,Z);if(!S.has(k)&&ok(X,Z)){S.add(k);q.push([X,Z])}}}
   const bad=[];const chk=(n,x,z)=>{let f=0;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(S.has(K(x+i*st,z+j*st)))f++;if(f<8)bad.push([n,f])};G.S.chest={};G.refreshPads();for(const p of G.getPads())chk(p.k,p.x,p.z);for(const s of G.IS)G.SPOT.forEach(([x,z],j)=>chk('spot'+s.i+'-'+j,s.x+x+(j===2?-1.4:j===3?1.4:0),s.z+z+(z>0?(j<2?-4.6:-6.2):6.2)));return JSON.stringify({cells:S.size,bad})}"""))
  # drive with real keys over the first bridge, fast car
  print(await pg.evaluate("""()=>{G.S.look.veh='v5';G.makePlayer();const o=[];for(const dt of[1/20,1/60,1/240]){G.pl.x=-28;G.pl.z=0;let m=0;for(let i=0;i<12/dt;i++){for(const k of['KeyW','KeyA','KeyS','KeyD'])G.key[k]=0;G.key[['KeyW','KeyA','KeyS','KeyD'][Math.floor(i*dt/1.3)%4]]=1;G.step(1,dt);if(!G.inWalk(G.pl.x,G.pl.z))m++}o.push([m,Math.round(G.pl.x),Math.round(G.pl.z)])}for(const k in G.key)G.key[k]=0;return JSON.stringify(o)}"""))
  JS="""(hz,l)=>{G.startCourse(l);G.step(20);for(let n=0;n<22&&G.course&&!G.course.end;n++){const c=G.course;const t=c.n<10?c.row.find(r=>r.t===c.q.a):c.pf.find(p=>p.fin);const n0=c.n;for(let i=0;i<hz*5&&G.course&&(c.n===n0&&!c.end);i++){const dx=t.x-G.pl.x,dz=t.z-G.pl.z,k=G.key;k.KeyD=dx>.25;k.KeyA=dx<-.25;k.KeyW=dz<-.25;k.KeyS=dz>.4;const s=c.pf.filter(p=>!p.dead&&Math.abs(p.x-G.pl.x)<p.w/2+.2&&Math.abs(p.z-G.pl.z)<p.d/2+.2&&Math.abs(p.top-G.pl.y)<.2)[0];if(s&&s!==t&&G.pl.z<s.z-s.d/2+.6)dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));G.step(1,1/hz)}}for(const k in G.key)G.key[k]=0;return(G.course&&!G.course.end)?'STUCK '+G.course.n:'done miss '+(G.course?G.course.miss:'?')}"""
  for hz in(20,25,60,75,120,144,240):
   r=[]
   for l in('ar','en'):
    r.append(await pg.evaluate(f"({JS})({hz},'{l}')"));await pg.wait_for_timeout(150);await pg.evaluate("G.course&&document.querySelector('#jx').click()")
   w=await pg.evaluate(f"(()=>{{let ok=0;for(let k=0;k<20;k++){{G.startCourse('en');G.step(10);const w=G.course.row.find(r=>r.t!==G.course.q.a);G.pl.x=w.x;G.pl.z=w.z;G.pl.y=w.top+1+Math.random();G.pl.vy=0;G.step({hz*4},1/{hz});if(G.course.miss===1&&G.course.n===0&&G.pl.z===0)ok++;document.querySelector('#jx').click()}}return ok}})()")
   print(hz,r,'wrong',w,'/20')
  await b.close()
asyncio.run(main())
