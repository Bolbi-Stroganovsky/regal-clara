// Day 23: the night. Two phases: Clara steals the blanket while Adrià snores, then she scrolls short videos on her phone while Adrià, the lightest sleeper alive, cannot sleep.
// The engine (app.js) provides T, JOCS, $, $$, pick, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent.
// Close-ups only when nothing has to be watched or pressed: the blanket won, the first time he catches her, and the punchline.
// The story lines (each phase won, the phone's rule, the ending) wait for her "Següent"; what is said while she plays never stops the game.

T.nit = {
  title: 'La nit',
  intro: "L'Adrià ronca i té tota la manta: estira només quan ronqui. Després, mira vídeos al mòbil sense despertar-lo.",
  hints: [
    // Two lines on a 390-wide phone, or the game shrinks below 0.85.
    'Ara ronca més i triga a queixar-se. Si es gira, fluixet; si obre un ull, manta.',
    'Ara et marco en groc quan pots estirar i quin botó de llum toca.'
  ],
  peu: "Cada nit: l'Adrià ronca, tu et quedes la manta, i amb una llumeta de res ell ja no dorm.",
  aria: "El llit de nit. L'Adrià dorm a l'esquerra i tu ets a la dreta, sota la manta d'hàmster.",
  fase: 'Fase {n} de 2',
  fases: ['La guerra de la manta', 'La llum del mòbil'],
  // The button that starts each phase.
  som: ['Bona nit', 'Encén el mòbil'],
  adria: 'Adrià',
  clara: 'Clara',

  // Phase 1: the blanket.
  manta: 'Manta per a tu',
  estira: 'Estira',
  mante: 'mantén premut',
  tecla: 'Espai',
  estats: { ronca: 'Ronca', calla: 'Silenci', mou: 'Es mou', enfadat: 'Mig despert' },
  comenca: "Té tota la manta i ronca com un tractor. Doncs mentre ronqui, estiro.",
  primer: 'Ara ronca: estira! Quan calli, quieta.',
  // What he says in his sleep.
  somia: ['Mmm… Polete… aquí no hi ha cap restaurant…', 'Father no… treu-la de la cua…', 'Ibuprofeno… ibuprofeno…', 'El secret… és per a tu…', 'Cinc minuts més…'],
  estirat: ['Ei… la manta…', 'Mmf. Meva.', 'Qui estira? …Zzz.'],
  burrito: "Tota per a mi. I ell, ni se n'ha adonat.",
  tremola: 'Brrr… zzz… quin fred fa… zzz…',

  // Phase 2: the phone, a feed of short videos: [handle, caption], one per clip.
  videos: [
    ['@ou.mandros', "Avui tampoc m'aixeco."],
    ['@dimoniet.trapella', 'He amagat unes ulleres. Ups.'],
    ['@gosset.nuvol', 'Vaig a la feina volant.'],
    ['@conilleta.rosa', 'He fet galetes. Totes per a mi.'],
    ['@ou.mandros', 'Part 2: la torrada és meva.']
  ],
  llums: ['Al màxim', 'Fluixet', 'Sota la manta'],
  estats2: { esquena: "D'esquena", remou: 'Es remou…', cara: 'Mirant cap a tu', parpella: 'Li tremola la parpella', ull: 'Obre un ull!', enfadat: 'Despert' },
  diu: { remou: 'mmf…', parpella: '…?' },
  lleuger: "Clara, són les dues. Amb una llumeta de res ja no dormo, eh.",
  regla: 'Si es gira, llum fluixeta. Si obre un ull, sota la manta.',
  enxampa: ['La llum! Em crema les retines.', 'Clara. Tinc el son més lleuger del món, ho saps.', 'Ja està. Ja estic despert del tot. Gràcies.'],
  ultim: "L'últim vídeo. De veritat. Bona nit, Adrià.",
  perfi: 'Per fi. Ara sí que dormiré…',
  ronca: '…i ara qui no dorm soc jo.',
  fi: "Fi de l'episodi"
};

Object.assign(SONS, { 'nit-ronc': [1, 0.85], 'nit-molla': [1, 0.68], 'nit-pop': [1, 1] });

