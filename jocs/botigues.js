// Day 17: Clara drags Adrià through the shopping centre. Three phases: the corridor to the perfumery, his excuses, and her list.
// The engine (app.js) provides T, JOCS, $, $$, pick, shuffle, sfx, tone, hiss, snd, SONS and face.

T.botigues = {
  title: 'De botigues',
  intro: "Arrossega l'Adrià a la perfumeria, desmunta les seves excuses i omple la llista.",
  hints: [
    'Ara ho tens més fàcil: més temps a cada fase.',
    "Ara et marco en groc quan has d'estirar i què has de triar."
  ],
  peu: 'De botigues: tu amb la llista, jo amb les excuses i, al final, una botiga més.',
  aria: "Un centre comercial. La Clara arrossega l'Adrià de la mà cap a una perfumeria.",
  fase: 'Fase {n} de 3',
  fases: ['Cap a la perfumeria', 'Les excuses', 'La llista'],
  // The button that starts each phase.
  som: ['Som-hi', 'Entra', 'Treu la llista'],
  adria: 'Adrià',
  clara: 'Clara',

  // Phase 1: the corridor. He digs his heels in, and now and then a shop window distracts him.
  fins: 'Fins a la perfumeria',
  planta: "S'ha plantat",
  despista: "S'ha despistat!",
  arribat: 'Perfumeria!',
  estira: 'Estira',
  espai: 'Espai',
  comenca: "Quan es despisti, estira. Si s'ha plantat, ni ho intentis.",
  cinc: 'Cinc minuts de botiga són una hora de les meves.',
  mira: ['Uau, videojocs…', 'Fa olor de gofres…', 'Aquell ou mandrós del cartell soc jo.', 'Un mòbil nou…', 'Un banc lliure…'],
  tira: ['Som-hi!', 'Va, que és aquí mateix.', 'Un pas més.'],
  plantat: ['Ni parlar-ne.', 'Tinc els peus de ciment.', "M'he enganxat al terra."],
  enrere: ['Un pas enrere. Per si de cas.', 'El banc em crida.', 'Marxa enrere, Clara.'],
  arriba: "Ja hi som? Sento com se m'aprima la cartera.",

  // Phase 2: each excuse, Clara's comeback that leaves him with nothing to say, and how he takes it.
  // Two lines on a phone at most: it shows with the phase-2 card, the game's tallest moment.
  dins: 'Ara vénen les excuses. Tria la resposta que el deixa mut.',
  temps: 'Cap a la sortida',
  excusa: 'Excusa {n} de 5',
  excuses: [
    ['Tinc gana.', 'En sortir, et convido a un bubble tea.', 'Un bubble tea… Bé, deu minuts més.'],
    ['Em fan mal els peus.', "Seu al puf i aguanta'm la bossa.", 'El puf és meu. La bossa també, pel que sembla.'],
    ['Aquest ja el tens.', 'No: aquell era préssec, aquest és corall.', 'Són iguals. …No ho tornaré a dir.'],
    ['On és la sortida?', 'Passats els perfums. Molt passats.', 'No hi ha sortida. Ho sabia.'],
    ['Només una botiga més?', 'Una. I després, una altra.', 'Una i una fan dues, Clara.']
  ],
  // Comebacks that answer none of his excuses.
  falses: ['És la colònia que portes tu.', 'Doncs així em mires a mi.'],
  malament: ['Això no té res a veure. Un pas cap a la porta.', "No cola. Me'n vaig cap a la sortida."],
  callat: 'No dius res? Doncs jo, cap a la porta.',
  porta: "Ep, ep! D'aquí no surt ningú sense bossa.",
  rendit: "M'he quedat sense excuses.",

  // Phase 3: the list. His patience drains; at zero he sits on the pouf by the door.
  llista: "La llista. Agafa-ho tot abans que l'Adrià s'assegui al puf.",
  pac: "Paciència de l'Adrià",
  prods: ['Pintallavis rosa', 'Pintallavis vermell', 'Rímel', 'Perfum', 'Crema de mans', 'Coloret', "Paleta d'ombres", 'Pinzell'],
  bo: ['A la cistella.', 'Aquest.', 'Perfecte.'],
  noHi: ["Això no és a la llista. L'he llegit tres cops.", 'Aquest no hi era. Ho sé perquè vull marxar.'],
  jaEl: 'Aquest ja el tens. Ho sé perquè és el primer que encerto.',
  seu: "Jo t'espero aquí. Per sempre.",
  aixeca: 'Amunt, que encara falta la llista.',
  pagat: 'Pagat. Ja marxem?',
  costat: 'Sí: a la botiga del costat.',
  // The anime close-ups: at the perfumery door, when he runs out of excuses, on the pouf, and the shop next door.
  pp: { arriba: 'Adeu, cartera!', rendit: 'Em rendeixo!', seu: 'Aquí em quedo!', costat: 'Una botiga més!' }
};

Object.assign(SONS, { 'botigues-molla': [1, 0.68], 'botigues-cascavells': [1, 0.8], 'botigues-pop': [1, 0.9], caixa: [1, 0.9], relliscada: [1, 0.29] });

/* ---------- the drawings ---------- */
const BOT_PELL = '#FFE3CF';
const BOT_CEL = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>`;
// The perfumery's black and white stripes, no logo: w is a multiple of 16.
const botRatlles = (x, y, w, h) => Array.from({ length: w / 16 }, (_, i) => `<rect x="${x + i * 16}" y="${y}" width="8" height="${h}" fill="#1C2147" stroke="none"/>`).join('');
// An arm or a leg: a navy outline under a coloured stroke.
const botBras = (d, c, w = 4) => `<path d="${d}" fill="none" stroke-width="${w + 3.6}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const BOT_ESTEL = (x, y, r) => `<path d="M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z" fill="#FFD23F" stroke-width="1.6"/>`;

