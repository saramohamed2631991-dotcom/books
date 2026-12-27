/* ================= state ================= */
const KEY='fatima-shop-empire-v1';
var S={num:'ar',snd:1,coins:0,shops:[0],lv:{},stat:{},deco:[],served:0,best:{math:0,word:0},own:['h0','o0','a0','p0'],look:{gender:'g',skin:1,hair:'h0',hc:0,out:'o0',oc:0,acc:'a0',pet:'p0'},started:0,cert:[]};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S=Object.assign(S,o)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s),TEST=/[?&]test/.test(location.search);
/* ================= sound (effects only) ================= */
let AC=null;const beep=(f,t,d,ty,v,to)=>{if(!S.snd||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=ty||'triangle';o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v||.14,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d+.02)};
const sfx={tap:()=>beep(620,0,.06,'square',.05),coin:()=>{beep(980,0,.07,'square',.07);beep(1470,.06,.16,'square',.07)},ok:()=>{[660,880,1180].forEach((f,i)=>beep(f,i*.07,.16))},no:()=>beep(210,0,.25,'sawtooth',.08,120),jump:()=>beep(300,0,.18,'square',.05,620),boing:()=>beep(180,0,.4,'sine',.2,760),fall:()=>beep(700,0,.6,'triangle',.12,120),build:()=>{for(let i=0;i<5;i++)beep(160+i*60,i*.16,.12,'square',.1)},win:()=>{[660,880,990,1320].forEach((f,i)=>beep(f,i*.1,.25))}};
document.addEventListener('pointerdown',()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()},true);
/* ================= 3D base ================= */
const T=THREE,cv=$('#c');let ren;
try{ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:TEST})}catch(e){$('#nogl').style.display='flex';throw e}
let PR=Math.min(devicePixelRatio||1,1.75);ren.setPixelRatio(PR);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color('#9fd8ff');scene.fog=new T.Fog('#bfe6ff',55,125);
const cam=new T.PerspectiveCamera(58,1,.1,220);
scene.add(new T.HemisphereLight('#ffffff','#b9a6e0',1.9));
const sun=new T.DirectionalLight('#fff3d6',2.3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90});sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
const VM=new T.MeshLambertMaterial({vertexColors:true}),_c=new T.Color();
/* box builder: many coloured (rounded) boxes merged into one mesh */
class B{constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
 add(w,h,d,x,y,z,col,r=0,ry=0,rx=0,rz=0){const s=r?5:1,g=new T.BoxGeometry(1,1,1,s,s,s),P=g.attributes.position,NN=g.attributes.normal,H=[w/2,h/2,d/2],b=this.p.length/3;_c.set(col);
  const e=new T.Euler(rx,ry,rz),v=new T.Vector3(),n=new T.Vector3();
  for(let i=0;i<P.count;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)];
   if(r){const a=[],o=[];for(let k=0;k<3;k++){const j=Math.round((q[k]+.5)*5),R_=H[k]-r,m=[-H[k],-R_-r*.42,-R_,R_,R_+r*.42,H[k]][j];const c=Math.max(-R_,Math.min(R_,m));a.push(c);o.push(m-c)}
    n.set(...o);if(n.lengthSq()<1e-9)n.set(NN.getX(i),NN.getY(i),NN.getZ(i));n.normalize();v.set(a[0]+n.x*r,a[1]+n.y*r,a[2]+n.z*r)}
   else{v.set(q[0]*w,q[1]*h,q[2]*d);n.set(NN.getX(i),NN.getY(i),NN.getZ(i))}
   v.applyEuler(e);n.applyEuler(e);this.p.push(v.x+x,v.y+y,v.z+z);this.n.push(n.x,n.y,n.z);this.c.push(_c.r,_c.g,_c.b)}
  for(const k of g.index.array)this.i.push(k+b);g.dispose();return this}
 mesh(sh=1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);const m=new T.Mesh(g,VM);m.castShadow=!!sh;m.receiveShadow=true;return m}}
const FONT='"Baloo Bhaijaan 2",Tahoma,sans-serif';
function canv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function textTex(t,o={}){const w=o.w||512,h=o.h||128;return canv(w,h,x=>{if(o.bg){x.fillStyle=o.bg;rr(x,4,4,w-8,h-8,o.r||26);x.fill();if(o.bd){x.lineWidth=8;x.strokeStyle=o.bd;x.stroke()}}
 x.direction='rtl';x.textAlign='center';x.textBaseline='middle';const L=[].concat(t);let fs=o.fs||h*.6/L.length;L.forEach((l,i)=>{let f=fs*(i&&o.small||1);x.font=`800 ${f}px ${FONT}`;while(x.measureText(l).width>w-44&&f>12){f-=2;x.font=`800 ${f}px ${FONT}`}
 const y=h*(i+.5+(L.length>1?.12*(L.length/2-i-.5):0))/L.length+h*.03;if(o.st){x.lineWidth=f*.16;x.lineJoin='round';x.strokeStyle=o.st;x.strokeText(l,w/2,y)}x.fillStyle=o.col||'#fff';x.fillText(l,w/2,y)})})}
function plane(tex,w,h){return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.02}))}
function sprite(tex,w,h){const s=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true}));s.scale.set(w,h,1);return s}
/* ================= blocky people ================= */
const SK=['#ffdcc2','#e8b48c','#c98d62','#8f5b3c'],HC=['#3a2418','#17131c','#7a4524','#c8863a'],CL=['#8e4fe0','#e85fae','#2bb7a3','#3f86ee','#f5a623','#5b5f77','#7ac943','#c9a6ff'];
const faces={};function faceTex(m,blink){const k=m+blink;return faces[k]||(faces[k]=canv(256,256,x=>{
 for(const s of[-1,1]){const cx=128+s*50;x.lineCap='round';if(blink){x.strokeStyle='#2b1c33';x.lineWidth=9;x.beginPath();x.arc(cx,112,20,.15*Math.PI,.85*Math.PI);x.stroke()}else{x.fillStyle='#fff';x.beginPath();x.ellipse(cx,116,25,31,0,0,7);x.fill();x.fillStyle='#3b2250';x.beginPath();x.ellipse(cx,120,18,24,0,0,7);x.fill();x.fillStyle='#8a55c8';x.beginPath();x.ellipse(cx,130,11,11,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx-6,109,7.5,0,7);x.arc(cx+7,129,3.6,0,7);x.fill()}
 x.strokeStyle='#4a2f2a';x.lineWidth=8;x.beginPath();const b=m==='sad'?-8:0;x.moveTo(cx-20,72+(s<0?-b:b));x.quadraticCurveTo(cx,60,cx+20,72+(s<0?b:-b));x.stroke();
 x.fillStyle='rgba(255,120,130,.32)';x.beginPath();x.ellipse(128+s*84,160,17,11,0,0,7);x.fill()}
 x.strokeStyle='#7a2b38';x.lineWidth=8;if(m==='happy'){x.fillStyle='#8c2f3d';x.beginPath();x.moveTo(98,170);x.quadraticCurveTo(128,176,158,170);x.quadraticCurveTo(152,212,128,212);x.quadraticCurveTo(104,212,98,170);x.fill();x.fillStyle='#ff8c96';x.beginPath();x.ellipse(128,203,15,8,0,0,7);x.fill()}
 else{x.beginPath();if(m==='sad')x.arc(128,204,22,1.2*Math.PI,1.8*Math.PI);else x.arc(128,160,28,.2*Math.PI,.8*Math.PI);x.stroke()}}))}
