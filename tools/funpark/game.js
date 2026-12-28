/* ================= state ================= */
const KEY='fatima-fun-park-v1';
var S={num:'ar',snd:1,coins:0,shops:[0],lv:{},stat:{},deco:[],served:0,sk:[0,0,0].map(()=>({n:0,f:0})),best:{tab:0,tens:0},own:['h0','o0','a0','p0'],look:{gender:'g',skin:1,hair:'h0',hc:0,out:'o0',oc:0,acc:'a0',pet:'p0'},started:0,cert:[]};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S=Object.assign(S,o);else{const q=JSON.parse(localStorage.getItem('fatima-shop-empire-v1')||'null');if(q&&q.look){S.look=Object.assign(S.look,q.look);S.own=[...new Set(S.own.concat(q.own||[]))];S.num=q.num||S.num}}}catch(e){}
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
{k:'carousel',n:'دوامة الخيل',e:'Carousel',c:'#e85fae',c2:'#ffe6f4',cost:0,pay:4},
{k:'cups',n:'الفناجين الدوارة',e:'Spinning Teacups',c:'#18b5c9',c2:'#dcfbff',cost:60,pay:5},
{k:'ship',n:'السفينة المتأرجحة',e:'Swinging Ship',c:'#c77a2e',c2:'#fff0d9',cost:150,pay:6},
{k:'cars',n:'سيارات التصادم',e:'Bumper Cars',c:'#3f86ee',c2:'#e3efff',cost:280,pay:7},
{k:'chairs',n:'الكراسي الطائرة',e:'Flying Chairs',c:'#f5a623',c2:'#fff6d6',cost:450,pay:8},
{k:'tower',n:'برج القفز',e:'Drop Tower',c:'#5b5fd0',c2:'#e9eaff',cost:650,pay:9},
{k:'wheel',n:'العجلة الكبيرة',e:'Big Wheel',c:'#8e4fe0',c2:'#f1e6ff',cost:900,pay:10},
{k:'coaster',n:'قطار الجبل',e:'Roller Coaster',c:'#2fae5b',c2:'#e2f9e8',cost:1250,pay:12}];
const DE=[{n:'النافورة',e:'Fountain',z:-8,cost:120,need:2},{n:'الترامبولين',e:'Trampolines',z:-24,cost:250,need:4},{n:'حديقة الزهور',e:'Flower garden',z:-40,cost:450,need:6},{n:'المنطاد',e:'Hot-air balloon',z:-60,cost:1500,need:8}];
const solids=[],anim=[];
const gt=canv(512,512,(x,w)=>{x.fillStyle='#8fdc6a';x.fillRect(0,0,w,w);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle='#85d360';x.fillRect(i*64,j*64,64,64)}});gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(14,14);
const gm=new T.Mesh(new T.PlaneGeometry(220,220),new T.MeshLambertMaterial({map:gt}));gm.rotation.x=-Math.PI/2;gm.position.set(0,0,-24);gm.receiveShadow=true;scene.add(gm);
const rt=canv(256,256,(x,w)=>{x.fillStyle='#fff3dd';x.fillRect(0,0,w,w);x.fillStyle='#c9f0ee';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);x.strokeStyle='#a9dcd8';x.lineWidth=4;x.strokeRect(0,0,128,128);x.strokeRect(128,128,128,128)});rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.repeat.set(5,22);
const road=new T.Mesh(new T.PlaneGeometry(20,88),new T.MeshLambertMaterial({map:rt}));road.rotation.x=-Math.PI/2;road.position.set(0,.03,-22);road.receiveShadow=true;scene.add(road);
{const b=new B();const tree=(x,z,s)=>{b.add(.7*s,2.2*s,.7*s,x,1.1*s,z,'#8a5a3a',.08);b.add(2.8*s,1.5*s,2.8*s,x,2.7*s,z,'#4fb04a',.3);b.add(2*s,1.2*s,2*s,x,3.8*s,z,'#66c95a',.28);b.add(1.1*s,.8*s,1.1*s,x,4.6*s,z,'#86dd70',.22)};
 for(let i=0;i<13;i++){const z=24-i*8;tree(-29-(i%3)*2.4,z,1.1+(i%2)*.3);tree(29+((i+1)%3)*2.4,z,1.2+(i%3)*.15)}for(let i=0;i<8;i++){tree(-24+i*7,28+(i%2)*2,1.2);tree(-24+i*7,-79-(i%2)*2,1.4)}
 for(let i=0;i<6;i++)for(const s of[-1,1]){const z=8-i*16;if(i===0||i>4){b.add(.24,2.6,.24,s*10.4,1.3,z,'#6a4fae',.05);b.add(.66,.66,.66,s*10.4,2.8,z,'#fff2a8',.14)}for(const o of[-1.7,1.7]){b.add(1.7,.5,.8,s*11,.25,z+o,'#ffb8d9',.08);for(let q=-1;q<2;q++)b.add(.34,.34,.34,s*11+q*.5,.66,z+o,['#ff8fc7','#ffd34d','#fff'][q+1],.1)}}
 for(let i=0;i<14;i++){const a=i*1.9;b.add(9,3.4+i%3,9,Math.cos(a)*100,1.6,-24+Math.sin(a)*90,['#a7e58c','#b9ec9f','#97d97c'][i%3],1.2)}
 /* flags across the path and the big gate */
 for(const z of[-24,-40]){for(const q of[-1,1])b.add(.3,8.6,.3,q*10.4,4.3,z,'#e85fae',.06);for(let i=0;i<17;i++){const x=-9.6+i*1.2,y=8.2-1.3*(1-(x/9.8)**2);b.add(1.3,.07,.07,x,y,z,'#fff');b.add(.6,.6,.08,x,y-.4,z,CL[i%8],.02,0,0,Math.PI/4)}}
 for(const q of[-1,1]){b.add(1.3,8.4,1.3,q*9.9,4.2,-8,'#8e4fe0',.16);b.add(1.7,.5,1.7,q*9.9,8.6,-8,'#ffd34d',.12);b.add(.9,.9,.9,q*9.9,9.6,-8,'#ff8fc7',.3)}b.add(18.6,2.4,.8,0,8.2,-8,'#8e4fe0',.2);b.add(18.2,2,.9,0,8.2,-8,'#ffe6f4',.12);for(let i=0;i<19;i++)b.add(.3,.3,.3,-9+i,9.5,-8,['#ffd34d','#fff','#5ce0ff'][i%3],.12);
 for(const q of[1,-1]){const p=plane(textTex('ملاهي فاطمة',{w:1024,h:150,fs:120,col:'#8e2fd0',st:'#ffffff'}),14,2);p.position.set(0,8.2,-8+q*.48);if(q<0)p.rotation.y=Math.PI;scene.add(p)}
 scene.add(b.mesh())}
