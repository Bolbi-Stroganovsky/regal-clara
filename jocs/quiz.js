// Day 24, the finale: a TV quiz show about the anecdotes of days 13 to 23. Three rounds: pick the answer, type it, true or false.
// An invented presenter hosts (drawn here: he has no badge); Clara plays against Adrià, who wrote the questions and answers Father to everything.
// The engine (app.js) provides T, JOCS, $, $$, pick, shuffle, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent; data.js, answerKey.
// What the presenter says between questions waits for her "Següent", with the clock stopped; a question waits for her answer.

T.quiz = {
  title: 'Què recordes?',
  // The controls show their keys, so the intro does not list them: it has to fit a phone.
  intro: "L'últim episodi és un concurs sobre les nostres històries. Respon ràpid: cada error et bloqueja uns segons.",
  hints: [
    // Two lines on a 390-wide phone, or round one's longest question shrinks the game below 0.85.
    "Tens més temps i una dolenta menys. I a les d'escriure, la primera lletra.",
    "Ara la resposta bona brilla en groc, i a les d'escriure la paraula ja hi surt."
  ],
  peu: "La final: totes les nostres històries en un concurs, i l'Adrià responent Father a tot.",
  aria: "Plató d'un concurs de la tele: tu i l'Adrià als faristols, i el presentador al mig.",
  ronda: 'Ronda {n} de 3',
  rondes: ['Tria la bona', 'Escriu-ho', 'Veritat o mentida'],
  // The button that starts each round.
  som: ['Llums, càmera…', 'Som-hi', 'La final'],
  // What each round asks, in the panel while its card is up.
  regles: ['Quatre respostes i una de bona. Amb el dit o amb les tecles A, B, C i D.', "Escriu la resposta i prem Enter. Els accents no compten.", 'Dos polsadors: V per veritat, M per mentida.'],
  presentador: 'Presentador',
  adria: 'Adrià',
  clara: 'Clara',
  pregunta: 'Pregunta',
  final: 'Final',
  temps: 'Temps',
  bloc: 'Bloquejat',
  seg: '{n} s',
  respon: 'Respon',
  escriu: 'Escriu la resposta',
  veritat: 'Veritat',
  mentida: 'Mentida',
  fora: 'Temps!',

  // Before the show, and as each round opens.
  previ: 'Silenci al plató, que sortim en directe!',
  obre: [
    "Bona nit i benvinguts a «Què recordes?». Avui, la Clara contra l'Adrià.",
    'Ronda dos: sense opcions. Ho has d\'escriure tu.',
    'Ronda final: veritat o mentida. Mà al polsador!'
  ],
  // Adrià buzzes before the first question is even asked.
  dAvancat: 'Father Stretch My Hands!',
  avancat: 'Encara no he preguntat res, Adrià. Menys cinquanta.',
  // When Clara misses or runs out of time, Adrià takes the rebound and blows it.
  rebots: ['Father Stretch My Hands?', 'Croissants de Nutella?', 'Passo. Jo només hi era.', 'Puc trucar a un amic? Al Polete no, eh.', 'La tinc a la punta de la llengua…'],

  // tria: the first answer is the right one. escriu: re is what the answer must contain once answerKey() has cleaned it, mot the word the tiles show. vom: v is true or false.
  preguntes: [
    { tipus: 'tria', q: "A la primera cita, al Saona, el plat de l'Adrià era tan bo que te'l va donar. Què era?", a: ['Secret ibèric amb Pedro Ximénez', 'Lluç amb salsa verda i cloïsses', 'Pollastre al curri amb llet de coco', 'Galta de vedella al vi negre'], fet: 'Correcte. El millor plat de la nit, i te\'l vas menjar tu.' },
    { tipus: 'tria', q: 'Al viatge a França, què us vau menjar, de mida gegant?', a: ['Tacos francesos', 'Crêpes de Nutella', 'Una baguette de mig metre', 'Caragols'], fet: 'Correcte. Uns tacos francesos més grossos que el plat.' },
    { tipus: 'tria', q: "La Paula t'entra a l'habitació a robar-te roba, cremes i l'Airwrap. Com vau blindar la porta?", a: ['Amb un forrellat i un cadenat', 'Amb una alarma', 'Amb una cadira a la maneta', "Amb l'Adrià de guàrdia"], fet: "Correcte. Amb l'Adrià de guàrdia, la Paula hauria entrat igual." },
    { tipus: 'tria', q: 'Cap a Andorra, quina cançó us tornava a sonar cada cop que la trèieu de la cua?', a: ['Father Stretch My Hands', 'Rio', 'This Charming Man', 'Hungry Like the Wolf'], fet: "Correcte. L'Adrià ho sabia, però s'ha precipitat." },
    { tipus: 'escriu', q: "A Narbona estaves malalta. Què va demanar l'Adrià a la farmàcia, sense saber francès?", re: 'ibupro', mot: 'IBUPROFENO', fet: 'Correcte: «i-bu-pro-fe-no», amb gestos. I ho van entendre.' },
    { tipus: 'escriu', q: "Pa, embotit i iogurt: el sopar dels divendres. I el gat negre de l'episodi, com es diu?", re: 'bru[cs]', mot: 'BRUCE', fet: 'Correcte. En Bruce, que mirava el sopar com si fos seu.' },
    { tipus: 'vom', q: "A l'Adrià li encanta acompanyar-te a Sephora.", v: false, fet: 'Mentida. Però hi va igual, arrossegant els peus.' },
    { tipus: 'vom', q: "Al restaurant de pasta, l'Adrià et va fer unes vuitanta mil fotos.", v: true, fet: 'Veritat. Vuitanta mil, una a una.' },
    { tipus: 'vom', q: 'A Sofia teníeu un pis sencer per a vosaltres dos.', v: false, fet: 'Mentida: una habitació en un pis compartit, i els companys, ni vistos.' },
    { tipus: 'vom', q: "A la nit, qui ronca és l'Adrià.", v: true, fet: 'Veritat. I a sobre diu que no pot dormir.' }
  ],

  guanya: 'I la guanyadora de «Què recordes?» és… la Clara!',
  perdedor: 'He escrit jo les preguntes i acabo amb {n} punts.',
  // The quiz opens the 24th's chain: the farewell sends her on to the tags.
  adeu: 'Bon Nadal, Clara! I no tanquis encara: avui hi ha més etiquetes.',
  fi: "Fi de l'episodi"
};

