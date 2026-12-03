'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- so sintetitzat ---------- */
let ac, muted = false, noiseBuf;
function audio() { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; }
function tone(f, d = 0.12, type = 'sine', t0 = 0, g = 0.15) {
  if (muted) return;
  const c = audio(), o = c.createOscillator(), a = c.createGain(), t = c.currentTime + t0;
  o.type = type; o.frequency.value = f;
  a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(a).connect(c.destination); o.start(t); o.stop(t + d);
}
function noiseSource() {
  const c = audio();
  if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const ch = noiseBuf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(); s.buffer = noiseBuf; return s;
}
function hiss(d = 0.1, g = 0.2, highpass = 1000) {
  if (muted) return;
  const c = audio(), s = noiseSource(), f = c.createBiquadFilter(), a = c.createGain(), t = c.currentTime;
  f.type = 'highpass'; f.frequency.value = highpass;
  a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(f).connect(a).connect(c.destination); s.start(t); s.stop(t + d);
}
const sfx = {
  tap: () => tone(880, 0.04, 'square', 0, 0.04),
  clack: () => tone(1400, 0.02, 'square', 0, 0.05),
  ok: () => [523, 659, 784].forEach((f, i) => tone(f, 0.2, 'triangle', i * 0.09)),
  bad: () => tone(140, 0.25, 'sawtooth', 0, 0.07),
  kick: () => tone(70, 0.18, 'sine', 0, 0.6),
  snare: () => { hiss(0.14, 0.25, 900); tone(190, 0.1, 'triangle', 0, 0.15); },
  hat: () => hiss(0.05, 0.15, 6000),
  vox: () => [392, 494, 587].forEach(f => tone(f, 0.3, 'sawtooth', 0, 0.05)),
  thud: () => { tone(60, 0.2, 'sine', 0, 0.5); hiss(0.08, 0.1, 300); },
  // A 2007 phone getting a text: two chirps over the buzz of the vibration.
  blast: () => { [0, 0.22].forEach(t => { tone(1760, 0.07, 'square', t, 0.05); tone(2349, 0.09, 'square', t + 0.08, 0.05); }); tone(110, 0.32, 'sawtooth', 0.02, 0.05); },
  fanfare: () => [523, 523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', i * 0.14, 0.18))
};

/* ---------- cançons de veritat ---------- */
// 30-second previews streamed from Apple; nothing is stored in the repo. If the lookup fails the synth sounds stand in.
const songs = {};
for (const [key, artist, track] of [['duran', 'Duran Duran', 'Rio'], ['smiths', 'The Smiths', 'This Charming Man'], ['kanye', 'Kanye West', 'Father Stretch My Hands, Pt. 1']]) {
  fetch('https://itunes.apple.com/search?' + new URLSearchParams({ term: artist + ' ' + track, media: 'music', entity: 'song', limit: 10 }))
    .then(r => r.json())
    .then(d => {
      const hit = d.results.find(x => x.artistName === artist && x.trackName === track && x.previewUrl);
      if (hit) { const a = new Audio(hit.previewUrl); a.preload = 'auto'; a.loop = true; songs[key] = a; }
    })
    .catch(() => { /* offline or blocked: synth fallback */ });
}
// iOS only lets a sound start later if that same element first played inside a tap.
addEventListener('pointerdown', () => {
  for (const a of Object.values(songs)) {
    if (a.unlocked) continue;
    a.unlocked = true; a.muted = true;
    a.play().then(() => { if (a.muted) { a.pause(); a.muted = false; } }).catch(() => { a.unlocked = false; a.muted = false; });
  }
}, true);
function playSong(key, vol = 1) {
  const a = songs[key];
  if (!a || muted) return false;
  a.muted = false; a.volume = vol; a.play().catch(() => {});
  return true;
}
function stopSongs() { for (const a of Object.values(songs)) a.pause(); }

/* ---------- peces compartides ---------- */
// Drag in circles to turn; onTurn gets the degrees moved. Arrow keys turn it too.
function knob(el, onTurn, keyStep, onRelease) {
  let last = null;
  const ang = e => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  el.onpointerdown = e => { last = ang(e); el.setPointerCapture(e.pointerId); };
  el.onpointermove = e => { if (last === null) return; const a = ang(e); let d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a; onTurn(d); };
  el.onpointerup = el.onpointercancel = () => { if (last === null) return; last = null; onRelease?.(); };
  el.onkeydown = e => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) { e.preventDefault(); onTurn(d * keyStep); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRelease?.(); }
  };
}

// A typed answer gets its hints above the field: below it, the phone keyboard would cover them.
const nudge = (n, hints, or) => n >= 6 ? hints[1] : n >= 3 ? hints[0] : or;

// The first option of each question is the right one; they are shuffled on screen.
function quiz(el, api, qs) {
  let n = 0, timer;
  const next = () => { sfx.tap(); ++n < qs.length ? show() : api.win(); };
  function show() {
    const q = qs[n];
    if (q.ok) {
      // The last question has no options to pick from: she has to name the gift herself.
      el.innerHTML = `<div class="quiz"><h2>${q.q}</h2>${q.pre || ''}<p class="wait" role="status"></p><form class="dest"><label for="ans">El regal és</label><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button class="btn">Respon</button></form></div>`;
      const more = $('.recap-btn', el);
      if (more) more.onclick = () => $('#bClues').click();
      let miss = 0;
      $('form', el).onsubmit = e => {
        e.preventDefault();
        const k = answerKey($('#ans', el).value);
        if (!k) { $('.wait', el).textContent = 'Escriu una resposta.'; return; }
        if (q.ok(k)) return next();
        api.fail(); $('.wait', el).textContent = 'No és això. ' + nudge(++miss, q.hints, 'Rellegeix les pistes.'); $('#ans', el).select();
      };
      return;
    }
    el.innerHTML = `<div class="quiz">${q.pre || ''}<h2>${q.q}</h2><div class="opts">${shuffle(q.opts.map((o, i) => [o, i === 0])).map(([o, ok]) => `<button type="button" class="opt"${ok ? ' data-ok' : ''}>${o}</button>`).join('')}</div><p class="wait" role="status"></p></div>`;
    const box = $('.opts', el), note = $('.wait', el);
    $$('.opt', el).forEach(b => b.onclick = () => {
      if ('ok' in b.dataset) return next();
      // Guessing costs time, so trying every option is slower than thinking.
      b.disabled = true; box.classList.add('locked'); box.inert = true; api.fail();
      let left = 4;
      const tick = () => { note.textContent = left ? `No és això. Pensa-t'ho bé: ${left}` : ''; if (!left--) { clearInterval(timer); box.classList.remove('locked'); box.inert = false; } };
      tick(); timer = setInterval(tick, 1000);
    });
  }
  show();
  return () => clearInterval(timer);
}

// A riddle that guards a game. She types the answer; answerKey() forgives accents, articles and units.
function riddle(el, api, lock, open) {
  // The message sits above the field, where the phone keyboard cannot cover it, and carries the hints.
  el.innerHTML = `<form class="lock lock-${lock.look}"><p class="riddle">${lock.q}</p><p class="msg" role="status"></p><label for="ans">La teva resposta</label><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"${lock.num ? ' inputmode="numeric"' : ''}><button class="btn">Respon</button></form>`;
  const input = $('#ans', el), msg = $('.msg', el);
  $('.lock', el).onsubmit = e => {
    e.preventDefault();
    const k = answerKey(input.value);
    if (!k) { msg.textContent = 'Escriu una resposta.'; return; }
    // The answer may come with other words: "27 tocs" and "un forat a terra" are right.
    if (lock.a.some(a => ` ${k} `.includes(` ${a} `))) { sfx.ok(); open(); return; }
    api.fail();
    msg.textContent = 'No és això. ' + nudge(api.fails(), lock.hints, 'Torna-hi.');
    input.select();
  };
}

// Adrià hands the challenges out one at a time: a gated step shows nothing of itself until she types the password he gives her.
const GATE = { c: 'ink', title: 'Sota clau', intro: "La següent prova ha penjat el cartell a la porta. Només s'obre amb una contrasenya, i la té l'Adrià. Ell decideix quan te la dona." };
function gate(el, s, open) {
  el.innerHTML = `<form class="lock lock-gate"><p class="riddle">No molesteu</p><p class="msg" role="status"></p><label for="key">Contrasenya</label><input id="key" autocomplete="off" inputmode="numeric"><button class="btn">Obre</button></form>`;
  const input = $('#key', el), msg = $('.msg', el);
  $('.lock', el).onsubmit = async e => {
    e.preventDefault();
    const k = norm(input.value);
    if (!k) { msg.textContent = 'Escriu la contrasenya.'; return; }
    if (await sha('gate:' + s.id + ':' + k) === s.gate) { sfx.ok(); open(); return; }
    sfx.bad(); msg.textContent = "Aquesta contrasenya no obre aquesta porta. Torna-la a escriure o demana-la a l'Adrià."; input.select();
  };
}

