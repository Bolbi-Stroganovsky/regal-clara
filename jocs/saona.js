// Day 14: the first date, at the Saona in La Maquinista. Clara plays herself in a visual novel with a "Química" meter.
// Three phases: the order (hers is the risotto; Adrià only remembers his dish by clues), keep the talk alive until the food comes, and take the bite of his secret ibèric.
// The engine (app.js) provides T, JOCS, $, $$, pick, shuffle, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent.

T.saona = {
  title: 'La primera cita',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: "Primera cita, al Saona. Ajuda l'Adrià a demanar, que no s'apagui la conversa i tasta el seu plat.",
  hints: [
    "Ara tot va més a poc a poc, i l'Adrià està menys nerviós.",
    "Ara et marco en groc el que toca: el plat de l'Adrià, els temes i quan riure."
  ],
  peu: "La primera cita: el secret ibèric de l'Adrià, amb reducció de Pedro Ximénez, era millor que el teu risotto, i te'l va donar.",
  aria: "El Saona de La Maquinista, de nit. Tu i l'Adrià, a taula, en la vostra primera cita.",
  noms: { clara: 'Clara', adria: 'Adrià', cambrer: 'Cambrer' },
  fase: 'Fase {n} de 3',
  fases: ['La comanda', 'La conversa', 'El secret'],
  // The button that starts each phase.
  som: ['Seu a taula', 'Brindeu', 'Que vinguin els plats'],
  quimica: 'Química',
  paciencia: 'Paciència del cambrer',
  fins: 'Fins que arribin els plats',

  // Phase 1: the order. Hers is the risotto; his he only remembers by clues.
  entra: 'Primera cita. Tranquil, Adrià. Tranquil.',
  hola: 'Bona nit. Ja sabeu què prendreu?',
  nervis: 'Eh… Comença tu, comença tu.',
  perTu: 'El teu plat',
  risotto: 'Per a mi, el risotto, si us plau.',
  apunta: 'Molt bé. I per al senyor?',
  reves: 'Adrià, tens la carta al revés.',
  diu: "L'Adrià diu",
  pistes: ['És de porc ibèric. Això segur.', 'Es diu secret. No és cap secret, eh: el plat es diu així.', 'I porta una salsa fosca, de vi dolç. Pedro… Pedro no sé què.'],
  claus: ['porc ibèric', 'secret', 'vi dolç'],
  // The first is his. The decoys share neither his meat nor his sauce, so no two dishes look alike.
  seus: ['Secret ibèric amb reducció de Pedro Ximénez', 'Entrecot de vedella amb salsa de pebre', 'Llobarro a la brasa amb salsa verda', 'Pollastre al curri amb llet de coco'],
  noEra: ['No, no, aquest no!', 'Aquest no era. Crec.', 'Que no! Escolta, escolta.'],
  massa: "Us deixo pensar-hi; torno d'aquí a un moment.",
  torna: 'Ja ho teniu? Per al senyor?',
  encert: 'Excel·lent elecció. És el millor de la casa.',
  sabia: 'Ho sabia. Ho sabia perfectament.',

  // Phase 2: topics float up; hers keep the talk going, his are rants.
  brindis: "Salut! Tria tu el tema, que jo, si em deixes, parlo d'impostos.",
  tornem: 'Va, tornem-hi. De què parlàvem?',
  bons: [
    ['Anime', 'Anime? Jo també en miro. Bé, en miraré.'],
    ['Viatges', "Algun dia hauríem d'anar a algun lloc junts. Dic jo."],
    ['Música', 'Duran Duran? The Smiths? Tens bon gust, tu.'],
    ['Sèries', 'Gossip Girl? La començo aquesta setmana. Promès.'],
    ['Maquillatge', "No en sé res. Explica-m'ho tot."],
    ['Gats', 'Un gat negre. El millor gat que hi ha.'],
    ['Perfumeries', "Quan vulguis t'acompanyo a mirar pintallavis. De gust."]
  ],
  rotllos: [
    ['Cripto', "Les criptos? T'ho explico des del principi. Tenim tota la nit."],
    ['Impostos', 'La declaració de la renda, si la fas bé, és apassionant.'],
    ['Fulls de càlcul', "Saps que als fulls de càlcul pots fer taules dinàmiques? T'ho ensenyo."],
    ['El temps', 'Ha fet fred, eh? Bé. Un fred normal.'],
    ['Hipoteques', "L'euríbor, saps com va? T'ho dibuixo al tovalló."],
    ['Aparcar', "He trigat vint minuts a aparcar. Planta menys dos, plaça 114."]
  ],
  ensSe: 'Ei, en sé un de bo.',
  acudits: [
    ['Cambrer, hi ha una mosca a la sopa!', '…', 'No cridi, que en voldran tots.'],
    ['Què fa una vaca amb els ulls tancats?', '…', 'Llet concentrada.'],
    ['Què li diu un semàfor a un altre?', '…', "No em miris, que m'estic canviant."]
  ],
  badum: 'Ba-dum-tss',
  riu: 'Riu',
  riuNota: 'Riu quan soni el ba-dum-tss.',
  aviat: "Ei, que encara no l'he acabat!",
  rigut: 'Ha rigut! Ha rigut amb el meu acudit!',
  grills: 'Era bo, eh? … Era bo.',
  unAltre: 'Espera, que en sé un altre.',
  silenci: '… … Bona, la carta de postres, eh?',
  surten: 'Ja surten els plats!',

  // Phase 3: the food, the bite, the plate.
  serveix: 'El risotto, per a vostè. I el secret, per al senyor.',
  tastaTu: 'Mmm. Està bé. Està… bé.',
  tastaEll: 'Clara. Això és el millor que he menjat mai. Prova-ho.',
  tremola: "La mà de l'Adrià tremola",
  boca: 'aaam',
  obre: 'Obre: aaam. Mossega quan el tros arribi a la teva boca.',
  mossega: 'Mossega',
  cau: ['Ui. A les estovalles.', 'És que em tremola la mà. Primera cita, eh.', 'Un altre tros. En tinc molts.'],
  bo: 'Això és molt millor que el meu.',
  confesso: "Et confesso un secret: aquest secret és per a tu.",
  ofereix: "L'Adrià t'ofereix el seu plat",
  accepta: 'Accepta el plat',
  segur: 'Segur?',
  teu: 'Segur. Jo em menjo el teu, que també està bé.',
  final: 'Química al màxim',
  fi: "Fi de l'episodi",

  // The anime close-ups: a short cry over each phase's punchline; the talk box keeps the whole line.
  ppSabia: 'Ho sabia!',
  ppRigut: 'Ha rigut!',
  ppBo: 'Molt millor que el meu!',
  ppFi: 'Química al màxim!'
};

