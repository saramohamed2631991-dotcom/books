// needs: <canvas id="c"> and const cv = document.getElementById('c');
let g = cv.getContext('2d');
function gSwap(c) { g = c; }
const OUT = '#3b2a4f';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = p => p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const easeOut = p => 1 - Math.pow(1 - p, 3);
function spring(t, k = 170, d = 26) {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(k), z = d / (2 * w0);
  if (z < 1) {
    const wd = w0 * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t));
  }
  return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
}
function track(t, keys, k = 170, d = 26) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) v += (keys[i][1] - keys[i - 1][1]) * spring(t - keys[i][0], k, d);
  return v;
}
function hash(n) { n = Math.imul(n ^ 0x9E3779B9, 0x85EBCA6B); n ^= n >>> 13; n = Math.imul(n, 0xC2B2AE35); n ^= n >>> 16; return (n >>> 0) / 4294967296; }
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// pop-in scale with overshoot: 0 before t0
const pop = (t, t0, k = 260, d = 16) => spring(t - t0, k, d);
const win = (t, a, b, fi = 0.25, fo = 0.25) => Math.min(clamp((t - a) / fi), clamp((b - t) / fo));

// drawing primitives
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function circ(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); }
function ell(x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); }
function poly(pts) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); }
function paint(fill, stroke = OUT, lw = 5) { if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
function line(x1, y1, x2, y2, c = OUT, lw = 5) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); }
function star(x, y, r1, r2, n = 5, rot = 0) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n - Math.PI / 2, r = i % 2 ? r2 : r1; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }
function heart(x, y, s) { g.beginPath(); g.moveTo(x, y + s * 0.3); g.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3); g.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s); g.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3); g.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3); }