/* ---------- dibuixos ---------- */
const CASE = '<svg class="case" viewBox="0 0 120 110" aria-hidden="true"><path d="M44 30V16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v14" fill="none" stroke="#15121C" stroke-width="7"/><rect x="8" y="28" width="104" height="74" rx="10" fill="#E0176E"/><rect x="28" y="28" width="12" height="74" fill="#FFCF33"/><rect x="80" y="28" width="12" height="74" fill="#FFCF33"/><circle cx="57" cy="54" r="10" fill="#FAF8FC"/><rect x="50" y="70" width="26" height="14" rx="2" fill="#0FA89B" transform="rotate(-8 63 77)"/><rect x="20" y="102" width="14" height="6" fill="#15121C"/><rect x="86" y="102" width="14" height="6" fill="#15121C"/></svg>';
const svg = (b, box = '0 0 48 48') => `<svg viewBox="${box}" aria-hidden="true">${b}</svg>`;
const MAKEUP = [
  ['Pintallavis', svg('<rect x="16" y="26" width="16" height="18" fill="#15121C"/><rect x="18" y="20" width="12" height="6" fill="#FFCF33"/><path d="M20 20V10l8-4v14z" fill="#E0176E"/>')],
  ['Rímel', svg('<rect x="20" y="24" width="8" height="20" fill="#15121C"/><rect x="23" y="14" width="2" height="10" fill="#15121C"/><rect x="21" y="3" width="6" height="13" rx="3" fill="#5A3BD1"/>')],
  ['Paleta', svg('<rect x="5" y="12" width="38" height="24" fill="#15121C"/><circle cx="14" cy="24" r="5" fill="#E0176E"/><circle cx="24" cy="24" r="5" fill="#FFCF33"/><circle cx="34" cy="24" r="5" fill="#0FA89B"/>')],
  ['Brotxa', svg('<rect x="22" y="24" width="4" height="20" fill="#15121C"/><rect x="20" y="18" width="8" height="6" fill="#FFCF33"/><path d="M18 18Q24 -2 30 18z" fill="#E0176E"/>')],
  ['Esmalt', svg('<rect x="14" y="22" width="20" height="22" rx="4" fill="#E0176E"/><rect x="19" y="4" width="10" height="18" fill="#15121C"/>')],
  ['Perfum', svg('<rect x="12" y="18" width="24" height="26" rx="3" fill="#0FA89B"/><rect x="20" y="12" width="8" height="6" fill="#15121C"/><rect x="18" y="6" width="12" height="6" fill="#FFCF33"/>')]
];

// [name, drawing, joke when it is not food]
const food = b => svg(b, '0 0 64 40');
const FOODS = [
  ['Patates xips', food('<ellipse cx="22" cy="22" rx="18" ry="11" fill="#F6C445" stroke="#B9861A" stroke-width="2"/><ellipse cx="40" cy="18" rx="18" ry="11" fill="#FFD766" stroke="#B9861A" stroke-width="2"/>')],
  ['Anxoves', food('<path d="M6 26Q32 2 58 22" fill="none" stroke="#8A4B2A" stroke-width="9" stroke-linecap="round"/><path d="M10 24Q32 6 54 21" fill="none" stroke="#C98A5A" stroke-width="2"/>')],
  ['Olives', food('<circle cx="20" cy="20" r="13" fill="#7A8F2A"/><circle cx="20" cy="20" r="5" fill="#D8342A"/><circle cx="44" cy="22" r="13" fill="#8DA233"/><circle cx="44" cy="22" r="5" fill="#D8342A"/>')],
  ['Escopinyes', food('<path d="M32 36L6 16a26 20 0 0 1 52 0z" fill="#F1DFC0" stroke="#A9865A" stroke-width="2"/><path d="M32 36L14 10M32 36L24 6M32 36V4M32 36L40 6M32 36L50 10" stroke="#A9865A" stroke-width="1.5"/>')],
  ['Fuet', food('<circle cx="18" cy="20" r="12" fill="#8C1C2B"/><circle cx="14" cy="17" r="2" fill="#F3D9D0"/><circle cx="21" cy="24" r="2" fill="#F3D9D0"/><circle cx="46" cy="20" r="12" fill="#8C1C2B"/><circle cx="43" cy="16" r="2" fill="#F3D9D0"/><circle cx="49" cy="24" r="2" fill="#F3D9D0"/>')],
  ['Formatge', food('<path d="M6 32H58V14z" fill="#FFD76A" stroke="#B9861A" stroke-width="2"/><circle cx="44" cy="26" r="3" fill="#E0A92E"/><circle cx="30" cy="29" r="2" fill="#E0A92E"/>')],
  ['Musclos', food('<ellipse cx="32" cy="20" rx="26" ry="14" fill="#1B1B24"/><ellipse cx="32" cy="21" rx="16" ry="8" fill="#F28A2E"/>')],
  ['Salsa de vermut', food('<path d="M6 14L16 28L26 12L36 28L46 12L58 26" fill="none" stroke="#C81E1E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')],
  ['Oli de motor', food('<rect x="14" y="10" width="34" height="28" rx="4" fill="#2A2D34"/><rect x="20" y="18" width="22" height="12" fill="#F6C445"/><path d="M40 10V3h10l4 6" fill="none" stroke="#2A2D34" stroke-width="5"/>'), 'Oli de motor? Sabory sí, taller no.'],
  ['Una pila', food('<rect x="8" y="12" width="44" height="18" rx="3" fill="#1B1B24"/><rect x="8" y="12" width="14" height="18" rx="3" fill="#C8782C"/><rect x="52" y="17" width="5" height="8" fill="#9A9AA6"/>'), "Dona energia, però no d'aquesta."],
  ['Un pintallavis', food('<rect x="6" y="13" width="26" height="16" fill="#15121C"/><rect x="32" y="15" width="8" height="12" fill="#FFCF33"/><path d="M40 15h12l6 6-6 6H40z" fill="#E0176E"/>'), 'Això va per fora dels llavis, Clara.'],
  ['Sorra de platja', food('<path d="M4 34Q32 0 60 34z" fill="#E3C88F"/><circle cx="26" cy="24" r="1.5" fill="#B5955A"/><circle cx="38" cy="28" r="1.5" fill="#B5955A"/><circle cx="32" cy="18" r="1.5" fill="#B5955A"/>'), 'Cruixent, sí. Comestible, no.'],
  ['Un cargol', food('<rect x="6" y="10" width="12" height="20" rx="2" fill="#7C7F8A"/><rect x="18" y="16" width="40" height="8" fill="#9A9DA8"/><path d="M24 16l4 8M32 16l4 8M40 16l4 8M48 16l4 8" stroke="#5B5E68" stroke-width="2"/>'), 'Massa ferro, fins i tot per a tu.']
];

const CAR = svg('<path d="M52 40L64 12H136L148 40z" fill="#3A0A14"/><path d="M62 38L70 17H130L138 38z" fill="#1C2B45"/><rect x="16" y="38" width="168" height="56" rx="10" fill="#8C1226"/><rect x="22" y="52" width="34" height="14" rx="3" fill="#FF3B30"/><rect x="144" y="52" width="34" height="14" rx="3" fill="#FF3B30"/><rect x="10" y="86" width="180" height="12" rx="4" fill="#C9C9D1"/><rect x="82" y="72" width="36" height="12" fill="#FAF8FC"/><rect x="28" y="98" width="28" height="18" rx="4" fill="#0B0910"/><rect x="144" y="98" width="28" height="18" rx="4" fill="#0B0910"/>', '0 0 200 120');

// One hand built from parts: which fingers are out, and how far they lean.
function hand(g) {
  const out = { Pedra: [0, 0, 0, 0], Tisora: [1, 1, 0, 0] }[g] || [1, 1, 1, 1];
  const lean = { Tisora: [-10, 10, 0, 0], Spock: [-9, -9, 9, 9], Llangardaix: [10, 10, 10, 10] }[g] || [0, 0, 0, 0];
  const liz = g === 'Llangardaix';
  const fingers = [[24, 14, 58], [37, 6, 66], [50, 12, 60], [63, 26, 46]].map(([x, y, h], i) => {
    const top = liz ? 24 : out[i] ? y : 47, len = liz ? 50 : out[i] ? h : 27;
    return `<rect x="${x}" y="${top}" width="11" height="${len + 12}" rx="5.5" transform="rotate(${lean[i]} ${x + 5.5} 78)"/>`;
  }).join('');
  const fist = g === 'Pedra' || g === 'Tisora';
  const thumbOut = liz ? '<rect x="8" y="36" width="13" height="66" rx="6.5" transform="rotate(-16 14 100)"/>' : '<rect x="6" y="56" width="13" height="46" rx="6.5" transform="rotate(-28 16 98)"/>';
  return `<svg class="hand" viewBox="0 0 100 150" aria-hidden="true"><g fill="#F2C9A5" stroke="#15121C" stroke-width="3" stroke-linejoin="round">${fingers}${fist ? '' : thumbOut}<rect x="22" y="62" width="54" height="60" rx="16"/>${fist ? '<rect x="12" y="82" width="42" height="15" rx="7.5" transform="rotate(-8 33 90)"/>' : ''}<rect class="cuff" x="24" y="116" width="50" height="34"/></g></svg>`;
}

