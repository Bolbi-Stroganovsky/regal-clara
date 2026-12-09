// Old challenge g11, "Bazinga" (the tag of day 23): rock, paper, scissors, lizard, Spock against Sheldon, first to three, redrawn as a TV anime in his flat.
// Same game as before: Sheldon throws Spock six times in ten; if he gets to three first, both scores go back to zero and it counts as a failure.
// The riddle, the clue, title, intro and hints stay in app.js. The engine gives JOCS, BEATS (data.js), $, $$, wait, calm, sfx, tone and hiss.

// Not T.g11: the engine would take title, intro and hints from it.
const G11 = {
  tu: 'Tu', sheldon: 'Sheldon', vs: 'VS',
  tria: 'Tria la teva jugada.',
  empat: '{s} contra {s}. Empat.', empatCurt: 'Empat',
  teu: '{a} guanya {s}. Punt per a tu.',
  seu: '{s} guanya {a}. Punt per a en Sheldon.',
  zero: 'Bazinga: tornem a començar.',
  bazinga: 'Bazinga!', denou: 'Tornem a començar',
  guanyes: 'Has guanyat', marcador: '3 a {n}',
  revenja: "Inacceptable. Contra l'Adrià no perdo mai.",
  // His close-ups: smug at his first Bazinga, shocked when he loses.
  ppBaz: 'Lògica pura!', ppFi: 'No pot ser!'
};

/* ---------- the drawings ---------- */
const G11_L = '#1C2147', G11_PELL = '#FFDCC2', G11_OMBRA = '#F2B28C';
// One hand with the fingers up and its back towards you, the wrist at y 118 and the sleeve down to y `fins`.
// The frame is x -14 to 100, so the thumb fits; Clara wears a pink jumper, Sheldon a striped long sleeve.
function g11Ma(h, seu, fins) {
  const maniga = seu
    ? `<rect x="16" y="114" width="68" height="${fins - 114}" fill="#2BB3A0"/><rect x="16" y="114" width="68" height="10" fill="#17796E"/><path d="M17.5 134H82.5" stroke="#17796E" stroke-width="4"/>`
    : `<rect x="16" y="114" width="68" height="${fins - 114}" fill="#FF4F9A"/><rect x="16" y="114" width="68" height="10" fill="#FFFFFF"/>`;
  // The palm with its cel shade along the right and bottom, then its outline on top.
  const palm = (y, hgt) => `<rect x="22" y="${y}" width="56" height="${hgt}" rx="17" fill="${G11_OMBRA}" stroke="none"/><rect x="22" y="${y}" width="49" height="${hgt - 8}" rx="15" stroke="none"/><rect x="22" y="${y}" width="56" height="${hgt}" rx="17" fill="none"/>`;
  let ma;
  if (h === 'Llangardaix') {
    // A sock puppet seen from the side: the fingers are the upper jaw, the thumb the lower one, a tongue between them.
    ma = `<path d="M66 84Q63 64 68 50M68 50l-6-7M68 50l2-9" fill="none" stroke="#FF4F9A" stroke-width="3.6" stroke-linecap="round"/>
<rect x="63" y="40" width="16" height="64" rx="8" transform="rotate(20 71 100)"/>
<path d="M19 100V38Q19 6 41 5Q62 6 62 32V100Z"/><path d="M31 46V96M41 42V96M51 46V96" fill="none" stroke-width="1.6"/>
<circle cx="37" cy="24" r="4.8" fill="${G11_L}" stroke="none"/><circle cx="38.8" cy="22.3" r="1.6" fill="#FFFFFF" stroke="none"/>${palm(68, 56)}`;
  } else {
    const out = { Pedra: [0, 0, 0, 0], Tisora: [1, 1, 0, 0] }[h] || [1, 1, 1, 1];
    const lean = { Tisora: [-13, 11, 0, 0], Spock: [-9, -9, 11, 11] }[h] || [0, 0, 0, 0];
    const dits = [[23, 16], [36, 8], [49, 14], [62, 26]].map(([x, tip], i) => {
      const w = i === 3 ? 11 : 12, y = out[i] ? tip : 48;
      return `<rect x="${x}" y="${y}" width="${w}" height="${out[i] ? 98 - tip : 30}" rx="${w / 2}" transform="rotate(${lean[i]} ${x + w / 2} 96)"/>`;
    }).join('');
    const tancat = !out[2];
    const polze = tancat ? '' : `<rect x="12" y="58" width="14" height="50" rx="7" transform="rotate(${h === 'Spock' ? -42 : -30} 19 104)"/>`;
    // A fist folds the thumb over the curled fingers.
    const plegat = tancat ? '<rect x="14" y="76" width="48" height="17" rx="8.5" transform="rotate(-8 38 84)"/><path d="M50 79q4 3 2 9" fill="none" stroke-width="1.6"/>' : '';
    ma = `${polze}${dits}${palm(60, 64)}${plegat}`;
  }
  return `<g fill="${G11_PELL}" stroke="${G11_L}" stroke-width="3" stroke-linejoin="round">${ma}${maniga}</g>`;
}
// In the duel the hand lies on its side with the sleeve coming in from the edge: Clara's points right, Sheldon's is mirrored to point left.
// The box shows the hand and a bit of sleeve; the rest of the sleeve spills out of it and the stage crops it.
const g11Duel = (h, seu) => `${G11_ESCLAT}<svg class="vg11-ma-svg" viewBox="${seu ? 0 : 48} 0 152 114" aria-hidden="true"><g transform="${seu ? 'matrix(-1 0 0 1 200 0) ' : ''}translate(200 14) rotate(90)">${g11Ma(h, seu, 214)}</g></svg>`;
// The lizard puppet reads better with its head up and to the right, like it is about to bite.
const g11Icona = h => `<svg class="vg11-icona" viewBox="-14 2 114 140" aria-hidden="true"><g${h === 'Llangardaix' ? ' transform="translate(8 -6) rotate(28 50 112) scale(.9)"' : ''}>${g11Ma(h, false, h === 'Llangardaix' ? 134 : 150)}</g></svg>`;