// Pip the parrot, facing camera. Feet at (0,0), ~430 units tall.
// o: {x,y,s,mouth,blink,lookX,lookY,wingL,wingR,glass,sq,tilt,brow,t}
function pipWing(side, ang, t) {
  g.save(); g.translate(side * 92, -200); g.rotate(side * ang);
  g.beginPath(); g.moveTo(0, -10);
  g.bezierCurveTo(side * 60, 10, side * 62, 120, side * 18, 150);
  g.bezierCurveTo(side * 0, 130, side * -20, 60, 0, -10); paint('#2FAE48');
  // feather tips
  g.beginPath(); g.moveTo(side * 48, 90); g.bezierCurveTo(side * 54, 130, side * 30, 160, side * 14, 152); g.bezierCurveTo(side * 6, 130, side * 20, 100, side * 48, 90); paint('#2E7FEA', OUT, 4);
  g.beginPath(); g.moveTo(side * 52, 60); g.quadraticCurveTo(side * 30, 70, side * 8, 60); paint(null, '#FFD84D', 6);
  g.restore();
}
function drawGlass(x, y, rot, s = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(-10, 40, 20, 90, 9); paint('#B5733F');
  circ(0, 0, 52); paint('rgba(190,235,255,0.55)', OUT, 6); circ(0, 0, 46); paint(null, '#FFB547', 10);
  g.beginPath(); g.arc(-8, -8, 28, Math.PI * 1.1, Math.PI * 1.6); paint(null, '#ffffff', 7);
  g.restore();
}
function drawPip(o) {
  const t = o.t || 0;
  g.save(); g.translate(o.x, o.y);
  // ground shadow
  const air = o.air || 0;
  g.save(); g.globalAlpha = 0.22 * (1 - Math.min(1, air / 300)); ell(0, 6, 120 * o.s * (1 - air / 900), 18 * o.s); paint('#000', null); g.restore();
  g.translate(0, -air);
  g.scale(o.s * (1 + (o.sq || 0)), o.s * (1 - (o.sq || 0)));
  g.rotate(o.tilt || 0);
  const bob = Math.sin(t * 3.1) * 4;
  // tail
  g.save(); g.translate(0, -60);
  for (const [a, c] of [[-0.35, '#FF4D4D'], [0.35, '#2E7FEA'], [0, '#FFB52E']]) { g.save(); g.rotate(a + Math.sin(t * 2) * 0.04); g.beginPath(); g.moveTo(-18, 0); g.quadraticCurveTo(-22, 70, 0, 95); g.quadraticCurveTo(22, 70, 18, 0); g.closePath(); paint(c); g.restore(); }
  g.restore();
  // feet
  for (const sx of [-38, 38]) { g.save(); g.translate(sx, -6); for (const a of [-0.5, 0, 0.5]) { g.save(); g.rotate(a); rr(-7, -4, 14, 26, 7); paint('#FF9F1C', OUT, 4); g.restore(); } g.restore(); }
  g.translate(0, bob);
  // body
  ell(0, -140, 108, 128); paint('#3DC456');
  ell(0, -112, 70, 88); paint('#C9F27E', null);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-22 + i * 22, -110 + (i % 2) * 18, 14, 0.2, Math.PI - 0.2); paint(null, '#A7D95C', 4); }
  // wings
  pipWing(-1, o.wingL || 0, t); pipWing(1, o.wingR || 0, t);
  // head
  g.save(); g.translate(0, -300); g.rotate((o.headTilt || 0));
  // crest
  for (const [a, c, l] of [[-0.45, '#FF4D4D', 70], [0.45, '#FF4D4D', 70], [-0.15, '#FFB52E', 90], [0.15, '#FF9F1C', 84]]) {
    g.save(); g.translate(0, -88); g.rotate(a + Math.sin(t * 2.4 + a * 3) * 0.08);
    g.beginPath(); g.moveTo(-14, 10); g.quadraticCurveTo(-18, -l * 0.6, 0, -l); g.quadraticCurveTo(18, -l * 0.6, 14, 10); g.closePath(); paint(c); g.restore();
  }
  circ(0, 0, 104); paint('#46CF5E');
  // white face patches
  ell(-44, -6, 46, 52); paint('#F6FFF0', null); ell(44, -6, 46, 52); paint('#F6FFF0', null);
  // eyes
  const bl = clamp(o.blink || 0), lx = (o.lookX || 0) * 11, ly = (o.lookY || 0) * 9;
  for (const sx of [-44, 44]) {
    g.save(); g.translate(sx, -14);
    g.scale(1, Math.max(0.08, 1 - bl));
    circ(0, 0, 33); paint('#FFFFFF', OUT, 5);
    circ(lx, ly, 20); paint('#2B1E3A', null);
    circ(lx - 7, ly - 8, 7); paint('#FFFFFF', null); circ(lx + 7, ly + 6, 3); paint('#FFFFFF', null);
    g.restore();
  }
  // brows
  const br = o.brow || 0;
  for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * 44, -38 - br * 10, 30, Math.PI * 1.2 + (sx > 0 ? 0.1 : -0.1), Math.PI * 1.8 + (sx > 0 ? 0.1 : -0.1)); paint(null, '#1F7A32', 6); }
  // cheeks
  circ(-74, 34, 16); paint('rgba(255,110,140,0.55)', null); circ(74, 34, 16); paint('rgba(255,110,140,0.55)', null);
  // beak + mouth
  const m = clamp(o.mouth || 0) * 38;
  if (m > 1.5) { ell(0, 50 + m * 0.5, 25, m * 0.5 + 5); paint('#7A1A2A', OUT, 4); ell(0, 54 + m * 0.8, 13, Math.max(2, m * 0.22)); paint('#FF6B81', null); }
  g.beginPath(); g.moveTo(-26, 48 + m); g.quadraticCurveTo(0, 74 + m, 26, 48 + m); g.quadraticCurveTo(0, 42 + m, -26, 48 + m); g.closePath(); paint('#F08A12');
  g.beginPath(); g.moveTo(-34, 20); g.quadraticCurveTo(0, -6, 34, 20); g.quadraticCurveTo(30, 42, 0, 56); g.quadraticCurveTo(-30, 42, -34, 20); g.closePath(); paint('#FFB627');
  circ(-10, 20, 3.5); paint('#C9771A', null); circ(10, 20, 3.5); paint('#C9771A', null);
  g.beginPath(); g.moveTo(-18, 14); g.quadraticCurveTo(0, 4, 18, 14); paint(null, '#FFE08A', 4);
  g.restore();
  if (o.glass > 0.01) { g.save(); g.globalAlpha = clamp(o.glass); drawGlass(150, -230 - Math.sin(t * 2.2) * 10, -0.5 + Math.sin(t * 1.6) * 0.15, 1.15); g.restore(); }
  g.restore();
}

