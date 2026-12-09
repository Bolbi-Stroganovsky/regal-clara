// Day 21: a Friday at Adrià's parents' house with nothing for dinner. Three phases: search the kitchen, stack the dinner while Bruce prowls the counter, and give it a name.
// The engine (app.js) provides T, JOCS, $, $$, pick, shuffle, calm, sfx, tone, snd, SONS, face, primerPla and seguent.

T.divendres = {
  title: 'Divendres a casa',
  intro: "Divendres a casa dels pares de l'Adrià i la nevera buida. Troba el sopar, munta'l i que en Bruce no te'l robi.",
  hints: [
    "Ara tot va més a poc a poc: la gana de l'Adrià i en Bruce.",
    'Ara et marco en groc on és en Bruce i on has de deixar caure cada capa.'
  ],
  peu: 'Divendres a casa: la nevera buida, un ou amb mandra i en Bruce vigilant el sopar.',
  fase: 'Fase {n} de 3',
  fases: ['El rebost', 'El muntatge', 'La història'],
  // The button that starts each phase.
  som: ['Obre la cuina', 'A muntar', 'Posa-li nom'],
  adria: 'Adrià',
  clara: 'Clara',
  bruce: 'Bruce',

  // Phase 1: nine doors, three things worth eating, and Bruce hiding behind one of them.
  comenca: 'No hi ha res per sopar. Busca pa, pernil i iogurt. On vegis ulls grocs, no obris.',
  lloc: 'Compte: a casa dels meus pares res no és on toca.',
  gana: "Gana de l'Adrià",
  sopar: 'Per sopar',
  obre: 'Obre: {x}',
  llocs: ['Armari', 'Rebost', 'Panera', 'Nevera', 'Congelador', 'Microones', 'Calaix', 'Forn', 'Fruitera'],
  // What is behind a door: its name, and what Clara says when she finds it.
  cosa: {
    pa: ['Pa de motlle', 'Pa de motlle! Una mica tou, però és pa.'],
    pernil: ['Pernil dolç', 'Pernil dolç. Tres llesques, les últimes.'],
    iogurt: ['Iogurt', 'Un iogurt natural. Bo fins demà. Serveix.'],
    ou: ['Un ou', 'Un ou ajagut. Té mandra fins i tot de ser truita.'],
    taper: ['Un tàper buit', "Un tàper buit. L'Adrià el va tornar a la nevera així."],
    vell: ['Un iogurt del 2019', 'Un iogurt del 2019. Aquest, no.'],
    oliva: ['Una oliva', 'Una oliva sola al pot. Ningú no gosa menjar-se-la.'],
    gel: ['Gel', 'Gel. I un pèsol de fa tres anys.'],
    batut: ['Proteïna', "La proteïna de l'Adrià. Sense obrir, com el seu pla de gimnàs."]
  },
  bufa: 'Fffff!',
  robat: "En Bruce s'ha endut {x} i l'ha amagat. On? Ves a saber.",
  espant: 'Era en Bruce. No volia res: només espantar-te.',
  afamat: 'Tinc tanta gana que ho he obert i tancat tot. Ara no sé on és res.',
  trobat: 'Pa, pernil i iogurt. Amb això es fa un sopar. Crec.',

  // Phase 2: the layers, dropped from the kitchen tongs onto the plate.
  munta: 'Pa, pernil, iogurt i pa. Deixa-ho caure al plat i vigila el taulell.',
  plat: 'Al plat',
  curt: { pa: 'Pa', pernil: 'Pernil', iogurt: 'Iogurt', tapa: 'Pa' },
  el: { pa: 'el pa', pernil: 'el pernil', iogurt: 'el iogurt', tapa: 'el pa de dalt' },
  espai: 'Espai',
  deixa: 'Deixa-ho',
  xt: 'Xt, Bruce!',
  be: ['Bona!', 'Al mig del plat.', 'Perfecte.'],
  cau: ['A terra. La regla dels cinc segons no val amb en Bruce.', 'Fora del plat. Ningú no ho ha vist.'],
  lluny: 'Encara és lluny',
  fora: ['Fora, Bruce!', 'Xt! Baixa del taulell!', 'Bruce, això no és per a tu.'],
  robat2: "En Bruce s'ha endut {x}. Torna-hi.",
  ensuma: "En Bruce ensuma el plat buit i se'n va. Decebut.",
  fet: 'Ja està. No sé què és, però fa bona pinta.',

  // Phase 3: three reels make up the dish's name and its story.
  nom: 'I com es diu, això? Posa-li nom, que tu tens més imaginació que jo.',
  menu: 'Menú del divendres',
  rodes: ['Plat', 'Estil', 'Història'],
  para: 'Para',
  paraules: [
    ['Kebab', 'Sushi', 'Biquini', 'Lasanya', 'Taco', 'Pizza'],
    ['imperial', 'de supervivència', 'del divendres', 'gurmet', 'a la Bruce', 'sorpresa'],
    ['recepta secreta de la iaia', 'com al japo de Mollet', 'inventat a mitjanit', 'amb estrella (de cartró)', "que l'Adrià no sap fer", 'aprovat per en Bruce']
  ],
  tast: ['Això és pa amb pernil i iogurt.', "Però amb aquest nom, me'l menjo."],
  miau: 'Miau.',
  fi: "Fi de l'episodi",
  // The anime close-ups: a short shout over the line the talk box already says.
  pp: { trobat: 'Sopar trobat. Crec.', fet: 'Xef Clara!', miau: 'Miau.' }
};

