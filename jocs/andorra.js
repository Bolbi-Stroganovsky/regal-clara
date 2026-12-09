// Day 13: their first trip together, by car to Andorra, with Clara as co-pilot. Three phases: the music, the toll, and Polete's directions.
// The engine (app.js) provides T, JOCS, $, $$, pick, shuffle, sfx, tone, hiss, snd, SONS, songs, loadSong, playSong, stopSongs, face, primerPla and seguent.

T.andorra = {
  title: 'Cap a Andorra',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: "El primer viatge junts, i tu de copilot: treu Father de la cua, paga el peatge i segueix les indicacions d'en Polete.",
  // How to pay is learnt by playing: the first hint only insinuates it, the second says it.
  hints: [
    'Ara va tot més a poc a poc. I la màquina del peatge és molt rata.',
    // Two lines at most: on a phone the hint takes the intro's place, and a third line shrinks the game below 0.85.
    'En groc: la Father, la moneda i el camí. I la màquina no torna canvi.'
  ],
  peu: "El primer viatge: Father en bucle, un avi al peatge i en Polete enviant-nos on no era.",
  // What the stage shows, phase by phase, for a screen reader; the last two are the empty restaurant and the croissants.
  aria: ["Carretera cap a Andorra. L'Adrià condueix i tu poses la música.", 'El peatge i la benzinera, amb el lavabo i la barrera.', "La carretera de la vall, amb una cruïlla rere l'altra.",
    'El restaurant, amb la terrassa buida.', 'Dos croissants de Nutella, de tornada al peatge.'],
  fase: 'Fase {n} de 3',
  fases: ['La música', 'El peatge', "Les indicacions d'en Polete"],
  // The button that starts each phase.
  som: ['Arrenca', 'Cap al peatge', 'Cap a la frontera'],
  adria: 'Adrià',
  clara: 'Clara',
  polete: 'Polete',

  // Phase 1: the queue on the car's phone.
  sona: 'Ara sona',
  cua: 'A la cua',
  treu: 'Treu',
  falta: 'Fins al peatge',
  km: '{n} km',
  comenca: "La música és cosa teva. Posa el que vulguis, però Father no.",
  fora: ['Fora Father. Per ara.', 'Bona. Ja tornarà, ja.', "Adeu, Father. Fins d'aquí a una cançó."],
  father: ['Una altra vegada Father!', "Però si l'havíem tret!", 'Ens persegueix. Father ens persegueix.'],
  bona: ["Ei, que aquesta m'agradava!", 'Aquesta no era Father. Però tu mandes.'],
  tres: 'Tres Fathers. Tornem a Barcelona i comencem de zero.',
  arriba: 'Arribem al peatge i… sona Father. Com sempre.',
  // What the road does to the music: the warning, then what happened.
  corba: ["Corbes. Agafa't.", "Ui. A la corba he tocat l'aleatori."],
  tunel: ['Ve un túnel. A dins, el mòbil no té cobertura.', 'I tornem a tenir cobertura.'],
  radar: ["Un radar! Agafa't, que freno.", 'Perdó. Amb la frenada, el mòbil ha saltat de cançó.'],
  sense: 'Sense cobertura',

  // Phase 2: the toll, which is also a petrol station. First the old man, then the coins.
  parada: 'Parada tècnica: benzina i peatge.',
  avi: "Clara, no miris l'avi que surt del lavabo. I no respiris.",
  massa: 'Massa tard. Per a totes dues coses.',
  salta: 'Salta',
  paga: "Paga ràpid i marxem d'aquí.",
  peatge: 'Peatge',
  posat: 'Hi has posat',
  pita: 'La cua pita',
  torna: "Torna'm les monedes",
  // Paying too much: the machine spits the coins back. Nobody says why.
  escup: ['Ptui! Les ha escopit totes.', 'La màquina diu que no. I ho diu escopint.', 'Totes a la safata. Aquesta màquina té un mal dia.'],
  tard: 'Ens pitaran fins a Andorra. Monedes fora: ara demana un altre import.',
  pagat: "Pagat. Barrera amunt, i fugim de l'avi.",

  // Phase 3: Polete's messages, one per junction on the road. The letter is the right way (L left, U straight on, R right), then the junction.
  escriu: 'escrivint…',
  dinar: 'Dinar a les 14:00',
  dirs: { L: 'Esquerra', U: 'Recte', R: 'Dreta' },
  entra: 'En Polete ens espera per dinar. Tu llegeix, que jo condueixo.',
  ruta: [
    ['A la rotonda, tot recte. O sigui, la segona sortida.', 'U', 'rotonda'],
    ["Ara la sortida de la dreta, la de la Seu d'Urgell.", 'R', 'sortida'],
    ["Ve un túnel. No l'agafeu, que és de pagament: per l'esquerra.", 'L', 'tunel'],
    ["A la duana, el carril de la dreta. Bé, l'altra dreta.", 'L', 'duana'],
    ['Ja sou a Andorra! A la rotonda, a la dreta, i el restaurant és allà mateix.', 'R', 'rotonda']
  ],
  be: ['Bona.', 'Perfecte, copilot.', 'Així sí.'],
  mal: ['Recalculant… En Polete escriu com condueix.', 'Per aquí no era. Fem la volta.'],
  passada: "Ens l'hem passat. Fem la volta.",
  recalcula: 'Recalculant…',
  tocades: 'Les dues tocades i encara donem voltes. Tornem al peatge.',
  // When they get there: nobody.
  ningu: ['Ja hi sou?', "Ah. Que nosaltres som a l'altre restaurant. A l'altra punta d'Andorra.", 'Bé, dineu vosaltres i ens veiem després.'],
  gracies: 'Polete. Gràcies per res.',
  croissant: 'A la tornada, al peatge: croissants de Nutella. El dinar que no vam fer.',
  fi: "Fi de l'episodi",
  // The anime close-ups' shouts: the end of the music, the old man, the croissants. Polete's says his first bubble.
  pp: ['Father. Com sempre.', 'Massa tard!', 'Croissants!']
};

Object.assign(SONS, { motor: [1, 0.61], claxon: [1, 0.35], caixa: [1, 0.9], vater: [1, 1], relliscada: [1, 0.29], botzina: [1, 0.13] });

