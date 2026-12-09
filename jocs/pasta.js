// Day 20: the pasta restaurant where Adrià took about 80,000 photos of Clara. Clara plays Adrià with his phone.
// Three phases: frame Clara and the plate, wait for the clear moment, then catch the pose he asks for. The waiter waits with the plates.
// The engine (app.js) provides T, JOCS, $, $$, pick, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent.

T.pasta = {
  title: 'Vuitanta mil fotos',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: "Ets l'Adrià amb el mòbil: fes la foto perfecta de la Clara amb la pasta abans que el cambrer perdi la paciència.",
  hints: [
    'Dispara quan tot sigui verd. Ara el mòbil tremola menys.',
    'Ara el mòbil ja no es mou, i el botó es posa groc quan és el moment.'
  ],
  peu: 'Vuitanta mil fotos amb la pasta davant. Encara estic triant la bona.',
  aria: "El restaurant vist pel mòbil de l'Adrià: la Clara al sofà de cuir i el plat de pasta a taula.",
  fase: 'Fase {n} de 3',
  fases: ["L'enquadrament", 'El moment', 'La pose'],
  // The button that starts each phase.
  som: ['Treu el mòbil', 'Una més', "L'última, de veritat"],
  adria: 'Adrià',
  clara: 'Clara',
  cambrer: 'Cambrer',
  paciencia: 'Paciència del cambrer',
  bones: 'Bones: {n} de 2',
  bonesEt: 'Bones',
  fotos: 'fotos',
  dispara: 'Dispara',
  espai: 'Espai',
  esquerra: "Mou el mòbil a l'esquerra",
  dreta: 'Mou el mòbil a la dreta',
  xips: { marc: 'Enquadrament', ulls: 'Ulls', llum: 'Llum', ningu: 'Ningú', pose: 'Pose' },
  vull: 'Pose',
  poses: { barbeta: 'Mà a la barbeta', pau: 'La V', mans: 'Mans al sofà' },

  // Each phase, before its card.
  p1: 'Clara, no et moguis. Tu i el plat, tots dos dins la foto.',
  p2: 'Ara la bona: ulls oberts, bona llum i que no passi ningú pel mig.',
  p3: 'Última sèrie: et dic una pose i, quan la facis, disparo.',
  porta: 'Perdoni, porto la resta de plats. Els deixo a taula?',
  moment: 'Un moment! Una foto i ja.',
  demana: 'Ara: {p}!',
  altra: 'Perfecta. I ara: {p}!',
  refreda: ['Adrià, que es refreda.', 'Jo vaig menjant, eh.'],

  // What the photo gets stamped with.
  segell: { ok: 'Perfecta', marcClara: 'La Clara no surt', marcPlat: 'El plat no surt', ulls: 'Ulls tancats', llum: 'Sense llum', ningu: 'Algú pel mig', pose: 'No és la pose' },
  bona: ['Perfecta. Una més, per si de cas.', 'Aquesta és bona. Però en faig una altra.', "Preciosa. Ara una altra d'igual, per comparar."],
  mal: {
    marc: ['No hi surt tot. La Clara i el plat, dins la foto.', 'Tallada. Aquesta no compta. Bé, la guardo.'],
    ulls: ['Ha parpellejat. Normal: porto vint minuts disparant.', 'Ulls tancats. Una altra.'],
    llum: ['El tub de llum fa pampallugues. Espera que torni.', 'Fosca. La guardo igualment, per si de cas.'],
    ningu: ["Algú s'ha posat pel mig. Espera que passi.", 'Hi surt mitja persona. Una altra.'],
    pose: ['Aquesta no és la pose que he dit.', 'Espera que faci la pose que toca.']
  },
  // The waiter, as his patience runs out.
  ehem: ['Ehem. Que els plats pesen, eh.', 'Senyor, la pasta es refreda.'],
  marxa: "Me'ls emporto a escalfar. Quan acabi, m'avisa.",
  torna: 'Plats calents un altre cop. Ara sí, eh?',

  // The end: a burst up to eighty thousand, and the waiter can at last put the plates down.
  rafega: 'Perfecta. I ara una ràfega, per si de cas.',
  triar: 'Vuitanta mil. Ara només falta triar la bona.',
  profit: 'Per fi. Bon profit… i sort amb la tria.',
  menjar: 'Vuitanta mil fotos, Adrià. Ja podem menjar?',
  fi: "Fi de l'episodi",
  // The anime close-ups: a short shout over the line the talk box already says.
  pp: { altra: 'Una altra?!', marxa: "Me'ls emporto!", perFi: 'Per fi!', menjar: 'Ja podem menjar?' }
};

Object.assign(SONS, { 'pasta-plats': [1, 0.7], 'pasta-timbre': [1, 0.8] });