/* ---------- the drawings ---------- */
const NIT_DEFS = id => `<defs><linearGradient id="${id}-paret" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141D5C"/><stop offset="1" stop-color="#33479C"/></linearGradient>
<linearGradient id="${id}-vidre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1446"/><stop offset="1" stop-color="#2B4BC2"/></linearGradient>
<radialGradient id="${id}-llum"><stop offset="0" stop-color="#F4FDFF" stop-opacity=".6"/><stop offset=".3" stop-color="#A6EBFF" stop-opacity=".28"/><stop offset="1" stop-color="#A6EBFF" stop-opacity="0"/></radialGradient></defs>`;
const NIT_ESTELS = [[34, 30], [48, 62], [90, 64], [72, 24]].map(([x, y], i) => `<path class="nit-estel" style="animation-delay:${i * 0.7}s" d="M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#FFFFFF" stroke="none"/>`).join('');
// The room and the bed, seen from the foot of the bed: the window and its moon, Adrià's glasses on his side, the clock on Clara's.
const NIT_CAMBRA = id => `<rect width="360" height="200" fill="url(#${id}-paret)" stroke="none"/>
<rect x="24" y="16" width="76" height="62" rx="3" fill="url(#${id}-vidre)"/>${NIT_ESTELS}<path d="M86 22a10 10 0 1 0 7 18 8 8 0 1 1-7-18z" fill="#FFD23F"/>
<path d="M62 17V77M25 47H99" stroke="#D7E6FF" stroke-width="3"/><path d="M18 12H106" stroke-width="4" stroke-linecap="round"/>
<path d="M18 12h16q-5 34 4 74H18z" fill="#FF79B4"/><path d="M106 12H90q5 34-4 74h20z" fill="#FF79B4"/>
<rect y="184" width="360" height="16" fill="#2A2457" stroke="none"/>
<rect x="8" y="136" width="44" height="48" rx="3" fill="#8C5A3C"/><path d="M8 158H52"/><circle cx="30" cy="170" r="2.4" fill="#FFD23F" stroke-width="1.4"/>
<g transform="translate(30 130)" stroke-width="1.8"><circle cx="-6" r="4.6" fill="#A6EBFF"/><circle cx="6" r="4.6" fill="#A6EBFF"/><path d="M-1.4 0h2.8M-10.6 0l-4-3M10.6 0l4-3" fill="none"/></g>
<rect x="308" y="136" width="44" height="48" rx="3" fill="#8C5A3C"/><path d="M308 158H352"/><circle cx="330" cy="170" r="2.4" fill="#FFD23F" stroke-width="1.4"/>
<rect x="313" y="114" width="34" height="22" rx="5" fill="#1C2147"/><text class="nit-hora" x="330" y="129" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="9.5" fill="#FF4F9A" stroke="none">01:00</text>
<path d="M64 122V72Q64 54 82 54H278Q296 54 296 72V122Z" fill="#E0559A"/><path d="M78 112V74Q78 66 86 66H274Q282 66 282 74V112" fill="#FF79B4" stroke="none"/>
<rect x="56" y="112" width="248" height="72" rx="6" fill="#EEF2FF"/><path d="M62 184v8M298 184v8" stroke-width="5"/>
<ellipse cx="126" cy="108" rx="42" ry="14" fill="#FFFFFF"/><ellipse cx="234" cy="108" rx="42" ry="14" fill="#FFFFFF"/>`;
// Adrià's striped pyjama, seen when the blanket has gone.
const NIT_PIJAMA = `<g class="nit-pijama"><rect x="86" y="118" width="82" height="64" rx="16" fill="#8FC3FF" stroke="none"/><path d="M102 119v62M116 118v64M130 118v64M144 118v64M158 120v60" stroke="#5C7BD9" stroke-width="3.4"/><rect x="86" y="118" width="82" height="64" rx="16" fill="none"/></g>`;
// The hamster blanket: a hamster's face on the belly. It shrinks towards Clara's side as she wins it.
const NIT_MANTA = `<path d="M52 126Q52 116 64 116H296Q308 116 308 126V182Q308 190 300 190H60Q52 190 52 182Z" fill="#F2A65A" vector-effect="non-scaling-stroke"/>
<path d="M52 126Q52 116 64 116H296Q308 116 308 126V132H52Z" fill="#FFE7C2" vector-effect="non-scaling-stroke"/>
<ellipse cx="180" cy="164" rx="46" ry="20" fill="#FFE7C2" stroke="none"/><ellipse cx="156" cy="166" rx="6" ry="3.4" fill="#FF9EC4" stroke="none"/><ellipse cx="204" cy="166" rx="6" ry="3.4" fill="#FF9EC4" stroke="none"/>
<circle cx="166" cy="157" r="3.4" fill="#1C2147" stroke="none"/><circle cx="194" cy="157" r="3.4" fill="#1C2147" stroke="none"/><path d="M176.5 162h7l-3.5 3.5z" fill="#FF79B4" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
<path d="M173 168q3.5 3 7 0q3.5 3 7 0" fill="none" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
const NIT_PELL = '#FFE3CF';
// Adrià from the front, asleep on his back: the snoring mouth, the snot bubble, the anger mark, the sweat drop.
const NIT_A1 = `<circle cx="-17" cy="3" r="4" fill="${NIT_PELL}"/><circle cx="17" cy="3" r="4" fill="${NIT_PELL}"/><circle r="17" fill="${NIT_PELL}"/>
<path d="M-17 -1Q-19 -21 0 -21Q19 -21 17 -1Q13 -11 5 -10Q0 -16 -6 -10Q-12 -12 -17 -1Z" fill="#6B4226"/>
<path d="M-10.5 1q3.5 3 7 0M3.5 1q3.5 3 7 0" fill="none" stroke-width="1.8" stroke-linecap="round"/>`;
const NIT_A1_RONCA = `<ellipse cx="0" cy="9.5" rx="3.6" ry="4.2" fill="#8E2A48" stroke-width="1.6"/>`;
const NIT_A1_CALLA = `<path d="M-3 10h6" stroke-width="1.8" stroke-linecap="round"/>`;
const NIT_MOC = `<g transform="translate(2.5 5)"><g class="nit-moc"><circle cx="6.5" r="6.5" fill="#BFEFFF" fill-opacity=".85" stroke-width="1.4"/><path d="M3.5-2.8q1.6-1.6 3.4-1.4" stroke="#FFFFFF" stroke-width="1.6" fill="none" stroke-linecap="round"/></g></g>`;
const NIT_VENA = (x, y) => `<path class="nit-vena" d="M${x - 5} ${y - 2}q3 0 3-3M${x + 5} ${y - 2}q-3 0-3-3M${x - 5} ${y + 2}q3 0 3 3M${x + 5} ${y + 2}q-3 0-3 3" stroke="#E0245E" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const NIT_GOTA = `<path class="nit-gota" d="M20-14q-4.5 6.5 0 9q4.5-2.5 0-9z" fill="#A6EBFF" stroke-width="1.4"/>`;
// Adrià in profile, lying on his side, drawn facing right (towards Clara). The invisible box keeps the flip centred on his head.
const NIT_A2 = `<rect x="-22" y="-24" width="44" height="40" fill="none" stroke="none"/><circle r="17" fill="${NIT_PELL}"/><path d="M16-3q5 2.5 1 6.5" fill="${NIT_PELL}" stroke-width="1.8"/>
<path d="M-17 2Q-19-20 2-21Q15-21 17-9Q10-13 4-8Q0 0-4 4Q-10 10-17 2Z" fill="#6B4226"/><circle cx="-1" cy="4" r="3.8" fill="${NIT_PELL}" stroke-width="1.6"/>
<path class="nit-ull-tancat" d="M5-1q3.5 3 7 0" fill="none" stroke-width="1.8" stroke-linecap="round"/>
<g class="nit-ull-obert"><circle cx="8" cy="-1" r="6" fill="#FFFFFF" stroke-width="1.8"/><circle cx="10" cy="-1" r="3" fill="#1C2147" stroke="none"/></g>
<path d="M8 10h5" stroke-width="1.8" stroke-linecap="round"/>${NIT_VENA(6, -12)}`;
// Clara: her hair spread on the pillow, a bun, and the faces she pulls. The hood of the hamster blanket goes over it all.
const NIT_C_CAP = `<path d="M-26 14Q-31-24 0-25Q31-24 26 14Q19 4 14-4H-14Q-19 4-26 14Z" fill="#8A4B2A"/><circle cy="-24" r="7" fill="#8A4B2A"/><circle r="17" fill="${NIT_PELL}"/>
<path d="M-17-2Q-17-21 0-21Q17-21 17-2Q12-12 2-12Q-2-8-8-12Q-14-10-17-2Z" fill="#8A4B2A"/><ellipse cx="-10" cy="6.5" rx="3.6" ry="2" fill="#FF9EC4" stroke="none"/><ellipse cx="10" cy="6.5" rx="3.6" ry="2" fill="#FF9EC4" stroke="none"/>`;
const NIT_C_ULLS = `<ellipse cx="-6" cy="1" rx="2.3" ry="2.9" fill="#1C2147" stroke="none"/><ellipse cx="6" cy="1" rx="2.3" ry="2.9" fill="#1C2147" stroke="none"/><circle cx="-5.2" cy="0" r=".9" fill="#FFFFFF" stroke="none"/><circle cx="6.8" cy="0" r=".9" fill="#FFFFFF" stroke="none"/>`;
const NIT_C_FELI = `<path d="M-9 2q3-4 6 0M3 2q3-4 6 0" fill="none" stroke-width="1.8" stroke-linecap="round"/>`;
const NIT_C_RIU = `<path d="M-4 8q4 4 8 0" fill="none" stroke-width="1.6" stroke-linecap="round"/>`;
const NIT_CAPUTXA = `<circle cx="-17" cy="-24" r="7" fill="#F2A65A"/><circle cx="17" cy="-24" r="7" fill="#F2A65A"/><circle cx="-17" cy="-24" r="3" fill="#FF9EC4" stroke="none"/><circle cx="17" cy="-24" r="3" fill="#FF9EC4" stroke="none"/>
<path d="M-27 16Q-32-31 0-31Q32-31 27 16ZM-16 12Q-19-16 0-17Q19-16 16 12Z" fill="#F2A65A" fill-rule="evenodd"/><path d="M-16 12Q-19-16 0-17Q19-16 16 12" fill="none" stroke="#FFE7C2" stroke-width="2.4"/>`;
// The phone in her hand, beside her face.
const NIT_MOBIL = `<g transform="translate(266 76) rotate(-12)"><rect x="-11" y="-17" width="22" height="34" rx="4" fill="#1C2147"/><rect class="nit-pant" x="-8" y="-14" width="16" height="27" rx="2" fill="#EAFBFF" stroke="none"/><ellipse cx="-11" cy="10" rx="4.6" ry="5.4" fill="${NIT_PELL}"/><ellipse cx="11" cy="12" rx="4.6" ry="5.4" fill="${NIT_PELL}"/></g>`;
// Under the blanket she is a hamster-shaped mound, with the phone glowing inside.
const NIT_COVA = `<g class="nit-cova"><circle cx="216" cy="72" r="8" fill="#F2A65A"/><circle cx="256" cy="72" r="8" fill="#F2A65A"/><circle cx="216" cy="72" r="3.4" fill="#FF9EC4" stroke="none"/><circle cx="256" cy="72" r="3.4" fill="#FF9EC4" stroke="none"/>
<path d="M194 126Q192 66 236 64Q280 66 278 126Z" fill="#F2A65A"/><ellipse cx="236" cy="106" rx="24" ry="13" fill="#FFE7C2" stroke="none"/>
<circle cx="224" cy="96" r="2.8" fill="#1C2147" stroke="none"/><circle cx="248" cy="96" r="2.8" fill="#1C2147" stroke="none"/><path d="M233 101h6l-3 3z" fill="#FF79B4" stroke-width="1.3"/></g>`;
const NIT_ZZZ = `<g class="nit-zzz" font-family="Dela Gothic One, sans-serif" fill="#FFFFFF" stroke="#1C2147" stroke-width="2.4" paint-order="stroke">${[[0, 0, 10], [9, -11, 13], [20, -24, 16]].map(([x, y, s], i) => `<text x="${x}" y="${y}" font-size="${s}" style="animation-delay:${i * 0.35}s">Z</text>`).join('')}</g>`;
const NIT_EX = `<g class="nit-ex"><path d="M0-15l4 7 8-3-2 8 7 4-8 3 1 8-7-4-5 7-2-8-8 1 4-7-6-5 8-2-1-8z" fill="#FFD23F"/><text y="5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="14" fill="#1C2147" stroke="none">!</text></g>`;