/* ---------- the drawings ---------- */
const AND_CEL = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>`;
// A range of the Pyrenees drawn twice side by side, so it can scroll forever. A peak marked 1 keeps its snow.
const AND_SERRA = (peaks, base, fill) => {
  const pts = [...peaks, ...peaks.map(([x, y, n]) => [x + 360, y, n])];
  const neu = pts.filter(p => p[2]).map(([x, y]) => `<path d="M${x} ${y}l-9 12 5-2 4 5 5-6 4 3z" fill="#FFFFFF" stroke-width="1.6"/>`).join('');
  return `<path d="M0 ${base}${pts.map(([x, y]) => `L${x} ${y}`).join('')}L720 ${base}V170H0Z" fill="${fill}"/>${neu}`;
};
const AND_LLUNY = AND_SERRA([[0, 96], [30, 70, 1], [60, 92], [100, 48, 1], [140, 88], [175, 62, 1], [210, 94], [250, 52, 1], [290, 90], [325, 66, 1], [360, 96]], 130, '#8FB5F0');
const AND_PROP = AND_SERRA([[0, 122], [40, 92, 1], [80, 118], [120, 84, 1], [165, 116], [205, 96, 1], [250, 122], [290, 88, 1], [330, 114], [360, 122]], 138, '#4563C2')
  + [20, 70, 150, 230, 300, 380, 430, 510, 590, 660].map(x => `<path d="M${x} 136l7-18 7 18z" fill="#2E7D5B" stroke-width="1.6"/>`).join('');
const AND_NUVOL = '<path d="M0 22q2-12 16-9 5-12 20-7 10-8 20 1 12-1 12 15z" fill="#FFFFFF"/>';
// The red car, from the side, facing right: the long bonnet and the headlight in front, the short boot and the tail light behind.
// Both sit in the front seats: Clara is the near head with the phone's glow, Adrià drives beside her, on the far side.
const AND_COTXE = `<g class="and-cotxe">
<ellipse cx="66" cy="52" rx="58" ry="5" fill="rgb(28 33 71 / .22)" stroke="none"/>
<path d="M6 38V26Q6 20 12 20H22L36 5Q38 3 42 3H70Q74 3 77 6L91 19Q106 20 118 23Q125 25 125 32V38Q125 44 119 44H12Q6 44 6 38Z" fill="#E0303A"/>
<path d="M8 35H123V38Q123 42 118 42H13Q8 42 8 38Z" fill="#B3202B" stroke="none"/>
<path d="M25 19L37 7H52V19Z" fill="#A6EBFF"/><path d="M56 7H70Q72 7 74 9L84 19H56Z" fill="#A6EBFF"/>
<path d="M46 9l-4 6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
<circle cx="72" cy="13" r="4.4" fill="#3A2E6E" stroke="none"/><circle cx="64" cy="14" r="5" fill="#1C2147" stroke="none"/><rect x="68" y="14" width="3" height="4" rx="1" fill="#FFD23F" stroke="none"/>
<path d="M54 20V35M88 21V35" stroke-width="1.6"/><path d="M60 24h6" stroke-width="2" stroke-linecap="round"/><path d="M84 15h5v5h-4z" fill="#E0303A" stroke-width="1.6"/>
<rect x="116" y="26" width="8" height="5" rx="2" fill="#FFD23F"/><rect x="5" y="23" width="4" height="7" rx="1.5" fill="#FFB238" stroke-width="1.6"/>
${[34, 100].map(x => `<g transform="translate(${x} 44)"><circle r="9" fill="#1C2147"/><g class="and-roda"><circle r="4" fill="#C4D3F5"/><path d="M-4 0H4M0-4V4" stroke-width="1.5"/></g></g>`).join('')}
</g>`;
const AND_NOTES = `<g class="and-notes" fill="#FFFFFF" stroke="#1C2147" stroke-width="1.6" font-size="16" font-family="sans-serif" paint-order="stroke">${[[0, 0], [16, -6], [32, 2]].map(([x, y], i) => `<text x="${x}" y="${y}" style="animation-delay:${i * 0.45}s">${i % 2 ? '♫' : '♪'}</text>`).join('')}</g>`;
// A croissant 80 wide, horns down, with the Nutella dripping out of its belly.
const AND_CROISSANT = `<path d="M4 50Q-2 34 12 24Q40 2 68 24Q82 34 76 50Q70 44 62 42Q40 34 18 42Q10 44 4 50Z" fill="#F2B65A"/>
<path d="M20 22Q30 30 28 40M40 12V36M60 22Q50 30 52 40" fill="none"/><path d="M12 28q4 6 4 14M68 28q-4 6-4 14" fill="none" stroke-width="1.6"/>
<path d="M24 40Q40 34 56 40Q54 48 50 46Q48 54 44 47Q40 52 37 46Q33 51 30 45Q26 47 24 40Z" fill="#6B3A1E"/>
<path d="M24 19q7-5 13-5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;

const AND_CARRETERA = `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" class="and-svg" aria-hidden="true">${AND_CEL('and-cel-1')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="170" fill="url(#and-cel-1)" stroke="none"/>
<g class="and-nuvols"><g transform="translate(40 18)">${AND_NUVOL}</g><g transform="translate(230 30) scale(.8)">${AND_NUVOL}</g></g>
<g class="and-lluny">${AND_LLUNY}</g><g class="and-prop">${AND_PROP}</g>
<rect y="134" width="360" height="36" fill="#59607A"/><path class="and-ratlla" d="M0 152H360" stroke="#FFFFFF" stroke-width="3"/>
<g class="and-ev"></g>
<g transform="translate(112 98)">${AND_COTXE}<g transform="translate(40 -10)">${AND_NOTES}</g></g>
<g class="and-ev-davant"></g>
</g></svg><i class="and-fosca"></i>`;
// What comes along the road, each standing at x 0 on the far kerb: a curve sign, a tunnel sign, a speed camera.
const AND_PAL = {
  corba: '<path d="M0 134V102" stroke-width="2.6"/><path d="M0 78L15 103H-15Z" fill="#E0303A"/><path d="M0 86L8.5 99H-8.5Z" fill="#FFFFFF" stroke="none"/><path d="M-2.5 98q-2-5 2-7t2-5" fill="none" stroke-width="1.8"/>',
  tunel: '<path d="M0 134V104" stroke-width="2.6"/><rect x="-11" y="82" width="22" height="22" rx="2" fill="#1E5BD8"/><path d="M-6 100V94q0-6 6-6t6 6v6" fill="none" stroke="#FFFFFF" stroke-width="2"/>',
  radar: '<path d="M0 134V96" stroke-width="2.6"/><rect x="-12" y="78" width="24" height="18" rx="2" fill="#C4D3F5"/><circle cx="-4" cy="87" r="4.5" fill="#1C2147"/><circle cx="-5.2" cy="85.8" r="1.4" fill="#FFFFFF" stroke="none"/><rect x="4" y="82" width="5" height="3" fill="#FF4F9A" stroke="none"/>'
};
// The mountain the tunnel goes into, drawn over the car so the car disappears into it. Its far slope shows only when it slides away at the exit.
const AND_PORTAL = `<path d="M8 134V92Q30 60 70 50Q110 30 150 42L230 24Q290 40 320 134Z" fill="#4563C2"/>${[40, 80, 120].map(x => `<path d="M${x} 82l7-18 7 18z" fill="#2E7D5B" stroke-width="1.6"/>`).join('')}
<path d="M-6 134V100Q-6 86 8 86H16V134Z" fill="#D7E6FF"/>`;