Object.assign(SONS, { 'saona-timbre': [1, 0.8], 'saona-aigua': [1, 0.8], 'saona-plats': [1, 0.8], 'saona-xof': [1, 0.85] });

/* ---------- the drawings ---------- */
// The windows show La Maquinista at dusk: the brand's blue sliding into pink.
const SAO_CEL = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#7A5CE0"/><stop offset="1" stop-color="#FF8FC0"/></linearGradient></defs>`;
const SAO_STAR = (x, y, r = 4.4) => { const k = r * 0.3; return `<path d="M${x} ${y - r}L${x + k} ${y - k}L${x + r} ${y}L${x + k} ${y + k}L${x} ${y + r}L${x - k} ${y + k}L${x - r} ${y}L${x - k} ${y - k}Z"/>`; };
// The rays of an anime food reaction, around 0,0.
const SAO_ESCLAT = r => Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, b = a + Math.PI / 16; return `<path d="M0 0L${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}L${(r * Math.cos(b)).toFixed(1)} ${(r * Math.sin(b)).toFixed(1)}Z"/>`; }).join('');
// A string of bulbs sagging between 0 and 360, twice.
const SAO_LLUMS = y0 => `<path d="M0 ${y0}Q90 ${y0 + 24} 180 ${y0}Q270 ${y0 + 24} 360 ${y0}" fill="none" stroke-width="1.2"/>` + [0.1, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7, 1.9].map((k, i) => { const u = k % 1; return `<circle cx="${(180 * k).toFixed(1)}" cy="${(y0 + 24 * u * (1 - u)).toFixed(1)}" r="3" fill="${['#FFD23F', '#FF79B4', '#FFFFFF'][i % 3]}" stroke-width="1.2"/>`; }).join('');

