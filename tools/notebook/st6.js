function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function desert(palm) { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#BFDCE6'); gr.addColorStop(1, '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); circ(-170, -150, 34); paint('#FFF0C8', null); g.fillStyle = '#EBD3A4'; g.fillRect(-270, 150, 540, 90); line(-270, 150, 270, 150, 'rgba(150,110,70,0.3)', 4); if (palm) palmTree(palm, 160, 420, 0.55, 0.4, 1, 0.1); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
function bushG(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (const [dx, dy, r] of [[-90, -40, 62], [-30, -86, 74], [50, -70, 70], [104, -34, 54], [0, -30, 70]]) { circ(dx, dy, r); paint('#7E9A5C', SC.line, 5); } rr(-150, -16, 300, 20, 8); paint('#7E9A5C', null); g.restore(); }
function wheelG(x, y, s, jugP) { g.save(); g.translate(x, y); g.scale(s, s); for (const k of [-1, 1]) line(k * 50, -176, k * 70, 0, SC.line, 14), line(k * 50, -176, k * 70, 0, '#8A6240', 8); ell(0, -188, 96, 22); paint('#9C7048', SC.line, 5); ell(0, -196, 96, 22); paint('#B88454', SC.line, 5); if (jugP) { g.save(); g.translate(0, -280); propJugNew(0, 1, 0, 1.05); g.restore(); } else { ell(0, -230, 64, 40); paint('#A8673F', SC.line, 4); } g.restore(); }
const EP = {
  keys: ['jug', 'well', 'clay', 'friend'],
  word: { jug: 'جَرَّةٌ', well: 'بِئْرٌ', clay: 'طِينٌ', friend: 'صَدِيقٌ', saeed: 'سَعِيد', khalid: 'خَالِد' },
  whoKeys: ['saeed', 'khalid'],
  whoBubble: 'Listen! Was it Saeed or Khalid?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Jug, well, clay or friend?',
  label: k => ({ jug: 'a jug', well: 'a well', clay: 'clay', friend: 'a friend', saeed: 'Saeed', khalid: 'Khalid', o1: 'The jug falls and breaks', o2: 'Khalid says sorry to Saeed', o3: 'They make a new jug from clay', l_ok: 'Say sorry, and forgive your friends.', l_hide: 'Hide when you make a mistake.', l_angry: 'Stay angry with your friend.' })[k],
  who: [
    { k: 's_full', who: 'saeed', ar: 'امْتَلَأَتِ الْجَرَّةُ. سَأَمْشِي الْآنَ بِبُطْءٍ.', en: "The jug is full. Now I'll walk slowly." },
    { k: 's_careful', who: 'saeed', ar: 'لَا يَا خَالِدُ، انْتَبِهْ!', en: 'No, Khalid, be careful!' },
    { k: 's_forgive', who: 'saeed', ar: 'سَامَحْتُكَ يَا خَالِدُ.', en: 'I forgive you, Khalid.' },
    { k: 'k_race', who: 'khalid', ar: 'صَبَاحُ النُّورِ يَا سَعِيدُ! هَيَّا نَتَسَابَقْ!', en: "Good morning, Saeed! Let's race!" },
    { k: 'k_sorry', who: 'khalid', ar: 'أَنَا آسِفٌ يَا سَعِيدُ. أَنَا كَسَرْتُ جَرَّتَكَ.', en: "I'm sorry, Saeed. I broke your jug." },
    { k: 'k_come', who: 'khalid', ar: 'تَعَالَ مَعِي إِلَى دُكَّانِ الْفَخَّارِيِّ.', en: "Come with me to the potter's shop." },
  ],
  order: [{ k: 'o1', n: 1, label: 'The jug falls and breaks' }, { k: 'o2', n: 2, label: 'Khalid says sorry to Saeed' }, { k: 'o3', n: 3, label: 'They make a new jug from clay' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'jug') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); ell(0, 190, 180, 20); paint('rgba(160,130,90,0.3)', null); g.save(); g.translate(0, -110); propJugNew(0, 0, 0, 3.0); g.restore(); }
    if (k === 'well') { desert(200); g.save(); g.translate(-20, 190); g.scale(1.6, 1.6); well(0, 0); g.restore(); }
    if (k === 'clay') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(-10, 20); clayPile(1.05); g.restore(); }
    if (k === 'friend') { desert(); drawChild({ t: 0.4, x: -100, y: 220, s: 0.66, blink: 0, smile: 1, lookX: 0.5, armL: 0.12, armR: -1.2 }); drawChild({ t: 0.9, x: 100, y: 220, s: 0.66, pal: KHALID, blink: 0, smile: 1, lookX: -0.5, armL: -1.2, armR: 0.12 }); heart(0, -200, 50); paint('#E8A0A0', SC.line, 3); }
    if (k === 'saeed') { desert(-200); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'khalid') { desert(200); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, pal: KHALID, mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'o1') { desert(); jugShards(-120, 190, 1, 1.1); drawChild({ t: 0.4, x: 120, y: 210, s: 0.6, blink: 0, brow: 1, smile: 0.2, lookX: -0.8, lookY: 0.5, armL: -1.4, armR: -1.1 }); }
    if (k === 'o2') { desert(-210); jugShards(20, 200, 1, 0.8); drawChild({ t: 0.9, x: -120, y: 210, s: 0.6, pal: KHALID, blink: 0, brow: -0.5, smile: 0.4, lookX: 0.8, lookY: 0.3, armR: -0.6, headTilt: 0.08 }); drawChild({ t: 0.4, x: 130, y: 210, s: 0.6, blink: 0, brow: 0.5, smile: 1, lookX: -0.8, armL: -1.0 }); }
    if (k === 'o3') { desert(); wheelG(30, 200, 0.62, 1); drawChild({ t: 0.9, x: -150, y: 210, s: 0.56, pal: KHALID, blink: 0, brow: 0.5, lookX: 0.7, lookY: 0.6, armR: -0.95 }); drawAdult({ t: 0.4, x: 190, y: 210, s: 0.44, kind: 'nabil', blink: 0, lookX: -0.7, lookY: 0.5, armL: -0.75, armR: 0.14, brow: 0.4 }); }
    if (k === 'l_ok') { desert(); drawChild({ t: 0.4, x: 85, y: 220, s: 0.64, blink: 0, smile: 1, brow: 0.5, lookX: -0.6, armL: -1.25 }); drawChild({ t: 0.9, x: -85, y: 220, s: 0.64, pal: KHALID, blink: 0, smile: 1, brow: 0.6, lookX: 0.6, armR: -1.25 }); for (let i = 0; i < 3; i++) { heart(-36 + i * 36, -190 - (i % 2) * 18, 26); paint('#E8A0A0', SC.line, 3); } }
    if (k === 'l_hide') { desert(160); jugShards(130, 200, 1, 0.8); g.save(); g.beginPath(); g.rect(-270, -230, 540, 395); g.clip(); drawChild({ t: 0.9, x: -80, y: 290, s: 0.6, pal: KHALID, blink: 0, brow: 0.7, smile: 0.4, lookX: 0.9 }); g.restore(); bushG(-80, 210, 0.75); bigX(); }
    if (k === 'l_angry') { desert(); drawChild({ t: 0.4, x: 110, y: 210, s: 0.6, blink: 0, brow: -0.9, smile: 0, lookX: 1, armL: 0.3, armR: 0.3, headTilt: -0.12 }); drawChild({ t: 0.9, x: -120, y: 210, s: 0.6, pal: KHALID, blink: 0, brow: -0.5, smile: 0.3, lookX: 0.8, armR: -0.6 }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Nabil the potter teach us?', ar: 'الصَّدِيقُ الطَّيِّبُ يَعْتَذِرُ إِذَا أَخْطَأَ، وَيُسَامِحُ صَدِيقَهُ.', opts: [{ k: 'l_ok', ok: true, label: 'Say sorry, and forgive your friends.' }, { k: 'l_hide', ok: false, label: 'Hide when you make a mistake.' }, { k: 'l_angry', ok: false, label: 'Stay angry with your friend.' }] },
};