// Clara, feet at 0 0, facing right: sunglasses, hoops, a striped scarf and a pink bag. Her free hand is at -24 -36.
const BOT_CLARA = `<g class="bot-clara">
<ellipse cy="1" rx="17" ry="3.5" fill="rgb(28 33 71 / .2)" stroke="none"/>
<path d="M-4-30L-7-4M5-30L8-4" stroke-width="6" stroke-linecap="round"/>
<path d="M-13 0q0-5 6-5l3 1v4zM4 0q0-5 6-5l5 1v4z" fill="#FF4F9A" stroke-width="1.8"/>
<path d="M-10-27L-8-50Q1-55 9-50L12-27Z" fill="#3A3F6E"/>
${botBras('M-5-47L-22-37', '#3A3F6E', 3.6)}<circle cx="-24" cy="-36" r="3.6" fill="${BOT_PELL}" stroke-width="1.8"/>
<path d="M10-34q4-8 8 0" fill="none" stroke-width="1.8"/><path d="M6-34h15l2 17h-19z" fill="#FF4F9A" stroke-width="2"/><path d="M10-28h7" stroke="#FFFFFF" stroke-width="1.6"/>
${botBras('M7-47L13-34', '#3A3F6E', 3.6)}<circle cx="13" cy="-33" r="3.4" fill="${BOT_PELL}" stroke-width="1.8"/>
<path d="M-5-52Q1-46 7-52L6-43Q1-39-4-43Z" fill="#FFFFFF" stroke-width="1.8"/><path d="M-2-50l2 7M2-50l2 7" stroke-width="1.2"/>
<path d="M-12-68Q-16-56-12-47Q-6-45-2-50L-2-66Z" fill="#8A4B2A"/>
<circle cx="1" cy="-66" r="12" fill="${BOT_PELL}"/>
<path d="M-12-64Q-13-80 1-79Q13-79 14-69Q9-73 4-72Q1-67-5-67Q-7-61-11-57Z" fill="#8A4B2A"/>
<path d="M3-70h10q0 6-5 6t-5-6z" fill="#1C2147" stroke-width="1.6"/><path d="M5-69l2 3" stroke="#FFFFFF" stroke-width="1.2"/><path d="M-3-68l6-1.5" stroke-width="1.5"/>
<circle cx="-3" cy="-56" r="2.8" fill="none" stroke="#FFD23F" stroke-width="1.6"/>
<path d="M7-59q3 2 6-1" fill="none" stroke-width="1.6"/>
</g>`;

