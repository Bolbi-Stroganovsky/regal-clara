// The 24th's tag of 12:00, Effy (Skins): her bathroom mirror in Bristol, at night. She wrote a line in lipstick and kept the vowels.
// Same rules as before: the vowels go back in order, a full wrong line wipes the wrong ones, and hammering the keys makes Effy angry for 5 seconds.
// What explains or closes waits for her "Següent" (seguent() in app.js): the way back from Effy's anger, the kiss, and Adrià's last line.
// The engine (app.js) provides JOCS, $, $$, calm, sfx, tone, hiss, snd, SONS, face, primerPla and seguent, and keeps this step's riddle, clues and hints.

Object.assign(SONS, { 'g9-porta': [1, 0.45] });

const VG9_T = {
  effy: 'Effy',
  adria: 'Adrià',
  inici: 'Toca un forat i tria la vocal.',
  teclat: ' O escriu-la amb el teclat.',
  mal: ['Les que no hi anaven, esborrades.', 'Encara no. Mira-te-la bé.', "Fixa-t'hi: cada paraula té sentit."],
  enfado: "L'Effy t'ha vist picar a la babalà. Respira i pensa.",
  torna: "Tornes d'aquí a",
  calma: 'Ara, amb calma.',
  be: '…',
  fi: "Jo vaig trigar tres temporades a entendre l'Effy. Tu, un mirall.",
  buit: 'Forat buit',
  aria: "El mirall del lavabo de l'Effy, de nit. Per la finestra es veu Bristol i el seu pont."
};
// A lipstick for each vowel: the colour it writes with on the glass.
const VG9_PINTES = { A: '#FF4F9A', E: '#FF6B5E', I: '#C99BFF', O: '#FFA04D', U: '#FF8FD8' };

