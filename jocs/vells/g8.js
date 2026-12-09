// Old challenge g8 (the tag of day 17), redrawn as an anime studio: Kanye, drawn as a bear in shutter shades, plays a beat on four pads and Clara repeats it.
// Same game as the old one in app.js: three rounds of 3, 4 and 5 hits, a wrong pad replays the same beat, and after six failures each new beat is one hit shorter.
// The engine keeps this step's title, intro, hints, riddle, clue and song; this file only replaces the game.

const VG8 = {
  aria: "L'estudi d'en Kanye: un os amb auriculars i ulleres de persiana marca el ritme darrere la taula de mescles.",
  kanye: 'Kanye', adria: 'Adrià',
  // The sampler's screen: the old game's texts.
  apagat: 'Sampler apagat', engega: 'Engega el sampler',
  ronda: 'Ronda {n} de 3', escolta: 'Ronda {n} de 3. Escolta.', toca: 'Ronda {n} de 3. Et toca.',
  noEra: 'No era així. Torna a escoltar.', clavat: 'Clavat.', aprovat: 'Beat aprovat per en Kanye.',
  carta: 'Escolta i repeteix',
  // The light box over the studio window.
  cartell: ['ESCOLTA', 'ET TOCA'],
  hola: "Ahir vaig tocar el bombo amb el colze. En Kanye em va fer fora.",
  som: 'El meu sampler, les meves normes. Escolta i repeteix.',
  be: ['Bona mà.', 'Això ja sona a disc.'],
  mal: ["L'Adrià ho fa pitjor. Torna-hi.", "Sense pressa. Te'l torno a tocar."],
  fi: 'Aprovat. Aquest beat va al disc.',
  segell: 'Aprovat',
  // Kanye's close-ups: the first miss, and the win.
  ppMal: 'Ep, ep, ep!', ppFi: 'Al disc!',
  ono: ['BUM', 'PAM', 'TSS', 'UUH']
};

// The four pads and their sounds; the kick slides down so it thumps.
const VG8_PADS = [['Bombo', () => tone(150, 0.24, 'sine', 0, 0.7, 45)], ['Caixa', sfx.snare], ['Plat', sfx.hat], ['Veu', sfx.vox]];
const VG8_ICONES = [
  '<circle cx="12" cy="12" r="9" fill="#FFFFFF"/><circle cx="12" cy="12" r="3.5" fill="none"/>',
  '<path d="M4 10v6q0 3 8 3t8-3v-6" fill="#FFFFFF"/><ellipse cx="12" cy="10" rx="8" ry="3" fill="#FFFFFF"/><path d="M6 2l5 7M18 2l-5 7" stroke-linecap="round"/>',
  '<path d="M12 9v12M8 21h8" stroke-linecap="round"/><ellipse cx="12" cy="8" rx="10" ry="2.6" fill="#FFFFFF"/><circle cx="12" cy="5.8" r="1.6" fill="#1C2147"/>',
  '<rect x="8" y="2" width="8" height="12" rx="4" fill="#FFFFFF"/><path d="M5 11q0 6 7 6t7-6M12 17v4M8 21h8" fill="none" stroke-linecap="round"/>'
].map(b => `<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">${b}</g></svg>`);