// ADAM — Arabic School for Kids boy character. Front-facing. Feet at (0,0), ~470 units tall at s=1 (Pip is ~430).
// o: {x,y,s,t,mouth(0-1),blink(0-1),lookX,lookY(-1..1),armL,armR(rad; 0 = down, negative = raise outward),
//     walk(0/1), brow(-1 sad .. 1 surprised), headTilt, smile(0-1), air(px jump), sq(squash)}
const ADAM = {
  skin: '#E8B48A', skinSh: '#D49A6E', hair: '#3B2416', hairHi: '#5E3B22',
  iris: '#6B3E1E', shirt: '#3FA9F5', shirtSh: '#2D8FD8', collar: '#FFFFFF', star: '#FFD84D',
  pants: '#2B3F6B', pantsSh: '#22324F', shoe: '#FF5C5C', sole: '#FFFFFF', bag: '#FF9F1C', bagSh: '#E0820A', line: '#3b2a4f'
};
function adamArm(side, ang, t) {
  const A = ADAM;
  g.save(); g.translate(side * 78, -232); g.rotate(side * ang);
  rr(-17, -6, 34, 62, 16); paint(A.shirt, A.line, 5);            // sleeve
  rr(-12, 50, 24, 50, 12); paint(A.skin, A.line, 5);             // forearm
  circ(0, 104, 16); paint(A.skin, A.line, 5);                    // hand
  g.beginPath(); g.arc(side * -6, 100, 6, 0, Math.PI); paint(null, A.skinSh, 3);
  g.restore();
}
function drawAdam(o) {
  const A = ADAM, t = o.t || 0;
  g.save(); g.translate(o.x, o.y);
  const air = o.air || 0;
  g.save(); g.globalAlpha = 0.22 * (1 - Math.min(1, air / 300)); ell(0, 6, 110 * o.s, 16 * o.s); paint('#000', null); g.restore();
  g.translate(0, -air); g.scale(o.s * (1 + (o.sq || 0)), o.s * (1 - (o.sq || 0)));
  const wk = o.walk ? Math.sin(t * 9) : 0, bob = o.walk ? Math.abs(Math.sin(t * 9)) * -8 : Math.sin(t * 2.6) * 2;
  // legs + shoes
  for (const s of [-1, 1]) {
    const lift = o.walk ? Math.max(0, s * wk) * 18 : 0;
    g.save(); g.translate(s * 34, -lift);
    rr(-24, -150, 48, 128, 18); paint(A.pants, A.line, 5);
    rr(-24, -150, 14, 128, 8); paint(A.pantsSh, null);
    g.beginPath(); g.moveTo(-30, -10); g.quadraticCurveTo(-30, -36, 0, -36); g.quadraticCurveTo(s * 34 + 4, -34, s * 40, -10); g.lineTo(s * 40, 0); g.lineTo(-30 * s * 0 - 30, 0); g.closePath();
    rr(-32, -34, 66, 30, 15); paint(A.shoe, A.line, 5); rr(-34, -10, 70, 12, 6); paint(A.sole, A.line, 4);
    g.restore();
  }
  g.translate(0, bob);
  // backpack behind body
  rr(-70, -290, 140, 140, 30); paint(A.bag, A.line, 5);
  // torso (t-shirt)
  g.beginPath(); g.moveTo(-74, -250); g.quadraticCurveTo(-84, -170, -66, -132); g.lineTo(66, -132); g.quadraticCurveTo(84, -170, 74, -250); g.quadraticCurveTo(0, -282, -74, -250); g.closePath(); paint(A.shirt, A.line, 6);
  g.beginPath(); g.moveTo(-70, -240); g.quadraticCurveTo(-78, -180, -64, -140); g.lineTo(-40, -140); g.quadraticCurveTo(-52, -190, -46, -248); g.closePath(); paint(A.shirtSh, null);
  rr(-72, -146, 144, 16, 8); paint(A.pants, A.line, 4);               // waistband
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 64, -252); g.quadraticCurveTo(s * 50, -200, s * 54, -150); paint(null, A.bagSh, 9); }   // backpack straps
  star(-26, -196, 18, 8); paint(A.star, A.line, 3);                   // chest star badge
  // arms
  adamArm(-1, o.armL || 0, t); adamArm(1, o.armR || 0, t);
  // neck + collar
  rr(-20, -280, 40, 30, 10); paint(A.skin, A.line, 5);
  g.beginPath(); g.moveTo(-34, -262); g.quadraticCurveTo(0, -236, 34, -262); paint(null, A.collar, 8);
  // head
  g.save(); g.translate(0, -340); g.rotate(o.headTilt || 0);
  for (const s of [-1, 1]) { ell(s * 98, 4, 18, 24); paint(A.skin, A.line, 5); ell(s * 98, 4, 8, 12); paint(A.skinSh, null); }  // ears
  ell(0, 0, 100, 96); paint(A.skin, A.line, 6);
  g.beginPath(); g.ellipse(0, 40, 80, 46, 0, 0.15, Math.PI - 0.15); paint(null, 'rgba(212,154,110,0.35)', 10); // jaw shade
  // hair: big clumps + highlight band + fringe
  g.beginPath(); g.moveTo(-100, 4); g.bezierCurveTo(-118, -90, -40, -128, 10, -118); g.bezierCurveTo(70, -122, 116, -80, 100, 4);
  g.bezierCurveTo(88, -40, 60, -54, 40, -50); g.bezierCurveTo(40, -36, 20, -30, 6, -42); g.bezierCurveTo(-10, -30, -36, -32, -40, -48); g.bezierCurveTo(-64, -44, -88, -30, -100, 4); g.closePath(); paint(A.hair, A.line, 5);
  g.beginPath(); g.moveTo(-60, -86); g.quadraticCurveTo(-10, -112, 50, -92); paint(null, A.hairHi, 9);
  g.beginPath(); g.moveTo(14, -116); g.quadraticCurveTo(30, -146, 54, -136); g.quadraticCurveTo(36, -128, 30, -112); g.closePath(); paint(A.hair, A.line, 4);  // cowlick
  // eyes
  const bl = clamp(o.blink || 0), lx = (o.lookX || 0) * 9, ly = (o.lookY || 0) * 7;
  for (const s of [-1, 1]) {
    g.save(); g.translate(s * 38, 12); g.scale(1, Math.max(0.08, 1 - bl));
    ell(0, 0, 26, 30); paint('#FFFFFF', A.line, 5);
    circ(lx, ly + 2, 17); paint(A.iris, '#3E2410', 3); circ(lx, ly + 2, 9); paint('#1E120A', null);
    circ(lx - 6, ly - 5, 6); paint('#FFFFFF', null); circ(lx + 6, ly + 8, 2.6); paint('#FFFFFF', null);
    g.restore();
  }
  const br = o.brow || 0;
  for (const s of [-1, 1]) { g.save(); g.translate(s * 38, -30 - br * 9); g.rotate(s * (br < 0 ? 0.28 : -0.06)); rr(-20, -5, 40, 10, 5); paint(A.hair, null); g.restore(); }
  // nose + cheeks
  g.beginPath(); g.arc(0, 40, 9, 0.2, Math.PI - 0.2); paint(null, A.skinSh, 5);
  circ(-62, 52, 14); paint('rgba(255,120,120,0.35)', null); circ(62, 52, 14); paint('rgba(255,120,120,0.35)', null);
  // mouth
  const m = clamp(o.mouth || 0), sm = o.smile === undefined ? 1 : o.smile;
  if (m > 0.08) {
    g.beginPath(); g.moveTo(-22, 64); g.quadraticCurveTo(0, 64 + 6 * sm, 22, 64); g.quadraticCurveTo(0, 70 + m * 34, -22, 64); g.closePath(); paint('#7A1A2A', A.line, 4);
    ell(0, 66 + m * 22, 10, Math.max(2, m * 7)); paint('#FF7A8A', null);
    rr(-12, 63, 24, 6, 3); paint('#FFFFFF', null);
  } else { g.beginPath(); g.arc(0, 54 - 6 * (1 - sm), 22, 0.25 * sm + 0.1, Math.PI - 0.25 * sm - 0.1); paint(null, A.line, 5); }
  g.restore();
  g.restore();
}