const clouds=[];for(let i=0;i<9;i++){const b=new B();b.add(7,2,4,0,0,0,'#fff',.8);b.add(4,2.6,3.4,1,1.1,0,'#fff',.9);b.add(3,1.6,3,-3,.5,.5,'#fff',.7);const m=b.mesh(0);m.material=new T.MeshBasicMaterial({color:'#fff',fog:false});m.receiveShadow=false;m.position.set(R(-70,70),R(24,36),R(-100,20));scene.add(m);clouds.push(m)}
/* ---------- rides ---------- */
const oct=(b,w,h,y,c,r=0)=>{for(let k=0;k<4;k++)b.add(w,h,w*.414,0,y,0,c,r,k*Math.PI/4)};
let KM=null;function miniKid(){if(!KM)KM=[0,1,2,3,4,5,6,7].map(i=>{const girl=i%2===0,b=new B(),c=CL[i],h=CL[(i*3+1)%8],sk=SK[i%4],hr=HC[i%3];b.add(.8,.8,.5,0,.4,0,c,.09);for(const q of[-1,1]){b.add(.26,.8,.28,q*.52,.95,0,c,.06);b.add(.26,.24,.28,q*.52,1.42,0,sk,.07);b.add(.32,.3,.7,q*.2,.12,.4,dark(c,.6),.06)}b.add(.92,.86,.82,0,1.25,0,sk,.16);
 if(girl){b.add(1.06,.34,.96,0,1.64,-.04,h,.12);b.add(1.06,1,.4,0,1.2,-.34,h,.13);for(const q of[-1,1])b.add(.18,.9,.84,q*.47,1.2,0,h,.07);b.add(1,.22,.86,0,.8,.02,h,.09)}else{b.add(1,.3,.9,0,1.66,-.02,hr,.1);b.add(1,.6,.24,0,1.4,-.36,hr,.08)}
 const g=new T.Group();g.add(b.mesh());const f=new T.Mesh(new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:faceTex('happy',0),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));f.position.set(0,1.23,.418);g.add(f);return g});return pick(KM).clone()}
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function seat(s,p,x,y,z,ry=0,k=1){const g=grp(p,x,y,z);g.rotation.y=ry;g.scale.setScalar(k);s.seats.push(g);return g}
function fill(s,n){let c=0;for(const g of s.seats){if(c>=n)break;if(!g.children.length){const m=miniKid();g.add(m);c++;let t0=0;m.scale.setScalar(.01);anim.push({t:-c*.09,f(t){if(t<0)return;const k=Math.min(1,t/.35);m.scale.setScalar(Math.max(.01,k*(1+.3*Math.sin(k*Math.PI))));if(k===1){m.scale.setScalar(1);return true}}})}}}
function empty(s){s.seats.forEach(g=>g.clear())}
const M={
carousel(s,A){const b=new B();oct(b,8.4,.4,.5,'#ffd9ec',.08);oct(b,8.6,.16,.36,s.c,.05);A.st(b);const r=grp(A.g,0,.7,0),q=new B();q.add(1.4,5,1.4,0,2.5,0,'#fff',.14);q.add(1.44,5,1.44,0,2.5,0,'#ffd34d',.14,Math.PI/4);oct(q,8.6,.5,5.1,'#ffffff',.1);oct(q,8,.6,5.6,s.c,.12);oct(q,5.8,.7,6.2,'#ffd34d',.14);oct(q,3.4,.7,6.8,s.c,.14);oct(q,1.3,.8,7.4,'#ffd34d',.14);for(let i=0;i<16;i++){const a=i*Math.PI/8;q.add(.34,.34,.34,Math.sin(a)*4.05,4.9,Math.cos(a)*4.05,['#fff2a8','#5ce0ff'][i%2],.12)}r.add(q.mesh());
 const H=[];for(let i=0;i<8;i++){const a=i*Math.PI/4,c=['#ffffff','#c58a55','#e6c7a0','#8a5a3a'][i%4],h=grp(r,Math.sin(a)*2.95,1,Math.cos(a)*2.95);h.rotation.y=a+Math.PI/2;const w=new B();w.add(.62,.66,1.35,0,.1,0,c,.18);w.add(.4,.9,.46,0,.62,.62,c,.12,0,.35);w.add(.4,.42,.74,0,1.05,.95,c,.12);w.add(.14,.8,.3,0,.8,.38,dark(c,.55),.05,0,.35);for(const e of[-1,1]){w.add(.1,.24,.1,e*.12,1.34,.72,c,.03);w.add(.05,.12,.12,e*.21,1.12,1.0,'#2b1c33',.015);w.add(.18,.66,.2,e*.2,-.42,.46,c,.05,0,-.5);w.add(.18,.66,.2,e*.2,-.42,-.46,c,.05,0,.5)}w.add(.66,.16,.6,0,.46,-.1,CL[i],.05);w.add(.16,.7,.16,0,-.05,-.78,dark(c,.55),.05,0,.3);w.add(.1,4.4,.1,0,1.7,.24,'#ffd34d',.03);h.add(w.mesh());seat(s,h,0,.5,-.12,0,.72);H.push(h)}
 return ph=>{r.rotation.y=ph*.9;H.forEach((h,i)=>h.position.y=1.15+Math.sin(ph*3+i*1.7)*.38)}},
cups(s,A){const b=new B();oct(b,8.8,.3,.45,s.c,.06);A.st(b);const r=grp(A.g,0,.62,0),q=new B();oct(q,8.2,.16,.06,'#ffffff',.04);oct(q,6,.14,.1,'#ffe3f1',.04);oct(q,1.7,1.6,.9,'#ffd34d',.2);oct(q,1.1,.5,1.9,s.c,.14);r.add(q.mesh());const K=[];for(let i=0;i<4;i++){const a=i*Math.PI/2,u=grp(r,Math.sin(a)*2.75,.15,Math.cos(a)*2.75),c=['#8e4fe0','#e85fae','#f5a623','#3f86ee'][i],w=new B();oct(w,2.5,.14,.08,'#fff',.05);oct(w,1.6,.5,.4,c,.12);for(let k=0;k<8;k++){const g=k*Math.PI/4;w.add(1,1,.22,Math.sin(g)*1.1,1,Math.cos(g)*1.1,k%2?c:'#ffffff',.06,g)}w.add(.2,.8,.7,1.5,1,0,c,.08);u.add(w.mesh());seat(s,u,-.42,.75,0,0,.8);seat(s,u,.42,.75,0,Math.PI,.8);K.push(u)}
 return ph=>{r.rotation.y=ph*.6;K.forEach((u,i)=>u.rotation.y=-ph*(1.7+i*.15))}},
ship(s,A){const b=new B();b.add(9.4,.25,5,0,.42,0,'#7fd4ff',.06);for(const z of[-1.75,1.75]){for(const q of[-1,1])b.add(.42,7,.42,q*1.55,3.7,z,'#8e4fe0',.08,0,0,q*.44);b.add(.7,.7,.7,0,6.9,z,'#ffd34d',.14)}b.add(.4,.4,3.8,0,6.9,0,'#ffd34d',.08);A.st(b);const r=grp(A.g,0,6.9,0),q=new B();q.add(4.6,1,1.9,0,-5,0,s.c,.2);q.add(3.6,.5,1.6,0,-5.6,0,dark(s.c,.7),.16);for(const e of[-1,1]){q.add(1.9,1,1.7,e*2.8,-4.65,0,s.c,.2,0,0,e*.42);q.add(.5,1.3,.5,e*3.75,-3.8,0,'#ffd34d',.14,0,0,-e*.2);q.add(.16,5,.16,e*1,-2.4,.0,'#5a3a1c',.04,0,0,e*.4)}q.add(6.2,.22,2.06,0,-4.5,0,'#ffe08a',.06);r.add(q.mesh());for(const x of[-2.2,-.75,.75,2.2])for(const z of[-.42,.42])seat(s,r,x,-4.55+(Math.abs(x)>2?.25:0),z,x<0?Math.PI/2:-Math.PI/2,.74);
 return(ph,sp)=>{r.rotation.z=Math.sin(ph*1.9)*.78*sp}},
cars(s,A){const b=new B();b.add(9.6,.3,7.6,0,.42,0,'#4b4f73',.05);for(const q of[-1,1]){b.add(9.8,.7,.4,0,.8,q*3.8,q>0?s.c:'#ffd34d',.12);b.add(.4,.7,7.8,q*4.8,.8,0,s.c,.12)}for(let i=0;i<9;i++)b.add(.5,.32,.44,-4.4+i*1.1,.84,3.82,'#fff',.05);for(const x of[-4.8,4.8])b.add(.5,5.2,.5,x,3,-3.8,s.c,.08);b.add(10.2,1.5,.4,0,5.4,-3.8,'#ffffff',.12);for(let i=0;i<9;i++)b.add(.6,.6,.2,-4.4+i*1.1,5.4,-3.55,CL[i%8],.2);A.st(b);const K=[];for(let i=0;i<5;i++){const u=grp(A.g,0,.58,0),c=['#e85fae','#ffd34d','#7ac943','#8e4fe0','#ff8a3c'][i],w=new B();w.add(1.5,.34,2,0,.26,0,'#37304a',.12);w.add(1.3,.6,1.8,0,.6,0,c,.2);w.add(1.1,.7,.3,0,1,-.66,dark(c,.8),.1);w.add(.8,.12,.3,0,1,.5,'#fff',.05);w.add(.07,2.2,.07,0,1.9,-.8,'#fff',.02);w.add(.26,.26,.26,0,3,-.8,c,.1);for(const e of[-1,1])w.add(.26,.2,.1,e*.4,.66,.9,'#fff2a8',.04);u.add(w.mesh());seat(s,u,0,.72,-.15,0,.82);K.push(u)}
 const at=(i,t)=>[Math.sin(t*(.8+i*.07)+i*1.3)*3.4,Math.sin(t*(1.15-i*.06)+i*2.1)*2.5];return ph=>{K.forEach((u,i)=>{const p=at(i,ph),n=at(i,ph+.05);u.position.x=p[0];u.position.z=p[1];u.rotation.y=Math.atan2(n[0]-p[0],n[1]-p[1])});for(let k=0;k<3;k++)for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const p=K[i].position,o=K[j].position,dx=o.x-p.x,dz=o.z-p.z,l=Math.hypot(dx,dz)||.01;if(l<2.05){const m=(2.05-l)/2/l;p.x=Math.max(-3.7,Math.min(3.7,p.x-dx*m));o.x=Math.max(-3.7,Math.min(3.7,o.x+dx*m));p.z=Math.max(-2.7,Math.min(2.7,p.z-dz*m));o.z=Math.max(-2.7,Math.min(2.7,o.z+dz*m))}}}},