/* ---------- the drawings ---------- */
// Effy as a TV-anime girl: messy dark hair, big eyes with heavy liner, and a stare. mood: calm, angry or smile.
function vg9Effy(mood) {
  const ull = {
    calm: '<path d="M17.8 29.6Q23.5 25.4 29.2 29.2" fill="none" stroke="#9B7BD4" stroke-width="2.4" stroke-linecap="round" opacity=".55"/><path d="M18.6 31Q23.5 27.4 28.4 30.6Q27.4 36 23.5 36.2Q19.6 36 18.6 31Z" fill="#FFFFFF" stroke-width="1"/><ellipse cx="23.8" cy="32.4" rx="2.9" ry="3.4" fill="#5D86D6" stroke-width=".8"/><ellipse cx="23.8" cy="32.8" rx="1.3" ry="1.7" fill="#1C2147" stroke="none"/><circle cx="25" cy="31.2" r=".95" fill="#FFFFFF" stroke="none"/><path d="M16.4 29.4L18.6 31Q23.5 26.8 28.8 30.4" fill="none" stroke-width="2.4" stroke-linecap="round"/><path d="M20 35.4Q23.5 37 27 35.2" fill="none" stroke-width=".9" opacity=".5"/><path d="M18.6 26.4Q23.5 24.6 28 26" fill="none" stroke-width="1.5" stroke-linecap="round"/>',
    angry: '<path d="M17.8 29.6Q23.5 27.6 29.2 31" fill="none" stroke="#9B7BD4" stroke-width="2.4" stroke-linecap="round" opacity=".55"/><path d="M18.6 31.2L28.4 33Q27 36 23.5 36Q20 35.8 18.6 31.2Z" fill="#FFFFFF" stroke-width="1"/><ellipse cx="24" cy="34" rx="2.6" ry="2" fill="#5D86D6" stroke="none"/><ellipse cx="24" cy="34.2" rx="1.1" ry="1.2" fill="#1C2147" stroke="none"/><path d="M16.4 29.6L18.6 31.2L29 33" fill="none" stroke-width="2.6" stroke-linecap="round"/><path d="M18 25.2L28.6 29" fill="none" stroke-width="2.2" stroke-linecap="round"/>',
    smile: '<path d="M17.8 29.4Q23.5 25.2 29.2 29" fill="none" stroke="#9B7BD4" stroke-width="2.4" stroke-linecap="round" opacity=".55"/><path d="M16.4 31L18.6 32.4Q23.5 27.4 28.6 32.2" fill="none" stroke-width="2.4" stroke-linecap="round"/><path d="M18.6 25.8Q23.5 24 28 25.4" fill="none" stroke-width="1.5" stroke-linecap="round"/>'
  }[mood];
  const boca = { calm: 'M29.8 43.4Q32 44 34.2 43.4', angry: 'M29.4 44.6Q32 42.6 34.6 44.6', smile: 'M29 42.4Q32 46 35 42.4' }[mood];
  return `<svg class="vg9-effy" viewBox="9 7 46 46" aria-hidden="true"><rect width="64" height="64" fill="#3B2E7E"/><g fill="#FFF3B8"><circle cx="13" cy="11" r="1.1"/><circle cx="51" cy="22" r=".9"/><circle cx="50" cy="10" r="1.3"/></g>
<g stroke="#1C2147" stroke-width="1.4" stroke-linejoin="round">
<path d="M9 66Q4 40 10.5 23Q17 5 32 5Q47 5 53.5 23Q60 40 55 66Z" fill="#3A2321"/>
<path d="M27.5 45h9v8h-9z" fill="#FFE3D2"/><path d="M10 66Q12 52 26 51L32 56L38 51Q52 52 54 66Z" fill="#2A2F55"/>
<path d="M15.5 27Q15.5 44 25.5 49.5Q32 52.5 38.5 49.5Q48.5 44 48.5 27Q48.5 13 32 13Q15.5 13 15.5 27Z" fill="#FFE8DA"/>
<path d="M14 31Q12 10 32 9Q52 10 50 31Q48 24 45 21Q44 25 40.5 24Q41 21 37.5 18Q35.5 23 30.5 23Q31 20 28 17.5Q26 22.5 21.5 23.5Q22.5 21.5 21 19.5Q18.5 25.5 14 31Z" fill="#3A2321"/>
<path d="M16 25Q13 37 16.5 48M48 25Q51 37 47.5 48" fill="none" stroke="#3A2321" stroke-width="3" stroke-linecap="round"/>
${ull}<g transform="translate(64 0) scale(-1 1)">${ull}</g>
<path d="M32.4 38.6l-.8 1.6" fill="none" stroke-width="1" stroke-linecap="round"/><path d="${boca}" fill="none" stroke-width="1.3" stroke-linecap="round"/>
${mood === 'smile' ? '<g fill="#FF8FB8" stroke="none" opacity=".6"><ellipse cx="20.5" cy="39" rx="3" ry="1.7"/><ellipse cx="43.5" cy="39" rx="3" ry="1.7"/></g>' : ''}
${mood === 'angry' ? '<g transform="translate(47 14)" fill="none" stroke="#FF4F9A" stroke-width="2.2" stroke-linecap="round"><path d="M-6-2Q-2-2-2-6M2-6Q2-2 6-2M6 2Q2 2 2 6M-2 6Q-2 2-6 2"/></g>' : ''}
</g></svg>`;
}

