'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- so sintetitzat ---------- */
let ac, muted = false, noiseBuf;
// Safari also leaves it 'interrupted' after a call or a locked screen, not only 'suspended'.
function audio() { ac ??= new AudioContext(); if (ac.state !== 'running') ac.resume().catch(() => {}); return ac; }
// A phone lets sound start only inside a tap, and stops it when the screen locks. Every tap wakes it; old iPhones need a sound to start: a silent one.
for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => {
  const c = audio();
  if (c.state !== 'running') { const b = c.createBufferSource(); b.buffer = c.createBuffer(1, 1, c.sampleRate); b.connect(c.destination); b.start(); }
}, { capture: true, passive: true });
// Before her first tap the phone keeps sound asleep: what a game plays then would pile up and burst out at the tap, so it is not played.
const callat = () => muted || navigator.userActivation?.hasBeenActive === false;
// f2 slides the pitch from f to f2 over the note.
function tone(f, d = 0.12, type = 'sine', t0 = 0, g = 0.15, f2) {
  if (muted) return;
  const c = audio(), o = c.createOscillator(), a = c.createGain(), t = c.currentTime + t0;
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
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
// Apple allows about 20 searches a minute and Andorra alone has 17 songs, so the songs whose Apple id is known (by the key their
// game gives them) all come in ONE request, the same on every load. A song with no id here, or that Apple no longer lists under
// its id, is searched by name.
const songs = {};
const SONG_ID = { stronger: 1442846328, heartless: 1441410309, gold: 1440763833, runaway: 1443160699, flashing: 1442846712, smiths: 799995891, light: 800157892, ask: 6787102153, panic: 802231070, bigmouth: 800132386, duran: 693584839, hungry: 693610779, girls: 697655300, ordinary: 696247422, prayer: 693610832, kanye: 1442966474, kanye2: 1442966478 };
let previes = null;
function loadSong(key, artist, track) {
  if (key in songs) return;
  songs[key] = null;
  const posa = url => { if (songs[key]) return; const a = new Audio(url); a.preload = 'auto'; a.loop = true; songs[key] = a; };
  const cerca = () => fetch('https://itunes.apple.com/search?' + new URLSearchParams({ term: artist + ' ' + track, media: 'music', entity: 'song', limit: 25 }))
    .then(r => r.json())
    .then(d => {
      // Apple writes titles its own way ("Girls On Film", "Gold Digger (feat. …)", "Ask (2011 Remaster)", "Kanye West & Pusha T"):
      // the exact title wins; failing that, the studio take whose title only adds such a tail.
      const t = track.toLowerCase(), seus = d.results.filter(x => x.previewUrl && x.artistName.toLowerCase().startsWith(artist.toLowerCase()));
      const hit = seus.find(x => x.trackName.toLowerCase() === t) || seus.find(x => {
        const n = x.trackName.toLowerCase(), cua = n.slice(t.length);
        return n.startsWith(t) && /^\s*[([]/.test(cua) && !/live|remix|demo|session|version|edit|take/.test(cua);
      });
      if (hit) posa(hit.previewUrl);
    })
    .catch(() => { /* offline or blocked: synth fallback */ });
  if (!SONG_ID[key]) return cerca();
  previes ||= fetch('https://itunes.apple.com/lookup?id=' + Object.values(SONG_ID).join(',')).then(r => r.json()).then(d => d.results || []);
  // A request that failed is forgotten, so a game that asks again later (Andorra does) gets a new try instead of the old failure.
  previes.then(rs => { const x = rs.find(x => x.trackId === SONG_ID[key]); x?.previewUrl ? posa(x.previewUrl) : cerca(); }, () => { previes = null; });
}
loadSong('duran', 'Duran Duran', 'Rio');
loadSong('smiths', 'The Smiths', 'This Charming Man');
loadSong('kanye', 'Kanye West', 'Father Stretch My Hands, Pt. 1');
// iOS only lets a sound start later if that same element first played inside a tap.
addEventListener('pointerdown', () => {
  for (const a of Object.values(songs)) {
    if (!a || a.unlocked) continue;
    a.unlocked = true;
    // One that already sounds needs no unlocking, and muting it would cut the song for a moment.
    if (!a.paused) continue;
    a.muted = true;
    a.play().then(() => { if (a.muted) { a.pause(); a.muted = false; } }).catch(() => { a.unlocked = false; a.muted = false; });
  }
}, true);
function playSong(key, vol = 1) {
  const a = songs[key];
  if (!a || muted) return false;
  a.muted = false; a.volume = vol; a.play().catch(() => {});
  return true;
}
function stopSongs() { for (const a of Object.values(songs)) a?.pause(); }

/* ---------- so gravat ---------- */
// name: [takes, volume]. A game adds its own with Object.assign(SONS, {...}); a sound with several takes is name-1.mp3, name-2.mp3...
const SONS = {};
const bytes = {}, takes = {};
// A download that fails is forgotten, so the next time that sound plays it is fetched again instead of staying silent all session.
const file = f => bytes[f] ??= fetch(`assets/sons/${f}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).catch(e => { delete bytes[f]; throw e; });
// Plays one take at random. g is the volume (1 is normal) and rate bends the pitch, so the same take does not sound twice the same.
function snd(name, g = 1, rate = 1) {
  if (callat() || !SONS[name]) return;
  const [n, level] = SONS[name], f = n > 1 ? `${name}-${1 + Math.floor(Math.random() * n)}` : name, c = audio();
  // Decoding empties the bytes it is given: it gets a copy, so a retry still has something to decode.
  (takes[f] ??= file(f).then(b => c.decodeAudioData(b.slice(0))).catch(e => { delete takes[f]; throw e; })).then(buf => {
    const src = c.createBufferSource(), a = c.createGain();
    src.buffer = buf; src.playbackRate.value = rate; a.gain.value = g * level;
    src.connect(a).connect(c.destination); src.start();
  }).catch(() => { /* a sound that did not load is a silence, not an error */ });
}
// Fetched once the page is up, so the first sound does not arrive late.
addEventListener('load', () => { for (const [k, [n]] of Object.entries(SONS)) for (let i = 1; i <= n; i++) file(n > 1 ? `${k}-${i}` : k).catch(() => {}); });

/* ---------- cares ---------- */
// The badges Adrià makes of each person. Until a badge exists, a silhouette stands in.
const FACE_ANON = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#A6EBFF" stroke="#1C2147" stroke-width="2"/><circle cx="32" cy="26" r="11" fill="#1C2147"/><path d="M12 56q4-17 20-17t20 17" fill="#1C2147"/></svg>');
const face = who => `<img class="face" src="assets/img/cares/${who}.webp" alt="" draggable="false" onerror="this.onerror=null;this.src=FACE_ANON">`;

// An anime close-up ("primer pla"): the speaker's face crosses the game in a tilted band with speed lines and one short line, for about a second.
// who: a badge name for face() ('clara', 'clara-rara', 'paula'...) or ready markup (an <svg> face the game draws). Decorative: it never takes a click,
// so the game still says the line in its talk box.
const PP_COLOR = { clara: 'var(--pink)', adria: 'var(--sky-b)', paula: '#9C7CF0', polete: '#4FAE5C', bruce: '#3D4F86' };
function primerPla(who, text = '', ms = 1300) {
  const game = $('main .game');
  if (!game) return;
  game.querySelector('.pp')?.remove();
  const svg = who.trim().startsWith('<');
  const color = PP_COLOR[svg ? '' : who.split('-')[0]] || 'var(--yellow)';
  game.insertAdjacentHTML('beforeend', `<div class="pp" aria-hidden="true" style="--pp-c:${color};--pp-ms:${ms}ms"><div class="pp-banda"><span class="pp-cara">${svg ? who : face(who)}</span>${text ? `<p class="pp-text">${text}</p>` : ''}</div></div>`);
  const pp = game.lastElementChild;
  hiss(0.28, 0.05, 1800); tone(260, 0.22, 'sawtooth', 0, 0.025, 760);
  setTimeout(() => pp.remove(), ms);
}

// Story lines wait for her, so she always has time to read them. seguent(vn) puts a "Següent" button on a talk box and resolves when
// she presses it: the button, the box itself, Enter or Space. A press does not count while a close-up covers the box, or in the first
// moment after the button appears, so a line cannot be skipped unseen. Calling it again on the same box, or removing its .vn-seg,
// drops the wait that was pending (that promise never resolves), and so does leaving the game.
function seguent(vn) {
  return new Promise(res => {
    vn.querySelector('.vn-seg')?.remove();
    vn.insertAdjacentHTML('beforeend', `<button type="button" class="vn-seg">${T.ui.seguent}</button>`);
    const b = vn.lastElementChild, t0 = performance.now();
    const fora = () => { removeEventListener('keydown', prem, true); vn.removeEventListener('click', prem); };
    function prem(e) {
      if (!b.isConnected) return fora();
      if (e.type === 'keydown') {
        // Enter and Space belong to whatever else has the focus (the bar's buttons, a dialog, a field).
        if ((e.key !== 'Enter' && e.key !== ' ') || (e.target !== b && e.target.closest?.('button, a, input, textarea, select, dialog'))) return;
        e.preventDefault(); e.stopPropagation();
        // A key held down is one press: its auto-repeat must not run through the lines.
        if (e.repeat) return;
      }
      if (performance.now() - t0 < 350 || $('main .game .pp')) return;
      if (e.type === 'keydown') {
        // Nor press, while it is still down, the button that takes the focus next (a phase card, the end button).
        const menja = v => {
          if (v.key !== e.key) return;
          if (v.type === 'keydown') return v.repeat && v.preventDefault();
          removeEventListener('keydown', menja, true); removeEventListener('keyup', menja, true);
        };
        addEventListener('keydown', menja, true); addEventListener('keyup', menja, true);
      }
      fora(); b.remove(); tone(660, 0.05, 'sine', 0, 0.05); res();
    }
    addEventListener('keydown', prem, true); vn.addEventListener('click', prem);
    b.focus({ preventScroll: true });
  });
}

// Each anecdote's game registers here from its own file in jocs/.
const JOCS = {};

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

// A wrong try marks the form with .no again each time, so its shake replays.
const shake = f => { f.classList.remove('no'); void f.offsetWidth; f.classList.add('no'); };
// With a mouse the field is ready to type in; on a phone the keyboard would cover the riddle.
const ready = i => { if (matchMedia('(pointer: fine)').matches) i.focus({ preventScroll: true }); };

// A riddle that guards a game. She types the answer; answerKey() forgives accents, articles and units.
function riddle(el, api, lock, open) {
  // The message sits above the field, where the phone keyboard cannot cover it, and carries the hints.
  el.innerHTML = `<form class="lock lock-${lock.look}"><p class="riddle">${lock.q}</p><p class="msg" role="status"></p><label for="ans">La teva resposta</label><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"${lock.num ? ' inputmode="numeric"' : ''}><button class="btn">Respon</button></form>`;
  const input = $('#ans', el), msg = $('.msg', el);
  ready(input);
  $('.lock', el).onsubmit = e => {
    e.preventDefault();
    const k = answerKey(input.value);
    if (!k) { msg.textContent = 'Escriu una resposta.'; return; }
    // The answer may come with other words: "27 tocs" and "un forat a terra" are right.
    if (lock.a.some(a => ` ${k} `.includes(` ${a} `))) { sfx.ok(); open(); return; }
    api.fail(); shake(e.target);
    msg.textContent = 'No és això. ' + nudge(api.fails(), lock.hints, 'Torna-hi.');
    input.select();
  };
}

/* ---------- dibuixos ---------- */
const CASE = '<svg class="case" viewBox="0 0 120 110" aria-hidden="true"><path d="M44 30V16a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v14" fill="none" stroke="#15121C" stroke-width="7"/><rect x="8" y="28" width="104" height="74" rx="10" fill="#E0176E"/><rect x="28" y="28" width="12" height="74" fill="#FFCF33"/><rect x="80" y="28" width="12" height="74" fill="#FFCF33"/><circle cx="57" cy="54" r="10" fill="#FAF8FC"/><rect x="50" y="70" width="26" height="14" rx="2" fill="#0FA89B" transform="rotate(-8 63 77)"/><rect x="20" y="102" width="14" height="6" fill="#15121C"/><rect x="86" y="102" width="14" height="6" fill="#15121C"/></svg>';
const svg = (b, box = '0 0 48 48') => `<svg viewBox="${box}" aria-hidden="true">${b}</svg>`;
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

/* ---------- els reptes d'abans ---------- */
const VELLS = [
  {
    id: 'g8', side: 'A', c: 'ink', hash: '77557c3e2f71b07b5f2b330a4e14ce593ffe9e28f15b17f99fdfe01107f71fda',
    title: 'Father, stretch my hands', song: 'kanye',
    intro: "En Kanye et deixa el sampler. Ell toca un beat i tu el repeteixes pad per pad. Són tres rondes i cada una és més llarga.",
    lock: { look: 'lcd', intro: 'En Kanye no deixa el sampler a qualsevol. Primer vol saber si tens mans per tocar-lo.', q: "Tinc cinc dits i cap os. M'estires i hi cap la teva mà.", a: ['guant', 'guants', 'guante', 'guantes'], hints: ["Es porta a l'hivern.", 'Va a parells i abriga les mans.'] },
    clue: 'No és un disc ni un concert.',
    hints: ["Mira quins pads s'il·luminen i en quin ordre. Digues-los en veu alta mentre sonen.", "T'ho poso fàcil: ara els beats són una nota més curts."],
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
    id: 'gg', side: 'A', c: 'paper', hash: 'fb39899e7ed51e9f3613e6e7f247e05330968fce61f0d3ed3d9ae575b3a3badc',
    title: 'Gossip Girl',
    intro: "Bon dia, Upper East Siders. Gossip Girl envia quatre blasts, un darrere l'altre. Cada cop que te n'arribi un, toca de qui parla.",
    lock: { look: 'phone', intro: 'El mòbil de Gossip Girl està bloquejat. La contrasenya és la resposta.', q: "Si em tens, em vols explicar. Si m'expliques, ja no em tens.", a: ['secret', 'secrets', 'secreto', 'secretos'], hints: ['A Gossip Girl no li dura mai gaire.', 'És allò que la Blair et fa prometre que no explicaràs a ningú.'] },
    clue: 'No es porta posat. XOXO.',
    hints: ["La reina de Constance porta diadema. La rossa va tornar de l'internat.", 'Blair: diadema. Serena: internat. Chuck: tres paraules. Dan: Brooklyn.'],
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
    id: 'bsk', side: 'A', c: 'orange', hash: '846e32cb5fa8dc7cc8cc116ce4fee248b3f7e038ee9aaa3d5ca714be16855518',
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
    id: 'g11', side: 'A', c: 'violet', hash: '65bc543520e8533b81c6ef41819c570aa2aeba18a95d0f2bd5ba00e8146984e3',
    title: 'Bazinga',
    scene: '<p class="chalk">E = mc²</p><p class="chalk">∂ψ / ∂t</p><p class="chalk">73</p><p class="chalk">F = G·m₁m₂ / r²</p><p class="chalk">toc toc toc</p>',
    intro: 'Pedra, paper, tisora, llangardaix, Spock. Guanya tres rondes a en Sheldon abans que ell te les guanyi a tu.',
    lock: { look: 'door', num: true, intro: 'Ets davant del 4A. En Sheldon no obre fins que algú truca com cal.', q: 'En Sheldon truca 3 cops i diu el nom, i ho repeteix 3 vegades a cada porta. Avui visita 3 portes. Quants cops truca en total?', a: ['27', 'vint i set', 'vintiset', 'veintisiete'], hints: ['A cada porta: toc, toc, toc, tres vegades.', 'Són 9 cops per porta, i hi ha 3 portes.'] },
    clue: 'No té piles ni pantalla.',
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
    id: 'g5', side: 'A', c: 'violet', hash: '7a04769748fd6601d09e83e2acd439c4e7a0372e85d318b1efdfcd33fc1715e9',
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
    id: 'g9', side: 'B', c: 'ink', hash: '6443b32e18da5d70a205a1da27d472e0283d8d4efe4212c681ef4d95f94cba79',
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
    id: 'g10', side: 'B', c: 'teal', hash: 'a5be5f88534bf562d24d7dd3fec86a5815aa53db9a96c322c53202bc385d44cc',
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
    id: 'g12', side: 'B', c: 'ink', hash: '9b40482e3a260bc278ef8493f5323fda9efc8df8544fdc4a3b3d17200ea239cf',
    title: 'Sortides',
    final: true,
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
  }
];

/* ---------- motor ---------- */
const KEY = 'clara-calendari-1';
// The clues she won before the calendar, in challenges that are no longer in it. She has them on any device.
const PLAYED = ['No és un Birkin ni cap altre bolso.', 'No és maquillatge.', 'No es menja.', 'No es beu.', 'No són diners ni res que es guardi en una caixa forta.', 'No es pot enterrar.'];
// SHA-256 of 'prova:' and 'obre:' plus Adrià's passwords: one plays as if it were a given day, the other opens the hours of the 24th early.
const PROVA = 'f6bd382cd2b85d2a5ba268ba17f4e6829cbccd0c04d98b0a6ff098ce5d497d91';
const OBRE = '1904735d9cf831dab54c24c5b4978c2406c3b9fdf9a8f58997c5d791de56db39';
// The anecdotes, in the order they happened: one a day from the 13th, open from midnight on her device. Each game is in jocs/<id>.js.
const DIES = ['andorra', 'saona', 'narbona', 'tacos', 'botigues', 'paula', 'pany', 'pasta', 'divendres', 'sofia', 'nit', 'quiz'];
// SHA-256 of '<id>:' plus the password that skips that anecdote.
const SALTA = {
  andorra: '39a4637517e34e07bc832e8d941b0b8d085f1aec55255828dbff55abf72f4d2f', saona: '677eb876cc1cbcb17ba31566e58f7b10ccdef51026605d1e74c049de01880786',
  narbona: 'e3eca66890a9efece4d7a3f0c2a3ca022d44d00548e14b4e29ddb74890b4a1b3', tacos: '4c342bbe4b6e84a5490643d2d6fb1366388d1c52c4991cbd069e512fd4cf32da',
  botigues: '6a5cc497fd1c5404784e802de70a9935873e7e45426fd1aba4dc09eb99a1c849', paula: 'df47d391794c96cbd4f9a039ea78215fa9ed74a097462b2e9022060ebdbdabad',
  pany: '617dd182beecf863dbb5019b10c3b82bb2e78f3123f89492b8dd093cf250c044', pasta: '70af0565aca7a99dd15d6e97eee207f05666e2780e111cbd5414b580851ef39b',
  divendres: 'a01a9320ffdb7a43eb2f5ea76fe9612cc61643f5dcc7640dc1adcc1a195f8c6d', sofia: 'f90c2352ae2ba112282e48b0224689c6c3880f17471bda9faf7fd13e21d00ecf',
  nit: '6f24d0e635cff85f5b474aa566906dd3de2316f25a7956f1b3825d2b35781b5e', quiz: '3b7d81fa8e2b2d8610aa4b9545546b7745edc8fb6fc44da6d442ef9f62d74f69'
};
// The challenges left from before the calendar keep their order, riddles and clues. Each hangs from a day and opens once that day's
// episode and the challenge before it are won. The 24th is the reveal: after the quiz, Nosaltres and the trip, then one at each hour.
const DIA_VELL = { g8: 17, gg: 19, bsk: 21, g11: 23, g5: 24, trip: 24, g9: 24, g10: 24, g12: 24 };
const HORA = { g9: '12:00', g10: '17:00', g12: '20:30' };
// The trip reveal follows Nosaltres and has no tag of its own in the calendar.
for (const s of VELLS) { s.day = DIA_VELL[s.id]; s.hora = HORA[s.id]; s.vell = true; s.hidden = s.id === 'trip'; }

// What London unlocks: the boarding pass. It appears when she finds it in Sortides, and stays in the album.
const regal = () => `<div class="regal"><div class="pass"><div class="pass-main"><dl><div><dt>Passatgera</dt><dd>Clara</dd></div><div><dt>Acompanyant</dt><dd>Adrià</dd></div><div><dt>Data</dt><dd>Estiu 2027</dd></div><div><dt>Seient</dt><dd>1A, finestra</dd></div></dl><p class="route"><b>BCN</b><i aria-hidden="true"></i><span class="sr">cap a</span><b>LON</b></p></div><div class="pass-stub"><p>Regal de l'Adrià</p><div class="barcode" aria-hidden="true"></div></div></div></div>`;
function confeti() {
  if (calm) return;
  const colors = ['#FF4F9A', '#FFD23F', '#2BA8FF', '#FFFFFF', '#1C2147'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i'); p.className = 'confetti';
    p.style.cssText = `left:${Math.random() * 100}vw;background:${colors[i % 5]}`;
    document.body.append(p);
    p.animate([{ transform: 'translateY(-10vh) rotate(0)' }, { transform: `translateY(110vh) rotate(${Math.random() * 720 - 360}deg)` }], { duration: 2200 + Math.random() * 2200, delay: Math.random() * 900, easing: 'linear', fill: 'backwards' }).onfinish = () => p.remove();
  }
}

// The album, open any time from the calendar: the keepsake of every episode she has won and a hole for the rest; after London, the pass.
// A hole leads to its episode once that day has come; before, it is only a number.
const ALBUM = {
  id: 'album', bare: true,
  mount(el, api, t) {
    if (st.won.g12) $('.intro', main).innerHTML = t.regal;
    el.innerHTML = `${st.won.g12 ? regal() : ''}<ol class="album">${STEPS.filter(s => !s.vell && s !== ALBUM).map(s => `<li>${st.won[s.id] ? episode(s) : obert(s) ? `<a class="forat" href="#${s.id}">${s.day}</a>` : `<span class="forat">${s.day}</span>`}</li>`).join('')}</ol>`;
  }
};

const main = $('#main'), scene = $('#scene'), bHome = $('#bHome'), bSkip = $('#bSkip'), bSound = $('#bSound'), dSkip = $('#dSkip'), dClues = $('#dClues'), dHora = $('#dHora');
let STEPS, st = { won: {}, open: {} }, fails = 0, token = 0, cleanup, finish, again = false, fake = null, rellotge;
try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* see save() */ }

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* private mode: play without saving */ } }
const now = () => fake || new Date();
// Side A is what the gift is; side B, where. A challenge may give one clue or two.
const cluesOf = side => [...(side === 'A' ? PLAYED : []), ...VELLS.filter(s => s.side === side && st.won[s.id]).flatMap(s => s.clue || [])];
// The keepsake of an anecdote: the title card between two halves of an anime episode.
const episode = s => `<figure class="eyecatch"><div class="card">${s.pic || ''}<p class="ep">${T.cal.episodi.replace('{n}', s.day)}</p></div><figcaption>${T[s.id].peu}</figcaption></figure>`;
// The challenge before: the trip reveal is an interlude, so missing it never blocks the one after.
const anterior = s => VELLS.slice(0, VELLS.indexOf(s)).filter(x => !x.hidden).pop();
// A step of the 24th still before its hour. Adrià's password skips the hours, never the order or the day.
const espera = s => !!s.hora && !st.clau && !isOpen(s.day, now(), ...s.hora.split(':').map(Number));
// Why a step is shut ('' if open): its day has not come, that day's episode or the challenge before is not won, or its hour has not come.
function tancat(s) {
  if (s === ALBUM) return '';
  if (!isOpen(s.day, now())) return 'dia';
  if (!s.vell) return '';
  const p = anterior(s);
  return !st.won[DIES[s.day - 13]] ? 'episodi' : p && !st.won[p.id] ? 'abans' : espera(s) ? 'hora' : '';
}
const obert = s => !tancat(s);
const motiu = (s, why) => ({ dia: T.cal.shut, episodi: T.cal.primer, abans: T.cal.abans, hora: T.cal.hora })[why].replace('{n}', s.day).replace('{h}', s.hora);

