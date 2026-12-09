// Old challenge "trip": the reveal after Nosaltres on the 24th, redrawn as the title card of a special episode.
// It has no tag, riddle or clue: the engine comes here once g5 is won, and the button ends it
// (then on to g9 if its hour has come, or back to the calendar, where g9 shows when it opens).
// Adrià's line waits for that button, so it needs no "Següent".

T.trip = {
  title: 'És un viatge',
  // The old intro, shortened to fit a phone in three lines; the suitcase says the packing part. Only the last hour is named, written as the tags
  // write it: she may win Nosaltres after 12:00, or Adrià may open the hours early, and the line stays true.
  intro: "Sí, Clara: tu i l'Adrià, l'estiu del 2027. Falten tres proves per saber cap a on; l'última s'obre a les 20:30.",
  aria: "Una maleta plena d'adhesius, amb una etiqueta: destí, interrogants; estiu del 2027.",
  ep: 'Episodi especial',
  gran: 'És un viatge!',
  adria: 'Adrià',
  diu: "Jo tinc la maleta feta des de fa mesos. Callar-m'ho m'ha costat més que tot el calendari.",
  boto: 'Cap a on?',
  // The anime close-up once the case has landed: her face at the news.
  pp: 'Un viatge?!'
};
Object.assign(SONS, { 'g5-pop': [1, 1] });

const VTRIP_RAIGS = Array.from({ length: 18 }, (_, i) => {
  const a = i * Math.PI / 9, p = b => `${(180 + 320 * Math.cos(b)).toFixed(1)},${(130 + 320 * Math.sin(b)).toFixed(1)}`;
  return `<polygon points="180,130 ${p(a - 0.14)} ${p(a + 0.14)}"/>`;
}).join('');
const VTRIP_NUVOL = '<path d="M0 22q2-12 16-9 5-12 20-7 10-8 20 1 12-1 12 15z" fill="#FFFFFF"/>';
// Stickers on the case, each a wink: a bunny hood, a puppy of cloud with long ears, a black hood with a skull, a star.
const VTRIP_ADHESIUS = `
<g class="vtrip-adh" style="--d:0"><g transform="translate(166 122)"><ellipse cx="-6" cy="-12" rx="4" ry="9" fill="#FF9CC7" transform="rotate(-14 -6 -12)"/><ellipse cx="6" cy="-12" rx="4" ry="9" fill="#FF9CC7" transform="rotate(14 6 -12)"/><circle r="11" fill="#FF9CC7"/><circle cy="2" r="7.5" fill="#FFFFFF" stroke-width="1.4"/><circle cx="-2.6" cy="1.5" r="1" fill="#1C2147" stroke="none"/><circle cx="2.6" cy="1.5" r="1" fill="#1C2147" stroke="none"/><ellipse cy="4" rx="1.4" ry="1" fill="#FFD23F" stroke="none"/><circle cx="7" cy="-8" r="2.4" fill="#FFFFFF" stroke-width="1.2"/></g></g>
<g class="vtrip-adh" style="--d:1"><g transform="translate(198 158)"><ellipse cx="-11" cy="2" rx="9" ry="4" fill="#FFFFFF" transform="rotate(20 -11 2)"/><ellipse cx="11" cy="2" rx="9" ry="4" fill="#FFFFFF" transform="rotate(-20 11 2)"/><circle r="9.5" fill="#FFFFFF"/><path d="M-1-9q-4-5 2-6" fill="none" stroke-width="1.4"/><circle cx="-3" cy="0" r="1.3" fill="#2B6BD9" stroke="none"/><circle cx="3" cy="0" r="1.3" fill="#2B6BD9" stroke="none"/><ellipse cx="-5.5" cy="3.4" rx="1.8" ry="1.1" fill="#FF9CC7" stroke="none"/><ellipse cx="5.5" cy="3.4" rx="1.8" ry="1.1" fill="#FF9CC7" stroke="none"/><path d="M-1 4q1 1 2 0" fill="none" stroke-width="1"/></g></g>
<g class="vtrip-adh" style="--d:2"><g transform="translate(229 120)"><path d="M-9 4q-2-10 1-16l4 6q4-2 8 0l4-6q3 6 1 16z" fill="#1C2147"/><circle cy="3" r="9" fill="#1C2147"/><circle cy="5" r="6" fill="#FFFFFF" stroke-width="1.2"/><circle cy="-4" r="2.2" fill="#FF4F9A" stroke="none"/><circle cx="-2" cy="5" r=".9" fill="#1C2147" stroke="none"/><circle cx="2" cy="5" r=".9" fill="#1C2147" stroke="none"/></g></g>
<g class="vtrip-adh" style="--d:3"><path d="M130 104l3.4 7 7.6 1-5.6 5.2 1.5 7.6-6.9-3.7-6.9 3.7 1.5-7.6-5.6-5.2 7.6-1z" fill="#FFD23F" stroke-width="1.6"/></g>`;
const VTRIP_MALETA = `<svg viewBox="0 0 360 210" class="vtrip-svg" aria-hidden="true">
<defs><linearGradient id="vtrip-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".55" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width="2.2" stroke-linejoin="round">
<rect width="360" height="210" fill="url(#vtrip-cel)" stroke="none"/>
<g class="vtrip-raigs" fill="#FFFFFF" opacity=".18" stroke="none">${VTRIP_RAIGS}</g>
<g class="vtrip-avio"><path d="M-160 0H-12" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="6 7" stroke-linecap="round"/>
<path d="M-12-4H14Q22-4 22 0T14 4H-12L-18-8H-12Z" fill="#FFFFFF"/><path d="M0-3L-6-14H0L8-3ZM0 3L-6 14H0L8 3Z" fill="#FF4F9A"/><circle cx="12" cy="-0.5" r="1.4" fill="#2BA8FF" stroke="none"/></g>
<g transform="translate(18 168)">${VTRIP_NUVOL}</g><g transform="translate(262 172) scale(1.2)">${VTRIP_NUVOL}</g>
<path d="M-10 210V196Q30 182 70 194Q110 180 150 196Q200 182 240 196Q290 180 370 194V210Z" fill="#FFFFFF"/>
<g class="vtrip-maleta">
<ellipse cx="180" cy="196" rx="70" ry="6" fill="rgb(28 33 71 / .25)" stroke="none"/>
<path d="M162 96V86q0-7 7-7h22q7 0 7 7v10" fill="none" stroke-width="6"/>
<rect x="118" y="94" width="124" height="96" rx="12" fill="#FF4F9A"/>
<path d="M120 174H240V178Q240 188 230 188H130Q120 188 120 178Z" fill="#D63C82" stroke="none"/>
<rect x="140" y="94" width="12" height="96" fill="#FFD23F"/><rect x="208" y="94" width="12" height="96" fill="#FFD23F"/>
<path d="M126 108q0-8 8-8" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
<circle cx="138" cy="194" r="6" fill="#1C2147"/><circle cx="222" cy="194" r="6" fill="#1C2147"/>
${VTRIP_ADHESIUS}
<g class="vtrip-etiqueta"><path d="M197 84Q230 86 250 110" fill="none" stroke-width="1.8"/>
<g transform="rotate(8 250 110)"><path d="M252 90H306V130H252L244 110Z" fill="#FFFFFF"/><circle cx="251" cy="110" r="2.4" fill="#A6EBFF"/>
<text x="277" y="100.5" text-anchor="middle" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="7.5" fill="#1C2147" stroke="none">DESTÍ</text>
<text x="277" y="116" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="13" fill="#FF4F9A" stroke="none">???</text>
<text x="277" y="126" text-anchor="middle" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="7" fill="#1C2147" stroke="none">ESTIU 2027</text></g></g>
</g>
</g></svg>`;