/* ---------- the drawings ---------- */
// A limb is one round line drawn twice: navy underneath, colour on top.
const PASTA_BRAC = (d, c = '#FFE1CF', w = 7.5) => `<path d="${d}" fill="none" stroke="#1C2147" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w - 3.3}" stroke-linecap="round" stroke-linejoin="round"/>`;
const PASTA_CARA = 'M-17 -92Q-17 -72 0 -67Q17 -72 17 -92Q17 -105 0 -105Q-17 -105 -17 -92Z';
// Her arms for each pose. "menja" is the one she does on her own: the pasta is getting cold.
const PASTA_BRACOS = {
  mans: PASTA_BRAC('M-18 -57Q-26 -34 -29 -8') + PASTA_BRAC('M18 -57Q26 -34 29 -8'),
  barbeta: PASTA_BRAC('M18 -57Q25 -38 9 -28') + PASTA_BRAC('M-18 -57L-23 -34L-7 -67'),
  pau: PASTA_BRAC('M-18 -57Q-25 -38 -9 -28') + PASTA_BRAC('M18 -57L31 -62L25 -84') + PASTA_BRAC('M23 -87L20 -97', '#FFE1CF', 5) + PASTA_BRAC('M27 -87L31 -96', '#FFE1CF', 5),
  menja: PASTA_BRAC('M18 -57Q25 -38 9 -28') + PASTA_BRAC('M-18 -57L-23 -36L-9 -66') + '<path d="M-9 -66L-1 -73" stroke="#9AA0B8" stroke-width="2.2"/><path d="M-2 -72q-2 5 1 9q-2 4 0 8" fill="none" stroke="#F5C451" stroke-width="2"/><ellipse cx="0" cy="-72" rx="2.4" ry="2.8" fill="#C2405A" stroke-width="1.2"/>'
};
// Clara on the banquette, from the front, as in the restaurant: hair pulled back, white lace top and long white skirt.
// The origin is her hips on the seat. `poses` are the arm sets drawn; `parpella` adds the closed eyes the game swaps in.
const PASTA_CLARA = (poses, parpella) => `<g class="pas-clara">
<circle cx="0" cy="-106" r="8" fill="#6E3B22"/><ellipse cx="0" cy="-90" rx="19.5" ry="17.5" fill="#6E3B22"/>
<path d="M-4.5 -71V-61H4.5V-71" fill="#FFE1CF"/>
<path d="M-19 -54Q-19 -62 -7 -63H7Q19 -62 19 -54L17 -45H-17Z" fill="#FFE1CF"/>
<path d="M-22 4Q-25 24 -24 40H24Q25 24 22 4Z" fill="#FFFFFF"/>
<path d="M-21 10Q-23 26 -22 39H-14Q-15 26 -14 10Z" fill="#EDE4F2" stroke="none"/>
<path d="M0 10V38M-24 30Q0 34 24 30" fill="none" stroke-width="1.2" opacity=".5"/>
<ellipse cx="-9" cy="42" rx="6.5" ry="3" fill="#5B4636"/><ellipse cx="9" cy="42" rx="6.5" ry="3" fill="#5B4636"/>
<path d="M-15 -28Q-21 -16 -24 -4Q-26 3 -23 6Q0 11 23 6Q26 3 24 -4Q21 -16 15 -28Z" fill="#FFFFFF"/>
<path d="M-4 -66L-15 -53Q-17 -40 -15 -28H15Q17 -40 15 -53L4 -66Q0 -55 -4 -66Z" fill="#FFF4DF"/>
<path d="M-15 -28q2.5 3 5 0q2.5 3 5 0q2.5 3 5 0q2.5 3 5 0q2.5 3 5 0q2.5 3 5 0" fill="none" stroke-width="1"/>
<path d="M-6 -64Q0 -47 6 -64" fill="none" stroke="#E7B53C" stroke-width="1.3"/><circle cx="0" cy="-55.5" r="1.8" fill="#E7B53C" stroke-width="1"/>
<path d="${PASTA_CARA}" fill="#FFE1CF"/>
<g class="pas-ull-obert"><ellipse cx="-6.5" cy="-85" rx="2.6" ry="3.6" fill="#3A2416" stroke="none"/><ellipse cx="6.5" cy="-85" rx="2.6" ry="3.6" fill="#3A2416" stroke="none"/><circle cx="-5.6" cy="-86.4" r="1" fill="#FFFFFF" stroke="none"/><circle cx="7.4" cy="-86.4" r="1" fill="#FFFFFF" stroke="none"/><path d="M-10.5 -88.5Q-6.5 -91 -2.5 -88.8M2.5 -88.8Q6.5 -91 10.5 -88.5" fill="none" stroke-width="1.6" stroke-linecap="round"/></g>
${parpella ? '<path class="pas-ull-tancat" d="M-10 -85Q-6.5 -82 -3 -85M3 -85Q6.5 -82 10 -85" fill="none" stroke-width="1.6" stroke-linecap="round"/>' : ''}
<path d="M-10 -93q3.5 -2 7 -.5M3 -93.5q3.5 -1.5 7 .5" fill="none" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="-10.5" cy="-78" rx="3" ry="1.6" fill="#FF9DB8" opacity=".75" stroke="none"/><ellipse cx="10.5" cy="-78" rx="3" ry="1.6" fill="#FF9DB8" opacity=".75" stroke="none"/>
<path d="M0 -81l-.8 2" fill="none" stroke-width="1"/><path class="pas-boca" d="M-3.5 -75Q0 -72 3.5 -75" fill="none" stroke-width="1.5" stroke-linecap="round"/>
<path d="M-17.5 -88C-18 -102 -9 -106 0 -106C9 -106 18 -102 17.5 -88C15 -96 8 -99 1 -97L0 -99L-1 -97C-8 -99 -15 -96 -17.5 -88Z" fill="#6E3B22"/>
<path d="M-6 -102q4 -2 9 -1" fill="none" stroke="#9A5B3A" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="-17" cy="-77" r="2.2" fill="#E7B53C" stroke-width="1"/><circle cx="17" cy="-77" r="2.2" fill="#E7B53C" stroke-width="1"/>
${poses.map(p => `<g class="pas-b pas-b-${p}">${PASTA_BRACOS[p]}</g>`).join('')}
</g>`;
// The round metal table with her plate: carbonara with a yolk that is too lazy to open its eyes, and its steam.
const PASTA_TAULA = `<g class="pas-taula">
<rect x="-3" y="5" width="6" height="58" fill="#C5C2D0"/><ellipse cx="0" cy="63" rx="16" ry="4" fill="#B5B2C4"/>
<ellipse cx="0" cy="0" rx="46" ry="8" fill="#E4E2EA"/><ellipse cx="-3" cy="-1.5" rx="36" ry="5" fill="#F2F1F7" stroke="none"/><g transform="scale(1.25)">
<ellipse cx="-4" cy="-4" rx="20" ry="6" fill="#FFFFFF"/><ellipse cx="-4" cy="-4.5" rx="13" ry="3.6" fill="#F4F1EA" stroke-width="1"/>
<path d="M-17 -5Q-15 -17 -4 -16Q8 -17 9 -5Z" fill="#F5C451"/>
<path d="M-13 -8q4 -5 8 -1q4 -5 8 0M-11 -12q3 -3 6 0q3 -3 6 0" fill="none" stroke="#D99A2E" stroke-width="1"/>
<ellipse cx="-4" cy="-15.5" rx="5" ry="3.6" fill="#FFAD1F" stroke-width="1.4"/><path d="M-6.6 -15.6h1.8M-3.2 -15.6h1.8" stroke-width=".9"/>
<path d="M4 -10l4 -3l1 4z" fill="#4FAE5C" stroke-width="1"/>
<g class="pas-vapor" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".9"><path d="M-10 -22q-3 -4 0 -8t0 -8"/><path d="M-3 -24q-3 -4 0 -8t0 -8"/><path d="M4 -22q-3 -4 0 -8t0 -8"/></g>
<path d="M22 -9h7l-1 -8h-5z" fill="#FFE3F0" stroke-width="1.2"/><path d="M25.5 -9v7M22.5 -2h6" stroke-width="1.2"/>
</g><path d="M-38 -2l10 -3M-36 0l10 -3" stroke="#9AA0B8" stroke-width="1.6"/>
</g>`;
const PASTA_TAMBORET = `<g><rect x="-18" y="0" width="36" height="44" fill="#D9431F"/><path d="M-6 0V44M6 0V44" stroke="#B8321C" stroke-width="2"/><ellipse cx="0" cy="0" rx="18" ry="5.5" fill="#F0613B"/><rect x="-12" y="18" width="24" height="5" fill="#B8321C" stroke="none"/></g>`;
// A wall lamp: a white tube with its warm halo. The one right behind her is the one that flickers.
const PASTA_LLUM = (x, mal) => `<g${mal ? ' class="pas-tub"' : ''}><rect class="pas-halo" x="${x - 26}" y="8" width="52" height="96" fill="url(#pas-halo)" stroke="none"/><rect class="pas-tub-cos" x="${x - 4}" y="22" width="8" height="64" rx="4" fill="#FFF6D8" stroke-width="2"/></g>`;
// Who walks past: a waiter with a tray, or a girl in a hamster-hood blanket with her console.
const PASTA_PASSA = {
  cambrer: `<g>${PASTA_BRAC('M-6 -62L-9 -4', '#2B2E44', 12)}${PASTA_BRAC('M6 -62L9 -4', '#2B2E44', 12)}
<ellipse cx="-9" cy="-1" rx="8" ry="4" fill="#1C2147"/><ellipse cx="12" cy="-1" rx="8" ry="4" fill="#1C2147"/>
<path d="M-17 -118Q-19 -126 -6 -128H6Q19 -126 17 -118L16 -60H-16Z" fill="#FFFFFF"/>
<path d="M-17 -118L-16 -60H-4L-3 -112ZM17 -118L16 -60H4L3 -112Z" fill="#2B2E44"/><path d="M-17 -66H17L19 -24H-19Z" fill="#2B2E44"/>
<path d="M-5 -126L0 -123L5 -126V-120L0 -123L-5 -120Z" fill="#FF4F9A" stroke-width="1.4"/>
${PASTA_BRAC('M-14 -118L-18 -92L-14 -70', '#FFFFFF', 9)}${PASTA_BRAC('M14 -118L28 -112L30 -134', '#FFFFFF', 9)}
<ellipse cx="30" cy="-138" rx="22" ry="3.5" fill="#D7DAE6"/>
<path d="M18 -152h7l-1 7h-5zM34 -152h7l-1 7h-5z" fill="#FF7A9A" stroke-width="1.4"/><path d="M21.5 -145v6M37.5 -145v6" stroke-width="1.4"/>
<circle cx="0" cy="-143" r="15" fill="#FFE1CF"/><path d="M-15 -144Q-14 -160 0 -160Q14 -160 15 -144Q8 -152 -2 -150Q-10 -150 -15 -144Z" fill="#1C2147"/>
<circle cx="5" cy="-143" r="1.6" fill="#1C2147" stroke="none"/><circle cx="11" cy="-143" r="1.6" fill="#1C2147" stroke="none"/><path d="M4 -136q4 -2 8 0" fill="none" stroke-width="1.6"/></g>`,
  hamster: `<g>${PASTA_BRAC('M-8 -18L-9 -3')}${PASTA_BRAC('M8 -18L9 -3')}<ellipse cx="-10" cy="-1" rx="7" ry="3.5" fill="#FFD23F"/><ellipse cx="10" cy="-1" rx="7" ry="3.5" fill="#FFD23F"/>
<path d="M-30 -14Q-34 -70 -24 -104Q0 -120 24 -104Q34 -70 30 -14Q0 -6 -30 -14Z" fill="#F7A13E"/><ellipse cx="0" cy="-54" rx="17" ry="28" fill="#FFE3B5" stroke="none"/>
<circle cx="-19" cy="-136" r="8" fill="#F7A13E"/><circle cx="19" cy="-136" r="8" fill="#F7A13E"/><circle cx="-19" cy="-136" r="4" fill="#FFB3C7" stroke="none"/><circle cx="19" cy="-136" r="4" fill="#FFB3C7" stroke="none"/>
<circle cx="0" cy="-116" r="26" fill="#F7A13E"/><circle cx="2" cy="-111" r="18" fill="#FFE3B5"/><circle cx="2" cy="-109" r="14.5" fill="#FFE1CF"/>
<path d="M-12 -112Q2 -128 16 -112Q10 -119 2 -117Q-6 -119 -12 -112Z" fill="#F4D77A"/>
<circle cx="-3" cy="-107" r="2.2" fill="#1C2147" stroke="none"/><circle cx="8" cy="-107" r="2.2" fill="#1C2147" stroke="none"/><path d="M0 -100q1.5 1.5 3 0q1.5 1.5 3 0" fill="none" stroke-width="1.2"/>
<rect x="-12" y="-82" width="26" height="12" rx="3" fill="#FF4F9A"/><rect x="-3" y="-80" width="8" height="8" fill="#A6EBFF" stroke-width="1"/><circle cx="-14" cy="-76" r="3.5" fill="#FFE1CF" stroke-width="1.4"/><circle cx="16" cy="-76" r="3.5" fill="#FFE1CF" stroke-width="1.4"/></g>`
};
// The restaurant, 600 wide; the phone shows 360 of it. Copper wall, padded ceiling, tube lamps, the long leather banquette, red stools.
const PASTA_ESCENA = `<svg class="pas-svg" viewBox="0 0 360 200" data-pose="mans" data-ulls="1" data-llum="1" aria-hidden="true">
<defs><linearGradient id="pas-paret" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B98A"/><stop offset="1" stop-color="#DB8752"/></linearGradient>
<radialGradient id="pas-halo"><stop offset="0" stop-color="#FFF1C2" stop-opacity=".95"/><stop offset=".55" stop-color="#FFD59A" stop-opacity=".45"/><stop offset="1" stop-color="#FFC98A" stop-opacity="0"/></radialGradient>
<linearGradient id="pas-cuir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3DFCF"/><stop offset=".45" stop-color="#D9BBA5"/><stop offset="1" stop-color="#B9927B"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">
<g class="pas-mon" transform="translate(-120 0)">
<rect width="600" height="200" fill="url(#pas-paret)" stroke="none"/>
<rect y="-2" width="600" height="18" fill="#E7C2A2"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 40 - 8}" y="-8" width="38" height="20" rx="8" fill="#F4D6BC" stroke-width="1.6"/>`).join('')}
<rect x="78" y="30" width="44" height="152" fill="#D27C4B"/><circle cx="114" cy="110" r="2" fill="#FFE7A0" stroke-width="1"/>
${[30, 150, 225, 300, 460, 540].map(x => PASTA_LLUM(x)).join('')}${PASTA_LLUM(378, true)}
<rect y="182" width="600" height="18" fill="#9A6450" stroke="none"/><path d="M0 182H600" stroke-width="2"/>
<path d="M150 140V104Q150 90 166 90H604V140Z" fill="url(#pas-cuir)"/><path d="M156 114H604" stroke-width="1.2" opacity=".45"/>
<rect x="144" y="150" width="460" height="33" fill="#C9A68F"/>
<rect x="144" y="133" width="460" height="19" rx="7" fill="#E6CDB9"/><path d="M152 138H604" stroke="#FFFFFF" stroke-width="2" opacity=".6"/>
<g transform="translate(340 140)">${PASTA_CLARA(['mans', 'barbeta', 'pau', 'menja'], true)}</g><g transform="translate(262 119)">${PASTA_TAULA}</g>
<g transform="translate(108 166)">${PASTA_TAMBORET}</g><g transform="translate(182 174)">${PASTA_TAMBORET}</g>
<g class="pas-passa"></g>
</g>
<rect class="pas-fosc" width="360" height="200" fill="#1C2147" stroke="none"/>
</g></svg>`;
// The waiter's face, for the talk box and the patience meter. Three moods: calm, sweating, fuming.
const PASTA_HUMORS = [
  '<g class="pas-h0"><path d="M24 30h5M35 30h5"/><path d="M29 44h6"/></g>',
  '<g class="pas-h1"><path d="M23 27l5 1.5M41 27l-5 1.5"/><circle cx="26" cy="31" r="1.5" fill="#1C2147" stroke="none"/><circle cx="38" cy="31" r="1.5" fill="#1C2147" stroke="none"/><path d="M28 45q4 -2.5 8 0" fill="none"/><path d="M49 20q3.5 5 0 7q-3.5 -2 0 -7Z" fill="#A6EBFF" stroke-width="1.6"/></g>',
  '<g class="pas-h2"><path d="M22 25l7 4M42 25l-7 4"/><circle cx="26" cy="32" r="1.5" fill="#1C2147" stroke="none"/><circle cx="38" cy="32" r="1.5" fill="#1C2147" stroke="none"/><path d="M27 46q5 -5 10 0" fill="none"/><path d="M45 10l3 3m3 -6l-3 3m-3 -3l3 3m3 3l-3-3" stroke="#FF4F9A" stroke-width="2.4"/></g>'
];
// With no mood it carries all three and the game's CSS shows the current one; a close-up sits outside the game, so it gets one mood only.
const pastaCambrer = h => `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
<rect width="64" height="64" fill="#FFD9A8" stroke="none"/>
<path d="M8 66Q10 50 32 48Q54 50 56 66Z" fill="#FFFFFF"/><path d="M12 66Q14 52 24 50L28 66ZM52 66Q50 52 40 50L36 66Z" fill="#2B2E44"/>
<path d="M26 51L32 55L38 51V59L32 55L26 59Z" fill="#FF4F9A" stroke-width="1.6"/>
<ellipse cx="32" cy="30" rx="15" ry="17" fill="#FFE1CF"/>
<path d="M17 28Q16 12 32 12Q48 12 47 28Q42 18 30 19Q22 19 17 28Z" fill="#1C2147"/>
<path d="M25 39Q28 36 32 38Q36 36 39 39Q36 38.5 32 40Q28 38.5 25 39Z" fill="#1C2147" stroke-width="1.4"/>
${h === undefined ? PASTA_HUMORS.join('') : PASTA_HUMORS[h]}
</g></svg>`;
const PASTA_CAMBRER = pastaCambrer();

// The keepsake in the album: the eyecatch card of episode 20.
const PASTA_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="La Clara fent la V davant d'un plat de pasta, amb el comptador del mòbil a 80.000">
<defs><linearGradient id="pas-pic-paret" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B98A"/><stop offset="1" stop-color="#D47A45"/></linearGradient>
<radialGradient id="pas-pic-halo"><stop offset="0" stop-color="#FFF1C2" stop-opacity=".95"/><stop offset=".55" stop-color="#FFD59A" stop-opacity=".45"/><stop offset="1" stop-color="#FFC98A" stop-opacity="0"/></radialGradient>
<linearGradient id="pas-pic-cuir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3DFCF"/><stop offset=".45" stop-color="#D9BBA5"/><stop offset="1" stop-color="#B9927B"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#pas-pic-paret)" stroke="none"/>
<g fill="#FFFFFF" opacity=".3" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [300, 206, 300, 230], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,140 ${a},${b} ${c},${d}"/>`).join('')}</g>
${[34, 86, 214, 266].map(x => `<rect x="${x - 26}" y="20" width="52" height="170" fill="url(#pas-pic-halo)" stroke="none"/><rect x="${x - 5}" y="40" width="10" height="130" rx="5" fill="#FFF6D8"/>`).join('')}
<path d="M-4 262V206Q-4 190 12 190H304V262Z" fill="url(#pas-pic-cuir)"/><path d="M0 220H300" stroke-width="1.4" opacity=".45"/>
<rect x="-4" y="256" width="308" height="48" fill="#C9A68F"/><rect x="-4" y="250" width="308" height="16" rx="7" fill="#E6CDB9"/>
<g transform="translate(168 258) scale(1.42)">${PASTA_CLARA(['pau'], false)}</g>
<g transform="translate(84 236) scale(1.55)">${PASTA_TAULA}</g>
<g fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"><path d="M44 84V68H60M240 68H256V84M256 266V282H240M60 282H44V266"/></g>
<g transform="translate(84 46) rotate(-8)"><rect x="-66" y="-20" width="140" height="40" rx="10" fill="#FFD23F" stroke-width="3"/>
<g transform="translate(-48 0)"><rect x="-9" y="-6" width="18" height="13" rx="3" fill="#FFFFFF" stroke-width="2"/><circle cx="0" cy=".5" r="3.6" fill="#A6EBFF" stroke-width="1.8"/><path d="M-4 -6l2 -3h4l2 3" fill="#FFFFFF" stroke-width="1.8"/></g>
<text x="16" y="8" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#1C2147" stroke="none">80.000</text></g>
<g fill="#FFFFFF" stroke-width="2"><path d="M250 92l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M228 180l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#FFD23F"/></g>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const PASTA = {
  deriva: [[40, 26, 0], [24, 14, 0]], // px/s Adrià's hand drifts: phase 1, then phases 2-3
  mou: 130,                           // px/s the phone moves while she holds an arrow
  marge: [0, 12, 26],                 // the frame guide grows this much on each side
  pausa: [[800, 1600], [1700, 2900], [2500, 3600]], // ms of calm between two mishaps
  pac: [[26000, 34000, 44000], [34000, 44000, 56000], [42000, 54000, 68000]], // ms the waiter waits, by phase
  multa: [0.1, 0.07, 0.05],           // patience a wasted photo costs
  posa: [2600, 3400, 4400],           // ms Clara holds a pose
  toca: [0.45, 0.55, 0.7],            // chance her next pose is the one asked for
  passa: [170, 150, 130],             // px/s someone walks past
  rafega: [[20, 90], [300, 1100], [1800, 5200]], // photos each press adds, by phase
  // The span that must fit in the guide, in restaurant units: the plate's left rim to Clara's right hand.
  plat: 232, clara: 374
};
const PASTA_ACTIUS = [[], ['marc'], ['marc', 'ulls', 'llum', 'ningu'], ['marc', 'ulls', 'llum', 'ningu', 'pose']];
// Which fault a spoiled photo gets stamped with, the most visible first.
const PASTA_ORDRE = ['ningu', 'llum', 'ulls', 'pose', 'marc'];
const pastaNum = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

