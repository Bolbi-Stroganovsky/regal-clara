// Day 22: Sofia. The flat they booked whole was one room in a shared flat, so going to the bathroom became a stealth mission.
// Three phases: down the corridor, the noises in the bathroom while the TV covers them, and back. The tenants are only ever heard.
// The engine (app.js) provides T, JOCS, $, $$, pick, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent.

T.sofia = {
  title: 'El bany de Sofia',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: 'Vam reservar un pis sencer i era una habitació. Ves al bany i torna sense que et vegin els companys de pis.',
  hints: [
    "Ara tarden més a obrir. No corris, que el terra grinyola, i amaga't si sents algú. Al bany, quan la tele cridi.",
    "Ara et marco amb un «!» qui s'aixeca, i el botó es posa groc quan pots passar."
  ],
  peu: "Sofia: l'anunci el vam llegir tots dos i deia «pis sencer». Dels companys de pis només en vam conèixer les portes.",
  aria: "Passadís d'un pis compartit, de nit. L'habitació és a l'esquerra i el bany al fons, a la dreta.",
  ariaBany: 'El bany: la cisterna amb cadena, la pica i la porta amb pestell. La tele se sent a través de la paret.',
  fase: 'Fase {n} de 3',
  fases: ["L'anada", 'El bany', 'La tornada'],
  // The button that starts each phase.
  som: ['Surt de puntetes', 'Tanca el pestell', 'Cap a l\'habitació'],
  adria: 'Adrià',
  clara: 'Clara',

  // The corridor from the room (0) to the bathroom (8): short names on the buttons, long ones in the status line.
  noms: ['Habitació', 'Penjador', 'Porta', 'Planta', 'Sala', 'Passadís', 'Porta', 'Cortina', 'Bany'],
  llocs: ["A l'habitació", 'Darrere el penjador', "Davant d'una porta", 'Darrere la planta', 'Davant la sala', 'Al mig del passadís', "Davant de l'altra porta", 'Darrere la cortina', 'Al bany'],
  amagada: 'Amagada',
  vista: 'A la vista',
  pas: 'Pas cap a: {n}',
  // What is heard, written on the scene like a manga.
  so: { llum: 'clic', tele: 'clic', tos: 'ehem!', passos: 'pas, pas', maneta: 'nyic', obre: 'NYIIIC', tanca: 'clac', sofa: 'nyec', ring: '♪ ring ring ♪', terra: 'NYEEEC' },
  // What a tenant says from the doorway on seeing her: "Good evening?", "Hello?", "Who is there?"
  veus: ['Добър вечер?', 'Здравейте?', 'Кой е там?'],

  // Phase 1: going.
  comenca: "Psst. El bany és al fons. Passa quan no se senti res, i si sents alguna cosa, amaga't.",
  avisos: { llum: "Llum sota la porta. Algú s'ha despertat.", tele: 'La tele ha callat. Mal senyal.', tos: "Aquesta tos… Amaga't!" },
  salvada: ["Ni t'han vist.", 'Com una ninja.', 'Ni rastre de tu.'],
  // A step taken too soon after the last one: the floor creaks and wakes the doors nearby.
  grinyol: ['Més a poc a poc, que el terra grinyola!', 'Shh! Aquest parquet ens delata.'],
  pillada: ['Retirada! Que no et vegin la cara.', 'Enrere, enrere!', 'Fes veure que ets un fantasma.'],
  arriba: 'Bany. Pestell. Respira.',

  // Phase 2: the bathroom, where every noise has to hide under the TV.
  bany: 'La cadena es deu sentir des de Plovdiv. Millor quan la tele cridi.',
  tele: 'La tele de la sala',
  fluix: 'Fluixet',
  fort: 'A tot drap!',
  crides: ['GOOOL!', 'APLAUDIMENTS', '♫ TXALGA ♫', 'RIALLES'],
  murmuri: 'bla, bla…',
  accions: { cadena: 'Tira la cadena', aixeta: "Renta't les mans", pestell: 'Obre el pestell' },
  onomes: { cadena: 'XOOOF', aixeta: 'xxxx', pestell: 'clac' },
  tapat: ['Tapat per la tele.', 'Ningú no ha sentit res.', 'Silenci de professional.'],
  toc: 'toc, toc',
  // "Is anyone there?"
  qui: 'Има ли някой?',
  quieta: '…Ni respiro.',
  marxa: "Pas, pas… Se n'ha anat. Ara, quan la tele cridi.",
  neta: 'Fet. Ara, a tornar.',

  // Phase 3: coming back.
  torna: "T'espero a l'habitació. Et cobreixo des d'aquí, sota el llençol.",
  mobil: 'Ui. El meu mòbil. Perdó, perdó, perdó!',
  casa: 'Ho has aconseguit! I encara no sabem quina cara fan.',
  final: 'I la propera vegada, el mòbil en silenci.',
  fi: "Fi de l'episodi",
  // The anime close-ups: a short shout over the line the talk box already says.
  pp: { bany: 'Uf, ja hi soc!', quieta: 'Ni respiro!', mobil: 'El mòbil, en silenci!' }
};

Object.assign(SONS, { vater: [1, 1], 'sofia-porta': [1, 0.95], 'sofia-toc': [1, 0.98], 'sofia-aigua': [1, 1] });

/* ---------- the corridor ---------- */
const SOF_X = [20, 60, 100, 140, 180, 220, 260, 300, 340];
// The room, the kitchen curtain and the bathroom are doorways, further back than the corridor.
const SOF_Y = [134, 158, 158, 158, 158, 158, 158, 134, 134];
// r: a room, never seen; h: a hiding place; o: open corridor, seen by an open door that covers it.
const SOF_KIND = 'rhohooohr';
// The three tenants: where they are (x, and the spot in front), how they first give themselves away, and which spots their open door lights.
const SOF_FONTS = [
  { id: 'p1', x: 100, at: 2, veu: 'llum', cobreix: [2] },
  { id: 'sala', x: 180, at: 4, veu: 'tele', cobreix: [4, 5] },
  { id: 'p2', x: 260, at: 6, veu: 'tos', cobreix: [5, 6] }
];
// What each tenant shows at each stage (0 idle, 1-3 warnings, 4 open): l light, m handle down, o open, t TV on.
const SOF_VIS = { llum: ['', 'l', 'l', 'lm', 'lo'], tos: ['', '', 'l', 'lm', 'lo'], tele: ['t', '', '', 'l', 'lo'] };