// The two of them, head centred on 0,0, looking at each other. ulls: 'tots' draws normal and star eyes for the stage to switch, or only one kind.
const saoClara = (ulls = 'tots') => `<g class="sao-clara">
<path d="M-21 6Q-25-21 0-23Q25-21 21 6L23 27Q14 31 9 24H-9Q-14 31-23 27Z" fill="#6B3F2A"/>
<path d="M-30 54Q-29 32-13 27H13Q29 32 30 54Z" fill="#FF79B4"/><path d="M-6 27q6 5 12 0" fill="none" stroke-width="1.6"/>
<rect x="-5" y="13" width="10" height="13" fill="#FFE3CF"/><circle r="18" fill="#FFE3CF"/>
<path d="M-19 3Q-20-20 0-20Q20-20 19 3Q14-7 6-7Q1-13-5-6Q-12-8-19 3Z" fill="#6B3F2A"/>
${ulls !== 'estrelles' ? '<g class="sao-ulls" stroke="none" fill="#1C2147"><ellipse cx="-4" cy="3" rx="2.7" ry="3.8"/><ellipse cx="8" cy="3" rx="2.7" ry="3.8"/><circle cx="-3" cy="1.4" r="1.1" fill="#FFFFFF"/><circle cx="9" cy="1.4" r="1.1" fill="#FFFFFF"/></g>' : ''}
${ulls !== 'normals' ? `<g class="sao-estrelles" fill="#FFD23F" stroke-width="1">${SAO_STAR(-4, 3)}${SAO_STAR(8, 3)}</g>` : ''}
<g fill="#FF9EC4" stroke="none"><ellipse cx="-11" cy="9" rx="3.2" ry="1.7"/><ellipse cx="13" cy="9" rx="3.2" ry="1.7"/></g>
<path d="M0 11q3 2.4 6 0" fill="none" stroke-width="1.5" stroke-linecap="round"/>
</g>`;
// Adrià: short hair, glasses, black T-shirt, and the nervous drop of the first date.
const saoAdria = (ulls = 'tots', suor = true) => `<g class="sao-adria">
<path d="M-30 54Q-29 32-13 27H13Q29 32 30 54Z" fill="#2B3157"/><path d="M-6 27q6 4 12 0" fill="none" stroke="#7A82B8" stroke-width="1.4"/>
<rect x="-5" y="13" width="10" height="13" fill="#FFE3CF"/><circle r="18" fill="#FFE3CF"/>
<path d="M-18 1Q-20-21 0-21Q20-21 18 1Q16-9 9-11Q3-15-3-11Q-11-12-18 1Z" fill="#5A3A26"/><path d="M-2-20Q2-27 9-24Q5-22 4-19Z" fill="#5A3A26" stroke-width="1.6"/>
${ulls !== 'estrelles' ? '<g class="sao-ulls" stroke="none" fill="#1C2147"><ellipse cx="-7" cy="3" rx="2.3" ry="3.2"/><ellipse cx="5" cy="3" rx="2.3" ry="3.2"/><circle cx="-7.8" cy="1.8" r="0.9" fill="#FFFFFF"/><circle cx="4.2" cy="1.8" r="0.9" fill="#FFFFFF"/></g>' : ''}
${ulls !== 'normals' ? `<g class="sao-estrelles" fill="#FFD23F" stroke-width="1">${SAO_STAR(-7, 3)}${SAO_STAR(5, 3)}</g>` : ''}
<g fill="rgb(255 255 255 / .3)" stroke-width="1.6"><rect x="-12.5" y="-2" width="11" height="9" rx="3"/><rect x="-0.5" y="-2" width="11" height="9" rx="3"/></g><path d="M-1.5 1.5h1" stroke-width="1.6"/>
<path d="M-5 11q3 2 6 0" fill="none" stroke-width="1.5" stroke-linecap="round"/>
${suor ? '<path class="sao-suor" d="M21-10q4.5 6 0 9q-4.5-3 0-9z" fill="#A6EBFF" stroke-width="1.3"/>' : ''}
</g>`;
// The waiter: slicked hair, a moustache, a pink bow tie, the vest and his notepad.
const SAO_CAMBRER = `<g class="sao-cambrer">
<path d="M-25 66Q-24 27-11 21H11Q24 27 25 66Z" fill="#FFFFFF"/><path d="M-18 66L-16 26L-6 21L0 42L6 21L16 26L18 66Z" fill="#2B3157"/>
<g fill="#FFD23F" stroke="none"><circle cy="48" r="1.5"/><circle cy="57" r="1.5"/></g>
<rect x="-4.5" y="12" width="9" height="10" fill="#FFE3CF"/>
<path d="M-8 18L0 21.5L-8 25ZM8 18L0 21.5L8 25Z" fill="#FF4F9A" stroke-width="1.4"/><circle cy="21.5" r="1.8" fill="#FF4F9A" stroke-width="1.2"/>
<circle r="16" fill="#FFE3CF"/><path d="M-16 0Q-18-19 0-19Q17-19 16-1Q13-11 3-12Q-3-6-16 0Z" fill="#2A1D16"/>
<path d="M-8 2q3-3 6 0M3 2q3-3 6 0" fill="none" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-9 9q4-4 9-1q5-3 9 1q-2 3-9 1q-7 2-9-1z" fill="#2A1D16" stroke-width="1"/>
<g transform="translate(20 28) rotate(8)"><rect width="13" height="17" rx="1.5" fill="#FFFFFF"/><path d="M3 5h7M3 9h7M3 13h4" stroke-width="1"/></g>
</g>`;
// His badge in the talk box, drawn: there is no photo of the waiter.
const SAO_CARA_CAMBRER = `<svg class="sao-cara" viewBox="-30 -28 60 60" aria-hidden="true"><rect x="-30" y="-28" width="60" height="60" fill="#A6EBFF"/><g stroke="#1C2147" stroke-width="1.6" stroke-linejoin="round" transform="scale(1.25)">${SAO_CAMBRER}</g></svg>`;

// What is on each plate, about 26 wide around 0,0: his secret with the Pedro Ximénez, and her risotto.
const SAO_MENJAR = {
  secret: '<path d="M-13 0q5-6 12-3q-1 4-12 3z" fill="#9B5634"/><path d="M-3-1q6-6 14-2q-2 5-14 2z" fill="#8A4B2E"/><path d="M-14 2q7 3 14 0t13 0" fill="none" stroke="#4A1626" stroke-width="2.6" stroke-linecap="round"/><path d="M-8-3l3-1M3-4l3-1" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round"/>',
  risotto: '<path d="M-13 1q1-8 13-8t13 8z" fill="#F3D98B"/><g fill="#B5835A" stroke-width="1.2"><path d="M-7-3q2.5-4 5 0z"/><path d="M2-4q2.5-4 5 0z"/></g><path d="M-3-6l1.5 1M6 0l1.5-1" stroke="#2E7D5B" stroke-width="1.6"/>'
};
const SAO_PLAT = menjar => `<ellipse rx="22" ry="6.5" fill="#FFFFFF"/><ellipse rx="15" ry="4" fill="#EEF3FF" stroke-width="1.2"/><g class="sao-menjar">${menjar}</g>`;
// They drank sparkling water: a tumbler, empty until the toast, then with water and rising bubbles.
const SAO_GOT = '<path d="M-6.5-18H6.5L5 0H-5Z" fill="rgb(255 255 255 / .7)"/><g class="sao-gas" stroke="none"><path d="M-5.6-12.5H5.6L4.4-1.1H-4.4Z" fill="#A6EBFF"/><path d="M-5.6-12.5H5.6" stroke="#FFFFFF" stroke-width="1.2"/><g class="sao-bombolles" fill="#FFFFFF"><circle cx="-2" cy="-4" r="1.1"/><circle cx="1.8" cy="-7" r="0.9"/><circle cx="-0.6" cy="-9.5" r="0.8"/><circle cx="2.6" cy="-3" r="0.7"/></g></g><path d="M-5 0h10" stroke-width="2.6"/>';
// The bottle of sparkling water, with no brand: a plain label with three bubbles.
const SAO_AMPOLLA = '<path d="M-6.5 0V-19Q-6.5-24-2.2-26.5V-32H2.2V-26.5Q6.5-24 6.5-19V0Z" fill="#9FE3D2"/><rect x="-6.5" y="-15" width="13" height="8" fill="#FFFFFF" stroke-width="1.4"/><g fill="none" stroke="#6CC8FF" stroke-width="1"><circle cx="-2.4" cy="-10" r="1.4"/><circle cx="1.2" cy="-12.2" r="1"/><circle cx="2.4" cy="-9.4" r="0.8"/></g><path d="M-3.6-21V-17M-3.6-5V-2" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/><rect x="-2.9" y="-35.5" width="5.8" height="4" rx="1" fill="#FF79B4" stroke-width="1.6"/>';
const SAO_CARTA = gir => `<rect x="-11" y="-14" width="22" height="28" rx="2" fill="#8E1B3A"/><text y="2" transform="rotate(${gir})" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="5.5" fill="#FFD23F" stroke="none">CARTA</text><circle cx="-11" cy="8" r="3.2" fill="#FFE3CF"/><circle cx="11" cy="8" r="3.2" fill="#FFE3CF"/>`;
const SAO_PLANTA = x => `<g transform="translate(${x} 0)"><path d="M-6 0V5M6 0V5" stroke-width="1.2"/><path d="M-8 5h16l-2 10h-12z" fill="#E07A4F"/><g fill="none" stroke="#2E7D5B" stroke-width="2.4" stroke-linecap="round"><path d="M-6 14q-6 8-3 17"/><path d="M0 15q-1 9 2 16"/><path d="M6 14q6 7 3 14"/></g></g>`;
const SAO_COR = 'M0 4C-7-1-5-8 0-4.5C5-8 7-1 0 4Z';