// A star of n points between radius R and r, in a 100 box.
const g11Estrella = (n, R, r) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, k = i % 2 ? r : R; return `${(50 + k * Math.cos(a)).toFixed(1)},${(50 + k * Math.sin(a)).toFixed(1)}`; }).join(' ');
const G11_ESCLAT = `<svg class="vg11-esclat" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${g11Estrella(12, 49, 31)}" fill="#FFD23F" stroke="${G11_L}" stroke-width="2.5" stroke-linejoin="round"/><polygon points="${g11Estrella(12, 30, 21)}" fill="#FFFFFF"/></svg>`;

// Manga focus lines from the edges while the fists pump; a fixed seed, so they are the same every time.
const G11_LINIES = `<svg viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true"><g fill="${G11_L}">${Array.from({ length: 44 }, (_, i) => {
  const a = i / 44 * Math.PI * 2 + (i % 3) * 0.02, r = 112 + (i * 37 % 5) * 9, d = 0.018 + (i % 4) * 0.006, p = (k, b) => `${(180 + k * Math.cos(b) * 1.15).toFixed(1)},${(100 + k * Math.sin(b) * 0.62).toFixed(1)}`;
  return `<polygon points="${p(r, a)} ${p(330, a - d)} ${p(330, a + d)}"/>`;
}).join('')}</g></svg>`;