// Clara in a hamster-hood blanket and slippers, feet at 0,0, facing right.
const SOF_CLARA = `<g class="sof-cos">
<ellipse cx="0" cy="0" rx="12" ry="2.8" fill="rgb(28 33 71 / .35)" stroke="none"/>
<ellipse cx="-5" cy="-2.4" rx="4.6" ry="2.6" fill="#FF79B4"/><ellipse cx="5" cy="-2.4" rx="4.6" ry="2.6" fill="#FF79B4"/>
<circle cx="-12.5" cy="-11" r="2.8" fill="#FFF3DC" stroke-width="1.4"/>
<path d="M-12 -4Q-14.5 -21 -7 -28H7Q14.5 -21 12 -4Q0 -1 -12 -4Z" fill="#F4B860"/>
<path d="M-6 -5Q-7 -16 0 -19Q7 -16 6 -5Q0 -3.5 -6 -5Z" fill="#FFF3DC" stroke-width="1.4"/>
<circle cx="-9" cy="-46" r="4.4" fill="#F4B860"/><circle cx="9" cy="-46" r="4.4" fill="#F4B860"/>
<circle cx="-9" cy="-46" r="2" fill="#FF9EC4" stroke="none"/><circle cx="9" cy="-46" r="2" fill="#FF9EC4" stroke="none"/>
<path d="M-13.5 -30Q-15 -49.5 0 -50Q15 -49.5 13.5 -30Q12 -26 8 -26H-8Q-12 -26 -13.5 -30Z" fill="#F4B860"/>
<ellipse cx="0.5" cy="-35" rx="9.6" ry="9" fill="#FFE3CF"/>
<path d="M-9 -34Q-10 -44 0.5 -44.5Q11 -44 10 -34Q8 -40 4 -39.5Q2 -42.5 -1 -39.5Q-5 -41 -9 -34Z" fill="#8A4526"/>
<g fill="#1C2147" stroke="none"><ellipse cx="-2" cy="-34" rx="1.8" ry="2.6"/><ellipse cx="5" cy="-34" rx="1.8" ry="2.6"/><circle cx="-1.4" cy="-35.2" r=".7" fill="#FFFFFF"/><circle cx="5.6" cy="-35.2" r=".7" fill="#FFFFFF"/></g>
<g fill="#FF79B4" stroke="none" opacity=".75"><ellipse cx="-5.5" cy="-30.4" rx="2" ry="1"/><ellipse cx="8" cy="-30.4" rx="2" ry="1"/></g>
<path class="sof-boca" d="M0.5 -29.6q1.6 1.1 3.2 0" fill="none" stroke-width="1.3"/>
<ellipse class="sof-boca-o" cx="2" cy="-29" rx="1.5" ry="1.9" fill="#1C2147" stroke="none"/>
<circle cx="-4" cy="-18" r="2.6" fill="#FFE3CF" stroke-width="1.4"/><circle cx="4" cy="-18" r="2.6" fill="#FFE3CF" stroke-width="1.4"/>
</g>`;
// Over her head: a sweat drop when hiding, "!!" when seen.
const SOF_CLARA_FX = `<path class="sof-gota" d="M14 -46q3.5 4.5 0 7q-3.5-2.5 0-7z" fill="#A6EBFF" stroke-width="1.2"/><text class="sof-xoc" y="-54" text-anchor="middle">!!</text>`;
// Drawn over the hiding places: her dashed outline and her eyes peeking, so she is never lost behind the plant.
const SOF_OMBRA = `<g class="sof-ombra"><g class="sof-gira"><g class="sof-cos"><g fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3 2.5"><path d="M-12 -4Q-14.5 -21 -13.5 -30Q-15 -49.5 0 -50Q15 -49.5 13.5 -30Q14.5 -21 12 -4Q0 -1 -12 -4Z"/><path d="M-12.6 -48.6A4.4 4.4 0 1 1 -5 -48.4M5 -48.4A4.4 4.4 0 1 1 12.6 -48.6"/></g>
<g stroke="none"><ellipse cx="-2" cy="-34" rx="2.3" ry="3.1" fill="#FFFFFF"/><ellipse cx="5" cy="-34" rx="2.3" ry="3.1" fill="#FFFFFF"/><circle cx="-1.4" cy="-33.6" r="1.4" fill="#1C2147"/><circle cx="5.6" cy="-33.6" r="1.4" fill="#1C2147"/></g></g></g></g>`;

const SOF_ALERTA = x => `<g class="sof-alerta" transform="translate(${x} 17)"><g class="sof-pols"><circle r="9" fill="#FFD23F"/><text y="5" class="sof-excl" text-anchor="middle">!</text></g></g>`;
// A tenant's door: the lit room behind, the leaf that swings open, the handle and the light under it.
const SOF_PORTA = x => `<rect x="${x - 17}" y="42" width="34" height="90" fill="#2A3470"/><rect x="${x - 14}" y="45" width="28" height="87" fill="#FFE7A0"/>
<g class="sof-fulla"><rect x="${x - 14}" y="45" width="28" height="87" fill="#B9B4E0"/><rect x="${x - 10}" y="51" width="20" height="30" rx="2" fill="none" stroke-width="1.6"/><rect x="${x - 10}" y="88" width="20" height="36" rx="2" fill="none" stroke-width="1.6"/>
<g class="sof-maneta"><rect x="${x + 6}" y="87.6" width="8" height="3.4" rx="1.5" fill="#FFD23F" stroke-width="1.4"/></g><circle cx="${x + 7.5}" cy="89.3" r="2" fill="#FFD23F" stroke-width="1.4"/></g>
<rect class="sof-ratlla" x="${x - 14}" y="128.5" width="28" height="3.5" fill="#FFD23F" stroke="none"/>`;
const SOF_CON = pts => `<polygon class="sof-con" points="${pts}" fill="#FFE27A" stroke="#FFE27A" stroke-width="1.6" stroke-dasharray="4 4"/>`;