// Copied from claudia_nadal/assets/sons (Freesound, CC0): a desk bell for a right answer, sleigh bells for the win. botzina is Andorra's wrong buzzer.
Object.assign(SONS, { 'quiz-timbre': [1, 0.8], 'quiz-cascavells': [1, 0.8], botzina: [1, 0.13] });

/* ---------- the drawings ---------- */
const QZ_CEL = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C2147"/><stop offset=".55" stop-color="#3B2D9E"/><stop offset="1" stop-color="#0D47D9"/></linearGradient></defs>`;
// A sunburst behind the set.
const QZ_RAIGS = (cx, cy, n, r) => Array.from({ length: n }, (_, k) => {
  const a = k / n * Math.PI * 2, b = a + Math.PI / n, p = x => x.toFixed(1);
  return `<polygon points="${cx},${cy} ${p(cx + r * Math.cos(a))},${p(cy + r * Math.sin(a))} ${p(cx + r * Math.cos(b))},${p(cy + r * Math.sin(b))}"/>`;
}).join('');
// Marquee bulbs round a frame, every `pas` units; every other one belongs to the second set, so they can chase.
const QZ_BOMBETES = (x, y, w, h, pas) => {
  const pts = [];
  for (let a = 0, n = 0; a <= w; a += pas, n++) pts.push([x + a, y, n], [x + a, y + h, n + 1]);
  for (let b = pas, n = 1; b < h; b += pas, n++) pts.push([x, y + b, n], [x + w, y + b, n + 1]);
  return pts.map(([cx, cy, n]) => `<circle${n % 2 ? ' class="qz-b2"' : ''} cx="${cx}" cy="${cy}" r="2.3" fill="${n % 2 ? '#FFFFFF' : '#FFD23F'}" stroke-width="1"/>`).join('');
};
// A white puppy made of cloud with long ears, sitting on Clara's stand.
const QZ_GOS = `<g stroke-width="1.2"><path d="M-7-6q-6 2-5 9 3 1 5-4zM7-6q6 2 5 9-3 1-5-4z" fill="#FFFFFF"/><ellipse cy="3" rx="6" ry="5" fill="#FFFFFF"/><circle cy="-5" r="6" fill="#FFFFFF"/>
<circle cx="-2.2" cy="-5" r="1" fill="#1C2147" stroke="none"/><circle cx="2.2" cy="-5" r="1" fill="#1C2147" stroke="none"/><circle cx="-3.6" cy="-3" r="1.1" fill="#FF9EC6" stroke="none"/><circle cx="3.6" cy="-3" r="1.1" fill="#FF9EC6" stroke="none"/></g>`;
// A contestant's stand, 78 wide: body behind, the front with the name and the score, and the lamp that lights on a buzz. Heads are the badges, laid over in HTML.
const QZ_FARISTOL = (x, color, roba, nom, qui) => `<g transform="translate(${x} 0)">
<path d="M18 98Q18 84 39 82Q60 84 60 98Z" fill="${roba}"/>
<rect x="2" y="94" width="74" height="9" rx="2" fill="#FFFFFF"/>
<path d="M6 103H72L68 146H10Z" fill="${color}"/>
<text x="39" y="115" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="9" fill="#FFFFFF" stroke="none">${nom}</text>
<rect x="15" y="120" width="48" height="17" rx="3" fill="#1C2147"/>
<text class="qz-punts-${qui}" x="39" y="133" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="11" fill="#FFD23F" stroke="none">0</text>
<path class="qz-lamp qz-lamp-${qui}" d="M60 94a7 6 0 0 1 14 0Z" fill="#8A90A6"/>
</g>`;
// The presenter, an invented TV host with no badge: a slick quiff, a wink, a big grin and his cue card. His face goes on the set, in the talk box and in the close-ups.
const QZ_HOST = `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
<rect width="64" height="64" fill="#C7B6FF" stroke="none"/><g fill="#FFFFFF" opacity=".35" stroke="none"><path d="M30 30L0 6V-2H14Z"/><path d="M30 30L50-2H64V10Z"/><path d="M30 30L64 40V54Z"/><path d="M30 30L-2 46V30Z"/></g>
<path d="M5 66Q7 50 30 47Q53 50 55 66Z" fill="#FFD23F"/><path d="M23 48.5L30 60L37 48.5Z" fill="#FFFFFF"/><path d="M24 51L30 54.5L36 51V58L30 54.5L24 58Z" fill="#FF4F9A" stroke-width="1.6"/>
<circle cx="15.5" cy="32" r="3.4" fill="#F6CFAE"/><circle cx="44.5" cy="32" r="3.4" fill="#F6CFAE"/><ellipse cx="30" cy="31" rx="14" ry="16" fill="#F6CFAE"/>
<path d="M16 30Q12 17 20 11Q25 3 37 3Q48 3 49 10Q46 8 42 9Q47 14 44 28Q42 20 37 18Q31 22 24 18Q19 21 16 30Z" fill="#2E3477"/><path d="M27 7.5q5-2.6 11-1.6M41 11q2.5 2.5 2.6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
<path d="M20 24.5q3.5-3 7-.5M33 24q3.5-2.5 7 .5" fill="none" stroke-width="2"/><ellipse cx="23.5" cy="29.5" rx="2.2" ry="2.8" fill="#1C2147" stroke="none"/><circle cx="24.3" cy="28.5" r=".9" fill="#FFFFFF" stroke="none"/><path d="M33 30q3.5-3 7 0" fill="none" stroke-width="2"/>
<ellipse cx="19.5" cy="35.5" rx="2.6" ry="1.4" fill="#FF9EC4" stroke="none"/><ellipse cx="40.5" cy="35.5" rx="2.6" ry="1.4" fill="#FF9EC4" stroke="none"/>
<path d="M23 36.5H37Q35.5 44 30 44Q24.5 44 23 36.5Z" fill="#8E2A48" stroke-width="1.8"/><path d="M23.6 37.4H36.4Q36.1 39.3 35.4 40H24.6Q23.9 39.3 23.6 37.4Z" fill="#FFFFFF" stroke="none"/>
<path d="M41 38.5l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#FFFFFF" stroke-width="1"/>
<g transform="rotate(12 50 44)"><rect x="44" y="33" width="13" height="18" rx="1.5" fill="#FFFFFF"/><path d="M47 38h7M47 41.5h7M47 45h4.5" stroke="#FF4F9A" stroke-width="1.4"/></g><ellipse cx="46.5" cy="50" rx="3.6" ry="3.2" fill="#F6CFAE"/>
</g></svg>`;
const QZ_X = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 22L78 78M78 22L22 78" stroke="#1C2147" stroke-width="28" stroke-linecap="round"/><path d="M22 22L78 78M78 22L22 78" stroke="#FF3D6E" stroke-width="16" stroke-linecap="round"/></svg>';

