// Old challenge g5 (the 24th, after the quiz), "Nosaltres", redrawn as a TV quiz show: Adrià hosts, a floor manager
// with headphones holds up the APLAUDIMENTS sign, and Bruce watches from the audience.
// Same rules as quiz() in app.js: three questions of four options (the first one is right, they are shuffled on screen);
// a wrong pick stays crossed out and locks the others for four seconds; then she types what the gift is, with the clues
// she won beside the field (behind a button on a phone). Winning goes on to the trip reveal in jocs/vells/trip.js.
// The host's line after a right answer and his last one wait for her "Següent" (seguent() in app.js) before the show goes on.
// The engine merges JOCS.g5 over the old step and keeps its hash and side.

T.g5 = {
  title: 'Nosaltres',
  // The old intro, shortened to fit a phone in three lines.
  intro: "Tres preguntes que només tu pots respondre i una última: escriu què és el regal. Cada error a les tres primeres et fa esperar.",
  aria: "Plató del concurs Nosaltres. L'Adrià presenta, un regidor amb auriculars aixeca el cartell d'aplaudiments i en Bruce mira des del públic.",
  num: 'Pregunta {n} de 3',
  numFinal: 'Pregunta final',
  retol: 'NOSALTRES',
  retolFinal: 'FINAL',
  adria: 'Adrià',
  regidor: 'Regidor',
  preguntes: [
    { q: 'On ens vam conèixer?', opts: ["A l'institut", 'A la universitat', 'En un concert', 'Al japo de Mollet'] },
    { q: 'Quin mes fem anys junts?', opts: ['Gener', 'Desembre', 'Febrer', 'Juny'] },
    { q: 'Quin va ser el nostre primer viatge?', opts: ['Andorra', 'València', 'Menorca', 'La Costa Brava'] }
  ],
  // What the host says as each question comes up.
  diu: ["Bona nit i benvinguda a Nosaltres, el concurs amb una sola concursant: tu.", 'Segona pregunta. Aquesta la falla tothom. Bé, jo.', 'Tercera. I després, la gran final.'],
  be: ['Correcte!', 'Resposta correcta. El públic aplaudeix. Bé, el regidor, i perquè li pago.', 'Exacte. Jo hauria dit una altra cosa: per això presento i no concurso.'],
  mal: ["No! En Bruce s'ha girat d'esquena.", "Error. Tranquil·la, que el presentador s'equivoca cada dia.", "Ui. Silenci al plató. El regidor em mira a mi, com si fos culpa meva."],
  // The floor manager's lines, whispered: they are on air.
  bravo: ['Bravo! Aplaudiments!', 'Molt bé. Ho dic fluixet, que estem en directe.'],
  correcte: 'Correcte!',
  error: 'Error',
  espera: "No és això. Pensa-t'ho bé: {n}",
  ultima: 'Amb totes les pistes: què és el regal?',
  diuFinal: "Gran final. Aquí no hi ha opcions: ho has d'escriure tu.",
  // Not "hints": the engine would show those in its own box. The typed answer carries them above its field, as before.
  pistesHints: ['Repassa què has descartat: no es menja, no es beu, no es porta posat i no es pot enterrar.', 'El regal es fa, dura pocs dies i cal maleta.'],
  pistes: 'Les teves pistes',
  rellegeix: 'Rellegeix les pistes',
  label: 'El regal és',
  respon: 'Respon',
  buida: 'Escriu una resposta.',
  noEs: 'No és això. ',
  // Before the third miss the host only sends her back to the clues, as the old quiz did.
  torna: ['Rellegeix les pistes.', 'Mira les pistes, que el presentador no pot dir res.', 'Rellegeix les pistes. I no em miris així, que jo no puc ajudar.'],
  guanya: 'Resposta correcta! I ara, el premi.',
  gran: 'Resposta correcta',
  // The anime close-ups: the host as the final starts, Clara when she names the gift.
  ppFinal: 'Gran final!',
  ppGuanya: 'Ho sabia!'
};

Object.assign(SONS, { 'g5-timbre': [1, 1] });
SONS.botzina ??= [1, 0.13];

