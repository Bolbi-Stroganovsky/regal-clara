// Day 16: the same trip to France, and the huge French tacos. Two phases: Adrià's taco bursts and Clara saves its fries in a tray;
// then she eats hers: she lets the sauce settle between bites so it never bursts, and finishes it before it goes cold.
// The engine (app.js) provides T, JOCS, $, $$, pick, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent.

T.tacos = {
  title: 'Tacos francesos',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: "Tacos francesos gegants. El de l'Adrià ha petat: salva-li les patates i menja't el teu sense que esclati.",
  hints: [
    'Ara la safata és més ampla i les patates cauen més a poc a poc; després, la salsa reposa abans.',
    'La safata encara és més ampla i plou menys salsa picant; després, el taco ja no es refreda i el botó de mossegar es posa groc quan pots.'
  ],
  peu: "Tacos francesos gegants: el teu, sencer; el de l'Adrià, per tot arreu.",
  aria1: "Un local de tacos francesos. El taco de l'Adrià esclata i en plouen patates.",
  aria2: 'El teu taco, de prop. A la dreta, la pressió de la salsa.',
  fase: 'Fase {n} de 2',
  fases: ["Les patates de l'Adrià", 'El teu taco'],
  // The button that starts each phase.
  som: ['Som-hi', 'A mossegar'],
  adria: 'Adrià',
  clara: 'Clara',

  // Phase 1: Adrià's taco bursts and its fries rain down on the tray.
  comenca: 'Mira quin taco. Li faig el primer mos i…',
  pam: 'PAM!',
  peta: 'Ha petat al primer mos. Salva les patates amb la safata, però la salsa ni tocar-la!',
  salvades: 'Patates salvades',
  terra: 'A terra',
  esq: "Safata a l'esquerra",
  dre: 'Safata a la dreta',
  salsa: ['Salsa a la safata: una patata xopa.', 'Això era salsa picant, no patata.'],
  massa: 'Massa patates a terra. En demano un altre… i també peta.',
  salvat: 'Patates salvades. Me les menjo amb les mans. Del taco, ni rastre.',

  // Phase 2: hers. Each bite pushes the sauce's pressure up; it has a line she must stay under.
  ara: 'El meu ha durat un mos. A veure el teu.',
  regla: 'Mossega quan la pressió sigui per sota de la ratlla: si la passes, peta.',
  pressio: 'Pressió',
  mossegades: 'Mossegades',
  calent: 'Calent',
  mossega: 'Mossega',
  espai: 'Espai',
  nyam: ['NYAM!', 'NYAC!', 'CRUNCH!'],
  be: ['Bon mos.', 'Això és tècnica.', 'Jo a aquestes alçades ja anava xop.'],
  esclata: ['Ha esclatat. Benvinguda al club.', 'PAM. Ara ja som dos.'],
  nou: "Te'n demano un altre. Aquest el pago jo.",
  fred: "S'ha refredat. Te'n porto un altre de calent.",
  ultim: "L'últim mos. No m'ho puc mirar.",
  gota: 'Ni una gota!',
  fet: 'Acabat. Ni una gota.',
  celles: 'Com ho fas? Jo encara tinc salsa a les celles.',
  fi: "Fi de l'episodi",

  // The anime close-ups: a short cry over the big moments; the talk box keeps the whole line.
  ppPeta: 'Al primer mos!',
  ppSalvat: 'Del taco, ni rastre!',
  ppEsclata: 'El meu taco!',
  ppCelles: 'Salsa a les celles!'
};

Object.assign(SONS, { 'tacos-mos': [3, 1], 'tacos-xof': [1, 0.85], 'tacos-pop': [1, 0.6] });