// Adrià dug in, feet at 0 0: leaning back, heels in the floor, his hand stretched to Clara's at 31 -36.
const BOT_A_PLANTA = `<g class="bot-a-planta">
<ellipse cx="5" cy="1" rx="20" ry="3.5" fill="rgb(28 33 71 / .2)" stroke="none"/>
<g class="bot-pols" fill="#FFFFFF" stroke-width="1.4"><circle cx="24" cy="-4" r="4"/><circle cx="30" cy="-8" r="2.6"/><circle cx="6" cy="-3" r="3"/></g>
${botBras('M-5-29L-2-5M1-29L14-6', '#5C7BD9', 4.6)}
<ellipse cx="-1" cy="-2" rx="6" ry="3.2" fill="#FFFFFF" stroke-width="1.8"/><ellipse cx="17" cy="-4" rx="6" ry="3.2" fill="#FFFFFF" stroke-width="1.8" transform="rotate(-24 17 -4)"/>
<path d="M-9-26L-23-48Q-17-55-7-52L6-28Z" fill="#34385A"/>
${botBras('M-12-47L29-37', BOT_PELL, 3.8)}<path d="M-14-49L-3-46.5" stroke="#34385A" stroke-width="5" stroke-linecap="round"/><circle cx="31" cy="-36" r="3.6" fill="${BOT_PELL}" stroke-width="1.8"/>
<circle cx="-20" cy="-63" r="11.5" fill="${BOT_PELL}"/><circle cx="-26" cy="-61" r="2.6" fill="${BOT_PELL}" stroke-width="1.6"/>
<path d="M-32-60Q-35-75-24-77Q-21-83-13-79Q-6-78-8-68Q-12-72-16-70Q-20-73-23-68Q-28-68-29-56Z" fill="#6B3F22"/>
<rect x="-17" y="-66" width="8" height="5.5" rx="1.5" fill="#D7E6FF" stroke-width="1.6"/><path d="M-17-64h-6" stroke-width="1.4"/><path d="M-17-69l7 1.6" stroke-width="1.6"/>
<path d="M-15-56h5" stroke-width="1.8"/>
<path d="M-5-75q3 4 0 6q-3-2 0-6z" fill="#A6EBFF" stroke-width="1.4"/>
<g class="bot-ira" stroke="#FF4F9A" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M-40-80q4 0 4-4M-32-84q0 4 4 4M-40-72q4 0 4 4M-32-68q0-4 4-4"/></g>
</g>`;
// Adrià distracted: upright, his head turned to a shop window behind him, a heart over it.
const BOT_A_DESPISTA = `<g class="bot-a-despista">
<ellipse cx="2" cy="1" rx="16" ry="3.5" fill="rgb(28 33 71 / .2)" stroke="none"/>
${botBras('M-3-29L-4-5M4-29L6-5', '#5C7BD9', 4.6)}
<ellipse cx="-5" cy="-2" rx="6" ry="3.2" fill="#FFFFFF" stroke-width="1.8"/><ellipse cx="8" cy="-2" rx="6" ry="3.2" fill="#FFFFFF" stroke-width="1.8"/>
${botBras('M-7-47L-11-32', BOT_PELL, 3.8)}
<path d="M-9-27L-9-50Q0-55 9-50L9-27Z" fill="#34385A"/>
${botBras('M6-47L29-37', BOT_PELL, 3.8)}<path d="M4-49L10-46" stroke="#34385A" stroke-width="5" stroke-linecap="round"/><circle cx="31" cy="-36" r="3.6" fill="${BOT_PELL}" stroke-width="1.8"/>
<circle cx="-1" cy="-65" r="11.5" fill="${BOT_PELL}"/><circle cx="6" cy="-63" r="2.6" fill="${BOT_PELL}" stroke-width="1.6"/>
<path d="M-12-67Q-12-79-1-78Q4-83 9-78Q14-75 12-63Q12-58 9-56Q9-63 4-68Q-1-66-5-70Q-9-67-12-67Z" fill="#6B3F22"/>
<rect x="-11" y="-68" width="8" height="5.5" rx="1.5" fill="#D7E6FF" stroke-width="1.6"/><path d="M-3-66h6" stroke-width="1.4"/>
<ellipse cx="-7" cy="-57.5" rx="1.9" ry="2.4" fill="#1C2147" stroke="none"/>
<path class="bot-cor" d="M-16-84q-6-7 0-10q3-1 5 2q2-3 5-2q6 3 0 10l-5 5z" fill="#FF4F9A" stroke-width="1.8"/>
</g>`;
// Adrià standing in the shop, arms crossed like in his badge; with the bags once Clara has paid.
const BOT_A_DRET = `<g class="bot-a-dret">
<ellipse cy="1" rx="16" ry="3.5" fill="rgb(28 33 71 / .2)" stroke="none"/>
${botBras('M-5-29V-5M5-29V-5', '#5C7BD9', 4.6)}
<ellipse cx="-6" cy="-2" rx="6" ry="3.2" fill="#FFFFFF" stroke-width="1.8"/><ellipse cx="6" cy="-2" rx="6" ry="3.2" fill="#FFFFFF" stroke-width="1.8"/>
<path d="M-12-27L-12-49Q0-55 12-49L12-27Z" fill="#34385A"/>
<rect x="-15" y="-44" width="30" height="8" rx="4" fill="${BOT_PELL}"/><path d="M-1-44v8" stroke-width="1.4"/><rect x="5" y="-44" width="4" height="8" fill="#C4D3F5" stroke-width="1.2"/>
<circle cx="-12" cy="-63" r="2.6" fill="${BOT_PELL}" stroke-width="1.6"/><circle cx="12" cy="-63" r="2.6" fill="${BOT_PELL}" stroke-width="1.6"/>
<circle cy="-64" r="12" fill="${BOT_PELL}"/>
<path d="M-12-65Q-14-78-4-79Q2-85 8-79Q15-77 13-64Q9-71 4-70Q0-74-4-70Q-8-72-12-65Z" fill="#6B3F22"/>
<rect x="-10" y="-67" width="8" height="5.5" rx="1.5" fill="#D7E6FF" stroke-width="1.6"/><rect x="2" y="-67" width="8" height="5.5" rx="1.5" fill="#D7E6FF" stroke-width="1.6"/><path d="M-2-65h4" stroke-width="1.4"/>
<path d="M-3-56q3-2 6 0" fill="none" stroke-width="1.8"/>
<g class="bot-a-bosses">
<path d="M-30-38q3-8 6 0M-22-30q3-8 6 0" fill="none" stroke-width="1.8"/><path d="M-33-38h12l2 17h-16z" fill="#FF4F9A"/><path d="M-25-30h12l2 18h-16z" fill="#FFFFFF"/>${botRatlles(-23, -29, 16, 16)}
<path d="M18-38q3-8 6 0M26-31q3-8 6 0" fill="none" stroke-width="1.8"/><path d="M15-38h12l2 17h-16z" fill="#FFD23F"/><path d="M23-31h12l2 18h-16z" fill="#FF79B4"/>
</g>
</g>`;
// Adrià given up on the pouf, on his phone.
const BOT_A_SEU = `<g class="bot-a-seu">
${botBras('M-4-12L10-10L12 8M4-12L17-10L19 8', '#5C7BD9', 4.6)}
<ellipse cx="14" cy="10" rx="5.5" ry="3" fill="#FFFFFF" stroke-width="1.8"/><ellipse cx="21" cy="10" rx="5.5" ry="3" fill="#FFFFFF" stroke-width="1.8"/>
<path d="M-10-10L-10-32Q0-37 10-32L10-10Z" fill="#34385A"/>
<rect x="-6" y="-31" width="12" height="16" rx="2.5" fill="#FF79B4"/><circle cx="-2.5" cy="-27.5" r="1.6" fill="#1C2147" stroke="none"/>
${botBras('M-9-29L-6-21M9-29L6-21', BOT_PELL, 3.6)}
<circle cy="-47" r="11.5" fill="${BOT_PELL}"/>
<path d="M-12-48Q-14-61-4-62Q2-67 8-62Q14-60 12-47Q9-53 4-52Q0-56-4-52Q-8-54-12-48Z" fill="#6B3F22"/>
<rect x="-10" y="-46" width="8" height="5" rx="1.5" fill="#D7E6FF" stroke-width="1.6"/><rect x="2" y="-46" width="8" height="5" rx="1.5" fill="#D7E6FF" stroke-width="1.6"/><path d="M-2-44h4" stroke-width="1.4"/>
<path d="M-2-38h4" stroke-width="1.6"/>
</g>`;
// The pouf by the door, with two bunny ears.
const BOT_PUF = `<path d="M-12-14q-8-20 0-21q6 0 4 19zM6-14q0-21 7-20q7 2-1 21z" fill="#FFFFFF"/><path d="M-9-17q-4-12 0-13M9-17q2-11 4-12" stroke="#FF9EC4" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-22 0v-12q0-6 22-6t22 6v12q0 4-22 4t-22-4z" fill="#FF79B4"/><ellipse cy="-12" rx="22" ry="5.5" fill="#FFB3D1"/>`;

