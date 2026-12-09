// The 24th's tag of 17:00, the radio: an old transistor radio drawn as a TV anime, with a lazy egg yolk asleep on top.
// Same rules as before: turn the knob (drag in circles, or the arrows) until her two stations come through the static.
// One full turn is 6 MHz; a station is heard within 0.5 MHz and counts as found within 0.15. A quiet failure every 15 s brings the hints.
// What he says while she tunes follows the dial and never stops her; his last line waits for her "Següent" (seguent() in app.js).
// The engine (app.js) provides JOCS, $, $$, knob, audio, noiseSource, muted, songs, playSong, tone, face, primerPla and seguent, and keeps this step's clues and hints.

const VG10_T = {
  adria: 'Adrià',
  soroll: 'Només se sent soroll.',
  dit: ' Gira la roda fent cercles amb el dit.',
  ratoli: ' Gira la roda fent cercles amb el ratolí, o amb les fletxes.',
  prop: 'Se sent alguna cosa. Afina una mica més.',
  sona: 'Sona {n}.',
  per: 'per trobar',
  trobada: 'trobada',
  fi: "Totes dues. Jo encara estaria buscant el botó d'engegar.",
  // Her anime close-up when the second station comes through.
  pp: 'Ja les tinc!',
  roda: 'Roda de la ràdio'
};

/* ---------- the drawings ---------- */
// Above the radio: the carrying handle, the antenna with its waves, and the egg yolk asleep on the lid. Its eyes follow the signal.
const VG10_DALT = `<svg class="vg10-dalt" viewBox="0 0 340 52" aria-hidden="true"><g stroke="#1C2147" stroke-linejoin="round" stroke-linecap="round" fill="none">
<path d="M122 54V27Q122 15 134 15H206Q218 15 218 27V54" stroke-width="12"/><path d="M122 54V27Q122 15 134 15H206Q218 15 218 27V54" stroke="#FFFFFF" stroke-width="5.5"/>
<path d="M280 54L304 13" stroke-width="6.5"/><path d="M280 54L304 13" stroke="#D7E6FF" stroke-width="2.6"/><circle cx="304" cy="12" r="5" fill="#FFD23F" stroke-width="2.4"/>
<g class="vg10-ones" stroke="#FFFFFF" stroke-width="2.6"><path d="M295 6q-4 6 0 12M289 2q-7 10 0 20"/><path d="M313 6q4 6 0 12M319 2q7 10 0 20"/></g>
<g stroke-width="2.4"><path d="M20 52Q18 41 30 39Q34 31 48 33Q58 27 70 33Q82 31 88 38Q100 39 98 52Z" fill="#FFFFFF"/>
<g class="vg10-rovell"><path d="M38 51Q37 31 57 30Q77 31 76 51Z" fill="#FFD23F"/><path d="M44 37q5-4 10-4" stroke="#FFFFFF"/>
<path class="vg10-u0" d="M47 42h5M62 42h5" stroke-width="2.2"/>
<g class="vg10-u1"><path d="M47 42h5" stroke-width="2.2"/><circle cx="64.5" cy="41.5" r="2.3" fill="#1C2147" stroke="none"/></g>
<path class="vg10-u2" d="M47 43.5l2.5-3.2 2.5 3.2M62 43.5l2.5-3.2 2.5 3.2" stroke-width="2.2"/>
<path d="M55 47q2 1.6 4 0" stroke-width="1.8"/><g fill="#FF8FB8" stroke="none" opacity=".75"><ellipse cx="44.5" cy="46" rx="2.6" ry="1.5"/><ellipse cx="69.5" cy="46" rx="2.6" ry="1.5"/></g></g>
<g class="vg10-z" fill="#FFFFFF" stroke-width="2.2" paint-order="stroke" font-family="Dela Gothic One, sans-serif"><text x="84" y="29" font-size="12">z</text><text x="94" y="18" font-size="9">z</text></g></g>
</g></svg>`;