// The toll, which is also a petrol station: the shop with the toilet on the left, the booth and its barrier on the right.
// The old man: his stink lines, three flies circling him (each round an invisible circle, so it turns about its centre), and his waddle.
const AND_AVI = `<g class="and-avi"><g class="and-pudor" fill="none" stroke="#7CC04A" stroke-width="2.2" stroke-linecap="round"><path d="M-6-6q-4-5 0-9t0-9"/><path d="M4-10q-4-5 0-9t0-9"/><path d="M14-6q-4-5 0-9t0-9"/></g>
${[[2, -24, 9, 0], [10, -14, 12, -0.3], [0, -32, 6, -0.6]].map(([x, y, r, dl]) => `<g class="and-mosca" style="animation-delay:${dl}s"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="none"/><g transform="translate(${x + r} ${y})"><ellipse cx="-1" cy="-2.2" rx="1.8" ry="1.1" fill="#FFFFFF" stroke-width=".8"/><circle r="1.7" fill="#1C2147" stroke="none"/></g></g>`).join('')}
<g class="and-avi-cos"><path d="M2 30v12M10 30v12" stroke-width="4" stroke-linecap="round"/><rect x="-1" y="18" width="14" height="14" rx="3" fill="#5C7BD9"/><path d="M0 26q3-2 6 0t6 0v5q-1 2-3 0l-1 4q-2 1-2-3-2 2-3-1h-3z" fill="#8A552F" stroke-width="1.4"/>
<rect x="-2" y="2" width="16" height="18" rx="5" fill="#B5835A"/><circle cx="6" cy="-4" r="6.5" fill="#FFE3CF"/><path d="M0-7q0-6 6-6t6 6q-3-3-6-2t-6 2z" fill="#E7E9F2"/><path d="M3-4h2M8-4h2" stroke-width="1.6"/>
<path d="M16 10l4 32" stroke="#8A552F" stroke-width="2.6"/></g></g>`;
const AND_PEATGE = `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" class="and-svg" aria-hidden="true">${AND_CEL('and-cel-2')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round"><g class="and-zoom">
<rect width="360" height="170" fill="url(#and-cel-2)" stroke="none"/>
<g transform="translate(0 -12)">${AND_LLUNY}</g>
<rect y="128" width="360" height="42" fill="#59607A"/><rect y="128" width="118" height="42" fill="#8A90A6"/>
<rect x="0" y="70" width="64" height="58" fill="#FFE7A0"/><rect x="6" y="80" width="28" height="20" fill="#A6EBFF"/>
<rect x="40" y="80" width="18" height="8" rx="2" fill="#FF4F9A"/><text x="49" y="86.6" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="6.5" fill="#FFFFFF" stroke="none">WC</text>
<rect x="40" y="92" width="18" height="36" fill="#26305E"/><rect class="and-porta" x="40" y="92" width="18" height="36" fill="#5C7BD9"/>
<rect x="4" y="44" width="120" height="12" fill="#FFFFFF"/><rect x="4" y="49" width="120" height="3" fill="#FF4F9A" stroke="none"/><rect x="16" y="56" width="5" height="72" fill="#D7E6FF"/><rect x="104" y="56" width="5" height="72" fill="#D7E6FF"/>
<rect x="74" y="96" width="14" height="32" rx="2" fill="#FF4F9A"/><rect x="77" y="100" width="8" height="7" fill="#FFFFFF"/>
<g class="and-avi-pas" transform="translate(48 96)">${AND_AVI}</g>
<path d="M226 16V128M350 16V128" stroke-width="3"/><rect x="216" y="10" width="140" height="24" rx="3" fill="#1C2147"/>
<text x="286" y="27" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="13" fill="#FFFFFF" stroke="none">PEATGE</text>
<g class="and-caseta"><rect x="298" y="66" width="56" height="10" fill="#FF4F9A"/><rect x="304" y="76" width="44" height="52" fill="#FFFFFF"/><rect x="312" y="84" width="28" height="18" fill="#A6EBFF"/></g>
<g class="and-barrera"><rect x="238" y="104" width="64" height="7" rx="2" fill="#FFFFFF"/>${[244, 260, 276, 292].map(x => `<rect x="${x}" y="104" width="8" height="7" fill="#FF4F9A" stroke="none"/>`).join('')}</g><circle cx="301" cy="107.5" r="4.5" fill="#FFD23F"/>
<g class="and-cotxe-peatge" transform="translate(110 92)">${AND_COTXE}</g>
<g class="and-escup" transform="translate(320 96)"></g>
</g></g></svg>`;