const NIT_ESCENA = `<svg viewBox="0 0 360 200" class="nit-svg" aria-hidden="true">${NIT_DEFS('nit')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">${NIT_CAMBRA('nit')}
${NIT_PIJAMA}<g class="nit-mantes"><g class="nit-manta">${NIT_MANTA}</g></g>
<g transform="translate(126 98)"><g class="nit-a1">${NIT_A1}<g class="nit-boca-ronca">${NIT_A1_RONCA}</g><g class="nit-boca-calla">${NIT_A1_CALLA}</g>${NIT_MOC}${NIT_VENA(-8, -12)}${NIT_GOTA}</g></g>
<g transform="translate(126 98)"><g class="nit-a2"><g class="nit-gir">${NIT_A2}</g></g></g>
<g transform="translate(234 98)"><g class="nit-c">${NIT_C_CAP}
<g class="nit-c-ulls">${NIT_C_ULLS}</g><path class="nit-c-celles" d="M-10-5l6 1.6M10-5l-6 1.6" stroke-width="1.7" stroke-linecap="round"/>
<path class="nit-c-esforc" d="M-9-1.5l4.5 2.5-4.5 2.5M9-1.5l-4.5 2.5 4.5 2.5" fill="none" stroke-width="1.8" stroke-linecap="round"/><g class="nit-c-feli">${NIT_C_FELI}</g>
<path class="nit-c-boca" d="M-3 9.5q3-2.4 6 0" fill="none" stroke-width="1.6" stroke-linecap="round"/><g class="nit-c-riu">${NIT_C_RIU}</g>
<g class="nit-caputxa">${NIT_CAPUTXA}</g></g></g>
${NIT_COVA}
<rect class="nit-fosc" width="360" height="200" fill="#060A2C" stroke="none"/>
<g transform="translate(264 78)"><circle class="nit-glow" r="170" fill="url(#nit-llum)" stroke="none"/></g>
<ellipse class="nit-cova-llum" cx="236" cy="124" rx="40" ry="6" fill="#FFF6C9" stroke="none"/>
<g class="nit-mobil">${NIT_MOBIL}</g>
<g transform="translate(150 70)">${NIT_ZZZ}</g>
<g transform="translate(152 62)">${NIT_EX}</g>
<text class="nit-diu" x="150" y="70" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="13" fill="#FFFFFF" stroke="#1C2147" stroke-width="3" paint-order="stroke"></text>
</g></svg>`;