/* ---------- els passos ---------- */
const STEPS = [
  {
    id: 'g1', side: 'A', c: 'ink', bare: true,
    title: 'Bon Nadal, Clara', scene: '<i class="snow"></i>',
    intro: "L'Adrià t'ha fet un regal, però te l'hauràs de guanyar.",
    hints: ["Mantén premut el llaç groc i arrossega'l cap avall.", 'Sense deixar-lo anar: prem el llaç i baixa el dit fins a sota de la capsa.'],
    mount(el, api) {
      el.innerHTML = `<div class="gift"><div class="bow"><i></i><i></i></div><div class="gift-lid"></div><div class="gift-box"></div><button type="button" class="pull">Estira</button></div>`;
      const pull = $('.pull', el), gift = $('.gift', el);
      let y0 = null, dy = 0;
      const open = () => { y0 = null; pull.disabled = true; gift.classList.add('open'); sfx.ok(); setTimeout(api.win, 800); };
      pull.onpointerdown = e => { y0 = e.clientY; dy = 0; pull.setPointerCapture(e.pointerId); pull.classList.add('drag'); };
      pull.onpointermove = e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); pull.style.transform = `translateY(${dy}px)`; if (dy > 110) open(); };
      // A tap alone does not open it: the ribbon dips to show which way it wants to be pulled.
      pull.onpointerup = pull.onpointercancel = () => { if (y0 === null) return; y0 = null; pull.classList.remove('drag'); pull.style.transform = ''; if (dy >= 8) return; api.fail(true); if (!calm) pull.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(1.75rem)' }, { transform: 'translateY(0)' }], { duration: 480, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }); };
      pull.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    }
  },
  {
    id: 'g2', side: 'A', c: 'orange', hash: 'f5c2f83fc3a065c69c91e9bd35113e4276e9935a25b47138dc5b5b4e07bc9aa5',
    title: 'La capsa taronja',
    intro: "Benvinguda al 24 del Faubourg Saint-Honoré. L'Adrià ha desat una nota en una de les tres capses. Segueix-la mentre el dependent les barreja. Has d'encertar tres rondes, i a cada una barreja més de pressa.",
    lock: { look: 'tag', title: 'La boutique', c: 'ink', intro: "Al 24 del Faubourg Saint-Honoré no hi entra qualsevol. El porter et fa una pregunta abans d'obrir.", q: 'Soc un color i soc una fruita. A París, soc una capsa.', a: ['taronja', 'taronges', 'naranja', 'orange'], hints: ['És el color que li falta a aquesta foto.', 'És el color de les capses d’Hermès, i també es menja a grills.'] },
    clue: 'No és un Birkin ni cap altre bolso.',
    hints: ['No perdis de vista la capsa bona. Segueix-la amb el dit sobre la pantalla.', "T'ho poso fàcil: a partir d'ara el dependent barreja més a poc a poc."],
    mount(el, api) {
      el.innerHTML = `<p class="count" role="status"></p><div class="cups">${[1, 2, 3].map(i => `<button type="button" class="hbox" aria-label="Capsa ${i}"><span class="note">Per a la Clara</span><i class="lid"></i></button>`).join('')}<i class="counter"></i></div><p class="msg" role="status"></p>`;
      const boxes = $$('.hbox', el), msg = $('.msg', el), count = $('.count', el), cups = $('.cups', el);
      const ROUNDS = [[4, 620], [6, 470], [9, 340]];   // swaps, milliseconds per swap
      let pos, prize, round = 0, busy = true, alive = true;
      const place = () => boxes.forEach((b, i) => b.style.transform = `translateX(${pos[i] * 128.5}%)`);
      async function deal() {
        busy = true; prize = Math.floor(Math.random() * 3); pos = [0, 1, 2];
        cups.style.setProperty('--swap', '400ms'); place();
        boxes.forEach(b => b.classList.remove('show', 'miss'));
        count.textContent = `Ronda ${round + 1} de 3`; msg.textContent = 'Mira quina capsa té la nota.';
        await wait(600); boxes[prize].classList.add('show'); await wait(1400); boxes[prize].classList.remove('show'); await wait(450);
        const [n, base] = ROUNDS[round], ms = base + (api.fails() >= 6 ? 240 : 0);
        cups.style.setProperty('--swap', ms + 'ms');
        for (let k = n; k > 0 && alive; k--) {
          const a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3;
          [pos[a], pos[b]] = [pos[b], pos[a]]; place(); sfx.clack(); await wait(ms + 50);
        }
        msg.textContent = 'On és la nota?'; busy = false;
      }
      boxes.forEach((b, i) => b.onclick = async () => {
        if (busy) return;
        busy = true; boxes[prize].classList.add('show');
        if (i !== prize) { b.classList.add('miss'); msg.textContent = 'Aquesta és buida. Repetim la ronda.'; api.fail(); await wait(1500); if (alive) deal(); return; }
        sfx.tap(); msg.textContent = 'Aquí la tens.'; await wait(1000);
        if (++round === 3) api.win(); else if (alive) deal();
      });
      deal();
      return () => { alive = false; };
    }
  },
  {
    id: 'g3', side: 'A', c: 'ink', hash: 'aa417c8f362dc595c834096f07daa73cb143840118411885ea8167cfa94527a3', gate: '1efdf4ae09e20749ad9063ba55c28fa945b8912eed0f88e6d0a4cbfa3b94478a',
    title: 'Passadís de Sephora',
    intro: 'Ets davant del prestatge i ho vols tot. Gira les capses de dues en dues i troba cada producte amb la seva parella.',
    lock: { look: 'price', num: true, intro: 'Abans de deixar-te tocar res, la dependenta et posa a prova amb els preus.', q: 'Un pintallavis i una paleta costen 44 € junts. La paleta val 40 € més que el pintallavis. Quant val el pintallavis?', a: ['2', 'dos', '2 00'], hints: ['No són 4 €. Si el pintallavis en valgués 4, la paleta en valdria 44 i junts farien 48.', 'El pintallavis val X i la paleta, X més 40. Junts fan 44: X és 2.'] },
    clue: 'No és maquillatge.',
    hints: ['Les capses no es mouen de lloc. Recorda on has vist cada producte.', "Comença per una cantonada i ves girant en ordre, d'esquerra a dreta."],
    mount(el, api) {
      const deck = shuffle([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]);
      const card = k => `<button type="button" class="card" data-k="${k}" aria-label="Capsa tapada">${MAKEUP[k][1]}</button>`;
      el.innerHTML = `<div class="mem">${[0, 4, 8].map(i => `<div class="shelf">${deck.slice(i, i + 4).map(card).join('')}</div>`).join('')}</div>`;
      let open = [], lock = false, found = 0, miss = 0;
      $$('.card', el).forEach(c => c.onclick = () => {
        if (lock || c.classList.contains('up')) return;
        c.classList.add('up'); c.setAttribute('aria-label', MAKEUP[c.dataset.k][0]); sfx.tap(); open.push(c);
        if (open.length < 2) return;
        const [a, b] = open; open = [];
        if (a.dataset.k === b.dataset.k) { a.classList.add('done'); b.classList.add('done'); if (++found === 6) setTimeout(api.win, 600); return; }
        lock = true; if (++miss % 2 === 0) api.fail(true);
        setTimeout(() => { [a, b].forEach(x => { x.classList.remove('up'); x.setAttribute('aria-label', 'Capsa tapada'); }); lock = false; }, 900);
      });
    }
  },
  {
    id: 'g4', side: 'A', c: 'yellow', hash: '59fe1c4c32f714bfd7607a3889ffcf1739983377e8fd8238117418738267d847', gate: 'f4c36354e280bfae93fad928ea615c1682a6dd890665889da6434cb712bba33b',
    title: 'Sabory',
    intro: "Tot junt i barrejat. Munta el montadito amb les vuit coses que es mengen. Si hi poses res que no es menja, cau tot i tornes a començar.",
    clue: 'No es menja.',
    hints: ['Si no ho trobaries en un vermut, no va al montadito.', "Deixa fora l'oli de motor, la pila, el pintallavis, la sorra i el cargol."],
    mount(el, api) {
      el.innerHTML = `<p class="count" role="status">0 de 8</p><div class="sabory"><div class="plate"><ol class="stack" aria-label="El teu montadito"></ol><i class="bread"></i></div><div class="tray">${shuffle(FOODS.map((_, i) => i)).map(i => `<button type="button" class="food" data-i="${i}">${FOODS[i][1]}<span>${FOODS[i][0]}</span></button>`).join('')}</div></div><p class="msg" role="status"></p>`;
      const stack = $('.stack', el), msg = $('.msg', el), count = $('.count', el), items = $$('.food', el);
      let lock = false;
      items.forEach(b => b.onclick = () => {
        if (lock) return;
        const [, pic, joke] = FOODS[b.dataset.i];
        if (joke) {
          lock = true; msg.textContent = joke + ' Ha caigut tot.'; api.fail(); stack.classList.add('fall');
          setTimeout(() => { stack.innerHTML = ''; stack.classList.remove('fall'); items.forEach(x => x.disabled = false); count.textContent = '0 de 8'; lock = false; }, 700);
          return;
        }
        b.disabled = true; sfx.tap(); msg.textContent = '';
        stack.insertAdjacentHTML('beforeend', `<li>${pic}</li>`);
        count.textContent = `${stack.children.length} de 8`;
        if (stack.children.length === 8) { lock = true; msg.textContent = 'Tot junt i barrejat. Això és Sabory.'; setTimeout(api.win, 1200); }
      });
    }
  },
  {
    id: 'mon', side: 'A', c: 'ink', hash: '2896da8378c094f995dcd2d2f969d43df17ccc465a3a9a9a771e4653644e4f0a', gate: '243d586beb24306dc49adee025825b6236253a9f7fee3b2668089cfb2a74673c',
    title: 'Monster',
    intro: "Necessitaràs energia. Mou la mà amb el dit o el ratolí i atrapa deu llaunes. Les til·les fan venir son: amb tres, tornes a començar.",
    clue: 'No es beu.',
    hints: ["Les llaunes són negres i verdes. Les tasses blanques són til·la: esquiva-les.", "T'ho poso fàcil: ara cauen més a poc a poc."],
    mount(el, api) {
      el.innerHTML = `<p class="count" role="status">Energia 0 de 10</p><div class="catch" tabindex="0" role="application" aria-label="Mou la mà amb el dit, el ratolí o les fletxes"><i class="mitt"></i></div><p class="msg" role="status"></p>`;
      const box = $('.catch', el), mitt = $('.mitt', el), count = $('.count', el), msg = $('.msg', el);
      let x = 50, got = 0, tea = 0, drops = [], last = performance.now(), next = 0, alive = true;
      const setX = v => { x = Math.max(8, Math.min(92, v)); mitt.style.transform = `translateX(${(x - 50) / 100 * box.clientWidth}px)`; };
      box.onpointerdown = box.onpointermove = e => { const r = box.getBoundingClientRect(); setX((e.clientX - r.left) / r.width * 100); };
      box.onkeydown = e => { const d = { ArrowLeft: -7, ArrowRight: 7 }[e.key]; if (d) { e.preventDefault(); setX(x + d); } };
      (function frame(now) {
        if (!alive) return;
        const dt = Math.min(0.05, (now - last) / 1000), W = box.clientWidth, H = box.clientHeight, slow = api.fails() >= 6 ? 0.65 : 1;
        last = now;
        if ((next -= dt) <= 0) {
          next = 0.75;
          const node = document.createElement('i'), type = Math.random() < 0.3 ? 'tea' : 'can';
          node.className = 'drop ' + type; box.append(node);
          drops.push({ node, type, x: 8 + Math.random() * 84, y: -14, v: (36 + Math.random() * 14 + got * 2) * slow });
        }
        drops = drops.filter(d => {
          d.y += d.v * dt;
          d.node.style.transform = `translate(${d.x / 100 * W}px, ${d.y / 100 * H}px)`;
          const caught = d.y > 78 && d.y < 92 && Math.abs(d.x - x) < 12;
          if (caught) { if (d.type === 'can') { got++; sfx.tap(); } else { tea++; sfx.bad(); } }
          if (caught || d.y > 106) { d.node.remove(); return false; }
          return true;
        });
        count.textContent = `Energia ${got} de 10` + (tea ? `, til·les ${tea} de 3` : '');
        if (got >= 10) { alive = false; msg.textContent = 'Carregada. Avui no dorms.'; setTimeout(api.win, 900); return; }
        if (tea >= 3) { api.fail(true); drops.forEach(d => d.node.remove()); drops = []; got = tea = 0; msg.textContent = 'Tres til·les i tens son. Tornem a començar.'; }
        requestAnimationFrame(frame);
      })(last);
      return () => { alive = false; };
    }
  },
  {
    id: 'g6', side: 'A', c: 'blue', hash: 'eeb22d5c11512f9a2b88e04fd43763834bcc278fe75384f5a7b63299fc8ea57d', gate: '645b905806f4fc36dd9251d6ec6ff5f0402f52fca13fb5263dd701d4b863bc4a',
    title: 'Heat',
    intro: "Un cop net i sense soroll. La combinació són dos números: junts fan l'any en què De Niro i Pacino van seure a fer un cafè. Gira la roda fins al primer i deixa-la anar, després fins al segon, i estira la maneta.",
    lock: { look: 'steel', intro: "En Neil McCauley no treballa amb aficionats. Abans d'acostar-te a la caixa forta, completa la seva frase.", q: "Don't let yourself get attached to anything you are not willing to walk out on in ___ flat if you feel the heat around the corner.", a: ['30', '30s', 'thirty', 'trenta', 'treinta', 'mig minut', 'medio minuto', 'half a minute'], hints: ["És menys d'un minut.", 'Mig minut exacte.'] },
    clue: 'No són diners ni res que es guardi en una caixa forta.',
    hints: ['Heat es va estrenar als noranta, cinc anys després de Goodfellas.', 'Primer el 19, després el 95, i estira la maneta.'],
    mount(el, api) {
      const ticks = Array.from({ length: 100 }, (_, n) => `<line y1="-96" y2="${n % 10 === 0 ? -76 : n % 5 === 0 ? -84 : -89}" transform="rotate(${n * 3.6})"/>`).join('');
      const nums = Array.from({ length: 10 }, (_, k) => `<text transform="rotate(${k * 36}) translate(0 -60)">${k * 10}</text>`).join('');
      el.innerHTML = `<div class="vault"><figure class="inside"><img src="assets/img/heat.jpg" alt="Al Pacino i Robert De Niro asseguts en una taula" width="800" height="500"><figcaption>Ni un bitllet. Només en Pacino i en De Niro, fent el cafè.</figcaption></figure><div class="door"><i class="bolt"></i><i class="bolt"></i><i class="bolt"></i><i class="bolt"></i>
        <output class="reading" aria-hidden="true">0</output><i class="mark"></i>
        <div class="dial" role="slider" tabindex="0" aria-label="Roda de la combinació" aria-valuemin="0" aria-valuemax="99" aria-valuenow="0"><svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="98" fill="#0D0E13"/><g stroke="#E9E6DD" stroke-width="1.6">${ticks}</g><g fill="#E9E6DD" font-size="15" font-weight="600" text-anchor="middle" dominant-baseline="middle">${nums}</g><circle r="36" fill="#3B4050"/><circle r="28" fill="#5A6072"/><rect x="-4" y="-30" width="8" height="60" rx="4" fill="#2B2F3C"/></svg></div>
        <div class="lamps"><i></i><i></i></div>
        <button type="button" class="handle">Estira la maneta</button></div></div><p class="msg" role="status"></p>`;
      const dial = $('.dial', el), face = $('svg', dial), reading = $('.reading', el), lamps = $$('.lamps i', el), door = $('.door', el), msg = $('.msg', el);
      let rot = 0, num = 0, lit = 0;
      const near = (a, b) => Math.min(Math.abs(a - b), 100 - Math.abs(a - b)) <= 1;
      knob(dial, d => {
        rot += d; face.style.transform = `rotate(${rot}deg)`;
        const n = dialNumber(rot);
        if (n !== num) { num = n; reading.textContent = n; dial.setAttribute('aria-valuenow', n); sfx.clack(); }
      }, -3.6, () => {
        if (lit < 2 && near(num, [19, 95][lit])) { lamps[lit++].classList.add('on'); tone(320, 0.12, 'square', 0, 0.12); msg.textContent = lit === 1 ? 'Clac. El primer número ha entrat.' : 'Clac. Ja pots estirar la maneta.'; }
      });
      $('.handle', el).onclick = () => {
        if (lit === 2) { door.classList.add('opened'); sfx.thud(); msg.textContent = 'Oberta. I mira qui hi havia a dins.'; setTimeout(api.win, 4200); return; }
        api.fail(); msg.textContent = 'Tancada. Encara falta la combinació.';
        door.classList.remove('shake'); void door.offsetWidth; door.classList.add('shake');
      };
    }
  },
  {
    id: 'g7', side: 'A', c: 'ink', hash: '230d88a38bad4c944a0420894e780c2af4394c3a9b1b0a064f95f52e5ede4f61', gate: '6e6b2e899659e613df0d5c02907497c6aef36b25e3774b7a3701147b2810ed8f',
    title: 'Goodfellas',
    intro: "Carretera secundària, de nit. Al maleter d'en Henry Hill hi ha un problema embolicat amb estovalles. Fes-lo desaparèixer, pas a pas.",
    lock: { look: 'note', intro: "En Jimmy t'ha deixat una nota al parabrisa. Si no saps què toca fer, no hi ha claus del cotxe.", q: "Com més me'n treus, més gran em faig.", a: ['forat', 'forats', 'clot', 'sot', 'fossa', 'fosa', 'tomba', 'tumba', 'pou', 'agujero', 'hoyo'], hints: ['Es fa amb una pala.', 'És el que cavaràs al costat de la carretera.'] },
    clue: 'No es pot enterrar.',
    hints: ['El problema és al maleter i la solució, sota terra.', "Toca el maleter per obrir-lo i toca a terra per cavar. Quan el forat ja no creixi, arrossega-hi el farcell i torna a tocar a terra per tapar-lo."],
    mount(el, api) {
      el.innerHTML = `<div class="gf"><i class="moon"></i><button type="button" class="ground" aria-label="Terra"></button><div class="car">${CAR}<i class="cavity"></i><button type="button" class="trunk" aria-label="Maleter del cotxe"></button></div><div class="hole"><i class="pit"></i><i class="mound"></i></div><button type="button" class="bundle" aria-label="Farcell embolicat amb estovalles" disabled></button></div><p class="msg" role="status"></p>`;
      const gf = $('.gf', el), trunk = $('.trunk', el), ground = $('.ground', el), bundle = $('.bundle', el), hole = $('.hole', el), pit = $('.pit', el), mound = $('.mound', el), msg = $('.msg', el);
      // Nothing on screen says what to do: she opens, digs, drags and covers as she finds out.
      let dug = 0, covered = 0, buried = false, start = null, idle = true;
      const knock = setInterval(() => { if (!trunk.disabled) sfx.thud(); }, 1700);
      // Only a stretch with no progress counts towards the automatic hints.
      const nag = setInterval(() => { if (idle) api.fail(true); idle = true; }, 14000);
      trunk.onclick = () => { idle = false; gf.classList.add('open'); trunk.disabled = true; bundle.disabled = false; sfx.clack(); };
      // The ground is the spade: eight taps dig the hole and, once the bundle is in, six more cover it.
      ground.onclick = () => {
        if (buried ? covered === 6 : dug === 8) return;
        idle = false; sfx.thud();
        if (!buried) { dug++; pit.style.transform = mound.style.transform = `scale(${0.3 + 0.7 * dug / 8})`; return; }
        covered++; pit.style.opacity = bundle.style.opacity = 1 - covered / 6; mound.style.transform = `scale(${1 - covered / 6})`;
        if (covered === 6) { msg.textContent = 'Aquí no ha passat res. Ara ja ets una dels nostres.'; setTimeout(api.win, 2400); }
      };
      // The bundle only goes into a hole as big as it gets; anywhere else it slides back into the trunk.
      function drop(onHole) {
        if (!onHole || dug < 8) { bundle.style.transform = ''; api.fail(true); return; }
        buried = true; idle = false; bundle.disabled = true; sfx.thud();
        // Layout offsets, not rects: the bundle may still be mid-transition from the drag.
        bundle.style.transform = `translate(${hole.offsetLeft + hole.offsetWidth / 2 - bundle.offsetLeft - bundle.offsetWidth / 2}px, ${hole.offsetTop + hole.offsetHeight * 0.45 - bundle.offsetTop - bundle.offsetHeight / 2}px) scale(0.8)`;
      }
      bundle.onpointerdown = e => { start = [e.clientX, e.clientY]; bundle.setPointerCapture(e.pointerId); bundle.classList.add('drag'); };
      // The scene may be shrunk to fit the screen: the finger's pixels become the scene's.
      bundle.onpointermove = e => { if (!start) return; const k = el.offsetWidth / el.getBoundingClientRect().width; bundle.style.transform = `translate(${(e.clientX - start[0]) * k}px, ${(e.clientY - start[1]) * k}px)`; };
      bundle.onpointerup = bundle.onpointercancel = () => {
        if (!start) return;
        start = null; bundle.classList.remove('drag');
        const b = bundle.getBoundingClientRect(), h = hole.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
        drop(cx > h.left && cx < h.right && cy > h.top - 24 && cy < h.bottom + 24);
      };
      bundle.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(true); } };
      return () => { clearInterval(knock); clearInterval(nag); };
    }
  },
  {
    id: 'g8', side: 'A', c: 'ink', hash: '77557c3e2f71b07b5f2b330a4e14ce593ffe9e28f15b17f99fdfe01107f71fda', gate: '564dcf496b81afa13a8d6caa8e6ffce74a9f7aeffb5ca5d0ae4fda33961a94e6',
    title: 'Father, stretch my hands', song: 'kanye',
    intro: "En Kanye et deixa el sampler. Ell toca un beat i tu el repeteixes pad per pad. Són tres rondes i cada una és més llarga.",
    lock: { look: 'lcd', intro: 'En Kanye no deixa el sampler a qualsevol. Primer vol saber si tens mans per tocar-lo.', q: "Tinc cinc dits i cap os. M'estires i hi cap la teva mà.", a: ['guant', 'guants', 'guante', 'guantes'], hints: ["Es porta a l'hivern.", 'Va a parells i abriga les mans.'] },
    clue: 'No és un disc ni un concert.',
    hints: ['Mira quins pads s’il·luminen i en quin ordre. Digues-los en veu alta mentre sonen.', "T'ho poso fàcil: ara els beats són una nota més curts."],
    mount(el, api) {
      const PADS = [['Bombo', sfx.kick], ['Caixa', sfx.snare], ['Plat', sfx.hat], ['Veu', sfx.vox]];
      el.innerHTML = `<div class="mpc"><p class="lcd" role="status">Sampler apagat</p><div class="pads">${PADS.map(([l], i) => `<button type="button" class="pad pad-${i}" disabled>${l}</button>`).join('')}</div><button type="button" class="btn">Engega el sampler</button></div>`;
      const lcd = $('.lcd', el), pads = $$('.pad', el), go = $('.btn', el);
      let seq, at, round = 0, mine = false, alive = true;
      const flash = i => { PADS[i][1](); pads[i].classList.add('hit'); setTimeout(() => pads[i].classList.remove('hit'), 220); };
      async function play(fresh) {
        mine = false; pads.forEach(p => p.disabled = true);
        if (fresh) seq = Array.from({ length: 3 + round - (api.fails() >= 6 ? 1 : 0) }, () => Math.floor(Math.random() * 4));
        lcd.textContent = `Ronda ${round + 1} de 3. Escolta.`;
        await wait(800);
        for (const i of seq) { if (!alive) return; flash(i); await wait(500); }
        at = 0; mine = true; pads.forEach(p => p.disabled = false); lcd.textContent = `Ronda ${round + 1} de 3. Et toca.`;
      }
      pads.forEach((p, i) => p.onclick = () => {
        if (!mine) return;
        flash(i);
        if (i !== seq[at]) { mine = false; api.fail(); lcd.textContent = 'No era així. Torna a escoltar.'; setTimeout(() => alive && play(false), 1200); return; }
        if (++at < seq.length) return;
        mine = false;
        if (++round === 3) { lcd.textContent = 'Beat aprovat per en Kanye.'; setTimeout(api.win, 900); }
        else { lcd.textContent = 'Clavat.'; setTimeout(() => alive && play(true), 900); }
      });
      go.onclick = () => { audio(); go.hidden = true; play(true); };
      return () => { alive = false; };
    }
  },
  {
    id: 'gg', side: 'A', c: 'paper', hash: 'fb39899e7ed51e9f3613e6e7f247e05330968fce61f0d3ed3d9ae575b3a3badc', gate: 'c156e1f3d6fb6b481967a9b1d83ab8c360b2e6763bb3b9390a1d1734a47021df',
    title: 'Gossip Girl',
    intro: "Bon dia, Upper East Siders. Gossip Girl envia quatre blasts, un darrere l'altre. Cada cop que te n'arribi un, toca de qui parla.",
    lock: { look: 'phone', intro: 'El mòbil de Gossip Girl està bloquejat. La contrasenya és la resposta.', q: "Si em tens, em vols explicar. Si m'expliques, ja no em tens.", a: ['secret', 'secrets', 'secreto', 'secretos'], hints: ['A Gossip Girl no li dura mai gaire.', 'És allò que la Blair et fa prometre que no explicaràs a ningú.'] },
    clue: 'No es porta posat. XOXO.',
    hints: ['La reina de Constance porta diadema. La rossa va tornar de l’internat.', 'Blair: diadema. Serena: internat. Chuck: tres paraules. Dan: Brooklyn.'],
    mount(el, api) {
      const pairs = [['Porta diadema i mana a les escales del Met.', 'Blair'], ["Va tornar de l'internat sense avisar ningú.", 'Serena'], ['Es presenta sempre amb tres paraules.', 'Chuck'], ['El noi solitari que ho escriu tot des de Brooklyn.', 'Dan']];
      el.innerHTML = `<div class="phone"><p class="phone-top">Gossip Girl</p><div class="blasts" role="status"></div><div class="names">${shuffle(pairs.map(p => p[1])).map(n => `<button type="button" class="opt">${n}</button>`).join('')}</div></div><p class="msg" role="status"></p>`;
      const feed = $('.blasts', el), msg = $('.msg', el), names = $$('.names .opt', el), phone = $('.phone', el);
      let queue, cur = null, timer, alive = true;
      // One blast at a time, the way they reach every phone on the Upper East Side.
      async function next() {
        cur = null; msg.textContent = 'Gossip Girl està escrivint.';
        await wait(1100);
        if (!alive) return;
        cur = queue.shift(); sfx.blast();
        feed.innerHTML = `<p class="blast">${cur[0]}</p>`;
        msg.textContent = 'Blast nou. De qui parla?';
      }
      const start = () => { queue = shuffle([...pairs]); names.forEach(x => x.disabled = false); feed.innerHTML = ''; next(); };
      names.forEach(nb => nb.onclick = async () => {
        if (!cur) return;
        if (cur[1] !== nb.textContent) {
          // A wrong name sends her back to the first blast and locks the phone, so guessing by elimination does not pay.
          api.fail(); cur = null; phone.classList.add('locked'); phone.inert = true;
          let left = 4;
          const tick = () => { if (left) { msg.textContent = `Error publicat a tot Manhattan. Tornes a començar d'aquí a ${left--}.`; return; } clearInterval(timer); phone.classList.remove('locked'); phone.inert = false; start(); };
          tick(); timer = setInterval(tick, 1000);
          return;
        }
        nb.disabled = true; sfx.tap(); $('.blast', feed).insertAdjacentHTML('beforeend', ` <b>${nb.textContent}</b>`);
        cur = null;
        if (queue.length) { msg.textContent = 'Vist.'; await wait(900); if (alive) next(); return; }
        msg.textContent = 'You know you love me. XOXO.';
        await wait(900);
        if (!alive) return;
        feed.innerHTML = `<p class="quote">Three words, eight letters. Say it, and I'm yours.</p>`;
        setTimeout(api.win, 3800);
      });
      start();
      return () => { alive = false; clearInterval(timer); };
    }
  },
  {
    id: 'bsk', side: 'A', c: 'orange', hash: '846e32cb5fa8dc7cc8cc116ce4fee248b3f7e038ee9aaa3d5ca714be16855518', gate: '50a68c53273a4c9a32db8064df92f7b757298903fc16521b90876dcdf689a585',
    title: 'Triple',
    intro: "Últims segons. En Magic Johnson te la passa sense mirar, com sempre, i ara la pilota és teva. Estira-la enrere com un tirador, apunta amb els punts i deixa-la anar. Fes tres cistelles.",
    lock: { look: 'score', intro: 'El marcador no arrenca fins que no responguis.', q: 'Tinc xarxa i no pesco res. Tot el que hi entra, torna a caure.', a: ['cistella', 'cistell', 'canastra', 'canasta', 'cercol', 'anella', 'aro'], hints: ['La tens penjada a tres metres de terra.', 'És on has de ficar la pilota.'] },
    clue: 'No bota.',
    hints: ['Tira alt, que la pilota ha de caure dins el cèrcol des de dalt. Estira més avall per donar-li alçada.', "T'ho poso fàcil: ara els punts t'ensenyen gairebé tot el tir."],
    mount(el, api) {
      el.innerHTML = `<p class="count" role="status">Cistelles 0 de 3</p><div class="court" tabindex="0" role="application" aria-label="Estira la pilota enrere i deixa-la anar. Amb teclat, fletxes per apuntar i Enter per tirar."><i class="backboard"></i><i class="net"></i><i class="rim"></i><span class="dots"></span><i class="ball"></i></div><p class="msg" role="status">Prem, estira enrere i deixa anar.</p>`;
      const court = $('.court', el), ball = $('.ball', el), dots = $('.dots', el), count = $('.count', el), msg = $('.msg', el);
      const MAGIC = ['Cistella. En Magic Johnson somriu, que és el que fa sempre.', "Dues. En Magic ja diu que t'ho va ensenyar ell.", 'Tres de tres. En Magic diu que això és màgia, i ell en sap.'];
      // Court units: 100 wide, 75 tall. Gravity, ball radius, start point, rim line and backboard.
      const G = 70, R = 3.5, B0 = [16, 58], RIM = [73.5, 86.5, 27], BOARD = [89.5, 9, 30];
      let aim = [38, -62], drag = null, flying = false, made = 0, alive = true;
      const put = (node, x, y) => { const u = court.clientWidth / 100; node.style.transform = `translate(${x * u}px, ${y * u}px)`; };
      function preview() {
        dots.innerHTML = '';
        for (let i = 1, n = api.fails() >= 6 ? 15 : 6; i <= n; i++) { const t = i * 0.09, d = document.createElement('i'); put(d, B0[0] + aim[0] * t, B0[1] + aim[1] * t + G * t * t / 2); dots.append(d); }
      }
      function shoot() {
        if (flying) return;
        flying = true; dots.innerHTML = '';
        let [x, y] = B0, [vx, vy] = aim, last = performance.now(), scored = false;
        (function step(now) {
          if (!alive) return;
          const dt = Math.min(0.03, (now - last) / 1000), py = y;
          last = now; vy += G * dt; x += vx * dt; y += vy * dt;
          if (vx > 0 && x + R > BOARD[0] && x < BOARD[0] + 3 && y > BOARD[1] && y < BOARD[2]) { x = BOARD[0] - R; vx *= -0.55; sfx.thud(); }
          if (vy > 0 && py < RIM[2] && y >= RIM[2] && x > RIM[0] + 1 && x < RIM[1] - 1) scored = true;
          put(ball, x, y);
          if (y < 82 && x > -6 && x < 106) return requestAnimationFrame(step);
          flying = false; put(ball, ...B0);
          if (scored) { made++; sfx.ok(); count.textContent = `Cistelles ${made} de 3`; msg.textContent = MAGIC[made - 1]; if (made === 3) return setTimeout(api.win, 2200); }
          else { api.fail(); msg.textContent = "Fora. En Magic Johnson fa veure que no t'ha vist."; }
          preview();
        })(last);
      }
      const setAim = (vx, vy) => { aim = [Math.max(6, Math.min(95, vx)), Math.max(-115, Math.min(-6, vy))]; preview(); };
      court.onpointerdown = e => { if (flying) return; drag = [e.clientX, e.clientY]; court.setPointerCapture(e.pointerId); };
      court.onpointermove = e => { if (!drag) return; const k = 220 / court.getBoundingClientRect().width; setAim((drag[0] - e.clientX) * k, (drag[1] - e.clientY) * k); };
      court.onpointerup = court.onpointercancel = () => { if (!drag) return; drag = null; shoot(); };
      court.onkeydown = e => {
        const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
        if (d) { e.preventDefault(); if (!flying) setAim(aim[0] + d[0], aim[1] + d[1]); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shoot(); }
      };
      put(ball, ...B0); preview();
      return () => { alive = false; };
    }
  },
  {
    id: 'g11', side: 'A', c: 'violet', hash: '65bc543520e8533b81c6ef41819c570aa2aeba18a95d0f2bd5ba00e8146984e3', gate: 'b01a8c9b5741f5c3dc1520fbcb0804f68698e295fe6ef1383af8151717902fef',
    title: 'Bazinga',
    scene: '<p class="chalk">E = mc²</p><p class="chalk">∂ψ / ∂t</p><p class="chalk">73</p><p class="chalk">F = G·m₁m₂ / r²</p><p class="chalk">toc toc toc</p>',
    intro: 'Pedra, paper, tisora, llangardaix, Spock. Guanya tres rondes a en Sheldon abans que ell te les guanyi a tu.',
    lock: { look: 'door', num: true, intro: 'Ets davant del 4A. En Sheldon no obre fins que algú truca com cal.', q: 'En Sheldon truca 3 cops i diu el nom, i ho repeteix 3 vegades a cada porta. Avui visita 3 portes. Quants cops truca en total?', a: ['27', 'vint i set', 'vintiset', 'veintisiete'], hints: ['A cada porta: toc, toc, toc, tres vegades.', 'Són 9 cops per porta, i hi ha 3 portes.'] },
    clue: 'Es fa, no es té.',
    hints: ['En Sheldon tria Spock gairebé sempre.', 'El paper i el llangardaix guanyen Spock.'],
    mount(el, api) {
      const hands = Object.keys(BEATS);
      el.innerHTML = `<div class="duel"><div class="side me"><div class="hand-box">${hand('Pedra')}</div><p class="count">Tu <b>0</b></p></div><div class="side him"><div class="hand-box">${hand('Pedra')}</div><p class="count">Sheldon <b>0</b></p></div></div><p class="msg" role="status">Tria la teva jugada.</p><div class="opts">${hands.map(h => `<button type="button" class="opt pick">${hand(h)}<span>${h}</span></button>`).join('')}</div>`;
      const [mine, his] = $$('.hand-box', el), [myScore, hisScore] = $$('.count b', el), msg = $('.msg', el);
      let me = 0, he = 0, busy = false;
      $$('.pick', el).forEach(b => b.onclick = async () => {
        if (busy || me === 3) return;
        busy = true;
        const a = b.lastElementChild.textContent, s = Math.random() < 0.6 ? 'Spock' : hands[Math.floor(Math.random() * 5)];
        mine.innerHTML = his.innerHTML = hand('Pedra'); msg.textContent = 'Pedra, paper, tisora, llangardaix...';
        if (calm) await wait(400);
        else await Promise.all([mine, his].map(x => x.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-22%)' }, { transform: 'translateY(0)' }], { duration: 320, iterations: 3, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }).finished));
        mine.innerHTML = hand(a); his.innerHTML = hand(s);
        if (a === s) msg.textContent = `Tots dos ${s}. Empat.`;
        else if (BEATS[a].includes(s)) { me++; sfx.tap(); msg.textContent = `${a} guanya ${s}. Punt per a tu.`; }
        else { he++; msg.textContent = `${s} guanya ${a}. Punt per a en Sheldon.`; }
        if (he === 3) { me = he = 0; msg.textContent += ' Bazinga: tornem a començar.'; api.fail(); }
        myScore.textContent = me; hisScore.textContent = he;
        if (me === 3) setTimeout(api.win, 1000); else busy = false;
      });
    }
  },
  {
    id: 'g5', side: 'A', c: 'violet', hash: '7a04769748fd6601d09e83e2acd439c4e7a0372e85d318b1efdfcd33fc1715e9', gate: '6c3e2fc737ee1eac94296ccc79be1c8be8d49871dd3b6e390650a0a5155aa53f',
    title: 'Nosaltres',
    intro: "Tres preguntes que només tu pots respondre, i una d'última que has d'escriure tu: què és el regal. Compte: a les tres primeres, cada error et fa esperar.",
    mount(el, api) {
      return quiz(el, api, [
        { q: 'On ens vam conèixer?', opts: ["A l'institut", 'A la universitat', 'En un concert', 'Al japo de Mollet'] },
        { q: 'Quin mes fem anys junts?', opts: ['Gener', 'Desembre', 'Febrer', 'Juny'] },
        { q: 'Quin va ser el nostre primer viatge?', opts: ['Andorra', 'València', 'Menorca', 'La Costa Brava'] },
        { pre: `<ul class="recap">${cluesOf('A').map(c => `<li>${c}</li>`).join('')}</ul><button type="button" class="btn ghost recap-btn">Rellegeix les pistes</button>`, q: 'Amb totes les pistes: què és el regal?', hints: ['Repassa què has descartat: no es menja, no es beu, no es porta posat i no es pot enterrar.', 'El regal es fa, dura pocs dies i cal maleta.'], ok: k => /viat?[gjx]|biat?[gj]|viaj|escapad|vacan|vacaci|excursi|sortid|bitllet|avio|trip/.test(k) || k.split(' ').includes('vol') }
      ]);
    }
  },
  {
    id: 'trip', side: 'A', c: 'teal',
    title: 'És un viatge',
    intro: "Sí, Clara: toca fer maletes. Tu i l'Adrià, l'estiu del 2027. Ara només falta saber cap a on, i et queden tres proves per descobrir-ho.",
    mount(el, api) {
      sfx.fanfare();
      el.innerHTML = `${CASE}<button type="button" class="btn">Cap a on?</button>`;
      $('.btn', el).onclick = api.win;
    }
  },
  {
    id: 'g9', side: 'B', c: 'ink', hash: '6443b32e18da5d70a205a1da27d472e0283d8d4efe4212c681ef4d95f94cba79', gate: 'aa0499b77bf66ae47660bb5bea9a0e87c57e74658b94c34de70639b1b4f0b5b1',
    title: 'Effy',
    intro: "L'Effy ha escrit al mirall amb pintallavis i no malgasta ni les vocals. Torna-les a la frase: toca un forat i tria la vocal. Si piques a la babalà, s'enfadarà.",
    lock: { look: 'mirror', intro: "L'Effy t'ha deixat una frase al mirall, escrita amb pintallavis. Sense resposta, ni et mira.", q: 'Soc tan fràgil que, si dius el meu nom, em trenques.', a: ['silenci', 'silencio'], hints: ["És el que més li agrada a l'Effy.", 'És el que hi ha quan ningú diu res.'] },
    clue: ["L'Effy viu en aquest país.", 'No es paga en euros.'],
    hints: ['La primera paraula és el seu nom.', "La frase és: L'Effy no diu res i ho sap tot."],
    mount(el, api) {
      const text = "L'EFFY NO DIU RES I HO SAP TOT";
      el.innerHTML = `<div class="vow"><div class="mirror"><p class="phrase">${text.split(' ').map(w => `<span class="word">${[...w].map(ch => 'AEIOU'.includes(ch) ? `<button type="button" class="slot" data-a="${ch}" aria-label="Forat buit"></button>` : `<span>${ch}</span>`).join('')}</span>`).join(' ')}</p></div><div class="keys">${[...'AEIOU'].map(v => `<button type="button" class="opt">${v}</button>`).join('')}</div><div class="angry" role="alert" hidden><div class="angry-pic"><img src="assets/img/effy.jpg" alt="L'Effy et mira amb mala cara" width="520" height="520"></div><p>L'Effy t'ha vist picar a la babalà. Respira i pensa. Tornes d'aquí a <b>5</b>.</p></div></div>`;
      const slots = $$('.slot', el), box = $('.angry', el), secs = $('.angry b', el);
      let cur, t0 = null, puts = 0, timer;
      const select = s => { cur = s; slots.forEach(x => x.classList.toggle('cur', x === s)); };
      const empty = s => { s.textContent = ''; s.setAttribute('aria-label', 'Forat buit'); };
      function angry() {
        slots.forEach(empty); select(null); box.hidden = false;
        let left = 5; secs.textContent = left;
        timer = setInterval(() => { if (--left > 0) { secs.textContent = left; return; } clearInterval(timer); box.hidden = true; select(slots[0]); }, 1000);
      }
      function put(v) {
        if (!cur) return;
        if (t0 === null) t0 = performance.now();
        puts++; cur.textContent = v; cur.setAttribute('aria-label', v); sfx.tap();
        const free = slots.filter(s => !s.textContent);
        if (free.length) return select(free.find(s => slots.indexOf(s) > slots.indexOf(cur)) || free[0]);
        const wrong = slots.filter(s => s.textContent !== s.dataset.a);
        if (!wrong.length) { select(null); setTimeout(api.win, 500); return; }
        // Under half a second between vowels is hammering the keys. One or two quick fixes are not.
        const spam = puts > 2 && performance.now() - t0 < (puts - 1) * 450;
        t0 = null; puts = 0; api.fail();
        if (spam) return angry();
        wrong.forEach(empty); select(wrong[0]);
      }
      select(slots[0]);
      slots.forEach(s => s.onclick = () => { if (box.hidden) select(s); });
      $$('.keys .opt', el).forEach(b => b.onclick = () => put(b.textContent));
      const onKey = e => { const v = e.key.toUpperCase(); if (v.length === 1 && 'AEIOU'.includes(v) && !$('dialog[open]')) put(v); };
      document.addEventListener('keydown', onKey);
      return () => { document.removeEventListener('keydown', onKey); clearInterval(timer); };
    }
  },
  {
    id: 'g10', side: 'B', c: 'teal', hash: 'a5be5f88534bf562d24d7dd3fec86a5815aa53db9a96c322c53202bc385d44cc', gate: 'c684d1c2d62b00c810a9ba7fe69a9f91305c89b4a7f715c23015802c878089aa',
    title: 'La ràdio',
    intro: "Entre tant de soroll hi ha dues emissores que són teves. Gira la roda de la ràdio a poc a poc fins que les trobis totes dues.",
    clue: ["Les teves bandes són d'allà.", 'Comença per L.'],
    hints: ["Una emissora és cap al 91. L'altra, passat el 104.", 'Són al 91.3 i al 104.6.'],
    mount(el, api) {
      const stations = [{ f: 91.3, name: 'Duran Duran', song: 'duran', notes: [392, 494, 587, 784] }, { f: 104.6, name: 'The Smiths', song: 'smiths', notes: [330, 415, 494, 659] }];
      el.innerHTML = `<div class="radio"><i class="grille"></i><div class="tuner"><div class="scale"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span><i class="needle"></i></div><output class="freq">98.0 FM</output><div class="knob" role="slider" tabindex="0" aria-label="Roda de la ràdio" aria-valuemin="87.5" aria-valuemax="108" aria-valuenow="98"><i></i></div></div></div><p class="msg" role="status">Només se sent soroll.</p><ul class="stations">${stations.map(s => `<li>${s.name}: <b>per trobar</b></li>`).join('')}</ul>`;
      const wheel = $('.knob', el), grip = $('.knob i', el), needle = $('.needle', el), scale = $('.scale', el), freq = $('.freq', el), msg = $('.msg', el), rows = $$('.stations b', el);
      let f = 98, rot = 0, src, gain, on = null;
      const moveNeedle = () => needle.style.transform = `translateX(${(f - 87.5) / 20.5 * (scale.clientWidth - 3)}px)`;
      function tune(deg) {
        rot += deg; f = Math.min(108, Math.max(87.5, f + deg / 60));   // one full turn is 6 MHz
        grip.style.transform = `rotate(${rot}deg)`; moveNeedle();
        freq.textContent = f.toFixed(1) + ' FM'; wheel.setAttribute('aria-valuenow', f.toFixed(1));
        if (!src) { src = noiseSource(); src.loop = true; gain = audio().createGain(); src.connect(gain).connect(audio().destination); src.start(); }
        const s = stations.reduce((a, b) => Math.abs(a.f - f) < Math.abs(b.f - f) ? a : b), dist = Math.abs(s.f - f), inRange = dist < 0.5;
        gain.gain.value = muted ? 0 : 0.035 * Math.min(1, dist / 0.5);
        if (!inRange) { if (on) { songs[on.song]?.pause(); on = null; } msg.textContent = 'Només se sent soroll.'; return; }
        const vol = 1 - dist / 0.5;
        if (on !== s) { on = s; s.real = playSong(s.song, vol); } else if (songs[s.song]) songs[s.song].volume = vol;
        if (dist > 0.15) { msg.textContent = 'Se sent alguna cosa. Afina una mica més.'; return; }
        msg.textContent = `Sona ${s.name}.`;
        if (s.found) return;
        s.found = true; rows[stations.indexOf(s)].textContent = 'trobada';
        if (!s.real) s.notes.forEach((n, i) => tone(n, 0.25, 'triangle', i * 0.1));
        if (stations.every(s => s.found)) setTimeout(api.win, 2600);
      }
      knob(wheel, tune, 6);
      moveNeedle();
      const nag = setInterval(() => api.fail(true), 15000);
      return () => { clearInterval(nag); src?.stop(); };
    }
  },
  {
    id: 'g12', side: 'B', c: 'ink', hash: '9b40482e3a260bc278ef8493f5323fda9efc8df8544fdc4a3b3d17200ea239cf', gate: '9985e496df7a8eff158ee113471c3f11722ea8f9f89ba7f215d2446cbbe544f6',
    title: 'Sortides',
    intro: 'Aeroport de Barcelona, estiu del 2027. Tens totes les pistes al panell. Escriu el destí i embarca.',
    mount(el, api) {
      const s = this, hints = ['És una capital europea on no es paga en euros.', 'Té set lletres i hi falten les vocals: L\u00a0_\u00a0N\u00a0D\u00a0R\u00a0_\u00a0S.'];
      el.innerHTML = `<div class="board"><p class="board-top"><span>BCN</span><span>Sortides</span></p><ul>${cluesOf('B').map(c => `<li>${c}</li>`).join('')}</ul></div><form class="dest"><p class="msg" role="status"></p><label for="dest">Destí</label><input id="dest" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false"><button class="btn">Embarca</button></form>`;
      $('.dest', el).onsubmit = async e => {
        e.preventDefault();
        // Any word may be the city, so "A Londres" and "Londres." are right too.
        const words = answerKey($('#dest', el).value).split(' ').filter(Boolean);
        if (!words.length) { $('.msg', el).textContent = 'Escriu un destí.'; return; }
        const hashes = await Promise.all(words.map(w => sha('g12:' + norm(w))));
        if (hashes.some(hx => hx === s.hash || hx === 'b849d777aff173db4da78be35b639d72f08425da4252b181ebc85088f31bc35c')) return api.win();
        api.fail(); $('.msg', el).textContent = 'Aquest vol no surt. ' + nudge(api.fails(), hints, 'Torna-hi.'); $('#dest', el).select();
      };
    }
  },
  {
    id: 'fin', side: 'B', c: 'paper',
    title: 'Londres, Clara',
    intro: "Ens n'anem a Londres l'estiu del 2027, tu i l'Adrià. I sí: a Londres hi ha Sephora.",
    mount(el) {
      sfx.fanfare();
      el.innerHTML = `<div class="pass"><div class="pass-main"><dl><div><dt>Passatgera</dt><dd>Clara</dd></div><div><dt>Acompanyant</dt><dd>Adrià</dd></div><div><dt>Data</dt><dd>Estiu 2027</dd></div><div><dt>Seient</dt><dd>1A, finestra</dd></div></dl><p class="route"><b>BCN</b><i aria-hidden="true"></i><span class="sr">cap a</span><b>LON</b></p></div><div class="pass-stub"><p>Regal de l'Adrià</p><div class="barcode" aria-hidden="true"></div></div></div><button type="button" class="btn ghost" id="again">Torna a començar</button>`;
      $('#again', el).onclick = () => { if (confirm('Vols esborrar el progrés i tornar a la primera prova?')) go(0); };
      if (calm) return;
      const colors = ['#E0176E', '#FFCF33', '#0FA89B', '#5A3BD1', '#F26A1B'];
      for (let i = 0; i < 70; i++) {
        const p = document.createElement('i'); p.className = 'confetti';
        p.style.cssText = `left:${Math.random() * 100}vw;background:${colors[i % 5]}`;
        document.body.append(p);
        p.animate([{ transform: 'translateY(-10vh) rotate(0)' }, { transform: `translateY(110vh) rotate(${Math.random() * 720 - 360}deg)` }], { duration: 2200 + Math.random() * 2200, delay: Math.random() * 900, easing: 'linear', fill: 'backwards' }).onfinish = () => p.remove();
      }
    }
  }
];