JOCS.pasta = {
  pic: PASTA_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-pasta" data-fase="0" data-nivell="0" data-humor="0">
      <div class="pas-stage" role="img" aria-label="${t.aria}">${PASTA_ESCENA}
        <div class="pas-ui" aria-hidden="true"><div class="pas-terc"></div><div class="pas-guia"><i></i><i></i><i></i><i></i></div>
          <p class="pas-compta"><svg viewBox="-10 -10 20 18"><rect x="-9" y="-6" width="18" height="13" rx="3" fill="#FFFFFF" stroke="#1C2147" stroke-width="2"/><circle cx="0" cy=".5" r="3.6" fill="#A6EBFF" stroke="#1C2147" stroke-width="1.8"/></svg><b>0</b> ${t.fotos}</p>
          <p class="pas-vull" hidden>${t.vull}: <b></b></p><div class="pas-galeria"></div><div class="pas-flaix"></div></div></div>
      <div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div>
      <div class="pas-panel">
        <div class="pas-hud"><span class="pas-cara">${PASTA_CAMBRER}</span><div class="pas-pac"><p><span>${t.paciencia}</span><b class="pas-bones"><span>${t.bonesEt}</span><i></i><i></i></b></p><div class="pas-barra"><i></i></div></div></div>
        <ul class="pas-xips">${Object.entries(t.xips).map(([k, s]) => `<li data-k="${k}">${s}</li>`).join('')}</ul>
        <div class="pas-ctrl"><button type="button" class="pas-mou" data-d="-1" aria-label="${t.esquerra}"><b aria-hidden="true">◀</b><kbd>←</kbd></button>
          <button type="button" class="pas-dispara" disabled><span>${t.dispara}</span><kbd>${t.espai}</kbd></button>
          <button type="button" class="pas-mou" data-d="1" aria-label="${t.dreta}"><b aria-hidden="true">▶</b><kbd>→</kbd></button></div>
      </div></div>`;
    const root = $('.j-pasta', el), stage = $('.pas-stage', root), svg = $('.pas-svg', stage), mon = $('.pas-mon', svg), passa = $('.pas-passa', svg);
    const panel = $('.pas-panel', root), btn = $('.pas-dispara', panel), guia = $('.pas-guia', stage), compta = $('.pas-compta b', stage), barra = $('.pas-barra i', panel), xips = $$('.pas-xips li', panel);
    const timers = new Set();
    let alive = true, who = '', raf = 0, llegit = 0;
    // Badges that first show up later, so the face is there when it pops (the close-ups included).
    ['clara', 'clara-rara', 'clara-taco'].forEach(c => { new Image().src = `assets/img/cares/${c}.webp`; });
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); timers.delete(id); };
    const lvl = () => api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0;
    const fail = quiet => { api.fail(quiet); root.dataset.nivell = lvl(); pinta(); };
    // Who speaks, and with which badge. The waiter has no badge: his face is drawn here.
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = cara === 'cambrer' ? PASTA_CAMBRER : face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s; llegit = performance.now() + 1060 + 40 * s.length;
    };
    // A story line: it stays, and the game with it, until she presses Següent.
    const conta = (...a) => { say(...a); return seguent($('.vn', root)); };
    // Nothing that happens by itself replaces a line before she could read it: it is dropped (lliure) or held back (quanLliure).
    const lliure = () => performance.now() >= llegit;
    const quanLliure = f => { const d = llegit - performance.now(); if (d > 0) later(() => quanLliure(f), d); else f(); };
    // The card between phases. Its button is also the tap that wakes the sound on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="pas-carta"><p class="pas-carta-n">${t.fase.replace('{n}', n)}</p><p class="pas-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.pas-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.pas-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };

    // fase: 1-3, 4 is the ending. jugant: the phone is out and the shutter works.
    let fase = 0, jugant = false, ocupat = false, bones = 0, pan = 120, deriva = 0, canvi = 0, hold = 0, drag = null;
    let fotos = 12, vist = 12, pac = 1, avis = 0, vol = null, pas = null, darrer = '', director = 0, posaT = 0;
    const keys = { L: 0, R: 0 };
    const estat = { ulls: true, llum: true };

    const marge = () => PASTA.marge[lvl()];
    const g0 = () => 80 - marge(), g1 = () => 280 + marge();
    // -1: Clara's side is cut; 1: the plate's side is cut; 0: both in.
    const enquadre = () => PASTA.clara - pan > g1() ? -1 : PASTA.plat - pan < g0() ? 1 : 0;
    // A passer-by is drawn nearer the phone than Clara, 1.2 times her size, about 80 wide.
    const ningu = () => !pas || pas.x - pan + 40 < g0() || pas.x - pan - 40 > g1();
    const ara = () => {
      const on = PASTA_ACTIUS[Math.min(fase, 3)];
      const e = { marc: enquadre() === 0, ulls: estat.ulls, llum: estat.llum, ningu: ningu(), pose: svg.dataset.pose === vol };
      for (const k in e) if (!on.includes(k)) e[k] = true;
      return e;
    };

    // Everything that moves, once a frame: the phone, whoever walks past, the waiter's patience, the counter.
    let t0 = performance.now(), vistTxt = '';
    const loop = now => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - t0) / 1000), n = lvl(); t0 = now;
      if (jugant) {
        if (now > canvi) {
          const v = PASTA.deriva[fase === 1 ? 0 : 1][n];
          deriva = Math.random() < 0.3 ? 0 : (Math.random() < 0.5 ? -v : v) * (0.6 + Math.random() * 0.4);
          canvi = now + 800 + Math.random() * 900;
        }
        pan += (deriva + (keys.R - keys.L + hold) * PASTA.mou) * dt;
        pac -= dt * 1000 / PASTA.pac[fase - 1][n];
        if (avis < 2 && pac < [0.5, 0.22][avis] && lliure()) { say(t.ehem[avis], 'cambrer'); avis++; sfx.clack(); later(sfx.clack, 140); later(sfx.clack, 280); }
        if (pac <= 0) cansat();
      }
      pan = Math.max(0, Math.min(240, pan));
      mon.setAttribute('transform', `translate(${-pan.toFixed(1)} 0)`);
      if (pas) {
        pas.x += pas.dir * PASTA.passa[n] * dt;
        const bot = calm ? 0 : Math.abs(Math.sin(pas.x / 14)) * -3;
        pas.g.setAttribute('transform', `translate(${pas.x.toFixed(1)} ${(214 + bot).toFixed(1)}) scale(${pas.dir * 1.2} 1.2)`);
        if (pas.dir > 0 ? pas.x > pan + 430 : pas.x < pan - 70) { pas.g.remove(); pas = null; }
      }
      const e = ara(), tot = PASTA_ORDRE.every(k => e[k]);
      xips.forEach(x => x.classList.toggle('pas-ok', e[x.dataset.k]));
      guia.classList.toggle('pas-ok', e.marc);
      btn.classList.toggle('pas-ara', jugant && tot && n === 2);
      root.dataset.humor = pac < 0.22 ? 2 : pac < 0.5 ? 1 : 0;
      barra.style.width = Math.max(0, pac) * 100 + '%';
      vist += (fotos - vist) * Math.min(1, dt * 7);
      if (fotos - vist < 0.5) vist = fotos;
      const s = pastaNum(vist); if (s !== vistTxt) compta.textContent = vistTxt = s;
      raf = requestAnimationFrame(loop);
    };

    const pinta = () => {
      const on = PASTA_ACTIUS[Math.min(fase, 3)];
      xips.forEach(x => x.classList.toggle('pas-off', !on.includes(x.dataset.k)));
      $$('.pas-bones i', panel).forEach((i, k) => i.classList.toggle('pas-feta', k < bones));
      $('.pas-bones', panel).setAttribute('aria-label', t.bones.replace('{n}', bones));
      stage.style.setProperty('--g0', g0() / 3.6 + '%'); stage.style.setProperty('--g1', (360 - g1()) / 3.6 + '%');
    };

    /* The mishaps, one at a time with a calm gap between them, so a clear moment always comes. */
    const MAL = {
      // A blink.
      ulls() { svg.dataset.ulls = 0; estat.ulls = false; later(() => { svg.dataset.ulls = 1; estat.ulls = true; }, 450); return 450; },
      // The tube behind her buzzes, then stutters out.
      llum() {
        tone(110, 0.45, 'sawtooth', 0, 0.03); tone(220, 0.45, 'square', 0, 0.01);
        const set = on => { svg.dataset.llum = on ? 1 : 0; estat.llum = on; tone(3000, 0.012, 'square', 0, 0.04); };
        later(() => set(false), 400); later(() => set(true), 540); later(() => set(false), 650); later(() => set(true), 1400);
        return 1400;
      },
      // Somebody walks across, close to the phone. Footsteps first.
      ningu() {
        const dir = Math.random() < 0.5 ? 1 : -1, qui = pick(Object.keys(PASTA_PASSA));
        passa.insertAdjacentHTML('beforeend', PASTA_PASSA[qui]);
        pas = { g: passa.lastElementChild, x: dir > 0 ? pan - 120 : pan + 480, dir };
        const ms = 600 / PASTA.passa[lvl()] * 1000;
        for (let i = 0; i < ms; i += qui === 'hamster' ? 220 : 330) later(() => tone(qui === 'hamster' ? 520 : 130, 0.05, 'sine', 0, qui === 'hamster' ? 0.06 : 0.22), i);
        return ms;
      }
    };
    function dirigeix() {
      const [a, b] = PASTA.pausa[lvl()];
      director = later(() => {
        if (!jugant || fase < 2) return;
        let e; do e = pick(Object.keys(MAL)); while (e === darrer);
        darrer = e;
        director = later(dirigeix, MAL[e]());
      }, a + Math.random() * (b - a));
    }
    // Phase 3: Clara changes pose on her own; Adrià asks for one in particular.
    function posa() {
      const cur = svg.dataset.pose, altres = ['barbeta', 'pau', 'mans', 'menja'].filter(p => p !== cur && p !== vol);
      const p = cur !== vol && Math.random() < PASTA.toca[lvl()] ? vol : pick(altres);
      svg.dataset.pose = p; tone(880, 0.05, 'triangle', 0, 0.04);
      $('.pas-clara', svg).classList.remove('pas-salta'); void svg.getBoundingClientRect(); $('.pas-clara', svg).classList.add('pas-salta');
      if (p === 'menja' && Math.random() < 0.5 && lliure()) say(pick(t.refreda), 'clara');
      posaT = later(posa, PASTA.posa[lvl()]);
    }
    function demana(s = t.demana) {
      vol = pick(Object.keys(t.poses).filter(p => p !== vol && p !== svg.dataset.pose));
      $('.pas-vull', stage).hidden = false; $('.pas-vull b', stage).textContent = t.poses[vol];
      say(s.replace('{p}', t.poses[vol]));
    }

    // The shutter, and a short burst behind it: he never takes just one.
    const clic = (n = 5) => {
      hiss(0.04, 0.3, 2500); tone(1800, 0.02, 'square', 0, 0.05); tone(1200, 0.025, 'square', 0.07, 0.05);
      for (let i = 0; i < n; i++) tone(2400, 0.012, 'square', 0.12 + i * 0.05, 0.035);
    };
    const flaix = () => { const f = $('.pas-flaix', stage); f.classList.remove('pas-flash'); void f.offsetWidth; f.classList.add('pas-flash'); };
    // The photo just taken, stamped, then off to the gallery corner. `queda` keeps it on screen.
    function revela(k, bo, queda) {
      $('.pas-foto', stage)?.remove();
      const f = document.createElement('div'), c = svg.cloneNode(true);
      c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
      f.className = `pas-foto${bo ? ' pas-bona' : ''}`; f.append(c);
      f.insertAdjacentHTML('beforeend', `<b class="pas-segell">${t.segell[k]}</b>`);
      stage.append(f);
      if (queda) return;
      later(() => f.classList.add('pas-guarda'), 850);
      later(() => { $('.pas-galeria', stage).replaceChildren(c); f.remove(); }, 1150);
    }
    function dispara() {
      if (!jugant || ocupat) return;
      ocupat = true; later(() => { ocupat = false; }, 800);
      const e = ara(), dolent = PASTA_ORDRE.find(k => !e[k]), [a, b] = PASTA.rafega[fase - 1];
      fotos = Math.min(76000, fotos + a + Math.floor(Math.random() * (b - a)));
      clic(); flaix();
      revela(dolent === 'marc' ? (enquadre() < 0 ? 'marcClara' : 'marcPlat') : dolent || 'ok', !dolent);
      if (dolent) {
        fail(); pac = Math.max(0.01, pac - PASTA.multa[lvl()]); say(pick(t.mal[dolent]));
        if (!calm) { stage.classList.remove('pas-tremola'); void stage.offsetWidth; stage.classList.add('pas-tremola'); }
        return;
      }
      bones++; sfx.ok(); pinta();
      if (bones < 2) { if (fase === 3) demana(t.altra); else say(pick(t.bona)); return; }
      jugant = false; btn.disabled = true; stop(director); stop(posaT); hold = 0;
      // The last good one goes straight to the ending, whose first line is its "Perfecta".
      if (fase === 3) return final();
      // After the first phase she cannot believe he wants another one.
      if (fase === 1) primerPla('clara-rara', t.pp.altra);
      conta(pick(t.bona)).then(() => comenca(fase + 1));
    }
    // The waiter gives up: he takes the plates back to the kitchen and the phase starts over, each line waiting for her.
    function cansat() {
      jugant = false; btn.disabled = true; stop(director); stop(posaT); hold = 0;
      quanLliure(() => {
        fail(true); snd('pasta-plats'); primerPla(pastaCambrer(2), t.pp.marxa);
        conta(t.marxa, 'cambrer').then(() => {
          snd('pasta-timbre'); bones = 0; pac = 1; avis = 0; pinta();
          return conta(t.torna, 'cambrer');
        }).then(juga);
      });
    }
    function juga() {
      jugant = true; btn.disabled = false; canvi = 0;
      if (fase >= 2) dirigeix();
      if (fase === 3) posaT = later(posa, PASTA.posa[lvl()]);
    }

    function comenca(n) {
      fase = n; root.dataset.fase = n; bones = 0; pac = 1; avis = 0; vol = null;
      svg.dataset.pose = 'mans'; $('.pas-vull', stage).hidden = true;
      // The phone starts pointing off to one side: framing is her first job.
      pan = Math.random() < 0.5 ? 10 : 230; pinta();
      say(t['p' + n]);
      card(n, async () => {
        snd('pasta-timbre');
        // The waiter's patience starts only once their two lines are read.
        if (n === 1) { await conta(t.porta, 'cambrer'); await conta(t.moment); }
        if (n === 3) demana();
        juga();
      });
    }

    // The end: one more burst up to eighty thousand, then the waiter can at last put the plates down. He takes no photo.
    function final() {
      fase = 4; root.dataset.fase = 4; jugant = false; btn.disabled = true;
      // Won: saved now, so leaving while the closing lines wait does not lose it.
      api.guanyat();
      svg.dataset.pose = vol = 'pau'; $('.pas-vull', stage).hidden = true;
      fotos = 79999; const rafega = Array.from({ length: 6 }, (_, i) => later(() => clic(5), i * 300));
      conta(t.rafega).then(() => {
        rafega.forEach(stop);
        clic(0); flaix(); fotos = vist = 80000; vistTxt = ''; svg.dataset.ulls = 1; svg.dataset.llum = 1; pas?.g.remove(); pas = null;
        revela('ok', true, true); sfx.fanfare();
        return conta(t.triar);
      }).then(() => {
        snd('pasta-plats'); primerPla(pastaCambrer(+root.dataset.humor), t.pp.perFi);
        return conta(t.profit, 'cambrer');
      }).then(() => {
        // The last line waits on the end button.
        say(t.menjar, 'clara'); primerPla('clara-taco', t.pp.menjar);
        $('.pas-ctrl', panel).outerHTML = `<button type="button" class="btn pas-fi">${t.fi}</button>`;
        const b = $('.pas-fi', panel); b.onclick = () => api.win(); b.focus({ preventScroll: true });
      });
    }

    /* Controls: the arrows or the two buttons move the phone, dragging the screen does too, Space or the big button shoots. */
    const handler = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const k = { ArrowLeft: 'L', ArrowRight: 'R' }[e.key];
      if (k) { e.preventDefault(); keys[k] = e.type === 'keydown' ? 1 : 0; return; }
      // Enter on the bar's buttons (calendar, skip) keeps doing what they say.
      if (e.target.closest?.('button, a') && !root.contains(e.target)) return;
      if (e.type === 'keydown' && (e.key === ' ' || e.key === 'Enter') && jugant) { e.preventDefault(); if (!e.repeat) dispara(); }
    };
    const solta = () => { keys.L = keys.R = 0; hold = 0; drag = null; };
    document.addEventListener('keydown', handler); document.addEventListener('keyup', handler); addEventListener('blur', solta);
    btn.onclick = dispara;
    $$('.pas-mou', panel).forEach(b => {
      b.onpointerdown = e => { hold = +b.dataset.d; b.setPointerCapture(e.pointerId); };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { hold = 0; };
    });
    stage.onpointerdown = e => { if (!jugant || e.target.closest('button')) return; drag = e.clientX; stage.setPointerCapture(e.pointerId); };
    stage.onpointermove = e => { if (drag === null || !jugant) return; pan -= (e.clientX - drag) * 360 / stage.getBoundingClientRect().width; drag = e.clientX; };
    stage.onpointerup = stage.onpointercancel = () => { drag = null; };

    root.dataset.nivell = lvl(); comenca(1);
    raf = requestAnimationFrame(loop);
    return () => {
      alive = false; cancelAnimationFrame(raf); timers.forEach(id => clearTimeout(id));
      document.removeEventListener('keydown', handler); document.removeEventListener('keyup', handler); removeEventListener('blur', solta);
    };
  }
};
