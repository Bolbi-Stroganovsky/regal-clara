// Day 18: Paula, Clara's sister, sneaks into her room for clothes, make-up and creams, sweets and the hair styler.
// Clara hides under the blanket and catches her in the act: by day, then in the dark. Two phases.
// The engine (app.js) provides T, JOCS, $, $$, pick, calm, sfx, tone, hiss, snd, SONS and face.

T.paula = {
  title: 'La Paula',
  // The spots show their keys, so the intro does not list them: it has to fit a phone.
  intro: "La Paula se't cola a l'habitació. Enxampa-la amb les mans a la massa: ni abans, ni després.",
  hints: [
    'Ara la Paula va més a poc a poc i triga més a fugir.',
    'Ara et marco en groc on té les mans a la massa.'
  ],
  peu: "La Paula de puntetes cap al teu Airwrap, i tu sota la manta, esperant-la.",
  aria: "La teva habitació: la porta, l'armari, el tocador, el calaix de les llaminadures i l'Airwrap. Tu ets al llit, sota la manta.",
  fase: 'Fase {n} de 2',
  fases: ['De puntetes', 'A les fosques'],
  // The button that starts each phase.
  som: ['Fes guàrdia', 'Fes veure que dorms'],
  clara: 'Clara',
  paula: 'Paula',
  adria: 'Adrià',
  // The four spots, in the order of their keys.
  boto: ["Enxampa-la a l'armari", 'Enxampa-la al tocador', 'Enxampa-la al calaix de les llaminadures', "Enxampa-la a l'Airwrap"],
  coses: { jersei: 'el jersei', vestit: 'el vestit', pintallavis: 'el pintallavis', crema: 'la crema', llaminadures: 'les llaminadures', airwrap: "l'Airwrap" },
  enxampades: 'Enxampades',
  habitacio: "A l'habitació",
  endutTxt: "S'ha endut {x}",
  // What each spot sounds like when someone touches it.
  ono: ['NYIIIC', 'CLIC', 'CRIC-CRAC', 'VRRRUM'],

  comenca: "Avui la Paula no s'endú res. Sota la manta, quieta, i l'enxampo quan agafi alguna cosa.",
  regla: "Primer es fa la innocent. Quan tingui alguna cosa a la mà: ara!",
  ningu: 'Encara no ha entrat ningú. Paciència.',
  // Paula, caught too early: nothing in her hands, nothing to prove.
  aviat: ['Què? Només passava.', 'Jo? Mirava, només mirava.', 'Si no he tocat res!', 'Buscava el carregador. El meu. Que és aquí.'],
  aviatNit: ['Venia a dir-te bona nit. Bona nit!', 'Soc sonàmbula. Ho sabies, oi?', 'Anava al lavabo. Per aquí, sí.'],
  enxampada: 'Enxampada!',
  // Paula's excuses, by spot.
  excuses: [
    ["Només volia veure si m'anava bé!", 'Te l\'estava plegant, que el tenies fatal.'],
    ["T'ho provava… per tu!", 'Era per mirar el color, de veritat.'],
    ['Comprovava que no estiguessin caducades!', "Una! Només n'agafava una!"],
    ['Un minut! Només per al serrell!', "Te l'escalfava perquè el trobessis a punt!"]
  ],
  // Paula, getting away with it.
  endut: ["M'enduc {x}. Gràcies, Clara!", 'Ja et tornaré {x}. Algun dia.', "Visca! M'enduc {x}."],
  // Adrià, the decoy: he only came to leave her a hot chocolate.
  adriaTocat: ['Ei, que soc jo! Et portava un cacau calent.', 'Soc jo! Venia pel cacau… i per una gominola.', 'Jo només venia a deixar el cacau…'],
  buida: "M'ha buidat l'habitació! La mare li fa tornar-ho tot. Torno sota la manta.",
  diaFi: 'Tres vegades enxampada. De dia ja no s\'hi atrevirà.',
  nit: 'Esperarà que dormi. Doncs jo faig veure que dormo.',
  reglaNit: "A les fosques només li veig els ulls. Soroll i ulls: és ella.",
  vent: 'Només era la casa, que cruix. I la Paula ho ha sentit i ha fugit.',
  // The end: Paula gives everything back, more or less. A fourth item is that line's anime close-up.
  final: [
    ["D'acord, d'acord. Ho torno tot.", 'paula', 'paula', 'Ho torno tot!'],
    ["Però dissabte em deixes l'Airwrap?", 'paula'],
    ['Ni de broma.', 'clara', 'clara-gafas', 'Ni de broma!'],
    ['Demà porto un forrellat. I un cadenat.', 'adria']
  ],
  // The other close-ups: the day cleared, and the first time she plays innocent.
  pp: { dia: 'Tres de tres!', innocent: 'Soc innocent!' },
  fi: "Fi de l'episodi"
};

Object.assign(SONS, { 'paula-xiulet': [1, 0.27], 'paula-cruixit': [3, 1], 'paula-porta': [1, 0.95], botzina: [1, 0.13] });