JOCS.trip = {
  mount(el, api, t) {
    el.innerHTML = `<div class="v-trip">
      <div class="vtrip-carta" role="img" aria-label="${t.aria}">${VTRIP_MALETA}<div class="vtrip-titol"><p class="vtrip-ep">${t.ep}</p><p class="vtrip-gran">${t.gran}</p></div></div>
      <div class="vn"><div class="vn-face">${face('adria')}</div><p class="vn-name">${t.adria}</p><p class="vn-text">${t.diu}</p></div>
      <button type="button" class="btn vtrip-boto">${t.boto}</button></div>`;
    const carta = $('.vtrip-carta', el), boto = $('.vtrip-boto', el), timers = new Set(), t0 = performance.now();
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); };
    // Straight from the quiz there is a tap to start the sound from; after a reload there is none, and it would burst out late.
    if (navigator.userActivation?.hasBeenActive) {
      sfx.fanfare(); later(() => snd('g5-pop'), 260);
      [700, 860, 1020, 1180].forEach(ms => later(() => tone(1400 + Math.random() * 300, 0.04, 'square', 0, 0.05), ms));
    }
    if (!calm) {
      const colors = ['#FF4F9A', '#FFD23F', '#FFFFFF', '#1C2147'];
      carta.insertAdjacentHTML('beforeend', `<div class="vtrip-confeti" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${colors[i % 4]};animation-delay:${200 + Math.random() * 700}ms;--r:${Math.random() * 720 - 360}deg"></i>`).join('')}</div>`);
    }
    // After the case lands and its stickers slap on, so the reveal itself is seen first (and 3 s after Nosaltres' last close-up).
    later(() => primerPla('clara-rara', t.pp), calm ? 400 : 1700);
    // As with "Següent": a press does not count in the first moment or while the close-up crosses, nor does a key held down
    // from the screen before, so the reveal cannot be skipped unseen.
    boto.onkeydown = e => { if (e.repeat) e.preventDefault(); };
    boto.onclick = () => { if (performance.now() - t0 < 350 || $('.pp', el)) return; sfx.tap(); api.win(); };
    boto.focus({ preventScroll: true });
    return () => timers.forEach(clearTimeout);
  }
};