const dark=(c,k=.8)=>'#'+new T.Color(c).multiplyScalar(k).getHexString();
function avatar(o){const g=new T.Group(),body=new T.Group();g.add(body);const sk=SK[o.skin],c=CL[o.oc],c2=dark(c,.62),hr=HC[o.hc%4],hj=CL[o.hc],girl=o.gender==='g',long=girl&&o.out==='o0';
 const limb=(x,y,f)=>{const p=new T.Group();p.position.set(x,y,0);const b=new B();f(b);p.add(b.mesh());body.add(p);return p};
 const pants=o.out==='o1'?'#3c4a7d':o.out==='o2'?'#2f6fb0':o.out==='o3'?'#ffffff':dark(c,.5);
 const leg=s=>limb(s*.27,.98,b=>{b.add(.5,.78,.5,0,-.4,0,long?c2:pants,.07);b.add(.54,.24,.66,0,-.86,.06,o.out==='o3'?'#ffd34d':'#4a3568',.08);b.add(.56,.07,.7,0,-.96,.06,'#ffffff',.03)});
 const L=leg(-1),R_=leg(1);
 const t=new B();
 if(long){t.add(1.14,.86,.62,0,1.72,0,c,.1);t.add(1.22,.6,.76,0,1.12,0,c,.12);t.add(1.34,.62,.9,0,.74,0,c,.12);t.add(1.38,.12,.94,0,.46,0,'#ffe08a',.04);t.add(1.18,.12,.66,0,1.42,0,'#ffe08a',.04);t.add(.14,.14,.06,0,1.42,.35,'#ffffff',.03)}
 else{t.add(1.12,1.16,.62,0,1.56,0,c,.1);
  if(girl){t.add(1.2,.4,.72,0,1.0,0,c,.09)}
  if(o.out==='o1'){t.add(.72,.3,.06,0,1.3,.32,c2,.03);t.add(.07,.3,.05,-.14,1.95,.33,'#fff',.02);t.add(.07,.3,.05,.14,1.95,.33,'#fff',.02);t.add(.8,.24,.34,0,2.1,-.2,c2,.08)}
  if(o.out==='o2'){t.add(.8,.62,.08,0,1.48,.32,'#2f6fb0',.03);t.add(.16,.6,.06,-.34,1.86,.32,'#2f6fb0',.02);t.add(.16,.6,.06,.34,1.86,.32,'#2f6fb0',.02);t.add(.1,.1,.06,-.34,1.72,.36,'#ffd34d',.02);t.add(.1,.1,.06,.34,1.72,.36,'#ffd34d',.02);t.add(1.16,.36,.67,0,1.1,0,'#2f6fb0',.08)}
  if(o.out==='o3'){t.add(1.15,.18,.65,0,1.78,0,'#fff',.03);t.add(1.15,.1,.65,0,1.55,0,'#ffd34d',.03);t.add(.4,.4,.05,0,1.68,.33,'#ffd34d',.05,0,0,Math.PI/4)}}
 if(o.apron){t.add(.86,.92,.06,0,1.36,.36,'#ffffff',.03);t.add(.46,.2,.05,0,1.2,.4,c2,.02)}
 if(o.acc==='a2'){t.add(.92,.98,.42,0,1.62,-.52,'#ffb42e',.1);t.add(.66,.4,.16,0,1.4,-.78,'#ff8a3c',.06);t.add(.16,.9,.06,-.36,1.68,.33,'#ff8a3c',.02);t.add(.16,.9,.06,.36,1.68,.33,'#ff8a3c',.02)}
 body.add(t.mesh());
 const arm=s=>limb(s*.79,2.04,b=>{b.add(.42,.86,.46,0,-.36,0,o.out==='o2'?'#ffffff':c,.08);b.add(.38,.26,.42,0,-.9,0,sk,.09);b.add(.45,.1,.49,0,-.74,0,long?'#ffe08a':c2,.03)});
 const aL=arm(-1),aR=arm(1);
 const head=new T.Group();head.position.y=2.14;body.add(head);const h=new B();h.add(1.14,1.08,1.04,0,.58,0,sk,.2);
 const H=o.hair;
 if(H==='h0'||H==='h1'){h.add(1.34,.4,1.2,0,1.08,-.06,hj,.16);h.add(1.34,1.3,.5,0,.52,-.44,hj,.18);h.add(.22,1.12,1.06,-.6,.5,.0,hj,.09);h.add(.22,1.12,1.06,.6,.5,.0,hj,.09);h.add(1.24,.24,1.12,0,.02,.02,hj,.1);h.add(1.22,.13,.1,0,.99,.5,dark(hj,.8),.04);
  h.add(1.3,.34,.86,0,-.14,0,hj,.12);if(H==='h0'){h.add(.62,.5,.14,.16,-.34,.38,dark(hj,.88),.05,0,0,.18)}else{h.add(.3,.3,.12,.62,.86,.5,'#ff8fc7',.06);h.add(.12,.12,.08,.62,.86,.58,'#ffe08a',.03)}}
 else if(H==='h2'){h.add(1.28,.4,1.18,0,1.1,-.03,hr,.14);h.add(1.28,1.5,.36,0,.42,-.48,hr,.12);h.add(.2,1.3,.7,-.6,.46,-.16,hr,.08);h.add(.2,1.3,.7,.6,.46,-.16,hr,.08);h.add(.7,.24,.16,-.2,.98,.52,hr,.06,0,0,.12);h.add(1.32,.12,.3,0,1.24,.1,'#ff8fc7',.05)}
 else if(H==='h3'){h.add(1.28,.4,1.18,0,1.1,-.03,hr,.14);h.add(1.26,.9,.3,0,.7,-.48,hr,.1);h.add(1.1,.2,.14,0,1.0,.53,hr,.05);for(const s of[-1,1]){h.add(.2,.2,.26,s*.72,.78,-.12,'#ffd34d',.06);h.add(.36,.86,.4,s*.9,.36,-.12,hr,.14)}}
 else if(H==='h4'){for(let i=0;i<14;i++){const a=i*2.4;h.add(.46,.42,.46,Math.cos(a)*.46,1.02+(i%3)*.13,Math.sin(a)*.4-.08,hr,.14,a)}h.add(1.26,.6,.3,0,.75,-.48,hr,.12)}
 else if(H==='h5'){h.add(1.24,.34,1.12,0,1.12,-.02,hr,.12);h.add(1.24,.72,.26,0,.8,-.46,hr,.09);h.add(.14,.36,.5,-.58,.86,-.1,hr,.05);h.add(.14,.36,.5,.58,.86,-.1,hr,.05);h.add(.5,.3,.3,-.26,1.2,.42,hr,.1,0,0,.25);h.add(.5,.34,.3,.2,1.24,.4,hr,.1,0,0,-.1)}
 const cov=H==='h0'||H==='h1';
 if(o.acc==='a1'){for(const s of[-1,1]){h.add(.44,.07,.06,s*.25,.76,.56,'#ffb42e',.02);h.add(.44,.07,.06,s*.25,.42,.56,'#ffb42e',.02);h.add(.07,.4,.06,s*.45,.59,.56,'#ffb42e',.02);h.add(.07,.4,.06,s*.06,.59,.56,'#ffb42e',.02)}}
 if(o.acc==='a3'){h.add(1.42,.14,.4,0,1.34,0,'#5ce0ff',.06);for(const s of[-1,1]){h.add(.24,.54,.54,s*.76,.62,0,'#5ce0ff',.1);h.add(.12,.36,.36,s*.88,.62,0,'#fff',.05)}h.add(.12,.7,.2,-.72,1.02,0,'#5ce0ff',.04);h.add(.12,.7,.2,.72,1.02,0,'#5ce0ff',.04)}
 if(o.acc==='a4'){h.add(1.1,.2,1.0,0,1.36,-.04,'#ffd34d',.06);for(let i=0;i<5;i++)h.add(.2,.36,.12,-.44+i*.22,1.58,.4,i%2?'#ffd34d':'#ffe88f',.05);h.add(.14,.14,.08,0,1.38,.48,'#c05bff',.04)}
 if(o.acc==='a5'){h.add(1.3,.34,1.2,0,1.24,-.03,'#ffd34d',.14);h.add(1.0,.1,.5,0,1.12,.74,'#ffb42e',.05)}
 head.add(h.mesh());const fm=new T.Mesh(new T.PlaneGeometry(1.0,1.0),new T.MeshBasicMaterial({map:faceTex('smile',0),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));fm.position.set(0,.55,.526);head.add(fm);
 const a={g,body,head,aL,aR,L,R:R_,fm,mood:'smile',ph:Math.random()*6,bt:R(1,4),blink:0,wave:0,hop:0,long};a.set=m=>{a.mood=m;fm.material.map=faceTex(m,a.blink?1:0)};
 a.upd=(dt,sp,air)=>{a.ph+=dt*(sp>.2?sp*1.35:1.6);const s=Math.sin(a.ph);const k=sp>.2?Math.min(1,sp/6)*(long?.5:.85):0;a.L.rotation.x=air?.5:s*k;a.R.rotation.x=air?-.4:-s*k;
  const w=a.wave>0;if(w)a.wave-=dt;a.aL.rotation.x=air?-2.5:-s*k*1.1;a.aR.rotation.x=air?-2.5:w?-2.8:s*k*1.1;a.aR.rotation.z=w?Math.sin(a.ph*6)*.35+.2:sp>.2?0:.05+s*.02;a.aL.rotation.z=sp>.2?0:-.05-s*.02;
  body.position.y=sp>.2&&!air?Math.abs(Math.cos(a.ph))*.1:0;body.scale.y=sp>.2?1:1+s*.012;if(a.hop>0){a.hop-=dt;body.position.y=Math.abs(Math.sin(a.hop*7))*.8}head.rotation.z=sp>.2?0:s*.03;
  a.bt-=dt;if(a.bt<0){a.blink=!a.blink;a.bt=a.blink?.13:R(2,5);a.set(a.mood)}};
 return a}
function randLook(){const girl=Math.random()<.5;return{gender:girl?'g':'b',skin:R(0,3),hair:girl?pick(['h0','h0','h1','h2','h3']):pick(['h4','h5','h5']),hc:girl?R(0,7):R(0,3),out:girl?pick(['o0','o0','o1','o2']):pick(['o1','o2','o3']),oc:R(0,7),acc:pick(['a0','a0','a1','a2','a3','a5'])}}
function petMesh(k){const b=new B();if(k==='p1'){b.add(.5,.42,.8,0,.42,0,'#f3a24a',.12);b.add(.54,.5,.46,0,.8,.42,'#f3a24a',.13);b.add(.16,.22,.08,-.17,1.1,.42,'#f3a24a',.03);b.add(.16,.22,.08,.17,1.1,.42,'#f3a24a',.03);b.add(.28,.18,.08,0,.7,.66,'#fff',.03);b.add(.1,.6,.1,0,.8,-.42,'#d98432',.04,0,-.4);for(const s of[-1,1]){b.add(.08,.12,.04,s*.13,.88,.65,'#2b1c33',.015);b.add(.14,.24,.14,s*.15,.12,.26,'#fff',.04);b.add(.14,.24,.14,s*.15,.12,-.26,'#fff',.04)}b.add(.07,.05,.05,0,.77,.7,'#ff8fa8',.02)}
 else{b.add(.5,.46,.66,0,.4,0,'#fff',.14);b.add(.5,.46,.44,0,.8,.34,'#fff',.14);for(const s of[-1,1]){b.add(.15,.62,.1,s*.13,1.28,.3,'#fff',.045);b.add(.07,.42,.05,s*.13,1.28,.36,'#ffb3d1',.02);b.add(.08,.12,.04,s*.12,.86,.56,'#2b1c33',.015);b.add(.16,.16,.34,s*.16,.1,.14,'#f0e6ff',.05)}b.add(.07,.05,.05,0,.75,.58,'#ff8fa8',.02);b.add(.2,.2,.2,0,.46,-.38,'#f0e6ff',.08)}
 const m=b.mesh();const g=new T.Group();g.add(m);return g}
/* ================= the world ================= */
const SH=[
{k:'juice',n:'متجر العصير',e:'Juice Bar',c:'#ff9f3f',c2:'#fff3d9',cost:0,pay:8},
{k:'books',n:'المكتبة',e:'Book Shop',c:'#3f86ee',c2:'#e3efff',cost:60,pay:10},
{k:'fruit',n:'متجر الفاكهة',e:'Fruit Shop',c:'#5fbf3f',c2:'#ecffe0',cost:150,pay:12},
{k:'signs',n:'مصنع الكلمات',e:'Word Factory',c:'#e85fae',c2:'#ffe6f4',cost:260,pay:14},
{k:'food',n:'المطعم',e:'Restaurant',c:'#f5b921',c2:'#fff6d6',cost:400,pay:17},
{k:'clothes',n:'متجر الملابس',e:'Clothes Shop',c:'#8e4fe0',c2:'#f1e6ff',cost:600,pay:20},
{k:'toys',n:'متجر الألعاب',e:'Toy Shop',c:'#18b5c9',c2:'#dcfbff',cost:850,pay:23},
{k:'office',n:'مكتب المديرة',e:"Manager's Office",c:'#5b5f9c',c2:'#e9eaff',cost:1200,pay:26}];
const DE=[{n:'النافورة',e:'Fountain',z:-8,cost:120,need:2},{n:'الترامبولين',e:'Trampolines',z:-24,cost:250,need:4},{n:'حديقة الزهور',e:'Flower garden',z:-40,cost:450,need:6},{n:'القصر البنفسجي',e:'Purple palace',z:-58,cost:1500,need:8}];
const solids=[],anim=[];
const gt=canv(512,512,(x,w)=>{x.fillStyle='#8fdc6a';x.fillRect(0,0,w,w);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle='#85d360';x.fillRect(i*64,j*64,64,64)}});gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(14,14);
const gm=new T.Mesh(new T.PlaneGeometry(220,220),new T.MeshLambertMaterial({map:gt}));gm.rotation.x=-Math.PI/2;gm.position.set(0,0,-24);gm.receiveShadow=true;scene.add(gm);
const rt=canv(256,256,(x,w)=>{x.fillStyle='#e9dcff';x.fillRect(0,0,w,w);x.fillStyle='#ddccfb';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle='#cfbbf2';x.lineWidth=4;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128)});rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.repeat.set(5,22);
const road=new T.Mesh(new T.PlaneGeometry(20,88),new T.MeshLambertMaterial({map:rt}));road.rotation.x=-Math.PI/2;road.position.set(0,.03,-22);road.receiveShadow=true;scene.add(road);
{const b=new B();const tree=(x,z,s)=>{b.add(.7*s,2.2*s,.7*s,x,1.1*s,z,'#8a5a3a',.08);b.add(2.8*s,1.5*s,2.8*s,x,2.7*s,z,'#4fb04a',.3);b.add(2*s,1.2*s,2*s,x,3.8*s,z,'#66c95a',.28);b.add(1.1*s,.8*s,1.1*s,x,4.6*s,z,'#86dd70',.22)};
 for(let i=0;i<13;i++){const z=24-i*8;tree(-29-(i%3)*2.4,z,1.1+(i%2)*.3);tree(29+((i+1)%3)*2.4,z,1.2+(i%3)*.15)}for(let i=0;i<8;i++){tree(-24+i*7,28+(i%2)*2,1.2);tree(-24+i*7,-79-(i%2)*2,1.4)}
 for(let i=0;i<6;i++)for(const s of[-1,1]){const z=8-i*16;b.add(.24,2.6,.24,s*10.4,1.3,z,'#6a4fae',.05);b.add(.66,.66,.66,s*10.4,2.8,z,'#fff2a8',.14);for(const o of[-1.7,1.7]){b.add(1.7,.5,.8,s*11,.25,z+o,'#c7a6ff',.08);for(let q=-1;q<2;q++)b.add(.34,.34,.34,s*11+q*.5,.66,z+o,['#ff8fc7','#ffd34d','#fff'][q+1],.1)}}
 for(let i=0;i<14;i++){const a=i*1.9;b.add(9,3.4+i%3,9,Math.cos(a)*100,1.6,-24+Math.sin(a)*90,['#a7e58c','#b9ec9f','#97d97c'][i%3],1.2)}
 scene.add(b.mesh())}