/* ---------- the drawings ---------- */
// The things she can take, drawn in a 24 x 24 box: the HUD, the furniture and Paula's hand share them.
const PAU_ICO = {
  jersei: '<path d="M8 3L2 7l3 5 2-1v10h10V11l2 1 3-5-6-4q-1 3-4 3T8 3z" fill="#FF7EB6"/><path d="M7 15h10" stroke-width="1.2"/>',
  vestit: '<path d="M9 2v4l-2 3 2 2-5 11h16l-5-11 2-2-2-3V2" fill="#FFD23F"/><path d="M8 11h8" stroke-width="1.2"/>',
  pintallavis: '<rect x="7.5" y="12" width="9" height="10" rx="1.5" fill="#1C2147"/><rect x="8.5" y="8.5" width="7" height="4" fill="#FFD23F"/><path d="M9.5 8.5V5l5-3v6.5z" fill="#FF2E7E"/>',
  crema: '<rect x="4" y="11" width="16" height="10" rx="3" fill="#FFFFFF"/><rect x="5" y="6.5" width="14" height="5" rx="2" fill="#FF9CC8"/><path d="M9 16h6" stroke-width="1.2"/>',
  llaminadures: '<path d="M2 7l5 5-5 5zM22 7l-5 5 5 5z" fill="#7FD6FF"/><circle cx="12" cy="12" r="6" fill="#FF4F9A"/><path d="M9 9.5q3 1 6 5" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>',
  airwrap: '<rect x="9" y="1.5" width="6" height="7" rx="3" fill="#8A5BC4"/><rect x="9.5" y="7.5" width="5" height="13" rx="2.5" fill="#C9A0F0"/><rect x="9.5" y="13" width="5" height="2" fill="#FFD23F" stroke="none"/><path d="M12 20.5q0 2.5 5 2.5" fill="none" stroke-width="1.4"/>'
};
const PAU_COSES = Object.keys(PAU_ICO);
// The four spots: where Paula stands (x), the strip the button covers (z), where its noise pops up (oy, % from the top) and what it holds.
const PAU_LLOCS = [
  { id: 'armari', x: 84, z: [46, 116], oy: 16, coses: ['jersei', 'vestit'] },
  { id: 'tocador', x: 152, z: [116, 188], oy: 28, coses: ['pintallavis', 'crema'] },
  { id: 'calaix', x: 216, z: [188, 244], oy: 36, coses: ['llaminadures'] },
  { id: 'airwrap', x: 271, z: [244, 298], oy: 22, coses: ['airwrap'] }
];
const PAU_PORTA = 24;
const PAU_ESTEL = (x, y, r, fill) => `<path d="M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z" fill="${fill}"/>`;

// Paula, as in her badge: long dark-red hair gone thin, a bald crown, tanned, heavy eyelids, a baggy charcoal hoodie. Drawn facing right, feet on 0,0.
// `arms` picks the poses drawn; the game toggles them with classes.
const PAU_PAULA = (ma = '', arms = ['baix', 'mig', 'amunt']) => `<ellipse cy="0" rx="12" ry="2.6" fill="rgb(28 33 71 / .22)" stroke="none"/>
<g class="pau-gir"><g class="pau-bot"><g class="pau-cos">
<rect x="-7" y="-19" width="6" height="16" rx="2" fill="#4B4F7A"/><rect x="1" y="-19" width="6" height="16" rx="2" fill="#4B4F7A"/>
<ellipse cx="-3" cy="-2.6" rx="4.2" ry="2.4" fill="#C9CBD6"/><ellipse cx="5" cy="-2.6" rx="4.2" ry="2.4" fill="#C9CBD6"/>
<path d="M-12-15q-2-21 12-23q14 2 12 23z" fill="#3E3D4A"/>
<path d="M-9-35q2-6 9-4l-1 3q-5-1-8 1z" fill="#4B4A58" stroke-width="1.2"/>
<path d="M2.5-35v6M5.5-35v4.5" stroke="#E8E4DA" stroke-width="1.1"/>
${arms.includes('baix') ? '<g class="pau-baix"><rect x="5" y="-35" width="5.5" height="14" rx="2.7" fill="#3E3D4A"/><circle cx="7.7" cy="-21" r="2.4" fill="#D4A07C"/></g>' : ''}
<path d="M-9-50C-13-42-14-32-12-21M-6-54C-12-47-11-35-9-24" fill="none" stroke-width="3.4" stroke-linecap="round"/>
<path d="M-9-50C-13-42-14-32-12-21M-6-54C-12-47-11-35-9-24" fill="none" stroke="#8A2419" stroke-width="1.7" stroke-linecap="round"/>
<circle cx=".5" cy="-46" r="10" fill="#D4A07C"/>
<circle cx="-3.5" cy="-45" r="2.2" fill="#D4A07C" stroke-width="1.2"/>
<path d="M-4.5-53.5q4-3 8.5-1.5" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<path d="M-7-52q5-5 12-3.5" fill="none" stroke="#8A2419" stroke-width=".9"/>
<path d="M2.5-55C-1.5-50-2.5-43-1.5-35" fill="none" stroke-width="3.2" stroke-linecap="round"/><path d="M2.5-55C-1.5-50-2.5-43-1.5-35" fill="none" stroke="#8A2419" stroke-width="1.6" stroke-linecap="round"/>
<path d="M3.5-40.6q3 1.2 6-1.4" fill="none" stroke-width="1.3"/>
</g>
<g class="pau-ulls"><ellipse class="pau-halo" cx="5" cy="-46" rx="7.5" ry="4.5" fill="#FFF27A" opacity=".35" stroke="none"/><ellipse cx="3" cy="-45.4" rx="1.2" ry="1.4" fill="#4A2A18" stroke="none"/><ellipse cx="7.6" cy="-45.4" rx="1.2" ry="1.4" fill="#4A2A18" stroke="none"/><path d="M1.8-46.9h2.6M6.4-46.9h2.6" stroke-width=".9"/></g>
${arms.includes('mig') ? '<g class="pau-mig"><rect x="4" y="-33" width="15" height="5.5" rx="2.7" fill="#3E3D4A"/><circle cx="19.5" cy="-30.2" r="2.6" fill="#D4A07C"/></g>' : ''}
${arms.includes('amunt') ? `<g class="pau-amunt"><rect x="9" y="-56" width="5.5" height="22" rx="2.7" fill="#3E3D4A" transform="rotate(16 12 -34)"/><circle cx="18" cy="-55.5" r="2.6" fill="#D4A07C"/><g class="pau-ma" transform="translate(9.6 -73) scale(.7)">${ma}</g></g>` : ''}
</g></g>`;
// Adrià: taller, glasses, black T-shirt, and a hot chocolate for Clara.
const PAU_ADRIA = `<ellipse cy="0" rx="13" ry="2.8" fill="rgb(28 33 71 / .22)" stroke="none"/>
<g class="pau-gir"><g class="pau-bot">
<rect x="-8" y="-28" width="7" height="25" rx="2" fill="#4563C2"/><rect x="1" y="-28" width="7" height="25" rx="2" fill="#4563C2"/>
<ellipse cx="-4" cy="-2.6" rx="5" ry="2.6" fill="#FFFFFF"/><ellipse cx="5" cy="-2.6" rx="5" ry="2.6" fill="#FFFFFF"/>
<path d="M-11-26q-2-24 11-26q13 2 11 26z" fill="#2A2A35"/>
<circle cx="1" cy="-62" r="10.5" fill="#FFE3CF"/>
<path d="M-9.5-62q-1-13 10-13t11 9q-5-4-10-3-6-1-11 7z" fill="#6B3F26"/>
<circle cx="4.5" cy="-61" r="3" fill="#FFFFFF" fill-opacity=".45" stroke-width="1.3"/><circle cx="10.5" cy="-61" r="3" fill="#FFFFFF" fill-opacity=".45" stroke-width="1.3"/><path d="M7.5-61.5h0" stroke-width="1.3"/>
<circle cx="4.8" cy="-61" r=".9" fill="#1C2147" stroke="none"/><circle cx="10.8" cy="-61" r=".9" fill="#1C2147" stroke="none"/>
<path d="M5-55.5q3 1.6 5.5-.8" fill="none" stroke-width="1.3"/>
<rect x="3" y="-45" width="14" height="5.5" rx="2.7" fill="#2A2A35"/><circle cx="17" cy="-42.3" r="2.6" fill="#FFE3CF"/>
<g class="pau-tassa"><rect x="15" y="-52" width="10" height="11" rx="2" fill="#FFFFFF"/><path d="M25-49q4 0 4 3t-4 3" fill="none" stroke-width="1.6"/><path d="M18-55q-2-3 0-5M22-55q-2-3 0-5" fill="none" stroke-width="1.2"/></g>
</g></g>`;
// Clara under a hamster-hood blanket, only her face out, eyes on the door. The face is at 0,0.
const PAU_CLARA = `<path d="M-26 14q0-22 22-26q28-3 42 10q8 8 8 16z" fill="#F2B65A"/>
<circle cx="-12" cy="-12" r="5.5" fill="#F2B65A"/><circle cx="-12" cy="-12" r="2.5" fill="#FF9CC8" stroke="none"/>
<circle cx="7" cy="-13" r="5.5" fill="#F2B65A"/><circle cx="7" cy="-13" r="2.5" fill="#FF9CC8" stroke="none"/>
<ellipse cx="-2" cy="1" rx="12" ry="11" fill="#FFF3DE"/>
<path d="M-11 1q-2 7-1 12M7 1q2 7 1 12" fill="none" stroke="#7A4A2E" stroke-width="3"/>
<circle cx="-2" cy="2" r="8" fill="#FFE3CF"/>
<path d="M-10 1q0-9 8-9t8 9q-3-4-8-4t-8 4z" fill="#7A4A2E" stroke-width="1.3"/>
<ellipse cx="-6.5" cy="3.5" rx="1.5" ry="2.2" fill="#1C2147" stroke="none"/><ellipse cx="-.5" cy="3.5" rx="1.5" ry="2.2" fill="#1C2147" stroke="none"/>
<ellipse cx="-8" cy="7" rx="1.8" ry="1" fill="#FF9CC8" stroke="none"/><ellipse cx="3" cy="7" rx="1.8" ry="1" fill="#FF9CC8" stroke="none"/>`;