/* ---------- the drawings ---------- */
// Kanye as a bear: headphones, shutter shades. Drawn once for the studio and cropped for his badge in the talk box.
const VG8_CAP = `<g class="vg8-cap">
<circle cx="160" cy="40" r="9" fill="#B5835A"/><circle cx="160" cy="40" r="4.5" fill="#F2B65A" stroke="none"/>
<circle cx="200" cy="40" r="9" fill="#B5835A"/><circle cx="200" cy="40" r="4.5" fill="#F2B65A" stroke="none"/>
<circle cx="180" cy="58" r="23" fill="#B5835A"/>
<ellipse cx="180" cy="70" rx="11" ry="8" fill="#F2D3B0"/><ellipse cx="180" cy="66" rx="4" ry="2.8" fill="#1C2147" stroke="none"/><path d="M176 73q4 3 8 0" fill="none" stroke-width="1.8" stroke-linecap="round"/>
<rect x="157" y="48" width="46" height="12" rx="4" fill="#FF4F9A"/><rect x="160" y="50.5" width="18" height="7" rx="1.5" fill="#FFFFFF" stroke="none"/><rect x="182" y="50.5" width="18" height="7" rx="1.5" fill="#FFFFFF" stroke="none"/><path d="M160 53h18M160 55.5h18M182 53h18M182 55.5h18" stroke-width="1.2"/>
<path d="M154 54Q154 28 180 28Q206 28 206 54" fill="none" stroke-width="4.5"/>
<rect x="148" y="47" width="10" height="18" rx="4" fill="#FFD23F"/><rect x="202" y="47" width="10" height="18" rx="4" fill="#FFD23F"/>
</g>`;
const vg8Cara = (x, y, s) => `<svg viewBox="${x} ${y} ${s} ${s}" aria-hidden="true"><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#A6EBFF"/><g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">${VG8_CAP}</g></svg>`;
// The close-up frames him a little wider, so its round crop keeps his ears and headphones.
const VG8_CARA = vg8Cara(146, 22, 68), VG8_PP = vg8Cara(141, 18, 78);
const VG8_ALTAVEU = x => `<g transform="translate(${x} 58)"><rect width="52" height="52" rx="5" fill="#26305E"/><circle cx="26" cy="12" r="6" fill="#59607A"/><g class="vg8-woof"><circle cx="26" cy="33" r="14" fill="#59607A"/><circle cx="26" cy="33" r="6" fill="#1C2147"/></g></g>`;
const VG8_NUVOL = '<path d="M0 14q2-9 12-7q4-8 14-4q8-4 12 4q8 0 8 7z" fill="#FFFFFF"/>';
// The studio: gold record, the window over the city, two monitors (a small white plush with long ears on one), the bear behind the desk.
const VG8_ESTUDI = `<svg viewBox="0 0 360 150" aria-hidden="true">
<defs><linearGradient id="vg8-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="150" fill="#3A2E6E" stroke="none"/>
<rect x="294" y="8" width="52" height="42" fill="#4A3D8A"/><path d="M294 22H346M294 36H346M311 8V50M329 8V50" stroke="#2E2460" stroke-width="1.5"/>
<rect x="20" y="8" width="44" height="44" fill="#FFFFFF"/><circle cx="42" cy="30" r="16" fill="#FFD23F"/><circle cx="42" cy="30" r="10" fill="none" stroke="#C99A1E" stroke-width="1.2"/><circle cx="42" cy="30" r="5" fill="#FF4F9A"/><circle cx="42" cy="30" r="1.5" fill="#1C2147" stroke="none"/>
<rect x="88" y="24" width="184" height="86" fill="url(#vg8-cel)" stroke="none"/>
<g transform="translate(98 32)">${VG8_NUVOL}</g><g transform="translate(222 40) scale(.8)">${VG8_NUVOL}</g>
<path d="M88 110V84h16V70h14v20h10V62h18v48Z" fill="#4563C2"/><path d="M272 110V80h-14V66h-12v22h-10V72h-16v38Z" fill="#4563C2"/>
<rect x="88" y="24" width="184" height="86" fill="none" stroke-width="3"/>
<g class="vg8-cartell"><rect x="138" y="4" width="84" height="16" rx="3" fill="#26305E"/>
<text class="vg8-c0" x="180" y="15.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="9" fill="#FFFFFF" stroke="none">${VG8.cartell[0]}</text>
<text class="vg8-c1" x="180" y="15.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="9" fill="#1C2147" stroke="none">${VG8.cartell[1]}</text></g>
${VG8_ALTAVEU(16)}${VG8_ALTAVEU(292)}
<g class="vg8-peluix" transform="translate(318 49)"><path d="M-7-4Q-22-3-20 8Q-15 6-7 2Z" fill="#FFFFFF"/><path d="M7-4Q22-3 20 8Q15 6 7 2Z" fill="#FFFFFF"/><ellipse rx="11" ry="9" fill="#FFFFFF"/><circle cx="-4" cy="0" r="1.6" fill="#2BA8FF" stroke="none"/><circle cx="4" cy="0" r="1.6" fill="#2BA8FF" stroke="none"/><ellipse cx="-7" cy="4" rx="2" ry="1.2" fill="#FF9EC6" stroke="none"/><ellipse cx="7" cy="4" rx="2" ry="1.2" fill="#FF9EC6" stroke="none"/></g>
<path d="M140 116Q142 88 166 82H194Q218 88 220 116Z" fill="#FF4F9A"/><path d="M168 82L180 94L192 82Z" fill="#FFFFFF"/>
<path d="M150 92Q140 104 154 112M210 92Q220 104 206 112" fill="none" stroke-width="12" stroke-linecap="round"/>
<path d="M150 92Q140 104 154 112M210 92Q220 104 206 112" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
${VG8_CAP}
<rect x="-4" y="110" width="368" height="44" fill="#59607A"/><rect x="-4" y="110" width="368" height="7" fill="#C4D3F5"/>
${[[96, 128], [112, 134], [128, 124], [144, 130], [216, 126], [232, 134], [248, 122], [264, 130]].map(([x, y]) => `<path d="M${x} 122V146" stroke-width="2.5"/><rect x="${x - 5}" y="${y}" width="10" height="6" rx="1.5" fill="#FFFFFF" stroke-width="1.6"/>`).join('')}
<rect x="164" y="122" width="32" height="22" rx="2" fill="#1C2147"/>${['#6FE3B5', '#6FE3B5', '#FFD23F', '#FF4F9A'].map((c, k) => `<rect class="vg8-led" x="${168 + k * 7}" y="126" width="4" height="14" fill="${c}" stroke="none"/>`).join('')}
${[20, 38, 56, 304, 322, 340].map(x => `<circle cx="${x}" cy="132" r="5.5" fill="#D7E6FF"/><path d="M${x} 132v-5" stroke-width="1.6"/>`).join('')}
<g class="vg8-pota"><ellipse cx="154" cy="112" rx="9" ry="5.5" fill="#B5835A"/><ellipse cx="206" cy="112" rx="9" ry="5.5" fill="#B5835A"/></g>
</g></svg>`;