chairs(s,A){const b=new B();oct(b,6,.4,.5,'#ffe3b0',.08);oct(b,2,6.4,3.8,'#ffffff',.14);for(let i=0;i<4;i++)oct(b,2.12,.5,1.6+i*1.5,CL[i],.08);A.st(b);const r=grp(A.g,0,7.2,0),q=new B();oct(q,6,.7,0,s.c,.14);oct(q,6.3,.24,-.4,'#fff',.06);oct(q,4,.7,.6,'#ffffff',.14);oct(q,2.2,.8,1.2,'#8e4fe0',.14);r.add(q.mesh());const K=[];for(let i=0;i<8;i++){const y=grp(r);y.rotation.y=i*Math.PI/4;const u=grp(y,0,-.4,2.75),w=new B();for(const e of[-1,1])w.add(.06,3.6,.06,e*.42,-1.8,0,'#8b93a5');w.add(.96,.14,.7,0,-3.7,0,CL[i],.05);w.add(.96,.8,.12,0,-3.3,-.36,CL[i],.05);u.add(w.mesh());seat(s,u,0,-3.62,0,0,.76);K.push(u)}
 return(ph,sp)=>{r.rotation.y=ph*1.3;K.forEach(u=>u.rotation.x=-sp*.55)}},
tower(s,A){const b=new B();b.add(6,.5,6,0,.5,0,s.c2,.1);for(const x of[-.8,.8])for(const z of[-.8,.8])b.add(.34,11,.34,x,6,z,s.c,.06);for(let i=0;i<8;i++){b.add(1.9,.16,1.9,0,1.4+i*1.35,0,i%2?'#ffd34d':'#ffffff',.04)}b.add(2.6,.7,2.6,0,11.6,0,'#ffd34d',.16);b.add(1.6,.8,1.6,0,12.3,0,s.c,.16);b.add(.5,.9,.5,0,13,0,'#ff8fc7',.14);A.st(b);const r=grp(A.g,0,1,0),q=new B();for(let i=0;i<4;i++){const a=i*Math.PI/2;q.add(3.1,1.5,.4,Math.sin(a)*1.35,.9,Math.cos(a)*1.35,'#e85fae',.12,a);q.add(3.1,.3,1,Math.sin(a)*1.85,.2,Math.cos(a)*1.85,'#ffd34d',.1,a)}r.add(q.mesh());for(let i=0;i<4;i++)for(const e of[-.7,.7]){const a=i*Math.PI/2;seat(s,r,Math.sin(a)*1.95+Math.cos(a)*e,.36,Math.cos(a)*1.95-Math.sin(a)*e,a,.78)}s.seats.sort((p,q)=>q.position.z-p.position.z);
 return(ph,sp)=>{const t=(ph*.27)%1;const y=t<.5?t*2*(2-t*2)*1:t<.62?1:t<.74?1-((t-.62)/.12)**2:t<.84?.14*Math.sin((t-.74)/.1*Math.PI):0;r.position.y=1+y*8.6*Math.min(1,sp*1.7)}},
wheel(s,A){const b=new B(),Y=5.3;b.add(7,.4,4.4,0,.5,0,s.c2,.1);for(const z of[-1.5,1.5]){for(const q of[-1,1])b.add(.4,5.6,.4,q*1.2,2.9,z,'#ffffff',.08,0,0,q*.42);b.add(.8,.8,.5,0,Y,z,'#ffd34d',.16)}A.st(b);const r=grp(A.g,0,Y,0),q=new B(),N_=20;q.add(.5,.5,3,0,0,0,'#ffd34d',.12);for(const z of[-1.05,1.05]){for(let i=0;i<N_;i++){const a=(i+.5)*2*Math.PI/N_;q.add(1.34,.28,.22,Math.cos(a)*4.1,Math.sin(a)*4.1,z,i%2?s.c:'#e85fae',.05,0,0,a+Math.PI/2)}for(let i=0;i<4;i++)q.add(8.2,.16,.14,0,0,z,'#fff',.03,0,0,i*Math.PI/4)}r.add(q.mesh());const K=[];for(let i=0;i<8;i++){const u=grp(A.g),c=CL[i],w=new B();w.add(.12,.12,2.3,0,0,0,'#ffd34d',.04);w.add(1.5,.7,1.3,0,-1.3,0,c,.14);w.add(1.6,.26,1.4,0,-.02,0,c,.1);for(const x of[-.66,.66])for(const z of[-.5,.5])w.add(.09,1.1,.09,x,-.5,z,'#fff',.02);u.add(w.mesh());seat(s,u,0,-1.42,.1,0,.74);K.push(u)}
 return ph=>{r.rotation.z=ph*.45;K.forEach((u,i)=>{const a=ph*.45+i*Math.PI/4;u.position.set(Math.cos(a)*4.1,Y+Math.sin(a)*4.1,0)})}},
coaster(s,A){const f=t=>new T.Vector3(4.1*Math.cos(t),3+1.9*Math.sin(2*t+.6)+.7*Math.sin(t*3),3*Math.sin(t)),b=new B(),n=72;for(let i=0;i<n;i++){const p=f(i/n*2*Math.PI),q=f((i+1)/n*2*Math.PI),d=q.clone().sub(p),l=d.length(),ry=Math.atan2(d.x,d.z),rx=-Math.asin(d.y/l),m=p.clone().add(q).multiplyScalar(.5),R_=new T.Euler(rx,ry,0,'YXZ'),sd=new T.Vector3(1,0,0).applyEuler(R_),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromEuler(R_));
  for(const o of[-.45,.45])b.add(.15,.15,l+.06,m.x+sd.x*o,m.y,m.z+sd.z*o,'#e85fae',0,e.y,e.x,e.z);b.add(1.2,.1,.16,p.x,p.y-.1,p.z,'#fff',0,ry);if(i%6===0){b.add(.22,p.y-.3,.22,p.x,(p.y-.3)/2+.3,p.z,s.c,.04)}}
 b.add(2,2.4,2,0,1.5,0,'#97d97c',.5);b.add(1.3,1.8,1.3,.4,3,.2,'#b9ec9f',.4);A.st(b);const K=[];for(let i=0;i<4;i++){const u=grp(A.g),c=['#8e4fe0','#ffd34d','#18b5c9','#ff8a3c'][i],w=new B();w.add(1.15,.6,1.3,0,.42,0,c,.16);w.add(1.15,.6,.24,0,.9,-.55,c,.1);if(!i)w.add(.9,.4,.5,0,.4,.8,'#fff',.14);u.add(w.mesh());seat(s,u,0,.42,-.05,0,.78);u.rotation.order='YXZ';K.push(u)}
 return ph=>{K.forEach((u,i)=>{const t=ph*.85-i*.39,p=f(t),q=f(t+.03),d=q.sub(p);u.position.copy(p);u.rotation.y=Math.atan2(d.x,d.z);u.rotation.x=-Math.asin(d.y/d.length())})}}};
function buildRide(s,drop){s.seats=[];s.ph=Math.random()*3;s.sp=.6;const parts=[];const put=o=>{s.g.add(o);parts.push(o);return o};
 let b=new B();b.add(10.2,.3,8.8,0,.15,-.2,s.c2,.06);b.add(9.8,.06,8.4,0,.31,-.2,'#ffffff',.02);b.add(10.4,.14,9,0,.07,-.2,s.c,.05);put(b.mesh());
 const st_=put(grp(s.g,0,0,-.3)),mv=put(grp(s.g,0,0,-.3));s.f=M[s.k](s,{g:mv,st:q=>st_.add(q.mesh())});s.f(s.ph,.6,0);
 b=new B();for(let i=0;i<5;i++)b.add(.18,1,.18,-4.9+i*.75,.7,4.05,'#fff',.04);b.add(3.3,.16,.12,-3.4,1.05,4.05,s.c,.04);b.add(3.3,.16,.12,-3.4,.65,4.05,s.c,.04);
 b.add(2,1.2,1.4,3.9,.6,4.9,s.c,.1);b.add(2.2,.14,1.6,3.9,1.24,4.9,'#fff',.05);for(const x of[3,4.8])b.add(.16,1.7,.16,x,2.1,5.3,'#fff',.04);b.add(2,1.8,.16,3.9,2.1,4.3,s.c2,.05);b.add(2.6,.3,1.9,3.9,3.05,4.9,s.c,.1);b.add(2.2,.24,1.5,3.9,3.3,4.9,'#fff',.08);b.add(.7,.5,.08,3.5,1.55,5.2,'#ffd34d',.03);b.add(3.5,.9,.2,3.7,3.9,5,'#fff',.08);const bm=b.mesh(),p=plane(textTex(s.n,{w:640,h:150,fs:104,col:dark(s.c,.6)}),3.4,.8);p.position.set(3.7,3.9,5.12);bm.add(p);put(bm);
 if(drop)parts.forEach((m,i)=>{const y0=m.position.y;m.position.y=y0+30;anim.push({t:-i*.35,f(t){if(t<0)return;const k=Math.min(1,t/.55);m.position.y=y0+(1-k*k)*30;if(k===1){if(!this.h){this.h=1;puff(s.w(0,.6,1),s.c);beep(150+i*50,0,.12,'square',.12)}const q=(t-.55)/.3;m.scale.y=q<1?1-Math.sin(q*Math.PI)*.12:1;return q>=1}}})});
 if(!s.solid){s.solid=1;const h=(w,d,x,z,top)=>solids.push({x:s.x+(s.ry>0?z:-z),z:s.z,w:d,d:w,top});h(10.6,10.2,0,.5,40)}}