// What the mirror reflects: the window behind her, with Bristol below. The houses of the hill, the gorge and the suspension bridge with its lights.
const VG9_CASES = (x0, colors) => colors.map((c, i) => {
  const x = x0 + i * 13, h = 13 + (i * 7) % 6;
  return `<rect x="${x}" y="${31 - h}" width="13" height="${h}" fill="${c}"/><path d="M${x - 1} ${31 - h}l7.5-5 7.5 5z" fill="#1C2147"/><rect x="${x + 3}" y="${35 - h}" width="3" height="3" fill="#FFF3B8" stroke="none"/><rect x="${x + 7.5}" y="${35 - h}" width="3" height="3" fill="${i % 2 ? '#FFF3B8' : '#3A3F7A'}" stroke="none"/>`;
}).join('');
const VG9_LLUMS = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12, x = (1 - t) ** 2 * 128 + 2 * (1 - t) * t * 180 + t * t * 232, y = (1 - t) ** 2 * 22 + 2 * (1 - t) * t * 46 + t * t * 22;
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.5"/>`;
}).join('');
const VG9_TORRE = x => `<path d="M${x - 7} 52V21h14v31h-4V37q-3-5-6 0v15z" fill="#4A4F9A"/><path d="M${x - 8} 21h16" stroke-width="2.6"/>`;
const VG9_BRISTOL = `<svg class="vg9-bristol" viewBox="0 0 360 72" aria-hidden="true"><g stroke="#1C2147" stroke-width="1.8" stroke-linejoin="round">
<path d="M0 72V31Q40 28 70 31L98 34Q112 42 120 58L126 72Z" fill="#252A6B"/><path d="M360 72V29Q320 26 290 30L262 34Q250 42 244 58L238 72Z" fill="#252A6B"/>
${VG9_CASES(4, ['#FF8FC0', '#FFD23F', '#7FE0C2', '#6CC8FF', '#C9A2FF', '#FF9E7A'])}${VG9_CASES(272, ['#7FE0C2', '#FF8FC0', '#FFD23F', '#6CC8FF'])}
<path d="M332 30V12l3-8 3 8v18z" fill="#4A4F9A"/>
<path d="M126 72L120 58Q112 42 98 34M238 72L244 58Q250 42 262 34" fill="none" stroke-width="1.2" opacity=".5"/>
<path d="M0 66H360V72H0Z" fill="#141A55"/><g stroke="#FFF3B8" stroke-width="1.4" opacity=".7"><path d="M150 69h10M176 68h14M204 69h8"/></g>
${VG9_TORRE(128)}${VG9_TORRE(232)}
<path d="M104 36Q118 30 128 22Q180 46 232 22Q242 30 256 36" fill="none" stroke="#C9D3FF" stroke-width="1.6"/>
<g stroke="#C9D3FF" stroke-width=".8">${[146, 160, 174, 188, 202, 216].map(x => `<path d="M${x} 44V${(22 + 12 * (1 - ((x - 180) / 52) ** 2)).toFixed(1)}"/>`).join('')}</g>
<rect x="100" y="43" width="160" height="3.4" fill="#8A90C6"/>
<g fill="#FFD23F" stroke="none">${VG9_LLUMS}</g>
</g></svg>`;
const VG9_LLUNA = '<svg class="vg9-lluna" viewBox="0 0 40 40" aria-hidden="true"><path d="M23 5a15 15 0 1 0 12 25a12 12 0 1 1-12-25z" fill="#FFF3B8" stroke="#1C2147" stroke-width="2" stroke-linejoin="round"/></svg>';
// A hot-air balloon lit from inside, as at Bristol's night glow.
const VG9_GLOBUS = `<svg class="vg9-globus" viewBox="0 0 40 56" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#FFB347" opacity=".3"/><g stroke="#1C2147" stroke-width="1.6" stroke-linejoin="round">
<path d="M20 3Q4 3 4 20Q4 32 15 40H25Q36 32 36 20Q36 3 20 3Z" fill="#FF7A59"/><path d="M20 3Q12 20 15 40H25Q28 20 20 3Z" fill="#FFD23F"/>
<path d="M15 40L17 46M25 40L23 46" fill="none"/><rect x="16" y="46" width="8" height="6" rx="1" fill="#B5835A"/></g></svg>`;
// Stuck on the frame: a small skull with a bow.
const VG9_ADHESIU = '<svg class="vg9-adhesiu" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#1C2147" stroke-width="1.6" stroke-linejoin="round"><circle cx="20" cy="20" r="18" fill="#FFFFFF" stroke-width="2.4"/><path d="M12 21a8 8 0 1 1 16 0v3.5h-2.6v3H14.6v-3H12z" fill="#1C2147"/><circle cx="16.6" cy="21" r="2.1" fill="#FFFFFF" stroke="none"/><circle cx="23.4" cy="21" r="2.1" fill="#FFFFFF" stroke="none"/><path d="M26 10l-5-3v6zM26 10l5-3v6z" fill="#FF4F9A"/><circle cx="26" cy="10" r="1.7" fill="#FF4F9A"/></g></svg>';
// The top of a lipstick: the bullet, cut on the slant, in the shade of its --c, over a silver collar.
const VG9_BALA = '<svg viewBox="0 0 40 24" aria-hidden="true"><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round"><path class="vg9-bala" d="M11 17V7.5Q11 5.4 13 5L27 1.6Q29 1.2 29 3.2V17Z"/><path d="M15 8.5V15" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><rect x="5" y="15.5" width="30" height="8.5" rx="1.5" fill="#E9EEF8"/></g></svg>';
// Her answer when the line is right: a kiss on the glass.
const VG9_PETO = '<svg class="vg9-peto" viewBox="0 0 60 36" aria-hidden="true"><g stroke="#1C2147" stroke-width="1.8" stroke-linejoin="round"><path d="M2 16Q10 4 20 6Q26 7 30 11Q34 7 40 6Q50 4 58 16Q48 20 30 19Q12 20 2 16Z" fill="#FF4F9A"/><path d="M2 17Q12 34 30 34Q48 34 58 17Q46 23 30 22Q14 23 2 17Z" fill="#E8337F"/><path d="M18 27q6 3 12 2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".8"/></g></svg>';