// Sheldon and Leonard's flat: the whiteboard with the old chalkboard's sums, the window, a shelf, and the couch with his spot.
const G11_PIS = `<svg class="vg11-pis" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="vg11-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="${G11_L}" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="200" fill="#DCD3FF" stroke="none"/><rect width="360" height="12" fill="#C7BBF7" stroke="none"/>
<rect x="272" y="40" width="74" height="78" fill="url(#vg11-cel)"/>
<path d="M272 118V92h12V80h10v14h8V72h14v26h8V86h10v8h12v24Z" fill="#4563C2"/>
<g fill="#FFD23F" stroke="none"><rect x="306" y="78" width="3" height="4"/><rect x="306" y="88" width="3" height="4"/><rect x="286" y="86" width="3" height="4"/><rect x="326" y="98" width="3" height="4"/></g>
<path d="M309 40V118M272 79H346" stroke-width="3"/><rect x="272" y="40" width="74" height="78" fill="none" stroke-width="3"/><rect x="266" y="118" width="86" height="7" fill="#FFFFFF"/>
<rect x="10" y="44" width="62" height="8" fill="#FFFFFF"/><rect x="10" y="92" width="62" height="8" fill="#FFFFFF"/>
<g stroke-width="1.8"><rect x="14" y="22" width="8" height="22" fill="#FF4F9A"/><rect x="22" y="26" width="7" height="18" fill="#FFD23F"/><rect x="29" y="20" width="9" height="24" fill="#2BA8FF"/><rect x="38" y="25" width="6" height="19" fill="#2BB3A0"/>
<rect x="16" y="70" width="8" height="22" fill="#2BA8FF"/><rect x="24" y="74" width="7" height="18" fill="#FF4F9A"/></g>
<g transform="translate(56 34)"><path d="M-8 10q0-11 8-11t8 11z" fill="#FFFFFF"/><path d="M-7 1q-6 4-5 10M7 1q6 4 5 10" fill="#FFFFFF" stroke-width="1.6"/><circle cx="-3" cy="5" r="1.1" fill="${G11_L}" stroke="none"/><circle cx="3" cy="5" r="1.1" fill="${G11_L}" stroke="none"/><path d="M-1.5 7.5q1.5 1 3 0" fill="none" stroke-width="1"/></g>
<rect x="104" y="16" width="150" height="80" rx="3" fill="#FFFFFF" stroke-width="3"/><rect x="128" y="96" width="102" height="5" fill="#C7BBF7"/>
<g fill="#2250C8" stroke="none" font-family="M PLUS 2, sans-serif" font-style="italic" font-weight="700">
<text x="114" y="36" font-size="14">E = mc²</text><text x="196" y="35" font-size="12">∂ψ/∂t</text><text x="114" y="56" font-size="10">F = G·m₁m₂ / r²</text>
<text x="198" y="55" font-size="9">toc toc toc</text><text x="167" y="84" font-size="22" fill="#FF4F9A">73</text></g>
<path d="M114 41q20 3 44-1" fill="none" stroke="#2250C8" stroke-width="1.4"/>
<rect y="150" width="360" height="50" fill="#C98E5A"/><path d="M0 168H360M0 186H360" stroke="#9E6A3F" stroke-width="1.4"/><rect x="-2" y="146" width="364" height="6" fill="#FFFFFF"/>
<path d="M116 150V124q0-8 8-8h112q8 0 8 8V150Z" fill="#E0703A"/><path d="M180 118V146" stroke-width="1.8"/>
<rect x="108" y="144" width="144" height="22" rx="6" fill="#F08A4B"/><rect x="100" y="132" width="18" height="38" rx="7" fill="#E0703A"/><rect x="242" y="132" width="18" height="38" rx="7" fill="#E0703A"/>
<path d="M213 124l3 6 6.5 1-4.7 4.5 1.2 6.5-6-3-6 3 1.2-6.5-4.7-4.5 6.5-1z" fill="#FFD23F" stroke-width="1.6"/>
<g transform="translate(150 140)"><path d="M-17 4q-2-10 10-11q8-6 17 0q10 0 8 11z" fill="#FFFFFF"/><ellipse cx="0" cy="-1" rx="9" ry="7" fill="#FFD23F"/><path d="M-5-1h3M2-1h3M-1 3q1 .8 2 0" fill="none" stroke-width="1.3"/></g>
</g></svg>`;

