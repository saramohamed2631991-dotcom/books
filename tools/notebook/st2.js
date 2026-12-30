function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function daySky() { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#CFE6EC'); gr.addColorStop(0.7, '#F6E6C8'); gr.addColorStop(1, '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); circ(190, -160, 34); paint('#FFF0C8', null); g.fillStyle = '#EBD3A4'; g.fillRect(-270, 140, 540, 100); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
const EP = {
  keys: ['market', 'camel', 'bag', 'bread'],
  word: { market: 'سُوقٌ', camel: 'جَمَلٌ', bag: 'كِيسٌ', bread: 'خُبْزٌ', saeed: 'سَعِيد', hamid: 'الْعَمُّ حَامِد' },
  whoKeys: ['saeed', 'hamid'],
  whoBubble: 'Listen! Was it Saeed or Uncle Hamid?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Market, camel, bag or bread?',
  label: k => ({ market: 'a market', camel: 'a camel', bag: 'a bag', bread: 'bread', saeed: 'Saeed', hamid: 'Uncle Hamid', o1: 'Saeed finds a bag by the camel', o2: 'Saeed gives the bag back', o3: 'Years later: Saeed the merchant', l_ok: 'Always give back what isn\'t yours.', l_keep: 'Keep the things you find.', l_hide: 'Hide the bag and tell nobody.' })[k],
  who: [
    { k: 's_notmine', who: 'saeed', ar: 'لِأَنَّهُ لَيْسَ لِي يَا عَمِّي.', en: "Because it isn't mine, uncle." },
    { k: 's_color', who: 'saeed', ar: 'مَا لَوْنُ كِيسِكَ يَا عَمِّي؟', en: 'What colour is your bag, uncle?' },
    { k: 's_bread', who: 'saeed', ar: 'جِئْتُ أَشْتَرِي خُبْزًا لِأُمِّي.', en: 'I came to buy bread for my mother.' },
    { k: 'u_color', who: 'hamid', ar: 'كِيسِي أَحْمَرُ، وَعَلَيْهِ خَيْطٌ ذَهَبِيٌّ.', en: 'My bag is red, with a golden string.' },
    { k: 'u_why', who: 'hamid', ar: 'لِمَاذَا لَمْ تَأْخُذْهُ لِنَفْسِكَ؟', en: "Why didn't you keep it for yourself?" },
    { k: 'u_gift', who: 'hamid', ar: 'خُذْ هَذَا الْخُبْزَ وَهَذَا التَّمْرَ هَدِيَّةً لَكَ.', en: 'Take this bread and these dates as a gift.' },
  ],
  order: [{ k: 'o1', n: 1, label: 'Saeed finds a bag by the camel' }, { k: 'o2', n: 2, label: 'Saeed gives the bag back' }, { k: 'o3', n: 3, label: 'Years later: Saeed the merchant' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'market') { daySky(); g.save(); g.translate(0, 175); g.scale(0.62, 0.62); stall(-210, 0, 'spice', 0.5); stall(210, 0, 'fruit', 0.5); g.restore(); }
    if (k === 'camel') { daySky(); camel(50, 180, 0.8, 0.5, {}); }
    if (k === 'bag') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, -90); propBag(1, 3.0, 0.5); g.restore(); coin(-150, 150, 22); coin(-100, 166, 22); coin(140, 156, 22); }
    if (k === 'bread') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, -60); propBread(3.0); g.restore(); }
    if (k === 'saeed') { daySky(); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'hamid') { daySky(); drawAdult({ t: 0.4, x: 0, y: 640, s: 1.12, kind: 'hamid', mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.15, armR: 0.12 }); }
    if (k === 'o1') { daySky(); camel(170, 182, 0.42, 0.3, { sit: 1, flip: -1 }); g.save(); g.translate(20, 160); propBag(0, 0.7, 0); g.restore(); drawChild({ t: 1.1, x: -130, y: 186, s: 0.62, blink: 0, lookX: 0.8, lookY: 0.6, brow: 0.8 }); }
    if (k === 'o2') { daySky(); drawChild({ t: 1.1, x: -110, y: 186, s: 0.62, blink: 0, lookX: 0.6, lookY: -0.2, armR: -1.0, propR: () => propBag(0, 0.7, 0) }); drawAdult({ t: 0.4, x: 110, y: 186, s: 0.55, kind: 'hamid', blink: 0, lookX: -0.5, lookY: 0.3, armL: -0.4, brow: 0.6 }); }
    if (k === 'o3') { daySky(); g.save(); g.translate(120, 180); g.scale(0.5, 0.5); stall(0, 0, 'dates', 0.5); g.restore(); drawAdult({ t: 0.4, x: -110, y: 186, s: 0.55, kind: 'grown', blink: 0, lookX: 0.4, lookY: 0, armR: -1.2 }); }
    if (k === 'l_ok') { daySky(); drawChild({ t: 1.1, x: -110, y: 186, s: 0.62, blink: 0, lookX: 0.6, lookY: -0.2, armR: -1.0, propR: () => propBag(0, 0.7, 0) }); drawAdult({ t: 0.4, x: 110, y: 186, s: 0.55, kind: 'hamid', blink: 0, lookX: -0.5, lookY: 0.3, armL: -0.4, brow: 0.6 }); }
    if (k === 'l_keep') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, -70); propBag(1, 2.4, 0.5); g.restore(); bigX(); }
    if (k === 'l_hide') { daySky(); g.save(); g.translate(60, 150); propBag(0, 1.1, 0); g.restore(); ell(60, 168, 90, 18); paint('#D9B985', null); drawChild({ t: 1.1, x: -120, y: 186, s: 0.62, blink: 0, lookX: 0.8, lookY: 0.4, armR: -0.4, brow: -0.4, smile: 0 }); bigX(); }
    g.restore();
  },
  final: { prompt: 'What did Saeed teach us?', ar: 'الْوَلَدُ الصَّادِقُ يُعِيدُ الشَّيْءَ إِلَى صَاحِبِهِ.', opts: [{ k: 'l_ok', ok: true, label: 'Always give back what isn\'t yours.' }, { k: 'l_keep', ok: false, label: 'Keep the things you find.' }, { k: 'l_hide', ok: false, label: 'Hide the bag and tell nobody.' }] },
};