// The shopping centre: the way out and its bench, a game shop, waffles, phones, and the perfumery at the end.
const BOT_PAS = 64;
const BOT_TIRA = `<g class="bot-tira">
<rect x="-40" y="30" width="900" height="100" fill="#D7E6FF"/>
<rect x="8" y="40" width="60" height="14" rx="2" fill="#2E9E5B"/><text x="38" y="50.6" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="8.5" fill="#FFFFFF" stroke="none">SORTIDA</text>
<rect x="16" y="60" width="44" height="68" fill="#A6EBFF"/><path d="M38 60V128"/><path d="M22 70l8-6M44 70l8-6" stroke="#FFFFFF" stroke-width="2"/>
<rect x="128" y="44" width="124" height="84" fill="#7A5CE0"/><rect x="128" y="44" width="124" height="16" fill="#1C2147"/>
<text x="190" y="56.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="10" fill="#FFD23F" stroke="none">JOCS</text>
<rect x="136" y="66" width="108" height="50" fill="#A6EBFF"/>
<rect x="142" y="70" width="40" height="42" fill="#FFFFFF"/><circle cx="153" cy="81" r="4.5" fill="#F2B65A"/><circle cx="171" cy="81" r="4.5" fill="#F2B65A"/><circle cx="162" cy="93" r="13" fill="#F2B65A"/>
<ellipse cx="162" cy="96" rx="8.5" ry="7.5" fill="${BOT_PELL}"/><path d="M157 95q2-2 4 0M163 95q2-2 4 0M161 100q1 1 2 0" fill="none" stroke-width="1.4"/>
<rect x="194" y="84" width="44" height="24" rx="7" fill="#FFFFFF"/><rect x="205" y="88" width="22" height="16" fill="#2BA8FF"/><circle cx="199" cy="96" r="2.4" fill="#FF4F9A" stroke-width="1.4"/><circle cx="233" cy="96" r="2.4" fill="#FFD23F" stroke-width="1.4"/>
<rect x="262" y="44" width="124" height="84" fill="#FFD23F"/><rect x="262" y="44" width="124" height="16" fill="#FF4F9A"/>
<text x="324" y="56.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="10" fill="#FFFFFF" stroke="none">GOFRES</text>
<rect x="270" y="66" width="108" height="50" fill="#FFF4D6"/>
<rect x="280" y="78" width="34" height="28" rx="3" fill="#E3A64A"/><path d="M289 78v28M297 78v28M305 78v28M280 85h34M280 92h34M280 99h34" stroke-width="1.2"/>
<ellipse cx="346" cy="109" rx="19" ry="4" fill="#FFFFFF"/><path d="M329 108q-2-8 8-9q6-6 14-1q11-1 9 10z" fill="#FFFFFF"/><ellipse cx="346" cy="102" rx="10" ry="6" fill="#FFC21A"/>
<path d="M340 101h4M348 101h4" stroke-width="1.4"/><path d="M345 105q1.5 1 3 0" fill="none" stroke-width="1.2"/>
<rect x="396" y="44" width="124" height="84" fill="#2BA8FF"/><rect x="396" y="44" width="124" height="16" fill="#FFFFFF"/>
<text x="458" y="56.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="10" fill="#1C2147" stroke="none">MÒBILS</text>
<rect x="404" y="66" width="108" height="50" fill="#A6EBFF"/>${[420, 448, 476].map((x, i) => `<rect x="${x}" y="${74 + i % 2 * 6}" width="20" height="34" rx="4" fill="#1C2147"/><rect x="${x + 3}" y="${79 + i % 2 * 6}" width="14" height="22" fill="${['#FF79B4', '#FFD23F', '#FFFFFF'][i]}" stroke="none"/>`).join('')}
<rect x="534" y="30" width="20" height="98" fill="#FFFFFF"/><path d="M566 128l-4-18h20l-4 18z" fill="#FF79B4"/><path d="M572 110q-14-12-12-26q8 10 12 26q2-20 12-28q2 16-12 28" fill="#2E9E5B"/>
<rect x="600" y="44" width="208" height="84" fill="#FFFFFF"/>${botRatlles(600, 44, 208, 84)}<rect x="600" y="44" width="208" height="84" fill="none"/>
<rect x="640" y="50" width="128" height="16" fill="#1C2147"/><text x="704" y="62.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="10" fill="#FFFFFF" stroke="none">PERFUMS</text>
<rect x="656" y="72" width="96" height="56" fill="#FFE3F0"/><path d="M664 92h80M664 110h80" stroke-width="1.6"/>
${[670, 684, 698, 712, 726].map((x, i) => `<rect x="${x}" y="${82 + i % 2 * 2}" width="7" height="${10 - i % 2 * 2}" rx="1.5" fill="${['#FF4F9A', '#A6EBFF', '#FFD23F', '#C77DFF', '#FF79B4'][i]}" stroke-width="1.2"/>`).join('')}
<g class="bot-brill">${BOT_ESTEL(678, 104, 6)}${BOT_ESTEL(732, 100, 5)}${BOT_ESTEL(800, 36, 7)}</g>
<rect x="-40" y="128" width="900" height="42" fill="#F4F7FF"/>${Array.from({ length: 23 }, (_, i) => `<path d="M${-40 + i * 40} 128L${-52 + i * 40} 170" stroke="#B9C6EE" stroke-width="1.2"/>`).join('')}<path d="M-40 128H860"/>
<g transform="translate(66 140)"><rect x="0" y="-30" width="52" height="7" rx="2" fill="#B5835A"/><rect x="0" y="-18" width="52" height="7" rx="2" fill="#B5835A"/><path d="M6-11V0M46-11V0M6-23v5M46-23v5" stroke-width="3"/></g>
</g>`;
const BOT_PASSADIS = `<svg viewBox="0 0 360 170" class="bot-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${BOT_CEL('bot-cel-1')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="170" fill="url(#bot-cel-1)" stroke="none"/>
<g fill="#FFFFFF" stroke="none" opacity=".7"><path d="M30 14q2-8 12-6 4-7 12-3 8-2 8 9z"/><path d="M250 20q2-6 10-5 4-6 10-2 7-1 7 7z"/></g>
${BOT_TIRA}
<path d="M0 30H360${[60, 120, 180, 240, 300].map(x => `M${x} 0V30`).join('')}" stroke-width="3"/>
<g class="bot-parella"><g transform="translate(160 152)">${BOT_A_PLANTA}${BOT_A_DESPISTA}</g><g transform="translate(216 152)">${BOT_CLARA}</g></g>
</g></svg>`;