// Sheldon's badge for the talk box: a lanky anime physicist, nobody in particular. Brows, eyes and mouth change for his close-ups.
const g11Cara = (cella, ulls, boca) => `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="${G11_L}" stroke-width="2" stroke-linejoin="round">
<rect width="64" height="64" fill="#A6EBFF" stroke="none"/>
<path d="M6 66q2-15 26-17t26 17z" fill="#2BB3A0"/><path d="M14 58q6-4 9-1M41 57q4-3 9 1" fill="none" stroke="#17796E" stroke-width="3"/>
<path d="M26 42h12v9q-6 4-12 0z" fill="${G11_PELL}"/>
<ellipse cx="17.5" cy="33" rx="3" ry="4.5" fill="${G11_PELL}"/><ellipse cx="46.5" cy="33" rx="3" ry="4.5" fill="${G11_PELL}"/>
<path d="M18 27q0-17 14-17t14 17v6q0 14-14 15-14-1-14-15z" fill="${G11_PELL}"/>
<path d="M16 30q-3-21 16-22 19 1 16 22-3-9-9-11-9 5-21 2-1 4-2 9z" fill="#4A2E1F"/>
<path d="${cella}" fill="none" stroke-width="2.2" stroke-linecap="round"/>${ulls}${boca}</g></svg>`;
const G11_ULLS = `<ellipse cx="26" cy="32" rx="2.3" ry="3.2" fill="${G11_L}" stroke="none"/><ellipse cx="38" cy="32" rx="2.3" ry="3.2" fill="${G11_L}" stroke="none"/>
<circle cx="26.8" cy="30.8" r=".9" fill="#FFFFFF" stroke="none"/><circle cx="38.8" cy="30.8" r=".9" fill="#FFFFFF" stroke="none"/>`;
const G11_CARA = g11Cara('M21 26q4-3 8-1M35 25q4-2 8 1', G11_ULLS, '<path d="M27 41q5 3 10-1" fill="none" stroke-linecap="round"/>');
// Bazinga: one brow up, eyes shut tight with glee, a wide grin.
const G11_BAZINGA = g11Cara('M21 24q4-4 8-2M35 27q4-1 8 0', '<path d="M23 32l3-2 3 2M35 32l3-2 3 2" fill="none" stroke-linecap="round"/>', '<path d="M25 38q7 1 14 0q-1 7-7 7t-7-7z" fill="#FFFFFF"/>');
// Beaten: brows up, eyes wide with tiny pupils, mouth open, and a drop of sweat.
const G11_DERROTA = g11Cara('M20 22q4-3 9-2M35 20q5-1 9 2', `<circle cx="26" cy="32" r="3.6" fill="#FFFFFF"/><circle cx="38" cy="32" r="3.6" fill="#FFFFFF"/><circle cx="26" cy="32" r="1.1" fill="${G11_L}" stroke="none"/><circle cx="38" cy="32" r="1.1" fill="${G11_L}" stroke="none"/>`,
  `<ellipse cx="32" cy="42" rx="2.6" ry="3.4" fill="${G11_L}"/><path d="M53 18q3 4 1 6.5q-3 .5-3-2.5q0-2 2-4z" fill="#FFFFFF" stroke-width="1.6"/>`);

