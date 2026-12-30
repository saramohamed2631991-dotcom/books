function fishPile(x, y, t) { for (let i = 0; i < 9; i++) fish(x - 120 + (i % 5) * 60 + (i > 4 ? 30 : 0), y - (i > 4 ? 36 : 0), 0.6, FISHC[i % 5], i % 2 ? 1 : -1, 0); }
function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function seaSky(dusk) { const d = dusk || 0, gr = g.createLinearGradient(0, -230, 0, 40); gr.addColorStop(0, d ? '#9FA3C6' : '#CFE6EC'); gr.addColorStop(1, d ? '#F0C29A' : '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 280); circ(d ? 150 : 180, d ? 20 : -160, 34); paint(d ? '#F7C27E' : '#FFF0C8', null); const sg = g.createLinearGradient(0, 40, 0, 230); sg.addColorStop(0, d ? '#C9A08E' : '#9CC3C4'); sg.addColorStop(1, d ? '#8E8296' : '#6B97A0'); g.fillStyle = sg; g.fillRect(-270, 40, 540, 200); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = -250 + k * 100 + (r % 2) * 50, y = 80 + r * 50; g.beginPath(); g.moveTo(x - 26, y); g.quadraticCurveTo(x, y - 8, x + 26, y); paint(null, '#E8F2EE', 3); } }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
function boatScene(o) { const by = 150, s = 0.6; boatBack(0, by, s, 0.4, 0); drawAdult(Object.assign({ t: 0.4, x: -80, y: by + 14, s: 0.5, kind: 'yaqub', blink: 0, lookX: 0.6, armL: 0.12, armR: 0.12 }, o.u || {})); drawChild(Object.assign({ t: 1.1, x: 85, y: by + 14, s: 0.52, blink: 0, lookX: -0.4, armL: 0.12, armR: 0.18 }, o.s || {})); boatFront(0, by, s, 0.4, 0); }
const EP = {
  keys: ['sea', 'boat', 'net', 'fish'],
  word: { sea: 'بَحْرٌ', boat: 'قَارِبٌ', net: 'شَبَكَةٌ', fish: 'سَمَكَةٌ', saeed: 'سَعِيد', yaqub: 'الْعَمُّ يَعْقُوب' },
  whoKeys: ['saeed', 'yaqub'],
  whoBubble: 'Listen! Was it Saeed or Uncle Yaqub?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Sea, boat, net or fish?',
  label: k => ({ sea: 'the sea', boat: 'a boat', net: 'a net', fish: 'a fish', saeed: 'Saeed', yaqub: 'Uncle Yaqub', o1: 'The net comes up empty', o2: 'Saeed waits in the hot sun', o3: 'At sunset, lots of fish!', l_ok: 'Be patient and keep trying.', l_quit: 'Give up when it is hard.', l_angry: 'Get cross and stop.' })[k],
  who: [
    { k: 's_empty', who: 'saeed', ar: 'الشَّبَكَةُ فَارِغَةٌ! لَا يُوجَدُ سَمَكٌ.', en: 'The net is empty! There are no fish.' },
    { k: 's_tired', who: 'saeed', ar: 'أَنَا تَعِبٌ يَا عَمِّي. لِنَعُدْ إِلَى الْبَيْتِ.', en: "I'm tired, uncle. Let's go home." },
    { k: 's_heavy', who: 'saeed', ar: 'الشَّبَكَةُ ثَقِيلَةٌ! سَاعِدْنِي يَا عَمِّي!', en: 'The net is heavy! Help me, uncle!' },
    { k: 'u_throw', who: 'yaqub', ar: 'ارْمِ الشَّبَكَةَ فِي الْبَحْرِ هَكَذَا.', en: 'Throw the net into the sea like this.' },
    { k: 'u_patient', who: 'yaqub', ar: 'اصْبِرْ يَا بُنَيَّ. السَّمَكُ لَا يَأْتِي بِسُرْعَةٍ.', en: "Be patient, my son. Fish don't come quickly." },
    { k: 'u_sun', who: 'yaqub', ar: 'حَتَّى تَقْتَرِبَ الشَّمْسُ مِنَ الْبَحْرِ.', en: 'Until the sun comes close to the sea.' },
  ],
  order: [{ k: 'o1', n: 1, label: 'The net comes up empty' }, { k: 'o2', n: 2, label: 'Saeed waits in the hot sun' }, { k: 'o3', n: 3, label: 'At sunset, lots of fish!' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'sea') { seaSky(); dhow(-90, 52, 0.35, 0); seagull(80, -100, 0.5, 0.3, 0); }
    if (k === 'boat') { seaSky(); boatBack(0, 120, 0.7, 0, 0); boatFront(0, 120, 0.7, 0, 0); }
    if (k === 'net') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, -150); propNet(0, 2.2, 0); g.restore(); }
    if (k === 'fish') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); fish(0, 0, 2.8, '#7FA3B0', 1, 0); }
    if (k === 'saeed') { seaSky(); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'yaqub') { seaSky(); drawAdult({ t: 0.4, x: 0, y: 640, s: 1.12, kind: 'yaqub', mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.15, armR: 0.12 }); }
    if (k === 'o1') { seaSky(); boatScene({ s: { armR: -1.7, brow: -0.6, smile: 0.2, lookY: 0.5, propR: () => propNet(0, 0.7, 0, 1) } }); }
    if (k === 'o2') { seaSky(); g.save(); g.globalAlpha = 0.5; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; line(180 + Math.cos(a) * 48, -160 + Math.sin(a) * 48, 180 + Math.cos(a) * 70, -160 + Math.sin(a) * 70, '#FFD27A', 5); } g.restore(); boatScene({ s: { armL: -2.5, brow: -0.6, smile: 0.3 }, u: { propL: () => propNet(0, 0.55, 0), armL: -0.2 } }); }
    if (k === 'o3' || k === 'l_ok') { seaSky(1); boatScene({ s: { armL: -2.3, armR: -2.3, brow: 0.8 }, u: { armL: -2.4, armR: -2.4, brow: 0.8 } }); fishPile(0, 70, 0); }
    if (k === 'l_quit') { seaSky(); boatBack(-130, 150, 0.45, 0, 0); boatFront(-130, 150, 0.45, 0, 0); drawChild({ t: 1.1, x: 120, y: 200, s: 0.6, blink: 0, lookX: 0.8, armL: 0.12, armR: 0.18, brow: -0.6, smile: 0.1, walk: 1 }); bigX(); }
    if (k === 'l_angry') { seaSky(); g.save(); g.translate(-120, 40); propNet(0, 1.0, 0); g.restore(); drawChild({ t: 1.1, x: 90, y: 200, s: 0.62, blink: 0, lookX: -0.6, armL: -2.6, armR: -2.6, brow: -1, smile: 0 }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Saeed learn?', ar: 'مَنْ يَصْبِرْ يَفُزْ.', opts: [{ k: 'l_ok', ok: true, label: 'Be patient and keep trying.' }, { k: 'l_quit', ok: false, label: 'Give up when it is hard.' }, { k: 'l_angry', ok: false, label: 'Get cross and stop.' }] },
};