// The screen on show lives in the address (#andorra; nothing is the calendar), so the phone's back button works.
const step = () => STEPS.find(s => s.id === location.hash.slice(1));
function go(id = '') { if (location.hash.slice(1) === id) render(); else location.hash = id; }
addEventListener('hashchange', () => render());
// Left open overnight, the calendar opens the new day when she comes back to it.
document.addEventListener('visibilitychange', () => { if (!document.hidden && !step()) render(); });

// A game taller than the room the screen leaves it shrinks to fit, so no challenge needs scrolling.
function fit() {
  // The album is long on purpose: it scrolls.
  const g = $('.game:not(.free)', main);
  if (!g) return;
  g.style.transform = g.style.marginBottom = '';
  // The entry slide holds main a little low for a moment: that offset is not overflow (rounded up, as scrollHeight is whole pixels).
  const h = g.offsetHeight, over = document.documentElement.scrollHeight - innerHeight - Math.ceil(Math.max(0, new DOMMatrix(getComputedStyle(main).transform).m42));
  if (over <= 0 || !h) return;
  // Below this scale the game is too small to play: the page scrolls instead.
  const k = Math.max(0.6, 1 - over / h);
  g.style.transform = `scale(${k})`; g.style.marginBottom = `${h * (k - 1)}px`;
}
const fitter = new ResizeObserver(fit);
addEventListener('resize', fit);
// The entry slide and late web fonts change the height after the first measure: measure again once they settle.
main.addEventListener('animationend', e => { if (e.target === main) fit(); });
document.fonts?.addEventListener('loadingdone', fit);