// Inside the perfumery: the way out on the left with the pouf beside it, the mirror, and the shelves where Clara shops.
const BOT_POTS = [56, 80, 104, 128].map((y, r) => Array.from({ length: 11 }, (_, i) => {
  const h = 9 + (i * 7 + r) % 3 * 3;
  return `<rect x="${156 + i * 18 + r % 2 * 5}" y="${y - h}" width="9" height="${h}" rx="2" fill="${['#FF4F9A', '#A6EBFF', '#FFD23F', '#C77DFF', '#FFFFFF', '#FF9EC4'][(i + r * 3) % 6]}" stroke-width="1.3"/>`;
}).join('')).join('');
const BOT_DINS = `<svg viewBox="0 0 360 170" class="bot-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="170" fill="#FFF1F7" stroke="none"/>
<rect width="360" height="22" fill="#FFFFFF" stroke="none"/>${botRatlles(0, 0, 368, 22)}<path d="M0 22H360"/>
<rect x="12" y="44" width="52" height="13" rx="2" fill="#2E9E5B"/><text x="38" y="53.8" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="7.5" fill="#FFFFFF" stroke="none">SORTIDA</text>
<rect x="16" y="62" width="44" height="78" fill="#A6EBFF"/><path d="M38 62V140"/><path d="M22 72l8-6M44 72l8-6" stroke="#FFFFFF" stroke-width="2"/>
<rect x="82" y="34" width="46" height="62" rx="22" fill="#D7E6FF"/><path d="M94 52q6-8 14-8" stroke="#FFFFFF" stroke-width="2.4" fill="none"/>
${[[105, 30], [84, 42], [126, 42], [80, 62], [130, 62], [84, 84], [126, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#FFD23F" stroke-width="1.4"/>`).join('')}
<rect x="150" y="32" width="206" height="108" fill="#FFFFFF"/>${BOT_POTS}<path d="M150 56H356M150 80H356M150 104H356M150 128H356"/>
<rect y="140" width="360" height="30" fill="#FFE3F0"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 40} 140L${i * 40 - 10} 170" stroke="#FF9EC4" stroke-width="1.2"/>`).join('')}<path d="M0 140H360"/>
<g transform="translate(104 154)">${BOT_PUF}</g>
<g transform="translate(104 150)">${BOT_A_SEU}</g>
<g class="bot-adria" style="transform:translate(236px,152px)"><g>${BOT_A_DRET}</g></g>
<g transform="translate(304 152) scale(-1 1)">${BOT_CLARA}</g>
</g></svg>`;

// The shelf in the panel, one drawing per product, in the order of t.prods.
const botBarra = c => `<rect x="13" y="22" width="14" height="15" rx="2" fill="#1C2147"/><rect x="14" y="17.5" width="12" height="5" fill="#FFD23F"/><path d="M16 18V9L24 4V18Z" fill="${c}"/><path d="M18.5 16V10" stroke="#FFFFFF" stroke-width="1.6"/>`;
const BOT_PRODS = [
  botBarra('#FF79B4'),
  botBarra('#E0233A'),
  `<rect x="6" y="9" width="10" height="28" rx="3" fill="#1C2147"/><rect x="6" y="9" width="10" height="6" rx="2" fill="#FF4F9A"/><rect x="24" y="24" width="9" height="13" rx="2" fill="#FF4F9A"/><path d="M28.5 24V13" stroke-width="1.8"/><rect x="26" y="3" width="5" height="11" rx="2.5" fill="#1C2147"/><path d="M24.5 6h8M24.5 9h8M24.5 12h8" stroke-width="1.2"/>`,
  `<rect x="8" y="17" width="22" height="20" rx="5" fill="#A6EBFF"/><path d="M12.5 21v8" stroke="#FFFFFF" stroke-width="2"/><rect x="15" y="12" width="8" height="5.5" fill="#FFD23F"/><rect x="13.5" y="6" width="11" height="6.5" rx="1.5" fill="#1C2147"/><path d="M24.5 9H30" stroke-width="1.6"/><circle cx="33.5" cy="9" r="3.6" fill="#FF4F9A"/>`,
  `<rect x="6" y="18" width="28" height="17" rx="4" fill="#FFFFFF"/><rect x="5" y="11" width="30" height="8" rx="2.5" fill="#A6EBFF"/><path d="M15 31q-4 0-4-3t4-3q1-3 4-3t4 3q4 0 4 3t-4 3z" fill="#D7E6FF" stroke-width="1.4"/>`,
  `<ellipse cx="20" cy="13" rx="14" ry="8" fill="#D7E6FF"/><path d="M11 12q4-3 8-2" stroke="#FFFFFF" stroke-width="1.6" fill="none"/><ellipse cx="20" cy="27" rx="15" ry="9" fill="#1C2147"/><ellipse cx="20" cy="26" rx="10.5" ry="5.5" fill="#FF9EC4" stroke-width="1.4"/>`,
  `<rect x="4" y="9" width="32" height="23" rx="3" fill="#1C2147"/>${['#F2C9A0', '#C77DFF', '#FF79B4', '#8A552F', '#FFD23F', '#2BA8FF'].map((c, i) => `<rect x="${7 + i % 3 * 9.5}" y="${12 + Math.floor(i / 3) * 9.5}" width="7.5" height="7.5" rx="1.5" fill="${c}" stroke="none"/>`).join('')}`,
  `${botBras('M9 36L21 20', '#FF4F9A', 2.4)}<path d="M18.5 23.5l5-6 4 3.2-5 6z" fill="#FFD23F" stroke-width="1.8"/><path d="M24 17q-2-9 6-12q8-1 7 7q-3 8-9 8z" fill="#8A552F" stroke-width="1.8"/>`
].map(s => `<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">${s}</g></svg>`);