const SOF_PASSADIS = `<svg viewBox="0 0 360 170" class="sof-svg" aria-hidden="true">
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="132" fill="#3E4C93" stroke="none"/>
<g fill="#4659A6" stroke="none">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 18 + 6}" y="8" width="6" height="118"/>`).join('')}</g>
<rect width="360" height="8" fill="#1C2147" stroke="none"/>
<rect y="124" width="360" height="8" fill="#D7E6FF"/>
<rect y="132" width="360" height="38" fill="#7A5446"/>
<path d="M0 146H360M0 159H360M30 132v14M110 132v14M190 132v14M270 132v14M70 146v13M150 146v13M230 146v13M310 146v13" stroke="#5E3E33" stroke-width="1.4" fill="none"/>
<g class="sof-hab"><rect x="3" y="42" width="34" height="90" fill="#2A3470"/><rect x="6" y="45" width="28" height="87" fill="#151A3D"/><path d="M6 45L15 49V128L6 132Z" fill="#B9B4E0"/>
<g class="sof-ulls-adria" stroke="none"><ellipse cx="23" cy="80" rx="2.6" ry="3.2" fill="#FFFFFF"/><ellipse cx="30" cy="80" rx="2.6" ry="3.2" fill="#FFFFFF"/><circle cx="23.8" cy="80.8" r="1.4" fill="#1C2147"/><circle cx="30.8" cy="80.8" r="1.4" fill="#1C2147"/></g></g>
<rect x="207" y="58" width="26" height="22" fill="#FFE7A0"/><path d="M211 77h18v-5h-18z" fill="#FFFFFF" stroke-width="1.2"/><path d="M214 72q6-10 12 0z" fill="#FFD23F" stroke-width="1.2"/><path d="M210.5 73q2.5-5 5 0zM224.5 73q2.5-5 5 0z" fill="#FFD23F" stroke-width="1"/><path d="M220 60.5v3" stroke-width="1"/>
<rect x="205" y="100" width="30" height="20" rx="2" fill="#D7E6FF"/><path d="M211 102v16M217 102v16M223 102v16M229 102v16" stroke-width="1.2"/>
<rect x="283" y="42" width="34" height="90" fill="#2A3470"/><rect x="286" y="45" width="28" height="87" fill="#151A3D"/>
<rect x="323" y="42" width="34" height="90" fill="#2A3470"/><rect x="326" y="45" width="28" height="87" fill="#FFFFFF"/>
<g class="sof-fulla-bany"><rect x="326" y="45" width="28" height="87" fill="#9FD7C9"/><rect x="329" y="56" width="22" height="11" rx="2" fill="#FFFFFF" stroke-width="1.4"/><text x="340" y="64.4" class="sof-retol" text-anchor="middle">БАНЯ</text><circle cx="348" cy="90" r="2" fill="#FFD23F" stroke-width="1.4"/></g>
<g class="sof-font" data-f="p1">${SOF_PORTA(100)}${SOF_CON('86,132 114,132 126,170 74,170')}${SOF_ALERTA(100)}</g>
<g class="sof-font" data-f="sala"><rect x="158" y="40" width="44" height="92" fill="#2A3470"/><rect x="161" y="43" width="38" height="89" fill="#151A3D"/>
<rect class="sof-tv" x="161" y="43" width="38" height="89" fill="#5FB4FF" stroke="none"/><rect class="sof-lampada" x="161" y="43" width="38" height="89" fill="#FFE7A0" stroke="none"/>
<path d="M174 43v8M168 57h12l-3-6h-6z" fill="#FF79B4" stroke-width="1.6"/><path d="M163 132v-16q0-5 5-5h24q5 0 5 5v16z" fill="#2E2660"/>
${SOF_CON('161,132 199,132 244,170 158,170')}${SOF_ALERTA(180)}</g>
<g class="sof-font" data-f="p2">${SOF_PORTA(260)}${SOF_CON('246,132 274,132 280,170 200,170')}${SOF_ALERTA(260)}</g>
<g class="sof-meta" transform="translate(340 30)"><g class="sof-bota"><path d="M-8 -7H8L0 4Z" fill="#FFD23F"/></g></g>
<g class="sof-clara" stroke-width="1.7"><g class="sof-gira">${SOF_CLARA}${SOF_CLARA_FX}</g></g>
<g><path d="M60 72V156M48 162L60 151L72 162" fill="none" stroke-width="3"/><circle cx="60" cy="69" r="5" fill="#2A3470"/>
<path d="M47 84Q46 79 52 78H59V146Q52 151 46 147Z" fill="#FF4F9A"/><path d="M61 78H68Q74 79 73 85L75 148Q68 152 61 148Z" fill="#4563C2"/><path d="M54 79Q60 90 66 79L64 120H56Z" fill="#FFD23F"/></g>
<g><g fill="#3BAA6E"><path d="M140 138Q113 137 108 109Q131 104 140 138Z"/><path d="M140 138Q167 137 172 109Q149 104 140 138Z"/><path d="M140 138Q120 119 127 92Q147 103 140 138Z"/><path d="M140 138Q160 119 153 92Q133 103 140 138Z"/></g>
<path d="M140 136L116 112M140 136L164 112M140 136L130 98M140 136L150 98" fill="none" stroke-width="1.3"/><path d="M127 138H153L150 160H130Z" fill="#FF79B4"/><rect x="125" y="134" width="30" height="6" fill="#FF4F9A"/></g>
<g><rect x="284" y="42" width="32" height="5" fill="#8A4526"/>${['#FF4F9A', '#FFD23F', '#2BA8FF', '#FF4F9A', '#FFD23F'].map((c, i) => `<path d="M${287 + i * 5.6} 47h5v80q-2.5 3-5 0z" fill="${c}" stroke-width="1.3"/>`).join('')}</g>
${SOF_OMBRA}
<g class="sof-fx"></g>
</g></svg>`;

/* ---------- the bathroom ---------- */
const SOF_LAVABO = `<svg viewBox="0 0 360 170" class="sof-svg" aria-hidden="true">
<defs><pattern id="sof-raj" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#E9F2FF"/><path d="M16 0V16H0" fill="none" stroke="#B5C9EE" stroke-width="1.2"/></pattern></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="132" fill="url(#sof-raj)" stroke="none"/>
<rect y="132" width="360" height="38" fill="#8FB5F0"/><path d="M0 151H360M40 132v38M120 132v38M200 132v38M280 132v38" stroke="#6E94D6" stroke-width="1.3" fill="none"/>
<g class="sof-porta-bany"><rect x="8" y="38" width="40" height="94" fill="#2A3470"/><rect x="11" y="41" width="34" height="91" fill="#9FD7C9"/><circle cx="18" cy="88" r="2.2" fill="#FFD23F" stroke-width="1.4"/>
<rect x="36" y="80" width="12" height="10" rx="2" fill="#D7E6FF" stroke-width="1.4"/><g class="sof-pestell"><rect x="31" y="83" width="13" height="4" rx="2" fill="#FFD23F" stroke-width="1.4"/></g></g>
<g class="sof-ones" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"><path d="M56 78q6 9 0 18"/><path d="M64 72q10 15 0 30"/><path d="M72 66q14 21 0 42"/></g>
<rect x="96" y="20" width="44" height="17" rx="3" fill="#FFFFFF"/><path d="M103 37V76" stroke-width="3"/>
<g class="sof-cadena"><path d="M134 37V72" stroke-width="1.6" stroke-dasharray="2.4 1.6"/><rect x="130" y="72" width="8" height="11" rx="3" fill="#FFD23F"/></g>
<rect x="98" y="74" width="9" height="30" rx="3" fill="#FFFFFF"/>
<path d="M96 104H146Q146 124 129 128L131 150H109L111 128Q96 124 96 104Z" fill="#FFFFFF"/><path d="M99 104H143" stroke-width="3"/>
<g class="sof-remoli"><ellipse cx="121" cy="110" rx="12" ry="3.5" fill="#6CC8FF" stroke-width="1.4"/><path d="M112 110q9-4 18 0" fill="none" stroke="#FFFFFF" stroke-width="1.4"/></g>
<path d="M176 132V36Q176 28 168 28H160" fill="none" stroke-width="2.6"/><path d="M148 24h14v9h-14z" fill="#D7E6FF"/><ellipse cx="178" cy="154" rx="11" ry="3" fill="#59607A"/>
<rect x="250" y="30" width="44" height="46" rx="6" fill="#A6EBFF"/><path d="M260 40l-6 8M268 38l-12 16" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
<path d="M285 96V87H274" fill="none" stroke-width="3.2"/><path class="sof-raig" d="M274 91V106" stroke="#2BA8FF" stroke-width="3" stroke-dasharray="4 3"/>
<path d="M246 96H298Q296 112 272 114Q248 112 246 96Z" fill="#FFFFFF"/><rect x="266" y="113" width="12" height="37" fill="#FFFFFF"/>
<g transform="translate(212 158) scale(1.2)" stroke-width="1.7"><g class="sof-gira">${SOF_CLARA}${SOF_CLARA_FX}</g></g>
<g class="sof-fx"></g>
</g></svg>`;

// The keepsake in the album: the eyecatch card of episode 22, down the corridor towards the bathroom.
const SOF_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="La Clara de puntetes pel passadís fosc, amb llum sota les portes dels companys de pis">
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="#2A3470" stroke="none"/>
<path d="M0 0H300L190 80H110Z" fill="#1C2147"/>
<path d="M0 0L110 80V180L0 252Z" fill="#3E4C93"/><path d="M300 0L190 80V180L300 252Z" fill="#3E4C93"/>
<path d="M0 252L110 180H190L300 252Z" fill="#7A5446"/>
<path d="M126 180L80 252M150 180V252M174 180L220 252M117 180L28 252M183 180L272 252" stroke="#5E3E33" stroke-width="1.4"/>
<rect x="110" y="80" width="80" height="100" fill="#4659A6"/>
<rect x="128" y="104" width="44" height="76" fill="#9FD7C9"/><rect x="137" y="113" width="26" height="11" rx="2" fill="#FFFFFF" stroke-width="1.6"/><text x="150" y="121.6" class="sof-retol" text-anchor="middle" font-size="7.4">БАНЯ</text>
<path d="M40 78L78 93V201L40 226Z" fill="#B9B4E0"/><circle cx="71" cy="148" r="2.6" fill="#FFD23F" stroke-width="1.6"/>
<path d="M40 229L78 203L100 215L56 248Z" fill="#FFE27A" opacity=".55" stroke="none"/><path d="M40 226L78 201" stroke="#FFD23F" stroke-width="4"/>
<path d="M260 78L222 93V201L260 226Z" fill="#B9B4E0"/><circle cx="229" cy="148" r="2.6" fill="#FFD23F" stroke-width="1.6"/>
<path d="M260 229L222 203L200 215L244 248Z" fill="#FFE27A" opacity=".55" stroke="none"/><path d="M260 226L222 201" stroke="#FFD23F" stroke-width="4"/>
<g font-family="Dela Gothic One, sans-serif" font-size="17" fill="#FFD23F" stroke-width="4" paint-order="stroke"><text x="58" y="64" transform="rotate(-12 58 64)" text-anchor="middle">pas, pas</text><text x="242" y="62" transform="rotate(10 242 62)" text-anchor="middle">ehem!</text></g>
<g transform="translate(140 246) scale(2.3)" stroke-width="1.7">${SOF_CLARA}<path d="M14 -46q3.5 4.5 0 7q-3.5-2.5 0-7z" fill="#A6EBFF" stroke-width="1.2"/></g>
<g transform="translate(248 252)"><g fill="#3BAA6E"><path d="M0 -14Q-34 -16 -40 -52Q-12 -56 0 -14Z"/><path d="M0 -14Q30 -20 40 -56Q12 -58 0 -14Z"/><path d="M0 -14Q-14 -44 -2 -76Q16 -52 0 -14Z"/></g><path d="M-16 -16H16L13 4H-13Z" fill="#FF79B4"/></g>
<g fill="#FFD23F" stroke-width="2"><path d="M150 132l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="283" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="20" fill="#FFFFFF" stroke="none">El bany de Sofia</text>
</g></svg>`;