Object.assign(SONS, { 'divendres-miau': [3, 0.78], 'divendres-bufit': [1, 0.37], 'divendres-xof': [1, 0.85], 'divendres-timbre': [1, 1], 'divendres-cruixit': [3, 1] });

/* ---------- the drawings ---------- */
const DV_G = s => `<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">${s}</g>`;
// What is behind each door, drawn in an 80 x 60 box.
const DV_COSA = {
  pa: '<path d="M16 54V26Q16 12 30 12H50Q64 12 64 26V54Z" fill="#E09A3E"/><path d="M21 54V28Q21 18 32 18H48Q59 18 59 28V54Z" fill="#FFE7B8"/><path d="M29 25q5-3 10-2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none"/>',
  pernil: '<ellipse cx="34" cy="42" rx="24" ry="11" fill="#FF9EC0"/><path d="M15 41q19 8 38-2" fill="none" stroke="#FFFFFF" stroke-width="2.4"/><ellipse cx="46" cy="30" rx="24" ry="11" fill="#FFB3CF"/><path d="M27 29q19 8 38-2" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>',
  iogurt: '<path d="M24 20H56L52 54H28Z" fill="#FFFFFF"/><path d="M25.5 31H54.5L53.2 43H26.8Z" fill="#2BA8FF"/><rect x="21" y="14" width="38" height="7" rx="2" fill="#D7E6FF"/>',
  // A plain egg lying on its side, no face: the narrow end to the right and a thick shine on the round one, so it reads as an egg even small.
  ou: '<path d="M12 39C12 28 20 20 31 20C45 20 68 29 68 39C68 49 45 58 31 58C20 58 12 50 12 39Z" fill="#FFF6E0"/><path d="M19.5 35q3-7.5 11.5-9" fill="none" stroke="#FFFFFF" stroke-width="4.6" stroke-linecap="round"/>',
  taper: '<rect x="14" y="28" width="52" height="24" rx="5" fill="#BFE3FF"/><rect x="12" y="21" width="56" height="9" rx="3" fill="#FF4F9A"/><path d="M22 40h5M50 45h4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>',
  vell: '<path d="M24 22H56L52 54H28Z" fill="#CFE6A6"/><path d="M21 17Q40 6 59 17V23H21Z" fill="#A9BC78"/><rect x="29" y="30" width="22" height="11" rx="2" fill="#FFFFFF"/><text x="40" y="38.6" text-anchor="middle" font-size="8" font-weight="800" font-family="sans-serif" fill="#1C2147" stroke="none">2019</text><circle cx="65" cy="13" r="2.2" fill="#1C2147" stroke="none"/><path d="M63 11l-3-3M67 11l3-3" stroke="#FFFFFF" stroke-width="1.4"/>',
  oliva: '<path d="M26 22H54V52Q54 56 50 56H30Q26 56 26 52Z" fill="#BFE3FF"/><rect x="24" y="15" width="32" height="8" rx="2" fill="#FFD23F"/><ellipse cx="40" cy="50" rx="6.5" ry="4.5" fill="#6E8F2E"/><circle cx="42.5" cy="49" r="1.7" fill="#FF4F9A" stroke="none"/>',
  gel: '<rect x="13" y="31" width="18" height="18" rx="3" fill="#E8F6FF" transform="rotate(-8 22 40)"/><rect x="34" y="34" width="18" height="18" rx="3" fill="#E8F6FF" transform="rotate(6 43 43)"/><rect x="25" y="14" width="17" height="17" rx="3" fill="#E8F6FF"/><circle cx="61" cy="48" r="4.5" fill="#7CC04A"/>',
  batut: '<rect x="22" y="12" width="36" height="8" rx="2" fill="#1C2147"/><rect x="24" y="19" width="32" height="37" rx="4" fill="#59607A"/><rect x="24" y="28" width="32" height="15" fill="#FFD23F"/><text x="40" y="38.8" text-anchor="middle" font-size="8.5" font-weight="800" font-family="sans-serif" fill="#1C2147" stroke="none">PROT</text>'
};
const dvCosa = k => `<svg viewBox="0 0 80 60" aria-hidden="true">${DV_G(DV_COSA[k])}</svg>`;