SH.forEach((s,i)=>{s.i=i;s.side=i%2?1:-1;s.x=s.side*16.5;s.z=-(i>>1)*16;s.ry=-s.side*Math.PI/2;s.g=new T.Group();s.g.position.set(s.x,0,s.z);s.g.rotation.y=s.ry;scene.add(s.g);
 s.w=(x,y,z)=>new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),s.ry).add(s.g.position)});
function pad(txt,sub,col){const g=new T.Group();const b=new B();b.add(4,.16,4,0,.08,0,col,.07);b.add(3.4,.06,3.4,0,.19,0,'#ffffff',.02);const m=b.mesh(0);g.add(m);const gl=new T.Mesh(new T.CylinderGeometry(1.9,1.9,3.4,4,1,true,Math.PI/4),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}));gl.position.y=1.9;g.add(gl);const sp=sprite(textTex([txt].concat(sub||[]),{w:512,h:sub?230:140,bg:col,bd:'#fff',r:44,small:.72}),4.6,sub?2.07:1.26);sp.position.y=4.6;g.add(sp);g.userData={gl,sp,sh:sub?2.07:1.26};return g}
function drawShop(s,drop){s.g.clear();const own=S.shops.includes(s.i);s.own=own;
 if(!own){const b=new B();b.add(9.6,.12,8,0,.06,0,'#d9cdee',.04);for(const x of[-4.5,4.5])for(const z of[-3.6,3.6])b.add(.5,1.1,.5,x,.6,z,'#ffcf4d',.08);b.add(9,.16,.16,0,.95,-3.6,'#ffcf4d');b.add(.16,.16,7.2,-4.5,.95,0,'#ffcf4d');b.add(.16,.16,7.2,4.5,.95,0,'#ffcf4d');s.g.add(b.mesh());return}
 buildRide(s,drop)}
/* decorations */
function drawDeco(i,drop){const d=DE[i];if(d.g)scene.remove(d.g);const g=d.g=new T.Group();g.position.set(0,0,d.z);scene.add(g);const b=new B();
 if(i===0){b.add(6.4,.8,6.4,0,.4,0,'#c7a6ff',.2);b.add(5.6,.1,5.6,0,.8,0,'#5cc8ff',.04);b.add(1,2.4,1,0,1.5,0,'#fff',.12);b.add(2.8,.4,2.8,0,2.6,0,'#c7a6ff',.14);b.add(.6,1,.6,0,3.1,0,'#fff',.1);solids.push({x:0,z:d.z,w:6.4,d:6.4,top:.8});d.drops=[];for(let k=0;k<16;k++){const m=new T.Mesh(new T.BoxGeometry(.24,.24,.24),new T.MeshBasicMaterial({color:'#aee6ff'}));g.add(m);d.drops.push(m)}}
 if(i===1){for(const x of[-5,0,5]){b.add(3.6,.7,3.6,x,.35,0,'#8e4fe0',.12);b.add(2.9,.1,2.9,x,.72,0,'#37304a',.03);b.add(1.2,.03,1.2,x,.79,0,'#ffd34d',.01);solids.push({x,z:d.z,w:3.6,d:3.6,top:.75,tr:1})}}
 if(i===2){for(let k=0;k<44;k++){const a=k*2.4,r=.7*Math.sqrt(k);const x=Math.cos(a)*r,z=Math.sin(a)*r;b.add(.1,.7+k%3*.2,.1,x,.4,z,'#4fb04a');b.add(.44,.34,.44,x,.86+k%3*.1,z,['#ff8fc7','#ffd34d','#c58bff','#fff','#ff9f3f'][k%5],.13,a);b.add(.16,.1,.16,x,1.05+k%3*.1,z,'#fff2a8',.04)}b.add(10.4,.3,10.4,0,.05,0,'#a9713f',.1);d.bf=[];for(let k=0;k<6;k++){const m=new T.Group();for(const s of[-1,1]){const w=new T.Mesh(new T.BoxGeometry(.34,.04,.4),new T.MeshLambertMaterial({color:CL[k]}));w.position.x=s*.18;m.add(w)}g.add(m);d.bf.push(m)}}
if(i===3){d.bl=new T.Group();g.add(d.bl);const q=new B();b.add(6,.2,6,0,.1,0,'#ffe08a',.05);q.add(4,.3,4,0,.35,0,'#b57a44',.08);for(const k of[-1,1]){q.add(4.2,.18,.2,0,1.5,k*2,'#d99a5c',.06);q.add(.2,.18,4.2,k*2,1.5,0,'#d99a5c',.06);for(const m of[-1,1]){q.add(.16,6.6,.16,k*2,3.6,m*2,'#fff2d0',.04)}}
  [[3.4,7],[5.6,8],[7,9.2],[7.8,10.6],[7.6,12],[6.4,13.3],[4.2,14.3]].forEach(([w,y],n)=>oct(q,w,1.5,y,n%2?'#ff8fc7':'#8e4fe0',.25));const m=q.mesh();d.bl.add(m);d.so={x:0,z:d.z,w:4,d:4,top:.5,mv:1};solids.push(d.so)}
 g.add(b.mesh());if(drop){g.position.y=34;anim.push({t:0,f(t){const k=Math.min(1,t/.8);g.position.y=(1-k*k)*34;if(k===1){puff(new T.Vector3(0,1,d.z),'#c9a6ff');return true}}})}}
/* particles */
const parts=[];const pg=new T.BoxGeometry(.3,.3,.3);function burst(p,cols,n,up=8,sz=1){for(let i=0;i<n;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:pick(cols),transparent:true}));m.position.copy(p);m.scale.setScalar(sz);scene.add(m);parts.push({m,v:new T.Vector3((Math.random()-.5)*up,Math.random()*up*.8+up*.3,(Math.random()-.5)*up),l:1.2+Math.random()*.5})}}
const puff=(p,c)=>burst(p,['#fff',c,'#ffe08a'],14,7,1.3),CONF=['#8e4fe0','#ff8fc7','#ffd34d','#5ce0ff','#7ac943'];
/* pads: buy, work, jump */
let pads=[];function refreshPads(){pads.forEach(p=>scene.remove(p.g));pads=[];const add=(o,x,z,t,sub,c)=>{o.g=pad(t,sub,c);o.g.position.set(x,0,z);o.x=x;o.z=z;scene.add(o.g);pads.push(o)};
 const nx=S.shops.length;
 SH.forEach(s=>{const p=s.w(0,0,7.6);if(s.own)add({k:'work',s},p.x*.93,p.z,s.n,'شغلي اللعبة',s.c);else if(s.i<=nx)add({k:'buy',s},p.x*.93,p.z,s.n,N(s.cost)+' '+unitOf(s.cost,DIN),S.coins>=s.cost?'#2fae5b':'#8d86a8')});
 DE.forEach((d,i)=>{if(!S.deco.includes(i)&&nx>=d.need)add({k:'deco',d,i},0,d.z,d.n,N(d.cost)+' '+unitOf(d.cost,DIN),S.coins>=d.cost?'#2fae5b':'#8d86a8')});
 add({k:'jump',m:'tab'},-6.2,-16,'قفزة جدول الضرب','اقفزي إلى الجواب','#18b5c9');add({k:'jump',m:'tens'},6.2,-16,'قفزة العشرات','اقفزي إلى الجواب','#e85fae')}