// FATIMA — Adam's little cousin (about 5). Purple hijab. Front-facing. Feet at (0,0), ~400 units tall at s=1
// (Adam ~470, Pip ~430). Drawn from SVG paths with Path2D, scaled by FK.
// o: {x,y,s,t,mouth(0-1),blink(0-1),lookX,lookY(-1..1),armL,armR(rad; 0 = down, negative = raise outward),
//     walk(0/1), brow(-1 sad .. 1 surprised), headTilt, smile(1 happy, 0 neutral, -1 sad), air(px jump), sq(squash)}
const FATIMA = {
  skin: '#D9A177', skinSh: '#BF845C', line: '#3b2a4f',
  hij: '#9B6BD0', hijSh: '#7A4DB0', hijHi: '#C3A2EC', band: '#64389A',
  iris: '#5A3420', irisRim: '#2E1A0F', top: '#FFF8EE', topSh: '#EADCC8',
  jean: '#8DB8E0', jeanSh: '#6E9CC9', jeanLine: '#4F7DAD', fly: '#E9A6D6', flyLine: '#B9629F',
  shoe: '#F06E9C', shoeSh: '#C94F7C', blush: 'rgba(229,128,127,0.55)', smiley: '#FFD84A'
};
const FK = 0.58;
const FP = {}; // cached Path2D shapes
function fpath(k, d) { return FP[k] || (FP[k] = new Path2D(d)); }
function fp(k, d, fill, stroke, lw) { const p = fpath(k, d); if (fill) { g.fillStyle = fill; g.fill(p); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); } }
function fatimaArm(side, ang) {
  const F = FATIMA;
  g.save(); g.translate(420 + side * 82, 525); g.rotate(side * ang);
  rr(-21, -10, 42, 135, 20); paint(F.top, F.line, 8);
  rr(-21, -10, 12, 130, 8); paint(F.topSh, null);
  rr(-23, 112, 46, 17, 7); paint(F.topSh, F.line, 5);       // cuff
  circ(0, 148, 21); paint(F.skin, F.line, 5);                // hand
  g.beginPath(); g.arc(side * -6, 146, 8, 0.2, Math.PI - 0.2); paint(null, F.skinSh, 3);
  g.restore();
}
function fatimaEye(x, o) {
  const F = FATIMA, bl = clamp(o.blink || 0), lx = (o.lookX || 0) * 7, ly = (o.lookY || 0) * 6;
  g.save(); g.translate(x, 352);
  if (bl > 0.92) { g.beginPath(); g.moveTo(-20, 4); g.quadraticCurveTo(0, 18, 20, 4); paint(null, F.irisRim, 5); g.restore(); return; }
  g.scale(1, Math.max(0.08, 1 - bl));
  ell(0, 0, 20, 25); paint('#FFFFFF', F.line, 2.5);
  ell(lx, 4 + ly, 15, 19); paint(F.iris, F.irisRim, 3);
  ell(lx, 6 + ly, 8, 10); paint(F.irisRim, null);
  circ(lx - 6, -4 + ly, 5.5); paint('#FFFFFF', null); circ(lx + 6, 12 + ly, 2.6); paint('#FFFFFF', null);
  g.beginPath(); g.moveTo(-21, -12); g.quadraticCurveTo(0, -30, 21, -14); paint(null, F.irisRim, 4.5);   // upper lash line
  g.restore();
}
function drawFatima(o) {
  const F = FATIMA, t = o.t || 0;
  g.save(); g.translate(o.x, o.y);
  const air = o.air || 0;
  g.save(); g.globalAlpha = 0.22 * (1 - Math.min(1, air / 300)); ell(0, 6, 92 * o.s, 14 * o.s); paint('#000', null); g.restore();
  g.translate(0, -air); g.scale(o.s * (1 + (o.sq || 0)), o.s * (1 - (o.sq || 0)));
  g.scale(FK, FK); g.translate(-420, -895);
  const wk = o.walk ? Math.sin(t * 9) : 0, bob = o.walk ? Math.abs(Math.sin(t * 9)) * -12 : Math.sin(t * 2.6) * 3;
  // legs (loose light-blue jeans) + pink shoes
  for (const s of [-1, 1]) {
    const lift = o.walk ? Math.max(0, s * wk) * 26 : 0;
    g.save(); g.translate(0, -lift);
    if (s < 0) {
      fp('legL', 'M340,680 L328,880 Q368,892 410,880 L418,700Z', F.jean, F.jeanLine, 7);
      line(392, 700, 392, 875, 'rgba(110,156,201,0.5)', 10);
      g.save(); g.translate(372, 790); g.rotate(-0.21);
      fp('fly', 'M0,0 C-30,-34 -38,-4 -22,6 C-36,14 -24,32 0,10 C24,32 36,14 22,6 C38,-4 30,-34 0,0Z', F.fly, F.flyLine, 2.5);
      line(0, -8, 0, 16, '#8A3C76', 4); circ(-14, -8, 4); paint('rgba(255,255,255,0.8)', null); circ(14, -8, 4); paint('rgba(255,255,255,0.8)', null);
      g.restore();
      fp('shoeL', 'M318,882 Q330,860 372,866 Q412,870 412,892 Q365,905 318,896Z', F.shoe, F.shoeSh, 6);
    } else {
      fp('legR', 'M422,700 L430,880 Q472,892 512,880 L500,680Z', F.jean, F.jeanLine, 7);
      line(490, 700, 496, 875, 'rgba(110,156,201,0.5)', 10);
      fp('shoeR', 'M430,892 Q430,870 470,866 Q512,860 524,882 L524,896 Q477,905 430,892Z', F.shoe, F.shoeSh, 6);
    }
    g.restore();
  }
  g.translate(0, bob);
  // long modest tunic
  fp('tunic', 'M330,505 Q420,488 510,505 L548,712 Q420,736 292,712Z', F.top, F.line, 8);
  fp('hem', 'M300,700 Q420,722 540,700 L545,712 Q420,734 296,712Z', F.topSh, null);
  fp('tunSh', 'M510,520 L540,705 Q510,712 500,620Z', F.topSh, null);
  circ(420, 640, 24); paint(F.smiley, '#E0A800', 3);                                   // smiley print
  circ(412, 634, 3); paint('#7A4A00', null); circ(428, 634, 3); paint('#7A4A00', null);
  g.beginPath(); g.moveTo(410, 646); g.quadraticCurveTo(420, 656, 430, 646); paint(null, '#7A4A00', 3);
  heart(378, 668, 18); paint(F.hij, null); heart(462, 600, 14); paint(F.hij, null);
  // arms (behind the hijab drape)
  fatimaArm(-1, o.armL || 0); fatimaArm(1, o.armR || 0);
  // head + hijab
  g.save(); g.translate(420, 470); g.rotate(o.headTilt || 0); g.translate(-420, -470);
  fp('hijBack', 'M300,330 C295,195 545,195 540,330 C548,420 545,480 530,545 Q420,575 310,545 C295,480 292,420 300,330Z', F.hijSh, F.line, 8);
  fp('face', 'M325,330 C325,250 515,250 515,330 C515,400 470,455 420,455 C370,455 325,400 325,330Z', F.skin, F.line, 5);
  fp('faceSh', 'M330,370 Q340,440 420,452 Q370,430 345,370Z', 'rgba(191,132,92,0.5)', null);
  fp('hijFrame', 'M300,345 C295,205 545,205 540,345 C545,420 520,470 500,500 Q470,470 505,420 C520,380 515,300 500,275 C470,235 370,235 340,275 C325,300 320,380 335,420 C370,470 340,500 340,500 C320,470 296,420 300,345Z', F.hij, F.line, 8);
  fp('band', 'M340,268 Q420,228 500,268', null, F.band, 12);
  fp('hijHi', 'M318,300 Q326,246 382,226', null, F.hijHi, 10);
  fp('drape', 'M330,430 Q420,500 510,430 Q545,480 548,540 Q420,590 292,540 Q295,480 330,430Z', F.hij, F.line, 8);
  fp('fold1', 'M345,470 Q420,520 495,470', null, F.hijSh, 5);
  fp('fold2', 'M380,500 Q420,530 460,500', null, 'rgba(122,77,176,0.7)', 4);
  ell(368, 392, 20, 11); paint(F.blush, null); ell(472, 392, 20, 11); paint(F.blush, null);
  fatimaEye(380, o); fatimaEye(460, o);
  const br = o.brow || 0;   // brows: + raises (surprised), - tilts inner ends up (sad)
  for (const s of [-1, 1]) {
    g.save(); g.translate(420 + s * 40, 308 - br * 9); g.rotate(s * (br < 0 ? 0.25 : -0.04));
    g.beginPath(); g.moveTo(-18, 4); g.quadraticCurveTo(0, -8, 18, 4); paint(null, F.line, 8); g.restore();
  }
  g.beginPath(); g.moveTo(416, 372); g.quadraticCurveTo(420, 384, 426, 378); paint(null, F.skinSh, 4);   // nose
  // mouth: open shape ONLY while speaking; still shape otherwise
  const m = clamp(o.mouth || 0), sm = o.smile === undefined ? 1 : o.smile;
  if (m > 0.08) {
    g.beginPath(); g.moveTo(400, 404); g.quadraticCurveTo(421, 404 + 6 * Math.max(0, sm), 442, 404); g.quadraticCurveTo(421, 410 + m * 30, 400, 404); g.closePath(); paint('#B84A5A', F.line, 3.5);
    ell(421, 408 + m * 18, 10, Math.max(2, m * 6)); paint('#F08A9A', null);
  } else {
    g.beginPath(); g.moveTo(398, 408); g.quadraticCurveTo(421, 408 + 20 * sm, 444, 408); paint(null, F.line, 4.5);
  }
  g.restore();
  g.restore();
}
