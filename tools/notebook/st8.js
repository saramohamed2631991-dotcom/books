const MAZIN = { thobe: '#E9DDC0', thobeSh: '#D2C4A2', vest: '#5E7A4E', vestSh: '#4A6340', trim: '#E3C38A', cap: '#F1E4C8', capSh: '#CDBB94', skin: '#D3A077', skinSh: '#B98658', hair: '#2A1A10', iris: '#3A2210' };
function babyCamel(x, y, s, t, o = {}) {
  const C = '#E3C594', Cs = '#CBA874', walk = o.walk ? 1 : 0, hop = o.hop || 0;
  g.save(); g.translate(x, y); g.save(); g.globalAlpha = 0.18; ell(0, 6, 150 * s, 15 * s); paint('#3b2a1a', null); g.restore();
  g.translate(0, -hop); g.scale(s * (o.flip || 1), s);
  const legs = [[-82, 0], [-48, 2], [62, 1], [96, 3]];
  for (const [lx, ph] of legs) { const sw = walk ? Math.sin(t * 8 + ph * 1.6) * 16 : 0; g.beginPath(); g.moveTo(lx - 12, -160); g.lineTo(lx - 10 + sw, -8); g.lineTo(lx + 10 + sw, -8); g.lineTo(lx + 12, -160); g.closePath(); paint(lx < 0 && lx > -60 || lx > 80 ? Cs : C, SC.line, 5); rr(lx - 15 + sw, -14, 30, 14, 6); paint('#A98A62', SC.line, 3); }
  const bob = walk ? Math.abs(Math.sin(t * 8)) * -5 : Math.sin(t * 2.4) * 2; g.translate(0, bob);
  ell(8, -190, 128, 58); paint(C, SC.line, 6); ell(12, -240, 54, 42); paint(C, SC.line, 6); ell(20, -176, 96, 24); paint('rgba(203,168,116,0.4)', null);
  g.beginPath(); g.moveTo(-104, -176); g.quadraticCurveTo(-158, -210, -156, -300); g.lineTo(-114, -306); g.quadraticCurveTo(-114, -238, -80, -214); g.closePath(); paint(C, SC.line, 6);
  g.beginPath(); g.moveTo(132, -210); g.quadraticCurveTo(156, -180 + Math.sin(t * 2) * 5, 146, -146); paint(null, SC.line, 6);
  g.save(); g.translate(-146, -326 + Math.sin(t * 1.3) * 3); if (o.nod) g.rotate(Math.sin(t * 6) * 0.1);
  ell(0, 0, 52, 40); paint(C, SC.line, 5); ell(-42, 10, 26, 22); paint('#F1DDB6', SC.line, 4); line(-58, 20, -36, 22, SC.line, 3);
  ell(30, -36, 10, 18, 0.4); paint(Cs, SC.line, 4);
  circ(-6, -8, 13); paint('#FFFFFF', SC.line, 3); circ(-9, -7, 8); paint('#2A180C', null); circ(-12, -11, 3); paint('#FFFFFF', null);
  g.beginPath(); g.moveTo(-22, -24); g.quadraticCurveTo(-6, -32, 10, -22); paint(null, SC.line, 3);
  g.restore();
  // little red halter
  g.beginPath(); g.moveTo(-158, -278); g.quadraticCurveTo(-136, -268, -112, -280); paint(null, '#9C3E3A', 7);
  g.restore();
}
function ropeLine(x0, y0, x1, y1, sag = 40) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); paint(null, SC.line, 9); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); paint(null, '#C9A46A', 5); }
function propStick() { line(2, -34, 8, 126, SC.line, 15); line(2, -34, 8, 126, '#9A6A42', 9); circ(2, -36, 9); paint('#7A5034', SC.line, 3); }
function propRope() { for (let i = 0; i < 3; i++) { ell(0, 22 + i * 7, 30 - i * 3, 15); paint(null, SC.line, 8); ell(0, 22 + i * 7, 30 - i * 3, 15); paint(null, '#C9A46A', 4); } }
function camelPrint(x, y, s = 1, a = 1) { g.save(); g.globalAlpha = a; for (const d of [-1, 1]) { ell(x + d * 9 * s, y, 8 * s, 13 * s, d * 0.12); paint('#BFA06C', null); } g.restore(); }
function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function plain() { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); }
function desert(d) { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, d ? '#C3B4C8' : '#BFDCE6'); gr.addColorStop(1, d ? '#F0C9A0' : '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); circ(-170, -150, 34); paint('#FFF0C8', null); g.fillStyle = '#EBD3A4'; g.fillRect(-270, 120, 540, 120); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
function hillPic() { g.beginPath(); g.moveTo(-270, 200); g.quadraticCurveTo(-120, 170, -40, -20); g.quadraticCurveTo(10, -120, 60, -20); g.quadraticCurveTo(140, 170, 270, 200); g.closePath(); paint('#D4B482', SC.line, 6); }
function thorns() { for (let i = 0; i < 9; i++) { g.save(); g.translate(120, 180); g.rotate(-1.2 + i * 0.3); line(0, 0, 0, -190, '#5E4630', 9); for (let j = 1; j < 5; j++) { const q = -190 * j / 5, sd = j % 2 ? 1 : -1; line(0, q, sd * 24, q - 16, '#5E4630', 4); ell(sd * 28, q - 22, 12, 8, sd * 0.4); paint('#7E8A5C', SC.line, 2); } g.restore(); } }
const EP = {
  keys: ['rope', 'track', 'hill', 'stick'],
  word: { rope: 'حَبْلٌ', track: 'أَثَرٌ', hill: 'تَلٌّ', stick: 'عَصًا', saeed: 'سَعِيد', mazin: 'مَازِن' },
  whoKeys: ['saeed', 'mazin'],
  whoBubble: 'Listen! Was it Saeed or Mazin?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Rope, track, hill or stick?',
  label: k => ({ rope: 'a rope', track: 'a track', hill: 'a hill', stick: 'a stick', saeed: 'Saeed', mazin: 'Mazin', o1: 'The boys laugh at Mazin', o2: 'Mazin finds the track', o3: 'They free Badr from the thorns', l_ok: 'Everyone has something beautiful.', l_laugh: 'Laugh at people who are slow.', l_alone: 'Leave your friend sitting alone.' })[k],
  who: [
    { k: 's_what', who: 'saeed', ar: 'مَاذَا تَرَى يَا مَازِنُ؟', en: 'What do you see, Mazin?' },
    { k: 's_help', who: 'saeed', ar: 'سَاعِدْنَا يَا مَازِنُ، مِنْ فَضْلِكَ!', en: 'Help us, Mazin, please!' },
    { k: 's_hand', who: 'saeed', ar: 'أَمْسِكْ يَدِي يَا مَازِنُ. سَنَصْعَدُ مَعًا.', en: "Hold my hand, Mazin. We'll climb together." },
    { k: 'm_track', who: 'mazin', ar: 'هَذَا أَثَرُ جَمَلٍ صَغِيرٍ.', en: 'This is the track of a little camel.' },
    { k: 'm_slow', who: 'mazin', ar: 'أَنَا أَمْشِي بِبُطْءٍ، فَأَرَى الْأَرْضَ جَيِّدًا.', en: 'I walk slowly, so I see the ground well.' },
    { k: 'm_grand', who: 'mazin', ar: 'عَلَّمَنِي جَدِّي قِرَاءَةَ الْآثَارِ.', en: 'My grandfather taught me to read tracks.' },
  ],
  order: [{ k: 'o1', n: 1, label: 'The boys laugh at Mazin' }, { k: 'o2', n: 2, label: 'Mazin finds the track' }, { k: 'o3', n: 3, label: 'They free Badr from the thorns' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    const boy = (x, y, s, o) => drawChild(Object.assign({ t: 0.4, x, y, s, blink: 0, armL: 0.14, armR: 0.14 }, o));
    if (k === 'rope') { plain(); g.save(); g.translate(0, -90); g.scale(3.4, 3.4); propRope(); g.restore(); }
    if (k === 'track') { plain(); ell(0, 40, 250, 130); paint('#EBD3A4', null); for (let i = 0; i < 6; i++) camelPrint(-190 + i * 76, 40 + (i % 2 ? 26 : -26), 2.0, 1); }
    if (k === 'hill') { desert(); hillPic(); }
    if (k === 'stick') { plain(); g.save(); g.rotate(0.5); line(0, -170, 0, 170, SC.line, 30); line(0, -170, 0, 170, '#9A6A42', 20); circ(0, -174, 22); paint('#7A5034', SC.line, 5); g.restore(); }
    if (k === 'saeed') { desert(); boy(0, 470, 1.3, { mouth: 0.3, lookX: 0.2 }); }
    if (k === 'mazin') { desert(); boy(0, 470, 1.3, { pal: MAZIN, mouth: 0.3, lookX: -0.2 }); }
    if (k === 'o1') { desert(); boy(-160, 215, 0.56, { smile: 1, lookX: 0.8 }); boy(-20, 215, 0.56, { pal: KHALID, smile: 1, lookX: 0.8, armR: -1.5 }); boy(170, 215, 0.56, { pal: MAZIN, brow: -0.8, smile: 0.15, lookY: 0.6, armL: 0.2, propL: propStick }); }
    if (k === 'o2') { desert(); for (let i = 0; i < 6; i++) camelPrint(-40 + i * 56, 190 + (i % 2 ? 12 : -12), 1.3, 1); boy(-170, 180, 0.56, { pal: MAZIN, lookX: 0.8, lookY: 0.8, armR: -0.9, armL: 0.2, propL: propStick, brow: 0.5 }); boy(30, 170, 0.5, { lookX: -0.4, lookY: 0.6, brow: 0.8 }); }
    if (k === 'o3' || k === 'l_ok') { desert(1); if (k === 'o3') thorns(); boy(-190, 215, 0.5, { pal: MAZIN, smile: 1, lookX: 0.6, armL: 0.2, propL: propStick }); boy(-40, 215, 0.5, { smile: 1, lookX: 0.7, armR: -0.7 }); babyCamel(150, 215, 0.56, 0.4, {}); }
    if (k === 'l_laugh') { desert(); boy(-90, 215, 0.6, { pal: KHALID, smile: 1, lookX: 0.8, armR: -1.5 }); boy(120, 215, 0.56, { pal: MAZIN, brow: -0.8, smile: 0.15, lookY: 0.6, armL: 0.2, propL: propStick }); bigX(); }
    if (k === 'l_alone') { desert(); boy(60, 215, 0.6, { pal: MAZIN, brow: -0.8, smile: 0.15, lookY: 0.6, armL: 0.2, propL: propStick }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Saeed learn?', ar: 'كُلُّ إِنْسَانٍ عِنْدَهُ شَيْءٌ جَمِيلٌ.', opts: [{ k: 'l_ok', ok: true, label: 'Everyone has something beautiful.' }, { k: 'l_laugh', ok: false, label: 'Laugh at people who are slow.' }, { k: 'l_alone', ok: false, label: 'Leave your friend sitting alone.' }] },
};