// Bruce jumping out of a cupboard, hissing.
const DV_BRUCE_CARA = `<svg viewBox="0 0 120 100" aria-hidden="true"><g stroke="#1C2147" stroke-width="3" stroke-linejoin="round">
<path d="M18 44L13 4L48 26ZM102 44L107 4L72 26Z" fill="#15172B"/><path d="M21 16l4 15 10-5zM99 16l-4 15-10-5z" fill="#FF79B4" stroke="none"/>
<ellipse cx="60" cy="58" rx="46" ry="38" fill="#15172B"/>
<ellipse cx="40" cy="48" rx="10" ry="12" fill="#F2E64A"/><ellipse cx="80" cy="48" rx="10" ry="12" fill="#F2E64A"/><path d="M40 39v18M80 39v18" stroke-width="4" stroke-linecap="round"/>
<path d="M55 63h10l-5 5z" fill="#FF79B4" stroke="none"/><path d="M44 75Q60 64 76 75Q60 92 44 75Z" fill="#FF4F9A"/><path d="M50 72l3 8 3-7M70 72l-3 8-3-7" fill="#FFFFFF" stroke-width="1.4"/>
<path d="M30 66H6M30 72L8 80M90 66h24M90 72l22 8" stroke="#FFFFFF" stroke-width="2"/></g></svg>`;

// Bruce on the counter, side on, facing the plate on his left. His feet are at 0,0.
const DV_GAT = `<g class="dv-gat"><path class="dv-cua" d="M18-9Q34-11 34-29Q34-39 26-37" fill="none" stroke="#15172B" stroke-width="6" stroke-linecap="round"/>
<path d="M-10 0V-8M-3 0V-8M10 0V-8M16 0V-8" stroke="#15172B" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="4" cy="-13" rx="18" ry="9" fill="#15172B"/><path d="M-27-23l1-11 8 6zM-16-28l5-9 3 10z" fill="#15172B"/><circle cx="-18" cy="-21" r="9" fill="#15172B"/>
<ellipse cx="-22" cy="-22" rx="1.9" ry="2.5" fill="#F2E64A" stroke="none"/><ellipse cx="-14.5" cy="-22" rx="1.9" ry="2.5" fill="#F2E64A" stroke="none"/><path d="M-19.6-17.6h3l-1.5 1.6z" fill="#FF79B4" stroke="none"/>
<g class="dv-boca" transform="translate(-26 -12) scale(.32)"></g></g>`;
const DV_EXCL = '<g transform="translate(-18 -38)"><g class="dv-excl"><path d="M-5-24h10l-2.5 15h-5z" fill="#FFD23F"/><circle cy="-3" r="3" fill="#FFD23F"/></g></g>';

// The layers of the dinner, centred on x = 0 with their bottom at y = 0: [height, drawing].
const DV_CAPA = {
  pa: [12, '<path d="M-48 0V-9Q-48-12-45-12H45Q48-12 48-9V0Z" fill="#E09A3E"/><rect x="-44" y="-9" width="88" height="6" rx="2" fill="#FFE7B8" stroke="none"/>'],
  pernil: [6, '<path d="M-50-1Q-50-7-44-7H44Q50-7 50-1Q46 3 40 0Q34 3 28 0Q22 3 16 0Q10 3 4 0Q-2 3-8 0Q-14 3-20 0Q-26 3-32 0Q-38 3-44 0Q-48 2-50-1Z" fill="#FF9EC0"/><path d="M-36-4H30" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>'],
  iogurt: [6, '<path d="M-42-4Q-42-8-36-8H36Q42-8 42-4V-1Q39 6 35-1Q28 2 22-1Q18 8 13-1Q6 2 0-1Q-6 5-10-1Q-18 2-24-1Q-30 7-34-1Q-38 2-42-1Z" fill="#FFFFFF"/>'],
  tapa: [14, '<path d="M-48 0V-8Q-48-15-40-15H40Q48-15 48-8V0Z" fill="#E09A3E"/><path d="M-44-1V-6H44V-1Z" fill="#FFE7B8" stroke="none"/><path d="M-30-11q10-3 22-2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none"/>']
};
const DV_CAPES = ['pa', 'pernil', 'iogurt', 'tapa'];
// The kitchen tongs, holding a layer of height h, or open and empty.
const dvPinces = h => h
  ? `<path d="M-6-90L-3-${h + 1}M6-90L3-${h + 1}" stroke="#59607A" stroke-width="3.4" stroke-linecap="round"/>`
  : '<path d="M-6-90L-11-10M6-90L11-10" stroke="#59607A" stroke-width="3.4" stroke-linecap="round"/>';