// Her phone plays a feed of short vertical videos (90x160), each a small loop. Every clip carries the feed's side icons: like, comment, share.
const NIT_COSTAT = `<g stroke-width="1.5"><path d="M80 101C74 97 74 92 77.4 91.6C78.8 91.4 80 92.4 80 93.6C80 92.4 81.2 91.4 82.6 91.6C86 92 86 97 80 101Z" fill="#FF4F9A"/>
<path d="M77.5 115.5L76 119L81 115.9A5 4 0 1 0 77.5 115.5Z" fill="#FFFFFF"/><path d="M75 133Q75 126 81 126V123L86 128L81 133V130Q77.5 130 75 133Z" fill="#FFFFFF"/></g>`;
const nitClip = (fons, cos) => `<svg viewBox="0 0 90 160" class="nit-clip" aria-hidden="true"><rect width="90" height="160" fill="${fons}"/><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${cos}${NIT_COSTAT}</g></svg>`;
const NIT_TXT = (x, y, s) => `<text x="${x}" y="${y}" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="11" fill="#1C2147" stroke="none">${s}</text>`;
const NIT_ESTELETA = (x, y) => `<path d="M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#FFFFFF" stroke="none"/>`;
// The lazy egg lying on a slice of toast, breathing (drawn at 160x90, scaled into the clip).
const NIT_TORRADA = `<path d="M28 66Q28 60 36 60H128Q136 60 136 66V74Q136 80 128 80H36Q28 80 28 74Z" fill="#C98444"/><path d="M33 66Q33 63.5 37 63.5H127Q131 63.5 131 66V69Q131 71.5 127 71.5H37Q33 71.5 33 69Z" fill="#FFD58A" stroke="none"/>
<path d="M39 65.5l5 3M47 65.5l5 3M115 65.5l5 3M123 65.5l5 3" stroke="#E0A55C" stroke-width="2.4" fill="none"/>`;
const NIT_OU = `<path d="M44 66Q38 50 58 46Q66 34 84 40Q104 36 108 52Q122 58 112 68Z" fill="#FFFFFF"/>
<g class="nit-rovell"><ellipse cx="80" cy="56" rx="17" ry="13" fill="#FFC21F"/><path d="M71 55h5M84 55h5" stroke-width="2.8"/><path d="M78 61q2 1.4 4 0" fill="none" stroke-width="2.6"/></g>`;
const NIT_COR = (x, y) => `<path d="M${x} ${y + 3.5}c-4-2.6-4-5.6-2-6.2c1-.3 2 .3 2 1.2c0-.9 1-1.5 2-1.2c2 .6 2 3.6-2 6.2z" fill="#FF79B4" stroke-width="1.2"/>`;
const NIT_CLIPS = [
  // 1. The lazy egg on its toast: uf.
  nitClip('#FFF3B8', `<g fill="#FFFFFF" stroke="none" opacity=".7"><circle cx="16" cy="34" r="8"/><circle cx="70" cy="22" r="5"/><circle cx="18" cy="132" r="5"/></g>
<ellipse cx="42" cy="86" rx="38" ry="4.4" fill="#EBD27A" stroke="none"/><g transform="translate(-13 31) scale(.66)" stroke-width="2.8">${NIT_TORRADA}${NIT_OU}</g>${NIT_TXT(50, 50, 'uf…')}`),
  // 2. A little devil-bunny in a black jester hood, winking, its tail wagging.
  nitClip('#9C7FE0', `${NIT_ESTELETA(16, 30)}${NIT_ESTELETA(68, 140)}${NIT_ESTELETA(20, 128)}${NIT_COR(70, 36)}
<ellipse cx="42" cy="124" rx="18" ry="3.4" fill="#6E52B8" stroke="none"/><g class="nit-balla">
<g class="nit-cua"><path d="M53 116Q66 116 64 102" fill="none"/><path d="M64 97l-3.6 5.4h7.2z" fill="#2E2645" stroke-width="1.4"/></g>
<path d="M29 122Q29 102 42 102Q55 102 55 122Z" fill="#2E2645"/><ellipse cx="36" cy="122" rx="4.6" ry="2.6" fill="#FFFFFF"/><ellipse cx="48" cy="122" rx="4.6" ry="2.6" fill="#FFFFFF"/>
<path d="M27 102Q22 84 26 76Q14 77 9 64Q20 60 31 68Q36 63 42 63Q48 63 53 68Q63 59 75 62Q70 76 58 76Q62 84 57 102Z" fill="#2E2645"/>
<circle cx="9" cy="64" r="3.2" fill="#FF79B4" stroke-width="1.4"/><circle cx="75" cy="62" r="3.2" fill="#FF79B4" stroke-width="1.4"/>${NIT_COR(42, 69.5)}
<ellipse cx="42" cy="88" rx="12.5" ry="11" fill="#FFFFFF"/><path d="M35 85.5l4 2.3-4 2.3" fill="none" stroke-width="1.7"/>
<ellipse cx="47" cy="87.5" rx="2.3" ry="2.9" fill="#1C2147" stroke="none"/><circle cx="47.8" cy="86.4" r=".9" fill="#FFFFFF" stroke="none"/>
<ellipse cx="34.5" cy="93" rx="2.4" ry="1.3" fill="#FF9EC4" stroke="none"/><ellipse cx="50" cy="93" rx="2.4" ry="1.3" fill="#FF9EC4" stroke="none"/><ellipse cx="42" cy="91.5" rx="1.5" ry="1" fill="#FF79B4" stroke="none"/>
<path d="M38.5 94q3.5 3.2 7 0" fill="none" stroke-width="1.6"/><path d="M43.3 95.3l.9 2 .9-2.4" fill="#FFFFFF" stroke-width="1"/></g>`),
  // 3. A white puppy with a caramel patch on one eye and a yellow neckerchief, flying on its long ears over the clouds.
  nitClip('#8FD3FF', `<g class="nit-nuvols" fill="#FFFFFF"><path d="M6 44a6 6 0 0 1 8-6a7 7 0 0 1 13 1a5 5 0 0 1 3 9H8a4 4 0 0 1-2-4z"/><path d="M50 140a6 6 0 0 1 8-6a7 7 0 0 1 13 1a5 5 0 0 1 3 9H52a4 4 0 0 1-2-4z"/></g>
<g class="nit-vola"><path d="M36 106v8M44 108v10M52 106v8" stroke="#FFFFFF" stroke-width="2.4"/>
<g class="nit-orella-e"><path d="M33 70Q18 64 9 78Q6 88 15 88Q26 86 34 77Z" fill="#FFFFFF"/></g><g class="nit-orella-d"><path d="M55 70Q70 64 79 78Q82 88 73 88Q62 86 54 77Z" fill="#FFFFFF"/></g>
<ellipse cx="44" cy="95" rx="9" ry="7" fill="#FFFFFF"/><path d="M36 89.5H52L44 97Z" fill="#FFD23F" stroke-width="1.6"/><ellipse cx="44" cy="78" rx="16" ry="13.5" fill="#FFFFFF"/>
<path d="M33.5 76Q34 72 38.5 72.5Q43 73.5 42.5 78.5Q42 82.5 38 82Q33.5 81 33.5 76Z" fill="#E8B27A" stroke="none"/>
<ellipse cx="38" cy="78" rx="2.3" ry="2.9" fill="#1C2147" stroke="none"/><ellipse cx="50" cy="78" rx="2.3" ry="2.9" fill="#1C2147" stroke="none"/><circle cx="38.7" cy="77" r=".9" fill="#FFFFFF" stroke="none"/><circle cx="50.7" cy="77" r=".9" fill="#FFFFFF" stroke="none"/>
<ellipse cx="33" cy="83" rx="2.6" ry="1.4" fill="#FF9EC4" stroke="none"/><ellipse cx="55" cy="83" rx="2.6" ry="1.4" fill="#FF9EC4" stroke="none"/><path d="M41 83.5q1.5 1.6 3 0q1.5 1.6 3 0" fill="none" stroke-width="1.4"/></g>`),
  // 4. A bunny in a pink hood with long ears, hopping with the cookie she baked.
  nitClip('#BFF0DA', `<g fill="#FFFFFF" stroke="none" opacity=".8"><circle cx="14" cy="24" r="3"/><circle cx="72" cy="36" r="4"/><circle cx="18" cy="132" r="3.5"/><circle cx="64" cy="146" r="2.5"/></g>
<ellipse cx="42" cy="126" rx="18" ry="3.4" fill="#86D3B2" stroke="none"/><g class="nit-salta">
<path d="M33 78Q26 52 30 42Q35 36 38 46Q40 60 40 76Z" fill="#FF9EC4"/><path d="M46 76Q48 58 54 50Q60 44 64 50Q66 56 56 62Q50 70 50 78Z" fill="#FF9EC4"/>
<path d="M34.5 72Q31 55 32.5 47.5Q35 45 36 50Q37.5 60 37.5 72Z" fill="#FFD1E4" stroke="none"/>
<path d="M58 46l1.4 3 3.2.4-2.4 2.2.6 3.2-2.8-1.6-2.8 1.6.6-3.2-2.4-2.2 3.2-.4z" fill="#FFD23F" stroke-width="1.2"/>
<path d="M30 124Q30 106 42 106Q54 106 54 124Z" fill="#FF9EC4"/><path d="M25 108Q22 76 42 75Q62 76 59 108Q50 112 42 112Q34 112 25 108Z" fill="#FF9EC4"/>
<ellipse cx="42" cy="94" rx="12.5" ry="11" fill="#FFFFFF"/><ellipse cx="37" cy="93" rx="1.9" ry="2.5" fill="#1C2147" stroke="none"/><ellipse cx="47" cy="93" rx="1.9" ry="2.5" fill="#1C2147" stroke="none"/>
<ellipse cx="33.5" cy="98" rx="2.4" ry="1.3" fill="#FF9EC4" stroke="none"/><ellipse cx="50.5" cy="98" rx="2.4" ry="1.3" fill="#FF9EC4" stroke="none"/><ellipse cx="42" cy="97" rx="1.4" ry="1" fill="#FF79B4" stroke="none"/>
<path d="M39.6 99.6q1.2 1.3 2.4 0q1.2 1.3 2.4 0" fill="none" stroke-width="1.3"/>
<circle cx="54" cy="113" r="6.5" fill="#E8B27A"/><g fill="#6B4226" stroke="none"><circle cx="52" cy="111" r="1.1"/><circle cx="56.5" cy="112" r="1.1"/><circle cx="53.5" cy="116" r="1.1"/></g><circle cx="48.5" cy="115" r="2.8" fill="#FFFFFF" stroke-width="1.4"/></g>`),
  // 5. The lazy egg again, now tucked under the toast up to its chin.
  nitClip('#FFD9E8', `<g fill="#FFFFFF" stroke="none" opacity=".7"><circle cx="70" cy="30" r="8"/><circle cx="14" cy="24" r="5"/><circle cx="66" cy="140" r="5"/></g>
<ellipse cx="42" cy="86" rx="38" ry="4.4" fill="#F2B3CC" stroke="none"/><g transform="translate(-13 31) scale(.66)" stroke-width="2.8">${NIT_OU}${NIT_TORRADA}</g>${NIT_TXT(52, 50, 'zzz')}`)
];
const NIT_ICONES = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FFD23F" stroke="#1C2147" stroke-width="2"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="#1C2147" stroke-width="2" stroke-linecap="round"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#FFFFFF" stroke="#1C2147" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="#1C2147"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="3.4" fill="#F2A65A" stroke="#1C2147" stroke-width="1.8"/><circle cx="18" cy="7" r="3.4" fill="#F2A65A" stroke="#1C2147" stroke-width="1.8"/><path d="M2.5 21Q2 7 12 7t9.5 14z" fill="#F2A65A" stroke="#1C2147" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="14" r="1.3" fill="#1C2147"/><circle cx="15" cy="14" r="1.3" fill="#1C2147"/></svg>'
];

