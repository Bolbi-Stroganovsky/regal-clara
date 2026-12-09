// The 24th's tag of 20:30, "Sortides": the departures board at Barcelona airport, summer 2027, with her clues of where as its rows.
// Same rules as before: she types the destination, any word of it may be the city (checked by hash), a wrong one is a fail,
// and the two hints come after 3 and 6 fails, in the talk box above the field. The board only adds the split-flaps and the take-off.
// Once the flaps have landed on the city, the board stays until she presses "Següent" (seguent() in app.js); then the gift.
// The engine (app.js) provides JOCS, $, $$, calm, sfx, tone, hiss, face, sha, norm, answerKey, nudge, cluesOf, primerPla and seguent, and keeps this step's hash; once she wins, it shows the boarding pass and Adrià's letter.

const VG12_T = {
  adria: 'Adrià',
  inici: "Jo no et puc dir el destí: em conec, i se m'escaparia. Llegeix el panell.",
  buit: 'Escriu un destí.',
  mal: 'Aquest vol no surt. ',
  torna: 'Torna-hi.',
  hints: ['És una capital europea on no es paga en euros.', 'Té set lletres i hi falten les vocals: L\u00a0_\u00a0N\u00a0D\u00a0R\u00a0_\u00a0S.'],
  be: 'Embarquem! Jo ja fa tres mesos que tinc la maleta feta.',
  // The anime close-ups: Adrià as the first hint slips out of him (as he warned), Clara once the flaps land on the city.
  ppPista: "Se m'escapa!",
  ppBe: "No m'ho crec!",
  sortides: 'Sortides',
  vol: "Vol de la Clara i l'Adrià",
  pistes: 'Pistes',
  estat: { espera: 'Per confirmar', mal: 'Cancel·lat', be: 'Embarcant' },
  desti: 'Destí',
  embarca: 'Embarca',
  aria: "Darrere el vidre de l'aeroport, un avió espera a la pista."
};
// The other spelling of the city the board takes, besides the step's own hash.
const VG12_ALT = 'b849d777aff173db4da78be35b639d72f08425da4252b181ebc85088f31bc35c';
const VG12_N = 10;

