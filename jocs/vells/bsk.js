// Tag of day 21, an old challenge redrawn as a TV anime: "Triple". Pull the ball back like a slingshot, aim with the dots, three baskets.
// Same physics, rules, easing and keys as the old step in app.js; the engine keeps its riddle and clue. Magic Johnson's no-look pass hands over every ball.

Object.assign(SONS, { 'bsk-xiulet': [1, 0.27], 'bsk-cop': [1, 0.68] });

const VBSK_T = {
  aria: 'Estira la pilota enrere i deixa-la anar. Amb teclat, fletxes per apuntar i Enter per tirar.',
  compte: ['Cistelles', 'de 3'],
  comenca: 'Prem, estira enrere i deixa anar.',
  magic: ['Cistella. En Magic Johnson somriu, que és el que fa sempre.', "Dues. En Magic ja diu que t'ho va ensenyar ell.", 'Tres de tres. En Magic diu que això és màgia, i ell en sap.'],
  fora: "Fora. En Magic Johnson fa veure que no t'ha vist.",
  avis: ['Cistella!', 'Dues!', 'Tres de tres!'],
  avisFora: 'Fora',
  adria: 'Adrià',
  // The close-ups: Adrià at the first basket, Clara at the third.
  ppPrimera: 'Quin tir!', ppFi: 'MVP!',
  apunta: 'apunta',
  tira: 'tira',
  espai: 'Espai'
};