const KEY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M11.7 12H22M18.5 12v4M21.5 12v3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

function slip(s, avui) {
  const why = tancat(s), won = st.won[s.id], cls = `${won ? ' won' : ''}${why ? ' shut' : ''}${why === 'episodi' ? ' episodi' : ''}`;
  // An old challenge hangs from its day as a tag, showing its hour while it waits for it; once its day has come, a dashed tag waits for the episode.
  // Only the number shows on a door, so what is behind it stays a surprise.
  if (s.vell) {
    const hora = !won && espera(s);
    return `<button type="button" class="tag${cls}${hora ? ' hora' : ''}" data-id="${s.id}" aria-label="${s.day}${s.hora ? ', ' + s.hora : ''}: ${won ? T.cal.won : T.cal.repte}${!won && why ? '. ' + motiu(s, why) : ''}">${won ? T.cal.won : hora ? s.hora : KEY_ICON}</button>`;
  }
  const label = won ? T.cal.won : why ? T.cal.closed : T[s.id]?.title;
  return `<button type="button" class="door${cls}${avui && !won ? ' avui' : ''}" data-id="${s.id}" aria-label="${s.day}: ${label}"><b>${s.day}</b>${won ? `<span>${T.cal.won}</span>` : avui ? `<small>${T.cal.avui}</small>` : ''}</button>`;
}

