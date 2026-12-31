const cv=document.getElementById('c');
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
