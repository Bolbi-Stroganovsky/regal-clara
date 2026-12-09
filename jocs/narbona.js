// Day 15: Narbonne. Clara fell ill with a fever in an Airbnb that was a single room; Adrià walked the town at midday, when the pharmacies shut for lunch,
// found the one still open and bought ibuprofen without a word of French.
// Two phases: the midday map (find the open pharmacy before it shuts too) and the counter (get the request across, then say «ibuprofeno»).
// The engine (app.js) provides T, JOCS, $, $$, pick, shuffle, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent.

T.narbona = {
  title: 'La farmàcia de Narbona',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: "Ets l'Adrià: troba la farmàcia de guàrdia de Narbona i compra ibuprofè per a la Clara, sense saber francès.",
  hints: [
    'Ara tens més temps, més notes útils i menys respostes per triar.',
    'Ara et marco en groc la farmàcia, la resposta i la síl·laba.'
  ],
  peu: "Narbona: un Airbnb d'una sola habitació, farmàcies tancades i un «ibuprofeno» que ho va arreglar tot.",
  fase: 'Fase {n} de 2',
  fases: ['La farmàcia de guàrdia', 'El taulell'],
  // The button that starts each phase.
  som: ['Surt al carrer', 'Entra'],
  adria: 'Adrià',
  clara: 'Clara',

  // Phase 1: the town at midday, every pharmacy shut for lunch but one. A closed one has a note on its door; some say which stays open.
  mapa: 'Mapa de Narbona',
  avis: 'Adrià, em trobo fatal. Em portes alguna cosa de la farmàcia?',
  surt: 'Migdia a Narbona, i tot tancat per dinar. Busca una creu verda encesa.',
  tanca: 'La de guàrdia tanca a les {h}',
  tria: 'Toca una farmàcia per anar-hi. Creu verda encesa: oberta. Creu grisa: tancada.',
  camina: 'Caminant per Narbona…',
  estats: { '?': 'per mirar', tancada: 'tancada', oberta: 'oberta' },
  noms: ['Pharmacie de la Cathédrale', "Pharmacie de l'Hôtel de Ville", 'Pharmacie du Pont', 'Pharmacie des Halles', 'Pharmacie de la Gare'],
  on: ['à côté de la cathédrale', "sur la place de l'Hôtel de Ville", 'au bout du pont des Marchands', 'à côté des Halles', 'devant la gare'],
  ferme: 'FERMÉ',
  ouvert: 'OUVERT',
  garde: "Ouverte ce midi jusqu'à {h}\u00a0: la pharmacie {on}.",
  dins: 'Ouvert le midi. Entrez\u00a0!',
  llegeix: ['«Midi»: migdia! Ho he entès. Soc pràcticament francès.', 'Una nota que diu quina obre a migdia. Crec. Segur. Bé, crec.'],
  // [the note on the door, what Adrià makes of it]: a weekday, at lunchtime.
  duds: [
    ['Fermé de 12 h à 14 h.', '«De 12 h à 14 h». Dues hores per dinar. Quina enveja.'],
    ['Fermé pour congés annuels.', '«Congés». Congelats? Ah, no: vacances. Ells sí que en fan.'],
    ['De retour dans 5 minutes.', 'Cinc minuts. Això mateix li he dit jo a la Clara fa una estona.'],
    ['Fermé. Merci de votre compréhension.', '«Compréhension». Comprensió. Doncs no, no ho entenc.'],
    ['Pause déjeuner. Retour à 14 h.', '«Déjeuner». Esmorzar, a migdia? Ah, no: dinar. Tothom dina menys jo.']
  ],
  repetida: 'Ja sabia que era tancada, i hi he anat igualment. Per si de cas.',
  ignora: 'La nota deia un altre lloc. Llegir, Adrià. Llegir.',
  creu: 'Allà! Una creu verda encesa!',
  // Clara's messages from the room while he walks.
  sms: ["Com va? Ja l'has trobada?", 'Narbona és petita, eh. No et perdis.'],
  campanes: "Campanes: tot tancat. Bucle temporal: tornes a ser a l'Airbnb.",
  bucle: 'Bucle temporal',
  oberta: 'OBERT! Hi ha llum i hi ha algú. Gràcies, creu verda.',
  recepta: "Tinc febre. Porta'm ibuprofè, si us plau.",

  // Phase 2: the counter, with the pharmacist (a woman). Each question: the right answer [what Adrià says, the reply] and the wrong ones
  // [what Adrià says, the reply, Adrià's reaction, the product it lands on the counter].
  entra: 'La farmacèutica et somriu. Ara ve la part difícil: el francès.',
  recordatori: 'Febre. Ibuprofè.',
  qs: [
    {
      q: "Bonjour, monsieur\u00a0! C'est pour vous\u00a0?",
      ok: ["No, no! Per a ella! <i>assenyala el carrer</i> My girlfriend, à l'Airbnb!", "Ah, c'est pour madame. D'accord."],
      mal: [
        ['Oui, oui! Per a mi! Bé, no…', 'Pour vous\u00a0? Ouvrez la bouche. Dites «\u00a0aaah\u00a0».', 'Aaaah… No! Que no era per a mi!'],
        ['Hello! Do you speak English? Una miqueta?', 'Euh… a little bit. Very little. Non.', 'Ja som dos.'],
        ['Bonjour! Bon appétit! Merci beaucoup!', "Bon appétit\u00a0? Ici, c'est une pharmacie, monsieur.", 'Era tot el francès que sabia.']
      ]
    },
    {
      q: "Et qu'est-ce qu'elle a\u00a0?",
      ok: ['<i>mà al front</i> Febre! Fiebre! Fever! Fièvre! <i>es venta amb la mà</i>', 'Ah, de la fièvre\u00a0! Je vois.'],
      mal: [
        ['<i>esternuda fort</i> Atxim! Atxim!', 'Ah\u00a0! Des mouchoirs\u00a0!', 'Mocadors no. Era febre, Adrià.', 'Mouchoirs'],
        ['<i>es toca el coll</i> Gola! Garganta! Throat!', 'Des pastilles pour la gorge, alors.', 'La gola no. El front, que crema.', 'Pastilles'],
        ['Té… gana? Hambre? Hungry?', 'Pour ça, la boulangerie est en face.', 'Bona idea per a demà. Però no.']
      ]
    },
    {
      q: 'Du paracétamol, alors\u00a0?',
      ok: ["No, no! L'altre! The other one! L'ibu… l'ibu…", "L'autre\u00a0? Lequel\u00a0?"],
      mal: [
        ['Oui! Paracetamol! Très bien!', 'Voilà\u00a0: paracétamol.', 'Espera. La Clara ha dit ibuprofè.', 'Paracétamol'],
        ['Aspirina! Aspirine! Aspirin!', 'Voilà\u00a0: aspirine.', 'Per què he dit aspirina? Ningú ha dit aspirina.', 'Aspirine'],
        ['No thanks! Non merci! Adiós!', 'Non merci\u00a0? Alors… au revoir, monsieur.', "No, no, no! Que no me'n vaig!"]
      ]
    }
  ],
  // The last step: the word, syllable by syllable. The decoys come from «paracétamol».
  paraula: 'Ara o mai. Digues-li el nom a poc a poc, síl·laba a síl·laba.',
  sils: ['I', 'BU', 'PRO', 'FE', 'NO'],
  esquers: ['PA', 'CE'],
  quin: '«\u00a0{w}\u00a0»\u00a0? Désolée, je ne connais pas.',
  silMal: 'Torna-hi. Des del principi, i a poc a poc.',
  crit: 'IBUPROFENO!',
  eureka: 'Ah\u00a0! IBUPROFÈNE\u00a0! Il fallait le dire\u00a0!',
  ibu: 'Ibuprofène',
  cobra: 'Voilà. Bon rétablissement à madame\u00a0!',
  torna: "Ja el tens? Torna, que t'espero.",
  fi: 'Missió complerta. Sense francès. Bé, amb una paraula.',
  boto: "Fi de l'episodi",

  // The anime close-ups: a short cry over the big moments; the talk box and her bubble keep the whole line.
  ppObert: 'OBERT!',
  ppDubte: 'Comment ?!',
  ppFi: 'Missió complerta!'
};