/* ---------- the arena, in court units: 100 wide, 75 tall, the same units as the physics ---------- */
// Three rows of fans, back to front: one holds a sign for Clara, and the front row has one in a hamster-hood blanket.
const VBSK_PAL = ['#4A76DA', '#5E8BEA', '#3E68CF', '#6F97EE', '#527FE0'];
const VBSK_GRADA = [[36.5, 1.5, 2.2], [43, 4, 2.45], [49.5, 0.8, 2.7]].map(([y, x0, r], f) => `<g class="vbsk-fila vbsk-f${f}" stroke="rgb(28 33 71 / .5)" stroke-width=".4">${Array.from({ length: 21 }, (_, k) => {
  const x = x0 + k * 5.1;
  if (f === 2 && k === 11) return '';
  // Anime fans: a few have pink or yellow hair.
  const cap = (k * 7 + f * 3) % 11 === 0 ? '#FF79B4' : (k * 5 + f) % 13 === 0 ? '#FFD23F' : VBSK_PAL[(k * 3 + f) % 5];
  return `<ellipse cx="${x.toFixed(1)}" cy="${(y + r * 1.6).toFixed(1)}" rx="${(r * 1.3).toFixed(2)}" ry="${r}" fill="#2B53B8"/><circle cx="${x.toFixed(1)}" cy="${y}" r="${r}" fill="${cap}"/>`;
}).join('')}${f === 1 ? '<g class="vbsk-cartell"><rect x="17.5" y="37.6" width="25" height="6" rx=".8" fill="#FFFFFF"/><text x="30" y="41.9" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="2.9" fill="#FF4F9A" stroke="none">CLARA MVP</text></g>' : ''}${f === 2 ? `<g transform="translate(56.9 49.5)"><ellipse cy="4.3" rx="3.6" ry="2.7" fill="#E8A15C"/><circle cx="-2.1" cy="-2.4" r="1.15" fill="#E8A15C"/><circle cx="2.1" cy="-2.4" r="1.15" fill="#E8A15C"/><circle r="2.9" fill="#E8A15C"/><ellipse cy=".75" rx="1.85" ry="1.6" fill="#FFE9CF"/><path d="M-.75.45h.01M.75.45h.01" stroke-width=".7" stroke-linecap="round"/></g>` : ''}</g>`).join('');
// The ad board along the baseline scrolls its letters forever: two copies, one period apart.
const VBSK_LED = Array.from({ length: 6 }, (_, i) => `<text x="${2 + i * 25}" y="55.6" font-family="Dela Gothic One, sans-serif" font-size="3" fill="${i % 2 ? '#FF79B4' : '#FFD23F'}" stroke="none">${i % 2 ? '★ TRIPLE ★' : 'SHOWTIME'}</text>`).join('');
const VBSK_ESTEL = '<path d="M0-4l1.1 2.9L4 0 1.1 1.1 0 4-1.1 1.1-4 0-1.1-2.9z" fill="#FFD23F" stroke-width=".45"/>';
const VBSK_ESCENA = `<svg class="vbsk-svg" viewBox="0 0 100 75" aria-hidden="true"><defs><linearGradient id="vbsk-cel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D47D9"/><stop offset=".7" stop-color="#2BA8FF"/><stop offset="1" stop-color="#A6EBFF"/></linearGradient></defs>
<g stroke="#1C2147" stroke-width=".55" stroke-linejoin="round">
<rect width="100" height="75" fill="url(#vbsk-cel)" stroke="none"/>
<g class="vbsk-focus" fill="#FFFFFF" stroke="none" opacity=".16"><path class="vbsk-f1" d="M18-2h7l14 58H6z"/><path class="vbsk-f2" d="M66-2h7l12 58H54z"/></g>
<g class="vbsk-bandera"><path d="M60.5-1v1.5M67.5-1v1.5" stroke-width=".4"/><path d="M59 .5h10v14l-5-2.6-5 2.6z" fill="#5B3FA8"/><path d="M59 3h10M59 4.1h10" stroke="#FFD23F" stroke-width=".6"/><text x="64" y="11" text-anchor="middle" font-family="Dela Gothic One, sans-serif" font-size="5.6" fill="#FFD23F" stroke="#1C2147" stroke-width=".35" paint-order="stroke">32</text></g>
<rect y="32" width="100" height="22" fill="#2E5CCB" stroke="none"/><path d="M0 32H100" stroke-width=".4" opacity=".6"/>
${VBSK_GRADA}
<rect y="52.2" width="100" height="4.6" fill="#1C2147"/><g class="vbsk-led">${VBSK_LED}</g>
<path d="M0 56.8H100V75H0Z" fill="#F7B96B"/><path d="M0 63H100M0 69H100" stroke="#E49A4F" stroke-width=".4"/>
<path d="M73 56.8H100V75H62Z" fill="#FF9CC6" stroke="#FFFFFF" stroke-width=".6"/>
<path d="M100 58A68 8 0 1 0 100 74" fill="none" stroke="#FFFFFF" stroke-width=".7"/>
<path d="M0 58.4H100" stroke="#FFFFFF" stroke-width=".9" opacity=".35"/>
<ellipse class="vbsk-ombra" cx="16" cy="62.2" rx="3.6" ry=".9" fill="#1C2147" stroke="none" opacity=".3"/>
<rect x="95.4" y="15" width="2.8" height="50" fill="#D7E6FF"/><rect x="94.6" y="44" width="4.4" height="21.4" rx="1.2" fill="#FF4F9A"/><path d="M93 19.5H95.4M93 22H95.4" stroke-width=".9"/>
<g class="vbsk-tauler"><path d="M89.5 9L94 7.4V28.4L89.5 30Z" fill="#EAF6FF"/><path d="M90.3 19.2L93.2 18.3V24.9L90.3 25.8Z" fill="none" stroke="#FF4F9A" stroke-width=".55"/><path d="M90.4 11.6l2.6-.9" stroke="#FFFFFF" stroke-width=".7" stroke-linecap="round"/></g>
<path d="M86.5 27.3H89.5V24.6" fill="none" stroke-width=".9"/>
<path d="M73.5 27A6.5 1.6 0 0 1 86.5 27" fill="none" stroke-width="1.5"/><path d="M73.5 27A6.5 1.6 0 0 1 86.5 27" fill="none" stroke="#FF4F9A" stroke-width=".8"/>
<g class="vbsk-goma"><path d="" stroke="#FF4F9A" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="1.6 1.4"/><circle r="1.2" fill="#FFFFFF"/></g>
<g class="vbsk-punts" fill="#FFFFFF" stroke-width=".35"></g>
<g class="vbsk-pilota"><g class="vbsk-gir"><circle r="3.5" fill="#FF8A3D" stroke-width=".6"/><path d="M-3.5 0H3.5M0-3.5V3.5M-2.4-2.6Q-.6 0-2.4 2.6M2.4-2.6Q.6 0 2.4 2.6" fill="none" stroke-width=".42"/></g><path d="M-2.3-1.4Q-1.8-2.5-.5-2.8" fill="none" stroke="#FFFFFF" stroke-width=".7" stroke-linecap="round"/></g>
<g class="vbsk-xarxa" fill="none"><path d="M74 27.6L77 36H83L86 27.6M74 27.6L79 36M77 27.6L81 36M80 27.6L83 36M83 27.6L85 32M86 27.6L81 36M83 27.6L79 36M80 27.6L77 36M77 27.6L75 32" stroke-width="1.05" stroke-linecap="round"/><path d="M74 27.6L77 36H83L86 27.6M74 27.6L79 36M77 27.6L81 36M80 27.6L83 36M83 27.6L85 32M86 27.6L81 36M83 27.6L79 36M80 27.6L77 36M77 27.6L75 32" stroke="#FFFFFF" stroke-width=".45" stroke-linecap="round"/></g>
<path d="M73.5 27A6.5 1.6 0 0 0 86.5 27" fill="none" stroke-width="1.6"/><path d="M73.5 27A6.5 1.6 0 0 0 86.5 27" fill="none" stroke="#FF4F9A" stroke-width=".9"/>
<g class="vbsk-estels">${[[70, 18, 1], [88, 4, 0.8], [64, 33, 0.7], [92, 37, 0.9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${VBSK_ESTEL}</g>`).join('')}</g>
</g></svg>`;

JOCS.bsk = {
  // The controls are on the court and in the keys line, so the intro only keeps the scene and the goal: it has to fit a phone.
  intro: 'Últims segons i en Magic Johnson te la passa sense mirar. Estira la pilota enrere, apunta amb els punts i tira. Tres cistelles.',
  mount(el, api) {
    const t = VBSK_T;
    el.innerHTML = `<div class="v-bsk" data-nivell="0">
      <div class="vbsk-pista" tabindex="0" role="application" aria-label="${t.aria}">${VBSK_ESCENA}<p class="vbsk-marcador" role="status" aria-atomic="true"><span class="vbsk-llums" aria-hidden="true"><i></i><i></i><i></i></span><b><span class="vbsk-mot">${t.compte[0]} </span><span class="vbsk-n">0</span> ${t.compte[1]}</b></p></div>
      <p class="vbsk-tecles" aria-hidden="true"><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> ${t.apunta} <kbd>${t.espai}</kbd> ${t.tira}</p>
      <div class="vn"><div class="vn-face">${face('adria')}</div><p class="vn-name">${t.adria}</p><p class="vn-text" role="status"></p></div>
    </div>`;
    const root = $('.v-bsk', el), court = $('.vbsk-pista', root), ball = $('.vbsk-pilota', root), gir = $('.vbsk-gir', root), dots = $('.vbsk-punts', root);
    const goma = $('.vbsk-goma', root), ombra = $('.vbsk-ombra', root), count = $('.vbsk-n', root), llums = $$('.vbsk-llums i', root), msg = $('.vn-text', root);
    // Court units: 100 wide, 75 tall. Gravity, ball radius, start point, rim line and backboard: the old game's numbers.
    const G = 70, R = 3.5, B0 = [16, 58], RIM = [73.5, 86.5, 27], BOARD = [89.5, 9, 30];
    const timers = new Set();
    let aim = [38, -62], drag = null, flying = true, made = 0, alive = true, raf = 0;
    const later = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); };
    // A class that plays its animation again each time it is set.
    const bang = (node, cls, ms) => { node.classList.remove(cls); void node.getBoundingClientRect(); node.classList.add(cls); later(() => node.classList.remove(cls), ms); };
    // The big word leaves by itself, except the last one: it stays with the closing line.
    const avis = (s, cls = '', fuig = true) => {
      $('.vbsk-avis', court)?.remove();
      court.insertAdjacentHTML('beforeend', `<p class="vbsk-avis ${cls}" aria-hidden="true">${s}</p>`);
      const a = $('.vbsk-avis', court); if (fuig) later(() => a.remove(), 1200);
    };
    function put(x, y, a = 0) {
      ball.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      gir.setAttribute('transform', `rotate(${a.toFixed(1)})`);
      // The shadow stays on the floor and fades as the ball climbs.
      const up = Math.max(0, B0[1] - y);
      ombra.setAttribute('cx', x.toFixed(2)); ombra.setAttribute('rx', (3.6 * Math.max(0.35, 1 - up / 70)).toFixed(2));
      ombra.setAttribute('opacity', y > 62 ? 0 : (0.3 * Math.max(0.25, 1 - up / 50)).toFixed(2));
    }
    function preview() {
      const n = api.fails() >= 6 ? 15 : 6;
      root.dataset.nivell = api.fails() >= 6 ? 2 : api.fails() >= 3 ? 1 : 0;
      let s = '';
      for (let i = 1; i <= n; i++) { const tt = i * 0.09; s += `<circle cx="${(B0[0] + aim[0] * tt).toFixed(2)}" cy="${(B0[1] + aim[1] * tt + G * tt * tt / 2).toFixed(2)}" r="${(1.15 - i * 0.03).toFixed(2)}" opacity="${(1.04 - i * 0.04).toFixed(2)}"/>`; }
      dots.innerHTML = s;
      // The slingshot: the further back it is pulled, the stronger the shot.
      const tail = [B0[0] - aim[0] * 0.13, B0[1] - aim[1] * 0.13];
      $('path', goma).setAttribute('d', `M${B0[0]} ${B0[1]}L${tail[0].toFixed(2)} ${tail[1].toFixed(2)}`);
      $('circle', goma).setAttribute('transform', `translate(${tail[0].toFixed(2)} ${tail[1].toFixed(2)})`);
      goma.style.display = '';
    }
    const hide = () => { dots.innerHTML = ''; goma.style.display = 'none'; };
    // Magic Johnson's no-look pass: the ball comes in from the left edge, and she can shoot once it lands.
    function passa() {
      flying = true; hide();
      if (calm) { put(...B0); flying = false; preview(); return; }
      const t0 = performance.now(), D = 420;
      (function step(now) {
        if (!alive) return;
        const p = Math.min(1, (now - t0) / D);
        put(-6 + (B0[0] + 6) * p, 46 + (B0[1] - 46) * p - 9 * Math.sin(Math.PI * p), p * 540);
        if (p < 1) { raf = requestAnimationFrame(step); return; }
        tone(95, 0.1, 'sine', 0, 0.3); hiss(0.04, 0.05, 2000);
        flying = false; preview();
      })(t0);
    }
    function shoot() {
      if (flying) return;
      flying = true; hide();
      hiss(0.22, 0.07, 1800); tone(260, 0.18, 'triangle', 0, 0.06, 520);
      let [x, y] = B0, [vx, vy] = aim, last = performance.now(), scored = false, a = 0;
      (function step(now) {
        if (!alive) return;
        const dt = Math.min(0.03, (now - last) / 1000), py = y;
        last = now; vy += G * dt; x += vx * dt; y += vy * dt; a += vx * dt * 14;
        if (vx > 0 && x + R > BOARD[0] && x < BOARD[0] + 3 && y > BOARD[1] && y < BOARD[2]) { x = BOARD[0] - R; vx *= -0.55; sfx.thud(); snd('bsk-cop', 0.8, 1.15); bang($('.vbsk-tauler', court), 'vbsk-tremola', 260); }
        if (vy > 0 && py < RIM[2] && y >= RIM[2] && x > RIM[0] + 1 && x < RIM[1] - 1 && !scored) { scored = true; hiss(0.35, 0.12, 3500); bang($('.vbsk-xarxa', court), 'vbsk-swish', 480); }
        put(x, y, a);
        if (y < 82 && x > -6 && x < 106) { raf = requestAnimationFrame(step); return; }
        if (scored) {
          made++; sfx.ok(); hiss(1.1, 0.05, 600);
          count.textContent = made; llums[made - 1].classList.add('vbsk-on');
          msg.textContent = t.magic[made - 1]; avis(t.avis[made - 1], '', made < 3); bang(root, 'vbsk-visca', 1100);
          if (made === 3) {
            // The final horn, and the whole arena on its feet.
            [233, 294, 349].forEach(f => tone(f, 1.1, 'sawtooth', 0.35, 0.035));
            // Won and saved; the last line waits for her "Següent", then the clue card.
            api.guanyat(); root.classList.add('vbsk-fi'); primerPla('clara', t.ppFi);
            seguent($('.vn', root)).then(() => { if (alive) api.win(); });
            return;
          }
          // The next pass waits for the close-up to leave the court.
          if (made === 1) { primerPla('adria', t.ppPrimera); return later(passa, 1300); }
        } else { api.fail(); msg.textContent = t.fora; avis(t.avisFora, 'vbsk-fora'); }
        later(passa, 350);
      })(last);
    }
    const setAim = (vx, vy) => { aim = [Math.max(6, Math.min(95, vx)), Math.max(-115, Math.min(-6, vy))]; preview(); };
    court.onpointerdown = e => { if (flying) return; drag = [e.clientX, e.clientY]; court.setPointerCapture(e.pointerId); court.classList.add('vbsk-estira'); };
    court.onpointermove = e => { if (!drag) return; const k = 220 / court.getBoundingClientRect().width; setAim((drag[0] - e.clientX) * k, (drag[1] - e.clientY) * k); };
    court.onpointerup = court.onpointercancel = () => { if (!drag) return; drag = null; court.classList.remove('vbsk-estira'); shoot(); };
    // Listened on the document, so the arrows work without first tabbing to the court. A focused button keeps its Enter and Space.
    const onKey = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || e.target.closest?.('input, textarea, select')) return;
      const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
      if (d) { e.preventDefault(); if (!flying) setAim(aim[0] + d[0], aim[1] + d[1]); }
      else if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest?.('button, a')) { e.preventDefault(); shoot(); }
    };
    document.addEventListener('keydown', onKey);
    msg.textContent = t.comenca;
    put(-6, 46); snd('bsk-xiulet'); later(passa, calm ? 0 : 250);
    return () => { alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); };
  }
};