/* ---------- the drawings ---------- */
const VG12_NUVOL = '<path d="M0 22q2-12 16-9 5-12 20-7 10-8 20 1 12-1 12 15z" fill="#FFFFFF"/>';
// Side view, nose to the right: white, a pink tail with a heart, a row of windows.
const VG12_AVIO = `<g class="vg12-avio">
<g class="vg12-rodes"><path d="M30 33v6M100 33v6" stroke-width="2"/><circle cx="30" cy="40" r="2.8" fill="#1C2147"/><circle cx="100" cy="40" r="2.8" fill="#1C2147"/></g>
<path d="M8 22L-2 19.5L0 24.5L10 25.5Z" fill="#FF4F9A"/>
<path d="M4 26Q4 18 14 18H100Q120 18 130 27Q122 34 102 34H12Q4 34 4 26Z" fill="#FFFFFF"/>
<path d="M10 19L2 1H14L34 19Z" fill="#FF4F9A"/><path d="M5.5 8H18.5" stroke="#FFD23F" stroke-width="3"/>
<path d="M12 15.5q-3.5-3-3.5-5.2q0-2.2 2-2.2q1.5 0 1.5 1.5q0-1.5 1.5-1.5q2 0 2 2.2q0 2.2-3.5 5.2z" fill="#FFFFFF" stroke-width="1.2"/>
<g fill="#A6EBFF" stroke-width="1">${[28, 36, 44, 52, 60, 68, 76, 84, 92].map(x => `<circle cx="${x}" cy="23.5" r="2"/>`).join('')}</g>
<rect x="105" y="20.5" width="5.5" height="10" rx="1.6" fill="#D7E6FF" stroke-width="1.2"/>
<path d="M114 20.5Q121 20.5 125 24.5H114Z" fill="#2BA8FF" stroke-width="1.4"/>
<path d="M50 29L84 29L66 43L57 43Z" fill="#D7E6FF"/><rect x="62" y="34" width="18" height="7" rx="3.5" fill="#FFFFFF"/>
</g>`;
// A little cloud puppy whose long ears are its wings: it waits behind the tail and flies after the plane.
const VG12_GOS = `<g class="vg12-gos" stroke-width="1.4">
<path class="vg12-orella vg12-o1" d="M11 8Q-1 3-3 11Q2 15 11 12Z" fill="#FFFFFF"/><path class="vg12-orella vg12-o2" d="M23 8Q35 3 37 11Q32 15 23 12Z" fill="#FFFFFF"/>
<path d="M25 21q6 0 5-5q-1-3-3.5-1" fill="none" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="17" cy="20" rx="7.5" ry="5" fill="#FFFFFF"/><circle cx="17" cy="11" r="8.5" fill="#FFFFFF"/>
<g stroke="none"><circle cx="14" cy="11" r="1.4" fill="#2B5FD9"/><circle cx="20" cy="11" r="1.4" fill="#2B5FD9"/><ellipse cx="11.6" cy="14" rx="1.7" ry="1" fill="#FF8FB8"/><ellipse cx="22.4" cy="14" rx="1.7" ry="1" fill="#FF8FB8"/></g>
<path d="M16 14.2q1 1 2 0" fill="none" stroke-width="1"/>
</g>`;
// Barcelona airport through the terminal glass: Collserola at the back, the tower, the runway and their plane.
// Wide on purpose: the glass is cut to fit (xMidYMax slice), and what matters sits low, where a short phone glass still shows it.
const VG12_PISTA = `<svg class="vg12-svg" viewBox="0 0 520 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="vg12-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".6" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<rect width="520" height="110" fill="url(#vg12-cel)"/>
<g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">
<g class="vg12-nuvols"><g transform="translate(70 22) scale(.8)">${VG12_NUVOL}</g><g transform="translate(300 16) scale(.65)">${VG12_NUVOL}</g></g>
<path d="M0 82Q30 66 62 76Q92 60 128 73Q170 60 210 74Q250 64 290 73Q330 62 370 74Q410 60 450 72Q490 62 520 72V92H0Z" fill="#8FB5F0"/>
<g transform="translate(40 42)"><path d="M6 50V16H16V50Z" fill="#D7E6FF"/><path d="M0 16L4 6H18L22 16Z" fill="#A6EBFF"/><rect x="3" y="1" width="16" height="5" fill="#FF4F9A"/></g>
<rect x="-2" y="90" width="524" height="22" fill="#59607A"/><path d="M0 101H520" stroke="#FFFFFF" stroke-dasharray="12 10"/>
<g transform="translate(120 38)">${VG12_GOS}</g>
<g transform="translate(184 46) scale(1.2)">${VG12_AVIO}</g>
</g>
<g fill="#1C2147"><rect x="171" y="0" width="3" height="110"/><rect x="346" y="0" width="3" height="110"/></g>
<g fill="#FFFFFF" opacity=".16"><path d="M60 0H80L36 110H16Z"/><path d="M86 0H92L48 110H42Z"/><path d="M420 0H436L392 110H376Z"/></g>
</svg>`;
// The take-off sign of a departures board.
const VG12_ICONA = '<svg class="vg12-icona" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21H21" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M3.5 15.5L19 8.5Q22 7.5 22.5 9Q23 10.5 20 11.5L6.5 17Z M10.5 12.5L7.5 5.5L10 5L15.5 10.5Z M5.5 15L3.5 11L5.2 10.8L8 13.6Z" fill="currentColor"/></svg>';

