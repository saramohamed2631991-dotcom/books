function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function room(win) { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#ECD9B6'); gr.addColorStop(1, '#F3E2C2'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); g.fillStyle = '#CFAF84'; g.fillRect(-270, 150, 540, 90); line(-270, 150, 270, 150, 'rgba(90,60,40,0.4)', 4);
  if (win) { const x = win, y = -190, w = 110, h = 150; g.save(); g.beginPath(); g.moveTo(x - w / 2, y + h); g.lineTo(x - w / 2, y + w / 2); g.arc(x, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y + h); g.closePath(); g.fillStyle = '#BFDCE6'; g.fill(); paint(null, '#8A6240', 9); g.restore(); line(x, y + 4, x, y + h, '#8A6240', 5); } }
function stove(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-90, 6); g.lineTo(-76, -150); g.quadraticCurveTo(0, -170, 76, -150); g.lineTo(90, 6); g.closePath(); paint('#B8693E', SC.line, 5); g.beginPath(); g.moveTo(-40, 0); g.lineTo(-40, -50); g.quadraticCurveTo(0, -80, 40, -50); g.lineTo(40, 0); g.closePath(); paint('#4A2A1C', SC.line, 4); g.beginPath(); g.moveTo(-14, -4); g.quadraticCurveTo(0, -46, 14, -4); g.closePath(); paint('#F4D27A', null); ell(0, -162, 66, 14); paint('#5E5A58', SC.line, 4); friedEgg(-16, -168, 0.8); friedEgg(18, -164, 0.7); g.restore(); }
function bigX() { g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
const FULLTRAY = { plates: 1, eggs: 1, dates: 1, cheese: 1, cups: 1, milk: 1, flower: 1, bread: 1 };
const EP = {
  keys: ['egg', 'milk', 'plate', 'cup'],
  word: { egg: 'بَيْضَةٌ', milk: 'حَلِيبٌ', plate: 'صَحْنٌ', cup: 'فِنْجَانٌ', saeed: 'سَعِيد', huda: 'هُدَى' },
  whoKeys: ['saeed', 'huda'],
  whoBubble: 'Listen! Was it Saeed or Huda?',
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Egg, milk, plate or cup?',
  label: k => ({ egg: 'an egg', milk: 'milk', plate: 'a plate', cup: 'a cup', saeed: 'Saeed', huda: 'Huda', o1: 'Saeed and Huda plan a secret breakfast', o2: 'Dad helps them cook the eggs', o3: 'They bring breakfast to Mom', l_ok: 'Help your mom and dad.', l_play: 'Play and let Mom do all the work.', l_mess: 'Make a mess and walk away.' })[k],
  who: [
    { k: 's_tired', who: 'saeed', ar: 'أُمِّي تَعْبَانَةٌ الْيَوْمَ. لِنُجَهِّزِ الْفَطُورَ لَهَا!', en: "Mom is tired today. Let's make breakfast for her!" },
    { k: 's_hard', who: 'saeed', ar: 'هَذَا صَعْبٌ يَا هُدَى. لَا نَعْرِفُ كَيْفَ نَطْبُخُ.', en: "This is hard, Huda. We don't know how to cook." },
    { k: 's_ready', who: 'saeed', ar: 'كُلُّ شَيْءٍ جَاهِزٌ! هَيَّا نُوقِظْ أُمِّي.', en: "Everything's ready! Let's go and wake Mom." },
    { k: 'h_idea', who: 'huda', ar: 'فِكْرَةٌ رَائِعَةٌ! وَلْيَكُنْ سِرًّا.', en: "Great idea! And let's keep it a secret." },
    { k: 'h_secret', who: 'huda', ar: 'إِنَّهُ سِرٌّ يَا أَبِي! لَا تُخْبِرْهَا.', en: "It's a secret, Dad! Don't tell her." },
    { k: 'h_love', who: 'huda', ar: 'لَقَدْ جَهَّزْنَاهُ لَكِ، لِأَنَّنَا نُحِبُّكِ!', en: 'We made it for you, because we love you!' },
  ],
  order: [{ k: 'o1', n: 1, label: 'Saeed and Huda plan a secret breakfast' }, { k: 'o2', n: 2, label: 'Dad helps them cook the eggs' }, { k: 'o3', n: 3, label: 'They bring breakfast to Mom' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'egg') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, 40); g.scale(1.05, 1.05);
      g.beginPath(); g.moveTo(-200, 40); g.quadraticCurveTo(-190, 150, 0, 150); g.quadraticCurveTo(190, 150, 200, 40); g.closePath(); paint('#C9A46A', SC.line, 5);
      eggShape(-90, 20, 3.0, -0.3); eggShape(80, 26, 3.0, 0.35); eggShape(-4, -10, 3.4, 0.05);
      g.beginPath(); g.moveTo(-200, 40); g.quadraticCurveTo(-190, 150, 0, 150); g.quadraticCurveTo(190, 150, 200, 40); g.quadraticCurveTo(0, 74, -200, 40); g.closePath(); paint('#C9A46A', SC.line, 5); g.restore(); }
    if (k === 'milk') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(-70, -40); propMilkJug(0, 0, 0, 1.7); g.restore();
      g.save(); g.translate(130, 170); g.beginPath(); g.moveTo(-50, -190); g.lineTo(-42, 0); g.lineTo(42, 0); g.lineTo(50, -190); g.closePath(); paint('rgba(220,235,245,0.6)', SC.line, 4); g.beginPath(); g.moveTo(-46, -136); g.lineTo(-42, -4); g.lineTo(42, -4); g.lineTo(46, -136); g.closePath(); paint('#FFFFFF', null); g.restore(); }
    if (k === 'plate') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, 40); g.scale(3.3, 3.3); plateShape(0, 0, 70); friedEgg(-14, -4, 0.6); g.restore(); }
    if (k === 'cup') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); cupShape(0, 150, 4.2, 1); }
    if (k === 'saeed') { room(-150); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18 }); }
    if (k === 'huda') { room(150); drawFamily({ t: 0.4, x: 0, y: 470, s: 1.3, kind: 'sister', mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.12, armR: 0.12 }); }
    if (k === 'o1') { room(0); drawChild({ t: 1.1, x: -110, y: 200, s: 0.66, blink: 0, lookX: 0.8, armR: -2.4, brow: 0.6 }); drawFamily({ t: 0.4, x: 110, y: 200, s: 0.66, kind: 'sister', blink: 0, lookX: -0.8, armL: -2.0, armR: -0.6, brow: 0.8 }); }
    if (k === 'o2') { room(-170); stove(160, 150, 0.8); drawAdult({ t: 0.4, x: 40, y: 200, s: 0.56, kind: 'dad', blink: 0, lookX: 0.3, lookY: 0.5, armL: 0.12, armR: -1.2, propR: () => propSpatula(), brow: 0.4 }); drawChild({ t: 1.1, x: -150, y: 200, s: 0.6, blink: 0, lookX: 0.7, armR: -0.75, propR: () => propEgg(0.9), brow: 0.6 }); }
    if (k === 'o3' || k === 'l_ok') { room(170); drawFamily({ t: 0.4, x: -140, y: 210, s: 0.58, kind: 'mom', blink: 0, lookX: 0.7, armL: -1.3, armR: -1.3, brow: 0.8 }); drawChild({ t: 1.1, x: 140, y: 200, s: 0.58, blink: 0, lookX: -0.8, armL: -0.45, armR: -0.2 }); drawFamily({ t: 0.6, x: 20, y: 200, s: 0.56, kind: 'sister', blink: 0, lookX: -0.6, armR: -0.45, armL: -0.2 }); breakfastTray(80, 96, 0.55, FULLTRAY, 0); for (let i = 0; i < 3; i++) { heart(-150 + i * 36, -170 - i * 18, 24); paint('#E8A0A0', SC.line, 3); } }
    if (k === 'l_play') { room(-150); drawFamily({ t: 0.4, x: -110, y: 200, s: 0.6, kind: 'mom', blink: 0.5, lookX: 0.6, armL: -0.4, armR: -0.4, brow: -0.6, smile: 0.4, propR: () => propPlates(1.2) }); drawChild({ t: 1.1, x: 140, y: 200, s: 0.58, blink: 0, lookX: 0.6, armR: -2.2, brow: 0.6 }); circ(200, 40, 34); paint('#E8894A', SC.line, 4); line(170, 30, 230, 50, '#FFF4E0', 4); bigX(); }
    if (k === 'l_mess') { room(150); g.save(); g.translate(-60, 190); ell(0, 0, 120, 20); paint('#FFFFFF', '#C9C2B4', 3); g.restore(); friedEgg(60, 196, 1.1); drawChild({ t: 1.1, x: -160, y: 200, s: 0.58, blink: 0, lookX: -0.9, walk: 1, brow: 0.2 }); bigX(); }
    g.restore();
  },
  final: { prompt: "What did Saeed's mother teach us?", ar: 'الْأَوْلَادُ الطَّيِّبُونَ يُسَاعِدُونَ وَالِدَيْهِمْ.', opts: [{ k: 'l_ok', ok: true, label: 'Help your mom and dad.' }, { k: 'l_play', ok: false, label: 'Play and let Mom do all the work.' }, { k: 'l_mess', ok: false, label: 'Make a mess and walk away.' }] },
};
