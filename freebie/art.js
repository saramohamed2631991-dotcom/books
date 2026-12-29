// Shared helpers for the freebie page designs. Characters come from chars.js (never change those drawings).
let W=0,H=0,K=1,LAY=null;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const blinkAt=(t,o)=>{const p=(t+o)%4.2;return p<.16?Math.sin(p/.16*Math.PI):0};
function lg(x0,y0,x1,y1,...s){const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q}
function glow(x,y,r,c0,c1){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
// lay = [{test:(ratio)=>bool,w,h,name}] ; the stage keeps its design size and is scaled to fit the box
function fit(lays){const r=innerWidth/innerHeight;LAY=lays.find(l=>l.test(r,innerWidth,innerHeight));K=Math.min(innerWidth/LAY.w,innerHeight/LAY.h);if(LAY.max)K=Math.min(K,LAY.max);
 const s=document.getElementById('stage');s.style.width=LAY.w+'px';s.style.height=LAY.h+'px';s.style.transform=`scale(${K}) translate(-50%,-50%)`;document.body.className=LAY.name;
 const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cv._d=d}
// run f(t) with canvas units equal to stage units, origin at the stage centre
function run(lays,f){const go=()=>{fit(lays);draw(1)};let last=0;
 function draw(t){g.setTransform(cv._d,0,0,cv._d,0,0);g.clearRect(0,0,W,H);g.translate(W/2,H/2);g.scale(K,K);f(t,W/K,H/K)}
 addEventListener('resize',go);go();document.fonts.ready.then(()=>draw(1));
 if(!still)requestAnimationFrame(function tick(ms){if(ms-last>32){last=ms;draw(ms/1000)}requestAnimationFrame(tick)})}
function spark(x,y,r,a){g.save();g.globalAlpha=a;g.translate(x,y);g.beginPath();for(let i=0;i<4;i++){const b=i*Math.PI/2;g.lineTo(Math.cos(b)*r,Math.sin(b)*r);g.lineTo(Math.cos(b+.785)*r*.28,Math.sin(b+.785)*r*.28)}g.closePath();g.fillStyle='#FFF6C9';g.fill();g.restore()}
function bookUp(x,y,w,h,c,a,ch){g.save();g.translate(x,y);g.rotate(a);rr(-w/2,-h,w,h,7);paint(c,OUT,4);rr(-w/2+5,-h+5,9,h-10,4);paint('rgba(255,255,255,.35)',null);rr(-w/2+w*.26,-h+h*.16,w*.56,h*.46,8);paint('#FFFDF4',null);g.fillStyle=c;g.font=`700 ${h*.3}px Naskh`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,w*.04,-h+h*.38);g.restore()}
function chest(x,y,s,t){ // treasure chest full of books, standing on (x,y)
 g.save();g.translate(x,y);g.scale(s,s);g.save();g.globalAlpha=.25;ell(0,4,175,17);paint('#1c1036',null);g.restore();
 glow(0,-150,230,'rgba(255,236,150,.95)','rgba(255,220,120,0)');
 g.beginPath();g.moveTo(-140,-128);g.lineTo(-150,-205);g.quadraticCurveTo(0,-262,150,-205);g.lineTo(140,-128);g.closePath();paint('#8A4F24');
 g.beginPath();g.moveTo(-124,-130);g.lineTo(-131,-196);g.quadraticCurveTo(0,-243,131,-196);g.lineTo(124,-130);g.closePath();paint('#5E3214',null);
 const b=Math.sin(t*2)*3;
 bookUp(-88,-92+b,64,118,'#0FA3A3',-.2,'أ');bookUp(88,-92-b,64,118,'#F2762E',.2,'ت');bookUp(-32,-92-b,68,140,'#7A4DB0',-.06,'ب');bookUp(32,-92+b,68,132,'#2E9E57',.07,'ث');
 g.beginPath();g.moveTo(-146,-124);g.lineTo(146,-124);g.lineTo(134,0);g.lineTo(-134,0);g.closePath();paint(lg(0,-124,0,0,'#C9803F','#965424'));
 line(-140,-82,140,-82,'#7D4319',4);line(-137,-42,137,-42,'#7D4319',4);
 for(const m of[-1,1]){g.beginPath();g.moveTo(m*108,-124);g.lineTo(m*84,-124);g.lineTo(m*78,0);g.lineTo(m*101,0);g.closePath();paint('#FFC93C',OUT,4)}
 rr(-150,-134,300,22,9);paint('#FFC93C');rr(-24,-128,48,52,11);paint('#FFDF7A');circ(0,-106,8);paint(OUT,null);rr(-4,-104,8,18,3);paint(OUT,null);
 g.restore()}
function flower(x,y,c,k){line(x,y,x,y-20*k,'#1E7A4C',4*k);for(let i=0;i<5;i++){const a=i*1.257;circ(x+Math.cos(a)*7*k,y-24*k+Math.sin(a)*7*k,5.5*k);paint(c,null)}circ(x,y-24*k,4.5*k);paint('#FFD84D',null)}
function cloud(x,y,k,c){g.fillStyle=c;g.beginPath();for(const[a,b,r]of[[-50,8,28],[0,-6,42],[50,8,30]]){g.moveTo(x+(a+r)*k,y+b*k);g.arc(x+a*k,y+b*k,r*k,0,7)}g.roundRect(x-76*k,y+8*k,152*k,28*k,14*k);g.fill()}
function bubble(x,y,r,ch,c){circ(x,y,r);g.fillStyle=c;g.fill();g.beginPath();g.arc(x,y,r*.84,3.5,4.4);paint(null,'rgba(255,255,255,.55)',r*.1);g.fillStyle='#fff';g.font=`700 ${r*1.05}px Naskh`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,x,y+r*.02)}