// The speaker: a navy cone behind a grille of round holes, with a yellow cap.
const VG10_FORATS = (() => {
  let s = '';
  for (let r = -4; r <= 4; r++) for (let c = -4; c <= 4; c++) {
    const x = c * 8.4 + (r % 2 ? 4.2 : 0), y = r * 7.4, d = Math.hypot(x, y);
    if (d < 33 && d > 13) s += `<circle cx="${(50 + x).toFixed(1)}" cy="${(50 + y).toFixed(1)}" r="2.7"/>`;
  }
  return s;
})();
const VG10_ALTAVEU = `<svg class="vg10-altaveu-svg" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#1C2147" stroke-linejoin="round">
<circle cx="50" cy="50" r="47" fill="#FFFFFF" stroke-width="3"/><g class="vg10-cono"><circle cx="50" cy="50" r="39" fill="#1C2147"/><g fill="#7FA6FF" stroke="none">${VG10_FORATS}</g>
<circle cx="50" cy="50" r="11" fill="#FFD23F" stroke-width="2.4"/><circle cx="46.5" cy="46.5" r="3" fill="#FFFFFF" stroke="none"/></g></g></svg>`;
// Static around the speaker: jagged sparks that flicker while there is only noise.
const VG10_XIUXIU = (() => {
  const p = '<path d="M2 30l6-8 4 7 6-9"/><path d="M78 8l6 7 3-8 7 6"/><path d="M84 86l6-6 3 8 7-7"/><path d="M4 74l5 6 5-7 5 5"/>';
  return `<svg class="vg10-estatica" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#1C2147" stroke-width="6">${p}</g><g stroke="#FFFFFF" stroke-width="2.8">${p}</g></g></svg>`;
})();