/* ---------- the drawing: the studio ---------- */
const VG5_RAIGS = Array.from({ length: 16 }, (_, i) => {
  const a = i * Math.PI / 8, p = b => `${(180 + 260 * Math.cos(b)).toFixed(1)},${(32 + 260 * Math.sin(b)).toFixed(1)}`;
  return `<polygon points="180,32 ${p(a - 0.17)} ${p(a + 0.17)}"/>`;
}).join('');
// The bulbs round the sign; every other one blinks.
const VG5_BOMBETES = (() => {
  const p = [];
  for (let x = 114; x <= 246; x += 12) p.push([x, 12], [x + 6, 52]);
  for (const y of [22, 32, 42]) p.push([108, y], [252, y]);
  return p.map(([x, y], i) => `<circle class="vg5-b${i % 2}" cx="${x}" cy="${y}" r="2.6"/>`).join('');
})();
let VG5_VOLANT = 'M0 0H360V7';
for (let x = 360; x > 0; x -= 20) VG5_VOLANT += `Q${x - 10} 17 ${x - 20} 7`;
VG5_VOLANT += 'Z';
// A head and shoulders in the front row, cut by the bottom of the screen.
const VG5_CAP = x => `<circle cx="${x}" cy="102" r="8.5"/><path d="M${x - 15} 112q1-9 15-9t15 9z"/>`;
const VG5_PLATO = `<svg viewBox="0 0 360 112" class="vg5-svg" aria-hidden="true">
<defs><linearGradient id="vg5-fons" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".6" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="112" fill="url(#vg5-fons)" stroke="none"/>
<g class="vg5-raigs" fill="#FFFFFF" opacity=".16" stroke="none">${VG5_RAIGS}</g>
<polygon class="vg5-llum vg5-llum-e" points="62,0 26,92 112,92" fill="#FFFFFF" opacity=".2" stroke="none"/>
<polygon class="vg5-llum vg5-llum-d" points="298,0 248,92 334,92" fill="#FFFFFF" opacity=".2" stroke="none"/>
<rect y="86" width="360" height="26" fill="#FF79B4"/><path d="M0 91H360" stroke="#FFFFFF" stroke-width="2" opacity=".7"/>
<rect x="108" y="12" width="144" height="40" rx="6" fill="#1C2147"/>
<g class="vg5-bombetes" fill="#FFD23F" stroke-width="1.2">${VG5_BOMBETES}</g>
<text class="vg5-retol" x="180" y="38.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="16" fill="#FFFFFF" stroke="#FF4F9A" stroke-width="3" paint-order="stroke">NOSALTRES</text>
<path d="M0 0H44Q32 50 46 112H0Z" fill="#FF4F9A"/><path d="M14 10Q8 56 16 112M30 10Q22 56 32 112" fill="none" stroke="#D63C82" stroke-width="2"/>
<path d="M360 0H316Q328 50 314 112H360Z" fill="#FF4F9A"/><path d="M346 10Q352 56 344 112M330 10Q338 56 328 112" fill="none" stroke="#D63C82" stroke-width="2"/>
<path d="${VG5_VOLANT}" fill="#FF4F9A"/>
<g class="vg5-podi">
<path d="M78 54a8 6 0 0 1 16 0z" fill="#FF4F9A"/><rect x="50" y="54" width="72" height="8" rx="2" fill="#FFFFFF"/>
<path d="M54 62H118L114 96H58Z" fill="#FFD23F"/><rect x="62" y="66" width="48" height="13" rx="2" fill="#1C2147"/>
<text x="86" y="75.8" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="8" fill="#FFFFFF" stroke="none">CLARA</text>
${[68, 80, 92, 104].map(x => `<circle class="vg5-lamp" cx="${x}" cy="87" r="3.6" fill="#FFFFFF" stroke-width="1.6"/>`).join('')}
</g>
<g class="vg5-faristol">
<path d="M296 56L302 40" fill="none"/><circle cx="303" cy="37" r="4.2" fill="#1C2147"/>
<rect x="244" y="56" width="60" height="7" rx="2" fill="#FFFFFF"/><path d="M248 63H300L296 96H252Z" fill="#FF4F9A"/>
<path d="M274 68l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.5-7 3.5 1.5-7.5-5.5-5 7.5-1z" fill="#FFD23F" stroke-width="1.6"/>
<g class="vg5-ou"><path d="M246 56q-1-7 8-8q4-5 12-3q10-2 12 5q6 1 6 6z" fill="#FFFFFF" stroke-width="1.8"/><ellipse cx="263" cy="50.5" rx="8.5" ry="6" fill="#FFD23F" stroke-width="1.8"/>
<path d="M258 50.5q1.8 1.5 3.6 0M264.4 50.5q1.8 1.5 3.6 0M262 53.6h2" fill="none" stroke-width="1.3" stroke-linecap="round"/></g>
<path class="vg5-zzz" d="M270 41h4.5l-4.5 5h4.5M277 32h3.5l-3.5 4h3.5" fill="none" stroke-width="1.5" stroke-linecap="round"/>
</g>
<g class="vg5-cartell"><path d="M158 112V80" stroke-width="2.4"/><path d="M152 108Q160 100 158 88" fill="none" stroke-width="5" stroke-linecap="round"/><circle cx="158" cy="87" r="3" fill="#1C2147"/>
<rect x="120" y="64" width="76" height="17" rx="2" fill="#FFFFFF" stroke-width="2"/><text x="158" y="75.6" text-anchor="middle" textLength="66" lengthAdjust="spacingAndGlyphs" font-family="Dela Gothic One, sans-serif" font-size="7.5" fill="#FF4F9A" stroke="none">APLAUDIMENTS</text></g>
<g fill="#1C2147" stroke="none">${VG5_CAP(20)}${VG5_CAP(180)}${VG5_CAP(212)}${VG5_CAP(340)}
<circle cx="142" cy="101" r="8.5"/><path d="M127 112q1-9 15-9t15 9z"/>
<path d="M130 101a12 12 0 0 1 24 0" fill="none" stroke="#1C2147" stroke-width="2.2"/><g fill="#FFD23F" stroke="#1C2147" stroke-width="1.6"><rect x="128.5" y="96" width="5" height="10" rx="2"/><rect x="150.5" y="96" width="5" height="10" rx="2"/></g>
<path d="M236 112v-12l-3-11 8 5h10l8-5-3 11v12z"/>
<g class="vg5-ulls" fill="#FFD23F"><ellipse cx="242" cy="101" rx="1.9" ry="2.5"/><ellipse cx="250" cy="101" rx="1.9" ry="2.5"/></g>
</g>
</g></svg>`;

