// Old challenge gg (the tag of day 19), redrawn as a TV anime: the Met steps on the Upper East Side, and a 2007 phone where Gossip Girl's blasts arrive one at a time.
// Same game as before: say who each blast is about. A wrong name locks the phone until she presses "Següent" and starts over, so guessing by elimination does not pay.
// The engine keeps the riddle, the clue and the hints at 3 and 6 failures; this file only draws and plays the game.

// Not T.gg: the engine would take the title and intro from there.
const VGG = {
  gg: 'Gossip Girl',
  aria: "Les escales del Met, a l'Upper East Side. Cada blast encertat hi fa aparèixer la persona de qui parlava.",
  blast: 'Blast',
  // The first half is the blast, the second who it is about.
  pairs: [['Porta diadema i mana a les escales del Met.', 'Blair'], ["Va tornar de l'internat sense avisar ningú.", 'Serena'], ['Es presenta sempre amb tres paraules.', 'Chuck'], ['El noi solitari que ho escriu tot des de Brooklyn.', 'Dan']],
  escriu: 'Gossip Girl està escrivint.',
  nou: 'Blast nou. De qui parla?',
  error: 'Error publicat a tot Manhattan. Tornes a començar.',
  vist: 'Vist.',
  xoxo: 'You know you love me. XOXO.',
  quote: "Three words, eight letters. Say it, and I'm yours.",
  // Gossip Girl's close-ups: the first name she gets right (the scandal is the gossip, never her slip), and the last one.
  ppPrimer: 'Escàndol!', ppFi: 'XOXO!'
};
// Her face, in the talk box and in her close-ups: an anonymous silhouette drawn to the edge, with the question mark of the shadows on the steps.
const VGG_PP = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#FFB3D4"/><g fill="#1C2147"><circle cx="32" cy="27" r="12"/><path d="M8 68q2-26 24-26t24 26z"/></g><text x="32" y="33" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="15" fill="#FFFFFF">?</text></svg>`;

/* ---------- the drawings ---------- */
// Each one stands with its feet at 0,0: a chibi with a big head, in its own colours. Shown on the steps once she names them.
const VGG_CAP = '<circle cy="-36" r="11" fill="#FFE3CF"/><path d="M-4.5-35v3M4.5-35v3" stroke-width="2.2" stroke-linecap="round"/><circle cx="-7" cy="-30.5" r="1.8" fill="#FF9EC4" stroke="none"/><circle cx="7" cy="-30.5" r="1.8" fill="#FF9EC4" stroke="none"/>';
const VGG_COS = c => `<path d="M-4-6v6M4-6v6" stroke-width="3" stroke-linecap="round"/><path d="M-10-6L-8-24Q0-28 8-24L10-6Z" fill="${c}"/>`;
const VGG_FIGS = {
  // Brunette bob, headband, and the yogurt she eats on the Met steps.
  Blair: `<path d="M-13-38Q-14-52 0-52Q14-52 13-38L13-28Q9-26 7-30H-7Q-9-26-13-28Z" fill="#4A2C2A"/>${VGG_COS('#2B3F9E')}<path d="M-4-24L0-19L4-24" fill="#FFFFFF" stroke-width="1.6"/>${VGG_CAP}<path d="M-11-40Q-6-47 0-44Q6-47 11-40Q11-49 0-49Q-11-49-11-40Z" fill="#4A2C2A"/><path d="M-11.5-42Q0-52 11.5-42" fill="none" stroke-width="5.5" stroke-linecap="round"/><path d="M-11.5-42Q0-52 11.5-42" fill="none" stroke="#FF4F9A" stroke-width="2.6" stroke-linecap="round"/><path d="M9-19h7l-1 8h-5z" fill="#FFFFFF" stroke-width="1.6"/><path d="M8.5-19h8" stroke="#FF4F9A" stroke-width="2"/>`,
  // Long blonde hair down her back, and a light dress.
  Serena: `<path d="M-14-38Q-15-53 0-52Q15-53 14-38L16-14Q8-11 6-18H-6Q-8-11-16-14Z" fill="#FFD86B"/>${VGG_COS('#A6EBFF')}${VGG_CAP}<path d="M-11-40Q-4-44 2-50Q-11-51-11-40ZM11-40Q8-46 2-50Q11-51 11-40Z" fill="#FFD86B"/>`,
  // Slicked hair, a purple suit and his bow tie.
  Chuck: `${VGG_COS('#6B4BB8')}<path d="M-3-24L0-17L3-24" fill="#FFFFFF" stroke-width="1.6"/>${VGG_CAP}<path d="M-11.5-37Q-12-50 0-49Q12-50 11.5-37Q8-44-2-44Q-6-40-11.5-37Z" fill="#2A2030"/><path d="M-6-27l6 3 6-3v6l-6-3-6 3z" fill="#FF4F9A" stroke-width="1.6"/>`,
  // Messy hair and a check shirt: the boy from Brooklyn.
  Dan: `${VGG_COS('url(#vgg-quadres)')}${VGG_CAP}<path d="M-12-36Q-14-44-9-47L-10-53L-4-49L0-55L4-49L10-53L9-47Q14-44 12-36Q8-43 0-42Q-8-43-12-36Z" fill="#5A3A2A"/>`
};
// Where each one stands: Dan off to the side, as ever; Blair and Serena in the middle of the steps.
const VGG_LLOC = { Dan: 58, Blair: 136, Serena: 224, Chuck: 302 };
const VGG_OMBRA = '<g class="vgg-ombra"><circle cy="-36" r="11"/><path d="M-11 0L-9-24Q0-28 9-24L11 0Z"/><text y="-31" text-anchor="middle" font-size="13" font-family="Dela Gothic One, sans-serif" fill="#FFFFFF" stroke="none">?</text></g>';
const VGG_COR = '<path d="M0 4C-9-2-9-10-4-10C-2-10 0-8 0-6C0-8 2-10 4-10C9-10 9-2 0 4Z" fill="#FF4F9A"/>';
const VGG_BRILL = '<path d="M0-8l2.4 5.6L8 0l-5.6 2.4L0 8l-2.4-5.6L-8 0l5.6-2.4z" fill="#FFD23F"/>';