// The keepsake in the album: the eyecatch card of episode 17.
const BOT_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="La Clara arrossega l'Adrià de la mà cap a una perfumeria">${BOT_CEL('bot-pic-cel')}
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#bot-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".5" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,150 ${a},${b} ${c},${d}"/>`).join('')}</g>
<rect x="150" y="70" width="160" height="146" fill="#FFFFFF"/>${botRatlles(150, 70, 160, 146)}<rect x="150" y="70" width="160" height="146" fill="none"/>
<rect x="172" y="80" width="128" height="22" fill="#1C2147"/><text x="236" y="96.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="13" fill="#FFFFFF" stroke="none">PERFUMS</text>
<rect y="214" width="300" height="38" fill="#F4F7FF"/>
<g transform="translate(96 244) scale(1.55)">${BOT_A_PLANTA}</g>
<g transform="translate(183 244) scale(1.55)">${BOT_CLARA}</g>
${BOT_ESTEL(258, 140, 12)}${BOT_ESTEL(46, 66, 8)}${BOT_ESTEL(124, 40, 6)}
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">${T.botigues.title}</text>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const BOT = {
  planta: [[1300, 2300], [1100, 1900], [900, 1500]], // ms he stays dug in, from and to
  finestra: [1000, 1400, 1900],                     // ms he stays distracted; a little less at each step
  passos: 7,                                         // pulls from the bench to the perfumery
  excusa: [9000, 12500, 17000],                      // ms to answer an excuse
  paciencia: [26000, 34000, 46000],                  // ms his patience lasts, full to empty
  premi: 0.22, castig: 0.12,                         // patience back for a good pick, and lost for a wrong one
  x: [236, 182, 128, 74]                             // where he stands, from Clara's side to the door
};
const botEntre = ([a, b]) => a + Math.random() * (b - a);