/* ---------- the drawings ---------- */
// The French taco: a grilled tortilla folded into a parcel, its flaps meeting in a seam, centred on 0 0.
// Its four sides, in its own frame: 0 top, 1 right, 2 bottom, 3 left; each with two points past the rounded corners and the outward normal.
const TAC_COSTATS = [
  { a: [-50, -58], b: [50, -58], n: [0, -1] },
  { a: [70, -38], b: [70, 38], n: [1, 0] },
  { a: [50, 58], b: [-50, 58], n: [0, 1] },
  { a: [-70, 38], b: [-70, -38], n: [-1, 0] }
];
// A point along side s: t from corner a to corner b, d outwards (negative: inside the taco).
const tacPunt = (s, t, d) => { const { a, b, n } = TAC_COSTATS[s]; return [a[0] + (b[0] - a[0]) * t + n[0] * d, a[1] + (b[1] - a[1]) * t + n[1] * d]; };
// The k-th bite on a side: middle, then each end, then a row deeper.
const tacMos = (s, k) => tacPunt(s, [0.5, 0.2, 0.8][k % 3], -Math.floor(k / 3) * 16);
const tacForat = ([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#000000"/>`;
// Round each bite the filling shows: cheese sauce, then the meat.
const tacVora = ([x, y]) => `<circle cx="${x}" cy="${y}" r="29" fill="#FFE08A" stroke="none"/><circle cx="${x}" cy="${y}" r="25.5" fill="#A0602E" stroke="none"/>`;
const tacLinia = ([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="none"/>`;
const TAC_COS = `<path d="M-70-58L-28 0L-70 58Z" fill="#E5A94F" stroke-width="2.2"/><path d="M70-58L28 0L70 58Z" fill="#E5A94F" stroke-width="2.2"/><path d="M-28 0H28" stroke-width="2.2"/>
<g stroke="#A8662A" stroke-width="4.5" stroke-linecap="round" opacity=".5">${[-66, -36, -6, 24, 54].map(y => `<path d="M-80 ${y}L80 ${y + 26}"/>`).join('')}</g>
<g fill="#D08E3A" stroke="none" opacity=".8"><ellipse cx="-42" cy="-28" rx="6" ry="3.5"/><ellipse cx="16" cy="-40" rx="5" ry="3"/><ellipse cx="46" cy="22" rx="6" ry="3.5"/><ellipse cx="-12" cy="36" rx="5" ry="3"/></g>
<path d="M-28 0q-3 9 2 14q5-7-2-14zM28 0q3 9-2 14q-5-7 2-14z" fill="#FFE08A" stroke-width="1.8"/>
<path d="M-56-45q12-8 30-8" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>`;
// What the bites (one count per side) show: the holes for the mask, their rims of filling and outlines, and a fry poking out of each.
const tacMossos = mossos => {
  const ms = mossos.flatMap((n, s) => Array.from({ length: n }, (_, k) => [s, k, tacMos(s, k)]));
  return {
    forats: ms.map(m => tacForat(m[2])).join(''),
    vores: ms.map(m => tacVora(m[2])).join('') + ms.map(m => tacLinia(m[2])).join(''),
    patates: ms.map(([s, k, [x, y]]) => { const { n } = TAC_COSTATS[s]; return `<rect x="-3.5" y="-24" width="7" height="24" rx="2" fill="#FFE27A" transform="translate(${x} ${y}) rotate(${-Math.atan2(n[0], n[1]) * 180 / Math.PI + [14, -20, 6][k % 3]})"/>`; }).join('')
  };
};
// The whole taco with its bites. id names its mask and clip, which must be unique on the page.
const tacTaco = (id, mossos = [0, 0, 0, 0]) => {
  const m = tacMossos(mossos);
  return `<defs><clipPath id="${id}-clip"><rect x="-70" y="-58" width="140" height="116" rx="18"/></clipPath>
<mask id="${id}-mos" maskUnits="userSpaceOnUse" x="-110" y="-110" width="220" height="220"><rect x="-110" y="-110" width="220" height="220" fill="#FFFFFF"/><g class="tac-forats">${m.forats}</g></mask></defs>
<g mask="url(#${id}-mos)" stroke="#1C2147" stroke-width="3" stroke-linejoin="round">
<rect x="-70" y="-58" width="140" height="116" rx="18" fill="#F4C46A"/>
<g clip-path="url(#${id}-clip)">${TAC_COS}<g class="tac-vores">${m.vores}</g></g>
</g><g class="tac-patates" stroke="#1C2147" stroke-width="2.2">${m.patates}</g>`;
};
// An explosion star of n points between radii r1 and r2.
const tacEstel = (n, r1, r2) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? r2 : r1, a = Math.PI * i / n; return `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }).join('L') + 'Z';
const TAC_PETA = `<g stroke="#1C2147" stroke-width="3" stroke-linejoin="round"><path d="${tacEstel(13, 94, 60)}" fill="#FFD23F"/><path d="${tacEstel(9, 62, 38)}" fill="#FF8A3D"/><path d="${tacEstel(7, 34, 20)}" fill="#FFFFFF"/>
<path d="M-78-30l20-12 7 16-19 9z" fill="#F4C46A"/><path d="M58-50l22 4-6 18-18-6z" fill="#F4C46A"/><path d="M50 54l18 14-14 10-10-14z" fill="#F4C46A"/><path d="M-64 50l-8 20 16 4 6-16z" fill="#F4C46A"/>
<rect x="-6" y="-92" width="8" height="26" rx="2" fill="#FFE27A" transform="rotate(-18)"/><rect x="70" y="-14" width="8" height="26" rx="2" fill="#FFE27A" transform="rotate(30)"/></g>`;
const TAC_BOOM = `<svg viewBox="-100 -100 200 200" aria-hidden="true">${TAC_PETA}</svg>`;
// A splat of cheese sauce, for the lens when a taco bursts.
const TAC_TACA = `<svg viewBox="-40 -40 80 80" aria-hidden="true"><g stroke="#1C2147" stroke-width="2.5" fill="#FFE08A"><path d="M-20-14Q-12-30 2-22Q16-32 22-16Q36-8 24 4Q30 22 10 20Q2 34-10 22Q-28 26-24 8Q-36-2-20-14Z"/><circle cx="30" cy="-24" r="4"/><circle cx="-30" cy="22" r="3"/><circle cx="20" cy="30" r="2.5"/></g><path d="M-10-12q6-4 12-2" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
const TAC_TAQUES = [[8, 10, 26, -10], [70, 6, 20, 30], [4, 58, 18, 70], [58, 64, 24, -40], [30, 30, 14, 15]]
  .map(([x, y, w, r]) => `<span class="tac-taca" style="left:${x}%;top:${y}%;width:${w}%;rotate:${r}deg">${TAC_TACA}</span>`).join('');
// The paper tray with its red check, and twelve fries in it, one per fry saved.
const TAC_PILA = [[16, -8, -16], [70, -9, 14], [40, -11, -4], [26, -6, 10], [56, -7, -12], [82, -5, 20], [33, -12, 18], [62, -12, -20], [48, -6, 6], [20, -11, -26], [76, -12, 4], [44, -13, 24]];
const TAC_SAFATA = `<defs><pattern id="tac-quadres" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#FFFFFF"/><path d="M0 0h5v5H0zM5 5h5v5H5z" fill="#FF4F9A"/></pattern></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">${TAC_PILA.map(([x, y, r]) => `<rect class="tac-pila" x="${x - 3}" y="${y}" width="6" height="20" rx="1.5" fill="#FFE27A" transform="rotate(${r} ${x} ${y + 20})"/>`).join('')}
<path d="M2 0H98L90 30H10Z" fill="url(#tac-quadres)"/><path d="M1 0H99" stroke-width="3.2" stroke-linecap="round"/></g>`;

// The tacos place: tiled wall, a window on the evening, the neon and the menu, the counter and a checked floor. A lazy egg sticker sleeps under the menu.
const TAC_LOCAL = `<svg viewBox="0 0 360 200" class="tac-svg" aria-hidden="true">
<defs><linearGradient id="tac-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient>
<pattern id="tac-rajola" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#E9F1FF"/><path d="M20 0V20H0" fill="none" stroke="#BCD0F2" stroke-width="1.5"/></pattern>
<pattern id="tac-terra" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#FFFFFF"/><path d="M0 0h12v12H0zM12 12h12v12H12z" fill="#C4D3F5"/></pattern></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="200" fill="url(#tac-rajola)" stroke="none"/>
<rect x="12" y="16" width="80" height="98" rx="4" fill="url(#tac-cel)"/>
<path d="M14 96l10-8h10v-10l12-8 12 8v14h12l8-10 12 9v31H14z" fill="#4563C2" stroke-width="1.8"/>
<g fill="#FFD23F" stroke="none"><rect x="40" y="84" width="5" height="6"/><rect x="72" y="94" width="5" height="6"/><rect x="24" y="96" width="5" height="6"/></g>
<path d="M52 16V114M12 64H92" stroke-width="3"/><rect x="12" y="16" width="80" height="98" rx="4" fill="none" stroke-width="3"/>
<rect x="262" y="14" width="86" height="34" rx="8" fill="#1C2147"/>
<text x="305" y="38" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="17" fill="#FFE3F0" stroke="#FF4F9A" stroke-width="1.4" paint-order="stroke">TACOS</text>
<rect x="262" y="56" width="86" height="62" rx="3" fill="#26305E"/>
<path d="M271 68h38M271 80h50M271 92h32M271 104h44" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<path d="M331 68h8M331 80h8M331 92h8M331 104h8" stroke="#FFD23F" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(305 128)"><path d="M-16 6q-4-8 6-9q6-6 14-1q10-2 12 6q4 6-4 8h-24q-6 0-4-4z" fill="#FFFFFF" stroke-width="1.6"/><ellipse cx="2" cy="1" rx="9" ry="6" fill="#FFC93D" stroke-width="1.6"/><path d="M-2 0h3M5 0h3" stroke-width="1.3"/><path d="M1.5 3.6q1.5 1 3 0" fill="none" stroke-width="1.2"/></g>
<rect y="136" width="360" height="9" fill="#FFFFFF"/><rect y="145" width="360" height="25" fill="#FF4F9A"/><path d="M0 157H360" stroke="#D63C82" stroke-width="3"/>
<rect y="170" width="360" height="30" fill="url(#tac-terra)"/>
</g></svg>`;

// The keepsake in the album: the eyecatch card of episode 16.
const TAC_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="Un taco francès gegant, mossegat, i patates per l'aire">
<defs><linearGradient id="tac-pic-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#tac-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".5" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [300, 206, 300, 230], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,132 ${a},${b} ${c},${d}"/>`).join('')}</g>
<g transform="translate(244 54) scale(.4)">${TAC_PETA}</g>
${[[48, 72, -30], [252, 182, 25], [60, 200, 64], [236, 112, -12], [104, 34, 40]].map(([x, y, r]) => `<rect x="-4" y="-14" width="8" height="28" rx="2" fill="#FFE27A" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')}
<g transform="translate(150 134) rotate(-10) scale(1.2)"><g transform="translate(6 6)" mask="url(#tac-pic-mos)"><rect x="-70" y="-58" width="140" height="116" rx="18" fill="#1C2147"/></g>${tacTaco('tac-pic', [3, 0, 0, 0])}</g>
<g fill="#FFD23F" stroke-width="2"><path d="M250 214l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M40 118l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">${T.tacos.title}</text>
</g></svg>`;

const TAC_FLETXA = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M16 4L7 12l9 8z' : 'M8 4l9 8-9 8z'}" fill="currentColor" stroke="#1C2147" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const TAC = {
  meta: 12,                    // fries to save in phase 1
  terra: [6, 8, 10],           // fries on the floor before Adrià orders another taco (which bursts too)
  cada: [650, 800, 950],       // ms between things falling
  salsa: [0.25, 0.17, 0.1],    // share of them that is hot sauce, not fries
  vmax: [44, 35, 27],          // fastest fall, % of the stage height per second
  safata: [24, 30, 36],        // tray width, % of the stage
  mossos: [10, 9, 8],          // bites to finish the taco
  puja: [26, 22, 18],          // pressure each bite adds; past 100 it bursts
  baixa: [11, 14, 18],         // pressure that settles per second
  calor: [50, 75, 0]           // seconds before it gets cold; 0, never
};

JOCS.tacos = {
  pic: TAC_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-tacos" data-fase="0" data-nivell="0"><div class="tac-stage" role="img"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="tac-panel"></div></div>`;
    const root = $('.j-tacos', el), stage = $('.tac-stage', root), panel = $('.tac-panel', root), vn = $('.vn', root);
    const timers = new Set();
    let alive = true, raf = 0, pas = null, onKey = null, onUp = null, who = '', llegit = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    // Who speaks, with which badge: Clara always with her taco.
    const say = (s, w = 'adria') => {
      const cara = w === 'clara' ? 'clara-taco' : w;
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
      llegit = performance.now() + 1050 + 40 * s.length;
    };
    // The ms the line on screen still needs to be read (a second, and 40 ms a character): nothing that happens by itself replaces a line before that.
    const falta = () => Math.max(0, llegit - performance.now());
    // A story line: it stays until she presses "Següent" (seguent, in app.js), and nothing of the game runs meanwhile.
    const conta = (s, w) => { say(s, w); return seguent(vn).then(() => { llegit = 0; }); };
    // The card between phases. Its button is also the tap that lets sound play on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="tac-carta"><p class="tac-carta-n">${t.fase.replace('{n}', n)}</p><p class="tac-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.tac-carta .btn', stage);
      // A press does not count while a close-up crosses, as with "Següent".
      b.onclick = () => { if ($('main .game .pp')) return; sfx.tap(); $('.tac-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    // A sound word in the air, anime style.
    const avis = s => {
      $('.tac-avis', stage)?.remove();
      stage.insertAdjacentHTML('beforeend', `<p class="tac-avis">${s}</p>`);
      const a = $('.tac-avis', stage);
      later(() => a.remove(), 900);
    };
    // Restarts a one-shot animation; the others on the same element go, or the last one in the CSS would hide it.
    const replay = (e, cls) => { e.classList.remove('tac-mos', 'tac-arriba', 'tac-bot', 'tac-xop', cls); void e.getBoundingClientRect(); e.classList.add(cls); };
    // One loop for both phases; a hidden tab pauses it, and a long frame counts as a short one.
    let last = 0;
    const frame = ts => { raf = requestAnimationFrame(frame); const dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts; pas?.(dt); };
    raf = requestAnimationFrame(frame);
    const handler = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // A focused button clicks itself with these; the game's own controls leave them to the game, so Space always bites.
      if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button') && !e.target.closest('.tac-ctrl')) return;
      onKey?.(e);
    };
    const handlerUp = e => onUp?.(e.key);
    const blur = () => onUp?.('blur');
    document.addEventListener('keydown', handler);
    document.addEventListener('keyup', handlerUp);
    addEventListener('blur', blur);

    /* Phase 1: Adrià's taco bursts and the fries rain; the tray catches them and dodges the hot sauce. */
    function patates() {
      root.dataset.fase = 1;
      stage.setAttribute('aria-label', t.aria1);
      stage.innerHTML = `${TAC_LOCAL}<div class="tac-adria"><span class="tac-qui">${face('adria')}</span><svg class="tac-taco" viewBox="-100 -100 200 200" aria-hidden="true">${tacTaco('tac-a')}</svg></div><div class="tac-boom" hidden>${TAC_BOOM}</div><div class="tac-pluja"></div><div class="tac-safata"><svg viewBox="0 -14 100 46" aria-hidden="true">${TAC_SAFATA}</svg></div>`;
      panel.innerHTML = `<div class="tac-hud"><div><p><span>${t.salvades}</span><b class="tac-n"></b></p><div class="tac-barra"><i></i></div></div><div><p><span>${t.terra}</span><b class="tac-m"></b></p><div class="tac-barra tac-roja"><i></i></div></div></div>
        <div class="tac-ctrl tac-dos"><button type="button" class="tac-mou" data-d="L" aria-label="${t.esq}">${TAC_FLETXA(-1)}<kbd>←</kbd></button><button type="button" class="tac-mou" data-d="R" aria-label="${t.dre}"><kbd>→</kbd>${TAC_FLETXA(1)}</button></div>`;
      const pluja = $('.tac-pluja', stage), safata = $('.tac-safata', stage);
      const held = { L: 0, R: 0 };
      let items = [], salvades = 0, perdudes = 0, x = 50, acc = 0, juga = false;
      const hud = () => {
        const max = TAC.terra[lvl()];
        $('.tac-n', panel).textContent = `${salvades} / ${TAC.meta}`; $('.tac-m', panel).textContent = `${perdudes} / ${max}`;
        $('.tac-barra i', panel).style.width = salvades / TAC.meta * 100 + '%';
        $('.tac-roja i', panel).style.width = Math.min(1, perdudes / max) * 100 + '%';
        $$('.tac-pila', safata).forEach((f, i) => f.style.visibility = i < salvades ? 'visible' : 'hidden');
        posa(); // the tray widens as soon as the game eases
      };
      const amplada = () => TAC.safata[lvl()];
      const posa = () => { const w = amplada(); x = Math.min(100 - w / 2, Math.max(w / 2, x)); safata.style.left = x + '%'; safata.style.width = w + '%'; };
      // The tray's rim, % of the stage height: it sits at 5% from the bottom and its drawing is 46 tall for 100 wide on a 360 by 200 stage.
      const vora = () => 95 - amplada() * 1.8 * 0.46 * (32 / 46);
      function cau() {
        const salsa = Math.random() < TAC.salsa[lvl()];
        const e = document.createElement('i');
        e.className = 'tac-cau ' + (salsa ? 'tac-gota' : 'tac-patata');
        pluja.append(e);
        items.push({ e, salsa, x: 44 + Math.random() * 12, y: 24, vx: (Math.random() * 2 - 1) * 22, vy: -20 - Math.random() * 16, r: Math.random() * 360, vr: (Math.random() * 2 - 1) * 280 });
      }
      function agafa(it) {
        it.fora = true; it.e.remove();
        if (it.salsa) {
          fail(true); snd('tacos-xof', 0.5, 1.3); tone(160, 0.2, 'sawtooth', 0, 0.05, 90);
          // Two drops in a row: the first line stays, the second is not said.
          salvades = Math.max(0, salvades - 1); replay(safata, 'tac-xop'); if (!falta()) say(pick(t.salsa));
        } else {
          salvades++; tone(520 + salvades * 45, 0.09, 'triangle', 0, 0.09); hiss(0.04, 0.04, 5000); replay(safata, 'tac-bot');
        }
        hud();
        if (salvades >= TAC.meta) salvat();
      }
      function aterra(it) {
        it.terra = true; it.y = 95; it.r = it.salsa ? 0 : 84 + Math.random() * 12;
        it.e.classList.add(it.salsa ? 'tac-bassal' : 'tac-terra');
        if (it.salsa) return tone(140, 0.12, 'sine', 0, 0.08, 70);
        perdudes++; tone(320, 0.1, 'square', 0, 0.03, 150); hud();
        if (perdudes >= TAC.terra[lvl()]) massa();
      }
      pas = dt => {
        if (!juga) return;
        if (held.R !== held.L) { x += (held.R - held.L) * 95 * dt; posa(); }
        if ((acc += dt * 1000) >= TAC.cada[lvl()]) { acc = 0; cau(); }
        const vmax = TAC.vmax[lvl()], w = amplada(), cap = vora();
        for (const it of items) {
          if (it.terra || it.fora) continue;
          const y0 = it.y;
          it.vy = Math.min(vmax, it.vy + 80 * dt); it.y += it.vy * dt; it.x += it.vx * dt; it.r += it.vr * dt;
          if (it.x < 3 || it.x > 97) { it.vx = -it.vx; it.x = Math.min(97, Math.max(3, it.x)); }
          // Judged once, as it crosses the rim: under it, it is too late to catch.
          if (y0 < cap && it.y >= cap && Math.abs(it.x - x) <= w / 2 + 1.5) { agafa(it); if (!juga) return; continue; }
          if (it.y >= 95) aterra(it);
          it.e.style.cssText = `left:${it.x}%;top:${it.y}%;rotate:${it.r}deg`;
          if (!juga) return;
        }
        items = items.filter(it => !it.fora);
      };
      // Adrià bites, the taco strains, and bursts. The first time he says what to do, and the fries wait for her "Següent";
      // afterwards the burst says it all.
      function peta(primer) {
        root.classList.remove('tac-esclatat'); $('.tac-boom', stage).hidden = true;
        replay(root, 'tac-tensa'); tone(200, 0.7, 'sawtooth', 0, 0.04, 700);
        later(async () => {
          root.classList.remove('tac-tensa'); root.classList.add('tac-esclatat'); $('.tac-boom', stage).hidden = false;
          snd('tacos-xof', 1, 0.75); tone(90, 0.45, 'sawtooth', 0, 0.1, 40); hiss(0.35, 0.2, 500);
          avis(t.pam);
          if (primer) { primerPla('adria', t.ppPeta); await conta(t.peta); juga = true; acc = TAC.cada[lvl()]; }
          else later(() => { juga = true; acc = TAC.cada[lvl()]; }, 600);
        }, 750);
      }
      // The rain stops at once; his line comes once the one on screen has had its reading time, and waits for her.
      function massa() {
        juga = false; fail(); posa();
        later(async () => { await conta(t.massa); pluja.innerHTML = ''; items = []; salvades = perdudes = 0; hud(); peta(false); }, falta());
      }
      function salvat() {
        juga = false; pas = null; held.L = held.R = 0;
        for (const it of items) if (!it.terra) it.e.remove();
        sfx.ok();
        $$('button', panel).forEach(b => b.disabled = true);
        // The card's button is the wait of his line.
        later(() => { say(t.salvat); primerPla('adria', t.ppSalvat); card(2, menja); }, falta());
      }
      onKey = e => { const d = { ArrowLeft: 'L', ArrowRight: 'R' }[e.key]; if (d) { e.preventDefault(); held[d] = 1; } };
      onUp = k => { const d = { ArrowLeft: 'L', ArrowRight: 'R' }[k]; if (d) held[d] = 0; if (k === 'blur') held.L = held.R = 0; };
      // The tray follows the finger or the mouse over the stage, and the two buttons push it while held.
      stage.onpointerdown = stage.onpointermove = e => { if (!juga) return; const r = stage.getBoundingClientRect(); x = (e.clientX - r.left) / r.width * 100; posa(); };
      $$('.tac-mou', panel).forEach(b => {
        const d = b.dataset.d;
        b.onpointerdown = e => { e.preventDefault(); held[d] = 1; b.setPointerCapture?.(e.pointerId); };
        b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { held[d] = 0; };
      });
      posa(); hud(); say(t.comenca);
      card(1, () => peta(true));
    }

    /* Phase 2: her taco. Bite only while the pressure is under the line, and finish it before it goes cold. */
    function menja() {
      root.dataset.fase = 2; root.classList.remove('tac-esclatat');
      stage.setAttribute('aria-label', t.aria2);
      stage.onpointerdown = stage.onpointermove = null;
      stage.innerHTML = `<div class="tac-plat"><div class="tac-tremola"><svg class="tac-taco" viewBox="-90 -90 180 180" aria-hidden="true">${tacTaco('tac-c')}</svg></div></div>
        <div class="tac-boom" hidden>${TAC_BOOM}</div><div class="tac-pressio"><span>${t.pressio}</span><div class="tac-tub"><i></i><b class="tac-ratlla"></b></div></div><div class="tac-taques">${TAC_TAQUES}</div>`;
      panel.innerHTML = `<div class="tac-hud"><div><p><span>${t.mossegades}</span><b class="tac-n"></b></p><div class="tac-barra"><i></i></div></div><div><p><span>${t.calent}</span></p><div class="tac-barra tac-calor"><i></i></div></div></div>
        <div class="tac-ctrl tac-un"><button type="button" class="tac-mossega">${t.mossega}<kbd>${t.espai}</kbd></button></div>`;
      const plat = $('.tac-plat', stage), taco = $('.tac-taco', stage), tub = $('.tac-tub i', stage), ratlla = $('.tac-ratlla', stage), boto = $('.tac-mossega', panel);
      let P = 0, fet = 0, calor = 1, viu = false, ocupat = false, rebentat = false;
      // Every bite is taken from the top, eating the taco downwards.
      const pinta = () => {
        const m = tacMossos([fet, 0, 0, 0]);
        $('.tac-forats', taco).innerHTML = m.forats; $('.tac-vores', taco).innerHTML = m.vores; $('.tac-patates', taco).innerHTML = m.patates;
      };
      const hud = () => { const n = TAC.mossos[lvl()]; $('.tac-n', panel).textContent = `${Math.min(fet, n)} / ${n}`; $('.tac-barra i', panel).style.width = Math.min(1, fet / n) * 100 + '%'; };
      const mostra = () => {
        const n = lvl(), linia = 100 - TAC.puja[n];
        tub.style.height = P + '%'; ratlla.style.bottom = linia + '%';
        root.toggleAttribute('data-perill', viu && P > linia);
        plat.style.scale = 1 + P / 100 * 0.07;
        $('.tac-calor i', panel).style.width = Math.max(0, calor) * 100 + '%';
        boto.classList.toggle('tac-toca', n === 2 && viu && P <= linia);
      };
      function nou() {
        root.classList.remove('tac-esclatat', 'tac-fred');
        P = 0; fet = 0; calor = 1; viu = true; pinta();
        replay(plat, 'tac-arriba'); snd('tacos-pop', 1, 0.9 + Math.random() * 0.2);
        hud(); mostra();
      }
      function mossega() {
        if (!viu || ocupat) return;
        const n = lvl();
        ocupat = true; later(() => { ocupat = false; }, 360);
        replay(plat, 'tac-mos');
        if (P + TAC.puja[n] > 100) return esclata();
        snd('tacos-mos', 1, 0.9 + Math.random() * 0.25); avis(pick(t.nyam));
        P += TAC.puja[n]; fet++; pinta();
        hud();
        if (fet >= TAC.mossos[n]) return acaba();
        if (fet === TAC.mossos[n] - 1) say(t.ultim); else if (Math.random() < 0.35) say(pick(t.be));
        mostra();
      }
      async function esclata() {
        viu = false; fail(true); P = 100; mostra();
        snd('tacos-xof', 1, 0.7); tone(80, 0.6, 'sawtooth', 0, 0.12, 35); hiss(0.5, 0.25, 300);
        root.classList.add('tac-esclatat'); $('.tac-boom', stage).hidden = false; avis(t.pam);
        // Her surprised close-up, the first burst only. The next taco comes when she has read what happened.
        if (!rebentat) { rebentat = true; primerPla('clara-rara', t.ppEsclata); }
        await conta(pick(t.esclata));
        $('.tac-boom', stage).hidden = true; say(t.nou); nou();
      }
      // It goes cold at once; his line comes once the one on screen has had its reading time, and waits for her.
      function refreda() {
        viu = false; fail(); mostra(); root.classList.add('tac-fred');
        later(() => conta(t.fred).then(nou), falta());
      }
      function acaba() {
        // The last bite was the game: it is won, and what follows is the ending.
        viu = false; pas = null; mostra(); api.guanyat();
        root.classList.add('tac-menjat'); sfx.fanfare(); snd('tacos-pop', 1, 1.2);
        later(async () => {
          stage.insertAdjacentHTML('beforeend', `<div class="tac-fi"><span class="tac-fi-cara">${face('clara-taco')}</span><p>${t.gota}</p></div>`);
          await conta(t.fet, 'clara');
          // The end button is the wait of his last line; a press does not count while his close-up crosses.
          say(t.celles); primerPla('adria', t.ppCelles);
          $('.tac-ctrl', panel).outerHTML = `<button type="button" class="btn tac-acaba">${t.fi}</button>`;
          const b = $('.tac-acaba', panel); b.onclick = () => { if (!$('main .game .pp')) api.win(); }; b.focus({ preventScroll: true });
        }, 500);
      }
      pas = dt => {
        if (!viu) return;
        const n = lvl();
        P = Math.max(0, P - TAC.baixa[n] * dt);
        // It cools from the first bite, so reading the rules costs nothing.
        if (!TAC.calor[n]) calor = 1; else if (fet) calor -= dt / TAC.calor[n];
        if (calor <= 0) return refreda();
        mostra();
      };
      onKey = e => {
        if (![' ', 'Enter', 'ArrowUp'].includes(e.key)) return;
        e.preventDefault();
        if (!e.repeat) mossega();
      };
      onUp = null;
      // Mouse and touch: the button does not keep the focus, so the space bar always bites. A tap on the taco bites too.
      boto.onmousedown = e => e.preventDefault();
      boto.onclick = mossega;
      plat.onclick = mossega;
      // His line waits for her; then the rule and the taco, which waits for her first bite.
      hud(); mostra();
      conta(t.ara).then(() => { say(t.regla); nou(); });
    }

    lvl(); patates();
    return () => {
      alive = false; pas = null; cancelAnimationFrame(raf);
      timers.forEach(id => clearTimeout(id));
      document.removeEventListener('keydown', handler); document.removeEventListener('keyup', handlerUp); removeEventListener('blur', blur);
    };
  }
};