// Where the 25th was: a strip of twelve frames that fills as she wins episodes, with the boarding pass once London is found.
function tira() {
  const n = DIES.filter(id => st.won[id]).length;
  return `<button type="button" class="door llibre" data-id="album" aria-label="${T.cal.album}: ${T.cal.records.replace('{n}', n)}${st.won.g12 ? ', ' + T.cal.ambRegal : ''}"><b>${T.cal.album}</b><i class="tira">${DIES.map(id => `<i${st.won[id] ? ' class="ple"' : ''}></i>`).join('')}</i>${st.won.g12 ? '<small>BCN–LON</small>' : ''}</button>`;
}

function cover() {
  document.body.classList.add('anime'); document.body.dataset.c = 'cel'; document.body.dataset.s = 'cal'; document.body.removeAttribute('data-locked');
  scene.innerHTML = '';
  bHome.hidden = bSkip.hidden = true;
  fitter.disconnect();
  main.classList.remove('split');
  const d = now(), avui = d.getFullYear() === 2026 && d.getMonth() === 11 ? d.getDate() : 0;
  // The 24th hangs its chain of tags in a row of its own: the reveal, in order, each with its hour while it waits.
  const dia = n => { const [door, ...tags] = STEPS.filter(s => s.day === n && !s.hidden), t = tags.map(s => slip(s)).join(''); return slip(door, n === avui) + (n === 24 ? `<span class="cadena">${t}</span>` : t); };
  main.innerHTML = `<h1>${T.cal.title}</h1><p class="intro">${T.cal.intro}</p><ol class="cal">${DIES.map((_, i) => `<li${i === 11 ? ' class="li-24"' : ''}>${dia(13 + i)}</li>`).join('')}<li class="li-album">${tira()}</li></ol><p class="hint" role="status"></p>`;
  main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter');
  $$('[data-id]', main).forEach(b => b.onclick = () => {
    const s = STEPS.find(x => x.id === b.dataset.id), why = tancat(s);
    if (!why) return go(s.id);
    sfx.clack();
    if (why !== 'dia' && espera(s)) return hora(s, why);
    $('.hint', main).textContent = motiu(s, why);
  });
  // Left open on the 24th, the calendar opens each hour's tag when it comes.
  clearTimeout(rellotge);
  const prox = Math.min(...STEPS.filter(espera).map(s => new Date(2026, 11, s.day, ...s.hora.split(':').map(Number)) - now()));
  if (!fake && prox < 864e5) rellotge = setTimeout(() => step() || render(), prox + 500);
}