/* floating coins */
const coinG=new T.CylinderGeometry(.42,.42,.12,14);coinG.rotateX(Math.PI/2);const coinM=new T.MeshLambertMaterial({color:'#ffcf2e',emissive:'#a86a00',emissiveIntensity:.35});const coins=[];
function spawnCoin(x,y,z){const m=new T.Mesh(coinG,coinM);m.position.set(x,y,z);m.castShadow=true;scene.add(m);coins.push(m)}
function coinField(){while(coins.length<14)spawnCoin(R(-8,8),1.1,R(-52,14))}
/* ================= player ================= */
let P,pet;const pl={x:0,y:0,z:9,vy:0,ry:Math.PI,air:0,sp:0};let mode='menu',cy=0,cp=.36,cur=null,arrow;
function makePlayer(){const old=P;if(P)scene.remove(P.g);P=avatar(Object.assign({},S.look));scene.add(P.g);P.g.position.set(pl.x,pl.y,pl.z);P.g.rotation.y=pl.ry;if(pet)scene.remove(pet);pet=null;if(S.look.pet!=='p0'){pet=petMesh(S.look.pet);pet.position.set(pl.x+1.6,0,pl.z);scene.add(pet)}}
{const b=new B();b.add(.6,1.1,.6,0,.9,0,'#ffd34d',.1);b.add(1.5,.5,.6,0,.2,0,'#ffd34d',.1);b.add(.9,.5,.6,0,-.2,0,'#ffb42e',.1);b.add(.4,.4,.6,0,-.55,0,'#ffb42e',.1);arrow=b.mesh(0);scene.add(arrow)}
/* walkers */
const NP=[];for(let i=0;i<6;i++){const a=avatar(randLook());a.x=(i%2?1:-1)*R(5,8);a.z=R(-50,8);a.dir=i%2?1:-1;a.v=2+Math.random();scene.add(a.g);NP.push(a)}
/* customers waiting at own shops */
function kid(s,x,z){const a=avatar(randLook());a.g.scale.setScalar(.86);s.q.push(a);const p=s.w(x,0,z);a.g.position.copy(p);scene.add(a.g);a.g.rotation.y=s.ry+.25;return a}
function clearQ(s){s.q.forEach(a=>scene.remove(a.g));s.q=[]}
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
 pl.vy-=(course?24:27)*dt;if(pl.on&&pl.on.mv&&pl.vy<=0&&Math.abs(pl.x-pl.on.x)<2.3&&Math.abs(pl.z-pl.on.z)<2.3)pl.y=pl.on.top;const py=pl.y;pl.y+=pl.vy*dt;const[g,o]=groundAt(pl.x,pl.z,Math.max(py,pl.y));
 pl.on=null;if(pl.y<=g&&pl.vy<=0){pl.y=g;pl.on=o;if(o&&o.tr){pl.vy=21;pl.air=1;sfx.boing();puff(new T.Vector3(pl.x,1,pl.z),'#ffd34d')}else{pl.vy=0;pl.air=0;if(course){course.lock=0;landed(o)}}}else pl.air=pl.y>g+.05?1:0;
 if(course&&pl.y<course.y-9)respawn();
 P.g.position.set(pl.x,pl.y,pl.z);P.g.rotation.y=pl.ry;P.upd(dt,pl.sp,pl.air)}
const cpos=new T.Vector3(0,8,24),clook=new T.Vector3(0,2,10);let tm=0,fpsN=0,fpsT=0,near=null,off={x:0,y:0};
function setOff(x,y){off.tx=x;off.ty=y}
function step(dt){tm+=dt;
 if(mode==='play')movePlayer(dt);else if(P)P.upd(dt,0,0);
 let tp,tl;const asp=cam.aspect;
 if(mode==='menu'||mode==='dress'){const m=mode==='dress',d=m?(asp<1?8.5:7):asp<1?11:10;const a=pl.ry+(m?spin:Math.sin(tm*.25)*.35);tp=new T.Vector3(pl.x+Math.sin(a)*d,pl.y+(m?2.3:2.6),pl.z+Math.cos(a)*d);tl=new T.Vector3(pl.x,pl.y+(m?1.7:1.7),pl.z);setOff(m?(asp<1?0:.25):0,asp<1?(m?-.24:.1):m?0:.13)}
 else if(cur){const s=cur.s,q=asp<1?1.15:1;tp=s.w(-5.5*q,6.6,17.6*q);tl=s.w(.7,4.1,0);setOff(asp<1?0:-.26,asp<1?-.24:0)}
 else{const d=course?11:asp<1?12:10.5;tp=new T.Vector3(pl.x+Math.sin(cy)*Math.cos(cp)*d,pl.y+2+Math.sin(cp)*d,pl.z+Math.cos(cy)*Math.cos(cp)*d);tl=new T.Vector3(pl.x,pl.y+2.4,pl.z);if(course){tl.z-=3;tl.x=course.x+(pl.x-course.x)*.6;tp.x=tl.x}setOff(0,0)}
 const k=1-Math.exp(-dt*(cur||mode!=='play'?4:9));cpos.lerp(tp,k);clook.lerp(tl,k);cam.position.copy(cpos);cam.lookAt(clook);off.x+=(off.tx-off.x)*k;off.y+=(off.ty-off.y)*k;cam.setViewOffset(W,Hh,-off.x*W,-off.y*Hh,W,Hh);
 sun.target.position.set(pl.x,pl.y,pl.z-4);sun.position.set(pl.x+16,pl.y+34,pl.z+18);
 for(const c of clouds){c.position.x+=dt*.8;if(c.position.x>90)c.position.x=-90}
 for(let i=parts.length;i--;){const p=parts[i];p.l-=dt;p.v.y-=16*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=dt*6;p.m.rotation.y+=dt*5;p.m.material.opacity=Math.min(1,p.l*2);if(p.l<0){scene.remove(p.m);p.m.material.dispose();parts.splice(i,1)}}
 for(let i=anim.length;i--;){const a=anim[i];a.t+=dt;if(a.f(a.t))anim.splice(i,1)}
 for(let i=coins.length;i--;){const c=coins[i];c.rotation.y+=dt*3;c.visible=!cur;if(mode==='play'&&Math.hypot(c.position.x-pl.x,c.position.z-pl.z)<1.2&&Math.abs(c.position.y-pl.y-1)<1.6){burst(c.position,['#ffd34d','#fff'],6,5,.6);scene.remove(c);coins.splice(i,1);addCoins(1);sfx.coin();setTimeout(coinField,9000)}}
 const d0=DE[0];if(d0.drops)d0.drops.forEach((m,i)=>{const t=(tm*.8+i/16)%1,a=i*2.4;m.position.set(Math.cos(a)*t*2.2,3.6+Math.sin(t*Math.PI)*1.6-t*2.8,Math.sin(a)*t*2.2)});
 {const d=DE[3];if(d.bl&&d.so){const u=Math.max(0,Math.sin(tm*.36-1)-.1)*13;d.bl.position.y=u;d.so.top=.5+u}}
 for(const d of DE)if(d.g)d.g.visible=!cur;
 if(DE[2].bf)DE[2].bf.forEach((m,i)=>{const t=tm*.7+i;m.position.set(Math.sin(t)*3.6,2.4+Math.sin(t*2)*.5,Math.cos(t*.8+i)*3.6);m.children[0].rotation.z=Math.sin(tm*14+i)*.8;m.children[1].rotation.z=-m.children[0].rotation.z});
 for(const a of NP){if(course)break;a.z+=a.dir*a.v*dt;if(a.z>12)a.dir=-1;if(a.z<-54)a.dir=1;const pd=Math.hypot(a.x-pl.x,a.z-pl.z);if(pd<3&&!a.hi){a.hi=1;a.wave=1.4;a.set('happy');setTimeout(()=>{a.hi=0;a.set('smile')},5000)}let ox=0;for(const q of solids)if(Math.abs(a.x-q.x)<q.w/2+1&&Math.abs(a.z-q.z)<q.d/2+1.6)ox=1;a.sx=(a.sx||0)+((ox?Math.sign(a.x)*(9.2-Math.abs(a.x)):0)-(a.sx||0))*dt*3;a.g.position.set(a.x+a.sx,0,a.z);a.g.rotation.y=a.dir>0?0:Math.PI;a.upd(dt,a.v*1.8,0);a.g.visible=!cur&&Math.hypot(a.g.position.x-cpos.x,a.g.position.z-cpos.z)>5.5}
 for(const s of SH)if(s.f){const w=cur?(cur.s===s?(s.go?1.25:0):0):.6;s.sp+=(w-s.sp)*Math.min(1,dt*1.6);s.ph+=dt*s.sp;s.f(s.ph,Math.min(1,s.sp),dt)}
 for(const s of SH)for(const a of s.q.slice()){if(a.tg){const p=a.g.position,dx=a.tg.x-p.x,dz=a.tg.z-p.z,l=Math.hypot(dx,dz),st_=a.ts*dt;if(l<=st_){p.x=a.tg.x;p.z=a.tg.z;a.tg=null;const cb=a.cb;a.cb=null;cb&&cb()}else{p.x+=dx/l*st_;p.z+=dz/l*st_;a.g.rotation.y=Math.atan2(dx,dz)}a.upd(dt,a.ts,0)}else a.upd(dt,0,0)}
 if(pet&&!course){const tx=pl.x-Math.sin(pl.ry+.7)*2,tz=pl.z-Math.cos(pl.ry+.7)*2,dx=tx-pet.position.x,dz=tz-pet.position.z,l=Math.hypot(dx,dz);if(l>14)pet.position.set(tx,0,tz);if(l>.3){pet.position.x+=dx*Math.min(1,dt*3);pet.position.z+=dz*Math.min(1,dt*3);pet.rotation.y=Math.atan2(dx,dz)}pet.children[0].position.y=l>.5?Math.abs(Math.sin(tm*11))*.35:0;pet.visible=!cur}
 let nr=null;for(const p of pads){const u=p.g.userData;u.gl.material.opacity=.16+Math.sin(tm*3)*.07;u.sp.position.y=4.6+Math.sin(tm*2+p.x)*.12;p.g.visible=!cur;{const f=Math.min(1,Math.max(.3,Math.hypot(p.x-cpos.x,p.z-cpos.z)/17));u.sp.scale.set(4.6*f,u.sh*f,1)}if(mode==='play'&&!course&&Math.abs(p.x-pl.x)<2.3&&Math.abs(p.z-pl.z)<2.3&&pl.y<1)nr=p}
 if(nr!==near){near=nr;const b=$('#act');if(nr){const cant=(nr.k==='buy'&&S.coins<nr.s.cost)||(nr.k==='deco'&&S.coins<nr.d.cost);b.innerHTML=nr.k==='work'?'شغلي اللعبة <small>Run the ride</small>':nr.k==='jump'?'ابدئي القفز <small>Jump!</small>':cant?`تحتاجين إلى ${C((nr.s||nr.d).cost-S.coins,DIN)} <small>more coins</small>`:'اشتري <small>Buy</small>';b.className='on'+(cant?' cant':'');b.style.display='block'}else b.style.display='none'}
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
 let t,p=1,c;if(course)return;if(nb){c=nb.cost;t=S.coins>=c?`يمكنك الآن شراء ${nb.n}! اتبعي السهم`:`الهدف: ${nb.n} (${C(c,DIN,'n')})`;p=Math.min(1,S.coins/c)}else{const d=DE.find((d,i)=>!S.deco.includes(i));if(d){t=S.coins>=d.cost?`يمكنك شراء ${d.n}! اتبعي السهم`:`الهدف: ${d.n} (${C(d.cost,DIN,'n')})`;p=Math.min(1,S.coins/d.cost)}else t='أنت ملكة الملاهي! 👑'}
 g.querySelector('span').textContent=t;g.querySelector('i').style.width=p*100+'%'}