// The floor manager's face for the talk box (he has no badge): short spiky hair, a headset with its mic, the crew's black T-shirt.
const VG5_REGIDOR = `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
<rect width="64" height="64" fill="#FF79B4" stroke="none"/>
<path d="M6 66Q8 50 32 48Q56 50 58 66Z" fill="#2B2E44"/><path d="M27 42h10v7q-5 3-10 0z" fill="#F2C2A0"/>
<ellipse cx="32" cy="30" rx="14" ry="15.5" fill="#FFE1CF"/>
<path d="M18 28Q17 13 32 13Q47 13 46 28Q44 21 39 19.5L36.5 23L33 19L29.5 23L26 19.5Q20 21 18 28Z" fill="#4A2E22"/>
<path d="M14.5 30Q14.5 10 32 10Q49.5 10 49.5 30" fill="none" stroke-width="3.6"/>
<rect x="10.5" y="25" width="8" height="13" rx="3.5" fill="#FFD23F"/><rect x="45.5" y="25" width="8" height="13" rx="3.5" fill="#FFD23F"/>
<path d="M14.5 37.5Q15 45 24 44.5" fill="none" stroke-width="2"/><rect x="23.5" y="42.5" width="5" height="4" rx="2" fill="#1C2147"/>
<path d="M24 28q2.5-2 5 0M35 28q2.5-2 5 0" fill="none"/><circle cx="27" cy="32" r="1.7" fill="#1C2147" stroke="none"/><circle cx="37" cy="32" r="1.7" fill="#1C2147" stroke="none"/>
<path d="M32.4 35.5l-.8 2" stroke-width="1.2"/><path d="M31 41q2.5 2.6 5 0z" fill="#FF4F9A" stroke-width="1.5"/>
</g></svg>`;

