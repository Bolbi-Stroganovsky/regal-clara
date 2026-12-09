// Day 19: armouring Clara's door against Paula, her sister. Red light, green light: screw only while Paula is not looking.
// Two phases: the padlock and a sign outside, in the corridor; the chain and the bolt inside. Then Paula tries the door.
// The engine (app.js) provides T, JOCS, $, $$, pick, calm, sfx, tone, hiss, snd, SONS and face.

T.pany = {
  title: 'Pany i forrellat',
  // The button shows its key, so the intro does not list it: it has to fit a phone.
  intro: "Blinda la porta contra la Paula: cargola només quan no mira. Si t'enxampa, et treu cargols.",
  hints: [
    "Ara la Paula tarda més a mirar i et treu menys cargols. Si el pom gira o l'ombra s'atura, quieta.",
    'Ara et marco en groc quan has de parar, i la Paula ja no et treu res.'
  ],
  peu: "Un cadenat, un forrellat i l'ombra de la Paula sota la porta.",
  aria: "La porta de l'habitació de la Clara, i la Paula vigilant des de l'altra banda.",
  fase: 'Fase {n} de 2',
  fases: ['El cadenat', 'El forrellat'],
  // The button that starts each phase.
  som: ['Surt al passadís', 'Tanca la porta'],
  noms: { clara: 'Clara', paula: 'Paula', adria: 'Adrià' },
  peces: { cartell: 'Cartell', cadenat: 'Cadenat', cadena: 'Cadena', forrellat: 'Forrellat' },
  cargola: 'Mantén per cargolar',
  compte: 'Compte!',
  quieta: 'Quieta!',
  tecla: 'Espai',
  // What she takes back when she catches you: one screw, or several.
  treu: ['−1 cargol', '−{n} cargols'],

  prou: "La Paula m'ha tornat a agafar l'Airwrap. S'ha acabat.",
  compra: "He portat un cadenat i un forrellat. Jo t'aguanto els cargols, que és el que sé fer.",
  passadis: 'Primer, a fora. Mentre la Paula escolta música, no surt. Si el pom gira, quieta.',
  habitacio: "Ara, per dins. Si l'ombra s'atura davant la porta, quieta.",
  // Paula looks and sees nothing: in the corridor, and through the keyhole.
  res: [
    ['Clara? Què fas al passadís?', 'Per què em mires així?', 'Hmm. Res.'],
    ['Clara? Que dorms?', 'Quin silenci més sospitós.', 'Hmm. Res.']
  ],
  enxampa: ["T'he vist! Fora cargols.", 'Què amagues, Clara?', "Uns cargols! Me'ls quedo.", 'Ahà! Ni parlar-ne.'],
  perdona: "T'he vist! Però avui estic de bon humor.",
  fet: { cartell: 'Cartell posat. Perquè quedi clar.', cadenat: 'Clac. Cadenat posat.', cadena: 'Cadena posada.', forrellat: 'I el forrellat. Clac.' },
  mig: 'A fora, blindat. Ara, a dins.',
  migPla: 'Blindat!',
  // The end: Paula tries the door, and then Adrià. A fourth item is that line's anime close-up.
  final: [
    ["Clara, obre. Només vull l'Airwrap.", 'paula'],
    ["Cinc minuts! Te'l torno!", 'paula', 'paula', 'Només cinc minuts!'],
    ['Forrellat, cadena i cadenat. Bona sort.', 'clara', 'clara-gafas'],
    ["Clara? Soc l'Adrià. M'he deixat el mòbil a dins.", 'adria', 'adria', 'El meu mòbil!'],
    ['Ho sento. La fortalesa ja està tancada.', 'clara', 'clara-gafas', 'Fortalesa tancada!']
  ],
  toc: 'Toc, toc!'
};

Object.assign(SONS, { 'pany-cop': [1, 0.98], 'pany-tanca': [1, 0.95], relliscada: [1, 0.29] });