const clouds=[];for(let i=0;i<9;i++){const b=new B();b.add(7,2,4,0,0,0,'#fff',.8);b.add(4,2.6,3.4,1,1.1,0,'#fff',.9);b.add(3,1.6,3,-3,.5,.5,'#fff',.7);const m=b.mesh(0);m.material=new T.MeshBasicMaterial({color:'#fff',fog:false});m.receiveShadow=false;m.position.set(R(-70,70),R(24,36),R(-100,20));scene.add(m);clouds.push(m)}
/* products on each counter */
function goods(b,k){const y=1.5;
 if(k==='juice'){for(let i=0;i<4;i++){b.add(.42,.66,.42,-3.2+i*.7,y+.33,.1,['#ffb347','#ff7f9f','#ffd34d','#a4df6a'][i],.06);b.add(.46,.08,.46,-3.2+i*.7,y+.68,.1,'#fff',.03);b.add(.07,.5,.07,-3.12+i*.7,y+.9,.1,'#8e4fe0',.02,0,0,.2)}for(let i=0;i<5;i++)b.add(.44,.44,.44,2+i%3*.5,y+.22+(i>2?.42:0),0,'#ff9f3f',.15)}
 if(k==='books'){for(let i=0;i<7;i++)b.add(.2,.8,.6,-3.4+i*.24,y+.4,0,CL[i%8],.03);for(let i=0;i<4;i++)b.add(1,.18,.7,2.6,y+.1+i*.19,0,CL[(i*3)%8],.03,i*.15);b.add(.5,.6,.5,1.2,y+.3,0,'#ffd34d',.08);for(let i=0;i<3;i++)b.add(.09,.5,.09,1.1+i*.12,y+.75,0,['#8e4fe0','#2bb7a3','#ff8a3c'][i],.02)}
 if(k==='fruit'){[[-3,'#ffd34d'],[-1.6,'#7ac943'],[1.4,'#ff9f3f'],[2.9,'#b06be0']].forEach(([x,c])=>{b.add(1.2,.36,.9,x,y+.18,0,'#b57a44',.05);for(let i=0;i<6;i++)b.add(.34,.34,.34,x-.36+i%3*.36,y+.5,i>2?.2:-.18,c,.13)})}
 if(k==='signs'){['#8e4fe0','#2bb7a3','#ffb42e','#3f86ee'].forEach((c,i)=>b.add(.7,.7,.7,-3.1+i*.85+(i>1?3:0),y+.35,0,c,.1))}
 if(k==='food'){for(const x of[-3,-1.7,2.6]){b.add(1,.1,.9,x,y+.05,0,'#fff',.04);b.add(.6,.34,.5,x,y+.26,0,['#ffe9b8','#e09a4a','#8fd46a'][(x+3|0)%3],.12)}b.add(.7,.7,.7,1.3,y+.35,0,'#c9ced8',.1);b.add(.9,.12,.9,1.3,y+.74,0,'#8b93a5',.05)}
 if(k==='clothes'){for(let i=0;i<4;i++)b.add(.9,.2,.7,-3,y+.1+i*.2,0,CL[i+1],.05);b.add(.7,.24,.7,2.8,y+.12,0,'#ffd34d',.06);b.add(.44,.4,.44,2.8,y+.4,0,'#ffb42e',.08)}
 if(k==='toys'){b.add(.6,.6,.5,-3,y+.55,0,'#9fb4d8',.06);b.add(.46,.4,.42,-3,y+1.06,0,'#c5d4ee',.06);b.add(.1,.1,.05,-3.1,y+1.1,.22,'#2b1c33',.02);b.add(.1,.1,.05,-2.9,y+1.1,.22,'#2b1c33',.02);b.add(.2,.26,.3,-3.16,y+.13,0,'#5b7bb8',.04);b.add(.2,.26,.3,-2.84,y+.13,0,'#5b7bb8',.04);b.add(1.1,.36,.5,2.7,y+.32,0,'#ffb42e',.08);b.add(.6,.3,.46,2.6,y+.62,0,'#5ce0ff',.08);for(const s of[-.34,.34])b.add(.24,.24,.56,2.7+s,y+.13,0,'#37304a',.08)}
 if(k==='office'){b.add(1,.7,.08,-3,y+.5,0,'#37304a',.04);b.add(.86,.56,.03,-3,y+.5,.05,'#9fe6ff',.01);b.add(.5,.1,.4,-3,y+.05,0,'#8b93a5',.03);for(let i=0;i<4;i++)b.add(.24,.3+i*.2,.24,2.2+i*.34,y+.15+i*.1,0,CL[i],.04)}}
function back(b,k,c){/* shelves on the back wall */for(let r=0;r<2;r++){b.add(7.4,.14,.7,0,2.3+r*1.15,-2.9,'#b98a5c',.03);for(let i=0;i<9;i++){const x=-3.2+i*.8,y=2.38+r*1.15,q=CL[(i*3+r*5)%8];
 if(k==='books')b.add(.5,.76,.4,x,y+.38,-2.9,q,.03);else if(k==='clothes')b.add(.6,.34,.5,x,y+.17,-2.9,q,.07);else if(k==='fruit')b.add(.42,.42,.42,x,y+.21,-2.9,['#ffd34d','#ff9f3f','#7ac943','#b06be0'][i%4],.15);else if(k==='toys')b.add(.5,.5,.5,x,y+.25,-2.9,q,.1,i);else b.add(.36,.62,.36,x,y+.31,-2.9,q,.09)}}}
SH.forEach((s,i)=>{s.i=i;s.side=i%2?1:-1;s.x=s.side*16.5;s.z=-(i>>1)*16;s.ry=-s.side*Math.PI/2;s.g=new T.Group();s.g.position.set(s.x,0,s.z);s.g.rotation.y=s.ry;scene.add(s.g);
 s.w=(x,y,z)=>new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),s.ry).add(s.g.position)});
function pad(txt,sub,col){const g=new T.Group();const b=new B();b.add(4,.16,4,0,.08,0,col,.07);b.add(3.4,.06,3.4,0,.19,0,'#ffffff',.02);const m=b.mesh(0);g.add(m);const gl=new T.Mesh(new T.CylinderGeometry(1.9,1.9,3.4,4,1,true,Math.PI/4),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}));gl.position.y=1.9;g.add(gl);const sp=sprite(textTex([txt].concat(sub||[]),{w:512,h:sub?230:140,bg:col,bd:'#fff',r:44,small:.72}),4.6,sub?2.07:1.26);sp.position.y=4.6;g.add(sp);g.userData={gl,sp,sh:sub?2.07:1.26};return g}
function drawShop(s,drop){s.g.clear();const own=S.shops.includes(s.i);s.own=own;
 if(!own){const b=new B();b.add(9.6,.12,8,0,.06,0,'#d9cdee',.04);for(const x of[-4.5,4.5])for(const z of[-3.6,3.6])b.add(.5,1.1,.5,x,.6,z,'#ffcf4d',.08);b.add(9,.16,.16,0,.95,-3.6,'#ffcf4d');b.add(.16,.16,7.2,-4.5,.95,0,'#ffcf4d');b.add(.16,.16,7.2,4.5,.95,0,'#ffcf4d');s.g.add(b.mesh());return}
 const L=[];let b=new B();b.add(10,.3,8.4,0,.15,0,s.c2,.06);b.add(9.4,.06,7.8,0,.32,0,'#ffffff',.02);L.push(b);
 b=new B();b.add(9.6,4.8,.4,0,2.6,-3.5,s.c2,.06);b.add(9.6,.9,.46,0,.75,-3.5,s.c,.06);back(b,s.k,s.c);for(const x of[-4.6,4.6]){b.add(.5,5,.5,x,2.7,-3.3,s.c,.08);b.add(.5,5,.5,x,2.7,2.7,s.c,.08)}L.push(b);
 b=new B();b.add(8,1.16,1.2,0,.9,.6,s.c,.08);b.add(8.3,.18,1.5,0,1.5,.6,'#ffffff',.06);for(let i=0;i<4;i++)b.add(1.5,.6,.08,-2.9+i*1.93,.9,1.22,s.c2,.03);L.push(b);
 b=new B();goods(b,s.k);const gl=b;b=new B();b.add(10.4,.5,7.4,0,5.4,-.3,s.c,.12);b.add(10.6,.24,7.6,0,5.72,-.3,'#ffffff',.08);for(let i=0;i<9;i++)b.add(1.14,.24,1.7,-4.56+i*1.14,5.0,3.9,i%2?'#ffffff':s.c,.05,0,.42);L.push(b);
 const parts=L.map((q,i)=>{const m=q.mesh();if(i===3||i===1)m.name='x'+i;s.g.add(m);return m});const gm=gl.mesh();gm.position.z=.6;s.g.add(gm);parts.push(gm);
 const sb=new B();sb.add(8.4,1.9,.4,0,6.9,2.6,'#ffffff',.14);sb.add(8,1.5,.1,0,6.9,2.8,s.c,.04);const sm=sb.mesh();const pl=plane(textTex(s.n,{w:768,h:150,fs:112,st:dark(s.c,.55)}),7.6,1.48);pl.position.set(0,6.9,2.87);sm.add(pl);s.g.add(sm);parts.push(sm);s.roof=[parts[3],sm];
 if(drop)parts.forEach((m,i)=>{const y0=m.position.y;m.position.y=y0+30;anim.push({t:-i*.28,f(t){if(t<0)return;const k=Math.min(1,t/.55);m.position.y=y0+(1-k*k)*30;if(k===1){if(!this.h){this.h=1;puff(s.w(0,.6,1),s.c);beep(150+i*50,0,.12,'square',.12)}const q=(t-.55)/.3;m.scale.y=q<1?1-Math.sin(q*Math.PI)*.12:1;return q>=1}}})});
 if(!s.solid){s.solid=1;const h=(w,d,x,z,top)=>solids.push({x:s.x+(s.ry>0?z:-z),z:s.z,w:d,d:w,top});h(10.4,7.4,0,-.3,5.84)}}