// The keepsake in the album: the eyecatch card of episode 23. The whole room, scaled to the card; above it the wall goes on
// in the colour its gradient starts with (so there is no seam), under a string of Christmas lights.
// The engine writes "Episodi 23" under it, so its band carries the title.
const NIT_GARLANDA = `<path d="M0 18${[0, 1, 2, 3].map(i => `Q${75 * i + 37.5} 42 ${75 * i + 75} 18`).join('')}" fill="none" stroke-width="2"/>
${[0, 1, 2, 3].flatMap(i => [[18.75, 33], [37.5, 36], [56.25, 33]].map(([x, y], j) => `<circle cx="${75 * i + x}" cy="${y}" r="8" fill="${['#FF4F9A', '#FFD23F', '#A6EBFF', '#FFFFFF'][(3 * i + j) % 4]}" opacity=".3" stroke="none"/><ellipse cx="${75 * i + x}" cy="${y}" rx="3.6" ry="4.8" fill="${['#FF4F9A', '#FFD23F', '#A6EBFF', '#FFFFFF'][(3 * i + j) % 4]}" stroke-width="1.6"/>`)).join('')}`;
const NIT_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="Tu feta un burrito amb la manta d'hàmster i el mòbil, i l'Adrià roncant sense manta">${NIT_DEFS('nit-pic')}
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="252" fill="#141D5C" stroke="none"/><rect y="215" width="300" height="37" fill="#2A2457" stroke="none"/>
<g transform="translate(0 62) scale(.8333)">${NIT_CAMBRA('nit-pic')}${NIT_PIJAMA}<g transform="translate(308 0) scale(.5 1) translate(-308 0)">${NIT_MANTA}</g>
<g transform="translate(126 98)">${NIT_A1}${NIT_A1_RONCA}${NIT_MOC}</g>
<g transform="translate(234 98)">${NIT_C_CAP}${NIT_C_ULLS}${NIT_C_RIU}${NIT_CAPUTXA}</g></g>
<rect width="300" height="252" fill="#060A2C" opacity=".35" stroke="none"/>${NIT_GARLANDA}
<g transform="translate(0 62) scale(.8333)"><circle cx="264" cy="78" r="120" fill="url(#nit-pic-llum)" opacity=".7" stroke="none"/>${NIT_MOBIL}
<g transform="translate(150 70)">${NIT_ZZZ}</g></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">${T.nit.title}</text>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const NIT = {
  ritme: [0.14, 0.18, 0.24],                 // blanket won per second of pulling while he snores
  ronca: [[1.4, 2.8], [2, 3.4], [2.6, 4]],   // s he snores
  calla: [[1.2, 2.6], [1.2, 2.4], [1, 2]],   // s he is quiet before the next snore
  gracia: [350, 650, 1000],                  // ms after the snore stops that a pull still goes unnoticed
  estirada: [0.2, 0.14, 0.08],               // blanket he takes back
  videos: [0.042, 0.05, 0.065],              // of the whole feed per second at full brightness; dimmed it goes at 60 %
  esquena: [[2.2, 4], [2.6, 4.4], [3, 5]],   // s he sleeps with his back to her
  cara: [[1.8, 3.4], [1.8, 3.2], [1.6, 3]],  // s he sleeps facing her
  ull: [[1.4, 2.4], [1.2, 2.2], [1, 1.8]],   // s he keeps the eye open
  avis: [700, 1000, 1300],                   // ms of warning before he turns over or opens an eye
  reflex: [350, 600, 900],                   // ms more once he faces her or opens the eye
  multa: [0.15, 0.1, 0.06]                   // feed lost when he catches her (most of a clip): more than obeying costs, so hiding pays
};
const nitR = ([a, b]) => (a + Math.random() * (b - a)) * 1000;
const nitHora = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;