/* ---------- the drawings ---------- */
// A screw: the hole is always there; the head shows, turns and grows as it goes in.
const PAN_CARGOL = (i, x, y) => `<g class="pan-cargol" data-i="${i}" transform="translate(${x} ${y})"><circle r="1.7" fill="#1C2147" stroke="none"/><g class="pan-vola"><g class="pan-cap" transform="scale(0)"><circle r="3.8" fill="#E7E9F2" stroke-width="1.4"/><path d="M-2.3 0H2.3" stroke-width="1.4"/></g></g></g>`;
// The screwdriver, its tip at 0 0 and the handle down to the right.
const PAN_TV = `<g class="pan-tornavis" visibility="hidden"><g class="pan-tv">
<rect x="0" y="-1.6" width="16" height="3.2" transform="rotate(45)" fill="#C4CBD9" stroke-width="1.4"/>
<rect x="14" y="-5.5" width="24" height="11" rx="5.5" transform="rotate(45)" fill="#FF4F9A"/><path d="M22-5.5V5.5M29-5.5V5.5" transform="rotate(45)" stroke-width="1.4"/>
</g></g>`;
// The sign, 96 by 38: a skull in a rabbit-eared hood (a little devil in black and pink) and the warning.
const PAN_CARTELL = `<rect width="96" height="38" rx="3" fill="#FFFFFF" class="pan-cos"/><rect x="3.5" y="3.5" width="89" height="31" rx="2" fill="none" stroke="#FF4F9A" stroke-width="1.6"/>
<path d="M10 16q-5-12 2-13 4 1 4 10M22 16q5-12-2-13-4 1-4 10" fill="#1C2147" stroke-width="1.4"/><circle cx="16" cy="22" r="7.5" fill="#1C2147"/><circle cx="16" cy="23" r="4.6" fill="#FFFFFF" stroke="none"/>
<circle cx="14.3" cy="22.5" r="1.1" fill="#1C2147" stroke="none"/><circle cx="17.7" cy="22.5" r="1.1" fill="#1C2147" stroke="none"/><path d="M14.5 25.4h3" stroke-width="1"/><circle cx="16" cy="15.6" r="1.8" fill="#FF4F9A" stroke-width="1"/>
<text x="61" y="23.4" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="9.4" fill="#1C2147" stroke="none">NO ENTRIS</text>`;
// The padlock, hanging from 0 0, pink, with a heart for a keyhole.
const PAN_CANDAU = `<path d="M-5 10V3a5 5 0 0 1 10 0V10" fill="none" stroke="#1C2147" stroke-width="5"/><path d="M-5 10V3a5 5 0 0 1 10 0V10" fill="none" stroke="#C4CBD9" stroke-width="2.2"/>
<rect x="-10" y="8" width="20" height="18" rx="4" fill="#FF8FC0"/><path d="M0 19.5l-3-3a1.9 1.9 0 0 1 3-2.2 1.9 1.9 0 0 1 3 2.2z" fill="#1C2147" stroke="none"/><path d="M-6 12h4" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>`;
// Where each piece's screws go, in each scene's coordinates.
const PAN_PECES = {
  cartell: [[16, 44], [100, 44]],
  cadenat: [[118, 67], [134, 67], [159, 55], [159, 81]],
  cadena: [[131, 68], [151, 68], [115, 75]],
  forrellat: [[151, 39], [151, 49], [115, 38], [115, 50]]
};
const PAN_FASES = [['cartell', 'cadenat'], ['cadena', 'forrellat']];
const panCargols = peces => peces.flatMap(p => PAN_PECES[p]).map(([x, y], i) => PAN_CARGOL(i, x, y)).join('') + PAN_TV;