/* ---------- the game ---------- */
JOCS.g9 = {
  // Shorter than before so it fits a phone; "toca un forat i tria la vocal" moved into Effy's box.
  intro: "L'Effy ha escrit al mirall amb pintallavis i no malgasta ni les vocals. Torna-les-hi. Si piques a la babalà, s'enfadarà.",
  mount(el, api) {
    const t = VG9_T, text = "L'EFFY NO DIU RES I HO SAP TOT";
    const frase = text.split(' ').map(w => `<span class="vg9-paraula">${[...w].map(ch => 'AEIOU'.includes(ch) ? `<button type="button" class="vg9-forat" data-a="${ch}" aria-label="${t.buit}"></button>` : `<span class="vg9-lletra">${ch}</span>`).join('')}</span>`).join(' ');
    el.innerHTML = `<div class="v-g9" data-estat="joc">
      <div class="vg9-mirall"><div class="vg9-vidre" role="group" aria-label="${t.aria}">${VG9_GLOBUS}${VG9_LLUNA}${VG9_BRISTOL}<i class="vg9-brill" aria-hidden="true"></i>
        <p class="vg9-frase">${frase}</p>${VG9_PETO}
        <div class="vg9-enfado" role="alert" hidden><div class="vg9-enfado-cara">${vg9Effy('angry')}</div><p>${t.enfado} <span class="vg9-torna">${t.torna} <b>5</b>.</span></p></div>
      </div>${VG9_ADHESIU}</div>
      <div class="vn"><div class="vn-face"></div><p class="vn-name"></p><p class="vn-text" aria-live="polite"></p></div>
      <div class="vg9-pintes">${Object.entries(VG9_PINTES).map(([v, c]) => `<button type="button" class="vg9-pinta" data-v="${v}" style="--c:${c}">${VG9_BALA}<b>${v}</b></button>`).join('')}</div>
    </div>`;
    const root = $('.v-g9', el), slots = $$('.vg9-forat', root), box = $('.vg9-enfado', root), secs = $('.vg9-enfado b', root), torna = $('.vg9-torna', root), vn = $('.vn', root);
    // Adrià speaks only once, at the win: load his face now so it is there when he does.
    new Image().src = 'assets/img/cares/adria.webp';
    const timers = new Set();
    let cur = null, t0 = null, puts = 0, done = false, alive = true, nMal = 0, who = '';
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
    const say = (s, w = 'effy', mood = 'calm') => {
      const k = w + mood;
      if (k !== who) { who = k; $('.vn-face', root).innerHTML = w === 'effy' ? vg9Effy(mood) : face(w); $('.vn-name', root).textContent = t[w]; }
      $('.vn-text', root).textContent = s;
    };
    const select = s => { cur = s; slots.forEach(x => x.classList.toggle('vg9-cur', x === s)); };
    const empty = s => { s.textContent = ''; s.style.removeProperty('--c'); s.setAttribute('aria-label', t.buit); };
    // Lipstick squeaking on glass, a little higher for each vowel.
    const squeak = v => { const i = 'AEIOU'.indexOf(v); tone(1300 + i * 110, 0.08, 'triangle', 0, 0.05, 1900 + i * 110); hiss(0.05, 0.03, 5000); };

    function angry() {
      slots.forEach(empty); select(null); box.hidden = false; root.dataset.estat = 'enfadada';
      snd('g9-porta'); tone(150, 0.4, 'sawtooth', 0.05, 0.05, 80); say('…', 'effy', 'angry');
      let left = 5; secs.textContent = left; torna.hidden = false;
      const tick = () => {
        if (--left > 0) { secs.textContent = left; sfx.clack(); later(tick, 1000); return; }
        // The five seconds are served; the mirror comes back when she has read why, not by itself.
        torna.hidden = true; say(t.calma);
        seguent(vn).then(() => { box.hidden = true; root.dataset.estat = 'joc'; select(slots[0]); });
      };
      later(tick, 1000);
    }
    function win() {
      done = true; select(null); root.dataset.estat = 'guanya';
      [1319, 1568, 1976, 2637].forEach((f, i) => tone(f, 0.22, 'triangle', i * 0.08, 0.06));
      // Saved now: the closing lines wait for her, and leaving before the last press must not lose the win.
      api.guanyat();
      // First the payoff, uncovered: the line glows and the kiss lands on the glass, and Effy only smiles. Her close-up (silent, as she is)
      // crosses once she has seen it, with Adrià's line.
      say(t.be, 'effy', 'smile');
      seguent(vn).then(() => { say(t.fi, 'adria'); primerPla(vg9Effy('smile'), '', 1100); return seguent(vn); }).then(api.win);
    }
    function put(v) {
      if (!cur || done) return;
      if (t0 === null) t0 = performance.now();
      puts++; cur.textContent = v; cur.style.setProperty('--c', VG9_PINTES[v]); cur.setAttribute('aria-label', v); squeak(v);
      cur.classList.remove('vg9-mal', 'vg9-escrit'); void cur.offsetWidth; cur.classList.add('vg9-escrit');
      const free = slots.filter(s => !s.textContent);
      if (free.length) return select(free.find(s => slots.indexOf(s) > slots.indexOf(cur)) || free[0]);
      const wrong = slots.filter(s => s.textContent !== s.dataset.a);
      if (!wrong.length) return win();
      // Under half a second between vowels is hammering the keys. One or two quick fixes are not.
      const spam = puts > 2 && performance.now() - t0 < (puts - 1) * 450;
      t0 = null; puts = 0; api.fail();
      if (spam) return angry();
      slots.forEach(s => s.classList.remove('vg9-mal')); void root.offsetWidth;
      wrong.forEach(s => { empty(s); s.classList.add('vg9-mal'); }); select(wrong[0]);
      say(t.mal[nMal++ % t.mal.length]);
    }

    slots.forEach(s => s.onclick = () => { if (box.hidden && !done) { select(s); sfx.tap(); } });
    const pinta = v => { const b = $(`.vg9-pinta[data-v="${v}"]`, root); b.classList.add('vg9-premut'); later(() => b.classList.remove('vg9-premut'), 140); };
    $$('.vg9-pinta', root).forEach(b => b.onclick = () => put(b.dataset.v));
    const onKey = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const v = e.key.toUpperCase();
      if (v.length === 1 && 'AEIOU'.includes(v)) { e.preventDefault(); if (cur && !done) pinta(v); put(v); return; }
      // The arrows move the cursor along the holes.
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d && cur && !done) { e.preventDefault(); select(slots[(slots.indexOf(cur) + d + slots.length) % slots.length]); }
    };
    document.addEventListener('keydown', onKey);
    select(slots[0]);
    say(t.inici + (matchMedia('(pointer: fine)').matches ? t.teclat : ''));
    return () => { alive = false; timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); };
  }
};
