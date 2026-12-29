import re
s=open('/home/claude/books/tools/wordislands/world.js',encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)>=1,('MISSING',a[:80]);s=s.replace(a,b) if n==0 else s.replace(a,b,n)
i=s.index('const IS=[');j=s.index('const H2=20;')
s=s[:i]+'''const IS=[
{n:'جزيرة الغيوم',e:'Cloud Island',c:'#5aa9f0',top:'#a5e07a',tr:'round',cost:0,sky:'#9fd8ff'},
{n:'جزيرة البستان',e:'Orchard Island',c:'#ff9f3f',top:'#93dd6c',tr:'fruit',cost:90,sky:'#a9e0ff'},
{n:'قرية الطواحين',e:'Windmill Village',c:'#d9a520',top:'#c6e27a',tr:'round',cost:190,sky:'#b5e3ff'},
{n:'جزيرة البحيرة',e:'Lagoon Island',c:'#18b5c9',top:'#ffe3a3',tr:'palm',cost:320,sky:'#8fe0f5'},
{n:'غابة العمالقة',e:'Giant Forest',c:'#2f9450',top:'#6cc65a',tr:'big',cost:480,sky:'#a8e6d8'},
{n:'الواحة الذهبية',e:'Golden Oasis',c:'#d98a2e',top:'#f7d28a',tr:'cact',cost:680,sky:'#ffe2b0'},
{n:'جزيرة الجليد',e:'Ice Island',c:'#3f86ee',top:'#f4f9ff',tr:'pine',cost:900,sky:'#c3e6ff',ice:1},
{n:'جزيرة البركان',e:'Volcano Island',c:'#e2603a',top:'#8f7a86',tr:'rock',cost:1150,sky:'#ffcfae',rk:1},
{n:'مدينة المخترعين',e:'Inventors City',c:'#e85fae',top:'#c9d6b8',tr:'round',cost:1450,sky:'#b9dcff'},
{n:'جزيرة المستكشفين',e:'Explorers Island',c:'#a8713f',top:'#f0cf8a',tr:'palm',cost:1800,sky:'#ffe9c4'},
{n:'محطة النجوم',e:'Star Station',c:'#5b5f9c',top:'#c3bfe6',tr:'crys',cost:2200,sky:'#a99be8',sp:1},
{n:'قلعة القراءة',e:'Reading Castle',c:'#8e4fe0',top:'#d9f0b4',tr:'pink',cost:2700,sky:'#e3c9ff'}];
'''+s[j:]
R('const ITEMS=[\n','const OLD=[\n')
i=s.index('const IBASE=');j=s.index('const has=');s=s[:i]+open('items.js',encoding='utf8').read()+s[j:]
# clouds below instead of the sea
i=s.index('const seaT=canv');j=s.index('const rt=canv')
s=s[:i]+'''const seaT=canv(512,512,(x,w)=>{x.fillStyle='#cfeaff';x.fillRect(0,0,w,w);for(let i=0;i<60;i++){const a=(i*137)%w,b=(i*211)%w,r=26+i*7%46;for(const p of[0,w,-w])for(const q of[0,w,-w]){const g=x.createRadialGradient(a+p,b+q,2,a+p,b+q,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(a+p-r,b+q-r,r*2,r*2)}}});seaT.wrapS=seaT.wrapT=T.RepeatWrapping;seaT.repeat.set(9,9);
const sea=new T.Mesh(new T.PlaneGeometry(760,760),new T.MeshBasicMaterial({map:seaT}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-30,-140);scene.add(sea);
'''+s[j:]
R('const TREE={','''const TREE={fruit(b,x,z,s){TREE.round(b,x,z,s);for(let i=0;i<9;i++){const a=i*2.4;b.add(.4*s,.4*s,.4*s,x+Math.cos(a)*1.22*s,(2.3+i%3*.5)*s,z+Math.sin(a)*1.22*s,'#ff9f2e',.17)}},
cact(b,x,z,s){b.add(.9*s,3.4*s,.9*s,x,1.7*s,z,'#4fa35a',.3);for(const[q,h]of[[-1,1.5],[1,2]]){b.add(.9*s,.5*s,.5*s,x+q*.8*s,h*s,z,'#4fa35a',.18);b.add(.5*s,1.3*s,.5*s,x+q*1.15*s,(h+.55)*s,z,'#5cb867',.2)}b.add(.5*s,.3*s,.5*s,x,3.5*s,z,'#ff8fc7',.12)},
rock(b,x,z,s){b.add(2.2*s,1.4*s,2*s,x,.7*s,z,'#5a4454',.4);b.add(1.4*s,1.6*s,1.3*s,x+.3*s,1.9*s,z,'#6a5262',.3);b.add(.7*s,1.2*s,.7*s,x-.2*s,3*s,z,'#7d6374',.2);b.add(.3*s,.9*s,.2*s,x+.2*s,1*s,z+.98*s,'#ff8a3c',.08)},
''')
R("b.add(43,3,43,0,-1.62,0,i===4?'#cfe6f7':i===6?'#8f8bc0':'#f3d592',1.4);","const rk=s.ice?'#b9daf0':s.sp?'#8f8bc0':s.rk?'#5a4454':'#b08a6a',r2_=dark(rk,.88);b.add(43,3,43,0,-1.62,0,rk,1.4);b.add(36,6,36,0,-5.4,0,r2_,2);b.add(27,7,28,1,-10.5,-1,rk,2.4);b.add(17,7,16,-1,-15.5,1,r2_,2.4);b.add(8,7,8,1,-20.5,0,rk,2);for(let k=0;k<8;k++){const a=k*.785+.3;b.add(5,4+k%3*2,5,Math.cos(a)*17,-5-k%3,Math.sin(a)*17,k%2?rk:r2_,1.4)}for(let k=0;k<7;k++){const a=k*.9;b.add(9,3.4,7,Math.cos(a)*19,-10-k%3*3,Math.sin(a)*19,'#ffffff',1.6)}")
R("if(i===4||i===6)b.add(.7,.4+k%3*.16,.7,x,.15,z,i===4?'#ffffff':'#a6a2d6',.14,k)","if(s.ice||s.sp||s.rk)b.add(.7,.4+k%3*.16,.7,x,.15,z,s.ice?'#ffffff':s.sp?'#a6a2d6':'#6a5262',.14,k)")
R("txt=st.l==='ar'?'اكتبي بالعربية':'Write in English';sub=IS[st.i].sk[st.l==='ar'?0:1]","txt=st.l==='ar'?'اقرئي بالعربية':'Read in English';sub=st.l==='ar'?'★ '+N(stStars('ar',st.i))+' من '+N(9):stStars('en',st.i)+' of 9 ★'")
R("l==='ar'?'إملاء عربي':'English',l==='ar'?s.sk[0]:s.sk[1]","l==='ar'?'قراءة':'Reading',''")
R("'قفزة الإملاء',i%2?'English':'عربي'","'قفزة الصوت',i%2?'English':'عربي'")
R("'اكتبي وافتحي'","'اقرئي وافتحي'")
R('if(nx<8){','if(nx<IS.length){')
R("d.n+'x'" if 0 else "scene.add(m);boats.push(m)}","scene.add(m);boats.push(m)}")
i=s.index('const boats=[]');j=s.index('/* pads */')
s=s[:i]+"""const boats=[];for(let i=0;i<7;i++){const b=new B();balloonB(b,0,1.3,[['#ff9f3f','#ffffff'],['#8e4fe0','#ffd34d'],['#2bb7a3','#ffffff'],['#e85fae','#ffd34d']][i%4]);const m=b.mesh(0);scene.add(m);boats.push(m)}
/* small floating dots: snow, sparks, stars or pollen */
const dust=(()=>{const n=130,g=new T.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=R(-22,22)+Math.random();p[i*3+1]=Math.random()*14;p[i*3+2]=R(-22,22)+Math.random()}g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.Points(g,new T.PointsMaterial({color:'#fff',size:.2,transparent:true,opacity:.9}));m.frustumCulled=false;scene.add(m);return m})();
"""+s[j:]
# loops over clouds area
s=s.replace("m.position.set(R(-90,90),R(26,40),R(-210,30))","m.position.set(R(-90,90),R(24,40),R(-340,30))").replace('i<10;i++){const b=new B();b.add(7,2,4','i<16;i++){const b=new B();b.add(7,2,4')
R("v6:{sp:2.6","v7:{sp:2.8,y:1.1,sit:1,b:b=>{b.add(1.3,1.1,4,0,1,0,'#ffd34d',.3);b.add(7,.2,1.4,0,1.3,.4,'#8e4fe0',.08);b.add(6,.18,1.2,0,3.1,.4,'#8e4fe0',.08);for(const s of[-1,1])for(const q of[1.6,2.7])b.add(.1,1.8,.1,s*q,2.2,.4,'#ffffff');b.add(2.4,.14,.8,0,1.4,-2,'#8e4fe0',.05);b.add(.14,1,.8,0,1.8,-2,'#ff9f3f',.05);b.add(.3,.3,.3,0,1,2.1,'#37304a',.1);b.add(2,.24,.08,0,1,2.2,'#c08a55',.04);for(const s of[-1,1])wheel(b,s*.7,.35,.8,.35)}},\nv6:{sp:2.6")
open('world2.js','w',encoding='utf8').write(s)
c=open('/home/claude/books/tools/wordislands/core.js',encoding='utf8').read()
c=c.replace("const ANI={","const ANI={camel:['#d9a566','#b5803f',2],")
c=c.replace("tall=k==='horse'||","tall=k==='camel'||k==='horse'||").replace("if(k==='horse'||k==='deer')b.add(.36,.7,.36","if(k==='camel')b.add(.5,.5,.5,0,by+.42,-.08,c2,.16);if(k==='horse'||k==='deer'||k==='camel')b.add(.36,.7,.36")
open('core2.js','w',encoding='utf8').write(c)