// CC0 sounds from Freesound (see the sounds list of this game): a knock on a door and a counter bell.
Object.assign(SONS, { 'narbona-porta': [1, 0.98], 'narbona-timbre': [1, 1], caixa: [1, 0.9] });

/* ---------- the town ---------- */
// Map units: 360 wide, 180 tall. The Robine runs down the middle; west of it the cathedral and the Hôtel de Ville, east the bridge end, Les Halles and the station.
const NAR_CASA = [40, 158];
const NAR_LLOCS = [[110, 46], [120, 112], [222, 74], [310, 140], [300, 52]];   // the pharmacies, in the order of T.narbona.noms
const NAR_PONTS = [[182, 78], [195, 150]];                                     // the Pont des Marchands and the one downstream
const narRiba = ([x, y]) => x < 168 + y * 0.18;                                // west of the canal
const narDist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// The way from a to b: straight along the same bank, over the nearer bridge otherwise.
const narCami = (a, b) => narRiba(a) === narRiba(b) ? [a, b] : [a, NAR_PONTS.reduce((m, p) => narDist(a, p) + narDist(p, b) < narDist(a, m) + narDist(m, b) ? p : m), b];
const narLlarg = c => c.slice(1).reduce((s, p, i) => s + narDist(c[i], p), 0);

// 12:05: the other pharmacies have just shut for lunch. The clock starts here, and starts here again after the bells.
const NAR_INICI = 12 * 60 + 5;
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const NAR = {
  temps: [45, 60, 80],          // minutes from NAR_INICI until the open pharmacy shuts too
  quiet: [2500, 3500, 5000],    // ms of standing still that cost one minute
  pas: 11,                      // map units walked per minute
  vista: 112,                   // how far away a cross can be seen, in map units
  marge: 8,                     // minutes the open one must leave her, walked straight from the first door
  ms: 6,                        // ms of walking animation per map unit
  opcions: [3, 2, 2],           // answers on the counter
  esquers: [2, 0, 0]            // wrong syllables among the tiles
};

// The streets are the ways Adrià walks: every pair of places, over a bridge when the canal is between them.
const NAR_PUNTS = [NAR_CASA, ...NAR_LLOCS];
const NAR_CARRERS = [...new Set(NAR_PUNTS.flatMap((a, i) => NAR_PUNTS.slice(i + 1).map(b => 'M' + narCami(a, b).map(p => p.join(' ')).join('L'))))].join('');
// The old town at noon: a grid of terracotta roofs seen from above, each with its ridge, none on the water.
const NAR_TEULADES = Array.from({ length: 14 * 8 }, (_, i) => [6 + (i % 14) * 25.5, 4 + Math.floor(i / 14) * 22.4])
  .filter(([x, y]) => Math.abs(x + 10 - 168 - (y + 8) * 0.18) > 20)
  .map(([x, y], i) => `<rect x="${x}" y="${y}" width="21" height="17" rx="2"/><path d="${i % 2 ? `M${x + 10.5} ${y + 3}v11` : `M${x + 3} ${y + 8.5}h15`}" stroke="#C2563A" stroke-width="1.6"/>`).join('');
const NAR_ARBRES = Array.from({ length: 13 }, (_, i) => 6 + i * 14).filter(y => Math.abs(y - 78) > 9 && Math.abs(y - 150) > 9)
  .map(y => `<circle cx="${155 + y * 0.18}" cy="${y}" r="3.4"/><circle cx="${181 + y * 0.18}" cy="${y + 7}" r="3.4"/>`).join('');
const NAR_ETIQ = (x, y, s, mida = 8.5, extra = '') => `<text x="${x}" y="${y}" font-size="${mida}"${extra}>${s}</text>`;