function addCoins(n){const a=S.coins;S.coins+=n;save();hud();$('#coins').classList.remove('pop');void $('#coins').offsetWidth;$('#coins').classList.add('pop');const was=pads.some(p=>(p.k==='buy'&&a<p.s.cost&&S.coins>=p.s.cost)||(p.k==='deco'&&a<p.d.cost&&S.coins>=p.d.cost));if(was&&!cur&&!course)refreshPads()}
let tT;function toast(h,ms=2200){const t=$('#toast');t.innerHTML=h;t.className='on';clearTimeout(tT);tT=setTimeout(()=>t.className='',ms)}
/* ================= order card ================= */
let O=null,streak=0;const card=$('#card');
const lvl=i=>Math.min(5,1+Math.floor((S.lv[i]||0)/5));
function act(){if(!near)return;const p=near;sfx.tap();if(p.k==='work')openShop(p.s);else if(p.k==='jump')startCourse(p.m);else buy(p)}
function hideNear(){near=null;$('#act').style.display='none'}
const stars=n=>'★'.repeat(n)+'<i>'+'★'.repeat(5-n)+'</i>';
function idle(s){clearQ(s);empty(s);fill(s,s.seats.length);const a=kid(s,-2.2,5.9);a.set('happy')}
const tier=i=>Math.min(5,lvl(i)+(i>5?2:i>2?1:0));
const prize=(i,r)=>SH[i].pay+lvl(i)-1+(r===2?3:0);
function openShop(s){hideNear();cur={s};mode='card';streak=0;document.body.classList.add('busy');const p=s.w(1.7,0,5.6);pl.bx=pl.x;pl.bz=pl.z;pl.x=p.x;pl.z=p.z;pl.y=0;pl.ry=s.ry+.1;P.g.position.set(pl.x,0,pl.z);P.g.rotation.y=pl.ry;$('#toast').className='';nextOrder()}
function leaveShop(){const s=cur.s;if(O&&O.col&&!O.done)s.keep=O;s.go=0;cur=null;O=null;pl.x=pl.bx;pl.z=pl.bz;pl.y=0;mode='play';card.className='';document.body.classList.remove('busy');idle(s);refreshPads();hud()}
function nextOrder(){const s=cur.s;card.className='';s.go=0;clearQ(s);empty(s);const k=s.keep;s.keep=null;const n=k&&k.step?(k.step===1?2:0):4;for(let i=0;i<n;i++){const a=kid(s,-1-i*1.35-3,8.5);const t=s.w(-.6-i*1.3,0,5.3+(i%2)*.5);walkTo(a,t,5+i*.4,()=>{a.g.rotation.y=s.ry+.35;a.wave=.8})}
 if(k){if(k.step)fill(s,k.step===1?s.seats.length>>1:s.seats.length);O=k;show()}else newQ()}
function show(){draw();card.className='on';sfx.tap()}
function newQ(){const s=cur.s,i=s.i;let q,n=0;do q=makeQ(s.k,tier(i));while(q.a*100+q.b===s.last&&n++<9);s.last=q.a*100+q.b;const{a,b}=q,r=[a*(b%10),a*(b-b%10),a*b];
 O={col:1,q,s,i,a,b,r,step:0,V:r.map(v=>String(v).split('').map(()=>'')),ok:r.map(v=>String(v).split('').map(()=>0)),nt:[['',''],['',''],['','','','']],foc:0,nf:-1,tries:0,miss:0,sm:0,won:[0,0,0],hint:'',done:0};
 if(q.zero){O.V[1][0]='0';O.ok[1][0]=1}show()}
const DC=d=>d===''?'':N(+d);
const HEAD=['الخطوة ١: اضربي في الآحاد','الخطوة ٢: اضربي في العشرات','الخطوة ٣: اجمعي الناتجين'];
function stepText(){const{a,b,step}=O;return step===0?X(a,'×',b%10):step===1?X(a,'×',b-b%10):X(O.r[0],'+',O.r[1])}
function colHTML(){const{a,b,r,step,done}=O,n=Math.max(...r.map(v=>String(v).length));let h=`<div class="col s${done?3:step}" dir="ltr" style="--n:${n}">`;
 const row=(sg,f,cl='')=>{h+=`<span class="sg">${sg}</span>`;for(let c=n-1;c>=0;c--)h+=f(c)||'<span></span>'};
 const D=(v,c,k)=>c<String(v).length?`<span class="dg ${k}">${N(dg(v,c))}</span>`:'';
 const nts=O.nt[done?0:step];row('',c=>!done&&c>0&&c<(step===2?String(r[2]).length:2)?`<button class="nt ${O.nf===c?'f':''}" data-n="${c}" aria-label="المحمول">${DC(nts[c])}</button>`:'');
 row('',c=>D(a,c,!done&&step<2?'hi':''));row('×',c=>D(b,c,!done&&step===c?'hi':''));h+='<i class="ln"></i>';
 const box=k=>c=>{if(c>=String(r[k]).length)return'';if(!done&&k>step)return'<span class="bx w"></span>';if(done||k<step)return`<span class="bx k k${k}">${N(dg(r[k],c))}</span>`;const v=O.V[k][c],o=O.ok[k][c];return`<button class="bx ${o?'g':'a'} ${O.nf<0&&O.foc===c&&!o?'f':''} ${O.bad&&O.bad.includes(c)&&!o?'r':''}" data-c="${c}">${DC(v)}</button>`};
 row('',box(0));row('+',box(1));h+='<i class="ln"></i>';row('',box(2));return h+'</div>'}
