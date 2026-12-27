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
 add(w,h,d,x,y,z,col,r=0,ry=0,rx=0,rz=0){const s=r?(Math.max(w,h,d)<1.7?3:5):1,g=new T.BoxGeometry(1,1,1,s,s,s),P=g.attributes.position,NN=g.attributes.normal,H=[w/2,h/2,d/2],b=this.p.length/3;_c.set(col);
  const e=new T.Euler(rx,ry,rz),v=new T.Vector3(),n=new T.Vector3();
  for(let i=0;i<P.count;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)];
   if(r){const a=[],o=[];for(let k=0;k<3;k++){const j=Math.round((q[k]+.5)*s),R_=H[k]-r,m=s===3?[-H[k],-R_,R_,H[k]][j]:[-H[k],-R_-r*.42,-R_,R_,R_+r*.42,H[k]][j];const c=Math.max(-R_,Math.min(R_,m));a.push(c);o.push(m-c)}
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
function avatar(o){const g=new T.Group(),body=new T.Group();g.add(body);const sk=SK[o.skin],c=CL[o.oc],c2=dark(c,.62),hr=HC[o.hc%4],hj=CL[o.hc],girl=o.gender==='g',long=girl&&(o.out==='o0'||o.out==='o4');
 const limb=(x,y,f)=>{const p=new T.Group();p.position.set(x,y,0);const b=new B();f(b);p.add(b.mesh());body.add(p);return p};
 const pants=o.pants?o.pants:o.out==='o5'?'#f4f6fb':o.out==='o1'?'#3c4a7d':o.out==='o2'?'#2f6fb0':o.out==='o3'?'#ffffff':dark(c,.5);
 const leg=s=>limb(s*.27,.98,b=>{b.add(.5,.78,.5,0,-.4,0,long?c2:pants,.07);b.add(.54,.24,.66,0,-.86,.06,o.out==='o3'?'#ffd34d':'#4a3568',.08);b.add(.56,.07,.7,0,-.96,.06,'#ffffff',.03)});
 const L=leg(-1),R_=leg(1);
 const t=new B();
 if(long){t.add(1.14,.86,.62,0,1.72,0,c,.1);t.add(1.22,.6,.76,0,1.12,0,c,.12);t.add(1.34,.62,.9,0,.74,0,c,.12);t.add(1.38,.12,.94,0,.46,0,'#ffe08a',.04);t.add(1.18,.12,.66,0,1.42,0,'#ffe08a',.04);t.add(.14,.14,.06,0,1.42,.35,'#ffffff',.03);if(o.out==='o4'){t.add(.3,1.7,.08,0,1.3,.36,'#ffe08a',.03);t.add(.12,.12,.1,0,1.9,.4,'#ffffff',.03);for(const s of[-1,1])t.add(.1,1.5,.1,s*.42,1.25,.36,'#ffffff',.03)}}
 else{t.add(1.12,1.16,.62,0,1.56,0,c,.1);
  if(girl){t.add(1.2,.4,.72,0,1.0,0,c,.09)}
  if(o.out==='o1'){t.add(.72,.3,.06,0,1.3,.32,c2,.03);t.add(.07,.3,.05,-.14,1.95,.33,'#fff',.02);t.add(.07,.3,.05,.14,1.95,.33,'#fff',.02);t.add(.8,.24,.34,0,2.1,-.2,c2,.08)}
  if(o.out==='o2'){t.add(.8,.62,.08,0,1.48,.32,'#2f6fb0',.03);t.add(.16,.6,.06,-.34,1.86,.32,'#2f6fb0',.02);t.add(.16,.6,.06,.34,1.86,.32,'#2f6fb0',.02);t.add(.1,.1,.06,-.34,1.72,.36,'#ffd34d',.02);t.add(.1,.1,.06,.34,1.72,.36,'#ffd34d',.02);t.add(1.16,.36,.67,0,1.1,0,'#2f6fb0',.08)}
  if(o.out==='o5'){t.add(1.2,1.2,.7,0,1.56,0,'#f4f6fb',.12);t.add(.6,.4,.1,0,1.7,.36,c,.04);t.add(.12,.12,.06,-.15,1.7,.42,'#ffd34d',.02);t.add(.12,.12,.06,.1,1.7,.42,'#5ce0ff',.02);t.add(1.24,.14,.74,0,1.1,0,c,.03);t.add(.84,1,.3,0,1.6,-.48,'#cfd6e6',.08)}
  if(o.out==='o3'){t.add(1.15,.18,.65,0,1.78,0,'#fff',.03);t.add(1.15,.1,.65,0,1.55,0,'#ffd34d',.03);t.add(.4,.4,.05,0,1.68,.33,'#ffd34d',.05,0,0,Math.PI/4)}}
 if(o.apron){t.add(.86,.92,.06,0,1.36,.36,'#ffffff',.03);t.add(.46,.2,.05,0,1.2,.4,c2,.02)}
 if(o.acc==='a2'){t.add(.92,.98,.42,0,1.62,-.52,'#ffb42e',.1);t.add(.66,.4,.16,0,1.4,-.78,'#ff8a3c',.06);t.add(.16,.9,.06,-.36,1.68,.33,'#ff8a3c',.02);t.add(.16,.9,.06,.36,1.68,.33,'#ff8a3c',.02)}
 body.add(t.mesh());
 const arm=s=>limb(s*.79,2.04,b=>{b.add(.42,.86,.46,0,-.36,0,o.out==='o2'?'#ffffff':o.out==='o5'?'#f4f6fb':c,.08);b.add(.38,.26,.42,0,-.9,0,sk,.09);b.add(.45,.1,.49,0,-.74,0,long?'#ffe08a':c2,.03)});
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
 if(o.acc==='a6'){for(const s of[-1,1])h.add(.5,.34,.08,s*.27,.6,.56,'#2b2350',.05);h.add(.14,.08,.08,0,.66,.57,'#2b2350');}
 if(o.acc==='a7'){h.add(1.3,.3,1.16,0,-.06,.02,'#ffb42e',.1);h.add(.3,.9,.14,.3,-.5,.44,'#ff8a3c',.05)}
 if(o.acc==='a8'){for(let i=0;i<7;i++){const q=i/7*6.28;h.add(.3,.26,.3,Math.cos(q)*.56,1.32,Math.sin(q)*.5-.04,['#ff8fc7','#ffd34d','#ffffff'][i%3],.1)}}
 head.add(h.mesh());const fm=new T.Mesh(new T.PlaneGeometry(1.0,1.0),new T.MeshBasicMaterial({map:faceTex('smile',0),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));fm.position.set(0,.55,.526);head.add(fm);
 const a={g,body,head,aL,aR,L,R:R_,fm,mood:'smile',ph:Math.random()*6,bt:R(1,4),blink:0,wave:0,hop:0,long};a.set=m=>{a.mood=m;fm.material.map=faceTex(m,a.blink?1:0)};
 a.upd=(dt,sp,air)=>{a.ph+=dt*(sp>.2?sp*1.35:1.6);const s=Math.sin(a.ph);const k=sp>.2?Math.min(1,sp/6)*(long?.5:.85):0;a.L.rotation.x=air?.5:s*k;a.R.rotation.x=air?-.4:-s*k;
  const w=a.wave>0;if(w)a.wave-=dt;a.aL.rotation.x=air?-2.5:-s*k*1.1;a.aR.rotation.x=air?-2.5:w?-2.8:s*k*1.1;a.aR.rotation.z=w?Math.sin(a.ph*6)*.35+.2:sp>.2?0:.05+s*.02;a.aL.rotation.z=sp>.2?0:-.05-s*.02;
  body.position.y=sp>.2&&!air?Math.abs(Math.cos(a.ph))*.1:0;body.scale.y=sp>.2?1:1+s*.012;if(a.hop>0){a.hop-=dt;body.position.y=Math.abs(Math.sin(a.hop*7))*.8}head.rotation.z=sp>.2?0:s*.03;
  a.bt-=dt;if(a.bt<0){a.blink=!a.blink;a.bt=a.blink?.13:R(2,5);a.set(a.mood)}};
 return a}
function randLook(){const girl=Math.random()<.5;return{gender:girl?'g':'b',skin:R(0,3),hair:girl?pick(['h0','h0','h1','h2','h3']):pick(['h4','h5','h5']),hc:girl?R(0,7):R(0,3),out:girl?pick(['o0','o0','o1','o2']):pick(['o1','o2','o3']),oc:R(0,7),acc:pick(['a0','a0','a1','a2','a3','a5'])}}

const ANI={cat:['#f3a24a','#fff',.8],rabbit:['#ffffff','#ffb3d1',.75],lamb:['#fffaf0','#3a2f45',1],cow:['#ffffff','#4a3b35',1.7],deer:['#c98a55','#fff1dc',1.4],fox:['#f0813a','#fff',.85],panda:['#ffffff','#2b2438',1],horse:['#a8693d','#4a2a18',2],turtle:['#57b36a','#c9a25a',.8],chick:['#ffd84d','#ff9f2e',.7],duck:['#ffffff','#ff9f2e',.9],penguin:['#2f3550','#ffffff',1],parrot:['#3DC456','#C9F27E',.75],owl:['#a87a4e','#f3dfbd',.9]};
function animal(k,s=1){const[c,c2,z]=ANI[k],b=new B(),e='#2b1c33';
 if(/chick|duck|penguin|parrot|owl/.test(k)){const t=k==='penguin';b.add(.7,t?1:.7,.7,0,t?.62:.5,0,c,.2);b.add(.5,t?.76:.4,.1,0,t?.56:.45,.33,k==='chick'||k==='duck'?c:c2,.04);b.add(.62,.56,.58,0,t?1.32:1.05,.06,c,.17);b.add(.22,.14,.24,0,t?1.26:1,.42,k==='parrot'?'#FFB627':'#ff9f2e',.05);for(const q of[-1,1]){if(t||k==='parrot'||k==='owl')b.add(.24,.26,.05,q*.15,t?1.4:1.13,.34,'#fff',.02);b.add(.09,.13,.05,q*.15,t?1.4:1.13,.37,e,.015);b.add(.14,t?.7:.42,.42,q*.4,t?.68:.55,-.02,k==='parrot'?'#2E7FEA':dark(c,.9),.05);b.add(.2,.1,.3,q*.17,.05,.1,'#ff9f2e',.03)}
  if(k==='parrot'){b.add(.1,.34,.12,0,1.45,0,'#FF4D4D',.03);b.add(.1,.28,.12,-.12,1.4,0,'#FFB52E',.03,0,0,.3);b.add(.1,.28,.12,.12,1.4,0,'#FF9F1C',.03,0,0,-.3);b.add(.3,.12,.6,0,.3,-.5,'#FF4D4D',.04)}if(k==='owl')for(const q of[-1,1])b.add(.14,.24,.1,q*.2,1.4,.05,c,.03)}
 else if(k==='turtle'){b.add(1,.5,1.1,0,.45,0,c2,.22);b.add(.6,.12,.7,0,.72,0,dark(c2,.8),.05);b.add(.4,.4,.44,0,.5,.72,c,.13);for(const q of[-1,1]){b.add(.07,.1,.05,q*.11,.58,.94,e);b.add(.26,.24,.28,q*.42,.12,.34,c,.07);b.add(.26,.24,.28,q*.42,.12,-.34,c,.07)}}
 else{const tall=k==='horse'||k==='deer'||k==='cow',ly=tall?.7:.36,by=ly+.3;b.add(.66,.6,1.1,0,by+.02,0,c,k==='lamb'?.2:.14);const hy=by+(tall?.62:.36),hz=.62;if(k==='horse'||k==='deer')b.add(.36,.7,.36,0,by+.4,.48,c,.1);
  b.add(.58,.52,.52,0,hy,hz,k==='lamb'?c2:c,.14);b.add(.34,.24,.16,0,hy-.12,hz+.28,k==='horse'||k==='cow'?'#ffd9c9':k==='lamb'?dark(c2,1.2):'#fff',.05);b.add(.09,.07,.05,0,hy-.05,hz+.38,k==='panda'||k==='fox'||k==='deer'?e:'#ff8fa8',.02);
  for(const q of[-1,1]){if(k==='panda')b.add(.2,.22,.04,q*.15,hy+.06,hz+.25,c2,.03);b.add(.09,.13,.05,q*.14,hy+.07,hz+.27,k==='panda'?'#fff':k==='lamb'?'#fff':e,.015);if(k==='panda')b.add(.05,.07,.05,q*.14,hy+.06,hz+.28,e);
   if(k==='rabbit'){b.add(.15,.6,.1,q*.13,hy+.5,hz-.04,c,.045);b.add(.07,.42,.05,q*.13,hy+.5,hz+.02,c2,.02)}else if(k==='lamb'||k==='cow')b.add(.3,.14,.1,q*.38,hy+.12,hz-.05,k==='cow'?c2:c2,.04);else b.add(k==='panda'?.2:.16,.22,.08,q*.18,hy+.32,hz-.05,k==='panda'?c2:c,.03);
   if(k==='deer'){b.add(.07,.46,.07,q*.14,hy+.5,hz-.12,'#7a4d2c',.02,0,0,-q*.3);b.add(.07,.24,.07,q*.3,hy+.56,hz-.12,'#7a4d2c',.02,0,0,-q*.9)}
   for(const f of[.36,-.36])b.add(.19,ly,.2,q*.2,ly/2,f,k==='panda'||k==='lamb'?c2:k==='fox'?'#4a2f2a':dark(c,.93),.05)}
  if(k==='cow'){b.add(.4,.3,.5,.16,by+.2,-.2,c2,.05);b.add(.3,.3,.3,-.24,by+.15,.25,c2,.05)}if(k==='horse'){b.add(.16,.8,.3,0,hy+.02,hz-.3,c2,.05);b.add(.2,.7,.2,0,by-.1,-.62,c2,.06)}else if(k==='lamb')b.add(.5,.3,.4,0,hy+.3,hz-.05,c,.12);else if(k==='cat'||k==='fox')b.add(k==='fox'?.22:.1,.6,k==='fox'?.22:.1,0,by+.3,-.62,c,.05,0,-.5);else b.add(.18,.18,.16,0,by+.1,-.58,k==='rabbit'?'#fff':c,.05)}
 const m=b.mesh();m.scale.setScalar(z*s);const g=new T.Group();g.add(m);g.userData.k=k;return g}
/* Pip the parrot, block style, as the English teacher */
function pipAv(){const g=new T.Group(),body=new T.Group();g.add(body);const s=new B();s.add(1.1,.9,1.1,0,.45,0,'#b57a44',.1);s.add(1.3,.16,1.3,0,.95,0,'#ffd34d',.06);g.add(s.mesh());const b=new B();
 b.add(1.15,1.15,1,0,1.7,0,'#3DC456',.28);b.add(.8,.8,.12,0,1.6,.48,'#C9F27E',.05);b.add(.5,.2,1,0,1.3,-.7,'#FF4D4D',.06,0,-.3);b.add(.24,.2,1.1,-.24,1.34,-.7,'#2E7FEA',.05,0,-.3);b.add(.24,.2,1.1,.24,1.34,-.7,'#FFB52E',.05,0,-.3);for(const q of[-1,1])b.add(.34,.14,.5,q*.26,1.1,.16,'#ff9f2e',.05);body.add(b.mesh());
 const wing=q=>{const p=new T.Group();p.position.set(q*.62,2.05,0);const w=new B();w.add(.2,.9,.66,0,-.4,0,'#2fae48',.08);w.add(.22,.16,.62,0,-.66,0,'#ffd34d',.03);w.add(.22,.26,.56,0,-.86,0,'#2E7FEA',.06);p.add(w.mesh());body.add(p);return p};const L=wing(-1),Rr=wing(1);
 const head=new T.Group();head.position.y=2.3;body.add(head);const h=new B();h.add(1.24,1.1,1.1,0,.5,0,'#46CF5E',.28);h.add(.16,.5,.2,0,1.2,0,'#FFB52E',.05);h.add(.16,.42,.2,-.2,1.14,0,'#FF4D4D',.05,0,0,.35);h.add(.16,.42,.2,.2,1.14,0,'#FF4D4D',.05,0,0,-.35);h.add(.36,.24,.4,0,.36,.66,'#FFB627',.09);h.add(.26,.12,.28,0,.2,.6,'#F08A12',.04);
 for(const q of[-1,1]){h.add(.42,.5,.06,q*.3,.64,.53,'#fff',.03);h.add(.24,.12,.05,q*.46,.3,.54,'#ff9fb0',.02)}head.add(h.mesh());const ey=new B();for(const q of[-1,1]){ey.add(.22,.32,.05,q*.27,0,.58,'#2b1c33',.025);ey.add(.08,.09,.03,q*.27-.04,.08,.61,'#fff')}const em=ey.mesh(0);em.position.y=.64;head.add(em);
 const a={g,head,ph:0,hop:0,wave:0,bt:2,set(){}};a.upd=dt=>{a.ph+=dt*2;head.rotation.z=Math.sin(a.ph)*.05;const w=a.wave>0;if(w)a.wave-=dt;L.rotation.z=-.06-Math.sin(a.ph)*.04;Rr.rotation.z=w?1.9+Math.sin(a.ph*7)*.4:.06+Math.sin(a.ph)*.04;body.position.y=0;if(a.hop>0){a.hop-=dt;body.position.y=Math.abs(Math.sin(a.hop*7))*.7;L.rotation.z=-1.3;Rr.rotation.z=1.3}a.bt-=dt;if(a.bt<.12)em.scale.y=.15;if(a.bt<0){em.scale.y=1;a.bt=R(2,5)}};return a}