const NAR_MAPA = `<svg viewBox="0 0 360 180" class="nar-svg" aria-hidden="true">
<g stroke="#1C2147" stroke-width="1.4" stroke-linejoin="round">
<rect width="360" height="180" fill="#F3E2C0" stroke="none"/>
<g fill="#F2A57A">${NAR_TEULADES}</g>
<path d="${NAR_CARRERS}" fill="none" stroke="#1C2147" stroke-width="9" stroke-linecap="round"/>
<path d="${NAR_CARRERS}" fill="none" stroke="#FFFBEF" stroke-width="6" stroke-linecap="round"/>
<path d="M160 -2H176L208.7 182H192.7Z" fill="#1E90FF" stroke-width="2"/>
<g stroke="#A6EBFF" stroke-width="1.4" stroke-linecap="round">${[14, 40, 62, 104, 124, 168].map(y => `<path d="M${165 + y * 0.18} ${y}h5"/>`).join('')}</g>
<g fill="#43B86E" stroke-width="1.2">${NAR_ARBRES}</g>
<rect x="163" y="72" width="38" height="12" fill="#D9C8A9" stroke-width="1.8"/>
<g fill="#FFE7A0" stroke-width="1.2"><rect x="167" y="66" width="9" height="7"/><rect x="188" y="66" width="9" height="7"/></g>
<g fill="#C2563A" stroke-width="1.2"><path d="M166 66l5.5-5 5.5 5z"/><path d="M187 66l5.5-5 5.5 5z"/></g>
<rect x="177" y="145" width="36" height="10" fill="#D9C8A9" stroke-width="1.8"/>
<g transform="translate(64 36)" stroke-width="1.8">
<path d="M-30 24V-4L-22-12H22L30-4V24Z" fill="#CFC8F2"/><path d="M-22-12L0-26L22-12Z" fill="#8E86D6"/>
<rect x="-38" y="-20" width="11" height="44" fill="#CFC8F2"/><path d="M-39-20L-32.5-31L-26-20Z" fill="#8E86D6"/>
${[-16, -2, 12].map(x => `<path d="M${x} 18V2Q${x + 4}-6 ${x + 8} 2V18Z" fill="#A6EBFF" stroke-width="1.4"/>`).join('')}
<path d="M-30 4H30" stroke-width="1.2"/>
</g>
<g transform="translate(82 112)" stroke-width="1.8">
<path d="M-20 12V-8H-16V-11H-12V-8H-8V-11H-4V-8H0V-11H4V-8H8V-11H12V-8H16V-11H20V12Z" fill="#E3D3B5"/>
<path d="M-30 12V-18H-27V-21H-23V-18H-20V12Z" fill="#E3D3B5"/>
${[-14, -4, 6].map(x => `<rect x="${x}" y="-3" width="6" height="8" fill="#A6EBFF" stroke-width="1.2"/>`).join('')}
</g>
<g transform="translate(264 156)" stroke-width="1.8">
<rect x="-28" y="-8" width="56" height="20" fill="#E7EEFF"/><path d="M-32-8L0-20L32-8Z" fill="#A6EBFF"/><rect x="-28" y="-2" width="56" height="4" fill="#FF4F9A"/>
${[-20, -8, 4, 16].map(x => `<rect x="${x}" y="4" width="5" height="8" fill="#A6EBFF" stroke-width="1.2"/>`).join('')}
</g>
<g transform="translate(318 20)" stroke-width="1.8">
<rect x="-28" y="-12" width="56" height="22" fill="#FFE7A0"/><rect x="-32" y="-15" width="64" height="5" fill="#C2563A"/>
<circle cx="0" cy="-1" r="6" fill="#FFFFFF"/><path d="M0-1V-5M0-1H3" stroke-width="1.2"/>
</g>
<g transform="translate(30 146)" stroke-width="1.8">
<rect x="-11" y="-4" width="22" height="16" fill="#FFB3D1"/><path d="M-14-3L0-15L14-3Z" fill="#FF4F9A"/><rect x="-4" y="1" width="8" height="7" fill="#A6EBFF" stroke-width="1.2"/>
<path d="M0-20q-3-4-6-1.5t6 6.5q9-4 6-6.5t-6 1.5z" fill="#FF4F9A" stroke-width="1.2"/>
</g>
<g fill="#FFFFFF" stroke="#1C2147" stroke-width="2.6" paint-order="stroke" font-family="M PLUS 2, sans-serif" font-weight="800" text-anchor="middle">
${NAR_ETIQ(62, 73, 'Cathédrale', 10)}${NAR_ETIQ(78, 141, 'Hôtel de Ville', 9.5)}${NAR_ETIQ(184, 104, 'Pont des Marchands', 8.5)}${NAR_ETIQ(264, 177, 'Les Halles', 10)}${NAR_ETIQ(337, 48, 'Gare', 10)}${NAR_ETIQ(30, 176, 'Airbnb', 10)}
${NAR_ETIQ(0, 0, 'Canal de la Robine', 7, ' transform="translate(171 34) rotate(79.8)"')}
</g>
</g></svg>`;

const NAR_CREU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 2.5h7v6h6v7h-6v6h-7v-6h-6v-7h6z"/></svg>';

