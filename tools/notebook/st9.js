function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function plain() { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); }
function orchard() { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#BFDCE6'); gr.addColorStop(1, '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); circ(-180, -150, 34); paint('#FFF0C8', null); g.fillStyle = '#E6D3A6'; g.fillRect(-270, 140, 540, 100); }
function court() { g.fillStyle = '#DCC096'; g.fillRect(-270, -230, 540, 380); for (let x = -270; x < 270; x += 40) { poly([x + 4, -170, x + 20, -190, x + 36, -170]); paint('#DCC096', SC.line, 3); } g.fillStyle = '#BFDCE6'; g.fillRect(-270, -230, 540, 52); g.fillStyle = '#E9D6AE'; g.fillRect(-270, 150, 540, 90); }
function hilltop() { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#BFDCE6'); gr.addColorStop(1, '#F3E3C3'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); g.beginPath(); g.moveTo(-270, 240); g.lineTo(-270, 180); g.quadraticCurveTo(0, 120, 270, 180); g.lineTo(270, 240); g.closePath(); paint('#B9BC7C', SC.line, 5); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
const EP = {
  keys: ['pigeon', 'wing', 'wheat', 'nest'],
  word: { pigeon: 'حَمَامَةٌ', wing: 'جَنَاحٌ', wheat: 'قَمْحٌ', nest: 'عُشٌّ', saeed: 'سَعِيد', bilal: 'بِلَال' },
  whoKeys: ['saeed', 'bilal'],
  whoBubble: 'Listen! Was it Saeed or Bilal?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Pigeon, wing, wheat or nest?',
  label: k => ({ pigeon: 'a pigeon', wing: 'a wing', wheat: 'wheat', nest: 'a nest', saeed: 'Saeed', bilal: 'Bilal', o1: 'Bilal throws a stone at the pigeons', o2: "Saeed's mom wraps the hurt wing", o3: 'Zahra flies from the hill', l_ok: 'Be kind to animals, big and small.', l_throw: 'Throw stones at birds for fun.', l_leave: 'Leave a hurt bird alone.' })[k],
  who: [
    { k: 's_stop', who: 'saeed', ar: 'لَا يَا بِلَالُ! تَوَقَّفْ، مِنْ فَضْلِكَ!', en: 'No, Bilal! Stop, please!' },
    { k: 's_pain', who: 'saeed', ar: 'الْحَمَامَةُ تَتَأَلَّمُ مِثْلَنَا يَا بِلَالُ.', en: 'The pigeon feels pain just like us, Bilal.' },
    { k: 's_hand', who: 'saeed', ar: 'نَعَمْ. ضَعِ الْحَبَّ فِي يَدِكَ، وَلَا تَتَحَرَّكْ.', en: "Yes. Put the seeds in your hand, and don't move." },
    { k: 'b_throw', who: 'bilal', ar: 'سَأَرْمِي الْحَمَامَ بِالْحِجَارَةِ! هَذِهِ لُعْبَةٌ مُمْتِعَةٌ.', en: "I'll throw stones at the pigeons! It's a fun game." },
    { k: 'b_sorry', who: 'bilal', ar: 'أَنَا آسِفٌ. لَنْ أَرْمِيَ الطُّيُورَ بَعْدَ الْيَوْمِ أَبَدًا.', en: 'I\'m sorry. I will never throw stones at birds again.' },
    { k: 'b_eats', who: 'bilal', ar: 'إِنَّهَا تَأْكُلُ مِنْ يَدِي!', en: "She's eating from my hand!" },
  ],
  order: [{ k: 'o1', n: 1, label: 'Bilal throws a stone at the pigeons' }, { k: 'o2', n: 2, label: "Saeed's mom wraps the hurt wing" }, { k: 'o3', n: 3, label: 'Zahra flies from the hill' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    const boy = (x, y, s, o) => drawChild(Object.assign({ t: 0.4, x, y, s, blink: 0, armL: 0.14, armR: 0.14 }, o));
    if (k === 'pigeon') { plain(); pigeon(10, 130, 2.4, 0.3, { mode: 'perch', look: 0.5 }); }
    if (k === 'wing') { plain(); g.save(); g.translate(0, 30); g.scale(1.1, 1.1); g.rotate(-0.35); g.beginPath(); g.moveTo(-200, 40); g.quadraticCurveTo(-120, -150, 150, -120); g.quadraticCurveTo(230, -110, 220, -70); g.quadraticCurveTo(120, -40, 160, 10); g.quadraticCurveTo(60, 20, 100, 70); g.quadraticCurveTo(-40, 80, -200, 40); g.closePath(); paint('#F8F6F0', SC.line, 7); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-160 + i * 30, 30 - i * 30); g.quadraticCurveTo(-20 + i * 40, -40 - i * 18, 140 - i * 10, -90 + i * 50); paint(null, '#DDD8CE', 5); } g.restore(); }
    if (k === 'wheat') { plain(); for (const [dx, r] of [[-80, -0.2], [0, 0], [80, 0.2]]) { g.save(); g.translate(dx, 190); g.rotate(r); line(0, 0, 0, -260, '#B8934E', 9); for (let j = 0; j < 7; j++) for (const s of [-1, 1]) { ell(s * 17, -170 - j * 24, 12, 22, s * 0.5); paint('#E2B65E', SC.line, 3); } ell(0, -340, 10, 20); paint('#E2B65E', SC.line, 3); g.restore(); } }
    if (k === 'nest') { plain(); g.save(); g.scale(2.3, 2.3); nestBack(0, 20); for (const dx of [-26, 4, 30]) { ell(dx, 16, 16, 20); paint('#F6F1E6', SC.line, 3); } nestFront(0, 20); g.restore(); }
    if (k === 'saeed') { orchard(); boy(0, 470, 1.3, { mouth: 0.3, lookX: 0.2 }); }
    if (k === 'bilal') { orchard(); boy(0, 470, 1.3, { pal: BILAL, mouth: 0.3, lookX: -0.2 }); }
    if (k === 'o1') { orchard(); g.save(); g.translate(-60, 190); g.scale(0.36, 0.36); figTree(0, 0, 1, 0.3, 1); g.restore(); pigeon(-100, -40, 0.4, 0.2, { mode: 'fly', flip: -1 }); pigeon(-10, -70, 0.36, 0.5, { mode: 'fly', flip: -1, grey: true }); boy(170, 215, 0.55, { pal: BILAL, armR: -2.4, lookY: -0.7, lookX: -0.7, smile: 1, propR: propSling }); }
    if (k === 'o2') { court(); rr(-120, 130, 240, 18, 6); paint('#8A6240', SC.line, 4); pigeon(-10, 132, 0.8, 0.2, { mode: 'sit', flip: -1, bandage: 1 }); drawFamily({ t: 0.4, x: -170, y: 225, s: 0.48, kind: 'mom', blink: 0, lookX: 0.8, lookY: 0.6, armR: -0.9, armL: -0.4, smile: 1 }); boy(170, 225, 0.5, { lookX: -0.8, lookY: 0.5, brow: 0.5 }); }
    if (k === 'o3') { hilltop(); boy(-60, 200, 0.55, { armL: -2.5, armR: -2.5, lookY: -1, lookX: 0.6, smile: 1 }); pigeon(130, -110, 0.75, 0.3, { mode: 'fly' }); }
    if (k === 'l_ok') { court(); rr(-140, 130, 280, 18, 6); paint('#8A6240', SC.line, 4); g.save(); g.scale(0.9, 0.9); nestBack(0, 140); pigeon(0, 142, 0.7, 0.2, { mode: 'sit', flip: -1 }); nestFront(0, 140); g.restore(); boy(-190, 225, 0.5, { smile: 1, lookX: 0.7, lookY: 0.4 }); boy(190, 225, 0.5, { pal: BILAL, smile: 1, lookX: -0.7, lookY: 0.4 }); }
    if (k === 'l_throw') { orchard(); pigeon(-120, -60, 0.45, 0.2, { mode: 'fly', flip: -1 }); boy(80, 215, 0.6, { pal: BILAL, armR: -2.4, lookY: -0.7, lookX: -0.7, smile: 1, propR: propSling }); bigX(); }
    if (k === 'l_leave') { orchard(); pigeon(-90, 170, 0.9, 0.2, { mode: 'hurt', flip: -1 }); boy(130, 215, 0.55, { lookX: 0.8, armL: 0.14 }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Saeed learn?', ar: 'الرَّحْمَةُ بِالْحَيَوَانِ مِنْ أَخْلَاقِنَا.', opts: [{ k: 'l_ok', ok: true, label: 'Be kind to animals, big and small.' }, { k: 'l_throw', ok: false, label: 'Throw stones at birds for fun.' }, { k: 'l_leave', ok: false, label: 'Leave a hurt bird alone.' }] },
};