/* ---------- the game ---------- */
JOCS.g5 = {
  mount(el, api, t) {
    el.innerHTML = `<div class="v-g5" data-fase="0">
      <div class="vg5-tv"><div class="vg5-escena" role="img" aria-label="${t.aria}">${VG5_PLATO}</div>
        <div class="vg5-preg"><p class="vg5-num"></p><h2 class="vg5-q"></h2><p class="vg5-rellotge" aria-hidden="true" hidden><b></b></p></div></div>
      <div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div>
      <div class="vg5-panel"></div></div>`;
    const root = $('.v-g5', el), tv = $('.vg5-tv', root), escena = $('.vg5-escena', root), panel = $('.vg5-panel', root), vn = $('.vn', root);
    const clock = $('.vg5-rellotge', root), lamps = $$('.vg5-lamp', root);
    const timers = new Set();
    let alive = true, who = '', n = 0, busy = false, plates = [], kb = false, ppAt = -1e9;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = cara === 'regidor' ? VG5_REGIDOR : face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
    };
    // A word stamped across the studio for a moment.
    const avis = (s, cls) => {
      $('.vg5-avis', escena)?.remove();
      escena.insertAdjacentHTML('beforeend', `<p class="vg5-avis ${cls}" aria-hidden="true">${s}</p>`);
      const a = $('.vg5-avis', escena); later(() => a.remove(), 1000);
    };
    // A class on the root for a while: the APLAUDIMENTS sign, Bruce's back, the shaking screen.
    const pulse = (cls, ms) => { root.classList.remove(cls); void root.offsetWidth; root.classList.add(cls); later(() => root.classList.remove(cls), ms); };
    const claps = () => { for (let i = 0; i < 16; i++) later(() => hiss(0.035, 0.1 + Math.random() * 0.1, 1500 + Math.random() * 3000), Math.random() * 1100); };
    const jingle = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, 'square', i * 0.08, 0.04));
    const light = k => lamps.forEach((l, i) => l.classList.toggle('vg5-on', i < k));
    // An anime close-up, but never two within three seconds (a fast answer in the final skips the second).
    const pp = (w, s) => { if (performance.now() - ppAt < 3000) return; ppAt = performance.now(); primerPla(w, s); };
    const lowerThird = (num, q) => {
      $('.vg5-num', tv).textContent = num; $('.vg5-q', tv).textContent = q;
      const p = $('.vg5-preg', tv); p.classList.remove('vg5-entra'); void p.offsetWidth; p.classList.add('vg5-entra');
    };

    function question() {
      const q = t.preguntes[n];
      root.dataset.fase = n + 1; light(n);
      lowerThird(t.num.replace('{n}', n + 1), q.q);
      say(t.diu[n]);
      // The first option is the right one; on screen they are shuffled and lettered A to D.
      panel.innerHTML = `<div class="vg5-opts">${shuffle(q.opts.map((o, i) => [o, i === 0])).map(([o, ok], i) => `<button type="button" class="vg5-opt"${ok ? ' data-ok' : ''} style="--i:${i}"><b class="vg5-lletra" aria-hidden="true">${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div><p class="vg5-wait" role="status"></p>`;
      const box = $('.vg5-opts', panel), note = $('.vg5-wait', panel);
      plates = $$('.vg5-opt', panel);
      plates.forEach(b => b.onclick = e => {
        if (busy || box.inert) return;
        // A click from the keyboard has no detail: then focus follows the game, otherwise no ring appears by surprise.
        kb = e.detail === 0;
        if ('ok' in b.dataset) return right(b);
        // Guessing costs time, so trying every option is slower than thinking.
        b.disabled = true; box.classList.add('vg5-bloc'); box.inert = true;
        api.fail(true); snd('botzina'); say(pick(t.mal)); avis(t.error, 'vg5-no'); pulse('vg5-mec', 1400); if (!calm) pulse('vg5-tremola', 400);
        let left = 4, timer;
        const tick = () => {
          note.textContent = left ? t.espera.replace('{n}', left) : '';
          clock.hidden = !left; $('b', clock).textContent = left; clock.style.setProperty('--vg5-p', left / 4);
          if (left) tone(left === 1 ? 660 : 440, 0.08, 'square', 0, 0.035);
          if (!left--) { stop(timer); box.classList.remove('vg5-bloc'); box.inert = false; if (kb) plates.find(p => !p.disabled).focus({ preventScroll: true }); }
        };
        tick(); timer = every(tick, 1000);
      });
      if (kb) plates[0].focus({ preventScroll: true });
    }

    function right(b) {
      busy = true; b.classList.add('vg5-be');
      snd('g5-timbre', 1, 0.95 + Math.random() * 0.1); claps();
      light(n + 1); avis(t.correcte, 'vg5-si'); pulse('vg5-bravo', 1500);
      if (Math.random() < 0.5) say(pick(t.be)); else say(pick(t.bravo), 'regidor');
      // The next question comes when she has read the line, not on a timer.
      seguent(vn).then(() => { busy = false; ++n < t.preguntes.length ? question() : final(); });
    }

    // The last question has no options: she has to name the gift herself, with the clues she won in view.
    function final() {
      root.dataset.fase = 'final'; plates = [];
      $('.vg5-retol', escena).textContent = t.retolFinal;
      lowerThird(t.numFinal, t.ultima);
      say(t.diuFinal); pp('adria', t.ppFinal);
      tone(196, 0.7, 'sawtooth', 0, 0.04, 392); tone(294, 0.7, 'sawtooth', 0.05, 0.03, 587);
      panel.innerHTML = `<div class="vg5-pistes"><p class="vg5-et">${t.pistes}</p><ul class="vg5-recap">${cluesOf('A').map(c => `<li>${c}</li>`).join('')}</ul></div>
        <form class="vg5-form"><div class="vg5-cap"><label for="vg5-ans">${t.label}</label><button type="button" class="btn ghost vg5-recap-btn">${t.rellegeix}</button></div><div class="vg5-fila"><input id="vg5-ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button class="btn">${t.respon}</button></div></form>`;
      const input = $('#vg5-ans', panel);
      $('.vg5-recap-btn', panel).onclick = () => $('#bClues').click();
      let miss = 0;
      $('.vg5-form', panel).onsubmit = e => {
        e.preventDefault();
        if (busy) return;
        const k = answerKey(input.value);
        if (!k) { say(t.buida); return; }
        if (/viat?[gjx]|biat?[gj]|viaj|escapad|vacan|vacaci|excursi|sortid|bitllet|avio|trip/.test(k) || k.split(' ').includes('vol')) return guanya();
        api.fail(true); snd('botzina'); pulse('vg5-mec', 1400);
        // The hints come from the host, in the box above the field, where the phone keyboard cannot cover them.
        say(t.noEs + nudge(++miss, t.pistesHints, pick(t.torna))); input.select();
      };
      if (kb) input.focus({ preventScroll: true });
    }

    function guanya() {
      busy = true; light(4); root.dataset.fase = 'fi';
      // Saved now: the last line waits for her, and leaving before pressing must not lose the win.
      api.guanyat();
      $('input', panel).disabled = true; $('.vg5-fila .btn', panel).disabled = true;
      snd('g5-timbre'); sfx.fanfare(); claps(); later(claps, 900);
      say(t.guanya); pp('clara-gafas', t.ppGuanya);
      tv.insertAdjacentHTML('beforeend', `<div class="vg5-carta" aria-hidden="true"><p>${t.gran}</p></div>`);
      if (!calm) {
        const colors = ['#FF4F9A', '#FFD23F', '#FFFFFF', '#2BA8FF'];
        tv.insertAdjacentHTML('beforeend', `<div class="vg5-confeti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${colors[i % 4]};animation-delay:${Math.random() * 600}ms;--r:${Math.random() * 720 - 360}deg"></i>`).join('')}</div>`);
      }
      seguent(vn).then(api.win);
    }

    // Letters A to D (or 1 to 4) pick an option; while she types the answer, keys are hers.
    const onKey = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const i = Math.max('abcd'.indexOf(e.key.toLowerCase()), '1234'.indexOf(e.key));
      const b = plates[i];
      if (e.key.length !== 1 || !b) return;
      e.preventDefault();
      if (!b.disabled && !busy && !b.parentElement.inert) b.click();
    };
    document.addEventListener('keydown', onKey);
    if (navigator.userActivation?.hasBeenActive) jingle();
    question();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); timers.clear(); document.removeEventListener('keydown', onKey); };
  }
};