const QZ_PLATO = `<svg viewBox="0 0 360 150" class="qz-svg" role="img" aria-label="${T.quiz.aria}">${QZ_CEL('qz-cel-1')}
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="150" fill="url(#qz-cel-1)" stroke="none"/>
<g fill="#FFFFFF" opacity=".08" stroke="none">${QZ_RAIGS(180, 32, 18, 260)}</g>
<g class="qz-focus qz-focus-e"><polygon points="18,0 34,0 140,150 70,150" fill="#FFFFFF" opacity=".16" stroke="none"/></g>
<g class="qz-focus qz-focus-d"><polygon points="342,0 326,0 220,150 290,150" fill="#FFFFFF" opacity=".16" stroke="none"/></g>
<rect x="12" y="-4" width="28" height="10" rx="3" fill="#59607A"/><rect x="320" y="-4" width="28" height="10" rx="3" fill="#59607A"/>
<rect y="124" width="360" height="26" fill="#26305E"/><path d="M0 124H360" stroke="#FF4F9A" stroke-width="3"/>
<ellipse cx="180" cy="138" rx="120" ry="6" fill="#FFFFFF" opacity=".1" stroke="none"/>
<rect x="124" y="6" width="112" height="50" rx="4" fill="#1C2147"/><rect x="131" y="13" width="98" height="36" rx="2" fill="#0D47D9"/>
<text class="qz-pant-et" x="180" y="25" text-anchor="middle" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="7.5" letter-spacing="1.5" fill="#A6EBFF" stroke="none">${T.quiz.pregunta.toUpperCase()}</text>
<text class="qz-pant" x="180" y="44" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="16" fill="#FFFFFF" stroke="none">?</text>
${QZ_BOMBETES(124, 6, 112, 50, 8)}
<path d="M164 100Q164 88 180 86Q196 88 196 100Z" fill="#FFD23F"/>
<path d="M204 100V84" stroke-width="2"/><rect x="200" y="76" width="8" height="10" rx="4" fill="#59607A"/>
<path d="M144 98H216L210 146H150Z" fill="#FFFFFF"/><path d="M144 98H216L215 106H145Z" fill="#FF4F9A"/>
<path d="M180 112l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFD23F" stroke-width="1.6"/>
${QZ_FARISTOL(22, '#FF4F9A', '#FFB3D4', 'CLARA', 'c')}${QZ_FARISTOL(260, '#2BA8FF', '#5C7BD9', 'ADRIÀ', 'a')}
<g transform="translate(32 88)">${QZ_GOS}</g>
<path class="qz-corona" d="M47 44l3-12 6 6 5-10 5 10 6-6 3 12z" fill="#FFD23F" stroke-width="1.8"/>
</g></svg>`;