// Phase 1: in the corridor, at Clara's door. Down the corridor, Paula's door, with her music coming out of it.
const PAN_PASSADIS = c => `<svg viewBox="0 0 360 180" class="pan-svg" aria-hidden="true">
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="180" fill="#C9D6FA" stroke="none"/>
<path d="M200 0H360L330 40H240Z" fill="#EAF1FF"/><rect x="268" y="14" width="34" height="8" rx="4" fill="#FFF3B8"/>
<path d="M200 0L240 40V130L200 180Z" fill="#DCD3FF"/><path d="M360 0L330 40V130L360 180Z" fill="#B3C4F2"/>
<path d="M200 180L240 130H330L360 180Z" fill="#E0A96D"/><path d="M262 130L250 180M285 130V180M308 130L322 180" fill="none" stroke-width="1.4"/>
<rect x="258" y="58" width="54" height="72" fill="#26305E"/>
<g class="pan-escletxa" fill="#FFF3B8" stroke="none"><rect x="298" y="58" width="14" height="72"/><path d="M298 130h14l18 22h-36z" fill-opacity=".7"/></g>
<g class="pan-paula"><path d="M300 130V110q0-8-8-8h-10q-8 0-8 8v20z" fill="#3E3D4A"/>
<path d="M297 82C302 92 302 106 300 120M294 79C300 88 298 104 296 116" fill="none" stroke-width="3.8" stroke-linecap="round"/><path d="M297 82C302 92 302 106 300 120M294 79C300 88 298 104 296 116" fill="none" stroke="#8A2419" stroke-width="1.9" stroke-linecap="round"/>
<circle cx="288" cy="88" r="12" fill="#D4A07C"/><path d="M282.5 78.5q4.5-2.5 9-1" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>
<path d="M279 81C275 88 275 98 276 108" fill="none" stroke-width="3.6" stroke-linecap="round"/><path d="M279 81C275 88 275 98 276 108" fill="none" stroke="#8A2419" stroke-width="1.8" stroke-linecap="round"/>
<ellipse cx="283" cy="91" rx="2.4" ry="2.2" fill="#4A2A18" stroke="none"/><path d="M280 89.2h6" stroke-width="1.6"/><path d="M280.5 94.6q2.5 1.4 5 0" fill="none" stroke="#7E4E4A" stroke-width="1.2"/><path d="M279.5 84.5q3.5-2 7 0" fill="none" stroke-width="1.6"/><path d="M281 97.6q2.5 1 5-1" fill="none" stroke-width="1.4"/>
<path d="M262 96q-3 0-3 3v4q0 3 3 3h6v-10z" fill="#D4A07C" stroke-width="1.6"/></g>
<g class="pan-portap"><rect x="258" y="58" width="54" height="72" fill="#B79CFF"/><rect x="266" y="66" width="38" height="24" fill="#A386F5" stroke-width="1.4"/><path d="M285 70l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#FFD23F" stroke-width="1.4"/>
<g class="pan-pom"><rect x="286.4" y="93.3" width="17.6" height="6.4" rx="3.2" fill="#FFD23F" stroke-width="1.6"/><circle cx="304" cy="96.5" r="4.8" fill="#FFD23F" stroke-width="1.6"/></g></g>
<g class="pan-notes" fill="#FF4F9A" stroke="#1C2147" stroke-width="1.6" font-size="15" font-family="sans-serif" paint-order="stroke">${[[262, 58], [280, 52], [298, 58]].map(([x, y], i) => `<text x="${x}" y="${y}" style="animation-delay:${i * 0.4}s">${i % 2 ? '♫' : '♪'}</text>`).join('')}</g>
<g class="pan-bafarada"><path d="M318 40a12 12 0 1 0-12 12l-4 8 9-6a12 12 0 0 0 7-14z" fill="#FFFFFF"/><text class="pan-q" x="306" y="46" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="15" fill="#1C2147" stroke="none">?</text><text class="pan-x" x="306" y="46" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="15" fill="#FF4F9A" stroke="none">!</text></g>
<rect x="-2" y="-2" width="152" height="184" fill="#FFC48C"/><rect x="12" y="-10" width="94" height="92" fill="#F7B270" stroke-width="1.6"/><rect x="12" y="96" width="94" height="94" fill="#F7B270" stroke-width="1.6"/>
<rect x="150" y="-2" width="18" height="184" fill="#FFFFFF"/><rect x="168" y="-2" width="32" height="184" fill="#FFE9F3"/>
<rect x="106" y="112.5" width="30" height="7" rx="3.5" fill="#E7E9F2"/><circle cx="136" cy="116" r="6" fill="#E7E9F2"/><circle cx="136" cy="132" r="2.2" fill="#1C2147" stroke="none"/><path d="M134.8 133h2.4l1 5h-4.4z" fill="#1C2147" stroke="none"/>
<g class="pan-p" data-p="cartell" transform="translate(10 12)">${PAN_CARTELL}</g>
<g class="pan-p" data-p="cadenat"><rect class="pan-cos" x="151" y="50" width="16" height="36" rx="2" fill="#AEB7CC"/><rect class="pan-cos" x="112" y="60" width="54" height="14" rx="2" fill="#D7DCE8"/><rect x="155" y="64" width="8" height="6" fill="#1C2147" stroke="none"/>
<rect x="155" y="61" width="8" height="12" rx="3" fill="none" stroke-width="2.4"/><g transform="translate(159 66)"><g class="pan-tanca">${PAN_CANDAU}</g></g></g>
${c}
</g></svg>`;