// Clara's room, front on: the door, the wardrobe, the make-up desk, the sweets drawer, the styler on its little table, and her bed.
const PAU_HAB = aria => `<svg viewBox="0 0 360 200" class="pau-svg" role="img" aria-label="${aria}">
<defs><linearGradient id="pau-vidre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="152" fill="#FFE3F1" stroke="none"/>
<g stroke="none">${[[24, 20, 5], [130, 16, 4], [180, 32, 3.5], [256, 40, 5], [286, 96, 3.5], [152, 136, 4], [250, 132, 3.5]].map(([x, y, r]) => PAU_ESTEL(x, y, r, '#FFC4E0')).join('')}</g>
<rect y="150" width="360" height="50" fill="#F5C08E"/>
<path d="M0 166H360M0 184H360M40 150v16M120 150v16M210 150v16M300 150v16M80 166v18M170 166v18M260 166v18M20 184v16M140 184v16M230 184v16M330 184v16" stroke="#D99A66" stroke-width="1.4"/>
<rect y="145" width="360" height="5" fill="#FFFFFF" stroke-width="1.6"/>
<ellipse cx="190" cy="178" rx="74" ry="13" fill="#C9B6FF"/><ellipse cx="190" cy="178" rx="58" ry="8" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="4 4"/>

<rect x="2" y="40" width="44" height="111" fill="#FFFFFF"/><rect x="7" y="45" width="34" height="106" fill="#2E2A55"/>
<g class="pau-porta"><rect x="7" y="45" width="34" height="106" fill="#FFB4D2"/><rect x="12" y="98" width="24" height="44" rx="2" fill="none" stroke-width="1.6"/><circle cx="35" cy="97" r="2.6" fill="#FFD23F" stroke-width="1.6"/>
<circle cx="24" cy="70" r="9" fill="#FFFFFF" stroke="#FF2E5E" stroke-width="2.6"/><text x="24" y="74.5" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="12" fill="#1C2147" stroke="none">P</text><path d="M17.6 63.6l12.8 12.8" stroke="#FF2E5E" stroke-width="2.6"/></g>

<rect x="46" y="20" width="72" height="9" rx="2" fill="#FF9CC8"/><rect x="50" y="29" width="64" height="117" fill="#FFFFFF"/>
<rect x="83" y="32" width="28" height="112" fill="#4A3E7A"/><path d="M84 40H110" stroke="#FFFFFF" stroke-width="1.6"/>
<g class="pau-o-jersei"><path d="M88 40v3M88 43l-4 2" fill="none" stroke="#FFFFFF" stroke-width="1.2"/><g transform="translate(83 42) scale(.75)">${PAU_ICO.jersei}</g><path d="M82 96q-5 6-2 14" fill="none" stroke="#FF7EB6" stroke-width="4" stroke-linecap="round"/></g>
<g class="pau-o-vestit"><path d="M104 40v3" stroke="#FFFFFF" stroke-width="1.2"/><g transform="translate(95 42) scale(.85)">${PAU_ICO.vestit}</g></g>
<rect x="53" y="32" width="29" height="112" rx="1" fill="#FFD6E8"/><path d="M78 80v12" stroke-width="2.6" stroke-linecap="round"/>
<g class="pau-armari"><rect x="83" y="32" width="28" height="112" rx="1" fill="#FFD6E8"/><path d="M87 80v12" stroke-width="2.6" stroke-linecap="round"/></g>
<path d="M60 50q4-6 10-2 5-3 7 3 4 2 1 6H61q-4-3-1-7z" fill="#FFFFFF" stroke-width="1.4"/>

<ellipse cx="152" cy="70" rx="23" ry="27" fill="#FFD23F"/><ellipse cx="152" cy="70" rx="17" ry="21" fill="#CFF3FF"/><path d="M142 62q3-9 11-11" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
${[[127, 70], [177, 70], [131, 52], [173, 52], [141, 40], [163, 40], [152, 37]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#FFFFFF" stroke-width="1.4"/>`).join('')}
<rect x="149" y="96" width="6" height="7" fill="#FFD23F"/>
<rect x="118" y="102" width="68" height="7" rx="2" fill="#FFFFFF"/><rect x="122" y="109" width="60" height="12" fill="#FFD6E8"/><circle cx="152" cy="115" r="2" fill="#FFD23F" stroke-width="1.4"/>
<path d="M126 121v26M178 121v26" stroke-width="3"/>
<g class="pau-o-pintallavis" transform="translate(124 84) scale(.75)">${PAU_ICO.pintallavis}</g>
<g class="pau-o-crema" transform="translate(162 87) scale(.68)">${PAU_ICO.crema}</g>
<g class="pau-cacao"><rect x="145" y="91" width="10" height="11" rx="2" fill="#FFFFFF"/><path d="M155 94q4 0 4 3t-4 3" fill="none" stroke-width="1.6"/><path d="M148 87q-2-3 0-5M152 87q-2-3 0-5" fill="none" stroke-width="1.2"/></g>