// The keepsake in the album: the show's title card, the buzzer under the question mark. The engine's bar under it says the episode.
const QZ_PIC = `<svg viewBox="0 0 300 300" role="img" aria-label="El plató de «${T.quiz.title}», amb el polsador sota l'interrogant">${QZ_CEL('qz-pic-cel')}
<g stroke="#1C2147" stroke-width="2.4" stroke-linejoin="round">
<rect width="300" height="300" fill="url(#qz-pic-cel)" stroke="none"/>
<g fill="#FFFFFF" opacity=".09" stroke="none">${QZ_RAIGS(150, 90, 18, 300)}</g>
<g fill="#FFFFFF" opacity=".16" stroke="none"><polygon points="8,0 36,0 150,250 64,250"/><polygon points="292,0 264,0 150,250 236,250"/></g>
<rect x="70" y="30" width="160" height="112" rx="6" fill="#1C2147"/><rect x="80" y="40" width="140" height="92" rx="3" fill="#0D47D9"/>
<g fill="#FFFFFF" opacity=".12" stroke="none">${QZ_RAIGS(150, 86, 12, 120)}</g>
<text x="150" y="122" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="76" fill="#FFD23F" stroke="#1C2147" stroke-width="5" paint-order="stroke">?</text>
${QZ_BOMBETES(70, 30, 160, 112, 10)}
<rect y="196" width="300" height="56" fill="#26305E"/><path d="M0 196H300" stroke="#FF4F9A" stroke-width="3"/>
<path d="M2 168H58L54 214H6Z" fill="#FF4F9A"/><rect x="-2" y="160" width="64" height="9" rx="2" fill="#FFFFFF"/>
<path d="M242 168H298L294 214H246Z" fill="#2BA8FF"/><rect x="238" y="160" width="64" height="9" rx="2" fill="#FFFFFF"/>
<g transform="translate(24 150) scale(1.3)">${QZ_GOS}</g>
<ellipse cx="150" cy="236" rx="58" ry="11" fill="#1C2147" stroke="none" opacity=".35"/>
<path d="M98 214H202V228Q202 236 194 236H106Q98 236 98 228Z" fill="#FFD23F"/>
<path d="M112 214Q112 172 150 172Q188 172 188 214Z" fill="#FF4F9A"/><path d="M126 196q4-13 19-15" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" fill="none"/>
<g fill="#FFD23F" stroke-width="2"><path d="M252 56l5 14 14 5-14 5-5 14-5-14-14-5 14-5z"/><path d="M44 74l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></g>
<g stroke="none">${[[30, 120, '#FFD23F', 20], [262, 128, '#FF4F9A', -25], [56, 40, '#2BA8FF', 35], [242, 22, '#FFFFFF', -10], [214, 168, '#FFD23F', 50], [86, 160, '#FFFFFF', -40]].map(([x, y, c, r]) => `<rect x="${x}" y="${y}" width="9" height="5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
<rect y="252" width="300" height="48" fill="#1C2147" stroke="none"/>
<text x="150" y="284" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="21" fill="#FFFFFF" stroke="none">${T.quiz.title}</text>
</g></svg>`;

/* ---------- the game ---------- */
// By difficulty: 0 at first, 1 after three failures, 2 after six.
const QZ = {
  tria: [20000, 28000, 40000],     // ms to answer a question with four answers
  escriu: [32000, 44000, 60000],   // ms to type one
  vom: [12000, 18000, 26000],      // ms to buzz true or false
  bloc: [2600, 1800, 1100],        // ms the answers stay locked after a miss
  menys: 50                        // what Adrià loses on each rebound
};
const qzNum = n => n < 0 ? '−' + -n : String(n);
// The show's jingle, and the buzz of Adrià's stand.
const qzSintonia = () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, 'square', i * 0.07, 0.05)); tone(1568, 0.5, 'triangle', 0.3, 0.08); };
const qzBuzz = () => { tone(150, 0.32, 'square', 0, 0.07); tone(156, 0.32, 'sawtooth', 0, 0.05); };

JOCS.quiz = {
  pic: QZ_PIC,
  mount(el, api, t) {
    el.innerHTML = `<div class="j-quiz" data-nivell="0" data-estat="wait"><div class="qz-stage">${QZ_PLATO}
      <span class="qz-cap qz-cap-c">${face('clara')}</span><span class="qz-cap qz-cap-p">${QZ_HOST}</span><span class="qz-cap qz-cap-a">${face('adria')}</span><span class="qz-x">${QZ_X}</span></div>
      <div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div><div class="qz-panel"></div></div>`;
    const root = $('.j-quiz', el), stage = $('.qz-stage', root), panel = $('.qz-panel', root);
    const timers = new Set();
    let alive = true, who = '', i = -1, q, errs = 0, state = 'wait', t0 = 0, tick = null, segon = 0, lockId = null, punts = 0, adria = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const every = (f, ms) => { const id = setInterval(() => { if (alive) f(); }, ms); timers.add(id); return id; };
    const stop = id => { clearTimeout(id); clearInterval(id); timers.delete(id); };
    const lvl = () => { const n = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0; root.dataset.nivell = n; return n; };
    const dur = () => QZ[q.tipus][lvl()];
    // Who speaks: the presenter unless told otherwise. The face is only swapped when the speaker changes, so it pops once.
    const say = (s, w = 'presentador') => {
      if (w !== who) { who = w; $('.vn-face', root).innerHTML = w === 'presentador' ? QZ_HOST : face(w); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
    };
    const espera = () => seguent($('.vn', root));
    const marcador = () => { $('.qz-punts-c', stage).textContent = qzNum(punts); $('.qz-punts-a', stage).textContent = qzNum(adria); };
    const flash = (cls, ms) => { root.classList.remove(cls); void root.offsetWidth; root.classList.add(cls); later(() => root.classList.remove(cls), ms); };
    const pop = (qui, s) => { stage.insertAdjacentHTML('beforeend', `<b class="qz-pop qz-pop-${qui}">${s}</b>`); const p = stage.lastElementChild; later(() => p.remove(), 1300); };
    const avis = s => { $('.qz-avis', stage)?.remove(); stage.insertAdjacentHTML('beforeend', `<p class="qz-avis">${s}</p>`); const a = stage.lastElementChild; later(() => a.remove(), 1200); };
    // The audience: a few dozen claps of noise.
    const aplaudeix = ms => { for (let k = 0; k < ms / 30; k++) later(() => hiss(0.02 + Math.random() * 0.03, 0.03 + Math.random() * 0.05, 1200 + Math.random() * 2500), Math.random() * ms); };

    // The card before each round. Its button is also the tap that lets sound play on a phone.
    const card = (n, go) => {
      stage.insertAdjacentHTML('beforeend', `<div class="qz-carta"><p class="qz-carta-n">${t.ronda.replace('{n}', n)}</p><p class="qz-carta-t">${t.rondes[n - 1]}</p><button type="button" class="btn">${t.som[n - 1]}</button></div>`);
      const b = $('.qz-carta .btn', stage);
      b.onclick = () => { qzSintonia(); $('.qz-carta', stage).remove(); go(); };
      b.focus({ preventScroll: true });
    };

    // The answers for the question on show.
    function dibuixa() {
      const temps = `<div class="qz-temps"><p><span class="qz-et">${t.temps}<span class="qz-bloc"> · ${t.bloc}</span></span><b class="qz-seg"></b></p><div class="qz-barra"><i></i></div></div>`;
      if (q.tipus === 'tria') {
        panel.innerHTML = temps + `<div class="qz-ops">${shuffle(q.a.map((a, k) => [a, !k])).map(([a, si], k) => `<button type="button" class="qz-op" data-k="${k}"${si ? ' data-si="1"' : ''}><kbd>${'ABCD'[k]}</kbd><span>${a}</span></button>`).join('')}</div>`;
        $$('.qz-op', panel).forEach(b => b.onclick = () => tria(+b.dataset.k));
      } else if (q.tipus === 'escriu') {
        panel.innerHTML = temps + `<form class="qz-escriu"><p class="qz-lletres" aria-hidden="true">${[...q.mot].map(() => '<span></span>').join('')}</p><div class="qz-fila"><input class="qz-input" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="send" aria-label="${t.escriu}" placeholder="${t.escriu}"><button type="submit" class="btn qz-respon">${t.respon}</button></div></form>`;
        $('.qz-escriu', panel).onsubmit = e => { e.preventDefault(); escriu(); };
      } else {
        panel.innerHTML = temps + `<div class="qz-vom">${[[1, t.veritat, 'V'], [0, t.mentida, 'M']].map(([v, s, k]) => `<button type="button" class="qz-pol qz-pol-${k.toLowerCase()}" data-v="${v}"><span class="qz-cupula"></span><b>${s}</b><kbd>${k}</kbd></button>`).join('')}</div>`;
        $$('.qz-pol', panel).forEach(b => b.onclick = () => vom(+b.dataset.v));
      }
    }
    // Enables what can be pressed now, and eases the question: from three fails one wrong answer goes, from six the right one shines.
    function botons() {
      root.dataset.estat = state;
      const on = state === 'open', n = lvl();
      if (q.tipus === 'tria') {
        const ops = $$('.qz-op', panel);
        if (n && !ops.some(b => b.classList.contains('qz-fora'))) ops.find(b => !b.dataset.si && !b.classList.contains('qz-no'))?.classList.add('qz-fora');
        ops.forEach(b => { b.disabled = !on || b.matches('.qz-no, .qz-fora'); b.classList.toggle('qz-toca', n === 2 && on && !!b.dataset.si); });
      } else if (q.tipus === 'vom') {
        $$('.qz-pol', panel).forEach(b => { b.disabled = !on || b.classList.contains('qz-no'); b.classList.toggle('qz-toca', n === 2 && on && +b.dataset.v === +q.v); });
      } else {
        // Read-only, not disabled, while locked: a disabled field closes the iPhone keyboard, and a refocus from a timer does not reopen it.
        $('.qz-input', panel).readOnly = !on; $('.qz-respon', panel).disabled = !on;
        $$('.qz-lletres span', panel).forEach((s, k) => s.textContent = state === 'done' || n === 2 || n === 1 && !k ? q.mot[k] : '');
      }
    }
    // The clock of the question. It keeps running while the answers are locked: that is what a miss costs.
    function rellotge() {
      if (state !== 'open' && state !== 'lock') return;
      const ms = dur(), left = Math.min(1, Math.max(0, 1 - (Date.now() - t0) / ms)), s = Math.ceil(left * ms / 1000);
      $('.qz-barra i', panel).style.width = left * 100 + '%';
      $('.qz-seg', panel).textContent = t.seg.replace('{n}', s);
      root.classList.toggle('qz-poc', left < 0.3);
      if (state === 'open' && s <= 5 && s !== segon) { segon = s; if (s) tone(s > 2 ? 1000 : 1300, 0.04, 'square', 0, 0.04); }
      if (state === 'open' && left <= 0) temps();
    }

    function avanca() {
      if (++i >= t.preguntes.length) return final();
      const nou = !i || t.preguntes[i - 1].tipus !== t.preguntes[i].tipus;
      q = t.preguntes[i];
      if (!nou) return pregunta();
      const r = ['tria', 'escriu', 'vom'].indexOf(q.tipus);
      state = 'wait'; root.dataset.estat = state;
      panel.innerHTML = `<p class="qz-regla">${t.regles[r]}</p>`;
      card(r + 1, () => obertura(r));
    }
    async function obertura(r) {
      say(t.obre[r]);
      // Nothing to answer yet, so a close-up can cover the set.
      if (r === 2) primerPla(QZ_HOST, 'Mà al polsador!');
      await espera();
      if (!r) {
        // The first round opens with Adrià on the buzzer before anyone has asked anything.
        qzBuzz(); flash('qz-buzz-a', 900); say(t.dAvancat, 'adria'); adria -= QZ.menys; marcador(); pop('a', '−' + QZ.menys);
        await espera();
        say(t.avancat); primerPla(QZ_HOST, 'Menys cinquanta!');
        await espera();
      }
      pregunta();
    }
    function pregunta() {
      errs = 0; segon = 0;
      $('.qz-pant', stage).textContent = `${i + 1}/${t.preguntes.length}`;
      dibuixa(); say(q.q); obre(Date.now());
      tick ??= every(rellotge, 100);
    }
    function obre(start) {
      state = 'open'; t0 = start; botons(); rellotge();
      if (q.tipus === 'escriu') { const inp = $('.qz-input', panel); inp.focus({ preventScroll: true }); inp.select(); }
    }

    // A miss or the clock running out: the answers lock, and Adrià takes the rebound and blows it.
    function rebot() {
      state = 'lock'; botons();
      // Adrià only speaks at the first level, where the lock is long enough to read him; a long line stretches it a little.
      const n = lvl(), diu = n ? '' : pick(t.rebots.filter(r => !q.a || !r.startsWith(q.a[0]))), ms = Math.max(QZ.bloc[n], diu ? 1400 + 40 * diu.length : 0);
      later(() => {
        qzBuzz(); flash('qz-buzz-a', 700); adria -= QZ.menys; marcador(); pop('a', '−' + QZ.menys);
        if (diu) say(diu, 'adria');
      }, 300);
      stop(lockId);
      // Back to her with at least four seconds on the clock, and enough to read the question again before Adrià can butt in once more.
      lockId = later(() => { say(q.q); obre(Math.max(t0, Date.now() - dur() + Math.max(4000, 1000 + 40 * q.q.length))); }, ms);
    }
    function mal(b) {
      errs++; api.fail(true); lvl(); snd('botzina'); flash('qz-mal', 700);
      b?.classList.add('qz-no');
      rebot();
    }
    function temps() {
      errs++; api.fail(true); lvl(); snd('botzina'); avis(t.fora);
      t0 = Date.now() + QZ.bloc[lvl()];
      rebot();
    }
    function be(b) {
      state = 'done';
      const left = Math.max(0, Math.min(1, 1 - (Date.now() - t0) / dur())), p = (errs ? 50 : 100) + Math.round(50 * left);
      b?.classList.add('qz-encert'); botons();
      punts += p; marcador(); pop('c', '+' + p);
      snd('quiz-timbre'); sfx.ok(); flash('qz-be', 1000); aplaudeix(1000);
      // The clock is stopped: the next question comes when she has read this.
      say(q.fet);
      // A round's last answer waits for the next round's card, whose button is the press: never two presses in a row for one line.
      const seg = t.preguntes[i + 1];
      seg && seg.tipus !== q.tipus ? later(avanca, 1300) : espera().then(avanca);
    }
    const premut = () => { sfx.tap(); flash('qz-buzz-c', 600); };
    function tria(k) {
      const b = $$('.qz-op', panel)[k];
      if (state !== 'open' || !b || b.disabled) return;
      premut(); b.dataset.si ? be(b) : mal(b);
    }
    function vom(v) {
      const b = $(`.qz-pol[data-v="${v}"]`, panel);
      if (state !== 'open' || !b || b.disabled) return;
      premut(); v === +q.v ? be(b) : mal(b);
    }
    function escriu() {
      const inp = $('.qz-input', panel), k = answerKey(inp.value).replace(/ /g, '');
      if (state !== 'open' || !k) return;
      premut();
      if (new RegExp(q.re).test(k)) return be();
      mal();
    }

    function final() {
      state = 'done'; root.dataset.estat = state; stop(tick); tick = null;
      root.classList.remove('qz-poc'); root.classList.add('qz-final');
      $('.qz-pant-et', stage).textContent = t.final.toUpperCase(); $('.qz-pant', stage).textContent = '★';
      panel.innerHTML = `<div class="qz-resultat"><p class="qz-res-c"><span>${t.clara}</span><b>${qzNum(punts)}</b></p><p class="qz-res-a"><span>${t.adria}</span><b>${qzNum(adria)}</b></p></div>`;
      // Won already: leaving during the closing lines does not lose it.
      api.guanyat();
      say(t.guanya); primerPla('clara-gafas', 'Campiona!'); sfx.fanfare(); snd('quiz-cascavells'); aplaudeix(2600);
      if (!calm) stage.insertAdjacentHTML('beforeend', `<div class="qz-confeti" aria-hidden="true">${Array.from({ length: 30 }, (_, k) => `<i style="left:${(Math.random() * 100).toFixed(1)}%;background:${['#FF4F9A', '#FFD23F', '#2BA8FF', '#FFFFFF'][k % 4]};animation-delay:${(Math.random() * 1.5).toFixed(2)}s;animation-duration:${(1.6 + Math.random() * 1.4).toFixed(2)}s"></i>`).join('')}</div>`);
      espera().then(() => { say(t.perdedor.replace('{n}', qzNum(adria)), 'adria'); return espera(); }).then(() => {
        // The farewell waits for the end button.
        say(t.adeu);
        panel.insertAdjacentHTML('beforeend', `<button type="button" class="btn qz-fi">${t.fi}</button>`);
        const b = $('.qz-fi', panel); b.onclick = () => api.win(); b.focus({ preventScroll: true });
      });
    }

    const handler = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea')) return;
      // A button or link outside the game (Calendari, So) keeps its own keys.
      if (!root.contains(e.target) && e.target.closest?.('button, a')) return;
      // The round card and the last button take Enter and Space wherever else the focus went.
      const b = $('.qz-carta .btn, .qz-fi', root);
      if (b) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } return; }
      if (!q || state === 'wait') return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (q.tipus === 'tria') {
        const k = Math.max('abcd'.indexOf(key), '1234'.indexOf(key));
        if (k >= 0) { e.preventDefault(); tria(k); }
      } else if (q.tipus === 'vom') {
        const v = { v: 1, m: 0, ArrowLeft: 1, ArrowRight: 0 }[key];
        if (v !== undefined) { e.preventDefault(); vom(v); }
      } else if (state === 'open' && key.length === 1) $('.qz-input', panel).focus({ preventScroll: true }); // typing anywhere goes to the field
    };
    document.addEventListener('keydown', handler);

    lvl(); marcador(); say(t.previ); avanca();
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); timers.clear(); document.removeEventListener('keydown', handler); };
  }
};