/* ---------- the game ---------- */
JOCS.g11 = {
  mount(el, api) {
    const HANDS = Object.keys(BEATS);
    const marc = (cls, nom) => `<p class="vg11-marc ${cls}"><span>${nom}</span><b class="sr">0</b>${'<i></i>'.repeat(3)}</p>`;
    el.innerHTML = `<div class="v-g11" data-nivell="0">
      <div class="vg11-stage">${G11_PIS}<div class="vg11-linies">${G11_LINIES}</div>
        <div class="vg11-ma vg11-teva">${g11Duel('Pedra')}</div><div class="vg11-ma vg11-seva">${g11Duel('Pedra', true)}</div>
        <p class="vg11-vs" aria-hidden="true">${G11.vs}</p>${marc('vg11-marc-tu', G11.tu)}${marc('vg11-marc-ell', G11.sheldon)}</div>
      <div class="vn"><div class="vn-face">${G11_CARA}</div><p class="vn-name">${G11.sheldon}</p><p class="vn-text" role="status">${G11.tria}</p></div>
      <div class="vg11-tria">${HANDS.map((h, i) => `<button type="button" class="vg11-opc" data-h="${h}"><kbd>${i + 1}</kbd>${g11Icona(h)}<span>${h}</span></button>`).join('')}</div>
    </div>`;
    const root = $('.v-g11', el), stage = $('.vg11-stage', root), [mine, his] = $$('.vg11-ma', root), vs = $('.vg11-vs', root), text = $('.vn-text', root), picks = $$('.vg11-opc', root);
    const timers = new Set();
    let me = 0, he = 0, busy = false, alive = true, rigut = false;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); };
    // After six failures the two throws that beat Spock light up, as the second hint says.
    const lvl = () => { root.dataset.nivell = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; };
    const marca = () => [[me, '.vg11-marc-tu'], [he, '.vg11-marc-ell']].forEach(([n, sel]) => { const m = $(sel, root); $('b', m).textContent = n; $$('i', m).forEach((p, i) => p.classList.toggle('vg11-ple', i < n)); });
    const neteja = () => { mine.className = 'vg11-ma vg11-teva'; his.className = 'vg11-ma vg11-seva'; vs.textContent = G11.vs; root.classList.remove('vg11-empat'); };
    // Story lines wait for her "Següent"; the focus then goes back to the throw she had it on.
    const espera = async () => { const f = document.activeElement; await seguent($('.vn', root)); if (picks.includes(f) && document.activeElement === document.body) f.focus({ preventScroll: true }); };
    const carta = (cls, title, sub) => stage.insertAdjacentHTML('beforeend', `<div class="vg11-carta ${cls}"><p class="vg11-carta-t">${title}</p><p class="vg11-carta-s">${sub}</p></div>`);

    async function juga(a) {
      if (busy || me === 3) return;
      busy = true; root.classList.add('vg11-ocupat');
      picks.forEach(b => b.classList.toggle('vg11-triat', b.dataset.h === a));
      const s = Math.random() < 0.6 ? 'Spock' : HANDS[Math.floor(Math.random() * 5)];
      neteja();
      mine.innerHTML = g11Duel('Pedra'); his.innerHTML = g11Duel('Pedra', true);
      // A thump at the bottom of each of the three pumps.
      // From timers cleanup clears, so no thump plays after she leaves mid-pump.
      [0, 1, 2].forEach(i => later(() => tone(150, 0.09, 'triangle', 0, 0.3), i * 320 + 270));
      if (calm) await wait(400);
      else {
        root.classList.add('vg11-xoc');
        await Promise.all([[mine, -1], [his, 1]].map(([x, d]) => x.animate([{ transform: 'none' }, { transform: `translateY(-14%) rotate(${6 * d}deg)` }, { transform: 'none' }], { duration: 320, iterations: 3, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }).finished)).catch(() => {});
        root.classList.remove('vg11-xoc');
      }
      if (!alive) return;
      mine.innerHTML = g11Duel(a); his.innerHTML = g11Duel(s, true); hiss(0.09, 0.12, 2500);
      let msg;
      if (a === s) { msg = G11.empat.replaceAll('{s}', s); vs.textContent = G11.empatCurt; root.classList.add('vg11-empat'); tone(523, 0.12, 'triangle', 0, 0.1); }
      else if (BEATS[a].includes(s)) { me++; msg = G11.teu.replace('{a}', a).replace('{s}', s); mine.classList.add('vg11-guanya'); his.classList.add('vg11-perd'); sfx.tap(); tone(784, 0.1, 'triangle', 0, 0.12); tone(1175, 0.18, 'triangle', 0.08, 0.12); }
      else { he++; msg = G11.seu.replace('{a}', a).replace('{s}', s); his.classList.add('vg11-guanya'); mine.classList.add('vg11-perd'); tone(330, 0.28, 'sawtooth', 0, 0.06, 196); }
      text.textContent = msg; marca();
      if (he === 3) {
        // Sheldon's third point is story, and each step waits for her: the throw that lost it, then his catchphrase on a title card
        // (with his grin in close-up the first time only), then both scores back to zero.
        api.fail(); lvl();
        await espera(); if (!alive) return;
        text.textContent = G11.zero;
        [392, 523, 784].forEach((f, i) => tone(f, i === 2 ? 0.35 : 0.12, 'square', i * 0.13, 0.06)); carta('vg11-baz', G11.bazinga, G11.denou);
        if (!rigut) { rigut = true; primerPla(G11_BAZINGA, G11.ppBaz); }
        await espera(); if (!alive) return;
        $('.vg11-carta', stage)?.remove(); me = he = 0; marca(); neteja();
        mine.innerHTML = g11Duel('Pedra'); his.innerHTML = g11Duel('Pedra', true);
        text.textContent = G11.tria;
        busy = false; root.classList.remove('vg11-ocupat');
        return;
      }
      if (me === 3) {
        // Won and saved. The winning throw waits for her, then his face in close-up over "Has guanyat" and his last line, then the clue card.
        api.guanyat();
        await espera(); if (!alive) return;
        text.textContent = G11.revenja; carta('vg11-fi', G11.guanyes, G11.marcador.replace('{n}', he)); primerPla(G11_DERROTA, G11.ppFi);
        await espera(); if (!alive) return;
        api.win();
        return;
      }
      busy = false; root.classList.remove('vg11-ocupat');
    }

    picks.forEach(b => b.onclick = () => juga(b.dataset.h));
    // Keys 1 to 5 throw the hand with that number, as the badges on the buttons say.
    const onKey = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const i = e.key.length === 1 ? '12345'.indexOf(e.key) : -1;
      // While a throw plays or a story line waits, a number key must not take the focus from "Següent".
      if (i < 0 || busy) return;
      e.preventDefault(); picks[i].focus({ preventScroll: true }); juga(HANDS[i]);
    };
    document.addEventListener('keydown', onKey);
    lvl(); marca();
    return () => { alive = false; timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); [mine, his].forEach(x => x.getAnimations().forEach(a => a.cancel())); };
  }
};