/* ---------- the game ---------- */
const SOF_PAS = 380;  // ms one tiptoe step takes; a key pressed meanwhile is ignored, so hammering does not run
const SOF_CRUIX = [650, 560, 480];  // a step sooner than this (ms, by level) after the last one creaks
// What the TV shouts in the bathroom phase, each with its burst of noise.
const SOF_TV = [
  () => { hiss(0.9, 0.1, 300); [0, 0.45].forEach(s => tone(2300, 0.22, 'sine', s, 0.03, 2700)); [784, 988, 1175].forEach((f, i) => tone(f, 0.28, 'square', 0.25 + i * 0.14, 0.03)); },
  later => { for (let i = 0; i < 16; i++) later(() => hiss(0.05, 0.07 + Math.random() * 0.07, 1800), i * 85); },
  () => [440, 466, 554, 587, 659, 587, 554, 466].forEach((f, i) => { tone(f, 0.15, 'square', i * 0.16, 0.035); if (i % 2 === 0) tone(80, 0.12, 'sine', i * 0.16, 0.3); }),
  () => [0, 1, 2, 3, 4, 5].forEach(i => tone(430 - i * 18, 0.12, 'sawtooth', i * 0.17, 0.04, 300 - i * 14))
];
const sofClic = () => { tone(2600, 0.015, 'square', 0, 0.06); tone(1700, 0.02, 'square', 0.03, 0.05); };
const sofNyic = g => tone(700, 0.3, 'sawtooth', 0, g, 1250);
const sofMurmuri = g => tone(170 + Math.random() * 170, 0.07 + Math.random() * 0.06, 'triangle', 0, g, 150 + Math.random() * 120);