const DV_RAJOLES = Array.from({ length: 5 }, (_, i) => `M0 ${24 + i * 24}H360`).join('') + Array.from({ length: 14 }, (_, i) => `M${24 + i * 24} 0V144`).join('');
// The counter at night: the window, the plate, the tongs and Bruce.
const DV_CUINA = `<svg viewBox="0 0 360 200" class="dv-svg" aria-hidden="true"><g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="200" fill="#EAF4FF" stroke="none"/><path d="${DV_RAJOLES}" stroke="#C9D9F5" stroke-width="2"/>
<g transform="translate(22 14)"><rect width="76" height="58" rx="3" fill="#26305E"/><circle cx="54" cy="20" r="10" fill="#FFE7A0" stroke="none"/><circle cx="59" cy="16" r="9" fill="#26305E" stroke="none"/>
<path d="M16 12l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5zM26 40l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#FFD23F" stroke="none"/><path d="M38 0V58M0 29H76" stroke="#FFFFFF" stroke-width="4"/><rect width="76" height="58" rx="3" fill="none" stroke-width="3"/></g>
<rect class="dv-guia" x="150" y="36" width="60" height="104" fill="#FFD23F" fill-opacity=".4" stroke="#E0A800" stroke-dasharray="6 5"/>
<rect x="-4" y="150" width="368" height="54" fill="#FF79B4"/><path d="M120 150V200M240 150V200"/><path d="M54 172h12M174 172h12M294 172h12" stroke-width="3.4" stroke-linecap="round"/>
<rect x="-4" y="144" width="368" height="8" fill="#FFFFFF"/>
<ellipse cx="180" cy="146" rx="64" ry="7" fill="#FFFFFF"/><ellipse cx="180" cy="145" rx="44" ry="3.4" fill="#D7E6FF" stroke="none"/>
<g class="dv-pila" transform="translate(180 143)"></g>
<g class="dv-pinces" transform="translate(180 62)"></g>
<g class="dv-cau"></g>
<g class="dv-gatpos" transform="translate(400 146)">${DV_GAT}${DV_EXCL}</g>
</g></svg>`;

// The keepsake in the album; the engine labels the episode under it, so the band carries the title.
const DV_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="El sopar de supervivència al taulell, amb en Bruce a l'aguait i un ou amb mandra"><defs><linearGradient id="dv-pic-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#dv-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".5" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 160, 0, 180], [300, 30, 300, 54], [300, 120, 300, 134], [300, 170, 300, 186], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,140 ${a},${b} ${c},${d}"/>`).join('')}</g>
<rect x="-4" y="200" width="308" height="56" fill="#FF79B4"/><path d="M100 202V252M200 202V252"/><path d="M42 226h16M142 226h16M242 226h16" stroke-width="4" stroke-linecap="round"/><rect x="-4" y="192" width="308" height="10" fill="#FFFFFF"/>
<ellipse cx="150" cy="194" rx="86" ry="9" fill="#FFFFFF"/><ellipse cx="150" cy="193" rx="60" ry="4.5" fill="#D7E6FF" stroke="none"/>
<g transform="translate(150 192) scale(1.55)">${[['pa', 0], ['pernil', -12], ['iogurt', -18], ['tapa', -24]].map(([k, y]) => `<g transform="translate(0 ${y})">${DV_CAPA[k][1]}</g>`).join('')}</g>
<g transform="translate(-6 133) scale(1.05)">${DV_COSA.ou}</g>
<g transform="translate(262 194) scale(1.7)">${DV_GAT}</g>
<g transform="translate(231 150)"><g class="dv-excl-pic"><path d="M-6-30h12l-3 18h-6z" fill="#FFD23F"/><circle cy="-5" r="3.6" fill="#FFD23F"/></g></g>
<g fill="#FFD23F" stroke-width="2"><path d="M70 52l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M236 66l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="19" fill="#FFFFFF" stroke="none">Divendres a casa</text>
</g></svg>`;

/* ---------- the game ---------- */
const DV_BONS = ['pa', 'pernil', 'iogurt'];
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const DV = {
  gana: [26000, 36000, 50000],          // ms of Adrià's hunger while searching
  salt: [1500, 2100, 3000],             // ms Bruce stays behind one door
  gracia: 480,                          // ms after Bruce moves in before a door counts as his
  per: [2200, 3000, 4000],              // ms of a full swing of the tongs
  tol: [16, 24, 34],                    // how far from the middle of the plate a layer still lands
  gat: [5000, 7000, 9500],              // ms Bruce takes to cross the counter to the plate
  torna: [[3000, 5500], [4500, 7500], [6500, 10000]], // ms before he tries again
  prop: 0.45                            // how far along the counter he is within reach of a "xt"
};
const dvEntre = ([a, b]) => a + Math.random() * (b - a);