/* decorations */
function drawDeco(i,drop){const d=DE[i];if(d.g)scene.remove(d.g);const g=d.g=new T.Group();g.position.set(0,0,d.z);scene.add(g);const b=new B();
 if(i===0){b.add(6.4,.8,6.4,0,.4,0,'#c7a6ff',.2);b.add(5.6,.1,5.6,0,.8,0,'#5cc8ff',.04);b.add(1,2.4,1,0,1.5,0,'#fff',.12);b.add(2.8,.4,2.8,0,2.6,0,'#c7a6ff',.14);b.add(.6,1,.6,0,3.1,0,'#fff',.1);solids.push({x:0,z:d.z,w:6.4,d:6.4,top:.8});d.drops=[];for(let k=0;k<16;k++){const m=new T.Mesh(new T.BoxGeometry(.24,.24,.24),new T.MeshBasicMaterial({color:'#aee6ff'}));g.add(m);d.drops.push(m)}}
 if(i===1){for(const x of[-5,0,5]){b.add(3.6,.7,3.6,x,.35,0,'#8e4fe0',.12);b.add(2.9,.1,2.9,x,.72,0,'#37304a',.03);b.add(1.2,.03,1.2,x,.79,0,'#ffd34d',.01);solids.push({x,z:d.z,w:3.6,d:3.6,top:.75,tr:1})}}
 if(i===2){for(let k=0;k<44;k++){const a=k*2.4,r=.7*Math.sqrt(k);const x=Math.cos(a)*r,z=Math.sin(a)*r;b.add(.1,.7+k%3*.2,.1,x,.4,z,'#4fb04a');b.add(.44,.34,.44,x,.86+k%3*.1,z,['#ff8fc7','#ffd34d','#c58bff','#fff','#ff9f3f'][k%5],.13,a);b.add(.16,.1,.16,x,1.05+k%3*.1,z,'#fff2a8',.04)}b.add(10.4,.3,10.4,0,.05,0,'#a9713f',.1);d.bf=[];for(let k=0;k<6;k++){const m=new T.Group();for(const s of[-1,1]){const w=new T.Mesh(new T.BoxGeometry(.34,.04,.4),new T.MeshLambertMaterial({color:CL[k]}));w.position.x=s*.18;m.add(w)}g.add(m);d.bf.push(m)}}
 if(i===3){const P='#8e4fe0',Q_='#c9a6ff';b.add(18,6,5,0,3,-3,Q_,.14);b.add(18.6,.7,5.6,0,6.2,-3,'#fff',.12);for(let k=0;k<9;k++)b.add(1.1,.9,1.1,-8.2+k*2.05,6.9,-1,P,.1);for(const x of[-9,9]){b.add(4,10,4,x,5,-2.6,P,.16);b.add(4.6,.7,4.6,x,10.2,-2.6,'#fff',.1);b.add(3.4,1.4,3.4,x,11.1,-2.6,'#ffd34d',.2);b.add(2,1.4,2,x,12.3,-2.6,'#ffe08a',.2);b.add(1,1.4,.1,x,6.4,-.56,'#fff2a8',.04)}b.add(6,9,5.4,0,4.5,-3,P,.16);b.add(6.6,.7,6,0,9.2,-3,'#fff',.1);b.add(4.6,1.6,4,0,10.3,-3,'#ffd34d',.24);b.add(2.6,1.6,2.4,0,11.7,-3,'#ffe08a',.24);b.add(3.4,4.6,.2,0,2.3,-.24,'#5a2f9c',.08);b.add(.3,.3,.2,.9,2.2,-.1,'#ffd34d',.08);for(const x of[-5.4,5.4])b.add(1.4,2,.2,x,3.6,-.46,'#fff2a8',.06);solids.push({x:0,z:d.z-3,w:22,d:6,top:6.5});
  const p=plane(textTex('قصر فاطمة',{w:768,h:150,fs:112,st:'#4a2391'}),5.6,1.1);p.position.set(0,7.75,-.24);g.add(p)}
 g.add(b.mesh());if(drop){g.position.y=34;anim.push({t:0,f(t){const k=Math.min(1,t/.8);g.position.y=(1-k*k)*34;if(k===1){puff(new T.Vector3(0,1,d.z),'#c9a6ff');return true}}})}}
/* particles */
const parts=[];const pg=new T.BoxGeometry(.3,.3,.3);function burst(p,cols,n,up=8,sz=1){for(let i=0;i<n;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:pick(cols),transparent:true}));m.position.copy(p);m.scale.setScalar(sz);scene.add(m);parts.push({m,v:new T.Vector3((Math.random()-.5)*up,Math.random()*up*.8+up*.3,(Math.random()-.5)*up),l:1.2+Math.random()*.5})}}
const puff=(p,c)=>burst(p,['#fff',c,'#ffe08a'],14,7,1.3),CONF=['#8e4fe0','#ff8fc7','#ffd34d','#5ce0ff','#7ac943'];
/* pads: buy, work, jump */
let pads=[];function refreshPads(){pads.forEach(p=>scene.remove(p.g));pads=[];const add=(o,x,z,t,sub,c)=>{o.g=pad(t,sub,c);o.g.position.set(x,0,z);o.x=x;o.z=z;scene.add(o.g);pads.push(o)};
 const nx=S.shops.length;
 SH.forEach(s=>{const p=s.w(0,0,7.6);if(s.own)add({k:'work',s},p.x*.93,p.z,s.n,'ابدئي العمل',s.c);else if(s.i<=nx)add({k:'buy',s},p.x*.93,p.z,s.n,N(s.cost)+' '+unitOf(s.cost,DIN),S.coins>=s.cost?'#2fae5b':'#8d86a8')});
 DE.forEach((d,i)=>{if(!S.deco.includes(i)&&nx>=d.need)add({k:'deco',d,i},0,d.z+(i===3?5:0),d.n,N(d.cost)+' '+unitOf(d.cost,DIN),S.coins>=d.cost?'#2fae5b':'#8d86a8')});
 add({k:'jump',m:'math'},-7.4,-8,'قفزة الأرقام','اقفزي إلى الجواب','#18b5c9');add({k:'jump',m:'word'},7.4,-8,'قفزة الكلمات','اقفزي إلى الكلمة','#e85fae')}
/* floating coins */
const coinG=new T.CylinderGeometry(.42,.42,.12,14);coinG.rotateX(Math.PI/2);const coinM=new T.MeshLambertMaterial({color:'#ffcf2e',emissive:'#a86a00',emissiveIntensity:.35});const coins=[];
function spawnCoin(x,y,z){const m=new T.Mesh(coinG,coinM);m.position.set(x,y,z);m.castShadow=true;scene.add(m);coins.push(m)}
function coinField(){while(coins.length<14)Math.random()<.25&&SH.some(s=>s.own)?(()=>{const s=pick(SH.filter(s=>s.own));spawnCoin(s.x+R(-2,2),7.0,s.z+R(-3,3))})():spawnCoin(R(-8,8),1.1,R(-52,14))}
/* ================= player ================= */
let P,pet;const pl={x:0,y:0,z:9,vy:0,ry:Math.PI,air:0,sp:0};let mode='menu',cy=0,cp=.36,cur=null,arrow;
function makePlayer(){const old=P;if(P)scene.remove(P.g);P=avatar(Object.assign({},S.look));scene.add(P.g);P.g.position.set(pl.x,pl.y,pl.z);P.g.rotation.y=pl.ry;if(pet)scene.remove(pet);pet=null;if(S.look.pet!=='p0'){pet=petMesh(S.look.pet);pet.position.set(pl.x+1.6,0,pl.z);scene.add(pet)}}
{const b=new B();b.add(.6,1.1,.6,0,.9,0,'#ffd34d',.1);b.add(1.5,.5,.6,0,.2,0,'#ffd34d',.1);b.add(.9,.5,.6,0,-.2,0,'#ffb42e',.1);b.add(.4,.4,.6,0,-.55,0,'#ffb42e',.1);arrow=b.mesh(0);scene.add(arrow)}
/* walkers */
const NP=[];for(let i=0;i<6;i++){const a=avatar(randLook());a.x=(i%2?1:-1)*R(5,8);a.z=R(-50,8);a.dir=i%2?1:-1;a.v=2+Math.random();scene.add(a.g);NP.push(a)}
/* customers waiting at own shops */
function customer(s){const a=avatar(randLook());s.cust=a;const p=s.w(0,0,15);a.g.position.copy(p);scene.add(a.g);a.g.rotation.y=s.ry+Math.PI;return a}
function walkTo(a,p,sp,cb){a.tg=p;a.ts=sp;a.cb=cb}
const movers=new Set();
/* ================= loop ================= */
const key={};let joy={x:0,y:0},jumpQd=0;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const c=e.code;if(mode==='card'){cardKey(e);return}if(/Arrow|Space/.test(c))e.preventDefault();key[c]=1;if(c==='Space')jumpQd=.15;if((c==='KeyE'||c==='Enter')&&mode==='play')act()});
addEventListener('keyup',e=>{key[e.code]=0});addEventListener('blur',()=>{for(const k in key)key[k]=0});
function groundAt(x,z,y){let g=course?-99:0,o=null;for(const s of course?course.pf:solids){if(s.dead)continue;if(Math.abs(x-s.x)<s.w/2+.3&&Math.abs(z-s.z)<s.d/2+.3&&y>=s.top-.35&&s.top>g){g=s.top;o=s}}return[g,o]}
function movePlayer(dt){let ix=joy.x+((key.ArrowRight||key.KeyD)?1:0)-((key.ArrowLeft||key.KeyA)?1:0),iy=joy.y+((key.ArrowUp||key.KeyW)?1:0)-((key.ArrowDown||key.KeyS)?1:0);if(course&&course.lock)ix=iy=0;const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
 const sp=9,dx=(-Math.sin(cy)*iy+Math.cos(cy)*ix),dz=(-Math.cos(cy)*iy-Math.sin(cy)*ix);pl.sp+=((Math.min(1,l)*sp)-pl.sp)*Math.min(1,dt*12);
 let nx=pl.x+dx*sp*dt,nz=pl.z+dz*sp*dt;
 if(!course){for(const s of solids){const a=.55;if(pl.y<s.top-.35&&Math.abs(nx-s.x)<s.w/2+a&&Math.abs(nz-s.z)<s.d/2+a){if(Math.abs(pl.x-s.x)>=s.w/2+a)nx=pl.x;else if(Math.abs(pl.z-s.z)>=s.d/2+a)nz=pl.z;else{const px=s.w/2+a-Math.abs(pl.x-s.x),pz=s.d/2+a-Math.abs(pl.z-s.z);if(px<pz)nx=s.x+Math.sign(pl.x-s.x||1)*(s.w/2+a);else nz=s.z+Math.sign(pl.z-s.z||1)*(s.d/2+a)}}}nx=Math.max(-26,Math.min(26,nx));nz=Math.max(-72,Math.min(25,nz))}
 pl.x=nx;pl.z=nz;if(l>.1){const t=Math.atan2(dx,dz);let d=((t-pl.ry+Math.PI*3)%(Math.PI*2))-Math.PI;pl.ry+=d*Math.min(1,dt*12);if(!course&&!drag)cy-=ix*dt*.9}
 if(jumpQd>0)jumpQd-=dt;pl.co=pl.air?Math.max(0,(pl.co||0)-dt):.1;if(jumpQd>0&&pl.co>0&&pl.vy<=0){pl.vy=course?12.6:11.5;pl.air=1;pl.co=0;jumpQd=0;sfx.jump()}
 pl.vy-=(course?24:27)*dt;const py=pl.y;pl.y+=pl.vy*dt;const[g,o]=groundAt(pl.x,pl.z,Math.max(py,pl.y));
 if(pl.y<=g&&pl.vy<=0){pl.y=g;if(o&&o.tr){pl.vy=21;pl.air=1;sfx.boing();puff(new T.Vector3(pl.x,1,pl.z),'#ffd34d')}else{pl.vy=0;pl.air=0;if(course){course.lock=0;landed(o)}}}else pl.air=pl.y>g+.05?1:0;
 if(course&&pl.y<course.y-9)respawn();
 P.g.position.set(pl.x,pl.y,pl.z);P.g.rotation.y=pl.ry;P.upd(dt,pl.sp,pl.air)}