/* ---------- the counter ---------- */
// A box on a shelf, standing on y.
const NAR_CAPSA = (x, y, w, h, c) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x + 3} ${y - h + 5}h${w - 6}" stroke="#FFFFFF" stroke-width="1.6"/>`;
// A boiled egg in its egg cup, nightcap on, snoozing on a box of vitamins: a wink for Clara.
const NAR_OU = `<g transform="translate(118 72)"><rect x="-16" y="-24" width="32" height="24" fill="#FFF3C4"/><ellipse cx="-2" cy="-9.4" rx="3.2" ry="4.6" fill="#FFFFFF" stroke-width="1.1"/><path d="M-6.2-6.4H2.2Q2.2-3.6-.9-3.1V-2.5H1.4V-1.4H-5.4V-2.5H-3.1V-3.1Q-6.2-3.6-6.2-6.4Z" fill="#2BA8FF" stroke-width="1.1"/><path d="M.4-12.4Q.6-16.2-3.2-16Q-7.4-15.6-9.4-11.4Q-6.6-13.4-4.4-12.4Z" fill="#FF4F9A" stroke-width="1.1"/><circle cx="-9.8" cy="-10.8" r="1.3" fill="#FFFFFF" stroke-width="1"/><g fill="#1C2147" stroke="none" font-family="M PLUS 2, sans-serif" font-weight="800"><text x="4.5" y="-4" font-size="4">z</text><text x="8.5" y="-8" font-size="5">z</text><text x="0" y="-17.5" font-size="5" text-anchor="middle">VITAMINES</text></g></g>`;
// The pharmacist, a kind woman in a white coat behind her counter, puzzled but patient. A data-cara above her swaps her eyes, brows and mouth: "" calm, dubte, eureka.
const NAR_FARMACEUTICA = `<g class="nar-farmaceutica">
<path d="M222 182V134Q222 112 244 108H280Q302 112 302 134V182Z" fill="#FFFFFF"/>
<path d="M254 108L262 126L270 108Z" fill="#BFF0D6"/><path d="M248 108L262 148L276 108" fill="none"/>
<rect x="281" y="122" width="14" height="8" rx="1.5" fill="#2FBF71"/><path d="M232 134V160M292 134V160" fill="none" stroke-width="1.4"/>
<path d="M236 102Q226 74 236 58Q246 46 262 46Q278 46 288 58Q298 74 288 102Q280 106 272 102H252Q244 106 236 102Z" fill="#8A4B32"/>
<rect x="255" y="96" width="14" height="13" fill="#FFE3CF"/>
<ellipse cx="262" cy="80" rx="21" ry="23" fill="#FFE3CF"/>
<path d="M238 96Q234 56 262 52Q290 56 286 96L280 92Q282 72 276 64Q270 68.5 263 62.5Q256 68.5 249 64Q242 72 244 92Z" fill="#8A4B32"/>
<path d="M243 64Q250 54 262 54" fill="none" stroke="#B9785A" stroke-width="2" stroke-linecap="round"/>
<rect x="272" y="57" width="10" height="3.6" rx="1.8" fill="#2FBF71" stroke-width="1.2" transform="rotate(28 277 58.8)"/>
<path class="nar-celles" d="M249.5 70q3.5-2.6 7 0M267.5 70q3.5-2.6 7 0" fill="none" stroke-width="1.8" stroke-linecap="round"/>
<path class="nar-celles-d" d="M249.5 70.5l7-2.6M267.5 67.9l7 2.6" fill="none" stroke-width="1.8" stroke-linecap="round"/>
<g class="nar-ulls" fill="#1C2147" stroke="none"><ellipse cx="253" cy="79.5" rx="2.5" ry="3.3"/><ellipse cx="271" cy="79.5" rx="2.5" ry="3.3"/><circle cx="253.9" cy="78.3" r=".95" fill="#FFFFFF"/><circle cx="271.9" cy="78.3" r=".95" fill="#FFFFFF"/>
<path d="M247.1 75.4l1.4 1.2q4.5-3.4 9 0M266.5 76.6q4.5-3.4 9 0l1.4-1.2" fill="none" stroke="#1C2147" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>
<path class="nar-ulls-e" d="M249 80.5q4-5 8 0M267 80.5q4-5 8 0" fill="none" stroke-width="2.2" stroke-linecap="round"/>
<g fill="#FF9EC4" stroke="none" opacity=".75"><ellipse cx="249" cy="88" rx="3.6" ry="2"/><ellipse cx="275" cy="88" rx="3.6" ry="2"/></g>
<path d="M262 84q1.8 2.2 0 3.8" fill="none" stroke-width="1.4" stroke-linecap="round"/>
<path class="nar-boca" d="M257.5 93.5q4.5 3.2 9 0" fill="none" stroke-width="1.8" stroke-linecap="round"/>
<path class="nar-boca-e" d="M256 92h12q-1 7.5-6 7.5t-6-7.5z" fill="#D6266F" stroke-width="1.6"/>
<path class="nar-gota" d="M238 58q-5 7 0 9.5q5-2.5 0-9.5z" fill="#A6EBFF" stroke-width="1.4"/>
<g class="nar-q" fill="#FFFFFF" stroke-width="2.4" paint-order="stroke" font-family="Dela Gothic One, sans-serif"><text x="290" y="60" font-size="20">?</text><text x="304" y="44" font-size="14">?</text></g>
<g class="nar-brill" fill="#FFD23F" stroke-width="1.4"><path d="M232 50l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M294 44l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M298 92l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>
</g>`;
const NAR_TAULELL = `<svg viewBox="0 0 360 180" class="nar-svg" aria-hidden="true">
<g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">
<rect width="360" height="180" fill="#E3F7EE" stroke="none"/>
<g stroke="#C6EBD8" stroke-width="1.4">${[20, 60, 100].map(y => `<path d="M0 ${y}H360"/>`).join('')}</g>
${[34, 72, 110].map(y => `<rect x="6" y="${y}" width="150" height="5" fill="#FFFFFF"/>`).join('')}
${NAR_CAPSA(12, 34, 16, 18, '#FF4F9A')}${NAR_CAPSA(30, 34, 22, 14, '#2BA8FF')}${NAR_CAPSA(54, 34, 14, 20, '#FFD23F')}${NAR_CAPSA(70, 34, 24, 16, '#2FBF71')}${NAR_CAPSA(96, 34, 16, 18, '#FFFFFF')}${NAR_CAPSA(114, 34, 20, 12, '#FF4F9A')}${NAR_CAPSA(136, 34, 16, 18, '#2BA8FF')}
${NAR_CAPSA(12, 72, 22, 16, '#2FBF71')}${NAR_CAPSA(36, 72, 14, 20, '#FFFFFF')}${NAR_CAPSA(52, 72, 20, 14, '#FFD23F')}${NAR_CAPSA(74, 72, 24, 18, '#2BA8FF')}${NAR_OU}${NAR_CAPSA(138, 72, 14, 16, '#FF4F9A')}
${NAR_CAPSA(12, 110, 18, 18, '#FFD23F')}${NAR_CAPSA(32, 110, 22, 14, '#FF4F9A')}${NAR_CAPSA(56, 110, 16, 20, '#2FBF71')}${NAR_CAPSA(74, 110, 22, 16, '#FFFFFF')}${NAR_CAPSA(98, 110, 16, 18, '#2BA8FF')}${NAR_CAPSA(116, 110, 20, 12, '#FFD23F')}${NAR_CAPSA(138, 110, 14, 18, '#2FBF71')}
${[56, 96].map(y => `<rect x="306" y="${y}" width="50" height="5" fill="#FFFFFF"/>`).join('')}
${NAR_CAPSA(310, 56, 14, 18, '#2BA8FF')}${NAR_CAPSA(326, 56, 12, 14, '#FFD23F')}${NAR_CAPSA(340, 56, 12, 20, '#FF4F9A')}${NAR_CAPSA(310, 96, 18, 16, '#2FBF71')}${NAR_CAPSA(330, 96, 20, 12, '#FFFFFF')}
<g class="nar-neo" transform="translate(330 22)"><circle r="15" fill="#45FF9A" opacity=".35" stroke="none"/><path d="M-4-12h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#45FF9A"/></g>
${NAR_FARMACEUTICA}
<rect x="-2" y="138" width="364" height="46" fill="#2FBF71"/><rect x="-2" y="132" width="364" height="9" fill="#FFFFFF"/>
<path d="M176 150h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#FFFFFF" stroke-width="1.6"/>
<g transform="translate(330 132)"><path d="M-9 0q0-13 9-13t9 13z" fill="#FFD23F"/><rect x="-11" y="-1" width="22" height="4" rx="1" fill="#1C2147" stroke="none"/><circle cy="-14" r="2.2" fill="#1C2147" stroke="none"/></g>
</g></svg>`;
// Her face for the anime close-up, puzzled, with the mint wall behind her.
const NAR_PP_DUBTE = `<svg viewBox="206 22 112 112" data-cara="dubte" aria-hidden="true"><rect x="206" y="22" width="112" height="112" fill="#E3F7EE"/><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">${NAR_FARMACEUTICA}</g></svg>`;