function draw(){if(!O.col)return drawBuy();const{q,s,i}=O,L=lvl(i);let h=`<div class="top"><button class="x" id="cx" aria-label="خروج">✕</button><div class="ttl">${s.n}<small>${s.e}</small></div><div class="st" title="level">${stars(L)}</div></div><div class="say">${q.text}</div>
 <div class="chips">${[0,1,2].map(k=>`<div class="ch c${k} ${O.done||k<O.step?'ok':k===O.step?'now':''}"><b>${O.done||k<O.step?'✓':N(k+1)}</b><span><em class="co"></em> ${O.done||k<O.step?'+'+N(O.won[k]):N(prize(i,k))}</span></div>`).join('')}</div>`;
 if(!O.done)h+=`<div class="task t${O.step}"><span>${HEAD[O.step]}</span><b>${stepText()}</b></div>`;
 h+=`<div class="wk">${colHTML()}<div class="sd">`;
 if(O.done)h+=`<div class="res ${O.done}"><b>${O.msg}</b><div>${X(O.a,'×',O.b)} = ${N(O.r[2])}</div>${O.ansH?`<div>${O.ansH}</div>`:''}</div><button class="big" id="nx">الجولة التالية <small>Next ride</small></button>`;
 else h+=`<div class="np" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}">${N(d)}</button>`).join('')}<button data-d="b" class="del">⌫</button><button data-d="0">${N(0)}</button><button data-d="ok" class="okb">✓</button></div>`;
 h+=`</div></div>`;h+=O.done?`<div class="en2" dir="ltr">${q.en}</div>`:`<div class="hint">${O.hint?'💡 '+O.hint:'ابدئي من اليمين. الدوائر الصغيرة للمحمول'}</div>`;
 card.innerHTML='<div class="in">'+h+'</div>';fitCard();
 $('#cx').onclick=()=>{sfx.tap();if(cur)leaveShop()};card.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>num(b.dataset.d));
 card.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(!O.ok[O.step][c]){O.foc=c;O.nf=-1;sfx.tap();draw()}});
 card.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{O.nf=O.nf===+b.dataset.n?-1:+b.dataset.n;sfx.tap();draw()});
 const nx=$('#nx');if(nx)nx.onclick=()=>{sfx.tap();nextOrder()}}
function drawBuy(){const{q,s}=O;let h=`<div class="top"><button class="x" id="cx" aria-label="خروج">✕</button><div class="ttl">${s.n}<small>${s.e}</small></div><div class="st"></div></div><div class="say">${q.text}</div><div class="steps">`+q.steps.map(a=>`<div class="sr now"><span>${a.ask}</span><b>${O.val===''?'؟':fmtIn(O.val)}</b></div>`).join('')+'</div>'+(O.hint?`<div class="hint">💡 ${O.hint}</div>`:'')+`<div class="np" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}">${N(d)}</button>`).join('')}<button data-d="b" class="del">⌫</button><button data-d="0">${N(0)}</button><button data-d="ok" class="okb">✓</button></div>`;
 card.innerHTML='<div class="in">'+h+'</div>';fitCard();card.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>num(b.dataset.d));$('#cx').onclick=closeBuy}
function closeBuy(){O=null;card.className='';mode='play';document.body.classList.remove('busy')}
function fitCard(){const c=card.firstChild;c.style.zoom=1;const H=card.clientHeight-parseFloat(getComputedStyle(card).paddingTop)*2;if(!H)return;const mx=innerHeight*(document.body.classList.contains('port')?.66:1)-(document.body.classList.contains('port')?34:document.body.classList.contains('short')?34:112);let z=1;for(let i=0;i<24&&c.getBoundingClientRect().height>mx&&z>.42;i++){z-=.03;c.style.zoom=z}}
addEventListener('resize',()=>{if(mode==='card')setTimeout(fitCard,50)});
const fmtIn=v=>S.num==='ar'?v.replace(/\d/g,d=>AR[d]):v;
function shake(){card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake')}
function num(d){if(!O||O.done)return;if(O.col)return typeD(d);if(d==='b'){O.val=O.val.slice(0,-1);sfx.tap()}else if(d==='ok'){if(O.val==='')return;const s=O.q.steps[0];if(+O.val===s.ans){sfx.ok();return O.buy()}O.tries++;O.val='';sfx.no();O.hint=O.tries===1?'حاولي مرة أخرى':s.hint;if(O.tries>=3){toast(`الجواب هو <b>${N(s.ans)}</b>`);return O.buy()}draw();return shake()}else if(O.val.length<7){O.val=(O.val==='0'?'':O.val)+d;sfx.tap()}draw()}
/* typing goes from right to left, like on paper */
const nextFree=c=>{const v=O.V[O.step];for(let k=0;k<v.length;k++){const j=(c+k)%v.length;if(!O.ok[O.step][j]&&v[j]==='')return j}return-1};
function typeD(d){if(O.done)return;const v=O.V[O.step];if(d==='ok')return check();
 if(O.nf>=0){const t=O.nt[O.step];if(d==='b')t[O.nf]='';else{t[O.nf]=d;O.nf=-1}sfx.tap();return draw()}
 if(d==='b'){if(v[O.foc]===''){for(let j=O.foc-1;j>=0;j--)if(!O.ok[O.step][j]){O.foc=j;break}}if(!O.ok[O.step][O.foc])v[O.foc]=''}
 else if(!O.ok[O.step][O.foc]){v[O.foc]=d;const j=nextFree(O.foc);if(j>=0)O.foc=j}sfx.tap();draw()}
function check(){const k=O.step,v=O.V[k],r=O.r[k];O.nf=-1;if(v.some(x=>x==='')){O.foc=nextFree(0);O.hint='املئي كل الخانات أولا';sfx.no();draw();return shake()}
 const bad=[];v.forEach((x,c)=>{if(+x===dg(r,c))O.ok[k][c]=1;else{bad.push(c);v[c]=''}});O.bad=bad;
 if(!bad.length)return stepWin(O.sm===0?1:.5);
 O.sm++;O.miss++;streak=0;O.foc=bad[0];sfx.no();cur.s.q.forEach(a=>{a.set('sad');setTimeout(()=>a.set('smile'),1500)});
 if(O.sm>=3){toast('انظري إلى الجواب، ثم أكملي',2600);return stepWin(0)}
 O.hint=O.sm===1?'الخانات الخضراء صحيحة. راجعي الخانة الفارغة':cellHint(O.a,O.b,k,bad[0]);draw();shake()}
function stepWin(f){const k=O.step,i=O.i,s=cur.s,z=S.sk[k];z.n++;if(f===1)z.f++;const pay=Math.round(prize(i,k)*f);O.won[k]=pay;O.sm=0;O.bad=null;O.hint='';O.nf=-1;if(!f)O.shown=1;
 if(pay){addCoins(pay);sfx.coin();burst(s.w(-1,3,4.5),['#ffd34d','#ffb42e'],10,6,.7)}sfx.ok();P.wave=1;
 if(k<2){const go=s.q.filter(a=>!a.gone).slice(0,2);go.forEach((a,n)=>{a.gone=1;a.set('happy');walkTo(a,s.w(-.8+n*1,0,4.3),6,()=>{scene.remove(a.g);s.q=s.q.filter(q=>q!==a);if(cur&&cur.s===s&&n===0)fill(s,s.seats.length>>1)})});O.step++;O.foc=O.ok[O.step][0]?1:0;save();draw();return}
 fill(s,s.seats.length);win()}
function win(){const i=O.i,o=lvl(i),s=cur.s,first=!O.miss;S.served++;if(first)streak++;else streak=0;const bonus=first?4+Math.min(10,(streak-1)*2):0;if(!O.shown)S.lv[i]=(S.lv[i]||0)+(first?1:.5);
 O.done=O.shown?'so':'good';O.msg=O.shown?'أكملت العملية':first?pick(['ممتازة يا فاطمة!','ثلاث خطوات بلا خطأ!','ما شاء الله!','أنت بطلة الضرب!']):'أحسنت! لم تستسلمي';O.ansH=bonus?`<em class="co"></em> +${N(bonus)} ${streak>1?`🔥 ${N(streak)}`:'هدية'}`:'';if(bonus)addCoins(bonus);
 s.go=1;P.hop=.9;P.set('happy');setTimeout(()=>P.set('smile'),1800);burst(s.w(0,6,2),CONF,first?40:18,11);sfx.win();
 if(lvl(i)>o)toast(`⭐ ${SH[i].n}: نجمة جديدة! الربح أكبر الآن`,3000);save();draw();checkCert()}
function cardKey(e){const k=e.key;if(k==='Escape'){$('#cx')&&$('#cx').click();return}if(!O)return;if(O.done){if(k==='Enter'){e.preventDefault();$('#nx')&&$('#nx').click()}return}
 const d=/^[0-9]$/.test(k)?k:AR.includes(k)?String(AR.indexOf(k)):null;if(d&&k){e.preventDefault();num(d)}else if(k==='Backspace'){e.preventDefault();num('b')}else if(k==='Enter'){e.preventDefault();num('ok')}
 else if(O.col&&/Arrow/.test(k)){e.preventDefault();const v=O.V[O.step];if(k==='ArrowUp')O.nf=1;else if(k==='ArrowDown')O.nf=-1;else{const s=k==='ArrowLeft'?1:-1;if(O.nf>=0)O.nf=Math.max(1,Math.min(O.step===2?v.length-1:1,O.nf+s));else for(let j=O.foc+s;j>=0&&j<v.length;j+=s)if(!O.ok[O.step][j]){O.foc=j;break}}draw()}}
/* buying: work out what is left */
function buy(p){const it=p.s||p.d,c=it.cost;if(S.coins<c){sfx.no();toast(`تحتاجين إلى ${C(c-S.coins,DIN)}. شغلي الألعاب أكثر!`);return}
 hideNear();mode='card';document.body.classList.add('busy');const left=S.coins-c;O={q:{text:`معك الآن ${C(S.coins,DIN,'n')}، وثمن ${it.n} ${C(c,DIN,'n')}. كم يبقى معك بعد الشراء؟`,en:'',steps:[st('الباقي بعد الشراء',left,X(S.coins,'−',c))]},s:{n:it.n,e:it.e},i:p.s?p.s.i:0,step:0,val:'',tries:0,miss:0,done:0};
 O.buy=()=>{O=null;card.className='';mode='play';document.body.classList.remove('busy');S.coins-=c;if(p.s){S.shops.push(p.s.i);save();drawShop(p.s,1);idle(p.s)}else{S.deco.push(p.i);save();drawDeco(p.i,1);pl.z+=6}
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
 const D=$('#dress');D.innerHTML=h;$('#dx').onclick=()=>{sfx.ok();save();D.className='';document.body.classList.remove('busy');mode='play';if(!S.started){S.started=1;save();toast('اذهبي إلى دوامة الخيل! اتبعي السهم الأصفر',3500)}};
 D.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{dtab=b.dataset.t;sfx.tap();drawDress()});
 D.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=WR[dtab].find(x=>x[0]===b.dataset.w);if(w[2]&&!S.own.includes(w[0])){if(S.coins<w[2]){sfx.no();toast(`تحتاجين إلى ${C(w[2]-S.coins,DIN)}`);return}addCoins(-w[2]);S.own.push(w[0]);sfx.coin()}L[dtab]=w[0];if(dtab==='hair'&&!/h[01]/.test(w[0])&&L.hc>3)L.hc=0;sfx.tap();save();makePlayer();P.hop=.5;drawDress()});
 D.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{L[b.dataset.c]=+b.dataset.i;sfx.tap();save();makePlayer();drawDress()})}