// The Met steps, with the townhouses of the Upper East Side on either side and Midtown far behind.
const VGG_SCENE = `<svg viewBox="0 0 360 120" class="vgg-svg" aria-hidden="true"><defs>
<linearGradient id="vgg-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient>
<pattern id="vgg-quadres" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#D9434F"/><path d="M0 3H6M3 0V6" stroke="#8A1F3A" stroke-width="1.4"/></pattern>
<pattern id="vgg-fines" width="8" height="9" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="4" height="5" fill="#D7E6FF"/></pattern>
</defs>
<g stroke="#1C2147" stroke-width="2" stroke-linejoin="round">
<rect width="360" height="120" fill="url(#vgg-cel)" stroke="none"/>
<g fill="#8FB5F0">${[[70, 10, 28], [100, 24, 20], [242, 6, 22], [266, 20, 26]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${80 - y}"/><rect x="${x + 2}" y="${y + 3}" width="${w - 4}" height="${76 - y}" fill="url(#vgg-fines)" stroke="none"/>`).join('')}<path d="M249 6V-4l4-6 4 6V6"/></g>
<g class="vgg-xoxo"><text x="180" y="18" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="17" fill="#FF4F9A" stroke-width="4" paint-order="stroke">XOXO</text></g>
<rect x="-4" y="20" width="70" height="72" fill="#F4D9B0"/><rect x="-4" y="16" width="74" height="6" fill="#E2C59A"/>${[6, 24, 42].map(x => `<rect x="${x}" y="30" width="12" height="15" fill="#A6EBFF"/><rect x="${x}" y="54" width="12" height="15" fill="#A6EBFF"/>`).join('')}<path d="M2 78H58L54 70H6Z" fill="#FF4F9A"/>
<rect x="294" y="22" width="70" height="70" fill="#E9C9A3"/><rect x="290" y="18" width="74" height="6" fill="#D8B48A"/>${[302, 320, 338].map(x => `<rect x="${x}" y="32" width="12" height="15" fill="#A6EBFF"/>`).join('')}<path d="M300 66H360V60H304Z" fill="#1C2147"/><path d="M304 66V80M356 66V80" stroke-width="1.6"/><rect x="318" y="68" width="22" height="18" fill="#5C7BD9"/>
<rect x="80" y="26" width="200" height="56" fill="#F1E6CF"/><rect x="76" y="18" width="208" height="9" fill="#E2D3B4"/><path d="M76 27H284" stroke-width="1.6"/>
${[[126.5, '#FF4F9A'], [180, '#FFD23F'], [233.5, '#2BA8FF']].map(([x, c]) => `<path d="M${x - 12} 82V54a12 12 0 0 1 24 0V82Z" fill="#3A4A8C"/><rect x="${x - 7}" y="30" width="14" height="19" fill="${c}"/><path d="M${x - 7} 49l7-4 7 4" fill="${c}"/>`).join('')}
<g transform="translate(180 38)" stroke-width="1.2"><path d="M-3-1q-1-6 1-6t1 5M3-1q1-6-1-6t-1 5" fill="#FFFFFF"/><circle r="3.2" fill="#FFFFFF"/><circle cx="2" cy="-3.4" r="1" fill="#FF4F9A"/></g>
${[98, 155, 205, 262].map(x => `<rect x="${x - 6.5}" y="28" width="5" height="54" fill="#FBF5E6"/><rect x="${x + 1.5}" y="28" width="5" height="54" fill="#FBF5E6"/>`).join('')}
<path d="M64 82H296L370 120H-10Z" fill="#E9DFC9"/>${[86, 92, 99, 106, 114].map(y => `<path d="M${64 - (y - 82) * 1.95} ${y}H${296 + (y - 82) * 1.95}" stroke-width="1.4"/>`).join('')}
<path d="M64 82H296" stroke-width="2"/>
${Object.entries(VGG_LLOC).map(([n, x]) => `<g transform="translate(${x} 105) scale(1.2)">${VGG_OMBRA}<g class="vgg-fig" data-n="${n}">${VGG_FIGS[n]}<g transform="translate(0 -64)"><rect x="-20" y="-7" width="40" height="13" rx="6.5" fill="#1C2147" stroke="none"/><text y="3" text-anchor="middle" font-size="8" font-family="Dela Gothic One, sans-serif" fill="#FFFFFF" stroke="none">${n}</text></g></g></g>`).join('')}
<g class="vgg-cors">${[[100, 40, 0.8], [256, 34, 1], [180, 66, 0.7], [40, 30, 0.6], [322, 40, 0.7]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})"><g style="animation-delay:${i * 0.18}s">${i % 2 ? VGG_BRILL : VGG_COR}</g></g>`).join('')}</g>
</g></svg>`;

// The charm that hangs from the phone, like every phone in 2007: a little black bunny-devil with a pink heart.
const VGG_CHARM = `<svg viewBox="0 0 30 46" aria-hidden="true"><g stroke="#1C2147" stroke-width="1.8" stroke-linejoin="round">
<path d="M15 0V12" stroke-width="1.6"/><circle cx="15" cy="13" r="2.6" fill="#FFD23F"/>
<path d="M7 28Q2 20 4 14Q8 15 11 23ZM23 28Q28 20 26 14Q22 15 19 23Z" fill="#1C2147"/><path d="M4.6 15.4l2 2.6M25.4 15.4l-2 2.6" stroke="#FF4F9A" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="15" cy="32" r="10" fill="#1C2147"/><ellipse cx="15" cy="34.5" rx="7" ry="6" fill="#FFFFFF"/>
<circle cx="12.4" cy="34" r="1.2" fill="#1C2147" stroke="none"/><circle cx="17.6" cy="34" r="1.2" fill="#1C2147" stroke="none"/><circle cx="10" cy="37" r="1.3" fill="#FF9EC4" stroke="none"/><circle cx="20" cy="37" r="1.3" fill="#FF9EC4" stroke="none"/>
<path d="M15 27.6c-1.8-1.6-3.2-.4-2.4.9L15 30.4l2.4-1.9c.8-1.3-.6-2.5-2.4-.9z" fill="#FF4F9A" stroke="none"/>
</g></svg>`;

/* ---------- the game ---------- */
JOCS.gg = {
  mount(el, api) {
    const t = VGG, names = shuffle(t.pairs.map(p => p[1]));
    el.innerHTML = `<div class="v-gg">
      <div class="vgg-stage" role="img" aria-label="${t.aria}">${VGG_SCENE}<i class="vgg-flash"></i></div>
      <div class="vgg-phone"><span class="vgg-charm">${VGG_CHARM}</span><i class="vgg-ear"></i>
        <div class="vgg-screen"><p class="vgg-bar"><span class="vgg-senyal" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>${t.gg}</b><span class="vgg-bat" aria-hidden="true"><i></i></span></p><div class="vgg-feed" aria-live="polite"></div></div>
        <div class="vgg-keys">${names.map((n, i) => `<button type="button" class="vgg-key" data-n="${n}"><kbd>${i + 1}</kbd><span>${n}</span></button>`).join('')}</div>
      </div>
      <div class="vn"><div class="vn-face">${VGG_PP}</div><p class="vn-name">${t.gg}</p><p class="vn-text" aria-live="polite"></p></div>
    </div>`;
    const root = $('.v-gg', el), stage = $('.vgg-stage', root), phone = $('.vgg-phone', root), feed = $('.vgg-feed', root), keys = $$('.vgg-key', root);
    const timers = new Set();
    let alive = true, queue, cur = null, escandol = false;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); };
    // Gossip Girl has no face: nobody knows who she is.
    const say = s => { $('.vn-text', root).textContent = s; };
    // A line the game replaces by itself stays long enough to be read.
    const llegir = s => 1100 + 40 * s.length;
    // Story lines wait for her "Següent".
    const espera = f => seguent($('.vn', root)).then(() => { if (alive) f(); });
    // Restarts a one-shot animation class.
    const shot = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };

    // One blast at a time, the way they reach every phone on the Upper East Side: the dots while she types, then the blast.
    const punts = () => { cur = null; feed.innerHTML = `<p class="vgg-dots" role="img" aria-label="${t.escriu}"><i></i><i></i><i></i></p>`; };
    function arriba() {
      cur = queue.shift(); sfx.blast(); shot(phone, 'vgg-buzz');
      feed.innerHTML = `<p class="vgg-blast"><span class="vgg-de">${t.blast}</span>${cur[0]}</p>`;
      say(t.nou);
    }
    const next = () => { punts(); later(arriba, 1100); };
    // Her opening line is story: the first blast waits for "Següent". After a wrong name she has just pressed it, so the blasts come by themselves.
    function start(obre) {
      queue = shuffle([...t.pairs]);
      keys.forEach(k => k.disabled = false);
      if (obre) { punts(); say(t.escriu); espera(arriba); } else next();
    }
    function tria(k) {
      if (!cur || k.disabled) return;
      if (cur[1] !== k.dataset.n) {
        // A wrong name sends her back to the first blast, so guessing by elimination does not pay. The phone stays locked until she has read why.
        const had = phone.contains(document.activeElement);
        api.fail(); cur = null;
        phone.classList.add('vgg-tancat'); phone.inert = true; shot(phone, 'vgg-buzz');
        $$('.vgg-fig.on', stage).forEach(f => f.classList.remove('on'));
        feed.innerHTML = '<p class="vgg-error"><b>Error</b></p>';
        say(t.error);
        espera(() => {
          phone.classList.remove('vgg-tancat'); phone.inert = false; start();
          if (had) keys[0].focus({ preventScroll: true });
        });
        return;
      }
      const had = document.activeElement === k;
      k.disabled = true; cur = null;
      sfx.tap(); hiss(0.05, 0.22, 3500); tone(1900, 0.03, 'square', 0.05, 0.04);
      shot(stage, 'vgg-flaix');
      $(`.vgg-fig[data-n="${k.dataset.n}"]`, stage).classList.add('on');
      $('.vgg-blast', feed).insertAdjacentHTML('beforeend', ` <b>${k.dataset.n}</b>`);
      if (had) keys.find(x => !x.disabled)?.focus({ preventScroll: true });
      if (queue.length) {
        // A reaction: the game goes on by itself. Only the first right name gets her close-up; "Vist." outlasts it, under the dots.
        say(t.vist);
        if (!escandol) { escandol = true; primerPla(VGG_PP, t.ppPrimer); }
        later(next, llegir(t.vist));
        return;
      }
      // Won and saved. Her close-up crosses her last line and the quote; both wait for her press, then the clue card.
      api.guanyat();
      say(t.xoxo); primerPla(VGG_PP, t.ppFi);
      feed.innerHTML = `<p class="vgg-quote">${t.quote}</p>`;
      root.classList.add('vgg-fi');
      [1319, 1568, 2093, 2637].forEach((f, i) => tone(f, 0.35, 'triangle', i * 0.12, 0.07));
      espera(api.win);
    }

    keys.forEach(k => k.onclick = () => tria(k));
    const onKey = e => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || e.target.closest?.('input, textarea')) return;
      const i = ['1', '2', '3', '4'].indexOf(e.key);
      if (i >= 0) { e.preventDefault(); tria(keys[i]); }
    };
    document.addEventListener('keydown', onKey);
    start(true);
    return () => { alive = false; timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); };
  }
};