/* ---------- motor ---------- */
const KEY = 'clara-regal-3';
const main = $('#main'), scene = $('#scene'), bar = $('.bar'), bSkip = $('#bSkip'), bSound = $('#bSound'), dSkip = $('#dSkip'), dClues = $('#dClues');
let st = { i: 0 }, fails = 0, token = 0, cleanup, finish;
try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch { /* see save() */ }
if (!STEPS[st.i]) st.i = 0;

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
// side A is the hunt for what the gift is; side B, for where. A step may give one clue or two.
function cluesOf(side) { return STEPS.slice(0, st.i + (st.won === STEPS[st.i].id ? 1 : 0)).filter(s => s.side === side).flatMap(s => s.clue || []); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* private mode: play without saving */ } }

function go(i) {
  st.i = i; st.open = st.won = null;
  save(); render();
}

// A game taller than the room the screen leaves it shrinks to fit, so no challenge needs scrolling.
function fit() {
  const g = $('.game', main);
  g.style.transform = g.style.marginBottom = '';
  const h = g.offsetHeight, over = document.documentElement.scrollHeight - innerHeight;
  if (over <= 0 || !h) return;
  // Below this scale the game is too small to play: the page scrolls instead.
  const k = Math.max(0.6, 1 - over / h);
  g.style.transform = `scale(${k})`; g.style.marginBottom = `${h * (k - 1)}px`;
}
const fitter = new ResizeObserver(fit);
addEventListener('resize', fit);