/* ================= report, certificate, settings ================= */
let pm='play';function modal(h){if(mode!=='modal')pm=mode;mode='modal';$('#mb').innerHTML='<button class="x" id="mx">✕</button>'+h;$('#modal').className='on';$('#mx').onclick=()=>{$('#modal').className='';mode=pm;sfx.tap()}}
function report(){const row=(n,z)=>{const p=z&&z.n?Math.round(z.f/z.n*100):0;return`<tr><td>${n}</td><td>${N(z?z.n:0)}</td><td>${z&&z.n?`<div class="bar"><i style="width:${p}%"></i></div>${N(p)}٪`:'–'}</td></tr>`};
 modal(`<h2>كيف حالي؟ <small>Progress report</small></h2><p>أكملت ${C(S.served,nn('عملية','عملية','عمليات',1,'sum'),'a')} ضرب</p><table><tr><th>المهارة</th><th>العدد</th><th>صحيح من أول مرة</th></tr>${row('<b>الخطوة ١: الضرب في الآحاد</b><br><small>Multiply by the ones</small>',S.sk[0])}${row('<b>الخطوة ٢: الضرب في العشرات</b><br><small>Multiply by the tens</small>',S.sk[1])}${row('<b>الخطوة ٣: جمع الناتجين</b><br><small>Add the two answers</small>',S.sk[2])}${row('<b>قفزة جدول الضرب</b><br><small>Times tables</small>',S.stat.jtab)}${row('<b>قفزة العشرات</b><br><small>Multiplying by 20, 30, 40…</small>',S.stat.jtens)}</table>`)}
const CT=[[3,'بطلة الضرب','Multiplication Champion'],[6,'خبيرة الضرب','Multiplication Expert'],[8,'ملكة الملاهي','Queen of the Fun Park']];
function checkCert(){const c=CT.filter(c=>S.shops.length>=c[0]).pop();if(c&&!S.cert.includes(c[0])){S.cert.push(c[0]);save();sfx.win();toast('🏅 حصلت على شهادة جديدة! اضغطي على الكأس',4200);$('#bc').classList.add('new')}}
function cert(){$('#bc').classList.remove('new');const c=CT.filter(c=>S.shops.length>=c[0]).pop();if(!c)return modal(`<h2>الشهادة <small>Certificate</small></h2><p class="big1">🏅</p><p>افتحي ${C(3,nn('لعبة','لعبة','ألعاب',1,'ride'))} لتحصلي على شهادتك الأولى.</p><p dir="ltr"><small>Open 3 rides to earn the first certificate.</small></p>`);
 const d=new Date().toLocaleDateString('en-GB');modal(`<div class="noprint nm"><label>الاسم <input id="nmI" maxlength="28" value="${(S.name||'فاطمة').replace(/[<"&]/g,'')}"></label><button class="big" id="prt">اطبعي 🖨️ <small>Print</small></button></div><div class="cert" id="ct"><div class="ci"><div class="cs">★ ★ ★</div><h1>شهادة تقدير</h1><p>تشهد <b>Arabic School for Kids</b> أن</p><h3 id="cn">${(S.name||'فاطمة').replace(/[<&]/g,'')}</h3><p>فازت بلقب</p><h2>${c[1]}</h2><p dir="ltr" class="ce">${c[2]}</p><p>في لعبة ملاهي فاطمة، وأكملت ${C(S.served,nn('عملية','عملية','عمليات',1,'sum'),'a')} ضرب</p><p dir="ltr" class="ce">Fatima's Fun Park &nbsp;•&nbsp; ${d}</p></div></div>`);
 $('#nmI').oninput=e=>{S.name=e.target.value;$('#cn').textContent=S.name;save()};$('#prt').onclick=()=>window.print()}
function settings(){modal(`<h2>الإعدادات <small>Settings</small></h2><div class="set"><button id="s1">الأرقام: <b>${S.num==='ar'?'١٢٣':'123'}</b><small>Number style</small></button><button id="s2">الصوت: <b>${S.snd?'🔊':'🔇'}</b><small>Sound effects</small></button></div><p class="ctl">🎮 الأسهم للمشي، المسافة للقفز، Enter للاختيار<br><small dir="ltr">Arrows or WASD to walk, Space to jump, Enter to choose, drag to look around</small></p>`);$('#s1').onclick=()=>{S.num=S.num==='ar'?'en':'ar';save();hud();refreshPads();settings()};$('#s2').onclick=()=>{S.snd=S.snd?0:1;save();sfx.tap();settings()}}
$('#bd').onclick=()=>{if(mode==='play'&&!course){sfx.tap();dress()}};$('#br').onclick=()=>{if(mode==='play'){sfx.tap();report()}};$('#bc').onclick=()=>{if(mode==='play'){sfx.tap();cert()}};$('#bs').onclick=()=>{if(mode==='play'){sfx.tap();settings()}};
function full(){const d=document,e=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const f=e.requestFullscreen||e.webkitRequestFullscreen;const alt=()=>{if(self!==top)open(location.href,'_blank');else scrollTo(0,1)};if(f)try{const p=f.call(e);p&&p.catch&&p.catch(alt)}catch(_){alt()}else alt()}}
$('#bf').onclick=full;
$('#go').onclick=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}sfx.win();if(self!==top&&innerWidth<560&&innerHeight<420)full();$('#menu').className='';document.body.classList.remove('busy');if(!S.started)dress();else mode='play'};
/* ================= start ================= */
function boot(){size();SH.forEach(s=>{s.q=[];drawShop(s);if(s.own)idle(s)});S.deco.forEach(i=>drawDeco(i));makePlayer();pl.ry=0;P.g.rotation.y=0;coinField();refreshPads();hud();$('#go').innerHTML=S.started?'أكملي اللعب <small>Continue</small>':'هيا نلعب <small>Play</small>';$('#load').remove();
 cpos.set(4,4,24);if(!TEST)requestAnimationFrame(t=>{last=t;loop(t)});else window.G={step:(n,dt=.033)=>{for(let i=0;i<n;i++)step(dt);ren.render(scene,cam)},S,pl,key,get O(){return O},get cur(){return cur},get course(){return course},check,typeD,pl_:()=>P,get mode(){return mode},pads,SH,DE,act,dress,report,cert,settings,refreshPads,openShop,startCourse,buy,getPads:()=>pads,num,ren,cam,newQ,addCoins,draw}}
Promise.race([Promise.all([document.fonts.load('800 40px "Baloo Bhaijaan 2"','سوق'),document.fonts.load('800 40px "Baloo Bhaijaan 2"','A1')]),new Promise(r=>setTimeout(r,3000))]).then(boot,boot);