const cpos=new T.Vector3(0,8,24),clook=new T.Vector3(0,2,10);let tm=0,fpsN=0,fpsT=0,near=null,off={x:0,y:0};
function setOff(x,y){off.tx=x;off.ty=y}
function step(dt){tm+=dt;
 if(mode==='play')movePlayer(dt);else if(P)P.upd(dt,0,0);
 let tp,tl;const asp=cam.aspect;
 if(mode==='menu'||mode==='dress'){const m=mode==='dress',d=m?(asp<1?8.5:7):asp<1?11:10;const a=pl.ry+(m?spin:Math.sin(tm*.25)*.35);tp=new T.Vector3(pl.x+Math.sin(a)*d,pl.y+(m?2.3:2.6),pl.z+Math.cos(a)*d);tl=new T.Vector3(pl.x,pl.y+(m?1.7:1.7),pl.z);setOff(m?(asp<1?0:.25):0,asp<1?(m?-.24:.1):m?0:.13)}
 else if(cur){const s=cur.s,q=asp<1?1.15:1;tp=s.w(7.6*q,4.3,9.4*q);tl=s.w(-.2,1.9,1.2);setOff(asp<1?0:-.26,asp<1?-.27:0)}
 else{const d=course?11:asp<1?12:10.5;tp=new T.Vector3(pl.x+Math.sin(cy)*Math.cos(cp)*d,pl.y+2+Math.sin(cp)*d,pl.z+Math.cos(cy)*Math.cos(cp)*d);tl=new T.Vector3(pl.x,pl.y+2.4,pl.z);if(course){tl.z-=3;tl.x=course.x+(pl.x-course.x)*.6;tp.x=tl.x}setOff(0,0)}
 const k=1-Math.exp(-dt*(cur||mode!=='play'?4:9));cpos.lerp(tp,k);clook.lerp(tl,k);cam.position.copy(cpos);cam.lookAt(clook);off.x+=(off.tx-off.x)*k;off.y+=(off.ty-off.y)*k;cam.setViewOffset(W,Hh,-off.x*W,-off.y*Hh,W,Hh);
 sun.target.position.set(pl.x,pl.y,pl.z-4);sun.position.set(pl.x+16,pl.y+34,pl.z+18);
 for(const c of clouds){c.position.x+=dt*.8;if(c.position.x>90)c.position.x=-90}
 for(let i=parts.length;i--;){const p=parts[i];p.l-=dt;p.v.y-=16*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=dt*6;p.m.rotation.y+=dt*5;p.m.material.opacity=Math.min(1,p.l*2);if(p.l<0){scene.remove(p.m);p.m.material.dispose();parts.splice(i,1)}}
 for(let i=anim.length;i--;){const a=anim[i];a.t+=dt;if(a.f(a.t))anim.splice(i,1)}
 for(let i=coins.length;i--;){const c=coins[i];c.rotation.y+=dt*3;c.visible=!cur;if(mode==='play'&&Math.hypot(c.position.x-pl.x,c.position.z-pl.z)<1.2&&Math.abs(c.position.y-pl.y-1)<1.6){burst(c.position,['#ffd34d','#fff'],6,5,.6);scene.remove(c);coins.splice(i,1);addCoins(1);sfx.coin();setTimeout(coinField,9000)}}
 const d0=DE[0];if(d0.drops)d0.drops.forEach((m,i)=>{const t=(tm*.8+i/16)%1,a=i*2.4;m.position.set(Math.cos(a)*t*2.2,3.6+Math.sin(t*Math.PI)*1.6-t*2.8,Math.sin(a)*t*2.2)});
 if(DE[2].bf)DE[2].bf.forEach((m,i)=>{const t=tm*.7+i;m.position.set(Math.sin(t)*3.6,2.4+Math.sin(t*2)*.5,Math.cos(t*.8+i)*3.6);m.children[0].rotation.z=Math.sin(tm*14+i)*.8;m.children[1].rotation.z=-m.children[0].rotation.z});
 for(const a of NP){if(course)break;a.z+=a.dir*a.v*dt;if(a.z>12)a.dir=-1;if(a.z<-54)a.dir=1;const pd=Math.hypot(a.x-pl.x,a.z-pl.z);if(pd<3&&!a.hi){a.hi=1;a.wave=1.4;a.set('happy');setTimeout(()=>{a.hi=0;a.set('smile')},5000)}let ox=0;for(const q of solids)if(Math.abs(a.x-q.x)<q.w/2+1&&Math.abs(a.z-q.z)<q.d/2+1.6)ox=1;a.sx=(a.sx||0)+((ox?Math.sign(a.x)*(9.2-Math.abs(a.x)):0)-(a.sx||0))*dt*3;a.g.position.set(a.x+a.sx,0,a.z);a.g.rotation.y=a.dir>0?0:Math.PI;a.upd(dt,a.v*1.8,0);a.g.visible=!cur&&Math.hypot(a.g.position.x-cpos.x,a.g.position.z-cpos.z)>5.5}
 for(const s of SH)if(s.cust){const a=s.cust;if(a.tg){const p=a.g.position,dx=a.tg.x-p.x,dz=a.tg.z-p.z,l=Math.hypot(dx,dz),st_=a.ts*dt;if(l<=st_){p.x=a.tg.x;p.z=a.tg.z;a.tg=null;const cb=a.cb;a.cb=null;cb&&cb()}else{p.x+=dx/l*st_;p.z+=dz/l*st_;a.g.rotation.y=Math.atan2(dx,dz)}a.upd(dt,a.ts,0)}else a.upd(dt,0,0)}
 if(pet&&!course){const tx=pl.x-Math.sin(pl.ry+.7)*2,tz=pl.z-Math.cos(pl.ry+.7)*2,dx=tx-pet.position.x,dz=tz-pet.position.z,l=Math.hypot(dx,dz);if(l>14)pet.position.set(tx,0,tz);if(l>.3){pet.position.x+=dx*Math.min(1,dt*3);pet.position.z+=dz*Math.min(1,dt*3);pet.rotation.y=Math.atan2(dx,dz)}pet.children[0].position.y=l>.5?Math.abs(Math.sin(tm*11))*.35:0;pet.visible=!cur}
 let nr=null;for(const p of pads){const u=p.g.userData;u.gl.material.opacity=.16+Math.sin(tm*3)*.07;u.sp.position.y=4.6+Math.sin(tm*2+p.x)*.12;p.g.visible=!cur;{const f=Math.min(1,Math.max(.3,Math.hypot(p.x-cpos.x,p.z-cpos.z)/17));u.sp.scale.set(4.6*f,u.sh*f,1)}if(mode==='play'&&!course&&Math.abs(p.x-pl.x)<2.3&&Math.abs(p.z-pl.z)<2.3&&pl.y<1)nr=p}
 if(nr!==near){near=nr;const b=$('#act');if(nr){const cant=(nr.k==='buy'&&S.coins<nr.s.cost)||(nr.k==='deco'&&S.coins<nr.d.cost);b.innerHTML=nr.k==='work'?'ابدئي العمل <small>Work</small>':nr.k==='jump'?'ابدئي القفز <small>Jump!</small>':cant?`تحتاجين إلى ${C((nr.s||nr.d).cost-S.coins,DIN)} <small>more coins</small>`:'اشتري <small>Buy</small>';b.className='on'+(cant?' cant':'');b.style.display='block'}else b.style.display='none'}
 const g=goal();arrow.visible=mode==='play'&&!course&&!!g;if(g){arrow.position.set(g.x,7+Math.sin(tm*4)*.4,g.z);arrow.rotation.y=tm*2}
 if(course)courseStep(dt)}
