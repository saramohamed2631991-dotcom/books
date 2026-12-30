function card(bg) { rr(-270, -230, 540, 460, 40); paint(bg || '#FFF4E0', '#FFFFFF', 10); }
function daySky() { const gr = g.createLinearGradient(0, -230, 0, 230); gr.addColorStop(0, '#CFE6EC'); gr.addColorStop(0.7, '#F6E6C8'); gr.addColorStop(1, '#F6E6C8'); g.fillStyle = gr; g.fillRect(-270, -230, 540, 460); circ(190, -160, 34); paint('#FFF0C8', null); g.fillStyle = '#EBD3A4'; g.fillRect(-270, 140, 540, 100); }
function bowlDates() { g.save(); g.translate(0, 70); g.beginPath(); g.moveTo(-170, -10); g.quadraticCurveTo(0, 140, 170, -10); g.closePath(); paint('#B8693E', OUT, 5); ell(0, -10, 170, 28); paint('#D88A57', OUT, 5); for (let i = 0; i < 16; i++) { const x = -125 + (i % 6) * 50 + (Math.floor(i / 6) % 2) * 22, y = -34 - Math.floor(i / 6) * 30; ell(x, y, 25, 17, 0.2); paint(i % 2 ? '#8B3E1E' : '#A0522D', '#4A200C', 3); ell(x - 7, y - 6, 8, 3); paint('rgba(255,220,180,0.5)', null); } g.restore(); }
const EP = {
  keys: ['palm', 'dates', 'water', 'village'],
  word: { palm: 'نَخْلَةٌ', dates: 'تَمْرٌ', water: 'مَاءٌ', village: 'قَرْيَةٌ', saeed: 'سَعِيد', salim: 'الْعَمُّ سَالِم' },
  listenPrompt: 'Listen to Adam! Which picture is it?',
  readPrompt: 'Look at the picture. Pick the Arabic word.',
  readBubble: 'Palm tree, dates, water or village?',
  label: k => ({ palm: 'a palm tree', dates: 'dates', water: 'water', village: 'a village', saeed: 'Saeed', salim: 'Uncle Salim', o1: 'Uncle Salim digs a hole', o2: 'Saeed pours the water', o3: 'Years later: a tall palm tree', l_ok: 'We plant today, so others can eat tomorrow.', l_fast: 'Palm trees grow in one day.', l_keep: 'Keep all the dates for yourself.' })[k],
  who: [
    { k: 's_why', who: 'saeed', ar: 'وَأَنْتَ كَبِيرٌ فِي السِّنِّ يَا عَمِّي، فَلِمَاذَا تَزْرَعُهَا؟', en: 'And you are old, uncle, so why plant it?' },
    { k: 's_tall', who: 'saeed', ar: 'إِنَّهَا طَوِيلَةٌ وَجَمِيلَةٌ!', en: "It's tall and beautiful!" },
    { k: 's_help', who: 'saeed', ar: 'فَهِمْتُ! هَلْ أُسَاعِدُكَ يَا عَمِّي؟', en: 'I understand! Can I help you, uncle?' },
    { k: 'u_plant', who: 'salim', ar: 'أَزْرَعُ نَخْلَةً صَغِيرَةً.', en: "I'm planting a small palm tree." },
    { k: 'u_grand', who: 'salim', ar: 'زَرَعَهَا جَدِّي، وَأَنَا آكُلُ مِنْ تَمْرِهَا الْيَوْمَ.', en: 'My grandfather planted it, and today I eat its dates.' },
  ],
  order: [{ k: 'o1', n: 1, label: 'Uncle Salim digs a hole' }, { k: 'o2', n: 2, label: 'Saeed pours the water' }, { k: 'o3', n: 3, label: 'Years later: a tall palm tree' }],
  pic(k) {
    card();
    g.save(); rr(-270, -230, 540, 460, 40); g.clip();
    if (k === 'palm') { daySky(); palmTree(0, 175, 300, 0.95, 0.5, 1, 0.25); }
    if (k === 'dates') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, -10); g.scale(1.25, 1.25); bowlDates(); g.restore(); }
    if (k === 'water') { g.fillStyle = '#EAF6FF'; g.fillRect(-270, -230, 540, 460); g.save(); g.scale(1.35, 1.35); g.translate(0, -12); g.beginPath(); g.moveTo(0, -130); g.bezierCurveTo(30, -70, 96, -10, 96, 44); g.bezierCurveTo(96, 100, 50, 130, 0, 130); g.bezierCurveTo(-50, 130, -96, 100, -96, 44); g.bezierCurveTo(-96, -10, -30, -70, 0, -130); g.closePath(); paint('#6EB4E0', OUT, 5); ell(-36, 30, 16, 34, 0.3); paint('rgba(255,255,255,0.7)', null); g.restore(); }
    if (k === 'village') { daySky(); g.save(); g.translate(0, 172); g.scale(0.55, 0.55); mudHouse(-300, 0, 300, 250, '#D2A877', 3); mudHouse(30, 0, 280, 330, '#DDB88A', 9); mudHouse(320, 0, 260, 220, '#C8956A', 5); palmTree(-520, 0, 430, 0.95, 0.5, 0.8, -0.2); palmTree(480, 0, 380, 0.9, 1.5, 0.6, 0.3); g.restore(); }
    if (k === 'saeed') { daySky(); drawChild({ t: 0.4, x: 0, y: 470, s: 1.3, mouth: 0.3, blink: 0, lookX: 0.2, armL: 0.12, armR: 0.18, propR: () => propJug(0) }); }
    if (k === 'salim') { daySky(); drawAdult({ t: 0.4, x: 0, y: 610, s: 1.12, kind: 'salim', mouth: 0.3, blink: 0, lookX: -0.2, armL: 0.15, armR: 0.12 }); }
    if (k === 'o1') { daySky(); palmTree(200, 170, 300, 0.75, 0.2, 1, -0.2); ell(-70, 172, 46, 11); paint('#6E4A2E', OUT, 3); g.save(); g.translate(-170, 175); g.rotate(-1.25); propSapling(0.6); g.restore(); drawAdult({ t: 0.4, x: 60, y: 186, s: 0.6, kind: 'salim', blink: 0, lookX: -0.6, lookY: 0.6, armL: 0.75, armR: 0.12, bend: -0.06, propL: () => propHoe(-0.4) }); }
    if (k === 'o2') { daySky(); palmTree(220, 170, 300, 0.75, 0.2, 1, -0.2); ell(-20, 172, 46, 11); paint('#9C6B42', OUT, 3); g.save(); g.translate(-20, 172); propSapling(0.6); g.restore(); drawChild({ t: 1.1, x: -150, y: 186, s: 0.62, blink: 0, lookX: 0.6, lookY: 0.5, armR: -0.95, propR: () => propJug(1.15, 1, 1.1) }); drawAdult({ t: 0.4, x: 110, y: 186, s: 0.55, kind: 'salim', blink: 0, lookX: -0.5, lookY: 0.5, armL: 0.15 }); }
    if (k === 'o3') { daySky(); palmTree(-60, 175, 420, 0.82, 0.4, 1, 0.2); palmTree(200, 170, 300, 0.75, 0.2, 1, -0.2); drawAdult({ t: 0.4, x: -190, y: 186, s: 0.55, kind: 'grown', blink: 0, lookX: 0.6, lookY: -0.5, armR: -1.4 }); }
    if (k === 'l_ok') { daySky(); palmTree(80, 170, 330, 0.85, 0.4, 1, 0.2); g.save(); g.translate(-120, 172); propSapling(1.0); g.restore(); }
    if (k === 'l_fast') { daySky(); g.save(); g.translate(0, 172); propSapling(1.3); g.restore(); g.beginPath(); g.moveTo(130, 80); g.lineTo(130, -120); paint(null, '#A9482A', 14); poly([95, -100, 165, -100, 130, -160]); paint('#A9482A', null); txt('1 day?', -120, -120, 46, '#2C3E7A'); }
    if (k === 'l_keep') { g.fillStyle = '#FFF4E0'; g.fillRect(-270, -230, 540, 460); g.save(); g.translate(0, 20); g.scale(1.05, 1.05); bowlDates(); g.restore(); g.save(); g.lineWidth = 18; g.strokeStyle = '#ef4444'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -150); g.lineTo(150, 150); g.stroke(); g.restore(); }
    g.restore();
  },
  final: { prompt: 'What did Uncle Salim teach Saeed?', ar: 'هُوَ زَرَعَ فَأَكَلْنَا، وَنَحْنُ نَزْرَعُ لِيَأْكُلَ مَنْ بَعْدَنَا.', opts: [{ k: 'l_ok', ok: true, label: 'We plant today, so others can eat tomorrow.' }, { k: 'l_fast', ok: false, label: 'Palm trees grow in one day.' }, { k: 'l_keep', ok: false, label: 'Keep all the dates for yourself.' }] },
};