// Phase 2 and the end: inside Clara's room. The light under the door shows who stands outside; the keyhole shows who looks in.
const PAN_HABITACIO = c => `<svg viewBox="0 0 360 180" class="pan-svg" aria-hidden="true">
<defs><clipPath id="pan-llum"><path d="M120 146H230V150L246 166H104L120 150Z"/></clipPath><clipPath id="pan-forat"><circle cx="60" cy="54" r="19"/><path d="M50 66H70L77 90H43Z"/></clipPath></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="180" fill="#FFE3F0" stroke="none"/>
<rect y="150" width="360" height="30" fill="#E0A96D"/><path d="M0 164H104M246 164H360M40 150V164M300 150V164M80 164V180M330 164V180" fill="none" stroke-width="1.4"/>
<ellipse cx="52" cy="58" rx="28" ry="34" fill="#FF8FC0"/><ellipse cx="52" cy="58" rx="21" ry="27" fill="#A6EBFF"/><path d="M40 44q4-9 12-11" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
<rect x="6" y="100" width="94" height="8" fill="#FFFFFF"/><path d="M14 108V150M92 108V150" stroke-width="3"/><rect x="30" y="108" width="46" height="13" fill="#FFD9EA"/><path d="M49 114.5h8" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="22" cy="99" rx="8" ry="2.5" fill="#E7E9F2"/><rect x="18" y="70" width="8" height="29" rx="4" fill="#B0306A"/><path d="M20 76v8" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
<rect x="58" y="90" width="14" height="10" rx="2" fill="#FFD23F"/><rect x="56" y="86" width="18" height="5" rx="2" fill="#FF4F9A"/><rect x="82" y="88" width="5" height="12" fill="#1C2147"/><path d="M82 88l2.5-5 2.5 5z" fill="#FF4F9A" stroke-width="1.2"/>
<circle cx="272" cy="22" r="2.4" fill="#1C2147"/><circle cx="259" cy="30" r="5.5" fill="#F6B26B"/><circle cx="285" cy="30" r="5.5" fill="#F6B26B"/>
<path d="M254 36Q272 22 290 36L296 86Q272 94 248 86Z" fill="#F6B26B"/><ellipse cx="272" cy="66" rx="12" ry="12" fill="#FFE7A0" stroke="none"/><circle cx="266" cy="38" r="1.6" fill="#1C2147" stroke="none"/><circle cx="278" cy="38" r="1.6" fill="#1C2147" stroke="none"/><path d="M271 41.5h2" stroke-width="1.4"/>
<rect x="306" y="92" width="60" height="30" fill="#B79CFF"/><rect x="298" y="118" width="66" height="32" fill="#FFFFFF"/><rect x="298" y="128" width="66" height="22" fill="#FF8FC0"/><path d="M298 128q30 6 66-2" fill="none" stroke-width="1.6"/>
<ellipse cx="330" cy="118" rx="22" ry="7" fill="#FFFFFF"/><path d="M314 117q-2-8 10-8 9-3 15 2 8 0 6 6z" fill="#FFFFFF" stroke-width="1.6"/><ellipse cx="327" cy="110.5" rx="8" ry="5" fill="#FFD23F" stroke-width="1.6"/><path d="M322.5 110.5h3M328.5 110.5h3" stroke-width="1.2"/>
<rect x="108" y="-2" width="134" height="152" fill="#FFFFFF"/>
<g class="pan-portad"><rect x="120" y="8" width="110" height="138" fill="#FFC48C"/><rect x="164" y="20" width="54" height="52" fill="#F7B270" stroke-width="1.6"/><rect x="164" y="84" width="54" height="52" fill="#F7B270" stroke-width="1.6"/>
<g class="pan-pomd"><rect x="134" y="89" width="26" height="6.5" rx="3.2" fill="#E7E9F2"/><circle cx="134" cy="92" r="5.5" fill="#E7E9F2"/></g><circle cx="134" cy="105" r="2.2" fill="#1C2147" stroke="none"/><path d="M132.8 106h2.4l1 5h-4.4z" fill="#1C2147" stroke="none"/></g>
<rect x="120" y="146" width="110" height="4" fill="#FFF3B8" stroke="none"/><path d="M120 150H230L246 166H104Z" fill="#FFF3B8" opacity=".75" stroke="none"/>
<g clip-path="url(#pan-llum)"><g class="pan-ombra">${[163, 181].map((x, i) => `<g class="pan-peu" style="animation-delay:${i * -0.17}s"><rect x="${x}" y="145" width="12" height="6" rx="3" fill="#1C2147" stroke="none"/><path d="M${x} 150h12l5 16h-20z" fill="#1C2147" opacity=".4" stroke="none"/></g>`).join('')}</g></g>
<g class="pan-p" data-p="cadena"><rect class="pan-cos" x="110" y="62" width="10" height="18" rx="2" fill="#AEB7CC"/><rect class="pan-cos" x="126" y="64" width="30" height="8" rx="2" fill="#D7DCE8"/><path d="M130 68H147" stroke-width="1.6"/>
<path class="pan-solta" d="M116 69q3 22 1 30" fill="none" stroke="#8A93AD" stroke-width="3" stroke-dasharray="3 1.6"/><g class="pan-tibant"><path d="M116 69H138" fill="none" stroke="#8A93AD" stroke-width="3" stroke-dasharray="3 1.6"/><circle cx="139" cy="68" r="3" fill="#FFD23F" stroke-width="1.4"/></g></g>
<g class="pan-p" data-p="forrellat"><rect class="pan-cos" x="110" y="34" width="10" height="20" rx="2" fill="#AEB7CC"/><rect x="111" y="41" width="8" height="6" fill="#1C2147" stroke="none"/>
<rect class="pan-cos" x="124" y="34" width="32" height="20" rx="2" fill="#D7DCE8"/><g class="pan-barra"><rect x="126" y="41" width="22" height="6" rx="2" fill="#E7E9F2" stroke-width="1.6"/><circle cx="140" cy="38" r="3" fill="#FFD23F" stroke-width="1.4"/></g></g>
${c}
<g class="pan-ull"><path d="M88 76L134 102L84 90Z" fill="#FFFFFF"/><circle cx="60" cy="60" r="36" fill="#1C2147" stroke-width="3"/>
<g clip-path="url(#pan-forat)"><rect x="24" y="24" width="72" height="72" fill="#D4A07C" stroke="none"/><path d="M42 40q18-10 36 0" fill="none" stroke="#4A2E1E" stroke-width="3" class="pan-cella"/>
<path d="M45 54Q60 41 75 54Q60 63 45 54Z" fill="#F2ECDD" stroke-width="1.6"/><g class="pan-nina"><circle cx="60" cy="53.5" r="6" fill="#6B3A1E" stroke="none"/><circle cx="60" cy="53.5" r="2.8" fill="#1C2147" stroke="none"/><circle cx="62.4" cy="51" r="1.6" fill="#FFFFFF" stroke="none"/></g>
<path d="M44 54Q60 40 76 54Q60 48.5 44 54Z" fill="#BC8762" stroke="none"/><path d="M44 54.5Q60 48 76 54.5" fill="none" stroke-width="2.4"/>
<path d="M47 63Q60 70 73 63" fill="none" stroke="#7E4E4A" stroke-width="2.4" opacity=".7"/>
<path d="M43 53Q60 38 77 53" fill="none" stroke-width="3"/></g>
<path d="M60 24a36 36 0 1 1-.1 0" fill="none" stroke="#FFFFFF" stroke-width="2.5"/><text class="pan-x" x="88" y="34" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="20" fill="#FFD23F" stroke="#1C2147" stroke-width="2" paint-order="stroke">!</text></g>
</g></svg>`;