function goal(){const nb=pads.find(p=>p.k==='buy');if(nb&&S.coins>=nb.s.cost)return nb;const dd=pads.find(p=>p.k==='deco'&&S.coins>=p.d.cost);if(!nb&&dd)return dd;const w=pads.filter(p=>p.k==='work');return w[w.length-1]}
let W=1,Hh=1;function size(){W=innerWidth;Hh=innerHeight;ren.setSize(W,Hh,false);cam.aspect=W/Hh;cam.fov=cam.aspect<1?66:56;cam.updateProjectionMatrix();document.body.classList.toggle('port',W<Hh);document.body.classList.toggle('short',Hh<460)}
addEventListener('resize',size);
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||.016);const raw=t-last;last=t;step(dt);ren.render(scene,cam);if(mode==='play'&&raw<500){fpsN++;fpsT+=raw;if(fpsN===90){const a=fpsT/90;fpsN=fpsT=0;if(a>34){if(PR>1){PR=Math.max(1,PR-.4);ren.setPixelRatio(PR);size()}else if(ren.shadowMap.enabled){ren.shadowMap.enabled=false;sun.castShadow=false;VM.needsUpdate=true}}}}}
/* ================= touch ================= */
let drag=null,jid=null;const jb=$('#joy'),jk=$('#knob');
cv.addEventListener('pointerdown',e=>{if(mode==='dress'){drag={id:e.pointerId,x:e.clientX,y:e.clientY};return}if(mode!=='play')return;if(e.pointerType!=='mouse'&&e.clientX<W*.5&&jid===null){jid=e.pointerId;jb.style.left=(e.clientX-60)+'px';jb.style.top=(e.clientY-60)+'px';jb.style.bottom='auto';jb._x=e.clientX;jb._y=e.clientY}else drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
jb.addEventListener('pointerdown',e=>{if(mode!=='play')return;jid=e.pointerId;const r=jb.getBoundingClientRect();jb._x=r.left+60;jb._y=r.top+60;jb.setPointerCapture(e.pointerId);jm(e)});
function jm(e){if(e.pointerId===jid){let dx=e.clientX-jb._x,dy=e.clientY-jb._y;const l=Math.hypot(dx,dy),m=46;if(l>m){dx*=m/l;dy*=m/l}joy.x=dx/m;joy.y=-dy/m;jk.style.transform=`translate(${dx}px,${dy}px)`}else if(drag&&e.pointerId===drag.id){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(mode==='dress')spin-=dx*.01;else{cy-=dx*.006;cp=Math.max(.08,Math.min(1,cp+dy*.004))}}}
addEventListener('pointermove',jm);const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;jk.style.transform='';jb.style.cssText=''}if(drag&&e.pointerId===drag.id)drag=null};addEventListener('pointerup',jend);addEventListener('pointercancel',jend);
$('#jmp').addEventListener('pointerdown',e=>{e.preventDefault();jumpQd=.15});$('#act').onclick=()=>act();
/* ================= HUD ================= */
let shown=0;function hud(){$('#coins b').textContent=N(S.coins);const nb=SH.find(s=>!S.shops.includes(s.i)),g=$('#goal');
 let t,p=1,c;if(course)return;if(nb){c=nb.cost;t=S.coins>=c?`يمكنك الآن شراء ${nb.n}! اتبعي السهم`:`الهدف: ${nb.n} (${C(c,DIN,'n')})`;p=Math.min(1,S.coins/c)}else{const d=DE.find((d,i)=>!S.deco.includes(i));if(d){t=S.coins>=d.cost?`يمكنك شراء ${d.n}! اتبعي السهم`:`الهدف: ${d.n} (${C(d.cost,DIN,'n')})`;p=Math.min(1,S.coins/d.cost)}else t='أنت ملكة السوق! 👑'}
 g.querySelector('span').textContent=t;g.querySelector('i').style.width=p*100+'%'}
function addCoins(n){const a=S.coins;S.coins+=n;save();hud();$('#coins').classList.remove('pop');void $('#coins').offsetWidth;$('#coins').classList.add('pop');const was=pads.some(p=>(p.k==='buy'&&a<p.s.cost&&S.coins>=p.s.cost)||(p.k==='deco'&&a<p.d.cost&&S.coins>=p.d.cost));if(was&&!cur&&!course)refreshPads()}
let tT;function toast(h,ms=2200){const t=$('#toast');t.innerHTML=h;t.className='on';clearTimeout(tT);tT=setTimeout(()=>t.className='',ms)}
/* ================= order card ================= */
let O=null,streak=0;const card=$('#card');
const lvl=i=>Math.min(5,1+Math.floor((S.lv[i]||0)/5));
function act(){if(!near)return;const p=near;sfx.tap();if(p.k==='work')openShop(p.s);else if(p.k==='jump')startCourse(p.m);else buy(p)}
function hideNear(){near=null;$('#act').style.display='none'}
function openShop(s){hideNear();cur={s};mode='card';streak=0;document.body.classList.add('busy');const p=s.w(1,0,-.7);pl.bx=pl.x;pl.bz=pl.z;pl.x=p.x;pl.z=p.z;pl.y=.35;pl.ry=s.ry;const L=Object.assign({},S.look,{apron:1});scene.remove(P.g);P=avatar(L);scene.add(P.g);P.g.position.set(pl.x,pl.y,pl.z);P.g.rotation.y=s.ry-.3;$('#toast').className='';if(s.roof)s.roof.forEach(m=>m.visible=false);if(!s.cust)customer(s);nextOrder(true)}
function leaveShop(){const s=cur.s;if(s.roof)s.roof.forEach(m=>m.visible=true);cur=null;O=null;pl.x=pl.bx;pl.z=pl.bz;pl.y=0;makePlayer();mode='play';card.className='';document.body.classList.remove('busy');refreshPads();hud()}
function nextOrder(first){const s=cur.s;card.className='';const go=()=>{if(!cur||cur.s!==s)return;const a=s.cust;a.wave=1.5;a.g.rotation.y=s.ry+Math.PI-.75;newQ()};
 const spot=s.w(-1.7,0,3);if(!first||!s.cust){if(s.cust)scene.remove(s.cust.g);customer(s)}walkTo(s.cust,spot,first?9:8,go)}
function newQ(){const s=cur.s,i=s.i,L=lvl(i),t=L<=1?1:L<=3?2:3;let q,n=0;do q=Q[s.k](t);while(q.text===cur.last&&n++<5);cur.last=q.text;O={q,s,i,step:0,val:'',tries:0,miss:0,done:0,tray:{},built:[]};
 if(q.word){let ex='بتسنمرلقفدعيو'.split('').filter(c=>!q.word.includes(c));O.tiles=shuf([...q.word].concat(shuf(ex).slice(0,t+1))).map((c,k)=>({c,k}))}
 cur.s.cust.set('smile');draw();card.className='on';sfx.tap()}
const MENU=[['rice','أرز','🍚'],['soup','حساء','🥣'],['salad','سلطة','🥗'],['chicken','دجاج','🍗'],['fish','سمك','🐟'],['bread','خبز','🍞'],['juice','عصير','🧃'],['water','ماء','💧']];
const stars=n=>'★'.repeat(n)+'<i>'+'★'.repeat(5-n)+'</i>';
function chartSVG(c){const w=430,h=210,x0=14,y0=172,H=146,fm=t=>`font-family='Baloo Bhaijaan 2',Tahoma`;let s=`<svg viewBox="0 0 ${w} ${h}" class="chart" direction="rtl">`;
 if(c.tally){c.D.forEach((d,i)=>{const y=8+i*39;s+=`<rect x="4" y="${y}" width="422" height="36" rx="9" fill="${i%2?'#f3ebff':'#fbf7ff'}"/><text x="350" y="${y+25}" text-anchor="middle" font-size="20" font-weight="800" fill="#4a2f78">${d}</text>`;let x=284;for(let k=0;k<c.v[i];k++){if(k%5===4){s+=`<path d="M${x+4} ${y+29}L${x+48} ${y+7}" stroke="#e0478f" stroke-width="4" stroke-linecap="round"/>`;x-=16}else{s+=`<path d="M${x} ${y+7}V${y+29}" stroke="#5a2f9c" stroke-width="4" stroke-linecap="round"/>`;x-=11}if(k%5===4)x-=0}});return s+'</svg>'}
 const mx=Math.ceil(Math.max(...c.v)/c.sc)*c.sc,n=mx/c.sc;for(let i=0;i<=n;i++){const y=y0-H*i/n;s+=`<path d="M${x0} ${y}H${w-58}" stroke="${i?'#dccff5':'#5a2f9c'}" stroke-width="${i?1.6:3}"/><text x="${w-28}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="800" fill="#4a2f78">${N(i*c.sc)}</text>`}
 c.D.forEach((d,i)=>{const x=w-58-(i+1)*71+12,bh=H*c.v[i]/mx;s+=`<rect x="${x}" y="${y0-bh}" width="44" height="${bh}" rx="5" fill="${CL[i]}"/><text x="${x+22}" y="${y0+23}" text-anchor="middle" font-size="16" font-weight="800" fill="#4a2f78">${d}</text>`});return s+'</svg>'}