// The road from the driver's seat: the valley closes in on both sides, and each junction comes from the far end of the road.
const AND_PI = (x, y) => `<path d="M${x} ${y}l7-18 7 18z" fill="#2E7D5B" stroke-width="1.6"/>`;
const AND_SENYAL = `<g transform="translate(262 118)"><path d="M0 0V40" stroke-width="3"/>${[['L', '←', -18], ['U', '↑', -4], ['R', '→', 10]].map(([d, a, y]) => `<g class="and-placa" data-d="${d}" transform="translate(0 ${y})"><rect x="-17" y="-6" width="34" height="12" rx="2" fill="#FFFFFF"/><text y="4" text-anchor="middle" font-size="10" font-family="sans-serif" stroke="none" fill="#1C2147">${a}</text></g>`).join('')}</g>`;
const AND_RUTA = `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" class="and-svg" aria-hidden="true">${AND_CEL('and-cel-3')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="170" fill="url(#and-cel-3)" stroke="none"/>
<path d="M120 104L180 36L240 104Z" fill="#8FB5F0"/><path d="M180 36l-12 14 6-2 6 6 6-6 6 2z" fill="#FFFFFF" stroke-width="1.6"/>
<g class="and-vall">
<path d="M-10 170V8L40 0L96 70L150 98L172 104Z" fill="#4563C2"/><path d="M370 170V6L320 0L262 72L210 98L188 104Z" fill="#4563C2"/>
${[[6, 130], [34, 112], [64, 128], [20, 78], [96, 110], [120, 116]].map(([x, y]) => AND_PI(x, y) + AND_PI(346 - x, y)).join('')}
<path d="M60 170L172 104H188L300 170Z" fill="#59607A"/><path class="and-ratlla" d="M180 106V170" stroke="#FFFFFF" stroke-width="2.6"/>
</g>
<g class="and-cruilla"></g>
</g></svg>`;
// The junctions, drawn full size near the bottom: they grow from the far end of the road. The sign with the three ways stands at every one.
const AND_JUNC = {
  rotonda: `<rect x="-60" y="140" width="480" height="16" fill="#59607A"/><ellipse cx="180" cy="148" rx="104" ry="19" fill="#59607A"/>
<path d="M-60 148H76M284 148H420" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 10"/><ellipse cx="180" cy="147" rx="60" ry="9" fill="#7CC04A"/>${AND_PI(173, 146)}`,
  sortida: `<path d="M229 128L420 96V126L280 158Z" fill="#59607A"/><path d="M236 137L420 110" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="9 9"/>
<path d="M244 136l8-2-2 6M256 138l8-2-2 6" fill="none" stroke="#FFFFFF" stroke-width="2"/>`,
  tunel: `<path d="M-60 141V70Q20 40 90 52Q140 30 180 38Q230 26 280 50Q350 40 420 66V141Z" fill="#4563C2"/>${[[20, 74], [60, 66], [250, 60], [300, 70], [90, 80]].map(([x, y]) => AND_PI(x, y)).join('')}
<rect x="-60" y="141" width="236" height="16" fill="#59607A"/><path d="M-60 149H140" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 10"/>
<path d="M140 142V110Q140 84 180 84Q220 84 220 110V142Z" fill="#D7E6FF"/><path d="M150 142V112Q150 94 180 94Q210 94 210 112V142Z" fill="#1C2147"/>
<rect x="166" y="64" width="28" height="14" rx="2" fill="#FFD23F"/><text x="180" y="75" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="800" stroke="none" fill="#1C2147">€</text>`,
  duana: `<path d="M30 158L100 112H260L330 158Z" fill="#59607A"/><path d="M132 156L148 114M228 156L212 114" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="7 7"/>
${[124, 222].map(x => `<rect x="${x}" y="116" width="14" height="24" fill="#FF4F9A"/><rect x="${x + 3}" y="120" width="8" height="7" fill="#A6EBFF"/>`).join('')}
<path d="M72 100V150M288 100V150" stroke-width="4"/><rect x="60" y="84" width="240" height="17" fill="#FFFFFF"/><rect x="60" y="97" width="240" height="4" fill="#FF4F9A"/>
<text x="180" y="95" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="9" fill="#1C2147" stroke="none">ANDORRA</text>
<path d="M326 150V62" stroke-width="2.4"/><rect x="327" y="62" width="9" height="18" fill="#1E5BD8" stroke="none"/><rect x="336" y="62" width="9" height="18" fill="#FFD23F" stroke="none"/><rect x="345" y="62" width="9" height="18" fill="#E0303A" stroke="none"/><rect x="327" y="62" width="27" height="18" fill="none"/>
<path d="M337.4 66.2h6.2v4.6q0 3.6-3.1 5q-3.1-1.4-3.1-5z" fill="#FFD23F" stroke-width="1"/><path d="M338.9 67.7h3.2v3.1q0 2.2-1.6 3.1q-1.6-.9-1.6-3.1z" fill="none" stroke="#E0303A" stroke-width=".9"/>`
};
// Where Polete said: an empty terrace, and a tumbleweed.
const AND_BUIT = `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" class="and-svg" aria-hidden="true">${AND_CEL('and-cel-4')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="170" fill="url(#and-cel-4)" stroke="none"/>
<path d="M-10 170V30L60 10L130 120H230L300 14L370 34V170Z" fill="#4563C2"/>
<rect x="96" y="44" width="168" height="90" fill="#FFE7A0"/><path d="M90 74H270L262 90H98Z" fill="#FFFFFF"/>${[104, 136, 168, 200, 232].map(x => `<path d="M${x} 74h16l-2 16h-14z" fill="#FF4F9A" stroke="none"/>`).join('')}
<rect x="120" y="50" width="120" height="18" rx="3" fill="#1C2147"/><text x="180" y="63" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="10" fill="#FFFFFF" stroke="none">RESTAURANT</text>
<rect x="164" y="98" width="32" height="36" fill="#5C7BD9"/><rect x="0" y="134" width="360" height="36" fill="#8A90A6"/>
${[70, 250].map(x => `<g transform="translate(${x} 132)"><rect x="-16" y="-14" width="32" height="4" fill="#FFFFFF"/><path d="M-12-10v14M12-10v14M-26-6v10M26-6v10M-30-6h8M22-6h8" /></g>`).join('')}
<g class="and-rodamon"><g><circle r="11" fill="none" stroke="#B5835A" stroke-width="2"/><path d="M-9-4q9 8 18 0M-6 7q6-12 12 0M-2-10q4 10 0 20" fill="none" stroke="#B5835A" stroke-width="1.6"/></g></g>
</g></svg>`;
const AND_TORNADA = `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" class="and-svg" aria-hidden="true">${AND_CEL('and-cel-5')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="170" fill="url(#and-cel-5)" stroke="none"/>
<g fill="#FFFFFF" opacity=".55" stroke="none">${[[0, 20, 0, 46], [0, 96, 0, 112], [0, 150, 0, 170], [360, 24, 360, 48], [360, 104, 360, 120], [360, 156, 360, 170], [110, 0, 130, 0], [230, 0, 250, 0]].map(([a, b, c, d]) => `<polygon points="180,90 ${a},${b} ${c},${d}"/>`).join('')}</g>
<g class="and-croissant"><g transform="translate(92 58) rotate(-14) scale(1.35)">${AND_CROISSANT}</g><g transform="translate(176 56) rotate(10) scale(1.35)">${AND_CROISSANT}</g></g>
<g fill="#FFD23F" stroke-width="2"><path d="M262 40l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M96 54l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
</g></svg>`;