JOCS.divendres = {
  pic: DV_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-divendres" data-fase="0" data-nivell="0"><div class="dv-stage"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="dv-panel"></div></div>`;
    const root = $('.j-divendres', el), stage = $('.dv-stage', root), panel = $('.dv-panel', root);
    const timers = new Set();
    let alive = true, onKey = null, who = '', llegit = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    // Badges that first show up later, so the face is there when it pops (the close-ups included).
    ['clara-cuinant', 'bruce'].forEach(c => { new Image().src = `assets/img/cares/${c}.webp`; });
    // Who speaks, and with which of their badges: say(line, 'clara', 'clara-cuinant').
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s; llegit = performance.now() + 1060 + 40 * s.length;
    };
    const clara = s => say(s, 'clara', 'clara-cuinant');
    // A story line: it stays, and the game with it, until she presses Següent.
    const conta = (...a) => { say(...a); return seguent($('.vn', root)); };
    // Nothing that happens by itself replaces a line before she could read it: it is dropped (lliure) or held back (quanLliure).
    const lliure = () => performance.now() >= llegit;
    const quanLliure = f => { const d = llegit - performance.now(); if (d > 0) later(() => quanLliure(f), d); else f(); };
    // The card between phases.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="dv-carta"><p class="dv-carta-n">${t.fase.replace('{n}', n)}</p><p class="dv-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.dv-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.dv-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    const flash = s => {
      $('.dv-avis', stage)?.remove();
      stage.insertAdjacentHTML('beforeend', `<p class="dv-avis">${s}</p>`);
      const a = $('.dv-avis', stage);
      later(() => a.remove(), 1600);
    };
    const handler = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // A focused button answers its own Space and Enter, except the two of phase 2: Space there still drops the layer.
      if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button') && !(e.key === ' ' && e.target.closest('.dv-deixa, .dv-xt'))) return;
      onKey?.(e);
    };
    document.addEventListener('keydown', handler);

    /* Phase 1: open doors to find bread, ham and yoghurt before Adrià's hunger runs out; the door with yellow eyes is Bruce. */
    function rebost() {
      root.dataset.fase = 1;
      const cont = shuffle([...DV_BONS, 'ou', 'taper', 'vell', 'oliva', 'gel', 'batut']), obert = new Set(), cistella = [];
      let gat = -1, des = 0, t0, tick = null, hop, grolls, viu = false;
      stage.innerHTML = `<div class="dv-cuina">${t.llocs.map((l, i) => `<button type="button" class="dv-porta" data-i="${i}" aria-label="${t.obre.replace('{x}', l)}"><span class="dv-dins"></span><span class="dv-ulls" aria-hidden="true"><i></i><i></i></span><span class="dv-fulla"><b>${l}</b><kbd>${i + 1}</kbd></span></button>`).join('')}</div>`;
      panel.innerHTML = `<div class="dv-hud"><p>${t.gana}</p><div class="dv-barra"><i></i></div></div>
        <div class="dv-cistella"><p class="dv-et">${t.sopar}</p><ol>${DV_BONS.map(k => `<li data-k="${k}">${dvCosa(k)}<span>${t.curt[k]}</span></li>`).join('')}</ol></div>`;
      const portes = $$('.dv-porta', stage), barra = $('.dv-barra i', panel);
      const omple = () => $$('.dv-cistella li', panel).forEach(li => li.classList.toggle('dv-tinc', cistella.includes(li.dataset.k)));
      const tanca = i => { obert.delete(i); portes[i].classList.remove('dv-oberta', 'dv-bo'); $('.dv-dins', portes[i]).innerHTML = ''; portes[i].setAttribute('aria-label', t.obre.replace('{x}', t.llocs[i])); };
      // What is behind the closed doors moves around.
      const barreja = () => {
        const tancades = portes.map((_, i) => i).filter(i => !obert.has(i)), c = shuffle(tancades.map(i => cont[i]));
        tancades.forEach((i, j) => { cont[i] = c[j]; });
      };
      const gatA = i => { gat = i; des = Date.now(); portes.forEach((p, j) => p.classList.toggle('dv-bruce', j === i)); };
      // Bruce hops into another closed door, silently.
      const salta = () => {
        const lliures = portes.map((_, i) => i).filter(i => !obert.has(i) && i !== gat);
        gatA(lliures.length ? pick(lliures) : -1);
        hop = later(salta, DV.salt[lvl()]);
      };
      function obre(i) {
        if (!viu) return;
        const p = portes[i];
        if (obert.has(i)) return clara(t.cosa[cont[i]][1]);
        if (i === gat) {
          if (Date.now() - des >= DV.gracia) return bruce();
          // He had only just slipped in: he slips out again before she opens it.
          stop(hop); salta();
        }
        const k = cont[i];
        obert.add(i); p.classList.add('dv-oberta'); p.setAttribute('aria-label', t.cosa[k][0]);
        $('.dv-dins', p).innerHTML = dvCosa(k);
        tone(520, 0.12, 'sawtooth', 0, 0.02, 360);
        if (DV_BONS.includes(k)) {
          cistella.push(k); omple(); p.classList.add('dv-bo');
          [659, 880, 1175].forEach((f, j) => tone(f, 0.12, 'triangle', 0.08 + j * 0.07, 0.1));
          if (cistella.length === DV_BONS.length) return trobat();
        } else tone(330, 0.2, 'triangle', 0.08, 0.07, 220);
        clara(t.cosa[k][1]);
      }
      // She opened Bruce's door: he jumps out and runs off with the last thing she found, to hide it again.
      function bruce() {
        fail(true); snd('divendres-bufit'); tone(900, 0.25, 'sawtooth', 0, 0.04, 300);
        viu = false; stop(hop); gatA(-1);
        $('.dv-salt', stage)?.remove();
        stage.insertAdjacentHTML('beforeend', `<div class="dv-salt">${DV_BRUCE_CARA}<b>${t.bufa}</b></div>`);
        const s = $('.dv-salt', stage); later(() => s.remove(), 1000);
        const k = cistella.pop(), p0 = Date.now();
        if (k) { tanca(cont.indexOf(k)); barreja(); omple(); }
        // What he did is story: Adrià's hunger and Bruce's hopping wait for her.
        conta(k ? t.robat.replace('{x}', t.el[k]) : t.espant).then(() => { t0 += Date.now() - p0; viu = true; hop = later(salta, 1400); });
      }
      // Adrià's hunger runs out: he opens and shuts everything, and what was not taken moves. The search starts over once she has read it.
      function gana() {
        viu = false; stop(hop); gatA(-1); fail();
        [...obert].filter(i => !cistella.includes(cont[i])).forEach(tanca);
        barreja();
        conta(t.afamat).then(() => { t0 = Date.now(); grolls = 0; viu = true; salta(); });
      }
      function trobat() {
        viu = false; stop(tick); stop(hop); tick = null; gatA(-1); root.classList.remove('dv-afamat');
        sfx.ok(); primerPla('adria', t.pp.trobat);
        conta(t.trobat).then(muntatge);
      }
      onKey = e => { const i = '123456789'.indexOf(e.key); if (e.key.length === 1 && i >= 0) { e.preventDefault(); obre(i); } };
      portes.forEach((p, i) => p.onclick = () => obre(i));
      say(t.comenca);
      card(1, async () => {
        // The hunger starts only once the warning is read.
        await conta(t.lloc);
        t0 = Date.now(); grolls = 0; viu = true; salta();
        tick = every(() => {
          if (!viu) return;
          const left = 1 - (Date.now() - t0) / DV.gana[lvl()];
          barra.style.width = Math.max(0, left) * 100 + '%';
          root.classList.toggle('dv-afamat', left < 0.3);
          // His stomach growls at half and at a quarter.
          if (left < 0.5 && grolls === 0 || left < 0.25 && grolls === 1) { grolls++; tone(70, 0.5, 'sawtooth', 0, 0.07, 45); tone(96, 0.4, 'square', 0.18, 0.03, 60); }
          if (left <= 0 && lliure()) gana();
        }, 100);
      });
    }

    /* Phase 2: the tongs swing the next layer over the plate; drop it on the middle, and shoo Bruce when he gets close. */
    function muntatge() {
      root.dataset.fase = 2;
      stage.innerHTML = DV_CUINA;
      panel.innerHTML = `<div class="dv-capes"><p class="dv-et">${t.plat}</p><ol>${DV_CAPES.map(k => `<li>${t.curt[k]}</li>`).join('')}</ol></div>
        <div class="dv-botons"><button type="button" class="btn dv-deixa" disabled><kbd>${t.espai}</kbd>${t.deixa}</button><button type="button" class="btn ghost dv-xt" disabled><kbd>X</kbd>${t.xt}</button></div>`;
      const svg = $('svg', stage), pila = $('.dv-pila', svg), pinces = $('.dv-pinces', svg), cau = $('.dv-cau', svg), gatG = $('.dv-gatpos', svg), guia = $('.dv-guia', svg);
      const deixa = $('.dv-deixa', panel), xt = $('.dv-xt', panel), xips = $$('.dv-capes li', panel);
      const stack = [];
      let k, x = 180, ph = Math.random(), viu = false, baixa = false, fet = false, last, loop;
      // Bruce: how far along the counter (0 off screen, 1 at the plate), and whether he is away, coming or fleeing.
      let p = 0, gs = 'fora', torna = 0, espera = false;
      const alt = () => stack.reduce((a, c) => a + DV_CAPA[c][0], 0);
      const omple = () => xips.forEach((li, i) => li.classList.toggle('dv-tinc', i < stack.length));
      function agafa() {
        if (fet || espera) return;
        k = DV_CAPES[stack.length]; viu = true; deixa.disabled = false;
        pinces.innerHTML = dvPinces(DV_CAPA[k][0]) + DV_CAPA[k][1];
        const tol = DV.tol[lvl()]; guia.setAttribute('x', 180 - tol); guia.setAttribute('width', tol * 2);
      }
      // A falling layer, from (x0, y0) to (x1, y1), speeding up like a real fall.
      const cauA = (g, x0, y0, x1, y1, ms, gir, done) => {
        const s = Date.now();
        const id = every(() => {
          const f = ms ? Math.min(1, (Date.now() - s) / ms) : 1;
          g.setAttribute('transform', `translate(${(x0 + (x1 - x0) * f).toFixed(1)} ${(y0 + (y1 - y0) * f * f).toFixed(1)}) rotate(${(gir * f).toFixed(1)})`);
          if (f >= 1) { stop(id); done(); }
        }, 16);
      };
      function deixar() {
        if (!viu || baixa || fet) return;
        viu = false; baixa = true; deixa.disabled = true;
        const kk = k, x0 = x, dx = x0 - 180, bo = Math.abs(dx) <= DV.tol[lvl()], y1 = 143 - alt();
        pinces.innerHTML = dvPinces(0);
        cau.innerHTML = `<g>${DV_CAPA[kk][1]}</g>`;
        tone(700, 0.18, 'sine', 0, 0.04, 260);
        cauA(cau.firstElementChild, x0, 62, x0, y1, calm ? 0 : 260, 0, () => bo ? aterra(kk, dx) : tomba(dx));
      }
      function aterra(kk, dx) {
        cau.innerHTML = '';
        pila.insertAdjacentHTML('beforeend', `<g transform="translate(${dx.toFixed(1)} ${-alt()})"><g class="dv-plof">${DV_CAPA[kk][1]}</g></g>`);
        stack.push(kk); omple(); baixa = false;
        if (kk === 'iogurt') snd('divendres-xof', 0.5, 1.2);
        else if (kk === 'pernil') snd('divendres-xof', 0.3, 1.6);
        else tone(160, 0.12, 'triangle', 0, 0.22, 90);
        if (stack.length === DV_CAPES.length) return llest();
        if (Math.random() < 0.5 && lliure()) clara(pick(t.be));
        later(agafa, 350);
      }
      function tomba(dx) {
        const s = Math.sign(dx) || 1, g = cau.firstElementChild, y = 143 - alt();
        baixa = false; fail(); snd('divendres-xof', 0.8, 0.9); if (lliure()) clara(pick(t.cau));
        cauA(g, 180 + dx, y, 180 + dx + s * 40, 236, calm ? 0 : 380, s * 70, () => { if (cau.firstElementChild === g) cau.innerHTML = ''; });
        later(agafa, 750);
      }
      const posa = () => gatG.setAttribute('transform', `translate(${(400 - 155 * p).toFixed(1)} 146)`);
      function fuig() { gs = 'fuig'; gatG.classList.remove('dv-prop'); gatG.classList.add('dv-fuig'); xt.classList.remove('dv-toca'); }
      // Bruce reached the plate: he takes the top layer, or sniffs an empty plate and goes.
      function roba() {
        const kk = stack.pop();
        fuig();
        if (!kk) return say(t.ensuma);
        fail(true); snd('divendres-miau', 1, 1.1);
        pila.lastElementChild.remove(); $('.dv-boca', gatG).innerHTML = DV_CAPA[kk][1]; omple();
        // A stolen layer is story: the tongs stop and Bruce stays away until she has read it.
        viu = false; espera = true; deixa.disabled = xt.disabled = true;
        conta(t.robat2.replace('{x}', t.el[kk])).then(() => { espera = false; xt.disabled = false; torna = Date.now() + dvEntre(DV.torna[lvl()]); agafa(); });
      }
      function bruce(now, dt) {
        if (gs === 'fora') { if (now >= torna && !fet && !espera) gs = 've'; return; }
        if (gs === 'fuig') {
          p = Math.max(0, p - dt / 500);
          if (!p) { gs = 'fora'; torna = now + dvEntre(DV.torna[lvl()]); gatG.classList.remove('dv-fuig'); $('.dv-boca', gatG).innerHTML = ''; }
          return posa();
        }
        p = Math.min(1, p + dt / DV.gat[lvl()]);
        const prop = p >= DV.prop;
        if (prop && !gatG.classList.contains('dv-prop')) { gatG.classList.add('dv-prop'); tone(1500, 0.07, 'sine', 0, 0.05); tone(1900, 0.09, 'sine', 0.08, 0.05); }
        xt.classList.toggle('dv-toca', prop && lvl() === 2);
        posa();
        // He waits while a layer is in the air, and while a line is still being read.
        if (p >= 1 && !baixa && lliure()) roba();
      }
      function xiu() {
        if (xt.disabled || fet) return;
        if (gs === 've' && p >= DV.prop) { fuig(); snd('divendres-miau', 1, 0.9 + Math.random() * 0.25); clara(pick(t.fora)); return; }
        // Too early: the "xt" is wasted, and costs a second.
        sfx.clack(); flash(t.lluny); xt.disabled = true;
        later(() => { if (!fet && !espera) xt.disabled = false; }, 1000);
      }
      function llest() {
        fet = true; viu = false; deixa.disabled = xt.disabled = true; pinces.innerHTML = '';
        if (gs === 've') fuig();
        quanLliure(() => {
          // Adrià says it, so the close-up is his face.
          snd('divendres-timbre'); primerPla('adria', t.pp.fet);
          conta(t.fet).then(() => { stop(loop); historia(gatG); });
        });
      }
      onKey = e => {
        if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); deixar(); }
        if (e.key === 'x' || e.key === 'X') { e.preventDefault(); xiu(); }
      };
      deixa.onclick = deixar; xt.onclick = xiu;
      say(t.munta); lvl();
      card(2, () => {
        agafa(); xt.disabled = false; torna = Date.now() + 2500; last = Date.now();
        loop = every(() => {
          const now = Date.now(), dt = now - last; last = now;
          if (viu) { ph = (ph + dt / DV.per[lvl()]) % 1; x = 180 + 110 * (4 * Math.abs(ph - 0.5) - 1); pinces.setAttribute('transform', `translate(${x.toFixed(1)} 62)`); }
          bruce(now, dt);
        }, 16);
      });
    }

    /* Phase 3: three reels make up the dish's name and story; she stops each one. */
    function historia(gatG) {
      root.dataset.fase = 3;
      // Bruce sits by the finished dinner, approving.
      gatG.classList.remove('dv-fuig', 'dv-prop'); gatG.setAttribute('transform', 'translate(304 146)');
      stage.insertAdjacentHTML('beforeend', `<div class="dv-menu"><p class="dv-et">${t.menu}</p><p class="dv-nom"></p><p class="dv-conte"></p></div>`);
      panel.innerHTML = `<div class="dv-rodes">${t.rodes.map((r, i) => `<button type="button" class="dv-roda" data-r="${i}"><span class="dv-et">${r}</span><b></b><span class="dv-para"><kbd>${i + 1}</kbd>${t.para}</span></button>`).join('')}</div>`;
      const rodes = $$('.dv-roda', panel), quiet = [false, false, false], idx = t.paraules.map(w => Math.floor(Math.random() * w.length));
      const mostra = () => {
        rodes.forEach((b, i) => { $('b', b).textContent = t.paraules[i][idx[i]]; });
        $('.dv-nom', stage).textContent = `${t.paraules[0][idx[0]]} ${t.paraules[1][idx[1]]}`;
        $('.dv-conte', stage).textContent = t.paraules[2][idx[2]];
      };
      let gira = null;
      function para(i) {
        if (!gira || i < 0 || quiet[i]) return;
        quiet[i] = true; rodes[i].classList.add('dv-quieta'); rodes[i].setAttribute('aria-pressed', 'true');
        tone(880 + i * 220, 0.1, 'square', 0, 0.05);
        if (quiet.every(Boolean)) { stop(gira); mostra(); servit(); }
      }
      function servit() {
        onKey = null; root.classList.add('dv-servit'); snd('divendres-timbre');
        // Won: saved now, so leaving while the closing lines wait does not lose it.
        api.guanyat();
        conta(t.tast[0]).then(() => { snd('divendres-cruixit'); return conta(t.tast[1]); }).then(() => {
          // The last line waits on the end button.
          say(t.miau, 'bruce'); snd('divendres-miau', 0.7, 1.2); primerPla('bruce', t.pp.miau);
          panel.innerHTML = `<button type="button" class="btn dv-fi">${t.fi}</button>`;
          const b = $('.dv-fi', panel); b.onclick = () => api.win(); b.focus({ preventScroll: true }); sfx.fanfare();
        });
      }
      onKey = e => {
        const i = '123'.indexOf(e.key);
        if (e.key.length === 1 && i >= 0) { e.preventDefault(); para(i); }
        if (e.key === ' ') { e.preventDefault(); para(quiet.indexOf(false)); }
      };
      rodes.forEach((b, i) => b.onclick = () => para(i));
      mostra(); say(t.nom);
      card(3, () => { gira = every(() => { idx.forEach((v, i) => { if (!quiet[i]) idx[i] = (v + 1) % t.paraules[i].length; }); mostra(); }, calm ? 450 : 140); });
    }

    lvl(); rebost();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', handler); };
  }
};