// The restaurant: Clara on the left, Adrià on the right, the waiter behind the candle. Each phase shows its own pieces.
const SAO_SALA = `<svg viewBox="0 0 360 150" class="sao-svg" role="img" aria-label="${T.saona.aria}">${SAO_CEL('sao-cel')}
<g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">
<rect width="360" height="150" fill="#FFF1DA" stroke="none"/><rect y="92" width="360" height="58" fill="#E9C9A0"/><path d="M0 99H360" stroke="#C99E6E"/>
${[8, 292].map(x => `<path d="M${x} 92V42a30 30 0 0 1 60 0V92Z" fill="url(#sao-cel)"/><g fill="#FFD23F" stroke="none">${SAO_STAR(x + 16, 32, 2.6)}${SAO_STAR(x + 48, 46, 2)}${SAO_STAR(x + 20, 72, 2)}</g><path d="M${x + 30} 12V92M${x} 58H${x + 60}"/>`).join('')}
${SAO_LLUMS(4)}${SAO_PLANTA(132)}${SAO_PLANTA(228)}
<g transform="translate(98 58)"><g class="sao-wow sao-wow-c" stroke="none"><circle r="80" fill="#FF79B4"/><g fill="#FFD23F">${SAO_ESCLAT(80)}</g></g></g>
<g transform="translate(262 58)"><g class="sao-wow sao-wow-a" stroke="none"><circle r="80" fill="#FFD23F"/><g fill="#FF79B4">${SAO_ESCLAT(80)}</g></g></g>
<g transform="translate(98 58)">${saoClara()}</g><g transform="translate(262 58)">${saoAdria()}</g>
<g transform="translate(180 36)"><g class="sao-cambrer-g">${SAO_CAMBRER}</g></g>
<path d="M66 106H294L318 124H42Z" fill="#FFFFFF"/><path d="M42 124H318V150H42Z" fill="#D7E6FF"/><path d="M42 131H318" stroke="#FF79B4" stroke-width="3"/>
<g transform="translate(180 110)"><ellipse rx="7" ry="2.4" fill="#FFD23F"/><rect x="-3" y="-15" width="6" height="15" fill="#FFFFFF"/><path class="sao-flama" d="M0-27q5 6 0 10q-5-4 0-10z" fill="#FFD23F" stroke-width="1.4"/></g>
<g transform="translate(156 112)">${SAO_GOT}</g><g transform="translate(204 112)">${SAO_GOT}</g><g class="sao-gas" transform="translate(300 119)">${SAO_AMPOLLA}</g>
<g class="sao-cartes"><g transform="translate(122 94) rotate(-8)">${SAO_CARTA(0)}</g><g transform="translate(238 94) rotate(8)">${SAO_CARTA(180)}</g></g>
<g class="sao-plats"><g transform="translate(120 114)"><g class="sao-plat-c">${SAO_PLAT(SAO_MENJAR.risotto)}</g></g><g transform="translate(240 114)"><g class="sao-plat-a">${SAO_PLAT(SAO_MENJAR.secret)}</g></g></g>
<g class="sao-brac"><g class="sao-brac-mou"><path d="M250 96L160 83" stroke-width="11" stroke-linecap="round"/><path d="M250 96L172 85" stroke="#2B3157" stroke-width="7" stroke-linecap="round"/><path d="M172 85L161 83" stroke="#FFE3CF" stroke-width="7" stroke-linecap="round"/>
<circle cx="158" cy="82" r="5" fill="#FFE3CF"/><path d="M154 80L127 74" stroke="#C4D3F5" stroke-width="2.6"/><path d="M127 74l-6-2.4M127 74l-6.4 0M127 74l-6 2.4" stroke-width="1.4"/>
<path class="sao-mos" d="M112 71q4-5 9-1q0 5-5 5q-5 0-4-4z" fill="#8A4B2E" stroke-width="1.4"/></g></g>
<g class="sao-cors" fill="#FF4F9A" stroke-width="1.4">${[[160, 70], [180, 58], [200, 72]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="${SAO_COR}"/></g>`).join('')}</g>
<g class="sao-bla"><path d="M282 8h70v20h-48l-12 9 3-9h-13z" fill="#FFFFFF"/><text x="317" y="22" text-anchor="middle" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="10" fill="#1C2147" stroke="none">bla bla bla</text></g>
<g class="sao-silenci-b"><path d="M156 10h48v18h-18l-6 7-1-7h-23z" fill="#FFFFFF"/><text x="180" y="24" text-anchor="middle" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="13" fill="#1C2147" stroke="none">· · ·</text></g>
</g></svg>`;

// The keepsake in the album: the eyecatch card of episode 14. Self-contained: no stylesheet reaches it there.
const SAO_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="La primera cita al Saona, amb el plat de l'Adrià lliscant cap a la Clara">${SAO_CEL('sao-pic-cel')}
<g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#sao-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".35" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [300, 206, 300, 230], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,150 ${a},${b} ${c},${d}"/>`).join('')}</g>
<g transform="translate(0 20) scale(.8333)">${SAO_LLUMS(0)}</g>
<g transform="translate(84 138) scale(1.5)"><g stroke="none"><circle r="46" fill="#FF79B4"/><g fill="#FFD23F">${SAO_ESCLAT(46)}</g></g>${saoClara('estrelles')}</g>
<g transform="translate(218 138) scale(1.5)">${saoAdria('normals', false)}</g>
<path d="M30 200H270L292 220H8Z" fill="#FFFFFF"/><path d="M8 220H292V252H8Z" fill="#D7E6FF"/><path d="M8 229H292" stroke="#FF79B4" stroke-width="3"/>
${[38, 262].map(x => `<g transform="translate(${x} 215) scale(1.5)">${SAO_GOT}</g>`).join('')}
<g transform="translate(150 210) scale(1.7)">${SAO_PLAT(SAO_MENJAR.secret)}</g>
<path d="M196 204h16M200 211h22M196 218h12" stroke-width="2.4" stroke-linecap="round"/>
<g fill="#FFD23F" stroke-width="1.6">${SAO_STAR(118, 184, 8)}${SAO_STAR(178, 178, 6)}${SAO_STAR(150, 66, 9)}</g>
<g fill="#FF4F9A" stroke-width="1.6"><g transform="translate(150 106) scale(1.8)"><path d="${SAO_COR}"/></g></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">La primera cita</text>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const SAO = {
  paciencia: [13000, 19000, 28000],   // ms the waiter waits for Adrià's dish
  pista: [2800, 2300, 1600],          // ms between Adrià's clues
  bonus: [24, 16, 10],                // química for naming his dish after one, two or three clues
  durada: 30000,                      // ms of talk until the food comes, without the joke
  buida: [3.5, 2.6, 1.8],            // química an awkward second costs
  puja: [4600, 5800, 7400],           // ms a topic takes to float away
  surt: [1250, 1500, 1850],           // ms between topics
  dolent: [0.45, 0.4, 0.3],           // share of Adrià's rants among the topics
  guany: [10, 12, 14],
  perd: [18, 12, 8],
  finestra: [900, 1400, 2200],        // ms to laugh once the ba-dum-tss sounds
  ritme: [0.95, 0.7, 0.42],           // swings a second of Adrià's fork
  boca: [0.07, 0.1, 0.15],            // half the width of Clara's mouth on the track
  centre: 0.17                        // where her mouth is; the fork turns back at 0.12
};

