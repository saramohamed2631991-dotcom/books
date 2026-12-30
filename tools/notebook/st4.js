function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function meadow(dusk) { const d = dusk || 0, gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, d ? '#9FA3C6' : '#CFE6EC'); gr.addColorStop(0.7, d ? '#F0C29A' : '#F6E6C8'); gr.addColorStop(1, d ? '#F0C29A' : '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); circ(190, -160, 34); paint(d ? '#F7C27E' : '#FFF0C8', null); g.beginPath(); g.moveTo(-280, 60); g.lineTo(-150, -60); g.lineTo(-60, 0); g.lineTo(60, -110); g.lineTo(200, 20); g.lineTo(290, -20); g.lineTo(290, 240); g.lineTo(-280, 240); g.closePath(); paint(d ? '#B8A08A' : '#B7C4C8', null); g.fillStyle = d ? '#B49C82' : '#B5C38C'; g.fillRect(-270, 140, 540, 100); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
function smallFlock(x, y, n, s) { for (let i = 0; i < n; i++) sheep(x + (i % 3) * 90 * s * 1.6 - 60, y + (i > 2 ? 14 : 0), s, 0.5 + i, { flip: i % 2 ? -1 : 1, graze: i % 2 ? 0.8 : 0, look: 0.3 }); }
const EP = {
  keys: ['mountain', 'sheep', 'tree', 'grass'],
  word: { mountain: 'جَبَلٌ', sheep: 'خَرُوفٌ', tree: 'شَجَرَةٌ', grass: 'عُشْبٌ', saeed: 'سَعِيد', ibrahim: 'الْعَمُّ إِبْرَاهِيم' },
  whoKeys: ['saeed', 'ibrahim'],
  whoBubble: 'Listen! Was it Saeed or Uncle Ibrahim?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Mountain, sheep, tree or grass?',
  label: k => ({ mountain: 'a mountain', sheep: 'a sheep', tree: 'a tree', grass: 'grass', saeed: 'Saeed', ibrahim: 'Uncle Ibrahim', o1: 'Saeed promises to watch the sheep', o2: 'Saeed finds the little lamb', o3: 'Uncle Ibrahim gives Saeed the lamb', l_ok: 'Always keep your promise.', l_play: 'Leave the sheep and go and play.', l_forget: 'Forget what you promised.' })[k],
  who: [
    { k: 's_promise', who: 'saeed', ar: 'نَعَمْ يَا عَمِّي، أَعِدُكَ! لَنْ أَتْرُكَ الْغَنَمَ.', en: "Yes, uncle, I promise! I won't leave the sheep." },
    { k: 's_cant', who: 'saeed', ar: 'لَا أَسْتَطِيعُ يَا أَصْدِقَائِي. وَعَدْتُ الْعَمَّ إِبْرَاهِيمَ.', en: "I can't, my friends. I made a promise to Uncle Ibrahim." },
    { k: 's_where', who: 'saeed', ar: 'أَيْنَ الْخَرُوفُ الصَّغِيرُ؟', en: 'Where is the little lamb?' },
    { k: 'u_village', who: 'ibrahim', ar: 'يَجِبُ أَنْ أَنْزِلَ إِلَى الْقَرْيَةِ. هَلْ تَحْرُسُ الْغَنَمَ حَتَّى أَعُودَ؟', en: 'I must go down to the village. Will you watch the sheep until I come back?' },
    { k: 'u_boys', who: 'ibrahim', ar: 'الْأَوْلَادُ يَلْعَبُونَ عِنْدَ النَّهْرِ. لِمَاذَا لَمْ تَذْهَبْ مَعَهُمْ؟', en: "The boys are playing by the river. Why didn't you go with them?" },
    { k: 'u_gift', who: 'ibrahim', ar: 'هَذَا الْخَرُوفُ الصَّغِيرُ هَدِيَّةٌ لَكَ.', en: 'This little lamb is a gift for you.' },
  ],
  order: [{ k: 'o1', n: 1, label: 'Saeed promises to watch the sheep' }, { k: 'o2', n: 2, label: 'Saeed finds the little lamb' }, { k: 'o3', n: 3, label: 'Uncle Ibrahim gives Saeed the lamb' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'mountain') { meadow(); g.beginPath(); g.moveTo(-260, 160); g.lineTo(-80, -120); g.lineTo(0, -60); g.lineTo(80, -170); g.lineTo(270, 160); g.closePath(); paint('#9FB07C', SC.line, 5); g.beginPath(); g.moveTo(80, -170); g.lineTo(40, -118); g.lineTo(64, -108); g.lineTo(84, -126); g.lineTo(106, -112); g.lineTo(118, -128); g.closePath(); paint('#F4F1EA', SC.line, 3); }
    if (k === 'sheep') { meadow(); sheep(-10, 190, 1.2, 0.4, { look: 0.3 }); }
    if (k === 'tree') { meadow(); bigTree(0, 200, 0.62, 0.4); }
    if (k === 'grass') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); ell(0, 110, 230, 34); paint('#B5C38C', SC.line, 4); for (let i = 0; i < 24; i++) { const x = -210 + i * 18.4, h = 130 + ((i * 37) % 5) * 20, lean = Math.sin(i * 1.7) * 30; g.beginPath(); g.moveTo(x - 11, 112); g.quadraticCurveTo(x + lean * 0.3, 112 - h * 0.6, x + lean, 112 - h); g.quadraticCurveTo(x + lean * 0.2 + 4, 112 - h * 0.5, x + 11, 112); g.closePath(); paint(i % 3 ? '#9DB879' : '#86A363', '#5E7A44', 2.5); } }
    if (k === 'saeed') { meadow(); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'ibrahim') { meadow(); drawAdult({ t: 0.4, x: 0, y: 640, s: 1.12, kind: 'ibrahim', mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.15, armR: 0.12 }); }
    if (k === 'o1') { meadow(); smallFlock(150, 196, 3, 0.3); drawChild({ t: 1.1, x: -150, y: 196, s: 0.6, blink: 0, lookX: 0.7, armR: -2.5, brow: 0.6 }); drawAdult({ t: 0.4, x: 40, y: 196, s: 0.52, kind: 'ibrahim', blink: 0, lookX: -0.6, armL: 0.14, armR: 0.25, propR: () => propCrook(0.9), brow: 0.5 }); }
    if (k === 'o2') { meadow(); rock(150, 196, 70, 52, 5); sheep(40, 200, 0.42, 0.5, { lamb: 1, flip: -1, look: 0.3 }); drawChild({ t: 1.1, x: -120, y: 196, s: 0.62, blink: 0, lookX: 0.8, lookY: 0.5, armR: -1.1, armL: -0.6, brow: 0.5 }); }
    if (k === 'o3' || k === 'l_ok') { meadow(1); drawAdult({ t: 0.4, x: -120, y: 196, s: 0.52, kind: 'ibrahim', blink: 0, lookX: 0.7, armL: 0.14, armR: -1.0, propR: () => propCrook(0.9), brow: 0.5 }); drawChild({ t: 1.1, x: 110, y: 196, s: 0.62, blink: 0, lookX: -0.5, lookY: 0.4, armR: -0.32, armL: -0.32, propR: () => propLamb(1.1, -100, 70, 0.6) }); for (let i = 0; i < 3; i++) { heart(150 + i * 36, -150 - i * 30, 24); paint('#E8A0A0', SC.line, 3); } }
    if (k === 'l_play') { meadow(); smallFlock(-60, 196, 5, 0.32); g.save(); g.globalAlpha = 0.9; drawChild({ t: 1.1, x: 200, y: 200, s: 0.5, blink: 0, lookX: 0.8, walk: 1, thobe: '#F1E4C8' }); g.restore(); bigX(); }
    if (k === 'l_forget') { meadow(); drawAdult({ t: 0.4, x: -100, y: 196, s: 0.52, kind: 'ibrahim', blink: 0, lookX: 0.6, armL: 0.14, armR: 0.25, propR: () => propCrook(0.9), brow: -0.6, smile: 0 }); drawChild({ t: 1.1, x: 130, y: 196, s: 0.6, blink: 0, lookX: 0.9, lookY: -0.5, armL: 0.12, armR: 0.18, brow: 0.2, smile: 0.5 }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Saeed teach us?', ar: 'الْوَلَدُ الطَّيِّبُ يَفِي بِوَعْدِهِ.', opts: [{ k: 'l_ok', ok: true, label: 'Always keep your promise.' }, { k: 'l_play', ok: false, label: 'Leave the sheep and go and play.' }, { k: 'l_forget', ok: false, label: 'Forget what you promised.' }] },
};