JOCS.sofia = {
  pic: SOF_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-sofia" data-fase="0" data-nivell="0"><div class="sof-stage" role="img" aria-label="${t.aria}"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="sof-panel"></div></div>`;
    const root = $('.j-sofia', el), stage = $('.sof-stage', root), panel = $('.sof-panel', root);
    const timers = new Set();
    let alive = true, gen = 0, onKey = null, who = '', fase = 0, actiu = false, llegit = 0;
    // gen moves on when a phase ends: whatever that phase left pending is dropped.
    const later = (f, ms) => { const g = gen, id = setTimeout(() => { timers.delete(id); if (alive && g === gen) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const g = gen, id = setInterval(() => { if (alive && g === gen) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    // Removing a scribble or a bubble happens whatever the phase.
    const tidy = (n, ms) => { const id = setTimeout(() => { timers.delete(id); n.remove(); }, ms); timers.add(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = () => { api.fail(true); lvl(); };
    // Badges that first show up later, so the face is there when it pops (the close-ups included).
    ['clara', 'clara-rara', 'clara-gafas'].forEach(c => { new Image().src = `assets/img/cares/${c}.webp`; });
    // Who speaks, and with which of their badges: say(line, 'clara', 'clara-rara').
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s; llegit = performance.now() + 1060 + 40 * s.length;
    };
    // A story line: it stays, and the game with it, until she presses Següent.
    const conta = (...a) => { say(...a); return seguent($('.vn', root)); };
    // Nothing that happens by itself replaces a line before she could read it: it is dropped (lliure) or held back (quanLliure).
    const lliure = () => performance.now() >= llegit;
    const quanLliure = f => { const d = llegit - performance.now(); if (d > 0) later(() => quanLliure(f), d); else f(); };
    // The card before each phase. Its button is also the tap that lets sound play on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="sof-carta"><p class="sof-carta-n">${t.fase.replace('{n}', n)}</p><p class="sof-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.sof-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.sof-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    // A sound written on the scene, manga style.
    // A new one from the same place replaces the last, so a door's sounds do not pile up. `queda` keeps it until the caller removes it.
    const onoma = (x, y, s, cls = '', queda) => {
      const fx = $('.sof-fx', stage);
      $(`[data-x="${x}"]`, fx)?.remove();
      fx.insertAdjacentHTML('beforeend', `<g data-x="${x}" transform="rotate(${(Math.random() * 14 - 7).toFixed(1)} ${x} ${y})"><text class="sof-onoma ${cls}" x="${x}" y="${y}" text-anchor="middle">${s}</text></g>`);
      if (queda) return fx.lastElementChild;
      tidy(fx.lastElementChild, 1250);
    };
    // A voice from behind a door: the tenant is never seen, only the bubble.
    const bombolla = (x, s, queda) => {
      const fx = $('.sof-fx', stage), w = s.length * 6.6 + 18, bx = Math.min(356 - w, Math.max(4, x - w / 2));
      fx.insertAdjacentHTML('beforeend', `<g class="sof-bombolla"><rect x="${bx}" y="6" width="${w}" height="20" rx="9" fill="#FFFFFF" stroke-width="2"/><path d="M${x - 5} 25L${x} 34L${x + 5} 25" fill="#FFFFFF" stroke-width="2"/><text x="${bx + w / 2}" y="20" text-anchor="middle">${s}</text></g>`);
      if (queda) return fx.lastElementChild;
      tidy(fx.lastElementChild, 1900);
    };
    const passos = (n, gap) => { for (let i = 0; i < n; i++) later(() => { tone(75, 0.12, 'sine', 0, 0.35); tone(140, 0.05, 'triangle', 0, 0.05); }, i * gap); };
    const tos = () => [0, 230].forEach(ms => later(() => { hiss(0.13, 0.22, 500); tone(210, 0.12, 'sawtooth', 0, 0.05, 130); }, ms));
    const handler = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // While a phase card is up, Enter or Space anywhere presses its button.
      const b = $('.sof-carta .btn', stage);
      if (b) { if ((e.key === 'Enter' || e.key === ' ') && e.target !== b) { e.preventDefault(); b.click(); } return; }
      if (e.repeat && !e.key.startsWith('Arrow')) return;
      onKey?.(e);
    };
    document.addEventListener('keydown', handler);

    /* Phases 1 and 3: the corridor. The tenants warn three times before their door opens; an open door sees the spots its light covers. */
    let pos = 0, meta = 8, refugi = 0, moving = false, pillada = false, mobil = false, fonts = [], tick = null, vuT = null, darrer = 0;
    const kind = p => SOF_KIND[p];
    const clara = () => $('.sof-clara', stage);
    // Clara and her outline over the hiding places move together.
    const cossos = () => $$('.sof-clara, .sof-ombra', stage);
    const durs = () => {
      const n = lvl(), k = fase === 3 ? 0.85 : 1;
      return { t: [0, 1500, 1200, 850].map(v => v * [1, 1.35, 1.8][n] * k), o: [2300, 2000, 1700][n], gap: [2600, 5400].map(v => v * [1, 1.25, 1.5][n] * k), max: n === 2 ? 1 : 2 };
    };
    const perill = n => kind(n) === 'o' && fonts.some(f => f.e >= 2 && f.cobreix.includes(n));
    function guia() {
      const l2 = lvl() === 2, lent = Date.now() - darrer < SOF_CRUIX[2];
      for (const b of $$('.sof-dirs button', panel)) {
        const n = pos + +b.dataset.d, dins = n >= 0 && n <= 8, risc = dins && perill(n);
        // Yellow only once a step would not creak either.
        b.classList.toggle('sof-segur', l2 && actiu && dins && !risc && !lent);
        b.classList.toggle('sof-espera', l2 && actiu && risc);
      }
    }
    function estat() {
      if (!$('.sof-dirs', panel)) return;
      const vista = kind(pos) === 'o', b = $('.sof-badge', panel);
      $('.sof-lloc', panel).textContent = t.llocs[pos];
      b.textContent = vista ? t.vista : t.amagada; b.classList.toggle('sof-perill', vista);
      for (const btn of $$('.sof-dirs button', panel)) {
        const n = pos + +btn.dataset.d, ok = n >= 0 && n <= 8;
        btn.disabled = !ok || !actiu;
        $('span', btn).textContent = ok ? t.noms[n] : '';
        btn.setAttribute('aria-label', ok ? t.pas.replace('{n}', t.noms[n]) : '');
      }
      guia();
    }
    function situa(instant) {
      for (const c of cossos()) {
        c.style.transitionDuration = instant ? '0ms' : '';
        c.style.transform = `translate(${SOF_X[pos]}px, ${SOF_Y[pos]}px)`;
        c.classList.toggle('sof-amaga', kind(pos) === 'h');
        c.classList.toggle('sof-fons', SOF_Y[pos] < 150);
        c.classList.toggle('sof-dins', kind(pos) === 'r');
      }
      root.dataset.pos = pos;
      estat();
    }
    function etapa(f, e) {
      f.e = e; f.el.dataset.e = e; f.el.dataset.vis = SOF_VIS[f.veu][e];
      const d = durs();
      if (e === 0) { f.t = later(() => arrenca(f), d.gap[0] + Math.random() * (d.gap[1] - d.gap[0])); return; }
      sona(f, e, d);
      f.t = later(() => e < 4 ? etapa(f, e + 1) : tanca(f), e < 4 ? d.t[e] : d.o);
    }
    // At most two tenants up at once (one after six failures), so there is always a way through.
    function arrenca(f) {
      if (fonts.filter(x => x.e > 0).length >= durs().max) { f.t = later(() => arrenca(f), 600); return; }
      etapa(f, 1);
    }
    function tanca(f) {
      if (f.veu === 'tele') sofClic(); else snd('sofia-porta', 0.35);
      onoma(f.x, 37, f.veu === 'tele' ? t.so.tele : t.so.tanca);
      etapa(f, 0);
    }
    function sona(f, e, d) {
      if (e === 1) {
        if (f.veu === 'tos') { tos(); onoma(f.x, 37, t.so.tos); } else { sofClic(); onoma(f.x, 37, t.so[f.veu]); }
        if (Math.random() < 0.4 && !pillada && lliure()) say(t.avisos[f.veu]);
      }
      if (e === 2) { passos(3, d.t[2] / 3.2); onoma(f.x, 37, t.so.passos); }
      if (e === 3) {
        if (f.veu === 'tele') { sofClic(); tone(160, 0.25, 'sawtooth', 0.05, 0.03, 110); onoma(f.x, 37, t.so.sofa); } else { sofNyic(0.025); onoma(f.x, 37, t.so.maneta); }
      }
      if (e === 4) {
        if (f.veu !== 'tele') { sofNyic(0.04); onoma(f.x, 37, t.so.obre, 'sof-gran'); }
        // Hidden right next to the light: Adrià, peeking from the room, is proud.
        if (kind(pos) !== 'o' && f.cobreix.some(c => Math.abs(c - pos) === 1) && Math.random() < 0.5 && lliure()) say(pick(t.salvada));
      }
    }
    function vigila() {
      if (pillada) return;
      const f = fonts.find(f => f.e === 4 && f.cobreix.includes(pos));
      if (f) return enxampa(f);
      if (fonts[1].e === 0 && Math.random() < 0.25) sofMurmuri(0.02);
      guia();
    }
    // Seen: a voice from the doorway, and she scurries back to the last place she hid.
    function enxampa(f) {
      pillada = true; fail();
      const c = clara(); c.classList.add('sof-pillada');
      tone(1568, 0.08, 'square', 0, 0.06); tone(2093, 0.14, 'square', 0.08, 0.06); sfx.bad();
      bombolla(f.x, pick(t.veus)); if (lliure()) say(pick(t.pillada));
      later(() => {
        c.classList.remove('sof-pillada');
        for (const k of cossos()) { k.classList.add('sof-corre'); k.classList.toggle('sof-esq', refugi < pos); }
        pos = refugi; situa(); hiss(0.1, 0.06, 3000);
      }, 750);
      later(() => { cossos().forEach(k => k.classList.remove('sof-corre')); pillada = false; estat(); }, 1150);
    }
    function camina(d) {
      if (!actiu || moving || pillada) return;
      const n = pos + d;
      if (n < 0 || n > 8) return;
      const ara = Date.now(), cruix = ara - darrer < SOF_CRUIX[lvl()];
      pos = n; moving = true; darrer = ara;
      for (const c of cossos()) { c.classList.toggle('sof-esq', d < 0); c.classList.add('sof-camina'); }
      tone(520 + Math.random() * 80, 0.03, 'triangle', 0, 0.035); later(() => tone(470, 0.03, 'triangle', 0, 0.03), SOF_PAS / 2);
      situa();
      if (cruix) grinyola();
      later(() => { moving = false; cossos().forEach(c => c.classList.remove('sof-camina')); arriba(); }, SOF_PAS);
      if (fase === 3 && n === 7 && !mobil) { mobil = true; later(trucada, 450); }
    }
    // Hurrying makes the floor creak: every tenant within two spots gets one stage closer to opening (idle ones only if there is room).
    function grinyola() {
      sofNyic(0.05); onoma(Math.min(SOF_X[pos] + 14, 330), 168, t.so.terra, 'sof-cruix');
      say(pick(t.grinyol));
      for (const f of fonts) {
        if (Math.abs(f.at - pos) > 2 || f.e === 4 || (f.e === 0 && fonts.filter(x => x.e > 0).length >= durs().max)) continue;
        stop(f.t); etapa(f, f.e + 1);
      }
    }
    function arriba() {
      if (kind(pos) !== 'o') { refugi = pos; if (kind(pos) === 'h') hiss(0.07, 0.04, 3500); }
      if (pos === meta) fase === 1 ? alBany() : aCasa();
    }
    // On the way back, as she reaches the curtain, Adrià's phone rings in the room and every tenant is on their feet: the doors open about 2 s later.
    function trucada() {
      [0, 0.16, 0.32, 0.48, 0.9, 1.06, 1.22, 1.38].forEach((s, i) => tone(i % 2 ? 1568 : 1319, 0.13, 'square', s, 0.045));
      onoma(70, 60, t.so.ring, 'sof-gran');
      root.classList.add('sof-ring'); later(() => root.classList.remove('sof-ring'), 1600);
      for (const f of fonts) if (f.e < 2) { stop(f.t); etapa(f, 2); }
      quanLliure(() => say(t.mobil));
    }
    function passadis(n) {
      fase = n; gen++; stop(vuT); darrer = 0; root.dataset.fase = n; root.className = 'j-sofia';
      stage.innerHTML = SOF_PASSADIS; stage.setAttribute('aria-label', t.aria);
      panel.innerHTML = `<p class="sof-estat"><span class="sof-lloc"></span><b class="sof-badge"></b></p>
        <div class="sof-dirs">${[-1, 1].map(d => `<button type="button" data-d="${d}">${d < 0 ? '<kbd>←</kbd><span></span>' : '<span></span><kbd>→</kbd>'}</button>`).join('')}</div>`;
      $$('.sof-dirs button', panel).forEach(b => b.onclick = () => camina(+b.dataset.d));
      pos = refugi = n === 1 ? 0 : 8; meta = 8 - pos; actiu = moving = pillada = mobil = false;
      $('.sof-meta', stage).setAttribute('transform', `translate(${SOF_X[meta]} 30)`);
      fonts = SOF_FONTS.map(f => ({ ...f, e: 0, t: null, el: $(`[data-f="${f.id}"]`, stage) }));
      fonts.forEach(f => { f.el.dataset.e = 0; f.el.dataset.vis = SOF_VIS[f.veu][0]; });
      cossos().forEach(c => c.classList.toggle('sof-esq', n === 3));
      situa(true);
      onKey = e => { const d = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1, A: -1, D: 1 }[e.key]; if (d) { e.preventDefault(); camina(d); } };
      say(n === 1 ? t.comenca : t.torna);
      card(n, () => {
        actiu = true; estat();
        // Someone is already up, so walking straight through does not work: on the way there the first door's handle is turning; on the way back the TV has gone quiet.
        const ja = n === 1 ? [0, 3] : [1, 1], first = n === 1 ? [0, 2600, 1200] : [1200, 0, 900];
        fonts.forEach((f, i) => i === ja[0] ? etapa(f, ja[1]) : f.t = later(() => arrenca(f), first[i]));
        tick = every(vigila, 100);
      });
    }
    function alBany() {
      gen++; stop(tick); actiu = false; estat();
      quanLliure(() => {
        snd('sofia-porta', 0.25); primerPla('clara', t.pp.bany);
        conta(t.arriba, 'clara').then(bany);
      });
    }
    function aCasa() {
      gen++; stop(tick); actiu = false; estat();
      // Won: saved now, so leaving while the closing lines wait does not lose it.
      api.guanyat();
      quanLliure(() => {
        root.classList.add('sof-casa'); sfx.ok();
        conta(t.casa).then(() => {
          // The last line waits on the end button.
          say(t.final, 'clara', 'clara-gafas'); primerPla('clara-gafas', t.pp.mobil);
          panel.innerHTML = `<button type="button" class="btn sof-fi">${t.fi}</button>`;
          const b = $('.sof-fi', panel); b.onclick = () => api.win(); b.focus({ preventScroll: true });
        });
      });
    }

    /* Phase 2: the bathroom. Every noise has to go out while the TV in the living room shouts. */
    function bany() {
      fase = 2; gen++; root.dataset.fase = 2; root.className = 'j-sofia';
      stage.innerHTML = SOF_LAVABO; stage.setAttribute('aria-label', t.ariaBany);
      const ACC = ['cadena', 'aixeta', 'pestell'];
      panel.innerHTML = `<div class="sof-tele"><p><span>${t.tele}</span><b class="sof-tv-txt">${t.fluix}</b></p><div class="sof-vu"><i></i><span class="sof-llindar"></span></div></div>
        <div class="sof-accions">${ACC.map((a, i) => `<button type="button" data-a="${a}" disabled><kbd>${i + 1}</kbd><span>${t.accions[a]}</span></button>`).join('')}</div>`;
      const vu = $('.sof-vu i', panel), txt = $('.sof-tv-txt', panel), fet = {};
      let fort = false, fiFort = 0, bloc = false, tvT = null;
      const botons = () => $$('.sof-accions button', panel).forEach(b => b.disabled = !actiu || bloc || !!fet[b.dataset.a]);
      // despres: a shout has just ended (the first quiet, right after the card, has no grace).
      function fluix(despres) {
        fort = false; if (despres) fiFort = Date.now();
        root.classList.remove('sof-crida'); txt.textContent = t.fluix;
        if (Math.random() < 0.5) onoma(84, 42, t.murmuri);
        tvT = later(crida, (2200 + Math.random() * 2200) * [1, 0.85, 0.7][lvl()]);
      }
      function crida() {
        fort = true; root.classList.add('sof-crida'); txt.textContent = t.fort;
        const i = Math.floor(Math.random() * t.crides.length);
        onoma(96, 42, t.crides[i], 'sof-gran'); SOF_TV[i](later);
        tvT = later(() => fluix(true), 1500 * [1, 1.4, 1.9][lvl()]);
      }
      // While a story line waits, the TV only murmurs: no shout goes by unread.
      const calla = () => { stop(tvT); fort = false; root.classList.remove('sof-crida'); txt.textContent = t.fluix; };
      function accio(a) {
        if (!actiu || bloc || fet[a]) return;
        // A press just after the shout ends still counts: the ear is slower than the eye.
        if (fort || Date.now() - fiFort < 250) {
          fet[a] = true; botons();
          const b = $(`[data-a="${a}"]`, panel); b.classList.add('sof-fet'); $('kbd', b).textContent = '✓';
          if (a === 'cadena') { snd('vater'); onoma(122, 98, t.onomes.cadena, 'sof-gran'); }
          if (a === 'aixeta') { snd('sofia-aigua'); onoma(284, 84, t.onomes.aixeta, 'sof-gran'); }
          if (a === 'pestell') { sofNyic(0.03); sfx.clack(); onoma(40, 74, t.onomes.pestell, 'sof-gran'); }
          root.classList.add('sof-fet-' + a);
          if (a !== 'pestell') later(() => root.classList.remove('sof-fet-' + a), 1600);
          if (ACC.every(x => fet[x])) { actiu = false; botons(); calla(); return conta(t.neta, 'clara').then(() => passadis(3)); }
          // One noise per shout: the next one waits until this one has died down.
          bloc = true; botons(); later(() => { bloc = false; botons(); }, 1600);
          return say(pick(t.tapat), 'clara');
        }
        // In the quiet: someone knocks and asks, and she freezes. The steps go away when she has read it, and the TV starts again after that.
        fail(); bloc = true; botons(); calla();
        // The knock is written on the door, under the voice's bubble, and the TV's own scribbles make room for it.
        for (const x of [84, 96]) $(`.sof-fx [data-x="${x}"]`, stage)?.remove();
        snd('sofia-toc'); const toc = onoma(58, 70, t.toc, 'sof-gran sof-queda', true); root.classList.add('sof-toc');
        let veu; const veuT = later(() => { veu = bombolla(30, t.qui, true); }, 600);
        primerPla('clara-rara', t.pp.quieta);
        conta(t.quieta, 'clara', 'clara-rara').then(() => {
          stop(veuT); toc.remove(); veu?.remove(); root.classList.remove('sof-toc');
          passos(3, 300); onoma(60, 34, t.so.passos);
          return conta(t.marxa, 'clara');
        }).then(() => { bloc = false; botons(); fluix(); });
      }
      $$('.sof-accions button', panel).forEach(b => b.onclick = () => accio(b.dataset.a));
      onKey = e => { const i = '123'.indexOf(e.key); if (i >= 0) { e.preventDefault(); accio(ACC[i]); } };
      say(t.bany, 'clara');
      card(2, () => {
        actiu = true; botons(); fluix();
        vuT = every(() => {
          vu.style.width = (fort ? 78 + Math.random() * 22 : 10 + Math.random() * 30) + '%';
          if (!fort && Math.random() < 0.3) sofMurmuri(0.03);
          root.classList.toggle('sof-guia', lvl() === 2 && fort);
        }, 110);
      });
    }

    lvl(); passadis(1);
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', handler); };
  }
};