// The knob: a yellow ridged wheel with a pink dot, and a curved arrow above it that says "turn me" until she does.
const VG10_POM = `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#1C2147" stroke-linecap="round">
<circle cx="50" cy="50" r="46" fill="#FFD23F" stroke-width="3"/>
${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(50 + 39 * c).toFixed(1)} ${(50 + 39 * s).toFixed(1)}L${(50 + 45 * c).toFixed(1)} ${(50 + 45 * s).toFixed(1)}" stroke-width="2"/>`; }).join('')}
<circle cx="50" cy="50" r="33" fill="#FFE680" stroke-width="2.4"/><circle cx="50" cy="25" r="6" fill="#FF4F9A" stroke-width="2.4"/></g></svg>`;
const VG10_FLETXA = `<svg class="vg10-fletxa" viewBox="0 0 120 120" aria-hidden="true"><defs><marker id="vg10-punta" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0 0.8L9.4 5L0 9.2z" fill="#FFFFFF" stroke="#1C2147" stroke-width="1.4" stroke-linejoin="round"/></marker></defs>
<path d="M12 38A54 54 0 0 1 108 38" fill="none" stroke="#1C2147" stroke-width="8" stroke-linecap="round"/><path d="M12 38A54 54 0 0 1 108 38" fill="none" stroke="#FFFFFF" stroke-width="4" marker-start="url(#vg10-punta)" marker-end="url(#vg10-punta)"/></svg>`;

// A cassette for each station's card; its reels spin while that station sounds.
const VG10_CINTA = c => `<svg class="vg10-cinta" viewBox="0 0 36 24" aria-hidden="true"><g stroke="#1C2147" stroke-width="2" stroke-linejoin="round"><rect x="1.5" y="1.5" width="33" height="21" rx="3" fill="${c}"/><rect x="6" y="5" width="24" height="9" rx="2" fill="#FFFFFF"/>
<g class="vg10-bobina"><circle cx="12" cy="9.5" r="2.6" fill="#1C2147"/><path d="M12 7.5v4" stroke="#FFFFFF" stroke-width="1.2"/></g><g class="vg10-bobina"><circle cx="24" cy="9.5" r="2.6" fill="#1C2147"/><path d="M24 7.5v4" stroke="#FFFFFF" stroke-width="1.2"/></g><path d="M9 22.5l2-5h14l2 5" fill="#D7E6FF"/></g></svg>`;

// The FM dial, 87.5 to 108 MHz at 10 units a MHz, with its needle and a heart under each station once found.
const vg10X = f => +((f - 87.5) * 10).toFixed(1);
const VG10_HEART = '<path d="M0 4C-5.5 0-5-4.6-2.2-4.6C-1-4.6 0-3.6 0-2.6C0-3.6 1-4.6 2.2-4.6C5-4.6 5.5 0 0 4Z" fill="#FF4F9A" stroke-width="1.3"/>';
const vg10Escala = stations => `<svg class="vg10-escala" viewBox="-12 0 229 46" aria-hidden="true"><g stroke="#1C2147" stroke-linecap="round">
${Array.from({ length: 41 }, (_, i) => { const f = 88 + i / 2, big = f % 4 === 0; return `<path d="M${vg10X(f)} ${big ? 17 : f % 1 === 0 ? 21.5 : 25}V30" stroke-width="${big ? 2.2 : 1.3}"/>`; }).join('')}
<path d="M-6 30H211" stroke-width="2"/>
<g fill="#1C2147" stroke="none" font-family="Dela Gothic One, sans-serif" font-size="10" text-anchor="middle">${[88, 92, 96, 100, 104, 108].map(f => `<text x="${vg10X(f)}" y="13">${f}</text>`).join('')}</g>
<text x="-9" y="42" fill="#1C2147" stroke="none" font-family="M PLUS 2, sans-serif" font-weight="800" font-size="7">FM</text>
<g class="vg10-agulla" transform="translate(${vg10X(98)} 0)"><path d="M0 2V44" stroke-width="5.2"/><path d="M0 2V44" stroke="#FF4F9A" stroke-width="2.4"/></g>
${stations.map(s => `<g transform="translate(${vg10X(s.f)} 38)"><g class="vg10-marca">${VG10_HEART}</g></g>`).join('')}
</g></svg>`;

/* ---------- the game ---------- */
JOCS.g10 = {
  mount(el, api) {
    const t = VG10_T;
    const stations = [{ f: 91.3, name: 'Duran Duran', song: 'duran', notes: [392, 494, 587, 784], c: '#FF8FC4' }, { f: 104.6, name: 'The Smiths', song: 'smiths', notes: [330, 415, 494, 659], c: '#6CC8FF' }];
    el.innerHTML = `<div class="v-g10" data-estat="soroll">
      <div class="vg10-radio">${VG10_DALT}
        <div class="vg10-cos">
          <div class="vg10-dial">${vg10Escala(stations)}</div>
          <div class="vg10-baix">
            <div class="vg10-altaveu">${VG10_ALTAVEU}${VG10_XIUXIU}<span class="vg10-notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span></div>
            <div class="vg10-mig"><output class="vg10-freq"><b>98.0</b><small>FM</small></output><span class="vg10-senyal" aria-hidden="true">${'<i></i>'.repeat(5)}</span></div>
            <div class="vg10-roda" role="slider" tabindex="0" aria-label="${t.roda}" aria-valuemin="87.5" aria-valuemax="108" aria-valuenow="98" aria-valuetext="98.0 FM">${VG10_FLETXA}<span class="vg10-pom">${VG10_POM}</span></div>
          </div>
        </div>
      </div>
      <ul class="vg10-llista">${stations.map(s => `<li class="vg10-em">${VG10_CINTA(s.c)}<b>${s.name}</b><small>${t.per}</small></li>`).join('')}</ul>
      <div class="vn"><div class="vn-face">${face('adria')}</div><p class="vn-name">${t.adria}</p><p class="vn-text" aria-live="polite"></p></div>
    </div>`;
    const root = $('.v-g10', el), wheel = $('.vg10-roda', root), pom = $('.vg10-pom', root), needle = $('.vg10-agulla', root), freq = $('.vg10-freq b', root);
    const bars = $$('.vg10-senyal i', root), cards = $$('.vg10-em', root), marks = $$('.vg10-marca', root), text = $('.vn-text', root);
    const timers = new Set();
    let f = 98, rot = 0, src, gain, noise = 0, on = null, done = false, alive = true;
    const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms); timers.add(id); return id; };
    const every = (fn, ms) => { const id = setInterval(() => { if (alive) fn(); }, ms); timers.add(id); return id; };
    const say = s => { if (text.textContent !== s) text.textContent = s; };
    const signal = n => bars.forEach((b, i) => b.classList.toggle('vg10-on', i < n));
    const playing = s => cards.forEach((c, i) => c.classList.toggle('vg10-sona', stations[i] === s));

    function tune(deg) {
      if (done) return;
      const f0 = f;
      rot += deg; f = Math.min(108, Math.max(87.5, f + deg / 60));   // one full turn is 6 MHz
      root.classList.add('vg10-tocada');
      pom.style.transform = `rotate(${rot}deg)`; needle.setAttribute('transform', `translate(${vg10X(f)} 0)`);
      freq.textContent = f.toFixed(1); wheel.setAttribute('aria-valuenow', f.toFixed(1)); wheel.setAttribute('aria-valuetext', f.toFixed(1) + ' FM');
      // A soft click at every half MHz, like the detents of an old dial.
      if (Math.floor(f0 * 2) !== Math.floor(f * 2)) tone(2200, 0.015, 'square', 0, 0.02);
      if (!src) { src = noiseSource(); src.loop = true; gain = audio().createGain(); src.connect(gain).connect(audio().destination); src.start(); }
      const s = stations.reduce((a, b) => Math.abs(a.f - f) < Math.abs(b.f - f) ? a : b), dist = Math.abs(s.f - f);
      noise = 0.035 * Math.min(1, dist / 0.5); gain.gain.value = muted ? 0 : noise;
      if (dist >= 0.5) { if (on) { songs[on.song]?.pause(); on = null; } root.dataset.estat = 'soroll'; signal(0); playing(null); say(t.soroll); return; }
      const vol = 1 - dist / 0.5;
      if (on !== s) { on = s; s.real = playSong(s.song, vol); } else if (songs[s.song]) songs[s.song].volume = vol;
      playing(s);
      if (dist > 0.15) { root.dataset.estat = 'prop'; signal(Math.min(4, Math.ceil(vol * 5))); say(t.prop); return; }
      root.dataset.estat = 'sona'; signal(5);
      // The second station found goes straight to his last line: "Sona..." would be gone before she could read it.
      const last = !s.found && stations.every(x => x.found || x === s);
      if (!last) say(t.sona.replace('{n}', s.name));
      if (s.found) return;
      const i = stations.indexOf(s);
      // Snap onto the station, so the display shows the same number as the hint.
      f = s.f; needle.setAttribute('transform', `translate(${vg10X(f)} 0)`);
      freq.textContent = f.toFixed(1); wheel.setAttribute('aria-valuenow', f.toFixed(1)); wheel.setAttribute('aria-valuetext', f.toFixed(1) + ' FM');
      if (songs[s.song]) songs[s.song].volume = 1;
      noise = 0; gain.gain.value = 0;
      s.found = true; cards[i].classList.add('vg10-trobada'); $('small', cards[i]).textContent = t.trobada; marks[i].classList.add('vg10-si');
      if (!s.real) s.notes.forEach((n, k) => tone(n, 0.25, 'triangle', k * 0.1));
      if (!stations.every(x => x.found)) return;
      done = true; clearInterval(nag); root.dataset.estat = 'guanya';
      // Saved now: his line waits for her (the song plays on meanwhile), and leaving before the press must not lose the win.
      api.guanyat();
      say(t.fi); primerPla('clara', t.pp);
      seguent($('.vn', root)).then(api.win);
    }

    knob(wheel, tune, 6);
    // The arrows turn it from anywhere on the page, not only with the knob focused (the knob handles its own keys), but not from the header's buttons.
    const onKey = e => {
      if (e.target === wheel || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || e.target.closest?.('input, textarea, button, a, header, nav')) return;
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) { e.preventDefault(); tune(d * 6); }
    };
    document.addEventListener('keydown', onKey);
    // The sound button lives in the engine: follow it, so muting also silences the static.
    every(() => { if (gain) gain.gain.value = muted ? 0 : noise; }, 300);
    const nag = every(() => api.fail(true), 15000);
    say(t.soroll + (matchMedia('(pointer: fine)').matches ? t.ratoli : t.dit));
    return () => { alive = false; timers.forEach(id => { clearTimeout(id); clearInterval(id); }); document.removeEventListener('keydown', onKey); src?.stop(); };
  }
};