<g transform="translate(196 18)"><rect width="40" height="46" rx="2" fill="#FFFFFF"/><rect x="4" y="4" width="32" height="38" fill="#FFF3B8" stroke-width="1.4"/><path d="M7 35q-2-8 8-9 4-5 12 0 8 2 6 9z" fill="#FFFFFF" stroke-width="1.4"/><ellipse cx="20" cy="30" rx="8" ry="5.5" fill="#FFC21F" stroke-width="1.4"/><path d="M15.5 30.5h3M21.5 30.5h3" stroke-width="1.2"/><text x="24" y="19" font-family="Dela Gothic One, sans-serif" font-size="8" fill="#1C2147" stroke="none">z<tspan font-size="6" dy="-4">z</tspan></text></g>
<path d="M206 82h16l4 11h-24z" fill="#FFD23F"/><path d="M214 93v3" stroke-width="2"/>
<rect x="192" y="96" width="48" height="50" rx="2" fill="#FFFFFF"/>
<rect x="196" y="100" width="40" height="14" fill="#2E2A55"/>
<g class="pau-o-llaminadures">${[[202, 103, '#FF4F9A'], [212, 101, '#7FD6FF'], [222, 103, '#FFD23F'], [231, 102, '#9FE0C8']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" stroke-width="1.4"/>`).join('')}</g>
<g class="pau-calaix"><rect x="196" y="100" width="40" height="20" rx="2" fill="#9FE0C8"/><path d="M212 110h12" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(198 104) scale(.5)" stroke-width="2.4">${PAU_ICO.llaminadures}</g></g>
<rect x="196" y="123" width="40" height="20" rx="2" fill="#9FE0C8"/><path d="M210 133h12" stroke-width="2.6" stroke-linecap="round"/>

<rect x="254" y="121" width="34" height="25" fill="#FFFFFF"/><rect x="258" y="126" width="26" height="15" rx="2" fill="#C9B6FF" stroke-width="1.6"/><circle cx="271" cy="133.5" r="1.8" fill="#FFD23F" stroke-width="1.2"/>
<rect x="250" y="116" width="42" height="6" rx="2" fill="#FF9CC8"/>
<rect x="263" y="110" width="16" height="7" rx="3" fill="#E7E9F2"/>
<g class="pau-o-airwrap"><rect x="266.5" y="80" width="9" height="32" rx="4.5" fill="#C9A0F0"/><rect x="266.5" y="97" width="9" height="3" fill="#FFD23F" stroke="none"/><rect x="266" y="71" width="10" height="12" rx="5" fill="#8A5BC4"/><path d="M269 74v6M273 74v6" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="1 1.6"/><path d="M279 114q10 2 6 12t4 20" fill="none" stroke-width="1.6"/>
${PAU_ESTEL(258, 82, 5, '#FFD23F')}${PAU_ESTEL(286, 70, 4, '#FFD23F')}</g>

<rect x="298" y="14" width="56" height="50" rx="2" fill="#FFFFFF"/><rect x="303" y="19" width="46" height="40" fill="url(#pau-vidre)"/>
<path d="M308 34q2-6 8-4 4-5 9 0 5 0 4 5h-20z" fill="#FFFFFF" stroke-width="1.4"/>
<path d="M326 19v40M303 39h46" stroke-width="2"/>
<path d="M294 10q9 30 3 58h-7V10zM362 10q-9 30-3 58h3z" fill="#FF9CC8"/>
<rect x="304" y="86" width="64" height="44" rx="10" fill="#FF9CC8"/>
<rect x="300" y="116" width="66" height="20" rx="4" fill="#FFFFFF"/><rect x="304" y="136" width="5" height="11" fill="#1C2147"/>
<rect x="338" y="104" width="30" height="14" rx="6" fill="#FFFFFF"/>
<g class="pau-clara"><g transform="translate(322 112)">${PAU_CLARA}</g></g>

<rect class="pau-fosc" width="360" height="200" fill="#0B1033" stroke="none"/>
<path class="pau-raig" d="M303 59H349L330 200H200Z" fill="#CFE3FF" stroke="none"/>
<g class="pau-lluna"><rect x="303" y="19" width="46" height="40" fill="#1A1F4D"/><circle cx="337" cy="31" r="7" fill="#FFF3B8"/>${PAU_ESTEL(312, 28, 3, '#FFFFFF')}${PAU_ESTEL(320, 50, 2.5, '#FFFFFF')}<path d="M326 19v40M303 39h46" stroke-width="2"/></g>

<g class="pau-actor pau-adria pau-fora">${PAU_ADRIA}<text class="pau-bomb" x="0" y="-86" text-anchor="middle"></text></g>
<g class="pau-actor pau-paula pau-fora">${PAU_PAULA()}<text class="pau-bomb" x="0" y="-80" text-anchor="middle"></text></g>
</g></svg>`;

// The keepsake in the album: the eyecatch card of episode 18.
const PAU_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="Episodi 18: la Paula de puntetes amb l'Airwrap, i tu vigilant-la sota la manta">
<defs><linearGradient id="pau-pic-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4F9A"/><stop offset=".6" stop-color="#FF9CC8"/><stop offset="1" stop-color="#FFE3F1"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#pau-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".45" stroke="none">${[[0, 20, 0, 46], [0, 100, 0, 116], [0, 190, 0, 212], [300, 30, 300, 54], [300, 120, 300, 134], [300, 206, 300, 230], [80, 0, 100, 0], [210, 0, 226, 0]].map(([a, b, c, d]) => `<polygon points="150,140 ${a},${b} ${c},${d}"/>`).join('')}</g>
<rect y="214" width="300" height="90" fill="#F5C08E"/><path d="M0 240H300M0 270H300M60 214v26M170 214v26M260 214v26M110 240v30M220 240v30M30 270v30M150 270v30M250 270v30" stroke="#D99A66" stroke-width="1.6"/>
<ellipse cx="140" cy="268" rx="110" ry="20" fill="#C9B6FF"/><ellipse cx="140" cy="268" rx="86" ry="12" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6"/>
<g transform="translate(128 226) scale(2.45)">${PAU_PAULA(PAU_ICO.airwrap, ['amunt']).replace(/<ellipse class="pau-halo"[^>]*\/>/, '')}</g>
<g fill="#FFD23F" stroke-width="2">${PAU_ESTEL(204, 52, 13, '#FFD23F')}${PAU_ESTEL(52, 74, 9, '#FFD23F')}</g>
<g transform="translate(238 210) scale(1.9)">${PAU_CLARA}</g>
<text x="214" y="166" font-family="Dela Gothic One, sans-serif" font-size="30" fill="#FFD23F" stroke-width="2.4" paint-order="stroke" transform="rotate(10 214 166)">!</text>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const PAU = {
  finestra: [1300, 1800, 2500],  // ms Paula holds the thing up before she runs with it
  pas: [0.15, 0.12, 0.095],      // how fast she tiptoes, in drawing units per ms
  engany: [0.55, 0.45, 0.3],     // chance she stops at another spot first, pretending
  cruix: [0.5, 0.4, 0.25],       // chance, by night, that the house creaks somewhere she is not
  objectiu: 3                    // catches to clear each phase; by day Adrià comes in once, on the third raid
};

JOCS.paula = {
  pic: PAU_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-paula" data-fase="0" data-nivell="0" data-estat="fora"><div class="pau-stage">${PAU_HAB(t.aria)}
      <div class="pau-llocs">${PAU_LLOCS.map((l, i) => `<button type="button" class="pau-lloc" data-i="${i}" style="left:${l.z[0] / 3.6}%;width:${(l.z[1] - l.z[0]) / 3.6}%" aria-label="${t.boto[i]}"><kbd>${i + 1}</kbd></button>`).join('')}</div>
      <div class="pau-sorolls" aria-hidden="true"></div></div>
      <div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div>
      <div class="pau-panel"><div class="pau-fila"><span class="pau-et">${t.enxampades}</span><ol class="pau-estrelles">${'<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.6 1.7 7.2L12 17.6l-6.3 3.8 1.7-7.2L2 9.6 9 9z"/></svg></li>'.repeat(PAU.objectiu)}</ol></div>
      <div class="pau-fila"><span class="pau-et">${t.habitacio}</span><ul class="pau-coses">${PAU_COSES.map(c => `<li data-c="${c}" role="img" aria-label="${t.coses[c]}"><svg viewBox="0 0 24 24" aria-hidden="true">${PAU_ICO[c]}</svg></li>`).join('')}</ul></div></div></div>`;
    const root = $('.j-paula', el), stage = $('.pau-stage', root), panel = $('.pau-panel', root), sorolls = $('.pau-sorolls', root);
    const paula = $('.pau-paula', stage), adria = $('.pau-adria', stage), vn = $('.vn', root);
    const timers = new Set();
    let alive = true, who = '', fins = 0, raid = 0, actiu = false, nit = false, enxampades = 0, rondes = 0, adries = 0, adriaTocat = false, dit = 0, innocent = false;
    const robats = new Set();
    let cur = { qui: '', estat: 'fora', lloc: -1, cosa: '', fals: -1 };
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    // A wait that never resolves once the game is gone: every script checks its raid id after each one.
    const nap = ms => new Promise(r => later(r, ms));
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const fail = quiet => { api.fail(quiet); lvl(); };
    // Who speaks, and with which of their badges: say(line, 'clara', 'clara-gafas').
    const say = (s, w = 'clara', cara = w) => {
      if (cara !== who) { who = cara; $('.vn-face', root).innerHTML = face(cara); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
      fins = performance.now() + 1000 + 40 * s.length;
    };
    // A story line: it stays until she presses "Següent".
    const conta = (...a) => { say(...a); return seguent(vn); };
    // Before a line no press of hers brings: the time she still needs to read the one on screen.
    const llegit = async () => { while (performance.now() < fins) await nap(fins - performance.now()); };
    // The card between phases.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="pau-carta"><p class="pau-carta-n">${t.fase.replace('{n}', n)}</p><p class="pau-carta-t">${t.fases[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.pau-carta .btn', stage);
      b.onclick = () => { sfx.tap(); $('.pau-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };
    // The state lives on the root too: the CSS marks the spot at level 2 and the play-through test reads it.
    const estat = (qui, e, lloc = -1) => {
      Object.assign(cur, { qui, estat: e, lloc });
      Object.assign(root.dataset, { qui, estat: e, lloc });
      $$('.pau-lloc', stage).forEach(b => b.classList.toggle('pau-ara', e === 'agafa' && +b.dataset.i === lloc));
    };
    const bomb = (g, s) => { $('.pau-bomb', g).textContent = s; };
    const porta = obre => root.classList.toggle('pau-porta-oberta', obre);
    const tanca = () => PAU_LLOCS.forEach(l => root.classList.remove('pau-obre-' + l.id));
    const resten = i => PAU_LLOCS[i].coses.filter(c => !robats.has(c));
    const xAra = g => { const m = getComputedStyle(g).transform; return m && m !== 'none' ? new DOMMatrixReadOnly(m).e : PAU_PORTA; };
    const posa = (g, x, ms) => { g.style.transitionDuration = ms + 'ms'; g.style.transform = `translate(${x}px, 158px) scale(1.15)`; };
    const atura = g => { posa(g, xAra(g), 0); g.classList.remove('pau-camina'); };
    const ono = i => {
      const p = document.createElement('p');
      p.className = 'pau-ono'; p.textContent = t.ono[i];
      p.style.left = PAU_LLOCS[i].x / 3.6 + '%'; p.style.top = PAU_LLOCS[i].oy + '%';
      sorolls.append(p); PAU_SO[i](later);
      return () => p.remove();
    };
    const estrelles = () => $$('.pau-estrelles li', panel).forEach((li, i) => li.classList.toggle('pau-si', i < enxampades));
    const coses = () => $$('.pau-coses li', panel).forEach(li => {
      const c = li.dataset.c, fora = robats.has(c);
      li.classList.toggle('pau-robat', fora); li.setAttribute('aria-label', fora ? t.endutTxt.replace('{x}', t.coses[c]) : t.coses[c]);
      $('.pau-o-' + c, stage).classList.toggle('pau-fora', fora);
    });
    const salta = () => { const c = $('.pau-clara', stage); c.classList.remove('pau-salta'); void c.getBoundingClientRect(); c.classList.add('pau-salta'); };
    const marca = (i, cls) => { const b = $(`.pau-lloc[data-i="${i}"]`, stage); b.classList.add(cls); later(() => b.classList.remove(cls), 600); };

    async function camina(g, x, vel, ok) {
      const from = xAra(g), ms = Math.max(80, Math.abs(x - from) / vel);
      g.classList.toggle('pau-esq', x < from); g.classList.add('pau-camina');
      posa(g, from, 0); void g.getBoundingClientRect(); posa(g, x, ms);
      await nap(ms);
      if (ok()) g.classList.remove('pau-camina');
    }
    async function entra(g, ok) {
      porta(true); tone(300, 0.35, 'sawtooth', 0, 0.02, 520);
      posa(g, PAU_PORTA, 0); g.classList.remove('pau-fora', 'pau-esq');
      await nap(450);
      return ok();
    }
    async function surt(g, vel, ok) {
      await camina(g, PAU_PORTA, vel, ok);
      if (!ok()) return false;
      g.classList.add('pau-fora'); porta(false); tone(160, 0.12, 'sine', 0, 0.12);
      return true;
    }

    /* One raid: Paula comes in, may stop somewhere first pretending, goes for a thing and holds it up. That is the moment. */
    async function ronda() {
      const id = ++raid, ok = () => alive && id === raid;
      estat('', 'fora');
      await nap(700 + Math.random() * 1200); if (!ok()) return;
      const n = lvl();
      rondes++;
      if (!nit && rondes === 3 && !adries) { adries++; return visita(ok); }
      const lloc = pick(PAU_LLOCS.map((l, i) => i).filter(i => resten(i).length));
      const fals = Math.random() < PAU.engany[n] ? pick([0, 1, 2, 3].filter(i => i !== lloc)) : -1;
      // In the dark the house creaks too, somewhere she is not: noise without eyes is not her.
      let cruix = nit && Math.random() < PAU.cruix[n];
      const cruixa = () => {
        cruix = false;
        // Away from her path if it can be, so her eyes are not under the noise.
        const a = Math.min(xAra(paula), PAU_LLOCS[lloc].x) - 20, z = Math.max(xAra(paula), PAU_LLOCS[lloc].x) + 20;
        const lliures = [0, 1, 2, 3].filter(i => i !== fals && i !== lloc), lluny = lliures.filter(i => PAU_LLOCS[i].x < a || PAU_LLOCS[i].x > z);
        const j = pick(lluny.length ? lluny : lliures), treu = ono(j);
        cur.fals = j; later(() => { treu(); if (cur.fals === j) cur.fals = -1; }, 900);
      };
      if (!await entra(paula, ok)) return;
      estat('paula', 'camina');
      if (fals >= 0) {
        await camina(paula, PAU_LLOCS[fals].x, PAU.pas[n], ok); if (!ok()) return;
        estat('paula', 'mira', fals);
        // The fake-out: at first she even reaches out, then thinks better of it.
        const mig = n === 0 && Math.random() < 0.5;
        paula.classList.toggle('pau-mig-on', mig); bomb(paula, mig ? '' : pick(['?', '♪']));
        if (cruix && Math.random() < 0.5) cruixa();
        await nap(800 + Math.random() * 600); if (!ok()) return;
        paula.classList.remove('pau-mig-on'); bomb(paula, '');
        estat('paula', 'camina');
      }
      if (cruix) later(() => { if (ok() && cur.estat === 'camina') cruixa(); }, 300);
      await camina(paula, PAU_LLOCS[lloc].x, PAU.pas[lvl()], ok); if (!ok()) return;
      estat('paula', 'espera', lloc);
      await nap(250 + Math.random() * 650); if (!ok()) return;
      // Hands in the till.
      const cosa = resten(lloc)[0];
      estat('paula', 'agafa', lloc); cur.cosa = cosa;
      paula.classList.add('pau-agafa'); $('.pau-ma', paula).innerHTML = PAU_ICO[cosa];
      $('.pau-o-' + cosa, stage).classList.add('pau-fora');
      root.classList.add('pau-obre-' + PAU_LLOCS[lloc].id);
      bomb(paula, '');
      const treu = ono(lloc);
      await nap(PAU.finestra[lvl()]); treu(); if (!ok()) return;
      fuig(true);
    }

    // Too slow, or the wrong spot: she runs off with it.
    async function fuig(sola) {
      const id = ++raid, ok = () => alive && id === raid, cosa = cur.cosa;
      $$('.pau-ono', sorolls).forEach(p => p.remove());
      estat('paula', 'fuig');
      robats.add(cosa); coses(); fail();
      $(`.pau-coses [data-c="${cosa}"]`, panel).classList.add('pau-pop');
      tanca(); bomb(paula, '♪');
      [988, 1175, 988, 1319].forEach((f, i) => tone(f, 0.07, 'triangle', i * 0.09, 0.06));
      if (cosa === 'llaminadures') snd('paula-cruixit', 1, 0.9 + Math.random() * 0.2);
      const diu = () => say(pick(t.endut).replace('{x}', t.coses[cosa]), 'paula');
      // Her time ran out: no press of Clara's brought this line, so it lets the one on screen be read first.
      const abans = $('.vn-text', root).textContent;
      if (sola && performance.now() < fins) llegit().then(() => { if ($('.vn-text', root).textContent === abans) diu(); }); else diu();
      await camina(paula, PAU_PORTA, 0.3, ok); if (!ok()) return;
      paula.classList.add('pau-fora'); paula.classList.remove('pau-agafa'); $('.pau-ma', paula).innerHTML = ''; bomb(paula, '');
      porta(false); snd('paula-porta', 0.6);
      if (robats.size === PAU_COSES.length) return buida(ok);
      ronda();
    }

    // In the act, on the right spot.
    async function enxampa() {
      const id = ++raid, ok = () => alive && id === raid, { lloc, cosa } = cur;
      $$('.pau-ono', sorolls).forEach(p => p.remove());
      estat('paula', 'pillada', lloc);
      enxampades++; estrelles();
      const fet = enxampades >= PAU.objectiu;
      if (fet) actiu = false;
      paula.classList.remove('pau-agafa'); paula.classList.add('pau-pillada'); $('.pau-ma', paula).innerHTML = '';
      $('.pau-o-' + cosa, stage).classList.remove('pau-fora'); tanca(); bomb(paula, '!!');
      snd('paula-xiulet'); sfx.thud(); tone(784, 0.3, 'square', 0.08, 0.04, 1568);
      stage.insertAdjacentHTML('beforeend', `<div class="pau-zas" style="--x:${PAU_LLOCS[lloc].x / 3.6}%"><p>${t.enxampada}</p></div>`);
      // The night's third catch wins the game: saved now, the scenes that follow wait for her.
      if (fet && nit) api.guanyat();
      // Caught: her excuse waits for Clara, and only then she slinks out.
      await conta(pick(t.excuses[lloc]), 'paula');
      $('.pau-zas', stage)?.remove(); if (!ok()) return;
      paula.classList.remove('pau-pillada'); bomb(paula, '');
      if (!await surt(paula, PAU.pas[0], ok)) return;
      if (!fet) return ronda();
      estat('', 'fora');
      if (nit) return final();
      sfx.ok(); primerPla('clara-gafas', t.pp.dia);
      await conta(t.diaFi, 'clara', 'clara-gafas');
      say(t.nit, 'clara', 'clara-llit'); card(2, () => fase(2));
    }

    // Caught with nothing in her hands yet, or Clara jumped at a creak: she slips out, and nothing is proved.
    async function aviat(linia) {
      const id = ++raid, ok = () => alive && id === raid;
      fail(); atura(paula); paula.classList.remove('pau-mig-on'); estat('paula', 'fuig');
      bomb(paula, '?');
      // Her innocent face, once a game. The line says what went wrong: it waits for Clara, then Paula walks out and the next raid starts.
      if (!linia && !innocent) { innocent = true; primerPla('paula', t.pp.innocent); }
      await (linia ? conta(linia, 'clara', 'clara-rara') : conta(pick(nit ? t.aviatNit : t.aviat), 'paula'));
      if (!ok()) return;
      bomb(paula, '');
      if (await surt(paula, PAU.pas[0] * 1.4, ok)) ronda();
    }

    // The decoy by day: Adrià, leaving her a hot chocolate on the make-up desk.
    async function visita(ok) {
      adriaTocat = false;
      if (!await entra(adria, ok)) return;
      estat('adria', 'camina');
      await camina(adria, 162, 0.11, ok); if (!ok()) return;
      estat('adria', 'deixa', 1);
      adria.classList.add('pau-sense'); $('.pau-cacao', stage).classList.add('pau-hi'); tone(2200, 0.05, 'triangle', 0, 0.06);
      bomb(adria, '♥');
      await nap(900); if (!ok()) return;
      bomb(adria, ''); estat('adria', 'camina');
      if (!await surt(adria, 0.13, ok)) return;
      adria.classList.remove('pau-sense');
      ronda();
    }

    async function buida(ok) {
      actiu = false; estat('', 'fora');
      await llegit(); if (!ok()) return;
      snd('botzina');
      await conta(t.buida, 'clara', 'clara-rara'); if (!ok()) return;
      robats.clear(); coses(); actiu = true; ronda();
    }

    function toca(i) {
      if (!actiu || cur.estat === 'fuig' || cur.estat === 'pillada') return;
      salta();
      if (cur.qui === 'paula' && cur.estat === 'agafa') {
        if (cur.lloc === i) return enxampa();
        marca(i, 'pau-no'); return fuig();
      }
      if (cur.qui === 'paula') { marca(i, 'pau-no'); return aviat(nit && cur.fals === i ? t.vent : ''); }
      if (cur.qui === 'adria') {
        marca(i, 'pau-no');
        if (!adriaTocat) { adriaTocat = true; fail(); say(pick(t.adriaTocat), 'adria'); bomb(adria, '!'); }
        return;
      }
      // Nobody in the room yet: no harm done, but no point either.
      if (Date.now() - dit > 1500) { dit = Date.now(); say(t.ningu, 'clara'); }
    }

    async function fase(n) {
      root.dataset.fase = n; nit = n === 2; root.classList.toggle('pau-nit', nit);
      robats.clear(); coses(); enxampades = 0; estrelles(); rondes = 0; adries = 0;
      // The rule of the phase: nobody comes in until she has read it.
      await conta(nit ? t.reglaNit : t.regla, 'clara', nit ? 'clara-llit' : 'clara');
      actiu = true; ronda();
    }

    // Morning: Paula gives it all back, and asks for the styler on Saturday.
    async function final() {
      raid++; actiu = false; estat('', 'fi');
      root.classList.remove('pau-nit');
      robats.clear(); coses(); $('.pau-o-airwrap', stage).classList.add('pau-fora');
      posa(paula, 190, 0); paula.classList.remove('pau-fora', 'pau-esq', 'pau-pillada'); paula.classList.add('pau-agafa');
      $('.pau-ma', paula).innerHTML = PAU_ICO.airwrap; bomb(paula, '');
      // Each line waits for her "Següent"; the last one waits for the end button instead.
      for (const [i, [s, w, cara, pp]] of t.final.entries()) {
        if (pp) primerPla(cara, pp);
        if (w === 'clara') { paula.classList.remove('pau-agafa'); $('.pau-ma', paula).innerHTML = ''; $('.pau-o-airwrap', stage).classList.remove('pau-fora'); bomb(paula, '…'); }
        if (i < t.final.length - 1) await conta(s, w, cara); else say(s, w, cara);
      }
      sfx.fanfare();
      panel.innerHTML = `<button type="button" class="btn pau-fi">${t.fi}</button>`;
      const b = $('.pau-fi', panel); b.onclick = () => api.win(); b.focus({ preventScroll: true });
    }

    const handler = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const i = ['1', '2', '3', '4'].indexOf(e.key);
      if (i >= 0) { e.preventDefault(); toca(i); }
    };
    document.addEventListener('keydown', handler);
    $$('.pau-lloc', stage).forEach(b => b.onclick = () => toca(+b.dataset.i));
    // Soft steps while someone tiptoes.
    every(() => { if ($('.pau-camina', stage)) tone(190 + Math.random() * 70, 0.04, 'sine', 0, nit ? 0.07 : 0.05); }, 300);

    // The close-ups' badges, fetched now so their faces are there the moment they cross the screen.
    document.createElement('div').innerHTML = ['clara-gafas', 'paula'].map(face).join('');
    lvl(); coses(); say(t.comenca, 'clara');
    card(1, () => fase(1));
    return () => { alive = false; raid++; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', handler); };
  }
};

// What each spot sounds like: the wardrobe creaks, the jar clicks, the wrapper crackles, the styler whirrs. `later` keeps the crackle inside the game's timers.
const PAU_SO = [
  () => { tone(380, 0.4, 'sawtooth', 0, 0.025, 640); tone(520, 0.3, 'sawtooth', 0.3, 0.02, 300); },
  () => { tone(2600, 0.06, 'triangle', 0, 0.08); tone(3300, 0.08, 'triangle', 0.09, 0.06); },
  later => [0, 90, 200, 260].forEach(ms => later(() => hiss(0.07, 0.07, 3500), ms)),
  () => { tone(140, 0.9, 'sawtooth', 0, 0.03, 220); hiss(0.9, 0.04, 5000); }
];
