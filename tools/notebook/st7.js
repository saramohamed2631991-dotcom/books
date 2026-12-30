function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function desert(st) { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, st ? '#D9A85A' : '#BFDCE6'); gr.addColorStop(1, st ? '#EBC47E' : '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); if (!st) { circ(-170, -150, 34); paint('#FFF0C8', null); } g.fillStyle = st ? '#D8AE70' : '#EBD3A4'; g.fillRect(-270, 120, 540, 120); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
function streaks(n) { for (let i = 0; i < n; i++) { const R = rng(i + 21), x = -270 + R() * 540, y = -210 + R() * 400, l = 40 + R() * 90; g.save(); g.globalAlpha = 0.3 + R() * 0.5; line(x, y, x + l, y - 4, i % 3 ? '#F2DCAA' : '#C9A060', 3 + R() * 3); g.restore(); } }
function caveBg() { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#5B4238'); gr.addColorStop(1, '#8A6A4C'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); g.fillStyle = '#C8A674'; g.fillRect(-270, 120, 540, 120); }
function cavePic() { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); ell(0, 190, 260, 20); paint('rgba(160,130,90,0.3)', null); g.beginPath(); g.moveTo(-250, 190); g.quadraticCurveTo(-240, -60, -120, -130); g.quadraticCurveTo(10, -190, 140, -120); g.quadraticCurveTo(250, -50, 250, 190); g.closePath(); paint('#BE9A6E', SC.line, 6); g.beginPath(); g.moveTo(-96, 190); g.lineTo(-104, 40); g.quadraticCurveTo(0, -90, 104, 40); g.lineTo(96, 190); g.closePath(); paint('#2F2030', SC.line, 6); }
function sandPic() { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.beginPath(); g.moveTo(-260, 190); g.quadraticCurveTo(-120, -120, 30, -60); g.quadraticCurveTo(170, 10, 260, 190); g.closePath(); paint('#EBD3A4', SC.line, 6); g.beginPath(); g.moveTo(-90, 40); g.quadraticCurveTo(-30, -70, 30, -60); g.quadraticCurveTo(10, 60, 100, 190); g.lineTo(-40, 190); g.closePath(); paint('#D9BA82', null); for (let i = 0; i < 40; i++) { const R = rng(i + 30), a = R(), x = -210 + a * 420, y = 180 - R() * 90 * Math.sin(a * Math.PI); circ(x, y, 2.6); paint('#B08F58', null); } }
const EP = {
  keys: ['cave', 'sand', 'storm', 'caravan'],
  word: { cave: 'كَهْفٌ', sand: 'رَمْلٌ', storm: 'عَاصِفَةٌ', caravan: 'قَافِلَةٌ', saeed: 'سَعِيد', tariq: 'طَارِق' },
  whoKeys: ['saeed', 'tariq'],
  whoBubble: 'Listen! Was it Saeed or Tariq?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Cave, sand, storm or caravan?',
  label: k => ({ cave: 'a cave', sand: 'sand', storm: 'a storm', caravan: 'a caravan', saeed: 'Saeed', tariq: 'Tariq', o1: 'The boys run from the sandstorm', o2: 'They share the bread in the cave', o3: 'Tariq finds his father', l_ok: 'Share what you have, even if it is little.', l_keep: 'Keep all the food for yourself.', l_hide: 'Hide your food from a hungry boy.' })[k],
  who: [
    { k: 's_look2', who: 'saeed', ar: 'لَا تَخَفْ يَا خَالِدُ. سَأَنْظُرُ.', en: "Don't be scared, Khalid. I'll look." },
    { k: 's_hungry', who: 'saeed', ar: 'هَلْ أَنْتَ جَائِعٌ يَا طَارِقُ؟', en: 'Are you hungry, Tariq?' },
    { k: 's_bye', who: 'saeed', ar: 'مَعَ السَّلَامَةِ يَا طَارِقُ!', en: 'Goodbye, Tariq!' },
    { k: 't_salam', who: 'tariq', ar: 'وَعَلَيْكُمُ السَّلَامُ. اسْمِي طَارِقٌ.', en: 'And peace be upon you. My name is Tariq.' },
    { k: 't_bye', who: 'tariq', ar: 'مَعَ السَّلَامَةِ يَا صَدِيقَيَّ!', en: 'Goodbye, my friends!' },
    { k: 't_hungry', who: 'tariq', ar: 'نَعَمْ، أَنَا جَائِعٌ وَعَطْشَانُ جِدًّا.', en: "Yes, I'm very hungry and thirsty." },
  ],
  order: [{ k: 'o1', n: 1, label: 'The boys run from the sandstorm' }, { k: 'o2', n: 2, label: 'They share the bread in the cave' }, { k: 'o3', n: 3, label: 'Tariq finds his father' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'cave') cavePic();
    if (k === 'sand') sandPic();
    if (k === 'storm') { desert(1); palmTree(30, 170, 300, 0.56, 0.4, 0.5, 0.38); streaks(44); }
    if (k === 'caravan') { desert(); camel(170, 150, 0.36, 0.4, { load: 1, flip: -1 }); camel(-10, 170, 0.42, 1, { load: 0, flip: -1 }); camel(-190, 190, 0.36, 1.6, { load: 1, flip: -1 }); }
    if (k === 'saeed') { desert(); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'tariq') { caveBg(); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, pal: TARIQ, mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'o1') { desert(1); drawChild({ t: 0.4, x: -90, y: 210, s: 0.56, pal: KHALID, blink: 0, brow: 1, smile: 0.3, walk: 1, lookX: 0.7, armR: -0.8 }); drawChild({ t: 0.9, x: 100, y: 210, s: 0.56, blink: 0, brow: 1, smile: 0.3, walk: 1, lookX: 0.7, armL: -0.8 }); streaks(36); }
    if (k === 'o2') { caveBg(); drawChild({ t: 0.4, x: -160, y: 240, s: 0.5, pal: KHALID, blink: 0, smile: 1, lookX: 0.6 }); drawChild({ t: 0.6, x: 0, y: 240, s: 0.5, blink: 0, smile: 1, lookY: 0.5 }); drawChild({ t: 0.9, x: 160, y: 240, s: 0.5, pal: TARIQ, blink: 0, smile: 1, lookX: -0.6 }); g.fillStyle = '#CFAE7C'; g.fillRect(-270, 130, 540, 110); rr(-170, 140, 340, 60, 8); paint('#F1E4C8', SC.line, 4); breadPiece(-90, 170, 1, -0.3); breadPiece(0, 166, 1, 0.1); breadPiece(90, 170, 1, 0.4); }
    if (k === 'o3') { desert(); camel(200, 170, 0.36, 0.4, { load: 1, flip: -1 }); drawChild({ t: 0.4, x: -120, y: 210, s: 0.58, pal: TARIQ, blink: 0, smile: 1, brow: 0.8, lookX: 0.8, armL: -2.2, armR: -1.2 }); drawFather({ t: 0.4, x: 50, y: 214, s: 0.5, blink: 0, lookX: -0.7, armL: -1.4, brow: 0.8 }); }
    if (k === 'l_ok') { caveBg(); drawChild({ t: 0.4, x: -100, y: 240, s: 0.54, blink: 0, smile: 1, lookX: 0.7 }); drawChild({ t: 0.9, x: 100, y: 240, s: 0.54, pal: TARIQ, blink: 0, smile: 1, lookX: -0.7 }); g.fillStyle = '#CFAE7C'; g.fillRect(-270, 130, 540, 110); breadPiece(-60, 170, 1.2, -0.3); breadPiece(60, 170, 1.2, 0.3); }
    if (k === 'l_keep') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); breadLoaf(0, 20, 2.6); bigX(); }
    if (k === 'l_hide') { caveBg(); dateBasket(70, 170, 1.1, 1); drawChild({ t: 0.4, x: -110, y: 210, s: 0.56, blink: 0, brow: -0.4, smile: 0.2, lookX: 0.7 }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Saeed teach us?', ar: 'الطَّعَامُ الْقَلِيلُ يَكْفِي إِذَا تَقَاسَمْنَاهُ.', opts: [{ k: 'l_ok', ok: true, label: 'Share what you have, even if it is little.' }, { k: 'l_keep', ok: false, label: 'Keep all the food for yourself.' }, { k: 'l_hide', ok: false, label: 'Hide your food from a hungry boy.' }] },
};