// A tag of the 24th before its hour: when it opens (and what comes first: the day's episode or the tags before), and the box for Adrià's password.
let esperant;
function hora(s, why) {
  esperant = s;
  $('#clau').value = ''; $('#clauErr').textContent = '';
  const primer = { episodi: T.cal.primerEpisodi, abans: T.cal.primerAbans }[why];
  $('#horaMotiu').textContent = motiu(s, 'hora') + (primer ? ' ' + primer.replace('{n}', s.day) : '');
  dHora.showModal();
}

function render() {
  cleanup?.(); cleanup = null; stopSongs(); fails = 0;
  const s = step(), tok = ++token;
  if (!s || !obert(s)) return cover();
  const t = T[s.id] || s, won = st.won[s.id] && !again;
  again = false;
  // A riddle guards some old challenges until she solves it.
  const lock = s.lock && !won && !st.open[s.id] ? s.lock : null, hints = lock ? null : t.hints;
  // The calendar and the anecdotes are a TV anime; an old challenge keeps its own look until its redrawing in jocs/vells/ arrives.
  const anime = !s.vell || !!s.anime;
  document.body.classList.toggle('anime', anime);
  document.body.dataset.c = anime ? 'cel' : lock?.c || s.c || 'cel'; document.body.dataset.s = s.id;
  // A locked step may look different until its riddle is solved: the boutique was black and white.
  document.body.toggleAttribute('data-locked', !!lock);
  scene.innerHTML = !anime ? s.scene || '' : '';
  bHome.hidden = false; bSkip.hidden = !s.hash || !s.mount || won;
  const intro = lock ? lock.intro : s.mount ? t.intro : T.ui.soon;
  // In the anime look the hint sits above the game: on a narrow screen it takes the place of the intro, so the game does not move when it appears.
  main.innerHTML = !anime
    ? `<h1>${lock?.title || t.title}</h1><p class="intro">${intro}</p><div class="game"></div><p class="hint" role="status"></p>`
    : `<h1>${lock?.title || t.title}</h1><p class="intro">${intro}</p><p class="hint" role="status"></p><div class="game${s.bare ? ' free' : ''}"></div>`;
  // A challenge puts its text beside the game on a wide screen.
  main.classList.toggle('split', !!s.mount && !s.bare);
  main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter');
  scrollTo(0, 0);
  const el = $('.game', main), hint = $('.hint', main);
  fitter.disconnect(); fitter.observe(el); fitter.observe(hint);
  const home = `<button type="button" class="btn" data-home>${T.ui.back}</button>`;
  const denou = `<button type="button" class="btn ghost" data-again>${T.ui.again}</button>`;
  if (!s.mount) { el.innerHTML = home; $('[data-home]', el).onclick = () => go(); return; }
  // An old challenge with nothing to give leads on to the next one if it is open (Nosaltres to "it is a trip"), or else to the calendar.
  const passa = s.vell && !s.clue && !s.final;
  const onward = () => { const n = VELLS[VELLS.indexOf(s) + 1]; go(n && obert(n) ? n.id : ''); };
  // A timer from a screen she already left must not touch the next one.
  const live = f => (...a) => { if (tok === token) f(...a); };
  // Winning and skipping with the password end a challenge the same way: an anecdote with its keepsake, an old challenge with its clue,
  // and Sortides with the gift itself: the boarding pass.
  const card = () => {
    bSkip.hidden = true;
    if (s.final) {
      $('h1', main).innerHTML = T.regal.title; $('.intro', main).innerHTML = T.regal.intro;
      el.innerHTML = `${regal()}<div class="row">${home}</div>`;
    } else if (s.vell) {
      const clues = [].concat(s.clue);
      // The clue stays, and the game can be played again: without the button a won challenge would never show its game any more.
      el.innerHTML = `<div class="clue"><h2>${clues.length > 1 ? T.ui.dues : T.ui.una}</h2>${clues.map(c => `<p>${c}</p>`).join('')}<div class="row">${home}${denou}</div></div>`;
    } else {
      el.innerHTML = `${episode(s)}<div class="row">${home}${denou}</div>`;
    }
    if (!s.final) $('[data-again]', el).onclick = () => { again = true; render(); };
    $('[data-home]', el).onclick = () => go();
    $('[data-home]', el).focus({ preventScroll: true });
  };
  finish = live(() => {
    token++; cleanup?.(); cleanup = null;
    hint.textContent = '';
    // Saved now, so a reload on the card does not make her win the game again.
    st.won[s.id] = 1; save();
    if (passa) return onward();
    if (s.final) { sfx.fanfare(); confeti(); } else sfx.ok();
    if (s.song) playSong(s.song, 0.9);
    card();
  });
  if (won) return passa ? onward() : card();
  const api = {
    fails: () => fails,
    win: finish,
    // The game is won but its closing lines still wait for her "Següent": saved now, so leaving before the keepsake does not lose the win.
    guanyat: live(() => { st.won[s.id] = 1; save(); }),
    fail: live(quiet => {
      if (!quiet) sfx.bad();
      fails++;
      if (hints && (fails === 3 || fails === 6)) hint.textContent = hints[fails === 3 ? 0 : 1];
    })
  };
  cleanup = (lock ? riddle(el, api, lock, live(() => { st.open[s.id] = 1; save(); render(); })) : s.mount(el, api, t)) || null;
}

