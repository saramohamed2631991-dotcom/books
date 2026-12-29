import asyncio
from playwright.async_api import async_playwright
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
JS=r"""()=>{
const X=1000,A=(a,x,y,z,ry,s=1)=>{a.g.position.set(X+x,y,z);a.g.rotation.set(0,ry,0);a.g.scale.setScalar(s);scene.add(a.g);a.upd(.03,0,0);return a};
P.g.visible=false;arrow.visible=false;if(pet)pet.visible=false;clouds.forEach((c,i)=>c.position.set(X-52+i*11,15+(i*7)%9,-55-(i%3)*6));
const b=new B();b.add(90,1,60,0,-.55,-18,'#8fdc6a',.3);for(let i=0;i<13;i++)for(let k=0;k<9;k++)b.add(2.6,.1,2.6,-15.6+i*2.6,.02,6.5-k*2.6,(i+k)%2?'#ffffff':'#d9ccf7');
const tr=(x,z,s)=>{b.add(.7*s,2.2*s,.7*s,x,1.1*s,z,'#8a5a3a',.08);b.add(2.8*s,1.5*s,2.8*s,x,2.7*s,z,'#4fb04a',.3);b.add(2*s,1.2*s,2*s,x,3.8*s,z,'#66c95a',.28);b.add(1.1*s,.8*s,1.1*s,x,4.6*s,z,'#86dd70',.22)};for(let i=0;i<12;i++)tr(-30+i*5.4,-24-(i%2)*4,1.4+(i%3)*.2);
const m=b.mesh();m.position.set(X,0,0);scene.add(m);
const PUT=(c,l,x,z,s,ry,ph)=>{const g=new T.Group();g.position.set(X+x,.05,z);g.rotation.y=ry;g.scale.setScalar(s);scene.add(g);M[c][l](g)(ph)};
PUT(3,1,-13.4,-7,1.2,.3,2);PUT(2,0,-7.2,-8.5,1.25,.15,1);PUT(12,0,0,-9.5,1.45,0,2.2);PUT(12,1,7.2,-8.5,1.3,-.1,2);PUT(7,1,13.6,-7,1.2,-.3,.9);
PUT(0,0,-9.6,.2,1.05,.35,1);PUT(6,0,9.6,.2,1.05,-.35,1.2);
const f=A(avatar(Object.assign({},S.look,{out:'o4'})),-1.9,.08,2.8,.14,1.4);f.set('happy');f.aR.rotation.x=-2.8;f.aR.rotation.z=.3;
const ad=A(avatar({gender:'b',skin:1,hair:'h5',hc:0,out:'plain',oc:3,acc:'a2',pants:'#2b3f6b'}),1.9,.08,2.8,-.14,1.4);ad.set('happy');ad.aL.rotation.x=-2.8;ad.aL.rotation.z=-.3;
const k=piece(scene,X,0,3.6,q=>{q.add(1.1,1.5,1,0,.75,0,'#8e4fe0',.14);q.add(1.3,.2,1.2,0,1.55,0,'#ffd34d',.07);oct(q,.8,.4,1.85,'#5ce0ff',.08);oct(q,.62,.35,2.2,'#5ce0ff',.08);oct(q,.3,.7,2.7,'#eaf6ff',.05);oct(q,.42,.12,3.08,'#ffffff',.04);for(const[x,y,r,c]of[[.1,3.5,.17,'#5ce0ff'],[-.18,3.95,.13,'#ff9fd0'],[.16,4.3,.2,'#b4f0a4'],[-.08,4.8,.13,'#ffe08a']])sph(q,x,y,0,r,c)});
scene.fog.near=70;scene.fog.far=160;sun.target.position.set(X,0,-3);sun.position.set(X+14,34,20);Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(4096,4096);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
cam.clearViewOffset();cam.fov=40;cam.aspect=1.6;cam.updateProjectionMatrix();cam.position.set(X,7.2,22.5);cam.lookAt(X,4.5,-2);
ren.setPixelRatio(1);ren.setSize(3200,2000,false);ren.render(scene,cam);return ren.domElement.toDataURL('image/png')}"""
HT="""<!doctype html><meta charset=utf8><style>FONT
*{box-sizing:border-box;margin:0}body{width:1600px;height:1000px;overflow:hidden;position:relative;font-family:FNAME;color:#3d2466;background:url(scene.png) center/100% 100%}
.sh{position:absolute;inset:0;background:linear-gradient(#5a2f9c88 0,#5a2f9c00 24%,#0000 100%)}
svg{position:absolute;inset:0}svg text{font-size:142px;font-weight:800;text-anchor:middle;stroke-linejoin:round;stroke-width:28px;direction:rtl}
h2{position:absolute;top:210px;left:50%;transform:translateX(-50%);background:#ffd34d;border-radius:26px;padding:0 34px;line-height:1.5;font-size:40px;font-weight:800;white-space:nowrap;box-shadow:0 7px 0 #d99c1c}
.c{position:absolute;left:40px;right:40px;bottom:34px;display:flex;justify-content:space-between;align-items:flex-end}
.k{width:400px;background:#fff;border-radius:28px;padding:10px 20px 14px;text-align:center;font-size:36px;font-weight:800;line-height:1.35;box-shadow:0 8px 0 #cdb6f2}.k small{display:block;font-size:25px;font-weight:700;color:#7a5cab}
.p{background:#2fae5b;color:#fff;border-radius:38px;padding:8px 74px 16px;text-align:center;font-size:64px;font-weight:800;line-height:1.25;box-shadow:0 11px 0 #1c7a3c,0 0 0 8px #fff}.p small{display:block;font-size:32px}
</style><body dir=rtl><div class=sh></div><svg viewBox='0 0 1600 1000'><text x=800 y=151 fill=#3a2166 stroke=#3a2166>مدينة العلوم</text><text x=800 y=142 fill=#5a2f9c stroke=#5a2f9c>مدينة العلوم</text><text x=800 y=142 fill=#fff>مدينة العلوم</text></svg><h2 dir=ltr>Fatima’s Science City</h2><div class=c><div class=k>استمعي والعبي وابني<small dir=ltr>Listen, play and build</small></div><div class=p>هيا نلعب<small>Play</small></div><div class=k>٢٦ درسا في العلوم<small dir=ltr>26 science lessons</small></div></div>"""
async def main():
 import base64,re
 s=open('out/index.html',encoding='utf8').read();ff=re.findall(r'@font-face\{[^}]+\}',s);n=re.search(r"font-family:([^;}]+)",ff[0])[1]
 open('poster.html','w',encoding='utf8').write(HT.replace('FONT',''.join(ff)).replace('FNAME',n))
 async with async_playwright() as p:
  b=await p.chromium.launch(args=ARG);pg=await b.new_page(viewport={'width':1600,'height':1000});pg.on('pageerror',lambda e:print('ERR',e.stack[:400]))
  await pg.goto('file:///home/claude/city/out/index.html?test');await pg.wait_for_function('window.G',timeout=60000);await pg.evaluate("document.querySelector('#go').click()");await pg.click('#dx');await pg.evaluate('G.step(20)')
  open('scene.png','wb').write(base64.b64decode((await pg.evaluate(JS)).split(',')[1]))
  q=await b.new_page(viewport={'width':1600,'height':1000},device_scale_factor=1.5);await q.goto('file:///home/claude/city/poster.html');await q.wait_for_timeout(800);await q.screenshot(path='poster.png');await b.close()
asyncio.run(main())