/* ---------- the game ---------- */
JOCS.g12 = {
  mount(el, api) {
    const t = VG12_T, hash = this.hash;
    el.innerHTML = `<div class="v-g12" data-estat="espera">
      <div class="vg12-finestra" role="img" aria-label="${t.aria}">${VG12_PISTA}</div>
      <div class="vg12-panell">
        <p class="vg12-cap">${VG12_ICONA}<b>${t.sortides}</b><span>BCN</span></p>
        <p class="vg12-et"><span>${t.vol}</span><b class="vg12-estat" data-k="espera">${t.estat.espera}</b></p>
        <p class="vg12-flaps" aria-hidden="true">${'<span class="vg12-flap"><b></b></span>'.repeat(VG12_N)}</p>
        <p class="vg12-et">${t.pistes}</p>
        <ul class="vg12-pistes">${cluesOf('B').map((c, i) => `<li style="--i:${i}">${c}</li>`).join('')}</ul>
      </div>
      <div class="vn"><div class="vn-face">${face('adria')}</div><p class="vn-name">${t.adria}</p><p class="vn-text" role="status"></p></div>
      <form class="vg12-bitllet"><label for="vg12-dest">${t.desti}</label><input id="vg12-dest" placeholder="${t.desti}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go"><button class="btn">${t.embarca}</button></form>
    </div>`;
    const root = $('.v-g12', el), form = $('.vg12-bitllet', root), input = $('#vg12-dest', root), flaps = $$('.vg12-flap', root), estat = $('.vg12-estat', root);
    const timers = new Set();
    let alive = true, done = false, ppAt = -1e9;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const say = s => { $('.vn-text', root).textContent = s; };
    // Restarts a CSS animation, so the same flap or shake plays again on the next try.
    const replay = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };
    const setFlap = (f, ch) => { const b = f.firstChild; if (b.textContent === ch) return; b.textContent = ch; if (!calm) replay(f, 'vg12-gira'); };
    // What she types, as the board can show it: capitals, no accents, ten places.
    const board = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trimStart().padEnd(VG12_N).slice(0, VG12_N);
    const show = s => flaps.forEach((f, i) => setFlap(f, s[i].trim()));
    const setEstat = k => { if (estat.dataset.k === k) return; estat.dataset.k = k; estat.textContent = t.estat[k]; if (!calm) replay(estat, 'vg12-gira'); };
    // The airport chime before an announcement: three notes going up, each started by later() so leaving stops the rest.
    const chime = () => [523, 659, 784].forEach((f, i) => later(() => tone(f, 0.7, 'sine', 0, 0.1), i * 300));

    input.oninput = () => {
      if (done) return;
      show(board(input.value)); setEstat('espera'); sfx.clack();
    };
    form.onsubmit = async e => {
      e.preventDefault();
      if (done) return;
      // Any word may be the city, so "A Londres" and "Londres." are right too.
      const words = answerKey(input.value).split(' ').filter(Boolean);
      if (!words.length) { say(t.buit); return; }
      const hashes = await Promise.all(words.map(w => sha('g12:' + norm(w))));
      if (!alive || done) return;
      const hit = words.find((w, i) => hashes[i] === hash || hashes[i] === VG12_ALT);
      if (hit) return win(hit);
      api.fail(); setEstat('mal'); if (!calm) replay(form, 'vg12-no');
      say(t.mal + nudge(api.fails(), t.hints, t.torna));
      if (api.fails() === 3) { ppAt = performance.now(); primerPla('adria', t.ppPista); }
      input.select();
    };

    function win(word) {
      done = true; input.readOnly = true; $('.btn', form).disabled = true;
      // Saved now: the board waits for her, and leaving before the press must not lose the win. The phone's keyboard goes away, so she sees the board.
      api.guanyat(); input.blur();
      setEstat('be'); root.dataset.estat = 'guanya';
      // The flaps spin through letters and land one by one, left to right.
      const end = board(word);
      if (calm) show(end);
      else for (let k = 0; k < 6 + VG12_N; k++) later(() => {
        flaps.forEach((f, i) => setFlap(f, k >= 3 + i ? end[i].trim() : 'ABCDEFGHIJKLMNOPRSTUVXYZ'[Math.floor(Math.random() * 24)]));
        sfx.clack();
      }, k * 70);
      say(t.be); later(chime, calm ? 200 : 1100);
      // The flaps land at 1.1 s and she gets a moment with the city on the board. Only then her close-up crosses (never within 3 s of the
      // hint's) and "Següent" shows: the board, with the take-off above it in the glass, stays until she presses.
      later(() => { if (performance.now() - ppAt >= 3000) primerPla('clara', t.ppBe); seguent($('.vn', root)).then(api.win); }, calm ? 800 : 1900);
      // The take-off (g12.css times it): a whine going up over the roar of the engines, in short pieces so leaving cuts it.
      if (!calm) [220, 311, 440, 622].forEach((f, i) => later(() => { tone(f, 0.32, 'sawtooth', 0, 0.035, f * 1.414); if (i % 2 === 0) hiss(0.6, 0.09, 500); }, 500 + i * 300));
    }

    show(board(''));
    say(t.inici);
    if (navigator.userActivation?.hasBeenActive) chime();
    // A keyboard is there to type: the field is ready. On a phone, focusing it would cover the board with the keyboard.
    if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
    return () => { alive = false; timers.forEach(clearTimeout); };
  }
};