JOCS.nit = {
  pic: NIT_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-nit" data-fase="1" data-nivell="0" data-adria="calla" data-mira="0" data-llum="0"><div class="nit-stage" role="img" aria-label="${t.aria}">${NIT_ESCENA}<p class="nit-xip"></p></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="nit-panel"></div></div>`;
    const root = $('.j-nit', el), stage = $('.nit-stage', root), panel = $('.nit-panel', root);
    const timers = new Set();
    let alive = true, onKey = null, who = '', lliure = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    const say = (s, w = 'adria', cara = w === 'clara' ? 'clara-llit' : w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
      // Until then the line stays: nothing the game does by itself replaces a line she has not had time to read.
      lliure = performance.now() + 1100 + 40 * s.length;
    };
    const llegida = () => performance.now() >= lliure;
    const espera = () => seguent($('.vn', root));
    const xip = s => { $('.nit-xip', stage).textContent = s; };
    const hora = m => { $('.nit-hora', stage).textContent = nitHora(m); };
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="nit-carta"><p class="nit-carta-n">${t.fase.replace('{n}', n)}</p><p class="nit-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.nit-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.nit-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    // Space is held to pull, so the keys are heard going up as well as down.
    const handler = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea') || !onKey) return;
      onKey(e, e.type === 'keydown');
    };
    let solta = null;
    const blur = () => solta?.();
    document.addEventListener('keydown', handler);
    document.addEventListener('keyup', handler);
    addEventListener('blur', blur);

    /* Phase 1: pull the blanket only while he snores; a pull while he is quiet makes him take it back. */
    function manta() {
      root.dataset.fase = 1;
      panel.innerHTML = `<div class="nit-hud"><p><span>${t.manta}</span><b class="nit-pct">0 %</b></p><div class="nit-barra"><i></i></div></div>
        <button type="button" class="nit-estira" aria-label="${t.estira}, ${t.mante}"><kbd>${t.tecla}</kbd><b>${t.estira}</b><small>${t.mante}</small></button>`;
      const boto = $('.nit-estira', panel), mt = $('.nit-manta', stage);
      let p = 0, estat = 'calla', fins = 0, gracia = 0, tira = false, bloc = 0, abans, tick, ronc, primer = true, fregat = 0;
      const pinta = () => {
        mt.style.transform = `scaleX(${1 - 0.5 * p})`;
        $('.nit-barra i', panel).style.width = p * 100 + '%';
        $('.nit-pct', panel).textContent = Math.round(p * 100) + ' %';
        hora(60 + 25 * p);
        root.classList.toggle('nit-fred', p >= 0.6);
      };
      const roncar = () => snd('nit-ronc', 0.8, 0.85 + Math.random() * 0.2);
      const posa = (s, ms) => {
        estat = s; root.dataset.adria = s; fins = performance.now() + ms;
        xip(t.estats[s]); root.classList.remove('nit-tremola');
        stop(ronc); ronc = null;
        if (s === 'ronca') {
          roncar(); ronc = every(roncar, 1100);
          if (primer) { primer = false; say(t.primer, 'clara'); }
        }
      };
      const canvia = () => {
        const n = lvl();
        if (estat === 'ronca') {
          gracia = performance.now() + NIT.gracia[n]; snd('nit-pop', 0.6);
          if (Math.random() < 0.35) { posa('mou', 1600); hiss(0.3, 0.05, 700); if (llegida() && !tira) say(pick(t.somia)); }
          else posa('calla', nitR(NIT.calla[n]));
        } else if (estat === 'enfadat') posa('calla', nitR(NIT.calla[n]));
        else posa('ronca', nitR(NIT.ronca[n]));
      };
      const prem = on => {
        if (!tick || boto.disabled) return;
        tira = on; boto.classList.toggle('nit-prem', on); root.classList.toggle('nit-tira', on && performance.now() >= bloc);
      };
      solta = () => prem(false);
      function estirada() {
        prem(false); fail(true); snd('nit-molla', 0.9); tone(180, 0.25, 'sawtooth', 0.05, 0.05, 90);
        p = Math.max(0, p - NIT.estirada[lvl()]);
        root.classList.add('nit-estirada'); pinta();
        bloc = performance.now() + 1300;
        posa('enfadat', 1300); say(pick(t.estirat));
        later(() => root.classList.remove('nit-estirada'), 500);
      }
      function guanya() {
        prem(false); stop(tick); tick = null; boto.disabled = true; boto.classList.remove('nit-toca'); onKey = null; solta = null;
        root.classList.remove('nit-tira', 'nit-tremola'); root.classList.add('nit-burrito');
        [1800, 2200].forEach((f, i) => tone(f, 0.09, 'sine', i * 0.12, 0.08, f * 1.3));
        posa('ronca', 9e9); say(t.burrito, 'clara'); primerPla('clara-llit', 'Tota meva!');
        espera().then(() => { say(t.tremola); return espera(); }).then(() => { stop(ronc); mobil(); });
      }
      boto.onpointerdown = e => { e.preventDefault(); try { boto.setPointerCapture(e.pointerId); } catch { /* a synthetic pointer */ } prem(true); };
      boto.onpointerup = boto.onpointercancel = boto.onlostpointercapture = () => prem(false);
      boto.oncontextmenu = e => e.preventDefault();
      pinta(); xip(t.estats.calla); say(t.comenca, 'clara');
      card(1, () => {
        // Hooked up only now, so Enter still presses the card's button.
        onKey = (e, down) => {
          if (e.key !== ' ' && e.key !== 'Enter') return;
          e.preventDefault();
          if (!e.repeat) prem(down);
        };
        boto.focus({ preventScroll: true });
        abans = performance.now(); posa('calla', 900);
        tick = every(() => {
          const ara = performance.now(), dt = (ara - abans) / 1000; abans = ara;
          if (ara >= fins) canvia();
          if (estat === 'ronca') root.classList.toggle('nit-tremola', fins - ara < 600);
          boto.classList.toggle('nit-toca', lvl() === 2 && estat === 'ronca' && fins - ara > 450);
          if (!tira || ara < bloc) return;
          root.classList.add('nit-tira');
          if (estat !== 'ronca' && ara >= gracia) return estirada();
          p = Math.min(1, p + NIT.ritme[lvl()] * dt); pinta();
          if (ara - fregat > 280) { fregat = ara; hiss(0.12, 0.04, 2500); }
          if (p >= 1) guanya();
        }, 50);
      });
    }

    /* Phase 2: get through the feed; dim the phone when he turns to her, hide it under the blanket when he opens an eye. */
    function mobil() {
      // She keeps the blanket she won (half of it, and the hood); he stays in his pyjamas.
      root.dataset.fase = 2; root.classList.remove('nit-burrito', 'nit-fred');
      panel.innerHTML = `<div class="nit-tel"><div class="nit-pantalla"><div class="nit-cinta">${NIT_CLIPS.join('')}</div><i class="nit-prog"><b></b></i><span class="nit-pausa" aria-hidden="true"></span></div>
        <div class="nit-info"><p><b class="nit-n"></b><b class="nit-qui"></b></p><p class="nit-titol"></p></div>
        <div class="nit-llums">${t.llums.map((l, i) => `<button type="button" data-l="${i}" aria-pressed="false"><kbd>${i + 1}</kbd>${NIT_ICONES[i]}<span>${l}</span></button>`).join('')}</div></div>`;
      const tel = $('.nit-tel', panel), botons = $$('.nit-llums button', panel), diu = $('.nit-diu', stage);
      const cinta = $('.nit-cinta', tel), clips = $$('.nit-clip', tel), info = $('.nit-info', tel), N = clips.length;
      let e = 0, llum = 0, estat = 'esquena', mira = false, obert = false, fins = 0, gracia = 0, abans, tick, ara = -1, cridat = false;
      // Clip i of N plays while e is in [i/N, (i+1)/N): a finished clip swipes up to the next, a fine can swipe her back down.
      const pinta = () => {
        const i = Math.min(N - 1, Math.floor(e * N));
        if (i !== ara) {
          if (ara >= 0) {
            if (i > ara) tone(520, 0.09, 'sine', 0, 0.04, 880);
            if (!calm) info.animate([{ opacity: 0, transform: `translateY(${i > ara ? 6 : -6}px)` }, {}], { duration: 220, easing: 'ease-out' });
          }
          ara = i; cinta.style.transform = `translateY(${-100 * i}%)`;
          clips.forEach((c, j) => c.classList.toggle('nit-ara', j === i));
          $('.nit-n', info).textContent = `${i + 1}/${N}`;
          [$('.nit-qui', info).textContent, $('.nit-titol', info).textContent] = t.videos[i];
        }
        $('.nit-prog b', tel).style.width = (e * N - i) * 100 + '%';
        hora(130 + 40 * e);
      };
      const posaLlum = l => {
        llum = l; root.dataset.llum = l; tel.dataset.llum = l;
        botons.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.l === l)));
      };
      const tria = l => {
        if (!tick || estat === 'enfadat' || l === llum || l < 0 || l > 2) return;
        if (l === 2) hiss(0.25, 0.07, 800); else sfx.clack();
        posaLlum(l);
      };
      const toca = () => {
        const ok = lvl() < 2 || !tick || estat === 'enfadat' ? -1 : estat === 'parpella' || estat === 'ull' ? 2 : mira || estat === 'remou' ? 1 : 0;
        botons.forEach(b => b.classList.toggle('nit-toca', +b.dataset.l === ok));
      };
      const posa = (s, ms) => {
        estat = s; root.dataset.adria = s; fins = performance.now() + ms;
        xip(t.estats2[s]); diu.textContent = t.diu[s] || '';
        if (s === 'cara' || s === 'ull') gracia = performance.now() + NIT.reflex[lvl()];
        if (s === 'remou') { hiss(0.35, 0.06, 600); tone(150, 0.3, 'sawtooth', 0, 0.03, 110); }
        if (s === 'parpella') tone(1500, 0.06, 'sine', 0, 0.05);
        if (s === 'ull') { tone(988, 0.1, 'square', 0, 0.05); tone(1480, 0.16, 'square', 0.08, 0.05); }
        botons.forEach(b => b.disabled = s === 'enfadat');
      };
      const gira = on => { mira = on; root.dataset.mira = on ? 1 : 0; };
      const canvia = () => {
        const n = lvl();
        if (estat === 'esquena') return posa('remou', NIT.avis[n]);
        if (estat === 'remou') { gira(!mira); return mira ? posa('cara', nitR(NIT.cara[n])) : posa('esquena', nitR(NIT.esquena[n])); }
        if (estat === 'cara') {
          if (!obert && Math.random() < 0.55) return posa('parpella', NIT.avis[n]);
          obert = false; return posa('remou', NIT.avis[n]);
        }
        if (estat === 'parpella') { obert = true; return posa('ull', nitR(NIT.ull[n])); }
        if (estat === 'ull') return posa('cara', nitR([1, 1.8]));
        // After catching her he turns his back on her, in a huff.
        gira(false); obert = false; posa('esquena', nitR(NIT.esquena[n]));
      };
      const perill = () => estat === 'ull' ? llum < 2 : mira && llum === 0;
      function enxampada() {
        fail(); e = Math.max(0, e - NIT.multa[lvl()]); pinta();
        posaLlum(2); gira(true); posa('enfadat', 3500);
        say(pick(t.enxampa)); hiss(0.3, 0.08, 600);
        // Only the first time: he stays awake 3.5 s with the buttons off, so the close-up hides nothing she must react to.
        if (!cridat) { cridat = true; primerPla('adria', 'La llum!'); }
      }
      function fi() {
        stop(tick); tick = null; onKey = null; toca();
        botons.forEach(b => b.disabled = true); tel.classList.add('nit-acabat');
        [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.25, 'triangle', i * 0.1, 0.08));
        // Won already: leaving during the closing lines does not lose it.
        api.guanyat();
        say(t.ultim, 'clara'); diu.textContent = ''; xip(t.estats2.cara);
        espera().then(() => {
          root.dataset.fase = 'fi'; gira(false); root.dataset.adria = 'calla'; xip(t.estats2.esquena); say(t.perfi);
          return espera();
        }).then(() => {
          root.dataset.adria = 'ronca'; xip(t.estats.ronca);
          const r = () => snd('nit-ronc', 0.9, 0.85 + Math.random() * 0.2); r(); every(r, 1100);
          say(t.ronca, 'clara'); primerPla('clara-rara', 'Ara no dormo jo!');
          // The last line waits for the end button, which takes no press while the close-up covers it.
          $('.nit-llums', panel).outerHTML = `<button type="button" class="btn nit-fi">${t.fi}</button>`;
          const b = $('.nit-fi', panel); b.onclick = () => { if (!$('main .game .pp')) api.win(); }; b.focus({ preventScroll: true });
        });
      }
      botons.forEach(b => b.onclick = () => tria(+b.dataset.l));
      gira(false); root.dataset.adria = 'esquena'; posaLlum(0); pinta(); xip(t.estats2.esquena); diu.textContent = '';
      say(t.lleuger);
      card(2, async () => {
        // The rule waits for her: he only starts turning over once she has read it.
        say(t.regla, 'clara'); await espera();
        onKey = (ev, down) => {
          if (!down) return;
          const l = { 1: 0, 2: 1, 3: 2, ArrowUp: llum - 1, ArrowDown: llum + 1 }[ev.key];
          if (l === undefined) return;
          ev.preventDefault(); if (!ev.repeat) tria(l);
        };
        abans = performance.now(); posa('esquena', nitR(NIT.esquena[lvl()]));
        tick = every(() => {
          const ara = performance.now(), dt = (ara - abans) / 1000; abans = ara;
          if (ara >= fins) canvia();
          if (estat !== 'enfadat' && ara > gracia && perill()) return enxampada();
          e = Math.min(1, e + [1, 0.6, 0][llum] * NIT.videos[lvl()] * dt); pinta(); toca();
          if (e >= 1) fi();
        }, 50);
      });
    }

    lvl(); manta();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', handler); document.removeEventListener('keyup', handler); removeEventListener('blur', blur); };
  }
};