// The keepsake in the album: the eyecatch card of episode 13.
const AND_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="El cotxe vermell cap a Andorra, amb la música posada">${AND_CEL('and-pic-cel')}
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#and-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".5" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [300, 206, 300, 230], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,150 ${a},${b} ${c},${d}"/>`).join('')}</g>
<g transform="translate(-30 70) scale(1.1)">${AND_LLUNY}</g>
<rect y="214" width="300" height="38" fill="#59607A"/><path d="M0 233H300" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="16 14"/>
<g transform="translate(70 158) scale(1.3)">${AND_COTXE}<g transform="translate(40 -10)">${AND_NOTES}</g></g>
<g fill="#FFD23F" stroke-width="2"><path d="M240 60l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M52 66l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">${T.andorra.title}</text>
</g></svg>`;

/* ---------- the game ---------- */
const AND_SONGS = [
  ['Stronger', 'Kanye West', 'stronger'], ['Heartless', 'Kanye West', 'heartless'], ['Gold Digger', 'Kanye West', 'gold'], ['Runaway', 'Kanye West', 'runaway'], ['Flashing Lights', 'Kanye West', 'flashing'],
  ['This Charming Man', 'The Smiths', 'smiths'], ['There Is a Light That Never Goes Out', 'The Smiths', 'light'], ['Ask', 'The Smiths', 'ask'], ['Panic', 'The Smiths', 'panic'], ['Bigmouth Strikes Again', 'The Smiths', 'bigmouth'],
  ['Rio', 'Duran Duran', 'duran'], ['Hungry Like the Wolf', 'Duran Duran', 'hungry'], ['Girls on Film', 'Duran Duran', 'girls'], ['Ordinary World', 'Duran Duran', 'ordinary'], ['Save a Prayer', 'Duran Duran', 'prayer']
];
// The fourth item is the title to look up when Apple's is not ours: it lists Pt. 2 as the track "Pt. 2".
const AND_FATHERS = [['Father Stretch My Hands, Pt. 1', 'Kanye West', 'kanye'], ['Father Stretch My Hands, Pt. 2', 'Kanye West', 'kanye2', 'Pt. 2']];
// While a preview has not arrived, or when its lookup failed: a short stab in each band's manner.
const AND_STING = {
  'Kanye West': () => { tone(55, 0.35, 'sine', 0, 0.5); tone(220, 0.25, 'sawtooth', 0.05, 0.04); },
  'The Smiths': () => [659, 784, 988, 784].forEach((f, i) => tone(f, 0.12, 'triangle', i * 0.08, 0.08)),
  'Duran Duran': () => [392, 494, 587].forEach(f => tone(f, 0.3, 'sawtooth', 0, 0.04)),
  father: () => [262, 330, 392, 523].forEach((f, i) => tone(f, 0.9, 'triangle', i * 0.03, 0.07))
};
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const AND = {
  dur: [3600, 4800, 6000],       // ms each song lasts
  colla: [0.55, 0.42, 0.3],      // chance Father sneaks back into the queue when a song starts
  temps: [16000, 24000, 32000],  // ms to pay before the queue gives up on you
  cruilla: [4200, 5600, 7200],   // ms until a crossing arrives
  multa: [5, 3, 2],              // minutes a wrong turn costs
  viatge: 9,                     // songs from Barcelona to the toll
  imports: [235, 385, 415, 295, 345, 455],
  monedes: [200, 100, 50, 20, 10, 5]
};
const andEur = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
const andHora = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

JOCS.andorra = {
  pic: AND_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-andorra" data-fase="0" data-nivell="0"><div class="and-stage" role="img" aria-label="${t.aria[0]}"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="and-panel"></div></div>`;
    const root = $('.j-andorra', el), stage = $('.and-stage', root), panel = $('.and-panel', root), vn = $('.vn', root);
    const timers = new Set();
    // llegit: when the line in the talk box has had its reading time (1 s and 40 ms a character, and a little more); 0 once she has pressed on.
    let alive = true, onKey = null, who = '', llegit = 0, pend = null;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    // Every song's real preview, asked for when the game opens (the engine has already loaded its own three: a key is fetched once).
    // Apple refuses some lookups when many come at once: the ones still missing are asked for again, three times at most.
    const demana = again => { for (const [tit, art, key, apple] of [...AND_SONGS, ...AND_FATHERS]) { if (again && songs[key] === null) delete songs[key]; loadSong(key, art, apple || tit); } };
    demana(); [15000, 35000, 60000].forEach(ms => later(() => demana(true), ms));
    // The car's radio: one song at a time. ara is the one that should be sounding; if its preview arrives late, or the phone
    // did not let it start yet, it starts as soon as it can.
    // so is the preview that sounds: if a lookup asked twice brings another one for the same song, the first one is not left playing.
    let ara = null, so = null;
    const radio = key => { stopSongs(); ara = key; return !!key && playSong(key, 0.45); };
    every(() => { const a = ara && songs[ara] || null; if (so !== a) so?.pause(); so = a; if (a?.paused) playSong(ara, 0.45); }, 250);
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    // Who speaks, and with which of their badges: say(line, 'clara', 'clara-rara').
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s; llegit = Date.now() + 1150 + 40 * s.length;
    };
    // Nothing the game does by itself replaces a line before she could read it: what comes next waits its turn, and only the newest waits.
    const quan = f => { stop(pend); pend = null; const ms = llegit - Date.now(); if (ms > 0) pend = later(() => quan(f), ms); else f(); };
    // A reaction during the action: it never stops the game.
    const diu = (...a) => quan(() => say(...a));
    // A story line: the game stands still until she presses "Següent" (seguent() in app.js). amb is what comes with the line (a close-up).
    const conta = (s, w, cara, amb) => new Promise(fet => quan(() => { say(s, w, cara); amb?.(); seguent(vn).then(() => { llegit = 0; fet(); }); }));
    // The card between phases. Its button is also the tap that lets the songs play on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="and-carta"><p class="and-carta-n">${t.fase.replace('{n}', n)}</p><p class="and-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.and-carta .btn', stage);
      b.onclick = () => { sfx.tap(); llegit = 0; $('.and-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    const handler = e => {
      // A key held down on "Següent" must not go on to press the game's button that takes the focus after it.
      if (e.repeat && e.target.closest?.('.j-andorra button')) e.preventDefault();
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      onKey?.(e);
    };
    addEventListener('keydown', handler);

    /* Phase 1: Father keeps sneaking back into the queue; Clara takes it out before it plays. */
    function musica() {
      root.dataset.fase = 1;
      stage.innerHTML = AND_CARRETERA;
      panel.innerHTML = `<div class="and-hud"><p><span>${t.falta}</span><b class="and-km"></b></p><div class="and-barra"><i></i></div></div>
        <div class="and-mobil"><div class="and-ara"><span class="and-et">${t.sona}</span><b class="and-tit"></b><span class="and-art"></span><div class="and-barra and-prog"><i></i></div></div>
        <p class="and-et">${t.cua}</p><ol class="and-cua"></ol></div>`;
      const cua = $('.and-cua', panel), mobil = $('.and-mobil', panel), capa = $('.and-ev', stage), davant = $('.and-ev-davant', stage);
      // tunel: inside a tunnel the phone has no signal. viatges counts the trips, so a timer from a trip started over does nothing.
      let queue, now, t0, done, played, tick, mig, plan, estatic, tunel = false, viatges = 0;
      // A good song is never the one playing nor one already queued; the two Fathers may queue together.
      const song = (father = Math.random() < 0.18) => {
        let s;
        do { const [tit, art, key] = pick(father ? AND_FATHERS : AND_SONGS); s = { tit, art, key, father }; } while (!father && (s.tit === now?.tit || queue?.some(q => q.tit === s.tit)));
        return s;
      };
      // It always came back: Father slips into the queue at index `from` or later, if it is not already there. Not without signal.
      const colla = from => {
        if (tunel || queue.some(q => q.father) || Math.random() >= AND.colla[lvl()]) return -1;
        const i = from + Math.floor(Math.random() * (3 - from));
        queue.splice(i, 0, song(true)); queue.pop(); tone(1200, 0.18, 'sine', 0, 0.05, 700);
        return i;
      };
      const draw = (nou = -1) => {
        const had = cua.contains(document.activeElement) ? +document.activeElement.dataset.i : -1;
        // In a tunnel the songs are aria-disabled, not disabled, so the one she had focused keeps the focus.
        cua.innerHTML = queue.map((s, i) => `<li><button type="button" class="and-song${s.father ? ' and-father' : ''}${i === nou ? ' and-nou' : ''}" data-i="${i}" aria-label="${t.treu}: ${s.tit}, ${s.art}"${tunel ? ' aria-disabled="true"' : ''}><kbd>${i + 1}</kbd><b>${s.tit}</b><span>${s.art}</span><em>${t.treu}</em></button></li>`).join('');
        $$('.and-song', cua).forEach(b => b.onclick = () => treu(+b.dataset.i));
        if (had >= 0) $(`[data-i="${had}"]`, cua)?.focus({ preventScroll: true });
      };
      // A sign along the road, timed to pass the car (x 190 of the 440 it travels) when its event happens.
      const pal = (svg, ms) => {
        const d = Math.round(ms * 440 / 190);
        capa.insertAdjacentHTML('beforeend', `<g class="and-pal" style="animation-duration:${d}ms"><g transform="translate(380 0)">${svg}</g></g>`);
        const g = capa.lastElementChild; later(() => g.remove(), d);
      };
      const fiEv = () => {
        tunel = false; stop(estatic); delete root.dataset.ev; delete mobil.dataset.sense;
        root.classList.remove('and-dins', 'and-corba', 'and-frena'); capa.innerHTML = davant.innerHTML = '';
        if (queue) draw();
      };
      // Light trouble on the road, one on each of three songs, each bringing Father back its own way. Times are shares of a song.
      function ev(e) {
        const d = AND.dur[lvl()], g = viatges, at = (f, ms) => later(() => { if (g === viatges && tick) f(); }, ms);
        root.dataset.ev = e; diu(t[e][0]);
        if (e === 'corba') {
          // Adrià grabs the phone in the curve and hits shuffle: the queue reorders, and shuffle always finds Father.
          pal(AND_PAL.corba, d * 0.35);
          at(() => {
            shuffle(queue);
            if (!queue.some(q => q.father)) queue[Math.floor(Math.random() * 3)] = song(true);
            draw(queue.findIndex(q => q.father)); diu(t.corba[1]);
            root.classList.add('and-corba'); tone(1500, 0.4, 'sawtooth', 0, 0.02, 1000); tone(1200, 0.18, 'sine', 0.1, 0.05, 700);
            at(() => { root.classList.remove('and-corba'); delete root.dataset.ev; }, 1200);
          }, d * 0.35);
        } else if (e === 'tunel') {
          // Father sneaks in first in line just before the tunnel; inside, the queue cannot be touched and the radio is static.
          const w = d * 0.5;
          if (!queue.some(q => q.father)) { queue.unshift(song(true)); queue.pop(); draw(0); tone(1200, 0.18, 'sine', 0, 0.05, 700); }
          pal(AND_PAL.tunel, w);
          davant.innerHTML = `<g class="and-portal" style="animation-duration:${Math.round(w)}ms"><g transform="translate(380 0)">${AND_PORTAL}</g></g>`;
          at(() => {
            tunel = true; root.classList.add('and-dins'); mobil.dataset.sense = t.sense; draw();
            radio(null); hiss(0.5, 0.12, 400);
            estatic = every(() => hiss(0.08, 0.035, 2000 + Math.random() * 3000), 280);
            at(() => {
              // The mountain slides on past the car before it goes, instead of vanishing in one frame.
              const p = davant.firstElementChild; fiEv(); davant.append(p); p.removeAttribute('style'); p.classList.add('and-surt'); later(() => p.remove(), 400);
              radio(now.key); diu(t.tunel[1]);
            }, d * 0.6);
          }, w);
        } else {
          // The speed camera: Adrià brakes hard and the phone jumps to the next song, early.
          pal(AND_PAL.radar, d * 0.6);
          at(() => {
            root.classList.add('and-frena'); stage.insertAdjacentHTML('beforeend', '<i class="and-flaix"></i>');
            const f = $('.and-flaix', stage); later(() => f.remove(), 500);
            tone(2200, 0.03, 'square', 0, 0.05); hiss(0.06, 0.12, 4000); tone(1900, 0.45, 'sawtooth', 0.05, 0.02, 1300);
            // The explanation is the line: next() does not cover it with a Father line, and taking Father out keeps it for two seconds.
            diu(t.radar[1]); next(true);
            at(() => root.classList.remove('and-frena'), 600);
            at(() => delete root.dataset.ev, 2000);
          }, d * 0.6);
        }
      }
      const km = () => {
        const p = Math.min(1, (done + Math.min(1, (Date.now() - t0) / AND.dur[lvl()])) / AND.viatge);
        $('.and-barra:not(.and-prog) i', panel).style.width = p * 100 + '%';
        $('.and-km', panel).textContent = t.km.replace('{n}', Math.round(160 * (1 - p)));
        $('.and-prog i', panel).style.width = Math.min(100, (Date.now() - t0) / AND.dur[lvl()] * 100) + '%';
      };
      const rotul = () => {
        $('.and-tit', panel).textContent = now.tit; $('.and-art', panel).textContent = now.art;
        $('.and-ara', panel).classList.toggle('and-father', now.father);
      };
      const play = () => {
        t0 = Date.now(); mig = false; rotul();
        if (tunel) return; // no radio in the tunnel: it comes back on the way out
        if (!radio(now.key)) (now.father ? AND_STING.father : AND_STING[now.art])();
      };
      function treu(i) {
        const s = queue[i];
        if (!s || !tick || tunel) return;
        queue.splice(i, 1); queue.push(song(false));
        // During a road event its own line stays in the talk box.
        if (s.father) { sfx.clack(); hiss(0.12, 0.12, 2500); if (!root.dataset.ev && Math.random() < 0.6) say(pick(t.fora), 'clara'); }
        else { fail(); say(pick(t.bona)); }
        draw();
      }
      function next(radar) {
        if (++done >= AND.viatge) return arriba();
        now = queue.shift(); queue.push(song());
        draw(colla(0));
        if (now.father) {
          played++; fail();
          // The third Father: the trip stands still on the line, and starts over when she has pressed on. Out of any tunnel first, so it is heard.
          if (played >= 3) { stop(tick); tick = null; fiEv(); root.classList.remove('and-mou'); play(); conta(t.tres).then(viatge); return; }
          play();
          // A road event on this song has its own line to say.
          if (!radar && !plan[done]) diu(pick(t.father), 'clara', 'clara-rara');
        } else play();
        if (plan[done]) ev(plan[done]);
      }
      function viatge() {
        viatges++; fiEv();
        const ord = shuffle(['corba', 'tunel', 'radar']); plan = { 1: ord[0], 3: ord[1], 5: ord[2] };
        done = 0; played = 0; now = song(false); queue = []; queue.push(song(false), song(false), song());
        draw(); play(); root.classList.add('and-mou');
        tick = every(() => {
          km();
          const f = (Date.now() - t0) / AND.dur[lvl()];
          // Halfway through a song it may sneak in again, never straight into first place.
          if (f >= 0.5 && !mig) { mig = true; const i = colla(1); if (i >= 0) draw(i); }
          if (f >= 1) next();
        }, 100);
      }
      function arriba() {
        stop(tick); tick = null; fiEv();
        queue = []; draw(); now = { tit: AND_FATHERS[0][0], art: AND_FATHERS[0][1], key: 'kanye', father: true };
        play(); km(); $('.and-prog i', panel).style.width = '100%';
        root.classList.remove('and-mou');
        // The card's button is the wait for this line.
        quan(() => { say(t.arriba); primerPla('adria', t.pp[0]); card(2, peatge); });
      }
      onKey = e => { const i = '123'.indexOf(e.key); if (i >= 0) { e.preventDefault(); treu(i); } };
      queue = []; now = song(false); queue = [song(false), song(false), song(false)]; done = 0; t0 = Date.now();
      draw(); km(); rotul(); say(t.comenca);
      card(1, () => { snd('motor'); viatge(); });
    }

    /* Phase 2: the old man walks out of the toilet (a short scene she steps through with "Següent", or skips); then pay the toll before the queue gives up.
       Nobody says the machine wants the exact amount: paying too much, it spits everything back. */
    function peatge() {
      root.dataset.fase = 2; radio(null); stage.setAttribute('aria-label', t.aria[1]);
      stage.innerHTML = AND_PEATGE + `<div class="and-reac" hidden><span class="and-reac-cara">${face('adria')}</span><b>!?</b></div><button type="button" class="and-salta">${t.salta} <kbd>Esc</kbd></button>`;
      panel.innerHTML = `<div class="and-caixer"><p class="and-import"><span>${t.peatge}</span><b></b></p><p class="and-posat"><span>${t.posat}</span><b></b></p></div>
        <div class="and-hud"><p><span>${t.pita}</span></p><div class="and-barra and-temps"><i></i></div></div>
        <div class="and-monedes">${AND.monedes.map((v, i) => `<button type="button" class="and-moneda and-m${v}" data-v="${v}" disabled><kbd>${i + 1}</kbd><span>${v >= 100 ? v / 100 + ' €' : v + ' c'}</span></button>`).join('')}</div>
        <button type="button" class="and-retorna" disabled>${t.torna} <kbd>0</kbd></button>`;
      const reac = $('.and-reac', stage), salta = $('.and-salta', stage);
      let preu, posat = 0, posades = [], t0, tick, pitat, escena = true;
      const show = () => {
        $('.and-import b', panel).textContent = andEur(preu); $('.and-posat b', panel).textContent = andEur(posat);
        const falta = preu - posat, bo = lvl() === 2 ? AND.monedes.find(v => v <= falta) : 0;
        $$('.and-moneda', panel).forEach(b => b.classList.toggle('and-toca', +b.dataset.v === bo));
      };
      const buida = () => { posat = 0; posades = []; };
      const obre = on => $$('button', panel).forEach(b => b.disabled = !on);
      const torn = () => { preu = pick(AND.imports.filter(v => v !== preu)); buida(); t0 = Date.now(); pitat = 0; show(); };
      function moneda(v) {
        if (!tick) return;
        posat += v; posades.push(v); tone(2600, 0.06, 'triangle', 0, 0.08); tone(3400, 0.08, 'triangle', 0.03, 0.05);
        if (posat === preu) return pagat();
        if (posat > preu) escup();
        show();
      }
      // Ptui: every coin flies back out of the booth and lands by the car. The booth and her total shake.
      function escup() {
        fail(true); say(pick(t.escup));
        $('.and-escup', stage).innerHTML = posades.slice(-8).map((v, i) => `<g style="--x:${-22 - i * 10}px;--y:${22 + i % 3 * 4}px;animation-delay:${i * 50}ms"><circle r="${v >= 100 ? 6.5 : 5.5}" fill="${v >= 100 ? '#E3E7F2' : v === 5 ? '#C8763A' : '#F2C94C'}" stroke-width="1.8"/></g>`).join('')
          + '<text x="-14" y="-32" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="15" fill="#FFD23F" stroke="#1C2147" stroke-width="3" paint-order="stroke">PTUI!</text>';
        tone(260, 0.16, 'square', 0, 0.06, 1100);
        posades.slice(0, 6).forEach((_, i) => tone(2400 + Math.random() * 1200, 0.05, 'triangle', 0.18 + i * 0.07, 0.05));
        root.classList.remove('and-escopit'); void root.offsetWidth; root.classList.add('and-escopit');
        buida();
      }
      const bzz = () => { for (let i = 0; i < 10; i++) tone(190 + (i % 2) * 40, 0.09, 'sawtooth', i * 0.08, 0.012); };
      function pagat() {
        stop(tick); tick = null; show(); obre(false);
        snd('caixa'); tone(300, 0.6, 'sawtooth', 0.1, 0.03, 640);
        root.classList.add('and-pagat'); say(t.pagat);
        later(() => { snd('motor'); root.classList.add('and-marxa'); }, 900);
        later(() => card(3, polete), 2600);
      }
      onKey = e => {
        // During the scene Enter and Space press "Següent"; Escape skips it.
        if (escena) { if (e.key === 'Escape') { e.preventDefault(); cobra(); } return; }
        const i = '123456'.indexOf(e.key);
        if (i >= 0) { e.preventDefault(); moneda(AND.monedes[i]); }
        if (e.key === '0' || e.key === 'Backspace') { e.preventDefault(); if (tick) { buida(); show(); } }
      };
      $$('.and-moneda', panel).forEach(b => b.onclick = () => moneda(+b.dataset.v));
      $('.and-retorna', panel).onclick = () => { if (tick) { buida(); sfx.clack(); show(); } };
      torn(); $('.and-temps i', panel).style.width = '100%';
      // The scene, at her pace, a line at a time: the stop; a flush, the camera closes in on the toilet door and the old man waddles out
      // with his flies while Adrià warns her; then her punchline.
      let surt;
      conta(t.parada).then(() => {
        snd('vater'); root.classList.add('and-acosta'); reac.hidden = false;
        surt = later(() => { root.classList.add('and-avi-surt'); snd('relliscada', 1, 0.8); bzz(); }, 400);
        return conta(t.avi);
      }).then(() => conta(t.massa, 'clara', 'clara-rara', () => primerPla('clara-rara', t.pp[1]))).then(cobra);
      salta.onclick = () => { sfx.tap(); cobra(); };
      // The scene ends or is skipped: the old man stays outside, the camera pulls back, and the coins wake up.
      function cobra() {
        if (!escena) return;
        // The focus goes to the coins unless she has put it outside the game (the bar).
        const a = document.activeElement, focus = a === document.body || root.contains(a);
        // Skipped: the line that was waiting waits no more.
        escena = false; stop(surt); stop(pend); $('.vn-seg', vn)?.remove();
        // Skipped during the close-up: the clock starts now, so nothing may cover the coins.
        $('.pp', el)?.remove();
        root.classList.remove('and-acosta'); root.classList.add('and-avi-fet'); reac.hidden = true; salta.remove();
        obre(true);
        if (focus) $('.and-moneda', panel).focus({ preventScroll: true });
        say(t.paga); compta();
      }
      function compta() {
        t0 = Date.now();
        tick = every(() => {
          const left = 1 - (Date.now() - t0) / AND.temps[lvl()];
          $('.and-temps i', panel).style.width = Math.max(0, left) * 100 + '%';
          if (left < 0.5 && pitat === 0 || left < 0.2 && pitat === 1) { pitat++; snd('claxon', 1, 0.9 + Math.random() * 0.2); }
          if (left > 0) return;
          // Too late: the clock and the coins stand still on the line; the new amount comes when she has read it.
          stop(tick); tick = null; obre(false); snd('claxon'); fail();
          conta(t.tard).then(() => { torn(); obre(true); if (document.activeElement === document.body) $('.and-moneda', panel).focus({ preventScroll: true }); compta(); });
        }, 100);
      }
    }

    /* Phase 3: on the road, Polete texts the way one junction at a time (roundabouts, an exit, a tunnel, the border). Each message waits
       for her "Següent", like a story line; then the junction sets off and Clara tells Adrià the way before it arrives. */
    function polete() {
      root.dataset.fase = 3; root.classList.remove('and-pagat', 'and-marxa', 'and-avi-surt', 'and-avi-fet', 'and-escopit');
      stage.innerHTML = AND_RUTA; stage.setAttribute('aria-label', t.aria[2]);
      panel.innerHTML = `<div class="and-xat"><p class="and-xat-cap"><span class="and-xat-cara">${face('polete')}</span><b>${t.polete}</b><span class="and-escriu"></span><span class="and-hora"></span></p><ol class="and-bombolles"></ol></div>
        <div class="and-dirs">${['L', 'U', 'R'].map(d => `<button type="button" data-d="${d}" disabled><b aria-hidden="true">${{ L: '←', U: '↑', R: '→' }[d]}</b>${t.dirs[d]}</button>`).join('')}</div>`;
      const bub = $('.and-bombolles', panel), cruilla = $('.and-cruilla', stage);
      let k, hora, espera, want;
      const bombolla = s => { bub.insertAdjacentHTML('beforeend', `<li>${s}</li>`); while (bub.children.length > 3) bub.firstElementChild.remove(); tone(1320, 0.07, 'sine', 0, 0.08); tone(1760, 0.1, 'sine', 0.08, 0.08); };
      const rellotge = () => { $('.and-hora', panel).textContent = `${andHora(hora)} · ${t.dinar}`; };
      const botons = on => $$('.and-dirs button', panel).forEach(b => { b.disabled = !on; b.classList.toggle('and-toca', on && lvl() === 2 && b.dataset.d === want); });
      function pas(repe) {
        const [msg, dir, kind] = t.ruta[k];
        want = dir; root.dataset.want = want; stage.dataset.kind = kind;
        cruilla.innerHTML = AND_JUNC[kind] + AND_SENYAL;
        const obre = () => {
          const ms = AND.cruilla[lvl()];
          llegit = 0; cruilla.style.animationDuration = ms + 'ms';
          cruilla.classList.remove('and-ve'); void cruilla.getBoundingClientRect(); cruilla.classList.add('and-ve');
          botons(true); root.classList.add('and-mou');
          espera = later(() => tria(null), ms);
        };
        // The same junction after a wrong turn: his message is still the last one in the chat and she has just pressed on what went
        // wrong, so it is not posted or waited for again.
        if (repe === true) return later(obre, 500);
        $('.and-escriu', panel).textContent = t.escriu;
        later(() => {
          $('.and-escriu', panel).textContent = '';
          bombolla(msg);
          seguent(vn).then(obre);
        }, lvl() === 2 ? 500 : 900);
      }
      function tria(d) {
        if (!want || !alive) return;
        stop(espera); botons(false); cruilla.classList.remove('and-ve');
        if (d) llegit = 0;
        if (d === want) {
          want = null; hora += 4; rellotge(); sfx.tap();
          stage.dataset.gir = d; later(() => delete stage.dataset.gir, 450);
          if (Math.random() < 0.5) say(pick(t.be));
          // Won at the last right turn, not when the terrace shows: leaving in between must not lose it.
          return ++k < t.ruta.length ? later(pas, 500) : (api.guanyat(), later(arribada, 600));
        }
        want = null; fail(); snd('botzina'); hora += AND.multa[lvl()]; rellotge();
        stage.insertAdjacentHTML('beforeend', `<p class="and-avis">${t.recalcula}</p>`);
        // What went wrong waits for her; then the same junction again, or the whole road if it is past two.
        const tard = hora > 14 * 60;
        conta(tard ? t.tocades : d ? pick(t.mal) : t.passada).then(() => { $('.and-avis', stage).remove(); tard ? inici() : pas(true); });
      }
      function inici() { k = 0; hora = 13 * 60 + 30; bub.innerHTML = ''; rellotge(); pas(); }
      function arribada() {
        // Won here: the closing lines wait for her, and leaving before the last one must not lose the win.
        api.guanyat();
        root.classList.remove('and-mou'); delete root.dataset.want; delete stage.dataset.kind;
        stage.innerHTML = AND_BUIT; stage.setAttribute('aria-label', t.aria[3]); $$('.and-dirs button', panel).forEach(b => b.disabled = true);
        // Polete's bubbles, one for each "Següent". His close-up says what his first bubble says, so it hides nothing to read.
        const xat = i => { $('.and-escriu', panel).textContent = ''; bombolla(t.ningu[i]); if (!i) primerPla('polete', t.ningu[0]); return seguent(vn); };
        // A beat on the empty terrace before he writes.
        $('.and-escriu', panel).textContent = t.escriu;
        new Promise(fet => later(fet, 700)).then(() => xat(0)).then(() => xat(1)).then(() => xat(2)).then(() => conta(t.gracies, 'clara', 'clara-rara')).then(() => {
          stage.innerHTML = AND_TORNADA; stage.setAttribute('aria-label', t.aria[4]); say(t.croissant); sfx.fanfare(); primerPla('clara-taco', t.pp[2]);
          $('.and-dirs', panel).outerHTML = `<button type="button" class="btn and-fi">${t.fi}</button>`;
          const b = $('.and-fi', panel); b.onclick = () => { stopSongs(); api.win(); }; b.focus({ preventScroll: true });
        });
      }
      onKey = e => { const d = { ArrowLeft: 'L', ArrowUp: 'U', ArrowRight: 'R' }[e.key]; if (d) { e.preventDefault(); if (want && !$('.and-dirs button', panel).disabled) tria(d); } };
      $$('.and-dirs button', panel).forEach(b => b.onclick = () => tria(b.dataset.d));
      conta(t.entra).then(inici);
    }

    lvl(); musica();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); removeEventListener('keydown', handler); stopSongs(); so?.pause(); };
  }
};
