import asyncio
from playwright.async_api import async_playwright
U='file:///home/claude/sr/out/index.html?test'
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
MOCK="""window.__rec=null;class SR{constructor(){this.r=[]}start(){window.__rec=this;this.on=1}abort(){this.on=0}stop(){this.on=0;this.onend&&this.onend()}
 feed(t,fin){if(!this.on)return;if(!this.open){this.r.push(null);this.open=1}const a=[{transcript:t}];a.isFinal=!!fin;this.r[this.r.length-1]=a;if(fin)this.open=0;this.onresult&&this.onresult({results:this.r})}}
window.SpeechRecognition=window.webkitSpeechRecognition=SR;
window.sayIt=async(t,ms=5,fin=1)=>{const w=t.split(/\\s+/);let r=window.__rec;for(let i=1;i<=w.length;i++){if(window.__rec!==r||!r)return 'recchg';r.feed(w.slice(0,i).join(' '),fin&&i===w.length);await new Promise(q=>setTimeout(q,ms))}return 'ok'};"""

async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG,executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1000,'height':640});pg.on('pageerror',lambda e:print('ERR',e.stack[:600]))
  await pg.add_init_script(MOCK);ev=pg.evaluate
  await pg.goto(U);await pg.wait_for_function('window.G',timeout=60000);await pg.click('#go');await pg.click('#dx')
  print(await ev("""()=>{const out=[];let n=0,skipBad=0,wrongBad=0,qBad=[];
  for(const l of['ar','en'])DATA[l].forEach((isl,i)=>isl.forEach((d,j)=>{for(const s of d.s){n++;const T0=target(s,l),tk=()=>s.split(/\s+/).map(x=>nrm(x,l)).filter(Boolean);
     align(T0,tk(),new Set(),0,0);if(left(T0).length)out.push(['read',l,i,j,s]);
     // leaving one long word out must be noticed
     const k=T0.n.findIndex((x,q)=>q>0&&x.length>3&&!T0.n.some((y,h)=>h!==q&&same(y,x,l)));if(k>0){const T1=target(s,l);const t=tk();t.splice(T1.n.slice(0,k).filter(Boolean).length,1);align(T1,t,new Set(),0,0);if(!left(T1).includes(k))skipBad++;
       const T2=target(s,l),t2=tk();t2[T1.n.slice(0,k).filter(Boolean).length]=l==='ar'?'برتقالكبير':'elephantine';align(T2,t2,new Set(),0,0);if(!left(T2).includes(k))wrongBad++}}
    const all=target(d.s.join(' '),l);align(all,d.s.join(' ').split(/\s+/).map(x=>nrm(x,l)).filter(Boolean),new Set(),0,0,1);if(left(all).length)out.push(['whole',l,i,j,left(all).length]);
    for(const q of d.q){const O_=q[1];O_.forEach((r,a)=>{const tk=r.split(/\s+/).map(x=>nrm(x,l)).filter(Boolean);O_.forEach((w,c)=>{const T1=target(w,l);align(T1,tk,new Set(),0,0);const full=!left(T1).length;if(full!==(a===c))qBad.push([l,i,j,r,w])})})}}));
   return JSON.stringify({n,out,skipBad,wrongBad,qBad})}"""))
  # how speech engines may write things
  print(await ev("""()=>{const t=(s,h,l)=>{const T0=target(s,l);align(T0,h.split(' ').map(x=>nrm(x,l)).filter(Boolean),new Set(),0,0);return left(T0).map(i=>T0.w[i])};return JSON.stringify([t('مَرَّتْ ثَلَاثُ سَنَوَاتٍ وَلَمْ تُثْمِرِ الشَّجَرَةُ.','مرت 3 سنوات ولم تثمر الشجره','ar'),t('وَمَا زَالَ أَنَسٌ يَحْفِرُ كُلَّ عُطْلَةٍ!','ومازال انس يحفر كل عطلة','ar'),t('He made two hundred loaves in the shape of a moon.','he made 2 hundred loaves in the shape of a moon','en'),t("There is a tunnel under the sea","there is a tunnel under the C","en"),t('وَضَعَتْ فِيهِ الْمِلْحَ بَدَلًا مِنَ السُّكَّرِ.','وضعت الملح بدلا من السكر','ar')])}"""))
  # phone style: cumulative repeated results
  await ev("G.openJob(G.IS[0].st.ar);G.story(0);G.readAloud(0);document.querySelector('#mic').click()")
  print('phone',await ev("""async()=>{const w=G.O.t.w,r=__rec;r.r=[];for(let i=1;i<=w.length;i++){const a=[{transcript:w.slice(0,i).join(' ')}];r.r.push(a);r.onresult({results:r.r})}await new Promise(q=>setTimeout(q,400));return [G.O.k,G.Mi.toks.length,G.Mi.off]}"""))
  # the browser closes the microphone in the middle: it must open again and go on
  print('restart',await ev("""async()=>{const w=G.O.t.w;await sayIt(w.slice(0,2).join(' '));__rec.onend();await new Promise(q=>setTimeout(q,200));await sayIt(w.slice(2).join(' '));await new Promise(q=>setTimeout(q,400));return [G.O.k,G.Mi.sess]}"""))
  # never get a word right: story still goes on after four tries
  t=await ev("""async()=>{const o=G.O.k;for(let a=0;a<4;a++){await sayIt('بيتزا');G.Mi.lastR=-1e5;await new Promise(q=>setTimeout(q,900))}return [o,G.O.k,JSON.stringify(G.S.miss)]}""");print('stuck?',t)
  await ev("G.leaveJob();G.addCoins(60000);G.S.gems=50;for(let k=0;k<200;k++){const p=G.getPads().find(p=>p.cost);if(!p)break;G.pl.x=p.x;G.pl.z=p.z;G.buy(p);G.step(10)}G.step(300)")
  print(await ev("""()=>{const a=.55,ok=(x,z)=>G.inWalk(x,z)&&!G.solids.some(s=>s.top>1.05&&Math.abs(x-s.x)<s.w/2+a&&Math.abs(z-s.z)<s.d/2+a);const Z=new Set(),q=[[-28,9]],st=.6;const K=(x,z)=>Math.round(x/st)+','+Math.round(z/st);Z.add(K(-28,9));while(q.length){const[x,z]=q.pop();for(const[dx,dz]of[[st,0],[-st,0],[0,st],[0,-st]]){const X=x+dx,Y=z+dz,k=K(X,Y);if(!Z.has(k)&&ok(X,Y)){Z.add(k);q.push([X,Y])}}}
   const bad=[];const chk=(n,x,z)=>{let f=0;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(Z.has(K(x+i*st,z+j*st)))f++;if(f<8)bad.push([n,f])};G.S.chest={};G.refreshPads();for(const p of G.getPads())chk(p.k+(p.s?p.s.i:p.st?p.st.i:p.i),p.x,p.z);for(const s of G.IS)G.SPOT.slice(0,4).forEach(([x,z],j)=>chk('spot'+s.i+'-'+j,s.x+x+(j===2?-1.4:j===3?1.4:0),s.z+z+(z>0?(j<2?-4.6:-6.2):6.2)));return JSON.stringify({cells:Z.size,pads:G.getPads().length,bad})}"""))
  await ev("document.querySelector('#hud').style.display='none';document.querySelector('#toast').style.display='none'")
  for i in range(12):
   await ev(f"(()=>{{const s=IS[{i}];pl.x=s.x;pl.z=s.z;pl.y=0;G.step(60);arrow.visible=false;pads.forEach(p=>p.g.visible=false);cam.clearViewOffset();cam.position.set(s.x+2,17,s.z+30);cam.lookAt(s.x,1,s.z-3);ren.render(scene,cam)}})()");await pg.screenshot(path=f'v_{i}.jpg',type='jpeg',quality=80)
   await ev(f"(()=>{{const s=IS[{i}];cam.position.set(s.x,13,s.z-1);cam.lookAt(s.x,1,s.z+17);ren.render(scene,cam)}})()");await pg.screenshot(path=f'w_{i}.jpg',type='jpeg',quality=80)
  await b.close()
asyncio.run(main())