function draw(){const{q,s,i}=O,L=lvl(i);let h=`<div class="top"><button class="x" id="cx" aria-label="خروج">✕</button><div class="ttl">${s.n}<small>${s.e}</small></div><div class="st" title="level">${stars(L)}</div></div><div class="say">${q.text}</div>`;
 if(q.chart)h+=chartSVG(q.chart);
 if(O.done){h+=`<div class="res ${O.done}"><b>${O.msg}</b>${O.ansH?`<div>${O.ansH}</div>`:''}<div class="en" dir="ltr">${q.en}</div></div><button class="big" id="nx">الزبون التالي <small>Next customer</small></button>`}
 else if(q.steps){h+='<div class="steps">'+q.steps.map((a,k)=>`<div class="sr ${k<O.step?'ok':k===O.step?'now':'wait'}"><span>${a.ask}</span><b>${k<O.step?N(a.ans):k===O.step?(O.val===''?'؟':fmtIn(O.val)):'…'}</b></div>`).join('')+'</div>'+(O.hint?`<div class="hint">💡 ${O.hint}</div>`:'')+`<div class="np" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}">${N(d)}</button>`).join('')}<button data-d="b" class="del">⌫</button><button data-d="0">${N(0)}</button><button data-d="ok" class="okb">✓</button></div>`}
 else if(q.tray){h+='<div class="menu">'+MENU.map(m=>`<div class="mi ${O.tray[m[0]]?'has':''}"><em>${m[2]}</em><span>${m[1]}</span><div class="pm" dir="ltr"><button data-m="${m[0]}" data-v="-1">−</button><b>${N(O.tray[m[0]]||0)}</b><button data-m="${m[0]}" data-v="1">+</button></div></div>`).join('')+'</div>'+(O.hint?`<div class="hint">💡 ${O.hint}</div>`:'')+'<button class="big" id="srv">قدمي الطلب <small>Serve</small></button>'}
 else{h+=`<div class="wordb">${O.built.length?O.built.map(t=>t.c).join(''):'<i>كوني الكلمة من الحروف</i>'}</div>${O.hint?`<div class="hint">💡 ${O.hint}</div>`:''}<div class="tiles">${O.tiles.map(t=>`<button data-t="${t.k}" ${O.built.includes(t)?'disabled':''}>${t.c}</button>`).join('')}</div><div class="two"><button class="del big" id="bk">⌫ امسحي</button><button class="big" id="srv">علقي اللافتة <small>Done</small></button></div>`}
 card.innerHTML='<div class="in">'+h+'</div>';fitCard();
 $('#cx').onclick=()=>{sfx.tap();if(cur)leaveShop()};
 card.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>num(b.dataset.d));
 card.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=b.dataset.m;O.tray[k]=Math.max(0,Math.min(20,(O.tray[k]||0)+ +b.dataset.v));sfx.tap();draw()});
 card.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{O.built.push(O.tiles.find(t=>t.k==b.dataset.t));sfx.tap();draw()});
 const bk=$('#bk');if(bk)bk.onclick=()=>{O.built.pop();sfx.tap();draw()};const sv=$('#srv');if(sv)sv.onclick=serve;const nx=$('#nx');if(nx)nx.onclick=()=>{sfx.tap();sendOff()}}
function fitCard(){const c=card.firstChild;c.style.zoom=1;const H=card.clientHeight;if(!H)return;let z=1;for(let i=0;i<12&&c.scrollHeight*z>H-4&&z>.5;i++){z=Math.max(.5,Math.min(z-.03,(H-4)/c.scrollHeight));c.style.zoom=z}}
addEventListener('resize',()=>{if(mode==='card')setTimeout(fitCard,50)});
const fmtIn=v=>S.num==='ar'?v.replace(/\d/g,d=>AR[d]):v;
function num(d){if(!O||O.done||!(O.q.steps))return;if(d==='b'){O.val=O.val.slice(0,-1);sfx.tap()}else if(d==='ok'){if(O.val==='')return;const s=O.q.steps[O.step];if(+O.val===s.ans){O.step++;O.val='';O.tries=0;O.hint='';sfx.ok();if(O.step===O.q.steps.length)return O.buy?O.buy():win()}else return wrong(s.hint,()=>{O.step++;if(O.step===O.q.steps.length)O.buy?O.buy():win()},N(s.ans))}else if(O.val.length<7){O.val=(O.val==='0'?'':O.val)+d;sfx.tap()}draw()}
function wrong(hint,skip,ans){O.tries++;O.miss++;O.val='';sfx.no();if(cur){cur.s.cust.set('sad');setTimeout(()=>cur&&cur.s.cust&&cur.s.cust.set('smile'),1600)}streak=0;O.hint=O.tries===1?'حاولي مرة أخرى. اقرئي الطلب جيدا':hint;
 if(O.tries>=3&&skip){O.shown=1;toast(`الجواب هو <b>${ans}</b>`);O.tries=0;O.hint='';skip();if(!O||O.done)return}draw();card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake')}
function serve(){const q=O.q;if(q.word){if(!O.built.length)return;const w=O.built.map(t=>t.c).join('');if(w===q.word)return win();return wrong(`الكلمة من ${C(q.word.length,nn('حرف','حرفا','أحرف',0,'letter'),'n')}، وتبدأ بحرف (${q.word[0]})`,()=>{win()},q.word)}
 const bad=MENU.filter(m=>(O.tray[m[0]]||0)!==(q.tray[m[0]]||0));if(!bad.length)return win();wrong(`راجعي: ${bad.slice(0,2).map(m=>m[1]).join('، ')}`,()=>{O.tray=q.tray;win()},MENU.filter(m=>q.tray[m[0]]).map(m=>m[1]+' '+N(q.tray[m[0]])).join('، '))}
function win(){const i=O.i,o=lvl(i),z=S.stat[i]=S.stat[i]||{n:0,f:0};z.n++;const first=!O.miss;if(first){z.f++;streak++}else streak=0;S.served++;let pay=O.shown?0:SH[i].pay+4*o;if(!first)pay=Math.round(pay/2);const bonus=first?Math.min(10,Math.max(0,streak-1)*2):0;
 if(!O.shown)S.lv[i]=(S.lv[i]||0)+(first?1:.5);O.done=O.shown?'so':'good';O.msg=O.shown?'هكذا يكون الجواب':first?pick(['ممتازة يا فاطمة!','رائع! من أول مرة!','أنت بائعة ماهرة!','ما شاء الله!']):'أحسنت! لم تستسلمي';
 O.ansH=pay?`+ ${C(pay+bonus,DIN,'n')}${bonus?` 🔥 ${N(streak)}`:''}`:'';addCoins(pay+bonus);const a=cur.s.cust;a.set('happy');a.hop=.9;a.g.rotation.y=cur.s.ry+.5;P.hop=.9;P.set('happy');setTimeout(()=>P.set('smile'),1500);
 if(pay){const p=cur.s.w(0,2.6,1.6);burst(p,['#ffd34d','#ffb42e'],14,7,.8);if(first)burst(p,CONF,22,9);sfx.coin();setTimeout(sfx.ok,120)}
 if(lvl(i)>o){toast(`⭐ ${SH[i].n}: نجمة جديدة! الربح أكبر الآن`,3000);sfx.win()}save();draw();checkCert()}
function sendOff(){const s=cur.s,a=s.cust;a.wave=1;card.className='';walkTo(a,s.w(-6,0,9),10,()=>nextOrder(false))}
function cardKey(e){const k=e.key;if(k==='Escape'){$('#cx')&&$('#cx').click();return}if(!O)return;if(O.done){if(k==='Enter'){e.preventDefault();$('#nx')&&$('#nx').click()}return}
 const d=/^[0-9]$/.test(k)?k:AR.includes(k)?String(AR.indexOf(k)):null;if(O.q.steps){if(d){e.preventDefault();num(d)}else if(k==='Backspace'){e.preventDefault();num('b')}else if(k==='Enter'){e.preventDefault();num('ok')}}
 else if(k==='Enter'){e.preventDefault();serve()}else if(O.q.word){if(k==='Backspace'){O.built.pop();draw()}else{const t=O.tiles.find(t=>t.c===k&&!O.built.includes(t));if(t){O.built.push(t);draw()}}}}
/* buying: work out what is left */
function buy(p){const it=p.s||p.d,c=it.cost;if(S.coins<c){sfx.no();toast(`تحتاجين إلى ${C(c-S.coins,DIN)}. اخدمي زبائن أكثر!`);return}
 hideNear();mode='card';document.body.classList.add('busy');const left=S.coins-c;O={q:{text:`معك الآن ${C(S.coins,DIN,'n')}، وثمن ${it.n} ${C(c,DIN,'n')}. كم يبقى معك بعد الشراء؟`,en:'',steps:[st('الباقي بعد الشراء',left,X(S.coins,'−',c))]},s:{n:it.n,e:it.e},i:p.s?p.s.i:0,step:0,val:'',tries:0,miss:0,done:0};
 O.buy=()=>{O=null;card.className='';mode='play';document.body.classList.remove('busy');S.coins-=c;if(p.s){S.shops.push(p.s.i);save();drawShop(p.s,1);customer(p.s);p.s.cust.g.position.copy(p.s.w(3.4,0,6));p.s.cust.g.rotation.y=p.s.ry+Math.PI}else{S.deco.push(p.i);save();drawDeco(p.i,1);pl.z+=6}
  refreshPads();hud();sfx.build();setTimeout(()=>{sfx.win();burst(new T.Vector3(p.x,5,p.z),CONF,50,13)},1900);toast(`🎉 مبارك! ${it.n} لك الآن`,3400);setTimeout(checkCert,3600)};draw();$('#cx').onclick=()=>{O=null;card.className='';mode='play';document.body.classList.remove('busy')};card.querySelector('.st').innerHTML='';card.className='on'}
/* ================= jump course ================= */
let course=null;const CX=400;
function pfm(x,y,z,w,d,c,t){const g=new T.Group();g.position.set(x,y,z);const b=new B();b.add(w,.7,d,0,-.35,0,c,.14);b.add(w-.4,.06,d-.4,0,.02,0,'#ffffff',.02);g.add(b.mesh());if(t){const s=sprite(textTex(t,{w:384,h:160,bg:dark(c,.72),bd:'#fff',r:40,fs:96}),3.3,1.38);s.position.y=2.5;g.add(s);g.userData.s=s}scene.add(g);return g}
function startCourse(m){hideNear();$('#toast').className='';course={m,x:CX,y:0,n:0,ok:0,pf:[],miss:0,t0:tm,all:[]};document.body.classList.add('jumping');pl.bx=pl.x;pl.bz=pl.z+5;
 const st_=pfm(CX,0,0,9,5,'#8e4fe0');course.all.push(st_);course.pf.push({x:CX,z:0,w:9,d:5,top:0,g:st_});
 const b=new B();for(let i=0;i<150;i++)b.add(1.6,1.6,1.6,CX-20+(i%15)*2.8,-11+((i*7)%5)*.2,8-Math.floor(i/15)*9.6,CONF[i%5],.5,i);course.pool=b.mesh(0);scene.add(course.pool);
 pl.x=CX;pl.z=0;pl.y=.1;pl.vy=0;cy=0;cp=.42;cpos.set(CX,9,14);clook.set(CX,2,-3);course.cp=[CX,0,0];nextRow()}
function nextRow(){const c=course;c.q=jumpQ(c.m,c.n);const y=c.n*.55+.4,z=-c.n*7.2-7.6;c.y=y;const cs=shuf(CL.slice(0,5));c.row=c.q.o.map((t,i)=>{const g=pfm(c.x+(i-1)*4.2,y,z,3.6,3.6,cs[i],t);g.scale.setScalar(.01);anim.push({t:-i*.08,f(t){if(t<0)return;const k=Math.min(1,t/.3);g.scale.setScalar(.01+k*(1+.15*Math.sin(k*Math.PI)));if(k===1)g.scale.setScalar(1);return k===1}});c.all.push(g);const p={x:c.x+(i-1)*4.2,z,w:3.6,d:3.6,top:y,g,t,row:1};c.pf.push(p);return p});
 $('#jq').innerHTML=`<b>${c.q.q}</b><span>${N(c.n+1)} / ${N(10)}</span>`}
function landed(o){const c=course;if(!o||!c)return;if(o.fin){return endCourse(1)}if(!o.row||o.done||!c.row.includes(o))return;
 if(o.t===c.q.a){o.done=1;c.ok++;c.n++;sfx.ok();burst(new T.Vector3(o.x,o.top+1,o.z),CONF,20,8);c.row.forEach(p=>{if(p!==o){p.dead=1;drop(p.g)}else p.g.userData.s.visible=false});c.cp=[o.x,o.top,o.z];
  if(c.n===10){const y=c.y+.5,z=-c.n*7.2-8.6,g=pfm(c.x,y,z,12,7,'#ffd34d');const s=sprite(textTex('النهاية',{w:512,h:150,bg:'#2fae5b',bd:'#fff',r:44}),6,1.76);s.position.y=4.4;g.add(s);c.all.push(g);c.pf.push({x:c.x,z,w:12,d:7,top:y,g,fin:1});$('#jq').innerHTML='<b>اقفزي إلى النهاية!</b><span>🏁</span>';c.row=[]}else nextRow()}
 else{o.done=1;o.dead=1;c.miss++;sfx.fall();drop(o.g);pl.air=1}}
function drop(g){anim.push({t:0,f(t){if(t<.12){g.rotation.z=Math.sin(t*90)*.05;return}g.position.y-=t*.7;g.rotation.x+=.03;if(t>1.6){g.visible=false;return true}}})}
function respawn(){const c=course;burst(new T.Vector3(pl.x,c.y-8,pl.z),CONF,20,9);sfx.boing();pl.x=c.cp[0];pl.y=c.cp[1]+3;pl.z=c.cp[2];pl.vy=0;c.lock=1;toast('لا بأس! حاولي من جديد',1300)}
function courseStep(){}
function endCourse(f){const c=course;if(!c||c.end)return;if(f){c.end=1;const pay=30+Math.max(0,20-c.miss*4);S.best[c.m]++;sfx.win();burst(new T.Vector3(pl.x,pl.y+2,pl.z-2),CONF,60,13);toast(`🏆 وصلت إلى النهاية! + ${C(pay,DIN,'n')}`,3000);P.hop=1.5;const z=S.stat['j'+c.m]=S.stat['j'+c.m]||{n:0,f:0};z.n+=10;z.f+=Math.max(0,10-c.miss);addCoins(pay);setTimeout(()=>quitCourse(),TEST?50:2600)}else quitCourse()}
function quitCourse(){const c=course;if(!c)return;c.all.forEach(g=>scene.remove(g));scene.remove(c.pool);course=null;document.body.classList.remove('jumping');pl.x=pl.bx;pl.z=Math.min(23,pl.bz);pl.y=0;pl.vy=0;cy=0;cp=.36;cpos.set(pl.x,7,pl.z+10);clook.set(pl.x,2,pl.z);refreshPads();hud()}
$('#jx').onclick=()=>endCourse(0);
/* ================= dressing room ================= */
let spin=.35;const WR={hair:[['h0','حجاب',0],['h1','حجاب بزهرة',0],['h2','شعر طويل',0],['h3','ضفيرتان',0],['h4','شعر مجعد',30],['h5','شعر قصير',30]],out:[['o0','فستان طويل',0],['o1','سترة',0],['o2','أفرول',40],['o3','رياضي',60]],acc:[['a0','بدون',0],['a1','نظارة',20],['a2','حقيبة ظهر',40],['a3','سماعات',80],['a4','تاج',150],['a5','قبعة',30]],pet:[['p0','بدون',0],['p1','قطة',120],['p2','أرنب',120]]};
let dtab='hair';function dress(){mode='dress';spin=.35;hideNear();document.body.classList.add('busy');drawDress();$('#dress').className='on'}
function drawDress(){const L=S.look,T_=[['hair','الرأس','🧕'],['out','الملابس','👗'],['acc','الإضافات','🎒'],['pet','الحيوان','🐱']];let h=`<div class="top"><button class="x" id="dx">✓</button><div class="ttl">غرفة الملابس<small>Dressing room</small></div><div class="cn"><em class="co"></em> ${N(S.coins)}</div></div><div class="tabs">${T_.map(t=>`<button data-t="${t[0]}" class="${t[0]===dtab?'on':''}">${t[2]}<span>${t[1]}</span></button>`).join('')}</div><div class="items">${WR[dtab].map(w=>{const o=!w[2]||S.own.includes(w[0]);return`<button data-w="${w[0]}" class="${L[dtab]===w[0]?'on':''} ${o?'':'lk'}">${w[1]}${o?'':`<small><em class="co"></em> ${N(w[2])}</small>`}</button>`}).join('')}</div>`;
 const pal=(k,a,t)=>`<div class="pal"><span>${t}</span>${a.map((c,i)=>`<button data-c="${k}" data-i="${i}" class="${L[k]===i?'on':''}" style="background:${c}" aria-label="${t} ${i+1}"></button>`).join('')}</div>`;
 if(dtab==='hair')h+=pal('hc',L.hair==='h0'||L.hair==='h1'?CL:HC,L.hair==='h0'||L.hair==='h1'?'لون الحجاب':'لون الشعر')+pal('skin',SK,'لون البشرة');if(dtab==='out')h+=pal('oc',CL,'لون الملابس');
 const D=$('#dress');D.innerHTML=h;$('#dx').onclick=()=>{sfx.ok();save();D.className='';document.body.classList.remove('busy');mode='play';if(!S.started){S.started=1;save();toast('اذهبي إلى متجر العصير! اتبعي السهم الأصفر',3500)}};
 D.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{dtab=b.dataset.t;sfx.tap();drawDress()});
 D.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=WR[dtab].find(x=>x[0]===b.dataset.w);if(w[2]&&!S.own.includes(w[0])){if(S.coins<w[2]){sfx.no();toast(`تحتاجين إلى ${C(w[2]-S.coins,DIN)}`);return}addCoins(-w[2]);S.own.push(w[0]);sfx.coin()}L[dtab]=w[0];if(dtab==='hair'&&!/h[01]/.test(w[0])&&L.hc>3)L.hc=0;sfx.tap();save();makePlayer();P.hop=.5;drawDress()});
 D.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{L[b.dataset.c]=+b.dataset.i;sfx.tap();save();makePlayer();drawDress()})}
/* ================= report, certificate, settings ================= */
const RN={juice:'الضرب والجمع | Multiplying and adding',books:'الشراء والباقي | Change',fruit:'القسمة والباقي | Division, remainder',signs:'الجمع والمفرد والعكس والأفعال | Arabic words',food:'فهم المقروء | Reading carefully',clothes:'التخفيض | Discounts, 3 steps',toys:'الأعداد الكبيرة والتقريب | Big numbers, rounding',office:'الرسم البياني وعلامات العد | Graphs, tally marks'};
let pm='play';function modal(h){if(mode!=='modal')pm=mode;mode='modal';$('#mb').innerHTML='<button class="x" id="mx">✕</button>'+h;$('#modal').className='on';$('#mx').onclick=()=>{$('#modal').className='';mode=pm;sfx.tap()}}
function report(){const row=(n,z)=>{const p=z&&z.n?Math.round(z.f/z.n*100):0;return`<tr><td>${n}</td><td>${N(z?z.n:0)}</td><td>${z&&z.n?`<div class="bar"><i style="width:${p}%"></i></div>${N(p)}٪`:'–'}</td></tr>`};
 modal(`<h2>كيف حالي؟ <small>Progress report</small></h2><table><tr><th>المهارة</th><th>عدد الطلبات</th><th>صحيح من أول مرة</th></tr>${SH.map(s=>row(`<b>${s.n}</b><br><small>${RN[s.k]}</small>`,S.stat[s.i])).join('')}${row('<b>قفزة الأرقام</b><br><small>سرعة الحساب | Quick maths</small>',S.stat.jmath)}${row('<b>قفزة الكلمات</b><br><small>سرعة القراءة | Quick reading</small>',S.stat.jword)}</table>`)}
const CT=[[3,'البائعة الماهرة','Skilled Seller'],[6,'سيدة الأعمال الصغيرة','Young Businesswoman'],[8,'ملكة السوق','Queen of the Market']];
function checkCert(){const c=CT.filter(c=>S.shops.length>=c[0]).pop();if(c&&!S.cert.includes(c[0])){S.cert.push(c[0]);save();sfx.win();toast('🏅 حصلت على شهادة جديدة! اضغطي على الكأس',4200);$('#bc').classList.add('new')}}
function cert(){$('#bc').classList.remove('new');const c=CT.filter(c=>S.shops.length>=c[0]).pop();if(!c)return modal(`<h2>الشهادة <small>Certificate</small></h2><p class="big1">🏅</p><p>افتحي ${C(3,nn('متجر','متجرا','متاجر',0,'shop'))} لتحصلي على شهادتك الأولى.</p><p dir="ltr"><small>Open 3 shops to earn the first certificate.</small></p>`);
 const d=new Date().toLocaleDateString('en-GB');modal(`<div class="noprint nm"><label>الاسم <input id="nmI" maxlength="28" value="${(S.name||'فاطمة').replace(/[<"&]/g,'')}"></label><button class="big" id="prt">اطبعي 🖨️ <small>Print</small></button></div><div class="cert" id="ct"><div class="ci"><div class="cs">★ ★ ★</div><h1>شهادة تقدير</h1><p>تشهد <b>Arabic School for Kids</b> أن</p><h3 id="cn">${(S.name||'فاطمة').replace(/[<&]/g,'')}</h3><p>فازت بلقب</p><h2>${c[1]}</h2><p dir="ltr" class="ce">${c[2]}</p><p>في لعبة سوق فاطمة، وخدمت ${C(S.served,nn('زبون','زبونا','زبائن',0,'customer'),'a')}</p><p dir="ltr" class="ce">Fatima's Shop Empire &nbsp;•&nbsp; ${d}</p></div></div>`);
 $('#nmI').oninput=e=>{S.name=e.target.value;$('#cn').textContent=S.name;save()};$('#prt').onclick=()=>window.print()}