// The keepsake in the album: the eyecatch card of episode 15. The engine writes "Episodi 15" under it, so its band carries the title.
const NAR_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="La creu verda de la farmàcia de guàrdia, encesa a migdia sota el sol, i una capsa d'ibuprofè">
<defs><linearGradient id="nar-pic-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2BA8FF"/><stop offset=".6" stop-color="#7FD3FF"/><stop offset="1" stop-color="#C9F1FF"/></linearGradient>
<radialGradient id="nar-pic-llum"><stop offset="0" stop-color="#45FF9A" stop-opacity=".8"/><stop offset="1" stop-color="#45FF9A" stop-opacity="0"/></radialGradient></defs>
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#nar-pic-cel)" stroke="none"/>
<g transform="translate(48 34)"><path d="M0-22v-8M0 22v8M-22 0h-8M22 0h8M-16-16l-5-5M16 16l5 5M-16 16l-5 5M16-16l5-5" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/><circle r="15" fill="#FFD23F"/></g>
<g fill="#FFFFFF"><path d="M112 46a8 8 0 0 1 3-15a11 11 0 0 1 19-7a12 12 0 0 1 22 4a8 8 0 0 1 6 18z"/><path d="M226 36a6 6 0 0 1 3-11a9 9 0 0 1 16-5a9 9 0 0 1 15 6a6 6 0 0 1 2 10z"/></g>
<rect x="26" y="68" width="210" height="10" fill="#B99E78"/><rect x="34" y="78" width="194" height="180" fill="#E3D3B5"/>
${[52, 112, 172].map(x => `<rect x="${x}" y="90" width="38" height="28" fill="#A6EBFF"/><path d="M${x + 19} 90V118" stroke-width="1.6"/><path d="M${x + 5} 112l8-14M${x + 24} 112l6-11" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
<rect x="52" y="130" width="158" height="26" fill="#2FBF71"/>
<text x="131" y="148.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="15" fill="#FFFFFF" stroke="none" letter-spacing="1">PHARMACIE</text>
<rect x="46" y="170" width="46" height="70" fill="#BFF0D6"/><path d="M46 194H92M46 218H92" stroke-width="1.6"/>
<rect x="104" y="168" width="64" height="90" fill="#FFF3C4"/><rect x="112" y="178" width="48" height="50" fill="#FFFFFF" stroke-width="1.8"/><circle cx="158" cy="214" r="3" fill="#1C2147" stroke="none"/>
<path d="M228 96H244" stroke-width="3"/>
<g transform="translate(-8 0)">
<circle cx="262" cy="96" r="44" fill="url(#nar-pic-llum)" stroke="none"/>
<path d="M254 72h16v16h16v16h-16v16h-16v-16h-16v-16h16z" fill="#45FF9A" stroke-width="2.6"/>
<g stroke="#45FF9A" stroke-width="3" stroke-linecap="round"><path d="M262 54v-10M298 96h-6M226 74l-6-5M298 66l6-5"/></g>
</g>
<g transform="translate(186 210) rotate(-9)"><rect x="-60" y="-26" width="120" height="52" rx="3" fill="#FFFFFF"/><rect x="-60" y="12" width="120" height="14" fill="#FF4F9A"/>
<text y="-3" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="12.5" fill="#1C2147" stroke="none">IBUPROFÈNE</text>
<text y="9" text-anchor="middle" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="8" fill="#1C2147" stroke="none">400 mg</text></g>
<g fill="#FFD23F" stroke-width="2"><path d="M246 166l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M126 196l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="282" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="18" fill="#FFFFFF" stroke="none">La farmàcia de Narbona</text>
</g></svg>`;

const narHora = m => `${Math.floor(m / 60) % 24}:${String(Math.floor(m % 60)).padStart(2, '0')}`;

/* ---------- the game ---------- */
JOCS.narbona = {
  pic: NAR_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-narbona" data-fase="0" data-nivell="0"><div class="nar-stage"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="nar-panel"></div></div>`;
    const root = $('.j-narbona', el), stage = $('.nar-stage', root), panel = $('.nar-panel', root), vn = $('.vn', root);
    const timers = new Set(), anims = new Set();
    let alive = true, onKey = null, who = '', llegit = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    const say = (s, w = 'adria') => {
      if (w !== who) { who = w; $('.vn-face', root).innerHTML = face(w); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
      llegit = performance.now() + 1050 + 40 * s.length;
    };
    // The ms the line on screen still needs to be read (a second, and 40 ms a character): no timer replaces a line before that.
    const falta = () => Math.max(0, llegit - performance.now());
    // Story waits for her "Següent" (seguent, in app.js) on the talk box, for its line or for the pharmacist's bubble above it;
    // nothing of the game runs meanwhile.
    const seg = () => seguent(vn).then(() => { llegit = 0; });
    const conta = (s, w) => { say(s, w); return seg(); };
    // A message from Clara, in the room: the phone chirps.
    const sms = s => { say(s, 'clara'); tone(1320, 0.07, 'sine', 0, 0.08); tone(1760, 0.1, 'sine', 0.08, 0.08); };
    // The card between phases. Its button is the tap that wakes the sound on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="nar-carta"><p class="nar-carta-n">${t.fase.replace('{n}', n)}</p><p class="nar-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.nar-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.nar-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    const handler = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // A tap elsewhere takes the focus off the card's button; Enter still presses it.
      const go = $('.nar-carta .btn, .nar-fi', root);
      if (go) { if ((e.key === 'Enter' || e.key === ' ') && document.activeElement !== go && !e.target.closest?.('button, a')) { e.preventDefault(); go.click(); } return; }
      onKey?.(e);
    };
    document.addEventListener('keydown', handler);

    /* Phase 1: the town at lunchtime. Find the one pharmacy still open before it shuts too: lit crosses are seen from nearby, notes on the doors say where it is. */
    function mapa() {
      root.dataset.fase = 1;
      stage.innerHTML = `<div class="nar-mapa" role="group" aria-label="${t.mapa}">${NAR_MAPA}${NAR_LLOCS.map(([x, y], i) => `<button type="button" class="nar-farma" data-i="${i}" style="left:${x / 3.6}%;top:${y / 1.8}%"><kbd>${i + 1}</kbd>${NAR_CREU}</button>`).join('')}<div class="nar-jo">${face('adria')}</div></div>`;
      panel.innerHTML = `<div class="nar-hud"><p><b class="nar-hora"></b><span class="nar-tanca"></span></p><div class="nar-barra"><i></i></div></div><div class="nar-porta" aria-live="polite"></div>`;
      const jo = $('.nar-jo', stage), btns = $$('.nar-farma', stage), porta = $('.nar-porta', panel);
      // F: what Adrià knows of each pharmacy. obe: the open one (-1 until settled). aqui: where he stands (-1 the Airbnb). used: minutes gone since NAR_INICI.
      let F, obe, aqui, used, last, tick = null, anar = null, sabut, avisos;
      const posa = p => { jo.style.left = p[0] / 3.6 + '%'; jo.style.top = p[1] / 1.8 + '%'; };
      const pinta = () => btns.forEach((b, i) => {
        const e = lvl() === 2 && i === obe ? 'oberta' : F[i].estat;
        b.dataset.estat = e; b.classList.toggle('nar-toca', lvl() === 2 && i === obe);
        b.setAttribute('aria-label', `${i + 1}: ${t.noms[i]}, ${t.estats[e]}`);
      });
      const hora = () => {
        const lim = NAR.temps[lvl()];
        $('.nar-hora', panel).textContent = narHora(NAR_INICI + Math.min(used, lim));
        const h = narHora(NAR_INICI + lim);
        $('.nar-tanca', panel).textContent = t.tanca.replace('{h}', h);
        $$('.nar-h', porta).forEach(s => s.textContent = h);
        $('.nar-barra i', panel).style.width = Math.max(0, 1 - used / lim) * 100 + '%';
        root.classList.toggle('nar-poc', !!tick && used / lim > 0.8);
        pinta();
      };
      // What can be seen from where he stands: a lit cross or a dark one. True when the open one comes into sight.
      const mira = p => {
        let nova = false;
        F.forEach((f, i) => { if (f.estat === '?' && narDist(p, NAR_LLOCS[i]) <= NAR.vista) { f.estat = i === obe ? 'oberta' : 'tancada'; nova ||= i === obe; } });
        pinta();
        return nova;
      };
      // Settles the open one, standing at door i (-1 the Airbnb): never that door nor one he has seen shut or can see from the Airbnb,
      // and one he can still reach in time from there. Nothing he has seen so far tells it apart, so it is never rigged.
      function obri(i) {
        const p = i < 0 ? NAR_CASA : NAR_LLOCS[i];
        const c = F.map((f, k) => k).filter(k => k !== i && F[k].estat === '?' && narDist(NAR_CASA, NAR_LLOCS[k]) > NAR.vista);
        const a = c.filter(k => used + narLlarg(narCami(p, NAR_LLOCS[k])) / NAR.pas <= NAR.temps[lvl()] - NAR.marge);
        obe = pick(a.length ? a : c);
        // Two closed doors carry the note to the duty pharmacy (from level 1, every one does); the rest, a useless one.
        shuffle(F.map((f, k) => k).filter(k => k !== obe)).slice(0, 2).forEach(k => F[k].garde = true);
      }
      function migdia() {
        F = NAR_LLOCS.map(() => ({ estat: '?', vist: false, garde: false }));
        const duds = shuffle([...t.duds]); F.forEach((f, i) => f.dud = duds[i % duds.length]);
        aqui = -1; used = 0; sabut = false; avisos = 0; obe = -1;
        // The first door he walks to is always shut: the open one is settled when he gets there. Marked in yellow (level 2), it is known at once.
        if (lvl() === 2) obri(-1);
        posa(NAR_CASA); mira(NAR_CASA); hora();
        porta.innerHTML = `<p class="nar-buida">${t.tria}</p>`;
      }
      function engega() {
        last = Date.now();
        tick = every(() => {
          const n = Date.now(), dt = n - last; last = n;
          if (anar) { const d = Math.min(anar.left, anar.min * dt / anar.dur); anar.left -= d; used += d; } else used += dt / NAR.quiet[lvl()];
          hora();
          const lim = NAR.temps[lvl()];
          // Her messages and the bells let the line on screen have its reading time; a message never comes mid-walk, where the next door would cut it.
          if (!anar && !falta() && (avisos === 0 && used > lim * 0.45 || avisos === 1 && used > lim * 0.75)) sms(t.sms[avisos++]);
          if (used >= lim && !falta()) campanes();
        }, 200);
      }
      function ves(i) {
        if (!tick || anar) return;
        if (i === aqui) return arribat(i, true);
        const from = aqui < 0 ? NAR_CASA : NAR_LLOCS[aqui], cami = narCami(from, NAR_LLOCS[i]), llarg = narLlarg(cami);
        const dur = calm ? 300 : Math.max(500, llarg * NAR.ms);
        anar = { min: llarg / NAR.pas, left: llarg / NAR.pas, dur };
        sfx.tap(); porta.innerHTML = `<p class="nar-buida">${t.camina}</p>`;
        if (!calm) {
          let fet = 0;
          const offs = cami.map((p, k) => k ? (fet += narDist(cami[k - 1], p)) / llarg : 0);
          const a = jo.animate(cami.map((p, k) => ({ left: p[0] / 3.6 + '%', top: p[1] / 1.8 + '%', offset: offs[k] })), { duration: dur, easing: 'linear' });
          anims.add(a); a.onfinish = a.oncancel = () => anims.delete(a);
        }
        posa(NAR_LLOCS[i]); jo.classList.add('nar-camina');
        anar.passos = every(() => { hiss(0.03, 0.05, 2500); }, 240);
        anar.fi = later(() => { stop(anar.passos); used += anar.left; anar = null; jo.classList.remove('nar-camina'); aqui = i; arribat(i); }, dur);
      }
      function arribat(i, torna) {
        if (obe < 0) obri(i);
        if (i === obe) return oberta();
        // Only a door whose note he has already read is a wasted trip; one seen closed from afar is still worth reading.
        const f = F[i], sabia = f.vist;
        f.vist = true; f.estat = 'tancada';
        // hora() fills in the hour, so it follows the level if this very visit makes the game easier.
        const nota = f.garde || lvl() >= 1 ? t.garde.replace('{on}', t.on[obe]).replace('{h}', '<span class="nar-h"></span>') : f.dud[0];
        porta.innerHTML = `<p class="nar-rotul">${t.noms[i]}</p><p class="nar-cartell">${t.ferme}</p><p class="nar-nota">${nota}</p>`;
        if (torna) return hora();
        snd('narbona-porta', 1, 0.9 + Math.random() * 0.2);
        if (sabia) { fail(); say(t.repetida); }
        else if (sabut) { fail(); say(t.ignora); }
        else if (f.garde || lvl() >= 1) { sabut = true; say(pick(t.llegeix)); hiss(0.18, 0.06, 3000); }
        else say(f.dud[1]);
        // Once the door's line has been read, if he is still standing there.
        if (mira(NAR_LLOCS[i])) later(() => { if (tick && !anar && aqui === i && !falta()) { say(t.creu); [1568, 2093].forEach((fr, k) => tone(fr, 0.14, 'sine', k * 0.09, 0.08)); } }, falta() + 20);
        hora();
      }
      async function oberta() {
        stop(tick); tick = null; F[obe].estat = 'oberta'; pinta();
        porta.innerHTML = `<p class="nar-rotul">${t.noms[obe]}</p><p class="nar-cartell nar-ouvert">${t.ouvert}</p><p class="nar-nota">${t.dins}</p>`;
        root.classList.add('nar-trobada');
        [659, 523].forEach((f, k) => tone(f, 0.6, 'sine', k * 0.28, 0.12));
        primerPla('adria', t.ppObert);
        await conta(t.oberta);
        // The card's button is the wait of her message.
        sms(t.recepta); card(2, taulell);
      }
      // 12:50 (or later when it is easier) and still nothing: midday starts again, like in an anime.
      async function campanes() {
        stop(tick); tick = null; used = NAR.temps[lvl()]; hora();
        if (anar) { anims.forEach(a => a.cancel()); stop(anar.passos); stop(anar.fi); anar = null; jo.classList.remove('nar-camina'); }
        fail(); pinta();
        [0, 0.9, 1.8].forEach(k => { tone(392, 1.4, 'sine', k, 0.16); tone(784, 0.9, 'triangle', k, 0.04); });
        stage.insertAdjacentHTML('beforeend', `<div class="nar-rebobina"><b>${narHora(NAR_INICI)}</b><span>${t.bucle}</span></div>`);
        await conta(t.campanes);
        $('.nar-rebobina', stage)?.remove(); migdia(); engega();
      }
      btns.forEach(b => b.onclick = () => ves(+b.dataset.i));
      onKey = e => { const i = '12345'.indexOf(e.key); if (i >= 0 && e.key) { e.preventDefault(); ves(i); } };
      migdia(); sms(t.avis);
      // The clock starts once she has read what to look for.
      card(1, async () => { await conta(t.surt); engega(); });
    }

    /* Phase 2: the counter. Answer what the pharmacist (she) asks, in every language at once, then say the word. */
    function taulell() {
      root.dataset.fase = 2; root.classList.remove('nar-trobada');
      stage.innerHTML = `${NAR_TAULELL}<p class="nar-bafarada" aria-live="polite"></p><div class="nar-prods"></div>`;
      panel.innerHTML = `<p class="nar-sms"><span class="nar-sms-cara">${face('clara')}</span><span><b>${t.clara}:</b> ${t.recordatori}</span></p><div class="nar-opcions"></div>`;
      const baf = $('.nar-bafarada', stage), prods = $('.nar-prods', stage), box = $('.nar-opcions', panel);
      let q = 0, cur, lock = true, k = 0, fitxes = [], dubtat = false;
      const cara = c => { stage.dataset.cara = c; };
      const diu = s => {
        baf.textContent = s; baf.classList.remove('nar-pop'); void baf.offsetWidth; baf.classList.add('nar-pop');
        [0, 0.07, 0.14].forEach(d => tone(170 + Math.random() * 70, 0.05, 'square', d, 0.025));
      };
      const producte = (nom, gran) => {
        prods.insertAdjacentHTML('beforeend', `<span class="nar-prod${gran ? ' nar-ibu' : ''}">${nom}</span>`);
        while (prods.children.length > 3) prods.firstElementChild.remove();
        tone(520, 0.08, 'triangle', 0, 0.08);
      };
      function pregunta() {
        const Q = t.qs[q];
        // Each answer keeps its place on screen while the wrong ones drop out.
        cur = { Q, mal: shuffle([...Q.mal]), lloc: new Map([Q.ok, ...Q.mal].map(o => [o, Math.random()])) };
        diu(Q.q); cara(''); lock = false; opcions();
      }
      function opcions() {
        const list = [cur.Q.ok, ...cur.mal.slice(0, NAR.opcions[lvl()] - 1)].sort((a, b) => cur.lloc.get(a) - cur.lloc.get(b));
        box.innerHTML = list.map((o, j) => `<button type="button" class="nar-opcio${o === cur.Q.ok && lvl() === 2 ? ' nar-toca' : ''}" data-j="${j}"><kbd>${j + 1}</kbd><span>${o[0]}</span></button>`).join('');
        $$('.nar-opcio', box).forEach(b => b.onclick = () => tria(list[+b.dataset.j]));
      }
      function tria(o) {
        if (lock || !o) return;
        lock = true; $$('.nar-opcio', box).forEach(b => b.disabled = true);
        if (o === cur.Q.ok) {
          sfx.tap(); [523, 784].forEach((f, j) => tone(f, 0.16, 'triangle', j * 0.08, 0.12));
          diu(o[1]); cara('eureka');
          return seg().then(() => ++q < t.qs.length ? pregunta() : paraula());
        }
        fail(); diu(o[1]); cara('dubte');
        // Her puzzled close-up, the first time only; her reply stays in the bubble above it, and what Adrià makes of it in the talk box.
        if (!dubtat) { dubtat = true; primerPla(NAR_PP_DUBTE, t.ppDubte); }
        if (o[3]) producte(o[3]);
        cur.mal.splice(cur.mal.indexOf(o), 1);
        conta(o[2]).then(() => { diu(cur.Q.q); cara(''); lock = false; opcions(); });
      }
      function paraula() {
        cara(''); say(t.paraula); k = 0;
        box.innerHTML = `<p class="nar-paraula" aria-live="polite"></p><div class="nar-sils"></div>`;
        mostra(); barreja(); lock = false;
      }
      const mostra = () => { $('.nar-paraula', box).innerHTML = t.sils.map((s, j) => `<span${j < k ? ' class="nar-dita"' : ''}>${j < k ? s : '?'}</span>`).join(''); };
      function barreja() {
        fitxes = shuffle([...t.sils, ...t.esquers.slice(0, NAR.esquers[lvl()])]);
        $('.nar-sils', box).innerHTML = fitxes.map((s, j) => `<button type="button" class="nar-sil" data-j="${j}"><kbd>${j + 1}</kbd>${s}</button>`).join('');
        $$('.nar-sil', box).forEach(b => b.onclick = () => sil(+b.dataset.j));
        marca();
      }
      const marca = () => $$('.nar-sil', box).forEach(b => b.classList.toggle('nar-toca', lvl() === 2 && !b.disabled && fitxes[b.dataset.j] === t.sils[k]));
      function sil(j) {
        const b = $(`.nar-sil[data-j="${j}"]`, box);
        if (lock || !b || b.disabled) return;
        if (fitxes[j] === t.sils[k]) {
          b.disabled = true; k++; mostra(); marca();
          tone(300 + k * 90, 0.18, 'triangle', 0, 0.14);
          const dit = t.sils.slice(0, k).join('').toLowerCase();
          if (k === t.sils.length) return eureka();
          diu(dit[0].toUpperCase() + dit.slice(1) + '…\u00a0?');
          return;
        }
        lock = true; fail();
        const w = (t.sils.slice(0, k).join('') + fitxes[j]).toLowerCase();
        diu(t.quin.replace('{w}', w[0].toUpperCase() + w.slice(1))); cara('dubte');
        conta(t.silMal).then(() => { k = 0; cara(''); diu(t.qs[t.qs.length - 1].ok[1]); mostra(); barreja(); lock = false; });
      }
      function eureka() {
        // The word was the game: it is won, and what follows is the ending.
        lock = true; api.guanyat(); cara('eureka'); say(t.crit);
        stage.insertAdjacentHTML('beforeend', `<p class="nar-crit">${t.crit}</p>`);
        [523, 659, 784, 1047].forEach((f, j) => tone(f, 0.28, 'triangle', j * 0.08, 0.14));
        diu(t.eureka);
        // The shout covers her bubble while it lasts: "Següent" comes once it has cleared.
        later(async () => {
          $('.nar-crit', stage)?.remove(); await seg();
          producte(t.ibu, true); snd('caixa'); diu(t.cobra); await seg();
          sms(t.torna); await seg();
          // The end button is the wait of his last line; a press does not count while his close-up crosses.
          say(t.fi); sfx.fanfare(); primerPla('adria', t.ppFi);
          box.innerHTML = `<button type="button" class="btn nar-fi">${t.boto}</button>`;
          const b = $('.nar-fi', box); b.onclick = () => { if (!$('main .game .pp')) api.win(); }; b.focus({ preventScroll: true });
        }, 1800);
      }
      onKey = e => {
        const j = '1234567'.indexOf(e.key);
        if (j < 0 || !e.key) return;
        e.preventDefault();
        if ($('.nar-sils', box)) sil(j); else $$('.nar-opcio', box)[j]?.click();
      };
      snd('narbona-timbre'); conta(t.entra).then(pregunta);
    }

    lvl(); mapa();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); anims.forEach(a => a.cancel()); document.removeEventListener('keydown', handler); };
  }
};