// The keepsake in the album: the eyecatch card; its band carries the title, the engine's .ep line says the episode.
const PAN_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="La porta de la Clara amb cadenat, forrellat i un cartell, i l'ombra de la Paula a sota">
<defs><linearGradient id="pan-pic-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4F9A"/><stop offset=".6" stop-color="#FF8FC0"/><stop offset="1" stop-color="#FFE3F0"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#pan-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".45" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [300, 206, 300, 230], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,140 ${a},${b} ${c},${d}"/>`).join('')}</g>
<rect y="236" width="300" height="16" fill="#E0A96D"/>
<rect x="82" y="22" width="136" height="214" fill="#FFFFFF"/><rect x="96" y="34" width="110" height="198" fill="#FFC48C"/><rect x="132" y="112" width="62" height="50" fill="#F7B270" stroke-width="1.8"/><rect x="132" y="172" width="62" height="52" fill="#F7B270" stroke-width="1.8"/>
<rect x="96" y="232" width="110" height="4" fill="#FFF3B8" stroke="none"/><path d="M96 236H206L216 252H86Z" fill="#FFF3B8" opacity=".8" stroke="none"/>
${[140, 160].map(x => `<rect x="${x}" y="231" width="13" height="6" rx="3" fill="#1C2147" stroke="none"/><path d="M${x} 236h13l4 16h-21z" fill="#1C2147" opacity=".4" stroke="none"/>`).join('')}
<g transform="translate(103 50) scale(1.03)">${PAN_CARTELL}</g>
<rect x="84" y="104" width="12" height="22" rx="2" fill="#AEB7CC"/><rect x="100" y="104" width="34" height="22" rx="2" fill="#D7DCE8"/><rect x="86" y="112" width="30" height="7" rx="2" fill="#E7E9F2" stroke-width="1.8"/><circle cx="108" cy="108.5" r="3.4" fill="#FFD23F" stroke-width="1.6"/>
<rect x="84" y="136" width="12" height="20" rx="2" fill="#AEB7CC"/><rect x="100" y="138" width="30" height="9" rx="2" fill="#D7DCE8"/><path d="M90 143H112" stroke="#8A93AD" stroke-width="3.4" stroke-dasharray="3.4 1.8"/><circle cx="113" cy="142.5" r="3.4" fill="#FFD23F" stroke-width="1.6"/>
<rect x="84" y="164" width="16" height="36" rx="2" fill="#AEB7CC"/><rect x="100" y="174" width="26" height="14" rx="2" fill="#D7DCE8"/><rect x="88" y="175" width="8" height="12" rx="3" fill="none" stroke-width="2.6"/>
<g transform="translate(92 180) scale(1.45)">${PAN_CANDAU}</g>
<rect x="104" y="206" width="26" height="7" rx="3.5" fill="#E7E9F2"/><circle cx="104" cy="209.5" r="5.5" fill="#E7E9F2"/>
<g fill="#FFD23F" stroke-width="2"><path d="M246 70l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M46 92l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/><path d="M250 176l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">${T.pany.title}</text>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three catches, 2 after six.
const PAN = {
  cargol: [1500, 1300, 1100],                          // ms of holding per screw
  calma: [[1300, 3000], [1800, 3600], [2300, 4200]],   // ms of quiet before Paula stirs
  ve: 750,                                             // ms from her first sign (the music stops, the steps come) to the sure one
  avis: [750, 1050, 1400],                             // ms from the sure sign (the handle turns, the shadow stops) to her look
  fals: [0.35, 0.22, 0.12],                            // chance she stirs and does not come: she changes the song, or walks past to the bathroom
  mira: [1700, 1400, 1100],                            // ms she looks
  desfa: [4, 3, 0],                                    // screws she takes back: more than a nonstop hold gains per look, so ignoring her loses ground
  gracia: 170                                          // ms to let go once she looks
};
// Paula's music through her door, muffled: two songs, for when she changes it.
const PAN_TUNES = [[659, 784, 880, 784, 659, 587, 523, 587], [523, 523, 784, 784, 880, 880, 784, 0]];