JOCS.saona = {
  pic: SAO_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-saona" data-fase="0" data-nivell="0"><div class="sao-stage">${SAO_SALA}</div>
      <div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div>
      <div class="sao-panel"><div class="sao-hud"><div class="sao-q"><p><span>${t.quimica}</span><b></b></p><div class="sao-barra"><i></i></div></div><div class="sao-r"><p><span></span></p><div class="sao-barra"><i></i></div></div></div><div class="sao-cos"></div></div></div>`;
    const root = $('.j-saona', el), stage = $('.sao-stage', root), cos = $('.sao-cos', root), vn = $('.vn', root);
    const timers = new Set(), fx = {};
    let alive = true, onKey = null, who = '', raf = 0, q = 40, acudits = 0, acuditFet = false, llegit = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    // One animation loop at a time; f gets the ms since the last frame and returns false to end.
    const loop = f => {
      cancelAnimationFrame(raf);
      let last = performance.now();
      const step = now => { if (!alive) return; const dt = Math.min(50, now - last); last = now; if (f(dt) !== false) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    const quimica = v => {
      q = Math.max(0, Math.min(100, v));
      $('.sao-q i', root).style.width = q + '%'; $('.sao-q b', root).textContent = Math.round(q);
      root.classList.toggle('sao-fred', q < 25);
    };
    const rellotge = (label, p) => { if (label) $('.sao-r span', root).textContent = label; $('.sao-r i', root).style.width = Math.max(0, Math.min(1, p)) * 100 + '%'; };
    // Who speaks, and with which badge: say(line, 'clara', 'clara-rara'). The waiter's is drawn.
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = cara === 'cambrer' ? SAO_CARA_CAMBRER : face(cara); $('.vn-name', root).textContent = t.noms[w]; }
      $('.vn-text', root).textContent = s;
      llegit = performance.now() + 1050 + 40 * s.length;
    };
    // The ms the line on screen still needs to be read (a second, and 40 ms a character): no timer replaces a line before that.
    const falta = () => Math.max(0, llegit - performance.now());
    // A story line: it stays until she presses "Següent" (seguent, in app.js), and nothing of the game runs meanwhile.
    const conta = (s, w, cara) => { say(s, w, cara); return seguent(vn).then(() => { llegit = 0; }); };
    // A one-off reaction on the stage (hearts, a rant, the silence), restarted if it comes again.
    const cop = (cls, ms = 1400) => { stop(fx[cls]); root.classList.remove(cls); void root.offsetWidth; root.classList.add(cls); fx[cls] = later(() => root.classList.remove(cls), ms); };
    // The card between phases. Its button is also the tap that lets sound play on a phone.
    const card = (n, go) => {
      onKey = null;
      stage.insertAdjacentHTML('beforeend', `<div class="sao-carta"><p class="sao-carta-n">${t.fase.replace('{n}', n)}</p><p class="sao-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.sao-carta .btn', stage);
      // A press does not count while a close-up crosses, as with "Següent".
      b.onclick = () => { if ($('main .game .pp')) return; sfx.tap(); $('.sao-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    const flash = s => {
      $('.sao-avis', stage)?.remove();
      stage.insertAdjacentHTML('beforeend', `<p class="sao-avis">${s}</p>`);
      const a = $('.sao-avis', stage);
      later(() => a.remove(), 1300);
    };
    const brilla = () => [1319, 1568, 2093, 2637].forEach((f, i) => tone(f, 0.18, 'triangle', i * 0.06, 0.06));
    const grills = () => { for (let k = 0; k < 8; k++) tone(4400, 0.035, 'sine', k * 0.08 + (k > 3 ? 0.45 : 0), 0.03); };
    const handler = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // A focused button answers Enter and Space by itself.
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('button')) return;
      onKey?.(e);
    };
    document.addEventListener('keydown', handler);

    // The cap of the sparkling water: a click, the burst and the fizz that lingers.
    const pssst = () => { tone(1700, 0.02, 'square', 0, 0.04); hiss(0.2, 0.2, 2500); later(() => hiss(0.75, 0.06, 5500), 140); };

    /* Phase 1: she orders the risotto, then his dish, which he only remembers bit by bit while the waiter waits. */
    function comanda() {
      root.dataset.fase = 1; quimica(40); rellotge(t.paciencia, 1);
      cos.innerHTML = `<p class="sao-et"></p><div class="sao-opts"></div>`;
      const et = $('.sao-et', cos), opts = $('.sao-opts', cos);
      const seus = shuffle(t.seus.map((s, i) => ({ s, ok: i === 0 })));
      let tick = null, cue = null, pistes = 0, t0 = 0, total = 1;
      const llista = (items, tria) => {
        opts.innerHTML = items.map((s, i) => `<button type="button" class="sao-opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${s}</span></button>`).join('');
        const bs = $$('.sao-opt', opts);
        bs.forEach((b, i) => b.onclick = () => tria(i, b));
        onKey = e => { const b = e.key.length === 1 && bs['1234'.indexOf(e.key)]; if (b) { e.preventDefault(); if (!b.disabled) b.click(); } };
        return bs;
      };
      const tanca = () => { onKey = null; $$('.sao-opt', opts).forEach(b => b.disabled = true); };
      function perTu() {
        et.textContent = t.perTu;
        // Her dish stays greyed out until the waiter has asked and Adrià has passed her the turn.
        conta(t.hola, 'cambrer').then(() => {
          say(t.nervis);
          llista([t.risotto], async (_, b) => {
            tanca(); b.classList.add('sao-be'); sfx.tap();
            // Her tap is her saying it (the option stays marked): the talk box goes straight to the waiter's answer.
            await conta(t.apunta, 'cambrer'); await conta(t.reves, 'clara');
            perAdria();
          });
        });
      }
      const claus = () => { et.innerHTML = `<span>${t.diu}</span>${t.claus.slice(0, pistes).map(c => `<b>${c}</b>`).join('')}`; };
      const marca = () => { if (lvl() === 2 && pistes >= t.pistes.length) $$('.sao-opt', opts).forEach((b, i) => b.classList.toggle('sao-toca', seus[i].ok)); };
      // His clues come on a timer while the waiter waits, each once the line before it has had its reading time.
      function pista() {
        if (falta()) return void (cue = later(pista, falta()));
        say(t.pistes[pistes++]); claus(); tone(660, 0.08, 'sine', 0, 0.06);
        if (pistes < t.pistes.length) cue = later(pista, Math.max(SAO.pista[lvl()], falta())); else marca();
      }
      function perAdria() {
        pistes = 0; claus();
        llista(seus.map(x => x.s), tria);
        pista();
        t0 = Date.now(); total = SAO.paciencia[lvl()];
        tick = every(() => {
          const left = 1 - (Date.now() - t0) / total;
          rellotge(null, left);
          if (left <= 0 && !falta()) massa();
        }, 100);
      }
      function tria(i, b) {
        if (!tick) return;
        if (seus[i].ok) {
          stop(tick); stop(cue); tick = null; tanca(); b.classList.add('sao-be');
          quimica(q + SAO.bonus[Math.max(0, pistes - 1)]); sfx.ok();
          // The card's button is the wait of his last line.
          conta(t.encert, 'cambrer').then(() => { say(t.sabia); primerPla('adria', t.ppSabia); card(2, conversa); });
          return;
        }
        // A wrong dish costs the waiter's patience, so naming them all is slower than listening.
        fail(); b.disabled = true; quimica(q - 8); t0 -= total * 0.15;
        say(pick(t.noEra)); marca();
      }
      async function massa() {
        stop(tick); stop(cue); tick = null; tanca();
        fail(); root.classList.add('sao-marxa');
        await conta(t.massa, 'cambrer');
        root.classList.remove('sao-marxa');
        await conta(t.torna, 'cambrer');
        perAdria();
      }
      say(t.entra);
      llista([t.risotto], () => {}); tanca(); et.textContent = t.perTu;
      card(1, perTu);
    }

    /* Phase 2: topics float up; hers keep the química up, his rants and the silence drain it. Halfway, his joke. */
    function conversa(again) {
      root.dataset.fase = 2; rellotge(t.fins, 0);
      cos.innerHTML = `<div class="sao-carrils">${[1, 2, 3].map(n => `<div class="sao-carril"><kbd>${n}</kbd></div>`).join('')}<div class="sao-acudit" hidden><button type="button" class="btn sao-riu">${t.riu} <kbd>Espai</kbd></button><p>${t.riuNota}</p></div></div>`;
      const carrils = $$('.sao-carril', cos), caixa = $('.sao-acudit', cos), riu = $('.sao-riu', cos);
      let temps = 0, propera = 700, pausa = false, viu = [], ultim = '', riure = () => {};
      // The toast is worth 10 química, floored at 40 for the talk, so a clumsy order does not start it in silence.
      if (!again) { quimica(Math.max(q + 10, 40)); pssst(); later(() => snd('saona-aigua', 0.7), 600); }
      function tema() {
        const lliure = [0, 1, 2].filter(i => !viu.some(x => x.i === i));
        if (!lliure.length) return;
        const ok = Math.random() >= SAO.dolent[lvl()];
        let tm;
        do tm = pick(ok ? t.bons : t.rotllos); while (tm[0] === ultim || viu.some(x => x.tm === tm));
        ultim = tm[0];
        const i = pick(lliure), b = document.createElement('button');
        b.type = 'button'; b.className = 'sao-tema' + (ok ? ' sao-bo' : ''); b.textContent = tm[0];
        carrils[i].append(b);
        const x = { b, i, t0: temps, ok, tm, dur: SAO.puja[lvl()] };
        b.onclick = () => toca(x);
        viu.push(x); posa(x, 0);
      }
      // A topic rises from the table to the top of its lane. With reduced motion it stays put and fades.
      function posa(x, p) {
        x.b.style.setProperty('--p', p.toFixed(3));
        if (!calm) x.b.style.transform = `translateY(${((1 - p) * (x.b.parentNode.clientHeight - x.b.offsetHeight - 26)).toFixed(1)}px)`;
      }
      function toca(x) {
        if (pausa || !viu.includes(x)) return;
        viu = viu.filter(y => y !== x);
        x.b.disabled = true; x.b.classList.add(x.ok ? 'sao-si' : 'sao-no');
        later(() => x.b.remove(), 280);
        say(x.tm[1]);
        if (x.ok) { quimica(q + SAO.guany[lvl()]); tone(880, 0.1, 'sine', 0, 0.08); tone(1320, 0.16, 'sine', 0.07, 0.08); cop('sao-cor'); }
        else { fail(true); tone(300, 0.45, 'sawtooth', 0, 0.05, 140); quimica(q - SAO.perd[lvl()]); cop('sao-rotllo', 1900); }
      }
      const buida = () => { viu.forEach(x => x.b.remove()); viu = []; };
      // obre: his opening line, which waits for her; a retry comes after a line that already has.
      async function acudit(obre) {
        acuditFet = true; pausa = true; root.classList.add('sao-acudint');
        caixa.hidden = false; riu.disabled = true; riu.classList.remove('sao-toca');
        if (obre) await conta(t.ensSe);
        riu.disabled = false;
        const j = t.acudits[acudits++ % t.acudits.length], passos = [];
        let obert = false, fi = null;
        // The joke is told on a timer, and laughing on time is the game. The whole of it is in the box from the start and shows
        // part by part, so nothing she is reading is replaced and the box keeps its height.
        say(j.join(' '));
        $('.vn-text', root).innerHTML = j.map((s, k) => `<span${k ? ' class="sao-encara"' : ''}>${s}</span>`).join(' ');
        j.forEach((s, k) => k && passos.push(later(() => $$('.vn-text span', root)[k]?.classList.remove('sao-encara'), k * 1400)));
        passos.push(later(() => {
          tone(190, 0.12, 'triangle', 0, 0.2); tone(140, 0.18, 'triangle', 0.16, 0.22); later(() => hiss(0.35, 0.16, 6000), 330);
          flash(t.badum); obert = true; riu.classList.toggle('sao-toca', lvl() === 2);
          fi = later(tard, SAO.finestra[lvl()] + 330);
        }, j.length * 1400 + 500));
        riure = () => {
          if (riu.disabled) return;
          passos.forEach(stop); riu.disabled = true;
          if (!obert) { fail(); quimica(Math.max(10, q - 8)); conta(t.aviat).then(() => acudit()); return; }
          stop(fi); [523, 494, 440, 392].forEach((f, i) => tone(f, 0.09, 'triangle', i * 0.13, 0.1, f * 0.85));
          quimica(q + 15); cop('sao-cor'); primerPla('adria', t.ppRigut);
          conta(t.rigut).then(() => { pausa = false; caixa.hidden = true; root.classList.remove('sao-acudint'); });
        };
        async function tard() {
          obert = false; riu.disabled = true; grills(); cop('sao-silenci', 1800);
          fail(); quimica(Math.max(10, q - 10));
          await conta(t.grills); await conta(t.unAltre);
          acudit();
        }
      }
      riu.onclick = () => riure();
      // What cuts the talk (his joke, the silence, the food) stops it at once, and speaks once the line on screen has had its reading time.
      const talla = f => { pausa = true; later(f, falta()); };
      // His opening line waits for her; the topics start after it.
      conta(again ? t.tornem : t.brindis).then(() => {
        onKey = e => {
          const i = e.key.length === 1 ? '123'.indexOf(e.key) : -1;
          if (i >= 0) { e.preventDefault(); const x = viu.find(y => y.i === i); if (x) toca(x); }
          else if ((e.key === ' ' || e.key === 'Enter') && !caixa.hidden) { e.preventDefault(); riure(); }
        };
        loop(dt => {
          if (pausa) return;
          temps += dt;
          quimica(q - SAO.buida[lvl()] * dt / 1000);
          rellotge(null, temps / SAO.durada);
          if (temps >= propera) { tema(); propera = temps + SAO.surt[lvl()]; }
          for (const x of [...viu]) { const p = (temps - x.t0) / x.dur; if (p >= 1) { viu = viu.filter(y => y !== x); x.b.remove(); } else posa(x, p); }
          if (!acuditFet && temps > SAO.durada * 0.45) return talla(() => acudit(true));
          if (q <= 0) {
            // Silence: both look at the dessert menu, and the talk starts over.
            buida(); onKey = null;
            talla(async () => { fail(); grills(); cop('sao-silenci', 2600); await conta(t.silenci); quimica(55); conversa(true); });
            return false;
          }
          if (temps >= SAO.durada) {
            // The card's button is the wait of the waiter's line.
            buida(); onKey = null;
            talla(() => { snd('saona-timbre'); say(t.surten, 'cambrer'); card(3, secret); });
            return false;
          }
        });
      });
    }

    /* Phase 3: the food comes, his is better, and his trembling fork offers her a bite. Then the plate. */
    async function secret() {
      root.dataset.fase = 3; root.classList.add('sao-serveix'); snd('saona-plats');
      cos.innerHTML = `<p class="sao-et">${t.tremola}</p><div class="sao-pista"><span class="sao-boca">${t.boca}</span><span class="sao-tros"><svg viewBox="0 0 60 24" aria-hidden="true"><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round"><path d="M22 12H58" stroke="#C4D3F5" stroke-width="3.4"/><path d="M22 12H58" fill="none" stroke-width="1" opacity=".5"/><path d="M22 12l-8-4M22 12h-8M22 12l-8 4" stroke-width="1.8"/><path d="M3 9q6-8 13-2q0 9-7 9q-8 0-6-7z" fill="#8A4B2E"/><path d="M4 13q5 3 11 0" fill="none" stroke="#4A1626" stroke-width="2.4"/></g></svg></span></div><button type="button" class="btn sao-mossega" disabled>${t.mossega} <kbd>Espai</kbd></button>`;
      const boca = $('.sao-boca', cos), tros = $('.sao-tros', cos), boto = $('.sao-mossega', cos);
      let fase = -Math.PI / 2, x = 0.5, actiu = false, fet = false;
      const zona = () => { const hw = SAO.boca[lvl()]; boca.style.left = (SAO.centre - hw) * 100 + '%'; boca.style.width = hw * 200 + '%'; return hw; };
      zona(); tros.style.left = '88%';
      function apunta() {
        actiu = true; boto.disabled = false; tros.classList.remove('sao-cau'); zona();
        loop(dt => {
          if (!actiu) return false;
          fase += dt / 1000 * SAO.ritme[lvl()] * 2 * Math.PI;
          // The fork swings towards her and back, and the nerves add a tremble.
          x = 0.5 + 0.38 * Math.sin(fase + Math.PI) + (calm ? 0 : (Math.random() - 0.5) * 0.02);
          tros.style.left = x * 100 + '%';
        });
      }
      function mossega() {
        if (!actiu) return;
        const hw = zona();
        actiu = false; boto.disabled = true;
        if (Math.abs(x - SAO.centre) <= hw) return bo();
        fail(); quimica(Math.max(10, q - 5)); tros.classList.add('sao-cau'); snd('saona-xof', 0.7); say(pick(t.cau));
        later(apunta, 1100);
      }
      async function bo() {
        // The bite was the game: it is won, and what follows is the ending.
        api.guanyat(); onKey = null;
        tros.classList.add('sao-menjat'); root.classList.remove('sao-forquilla'); root.classList.add('sao-wow-c');
        tone(392, 0.14, 'triangle', 0, 0.12, 523); brilla(); quimica(q + 20);
        primerPla('clara-rara', t.ppBo);
        await conta(t.bo, 'clara', 'clara-rara');
        root.classList.remove('sao-wow-c'); say(t.confesso);
        cos.innerHTML = `<p class="sao-et">${t.ofereix}</p><button type="button" class="btn sao-accepta">${t.accepta}</button>`;
        const b = $('.sao-accepta', cos); b.onclick = accepta; b.focus({ preventScroll: true });
        onKey = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); accepta(); } };
      }
      async function accepta() {
        if (fet) return;
        fet = true; onKey = null; $('.sao-accepta', cos).disabled = true;
        root.classList.add('sao-canvi'); snd('saona-plats', 0.6); tone(500, 0.6, 'sine', 0, 0.05, 900);
        await conta(t.segur, 'clara');
        // The end button is the wait of his last line.
        say(t.teu); quimica(100); cop('sao-cor', 1800); sfx.fanfare(); primerPla('clara', t.ppFi);
        cos.innerHTML = `<p class="sao-et">${t.final}</p><button type="button" class="btn sao-fi">${t.fi}</button>`;
        const b = $('.sao-fi', cos); b.onclick = () => { if (!$('main .game .pp')) api.win(); }; b.focus({ preventScroll: true });
      }
      boto.onclick = mossega;
      await conta(t.serveix, 'cambrer');
      root.classList.remove('sao-serveix');
      await conta(t.tastaTu, 'clara');
      root.classList.add('sao-wow-a'); brilla();
      await conta(t.tastaEll);
      // The fork swings until she bites, with no clock: the instruction needs no wait of its own.
      root.classList.remove('sao-wow-a'); root.classList.add('sao-forquilla'); say(t.obre); apunta();
      onKey = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); mossega(); } };
    }

    lvl(); comanda();
    return () => { alive = false; cancelAnimationFrame(raf); timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', handler); };
  }
};