function settings(){modal(`<h2>الإعدادات <small>Settings</small></h2><div class="set"><button id="s1">الأرقام: <b>${S.num==='ar'?'١٢٣':'123'}</b><small>Number style</small></button><button id="s2">الصوت: <b>${S.snd?'🔊':'🔇'}</b><small>Sound effects</small></button></div><p class="ctl">🎮 الأسهم للمشي، المسافة للقفز، Enter للاختيار<br><small dir="ltr">Arrows or WASD to walk, Space to jump, Enter to choose, drag to look around</small></p>`);$('#s1').onclick=()=>{S.num=S.num==='ar'?'en':'ar';save();hud();refreshPads();settings()};$('#s2').onclick=()=>{S.snd=S.snd?0:1;save();sfx.tap();settings()}}
$('#bd').onclick=()=>{if(mode==='play'&&!course){sfx.tap();dress()}};$('#br').onclick=()=>{if(mode==='play'){sfx.tap();report()}};$('#bc').onclick=()=>{if(mode==='play'){sfx.tap();cert()}};$('#bs').onclick=()=>{if(mode==='play'){sfx.tap();settings()}};
function full(){const d=document,e=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const f=e.requestFullscreen||e.webkitRequestFullscreen;const alt=()=>{if(self!==top)open(location.href,'_blank');else scrollTo(0,1)};if(f)try{const p=f.call(e);p&&p.catch&&p.catch(alt)}catch(_){alt()}else alt()}}
$('#bf').onclick=full;
$('#go').onclick=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}sfx.win();if(self!==top&&innerWidth<560&&innerHeight<420)full();$('#menu').className='';document.body.classList.remove('busy');if(!S.started)dress();else mode='play'};
/* ================= start ================= */
function boot(){size();SH.forEach(s=>{drawShop(s);if(s.own){customer(s);s.cust.g.position.copy(s.w(3.4,0,6))}});S.deco.forEach(i=>drawDeco(i));makePlayer();pl.ry=0;P.g.rotation.y=0;coinField();refreshPads();hud();$('#go').innerHTML=S.started?'أكملي اللعب <small>Continue</small>':'هيا نلعب <small>Play</small>';$('#load').remove();
 cpos.set(4,4,24);if(!TEST)requestAnimationFrame(t=>{last=t;loop(t)});else window.G={step:(n,dt=.033)=>{for(let i=0;i<n;i++)step(dt);ren.render(scene,cam)},S,pl,key,get O(){return O},get cur(){return cur},get course(){return course},get mode(){return mode},pads,SH,DE,act,dress,report,cert,settings,refreshPads,openShop,startCourse,buy,getPads:()=>pads,num,ren,cam,newQ,addCoins,serve,draw,Q,setQ(q){O.q=q;O.step=0;draw()}}}
Promise.race([Promise.all([document.fonts.load('800 40px "Baloo Bhaijaan 2"','سوق'),document.fonts.load('800 40px "Baloo Bhaijaan 2"','A1')]),new Promise(r=>setTimeout(r,3000))]).then(boot,boot);
