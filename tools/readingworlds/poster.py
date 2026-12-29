import asyncio
from playwright.async_api import async_playwright
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
JS=r"""()=>{
document.querySelectorAll('body>*').forEach(e=>{if(!e.contains(ren.domElement)&&e!==ren.domElement&&!/SCRIPT|STYLE/.test(e.tagName))e.style.display='none'});
[...ren.domElement.parentElement.children].forEach(e=>{if(e!==ren.domElement&&!/SCRIPT|STYLE/.test(e.tagName))e.style.display='none'});
const X=1000;pl.x=X;pl.z=0;pl.y=0;G.step(20);if(pet)pet.visible=false;P.g.visible=false;arrow.visible=false;dust.visible=false;
const V=(b,x,y,z,s=1,ry=0)=>{const m=b.mesh();m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.y=ry;scene.add(m);return m};
const base=(r,top,rk)=>{const b=new B();b.add(r*2,1.2,r*2,0,-.6,0,top,.5);b.add(r*1.8,2.4,r*1.8,0,-2,0,rk,.9);b.add(r*1.3,2.6,r*1.3,.2,-4.2,0,dark(rk,.88),.9);b.add(r*.7,2.6,r*.7,-.2,-6.4,0,rk,.8);for(let k=0;k<6;k++){const a=k*1.05;b.add(r*.7,1.5,r*.6,Math.cos(a)*r*.95,-5-k%2*1.4,Math.sin(a)*r*.95,'#ffffff',.7)}return b};
// front island with a giant open book as a stage
{const b=base(9,'#a5e07a','#b08a6a');for(const s of[-1,1]){b.add(6.6,.34,5.4,s*3.35,.2,.6,'#8e4fe0',.1);b.add(6.2,.5,5,s*3.2,.52,.6,'#fffdf2',.14);for(let i=0;i<5;i++)b.add(4.4,.04,.16,s*3.3,.79,-1+i*.8,'#cdbfe6')}TREE.pink(b,-7.4,-3.6,1.05);TREE.round(b,7.5,-3.8,1.1);for(let i=0;i<12;i++){const a=i*.52,x=Math.cos(a)*7.9,z=Math.sin(a)*7.6;if(z<-2)continue;b.add(.12,.6,.12,x,.3,z,'#4fb04a');b.add(.5,.36,.5,x,.72,z,FL[i%5],.12,i)}V(b,X,0,0)}
// worlds behind
[[11,3,'#d9f0b4','#8e4fe0',-1,-3,-40,1.15,0],[7,3,'#8f7a86','#5a4454',19,0,-33,.95,-.2],[6,3,'#f4f9ff','#b9daf0',-20,-1,-31,.95,.25],[9,3,'#f0cf8a','#b08a6a',27,-9,-24,.72,-.3],[5,3,'#f7d28a','#b08a6a',-27,-9,-22,.72,.3]].forEach(([i,j,t,r,x,y,z,s,ry])=>{const b=base(6.4,t,r);V(b,X+x,y,z,s,ry);const q=new B();ITEMS[i][j].b(q);V(q,X+x,y,z,s,ry)});
[[-18.5,9,-16,.6,['#ff9f3f','#ffffff']],[19.5,10,-20,.6,['#2bb7a3','#ffffff']]].forEach(([x,y,z,s,c])=>{const b=new B();balloonB(b,0,1.3,c);V(b,X+x,y,z,s)});
const A=(a,x,y,z,ry,s=1)=>{a.g.position.set(X+x,y,z);a.g.rotation.set(0,ry,0);a.g.scale.setScalar(s);scene.add(a.g);a.upd(.03,0,0);return a};
const f=A(avatar(Object.assign({},S.look)),0,.78,1.3,0,1.2);f.set('happy');f.aL.rotation.x=-1.15;f.aR.rotation.x=-1.15;
{const b=new B();for(const s of[-1,1]){b.add(1,.1,1.25,s*.5,0,0,'#ff9f3f',.03,0,0,s*.22);b.add(.92,.12,1.12,s*.48,.09,0,'#fffdf2',.03,0,0,s*.22)}const m=V(b,X,2.55,2.95,1.1);m.rotation.x=.62}
const ad=A(avatar({gender:'b',skin:1,hair:'h5',hc:0,out:'plain',oc:3,acc:'a2',pants:'#2b3566'}),-4,.78,.6,.35,1.08);ad.set('happy');ad.aL.rotation.x=-2.7;
const pp=A(pipAv(),4,.78,.6,-.3,1.12);pp.set&&pp.set('happy');
// floating letter tiles
[['ق',-7.4,6.2,-1,'#8e4fe0',.2],['ر',-5.2,8,-3,'#e85fae',-.15],['أ',-7,10,-4,'#2bb7a3',.12],['R',7.4,6.2,-1,'#2E7FEA',-.2],['e',5.2,8,-3,'#ff9f3f',.15],['a',7,10,-4,'#7ac943',-.1]].forEach(([t,x,y,z,c,r])=>{const g=new T.Group(),b=new B();b.add(1.7,1.7,.6,0,0,0,c,.24);g.add(b.mesh());const p=plane(textTex(t,{w:256,h:256,fs:t==='أ'?135:180}),1.6,1.6);p.position.z=.33;g.add(p);g.position.set(X+x,y-1.2,z);g.rotation.set(0,-x*.03,r);scene.add(g)});
for(let i=0;i<7;i++){const m=new T.Mesh(coinG,coinM);const a=.35+i/6*2.44;m.position.set(X+Math.cos(a)*3.5,4.6+Math.sin(a)*2.9,-1);m.rotation.y=a+.5;scene.add(m)}
sea.position.set(X,-24,-60);scene.fog.near=60;scene.fog.far=170;scene.background.set('#8fd2ff');
cam.clearViewOffset();cam.fov=40;cam.aspect=1.6;cam.updateProjectionMatrix();cam.position.set(X,5.6,24.5);cam.lookAt(X,4.6,0);
ren.setPixelRatio(1);ren.setSize(3200,2000,false);ren.render(scene,cam);return ren.domElement.toDataURL('image/png')}"""
HT="""<!doctype html><meta charset=utf8><style>FONT
*{box-sizing:border-box;margin:0}body{width:1600px;height:1000px;overflow:hidden;position:relative;font-family:FNAME;color:#3d2466;background:url(scene.png) center/100% 100%}
.sh{position:absolute;inset:0;background:linear-gradient(#5a2f9c88 0,#5a2f9c00 24%,#0000 100%)}
svg{position:absolute;inset:0}svg text{font-size:142px;font-weight:800;text-anchor:middle;stroke-linejoin:round;stroke-width:28px;direction:rtl}
h2{position:absolute;top:210px;left:50%;transform:translateX(-50%);background:#ffd34d;border-radius:26px;padding:0 34px;line-height:1.5;font-size:40px;font-weight:800;white-space:nowrap;box-shadow:0 7px 0 #d99c1c}
.c{position:absolute;left:40px;right:40px;bottom:34px;display:flex;justify-content:space-between;align-items:flex-end}
.k{width:400px;background:#fff;border-radius:28px;padding:10px 20px 14px;text-align:center;font-size:36px;font-weight:800;line-height:1.35;box-shadow:0 8px 0 #cdb6f2}.k small{display:block;font-size:25px;font-weight:700;color:#7a5cab}
.p{background:#2fae5b;color:#fff;border-radius:38px;padding:8px 74px 16px;text-align:center;font-size:64px;font-weight:800;line-height:1.25;box-shadow:0 11px 0 #1c7a3c,0 0 0 8px #fff}.p small{display:block;font-size:32px}
</style><body dir=rtl><div class=sh></div><svg viewBox='0 0 1600 1000'><text x=800 y=151 fill=#3a2166 stroke=#3a2166>عوالم القراءة</text><text x=800 y=142 fill=#5a2f9c stroke=#5a2f9c>عوالم القراءة</text><text x=800 y=142 fill=#fff>عوالم القراءة</text></svg><h2 dir=ltr>Fatima’s Reading Worlds</h2><div class=c><div class=k>اقرئي واقفزي بصوتك<small dir=ltr>Read aloud and jump</small></div><div class=p>هيا نلعب<small>Play</small></div><div class=k>افتحي ١٢ عالما<small dir=ltr>Open 12 worlds</small></div></div>"""
async def main():
 import base64,re
 s=open('out/index.html',encoding='utf8').read();ff=re.findall(r'@font-face\{[^}]+\}',s);n=re.search(r"font-family:([^;}]+)",ff[0])[1]
 open('poster.html','w',encoding='utf8').write(HT.replace('FONT',''.join(ff)).replace('FNAME',n))
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG,executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1600,'height':1000});pg.on('pageerror',lambda e:print('ERR',e.stack[:400]))
  await pg.goto('file:///home/claude/sr/out/index.html?test');await pg.wait_for_function('window.G',timeout=60000);await pg.click('#go');await pg.click('#dx')
  open('scene.png','wb').write(base64.b64decode((await pg.evaluate(JS)).split(',')[1]))
  q=await b.new_page(viewport={'width':1600,'height':1000},device_scale_factor=1.5);await q.goto('file:///home/claude/sr/poster.html');await q.wait_for_timeout(800);await q.screenshot(path='poster.png');await b.close()
asyncio.run(main())