function render() {
  cleanup?.(); stopSongs(); fails = 0;
  const s = STEPS[st.i], tok = ++token;
  // A gate shuts a step until she types its password. Behind the gate, a riddle guards some games:
  // until she solves it, the step shows the riddle, which gives its own hints.
  const won = st.won === s.id, shut = !!s.gate && !won && st.key !== s.id;
  const lock = shut ? GATE : s.lock && !won && st.open !== s.id ? s.lock : null, hints = lock ? null : s.hints;
  // Shut, the step borrows the cover's backdrop, so nothing gives the challenge behind it away.
  document.body.dataset.c = lock?.c || s.c; document.body.dataset.s = shut ? 'gate' : s.id;
  // A locked step may look different until its riddle is solved: the boutique is black and white.
  document.body.toggleAttribute('data-locked', !!lock);
  scene.innerHTML = shut ? '' : s.scene || '';
  bar.classList.toggle('off', !!s.bare);
  bSkip.hidden = !s.hash || shut;
  main.innerHTML = `<h1>${lock?.title || s.title}</h1><p class="intro">${lock ? lock.intro : s.intro}</p><div class="game"></div><p class="hint" role="status"></p>`;
  // A challenge puts its text beside the game on a wide screen; the cover and the two reveals stay centred.
  main.classList.toggle('split', !!s.hash);
  main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter');
  scrollTo(0, 0);
  const el = $('.game', main), hint = $('.hint', main);
  fitter.disconnect(); fitter.observe(el); fitter.observe(hint);
  // A timer from a step she already left must not touch the next one.
  const live = f => (...a) => { if (tok === token) f(...a); };
  // Winning and skipping with the password end the step the same way.
  const card = clues => {
    el.innerHTML = `<div class="clue"><h2>${clues.length > 1 ? 'Has guanyat dues pistes' : 'Has guanyat una pista'}</h2>${clues.map(c => `<p>${c}</p>`).join('')}<button type="button" class="btn">Següent prova</button></div>`;
    const b = $('.btn', el); b.onclick = () => go(st.i + 1); b.focus();
  };
  finish = live(() => {
    token++; cleanup?.(); cleanup = null;
    const clues = [].concat(s.clue || []);
    if (!clues.length) return go(st.i + 1);
    sfx.ok(); hint.textContent = '';
    if (s.song) playSong(s.song, 0.9);
    // Saved now, so a reload on this card does not make her win the game again.
    st.won = s.id; save();
    card(clues);
  });
  if (won) { cleanup = null; card([].concat(s.clue)); return; }
  const api = {
    fails: () => fails,
    win: finish,
    fail: live(quiet => {
      if (!quiet) sfx.bad();
      fails++;
      if (hints && (fails === 3 || fails === 6)) hint.textContent = hints[fails === 3 ? 0 : 1];
    })
  };
  cleanup = (shut ? gate(el, s, live(() => { st.key = s.id; save(); render(); })) : lock ? riddle(el, api, lock, live(() => { st.open = s.id; save(); render(); })) : s.mount(el, api)) || null;
}

bSound.onclick = () => { muted = !muted; if (muted) stopSongs(); bSound.setAttribute('aria-pressed', String(!muted)); bSound.textContent = muted ? 'Sense so' : 'So'; };
$('#bClues').onclick = () => {
  const html = ['A', 'B'].map(side => { const c = cluesOf(side); return c.length ? `<h3>${side === 'A' ? 'Què és el regal' : 'On és'}</h3><ul>${c.map(x => `<li>${x}</li>`).join('')}</ul>` : ''; }).join('');
  $('#cluesList').innerHTML = html || '<p>Encara no tens cap pista. Guanya un repte i en tindràs la primera.</p>';
  dClues.showModal();
};
bSkip.onclick = () => { $('#pwd').value = ''; $('#pwdErr').textContent = ''; dSkip.showModal(); };
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('#fSkip').onsubmit = async e => {
  e.preventDefault();
  const s = STEPS[st.i];
  if (await sha(s.id + ':' + norm($('#pwd').value)) !== s.hash) { $('#pwdErr').textContent = "Aquesta contrasenya no és la d'aquest repte. Torna-la a escriure o demana-la a l'Adrià."; return; }
  dSkip.close(); finish();
};

render();