JOCS.botigues = {
  pic: BOT_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-botigues" data-fase="0" data-nivell="0"><div class="bot-stage" role="img" aria-label="${t.aria}"></div><div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="bot-panel"></div></div>`;
    const root = $('.j-botigues', el), stage = $('.bot-stage', root), panel = $('.bot-panel', root), vn = $('.vn', root);
    const timers = new Set();
    let alive = true, onKey = null, who = '', fins = 0, espera = null;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    // Who speaks, and with which of their badges: say(line, 'clara', 'clara-gafas').
    const say = (s, w = 'adria', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
      stop(espera); fins = performance.now() + 1000 + 40 * s.length;
    };
    // A line no press of hers brings (a timer does) never replaces one she has not had time to read: it waits its turn (hold) or is dropped.
    const reac = (hold, ...a) => {
      const ms = fins - performance.now();
      if (ms <= 0) return say(...a);
      if (hold) { stop(espera); espera = later(() => say(...a), ms); }
    };
    // A story line: it stays until she presses "Següent".
    const conta = (...a) => { say(...a); return seguent(vn); };
    // Restarts a one-shot CSS animation class.
    const cop = (e, c) => { e.classList.remove(c); void e.getBoundingClientRect(); e.classList.add(c); };
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="bot-carta"><p class="bot-carta-n">${t.fase.replace('{n}', n)}</p><p class="bot-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.bot-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.bot-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    const handler = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // A focused button answers Enter and Space by itself.
      if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button')) return;
      onKey?.(e);
    };
    document.addEventListener('keydown', handler);

    /* Phase 1: he digs his heels in; she pulls only while a shop window has his attention. */
    function passadis() {
      root.dataset.fase = 1;
      stage.innerHTML = BOT_PASSADIS;
      panel.innerHTML = `<div class="bot-hud"><p><span>${t.fins}</span><b class="bot-n"></b></p><div class="bot-barra"><i></i></div></div>
        <p class="bot-estat"><b></b><span class="bot-finestra"><i></i></span></p>
        <button type="button" class="btn bot-estira" disabled>${t.estira} <kbd>${t.espai}</kbd></button>`;
      const tira = $('.bot-tira', stage), parella = $('.bot-parella', stage), estat = $('.bot-estat', panel), boto = $('.bot-estira', panel), barra = $('.bot-finestra i', panel);
      let pas = 0, ara, canvi, actiu = false, buida;
      const mou = () => {
        tira.style.transform = `translateX(${-pas * BOT_PAS}px)`;
        $('.bot-barra i', panel).style.width = pas / BOT.passos * 100 + '%';
        $('.bot-n', panel).textContent = `${pas}/${BOT.passos}`;
      };
      const posa = e => {
        ara = e; root.dataset.adria = e; estat.dataset.e = e; $('b', estat).textContent = t[e];
        boto.classList.toggle('bot-toca', e === 'despista' && lvl() === 2);
      };
      function planta() { posa('planta'); canvi = later(despista, botEntre(BOT.planta[lvl()])); }
      function despista() {
        posa('despista');
        const ms = BOT.finestra[lvl()] * (1 - pas * 0.04);
        // The Web Animations API, so reduced motion does not empty the bar at once: it tells the time left, it is not decoration.
        buida?.cancel(); buida = barra.animate([{ width: '100%' }, { width: '0%' }], { duration: ms, fill: 'forwards' });
        tone(1568, 0.08, 'triangle', 0, 0.08); tone(2093, 0.12, 'triangle', 0.07, 0.07);
        if (Math.random() < 0.6) reac(false, pick(t.mira));
        // Missed: he takes a step back towards the bench. It counts towards the easing, without the buzzer.
        canvi = later(() => {
          fail(true); snd('relliscada', 1, 1.2); reac(true, pick(t.enrere));
          if (pas > 0) { pas--; mou(); }
          cop(parella, 'bot-recula'); planta();
        }, ms);
      }
      function estira() {
        if (!actiu) return;
        stop(canvi);
        if (ara === 'despista') {
          pas++; mou(); cop(parella, 'bot-tiro'); hiss(0.18, 0.1, 1800); tone(330, 0.16, 'triangle', 0, 0.08, 660);
          if (pas >= BOT.passos) return arriba();
          if (Math.random() < 0.4) say(pick(t.tira), 'clara', 'clara-gafas');
          return planta();
        }
        // Pulling while he is dug in loses ground: hammering never gets there.
        fail(); snd('botigues-molla'); say(pick(t.plantat));
        if (pas > 0) { pas--; mou(); }
        cop(parella, 'bot-sacseja'); planta();
      }
      async function arriba() {
        actiu = false; boto.disabled = true; buida?.cancel();
        posa('planta'); estat.dataset.e = 'fet'; $('b', estat).textContent = t.arribat;
        root.classList.add('bot-entren'); snd('botigues-cascavells'); primerPla('adria', t.pp.arriba);
        await conta(t.arriba);
        say(t.dins, 'clara', 'clara-pinzell'); card(2, excuses);
      }
      boto.onclick = estira;
      onKey = e => { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); estira(); } };
      mou(); posa('planta'); say(t.comenca, 'clara', 'clara-gafas');
      card(1, async () => { await conta(t.cinc); actiu = true; boto.disabled = false; boto.focus({ preventScroll: true }); planta(); });
    }

    /* Phase 2: one excuse at a time; the right comeback sends him back to Clara, a wrong one or silence a step to the door. */
    function excuses() {
      root.dataset.fase = 2; root.classList.remove('bot-entren'); delete root.dataset.adria;
      stage.innerHTML = BOT_DINS;
      panel.innerHTML = `<div class="bot-hud"><p><span>${t.temps}</span><b class="bot-n"></b></p><div class="bot-barra bot-temps"><i></i></div></div><div class="bot-respostes"></div>`;
      const adria = $('.bot-adria', stage), resp = $('.bot-respostes', panel), barra = $('.bot-temps i', panel);
      // An excuse answered wrong comes back at the end of the queue.
      const cua = shuffle(t.excuses.map((_, i) => i));
      let ara, opcions, t0, tick = null, pos = 0, fets = 0;
      const camina = () => { adria.style.transform = `translate(${BOT.x[pos]}px, 152px)`; cop(adria, 'bot-camina'); };
      function torn() {
        ara = cua.shift();
        const [exc, bona] = t.excuses[ara];
        opcions = shuffle([bona, ...shuffle([...t.excuses.filter((_, i) => i !== ara).map(e => e[1]), ...t.falses]).slice(0, 2)]);
        resp.innerHTML = opcions.map((s, i) => `<button type="button" class="bot-resposta${s === bona && lvl() === 2 ? ' bot-toca' : ''}" data-i="${i}"><kbd>${i + 1}</kbd><span>${s}</span></button>`).join('');
        $$('.bot-resposta', resp).forEach(b => b.onclick = () => respon(+b.dataset.i));
        $('.bot-n', panel).textContent = t.excusa.replace('{n}', fets + 1);
        say(exc); tone(196, 0.14, 'square', 0, 0.04, 160);
        t0 = Date.now(); barra.style.width = '100%';
        tick = every(() => {
          const left = 1 - (Date.now() - t0) / BOT.excusa[lvl()];
          barra.style.width = Math.max(0, left) * 100 + '%';
          if (left <= 0) respon(-1);
        }, 100);
      }
      async function respon(i) {
        if (!tick) return;
        stop(tick); tick = null;
        $$('.bot-resposta', resp).forEach(b => b.disabled = true);
        const [, bona, reaccio] = t.excuses[ara];
        if (opcions[i] === bona) {
          fets++; sfx.ok(); $(`[data-i="${i}"]`, resp).classList.add('bot-be');
          if (pos > 0) { pos--; camina(); }
          await conta(bona, 'clara', 'clara-pinzell');
          await conta(reaccio);
          return fets >= t.excuses.length ? rendit() : torn();
        }
        fail(); cua.push(ara);
        if (i >= 0) $(`[data-i="${i}"]`, resp).classList.add('bot-mal');
        pos++; camina();
        await conta(i < 0 ? t.callat : pick(t.malament));
        // At the door Clara catches him and walks him back: she never loses him for good.
        if (pos >= BOT.x.length - 1) { snd('botigues-molla', 1, 0.8); pos = 0; camina(); await conta(t.porta, 'clara', 'clara-gafas'); }
        torn();
      }
      async function rendit() {
        resp.innerHTML = ''; primerPla('adria', t.pp.rendit); tone(392, 0.4, 'sawtooth', 0, 0.04, 196);
        await conta(t.rendit);
        say(t.llista, 'clara', 'clara-gafas'); card(3, llista);
      }
      onKey = e => { const i = ['1', '2', '3'].indexOf(e.key); if (i >= 0) { e.preventDefault(); respon(i); } };
      camina(); later(torn, 500);
    }

    /* Phase 3: the list. Each find gives him a little patience back; at zero he sits on the pouf and she pulls him up. */
    function llista() {
      root.dataset.fase = 3;
      stage.innerHTML = BOT_DINS;
      const adria = $('.bot-adria', stage);
      // Always one of the two lipsticks, so their colours matter.
      const vol = shuffle([pick([0, 1]), ...shuffle([2, 3, 4, 5, 6, 7]).slice(0, 3)]), tinc = new Set();
      panel.innerHTML = `<div class="bot-hud"><p><span>${t.pac}</span><b class="bot-n"></b></p><div class="bot-barra bot-pac"><i></i></div></div>
        <ul class="bot-llista">${vol.map(k => `<li data-k="${k}">${t.prods[k]}</li>`).join('')}</ul><div class="bot-prestatge"></div>`;
      const prest = $('.bot-prestatge', panel);
      let pac = 1, last = Date.now(), tick = null, seu = false, ordre = shuffle(t.prods.map((_, k) => k));
      const toca = () => $$('.bot-prod', prest).forEach(b => b.classList.toggle('bot-toca', lvl() === 2 && vol.includes(+b.dataset.k) && !tinc.has(+b.dataset.k)));
      // The shelf is restocked in a new order after every find.
      const omple = () => {
        prest.innerHTML = ordre.map((k, i) => `<button type="button" class="bot-prod${tinc.has(k) ? ' bot-fet' : ''}" data-k="${k}" aria-label="${t.prods[k]}"><kbd>${i + 1}</kbd>${BOT_PRODS[k]}<span>${t.prods[k]}</span></button>`).join('');
        $$('.bot-prod', prest).forEach(b => b.onclick = () => tria(b));
        toca();
      };
      const lloc = () => {
        adria.style.transform = `translate(${110 + 126 * pac}px, 152px)`;
        $('.bot-pac i', panel).style.width = pac * 100 + '%';
        $('.bot-n', panel).textContent = `${tinc.size}/${vol.length}`;
      };
      function tria(b) {
        const k = +b.dataset.k;
        if (!tick || seu) return;
        if (vol.includes(k) && !tinc.has(k)) {
          tinc.add(k); snd('botigues-pop', 1, 0.9 + Math.random() * 0.2); tone(1320, 0.1, 'triangle', 0.05, 0.06);
          $(`.bot-llista [data-k="${k}"]`, panel).classList.add('bot-ratllat');
          pac = Math.min(1, pac + BOT.premi); lloc();
          if (tinc.size === vol.length) return pagar();
          if (Math.random() < 0.5) say(pick(t.bo), 'clara', 'clara-gafas');
          ordre = shuffle(ordre); return omple();
        }
        fail(); pac = Math.max(0.02, pac - BOT.castig); lloc();
        say(tinc.has(k) ? t.jaEl : pick(t.noHi));
        cop(b, 'bot-no'); toca();
      }
      async function asseu() {
        // The shelf ignores her while he sits, so the close-up hides nothing she has to act on. His patience does not run while the lines wait.
        seu = true; fail(); root.classList.add('bot-seu'); snd('relliscada', 1, 0.9); primerPla('adria', t.pp.seu);
        await conta(t.seu);
        await conta(t.aixeca, 'clara', 'clara-gafas');
        seu = false; pac = 1; last = Date.now(); root.classList.remove('bot-seu'); lloc(); toca();
      }
      // Won: saved at once, and the last two lines wait for her. The last "Següent" gives the keepsake.
      async function pagar() {
        stop(tick); tick = null; api.guanyat();
        $$('button', prest).forEach(b => b.disabled = true);
        snd('caixa'); root.classList.add('bot-carregat'); pac = 1; lloc();
        await conta(t.pagat);
        sfx.fanfare(); primerPla('clara-pinzell', t.pp.costat);
        await conta(t.costat, 'clara', 'clara-pinzell');
        api.win();
      }
      onKey = e => { const b = prest.children[['1', '2', '3', '4', '5', '6', '7', '8'].indexOf(e.key)]; if (b) { e.preventDefault(); if (!b.disabled) tria(b); } };
      omple(); lloc();
      tick = every(() => {
        const n = Date.now(), dt = n - last; last = n;
        if (seu) return;
        pac = Math.max(0, pac - dt / BOT.paciencia[lvl()]); lloc();
        // Not on top of a line she has just been given: until it is read she can still save it with a find.
        if (pac === 0 && performance.now() >= fins) asseu();
      }, 100);
    }

    // The close-ups' badges, fetched now so their faces are there the moment they cross the screen.
    document.createElement('div').innerHTML = ['clara-pinzell', 'adria'].map(face).join('');
    lvl(); passadis();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', handler); };
  }
};