bHome.onclick = () => go();
bSound.onclick = () => { muted = !muted; if (muted) stopSongs(); bSound.setAttribute('aria-pressed', String(!muted)); bSound.textContent = muted ? T.ui.noSo : T.ui.so; };
$('#bClues').onclick = () => {
  $('#cluesList').innerHTML = ['A', 'B'].map(side => { const c = cluesOf(side); return c.length ? `<h3>${side === 'A' ? T.ui.que : T.ui.on}</h3><ul>${c.map(x => `<li>${x}</li>`).join('')}</ul>` : ''; }).join('');
  dClues.showModal();
};
bSkip.onclick = () => { $('#pwd').value = ''; $('#pwdErr').textContent = ''; dSkip.showModal(); };
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('#fSkip').onsubmit = async e => {
  e.preventDefault();
  const s = step();
  if (!s || await sha(s.id + ':' + norm($('#pwd').value)) !== s.hash) { $('#pwdErr').textContent = T.ui.badPwd; return; }
  dSkip.close(); finish();
};
// Adrià's password opens the hours of the 24th for good; the tag she tapped opens if nothing else keeps it shut.
$('#fHora').onsubmit = async e => {
  e.preventDefault();
  if (await sha('obre:' + norm($('#clau').value)) !== OBRE) { $('#clauErr').textContent = T.ui.badPwd; return; }
  st.clau = 1; save();
  dHora.close();
  const why = tancat(esperant);
  if (!why) return go(esperant.id);
  render(); $('.hint', main).textContent = motiu(esperant, why);
};

// The games in jocs/ register themselves after this file loads, so the calendar is put together once the page is parsed.
// ?prova=PASSWORD:2026-12-20 plays as if it were noon on that day, ?prova=PASSWORD:2026-12-24T21:00 at that hour.
// It lives in memory only, so her phone cannot get stuck in it.
addEventListener('DOMContentLoaded', async () => {
  // An old challenge redrawn in jocs/vells/<id>.js replaces its game and texts, keeps its riddle and clues, and turns anime.
  for (const s of VELLS) if (JOCS[s.id]) Object.assign(s, JOCS[s.id], { anime: true });
  STEPS = [...DIES.map((id, i) => ({ id, day: 13 + i, hash: SALTA[id], ...JOCS[id] })), ...VELLS, ALBUM];
  const [pwd, ...at] = (new URLSearchParams(location.search).get('prova') || '').split(':'), day = at.join(':');
  if (day && await sha('prova:' + norm(pwd)) === PROVA) {
    fake = new Date(day.includes('T') ? day : day + 'T12:00');
    if (isNaN(fake)) fake = null;
  }
  render();
});