JOCS.pany = {
  pic: PAN_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-pany" data-fase="0" data-nivell="0" data-paula="fora"><div class="pan-stage" role="img" aria-label="${t.aria}"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="pan-panel"></div></div>`;
    const root = $('.j-pany', el), stage = $('.pan-stage', root), panel = $('.pan-panel', root), vn = $('.vn', root);
    const timers = new Set();
    let alive = true, who = '', llegida = 0, espera = null, espai = false;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    const rand = ([a, b]) => a + Math.random() * (b - a);
    // Who speaks, and with which of their badges: say(line, 'clara', 'clara-gafas').
    const say = (s, w = 'clara', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t.noms[w]; }
      $('.vn-text', root).textContent = s;
      stop(espera); llegida = performance.now() + 1000 + 40 * s.length;
    };
    // A line of the action (a piece done, Paula's look) never replaces one she has not had time to read: it waits its turn (hold) or is dropped.
    const reac = (hold, ...a) => {
      const ms = llegida - performance.now();
      if (ms <= 0) return say(...a);
      if (hold) { stop(espera); espera = later(() => say(...a), ms); }
    };
    // A story line: it stays until she presses "Següent".
    const conta = (...a) => { say(...a); return seguent(vn); };
    const nap = ms => new Promise(r => later(r, ms));
    // The card between phases. Its button is also the tap that lets sound play on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="pan-carta"><p class="pan-carta-n">${t.fase.replace('{n}', n)}</p><p class="pan-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.pan-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.pan-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    const flash = s => {
      $('.pan-avis', stage)?.remove();
      stage.insertAdjacentHTML('beforeend', `<p class="pan-avis">${s}</p>`);
      const a = $('.pan-avis', stage);
      later(() => a.remove(), 1300);
    };

    // fets: screws in so far in this phase; prog: how far the next one is (0 to 1).
    let fase = 0, peces = [], fins = [], total = 0, fets = 0, prog = 0, estat = 'fora', premut = false, fiable = true;
    let pt = null, tick = null, musica = null, passos = null, t0 = 0, last = 0, rr = 0, clic = 0, nota = 0, tune = 0, boto = null;
    const llocs = () => peces.flatMap(p => PAN_PECES[p]);

    const etiqueta = () => {
      if (!boto) return;
      $('.pan-etiq', boto).textContent = estat === 'mira' || estat === 'enxampa' ? t.quieta : estat === 'atura' && lvl() === 2 ? t.compte : t.cargola;
    };
    const posa = s => { estat = s; root.dataset.paula = s; etiqueta(); };
    const draw = () => {
      $$('.pan-cargol', stage).forEach(g => {
        const i = +g.dataset.i, p = i < fets ? 1 : i === fets ? prog : 0;
        $('.pan-cap', g).setAttribute('transform', `rotate(${Math.round(p * 540)}) scale(${p ? 0.55 + 0.45 * p : 0})`);
      });
      peces.forEach((p, k) => {
        const a = k ? fins[k - 1] : 0, e = fets >= fins[k] ? 2 : fets >= a ? 1 : 0;
        $$(`.pan-p[data-p="${p}"]`, stage).forEach(g => g.dataset.estat = e);
        $(`.pan-peca[data-k="${k}"]`, panel)?.classList.toggle('pan-feta', e === 2);
      });
      $$('.pan-punts i', panel).forEach((d, i) => { d.classList.toggle('pan-ok', i < fets); d.style.setProperty('--p', i === fets ? prog : 0); });
      const tv = $('.pan-tornavis', stage), l = llocs()[fets];
      if (tv) { tv.setAttribute('visibility', l && tick ? 'visible' : 'hidden'); if (l) tv.setAttribute('transform', `translate(${l[0]} ${l[1]})`); }
    };

    /* Sound. */
    const musicaOn = () => { root.classList.add('pan-musica'); musica ??= every(() => { const f = PAN_TUNES[tune][nota++ % 8]; if (f) tone(f, 0.16, 'triangle', 0, 0.05); if (nota % 4 === 1) tone(110, 0.12, 'sine', 0, 0.14); }, 220); };
    const musicaOff = () => { root.classList.remove('pan-musica'); stop(musica); musica = null; };
    const pas = () => { tone(85, 0.1, 'sine', 0, 0.35); hiss(0.04, 0.05, 500); };
    const passosOn = () => { if (!passos) { pas(); passos = every(pas, 340); } };
    const passosOff = () => { stop(passos); passos = null; };

    /* Paula: quiet, a first sign that may come to nothing, a sure sign, the look. */
    function calma() {
      posa('calma'); passosOff();
      if (fase === 1) musicaOn();
      pt = later(remena, rand(PAN.calma[lvl()]));
    }
    // The first stir of a phase is always real, and never two fakes in a row: free streaks would let a nonstop hold win.
    function remena() {
      const fals = !fiable && Math.random() < PAN.fals[lvl()];
      fiable = fals; posa('remena');
      if (fase === 1) musicaOff(); else passosOn();
      pt = later(fals ? passa : atura, PAN.ve);
    }
    // She only changed the song, or she walks on past the door.
    function passa() {
      posa('passa');
      if (fase === 1) { tune = 1 - tune; nota = 0; musicaOn(); pt = later(calma, 300); }
      else pt = later(calma, 750);
    }
    function atura() {
      posa('atura');
      if (fase === 1) { tone(520, 0.3, 'sawtooth', 0, 0.03, 760); later(sfx.clack, 260); } else passosOff();
      pt = later(mira, PAN.avis[lvl()]);
    }
    function mira() {
      posa('mira'); t0 = Date.now();
      tone(988, 0.07, 'square', 0, 0.05); tone(1480, 0.2, 'square', 0.07, 0.05);
      pt = later(marxa, PAN.mira[lvl()]);
    }
    function marxa() {
      if (estat === 'mira' && Math.random() < 0.6) reac(false, pick(t.res[fase - 1]), 'paula');
      posa('marxa');
      if (fase === 1) sfx.clack(); else passosOn();
      pt = later(calma, 700);
    }
    function enxampa() {
      stop(pt); posa('enxampa'); fail();
      const n = Math.min(fets, PAN.desfa[lvl()]);
      // The screws she takes fly off: a copy of each head flies while the drawing forgets the screw.
      $$('.pan-cargol', stage).filter(g => +g.dataset.i >= fets - n && +g.dataset.i < fets).forEach(g => {
        const c = $('.pan-vola', g).cloneNode(true); c.classList.add('pan-salta'); g.append(c); later(() => c.remove(), 560);
      });
      fets -= n; prog = 0; draw();
      snd('relliscada'); if (n) tone(1200, 0.3, 'sine', 0.05, 0.06, 300);
      reac(true, n ? pick(t.enxampa) : t.perdona, 'paula');
      flash(n ? t.treu[n > 1 ? 1 : 0].replace('{n}', n) : '!');
      pt = later(marxa, 1900);
    }

    /* Clara: hold to screw. */
    const prem = on => {
      on = on && !!tick;
      if (premut === on) return;
      premut = on; rr = 0; root.classList.toggle('pan-premut', on); boto?.setAttribute('aria-pressed', String(on));
    };
    function update() {
      const ara = Date.now(), dt = Math.min(100, ara - last);
      last = ara;
      if (!premut) return;
      if (estat === 'mira') { if (ara - t0 > PAN.gracia) enxampa(); return; }
      if (estat === 'enxampa') return;
      prog += dt / PAN.cargol[lvl()];
      if ((rr += dt) >= 110) { rr = 0; tone(1800 + (clic++ % 2) * 350, 0.022, 'square', 0, 0.03); }
      if (prog >= 1) cargol(); else draw();
    }
    function cargol() {
      prog = 0; fets++;
      tone(2093, 0.09, 'triangle', 0, 0.09); tone(2637, 0.12, 'triangle', 0.05, 0.06);
      const k = fins.indexOf(fets);
      if (k >= 0) {
        // The last piece's line belongs to the scene that follows: acaba() says it.
        if (fets < total) reac(true, t.fet[peces[k]]);
        sfx.clack(); tone(160, 0.12, 'square', 0, 0.08);
        [784, 988, 1319].forEach((f, i) => tone(f, 0.18, 'triangle', 0.1 + i * 0.08, 0.1));
      }
      draw();
      if (fets >= total) acaba();
    }

    function munta(f) {
      fase = f; root.dataset.fase = f;
      peces = PAN_FASES[f - 1];
      let n = 0; fins = peces.map(p => n += PAN_PECES[p].length);
      total = n; fets = 0; prog = 0; fiable = true;
      stage.innerHTML = (f === 1 ? PAN_PASSADIS : PAN_HABITACIO)(panCargols(peces));
      panel.innerHTML = `<ol class="pan-peces">${peces.map((p, k) => `<li class="pan-peca" data-k="${k}"><b>${t.peces[p]}</b><span class="pan-punts">${PAN_PECES[p].map(() => '<i></i>').join('')}</span></li>`).join('')}</ol>
        <button type="button" class="pan-boto" aria-pressed="false" disabled><svg viewBox="-4 -4 36 36" aria-hidden="true"><g stroke="#1C2147" stroke-width="1.6" stroke-linejoin="round">${PAN_TV.replace(' visibility="hidden"', '')}</g></svg><b class="pan-etiq">${t.cargola}</b><kbd>${t.tecla}</kbd></button>`;
      boto = $('.pan-boto', panel);
      boto.onpointerdown = e => { if (boto.disabled) return; e.preventDefault(); try { boto.setPointerCapture(e.pointerId); } catch { /* a synthetic pointer */ } prem(true); };
      boto.onpointerup = boto.onpointercancel = boto.onlostpointercapture = () => prem(false);
      boto.oncontextmenu = e => e.preventDefault();
      posa('fora'); draw();
    }
    function comenca() {
      boto.disabled = false; boto.focus({ preventScroll: true });
      last = Date.now(); tick = every(update, 50);
      draw(); calma();
    }
    async function acaba() {
      stop(pt); stop(tick); tick = null; prem(false); musicaOff(); passosOff();
      posa('fet'); boto.disabled = true; draw();
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.3 + i * 0.12, 0.14));
      // The bolt is on: the game is won and saved, whatever she does during the scene that follows.
      if (fase === 2) api.guanyat();
      // The last piece's line comes once the line on screen has been read, and waits for her.
      stop(espera); await nap(Math.max(0, llegida - performance.now()));
      const pitjat = conta(t.fet[peces.at(-1)]);
      // Space may still be down from the last screw: letting it go must not press the pill it would find under its focus.
      if (espai) document.activeElement.blur();
      await pitjat;
      if (fase === 2) return final();
      primerPla('clara-gafas', t.migPla);
      await conta(t.mig, 'clara', 'clara-gafas');
      // The rule of the room waits for the card's button, and the button starts the phase.
      munta(2); say(t.habitacio); card(2, comenca);
    }

    // Paula comes to the door, tries it, knocks, and goes; then Adrià knocks too. Every line waits for her "Següent";
    // the steps and the knocks play between lines, and each knock's flash is gone before the next line brings its close-up.
    async function final() {
      root.dataset.fase = 3; posa('remena'); passosOn();
      const tocs = () => { snd('pany-cop'); flash(t.toc); };
      // A line of the end, with its close-up if it has one.
      const diu = ([s, w, cara, pp]) => { if (pp) primerPla(cara, pp); return conta(s, w, cara); };
      await nap(700); passosOff(); posa('atura');
      await nap(500); root.classList.add('pan-sacseja'); for (let i = 0; i < 6; i++) tone(260 + Math.random() * 120, 0.05, 'square', i * 0.13, 0.05);
      await diu(t.final[0]);
      root.classList.remove('pan-sacseja'); tocs();
      await nap(1400); await diu(t.final[1]);
      await diu(t.final[2]);
      posa('marxa'); passosOn();
      await nap(700); passosOff(); posa('fora'); snd('pany-tanca', 0.5, 1.1);
      await nap(1300); tocs();
      await nap(1400); await diu(t.final[3]);
      sfx.fanfare(); await diu(t.final[4]);
      api.win();
    }

    // Space holds the screwdriver while a phase is on; between phases it presses the focused button as usual.
    const tecla = on => e => {
      if (e.key === ' ') espai = on;
      if (e.key !== ' ' || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea') || !tick) return;
      e.preventDefault();
      if (!e.repeat) prem(on);
    };
    const avall = tecla(true), amunt = tecla(false), solta = () => { espai = false; prem(false); };
    document.addEventListener('keydown', avall); document.addEventListener('keyup', amunt);
    document.addEventListener('visibilitychange', solta); addEventListener('blur', solta);

    // The close-ups' badges, fetched now so their faces are there the moment they cross the screen.
    document.createElement('div').innerHTML = ['clara-gafas', 'paula', 'adria'].map(face).join('');
    lvl(); munta(1);
    // The two opening lines wait for "Següent"; the rule of the phase waits for the card's button, and the button starts the phase.
    conta(t.prou).then(() => conta(t.compra, 'adria')).then(() => { say(t.passadis); card(1, comenca); });
    return () => {
      alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); });
      document.removeEventListener('keydown', avall); document.removeEventListener('keyup', amunt);
      document.removeEventListener('visibilitychange', solta); removeEventListener('blur', solta);
    };
  }
};