/* ---------- the game ---------- */
JOCS.g8 = {
  mount(el, api) {
    const t = VG8;
    el.innerHTML = `<div class="v-g8" data-torn="off">
<div class="vg8-stage" role="img" aria-label="${t.aria}">${VG8_ESTUDI}<p class="vg8-ono" aria-hidden="true"></p><p class="vg8-avis" aria-hidden="true"></p>
<div class="vg8-carta"><p class="vg8-carta-n">${t.ronda.replace('{n}', 1)}</p><p class="vg8-carta-t">${t.carta}</p><button type="button" class="btn">${t.engega}</button></div></div>
<div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div>
<div class="vg8-mpc"><div class="vg8-pantalla"><p class="vg8-lcd" role="status">${t.apagat}</p><ol class="vg8-passos" aria-hidden="true"></ol></div>
<div class="vg8-pads">${VG8_PADS.map(([l], i) => `<button type="button" class="vg8-pad" data-i="${i}" aria-disabled="true"><kbd>${i + 1}</kbd>${VG8_ICONES[i]}<span>${l}</span></button>`).join('')}</div></div>
</div>`;
    const root = $('.v-g8', el), stage = $('.vg8-stage', root), lcd = $('.vg8-lcd', root), passos = $('.vg8-passos', root), pads = $$('.vg8-pad', root), ono = $('.vg8-ono', root), avis = $('.vg8-avis', root);
    const timers = new Set(), off = new Map();
    let alive = true, seq = [], at = 0, round = 0, mine = false, who = '', tallat = false;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const say = (s, w = 'kanye') => {
      if (w !== who) { who = w; $('.vn-face', root).innerHTML = w === 'kanye' ? VG8_CARA : face(w); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
    };
    // Whose turn it is: off (sampler not started), kanye, tu, or a pause between beats.
    const torn = s => { root.dataset.torn = s; pads.forEach(p => p.setAttribute('aria-disabled', String(s !== 'tu'))); };
    const pantalla = (s, mood = '') => { lcd.textContent = s; root.dataset.lcd = mood; };
    const punts = n => { passos.innerHTML = seq.map((_, k) => `<li${k < n ? ' class="vg8-on"' : ''}></li>`).join(''); };
    // Puts a class on for ms, restarting its animation, so the same pad hit twice flashes twice.
    const pop = (node, ms, cls = 'vg8-pop') => {
      node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls);
      clearTimeout(off.get(node)); if (ms) off.set(node, later(() => node.classList.remove(cls), ms));
    };
    // His lines before and after a beat are story: they wait for her "Següent", then f. A pad takes the focus after its pointerdown,
    // so the pill takes it back a moment later and Enter still presses it.
    const espera = f => {
      seguent($('.vn', root)).then(() => { if (alive) f(); });
      later(() => $('.vn-seg', root)?.focus({ preventScroll: true }), 0);
    };
    const flash = i => {
      VG8_PADS[i][1]();
      pop(pads[i], 220, 'vg8-hit');
      ono.textContent = t.ono[i]; ono.dataset.i = i; pop(ono, 450);
      pop(stage, 320, 'vg8-bot');
    };

    function play(fresh) {
      mine = false; torn('kanye');
      if (fresh) seq = Array.from({ length: 3 + round - (api.fails() >= 6 ? 1 : 0) }, () => Math.floor(Math.random() * 4));
      pantalla(t.escolta.replace('{n}', round + 1)); punts(0);
      if (fresh && round) { avis.textContent = t.ronda.replace('{n}', round + 1); pop(avis, 800); }
      let k = 0;
      const next = () => {
        if (k < seq.length) { flash(seq[k]); punts(++k); later(next, 500); return; }
        at = 0; mine = true; torn('tu'); pantalla(t.toca.replace('{n}', round + 1)); punts(0);
      };
      later(next, 800);
    }

    function press(i) {
      if (!mine) return;
      flash(i);
      if (i !== seq[at]) {
        mine = false; torn('pausa'); api.fail();
        pantalla(t.noEra, 'mal'); say(pick(t.mal));
        // Only the first miss gets Kanye's close-up.
        if (!tallat) { tallat = true; primerPla(VG8_PP, t.ppMal); }
        espera(() => play(false));
        return;
      }
      punts(++at);
      if (at < seq.length) return;
      mine = false; torn('pausa');
      // Won and saved; the stamp and his last line stay until she presses, then the clue card.
      if (++round === 3) { api.guanyat(); pantalla(t.aprovat, 'be'); say(t.fi); avis.textContent = t.segell; pop(avis, 0); primerPla(VG8_PP, t.ppFi); espera(api.win); }
      else { pantalla(t.clavat, 'be'); say(pick(t.be)); espera(() => play(true)); }
    }

    pads.forEach((p, i) => {
      // A drum sounds when the pad goes down, not when the finger lifts. Enter and Space still click it (a click with no detail).
      p.onpointerdown = e => { if (e.button === 0) press(i); };
      p.onclick = e => { if (!e.detail) press(i); };
    });
    const onKey = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const i = ['1', '2', '3', '4'].indexOf(e.key);
      if (i >= 0) { e.preventDefault(); press(i); }
    };
    document.addEventListener('keydown', onKey);

    const go = $('.vg8-carta .btn', stage);
    go.onclick = () => { audio(); sfx.tap(); $('.vg8-carta', stage).remove(); torn('pausa'); pantalla(t.ronda.replace('{n}', 1)); say(t.som); espera(() => play(true)); };
    say(t.hola, 'adria');
    go.focus({ preventScroll: true });
    return () => { alive = false; timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); };
  }
};
