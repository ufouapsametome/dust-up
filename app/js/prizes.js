/* Dust-Up: what happens when a whole campaign has been finished. The Great Pom, the lights going out, a new sky, and the scenes that bring them in. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, rr, mix, alpha, rng, star, canvas } = Art, K = Art.kit, { make, hair, FUR, EARS, BODY, EARN, FACEN, GEAR, shut, dot, line, nose } = K, sin = Math.sin, cos = Math.cos;

  /* ---------------- the Great Pom: every pompom in the house, holding on to each other ---------------- */
  FUR.tuft = { ...FUR.pom, n: 300 };
  const tints = {}; const ball = c => tints[c] || (tints[c] = (() => { const src = Art.pom(true); if (!c) return src; const o = canvas(src.width, src.height), q = o.getContext('2d'); q.drawImage(src, 0, 0); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .62; q.fillStyle = c; q.fillRect(0, 0, o.width, o.height); q.globalAlpha = .5; q.globalCompositeOperation = 'soft-light'; q.drawImage(src, 0, 0); return o; })());
  const puff = (g, x, y, s, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.drawImage(ball(c), -s, -s, s * 2, s * 2); g.restore(); };
  const KINDS = [null, null, null, '#ff9d5c', '#ffd98a', '#ff8a6e', null, '#ffe9c4'];
  BODY.tuft = g => { puff(g, 0, 0, 1.28, .4, null); };
  BODY.pom = (g, R) => {
    const P = []; for (let ring = 0; ring < 5; ring++) { const n = [1, 6, 12, 18, 23][ring], q = ring * .225; for (let i = 0; i < n; i++) { const a = i / n * TAU + ring * .4; P.push([cos(a) * q + (R() - .5) * .04, sin(a) * q + (R() - .5) * .04, .2 + R() * .05, R() * TAU, KINDS[Math.floor(R() * KINDS.length)]]); } }
    P.reverse().forEach(p => puff(g, ...p)); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rad(g, -.42, -.52, .1, 1.75, 'rgba(255,250,225,.42)', 'rgba(255,190,90,0)', 'rgba(110,36,10,.62)'); g.fillRect(-2, -2, 4, 4); g.restore();
    /* a lighter bib to put a face on */
    g.lineCap = 'round'; g.fillStyle = rad(g, .04, -.02, .1, .62, 'rgba(255,226,172,.98)', 'rgba(255,214,146,.85)', 'rgba(255,206,130,0)'); g.beginPath(); g.ellipse(.04, .0, .62, .52, 0, 0, TAU); g.fill(); for (let i = 0; i < 260; i++) { const a = R() * TAU, q = .34 + R() * .2; hair(g, .04 + cos(a) * q * 1.12, sin(a) * q * .94, a + (R() - .5) * 1.1, .07 + R() * .07, R() < .5 ? 'rgba(255,238,200,.8)' : 'rgba(228,158,78,.55)', .012 + R() * .01); }
  };
  EARN.pom = (g, f, R) => { const B = [[0, -.02, .3], [.02, -.34, .285], [.02, -.66, .27], [-.02, -.97, .25], [-.09, -1.26, .22], [-.18, -1.5, .18]]; B.forEach(([x, y, s], i) => puff(g, x, y, s, i * 1.3, [null, '#ffd98a', null, '#ff9d5c', null, '#ffe9c4'][i])); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = lin(g, -.3, 0, .3, 0, 'rgba(255,250,225,.3)', 'rgba(255,190,90,0)', 'rgba(110,36,10,.42)'); g.fillRect(-1, -2, 2, 3); g.restore(); };
  EARS.pom = [[-.42 * 1.15, -.74 * 1.15, -.2, -1, 0], [.4 * 1.15, -.76 * 1.15, .22, 1, 0]];
  FACEN.pom = (g, m) => {
    const c = '#4a1c14', x0 = .05; for (const s of [-1, 1]) { const x = x0 + s * .2, y = -.12; dot(g, x0 + s * .37, .06, .1, 'rgba(255,90,80,.34)', .065); if (!shut(g, m, x, y, .085, c, .042)) { dot(g, x, y, .078, c, m === 'fly' ? .12 : m === 'aim' ? .07 : .095); dot(g, x + .026, y - .036, .028, '#fff'); dot(g, x - .026, y + .03, .013, '#fff'); } }
    const R = rng(8), up = m === 'fly' ? -.07 : m === 'aim' ? .025 : 0; g.lineCap = 'round'; for (const s of [-1, 1]) for (let i = 0; i < 26; i++) { const q = i / 25, x = x0 + s * (.08 + q * .25), y = -.29 + up - sin(q * 2.6) * .05; hair(g, x, y + (R() - .5) * .05, s > 0 ? -.25 : Math.PI + .25, .09 + R() * .05, R() < .7 ? '#fffefa' : '#dcb98a', .034); }      // eyebrows with opinions
    nose(g, x0, .035, .055, '#d8506a'); if (m === 'fly' || m === 'happy') { g.beginPath(); g.ellipse(x0, .31, .085, m === 'fly' ? .085 : .06, 0, 0, TAU); g.fillStyle = '#6a1a22'; g.fill(); dot(g, x0, .33, .045, '#ff8a8a', .025); }
    for (const pass of [0, 1]) for (const s of [-1, 1]) for (let i = 0; i < (pass ? 84 : 40); i++) { const q = i / (pass ? 83 : 39), fat = (1 - q * .72) * sin(Math.min(1, .3 + q * 2) * 1.57), x = x0 + s * (.02 + q * .5), y = .15 + sin(q * 2.2) * .075 - q * q * .2 + (pass ? (R() - .5) * .15 * fat : .035); hair(g, x, y, (s > 0 ? .55 : Math.PI - .55) - s * q * 2, (.12 + R() * .07) * (1 - q * .35), pass ? R() < .68 ? '#fffefa' : R() < .5 ? '#efdcb8' : '#ffffff' : '#b9763a', pass ? .034 - q * .014 : .07 * fat + .02); }      // and a moustache
  };
  GEAR.pom = g => { const { oval, box, cel, ink, inside, fill } = Art.cel, p = oval(0, 0, .36), c = '#1c2340'; g.save(); g.translate(.06, -1.16); g.rotate(.12); fill(g, p, 'rgba(178,218,255,.3)'); inside(g, p, () => ink(g, p, 'rgba(255,255,255,.85)', .13)); ink(g, p, c, .055); g.lineCap = 'round'; line(g, .06, 'rgba(255,255,255,.95)', () => g.arc(-.02, -.02, .22, 3.5, 4.4)); cel(g, box(-.32, .24, .64, .15, .06), { base: '#ffb443', shade: '#c47414', sx: .06, sy: .05, ink: c, lw: .05 }); g.restore(); };      // the biggest one they had
  /* he is all fluff, so he gets his ink line from the outside */
  for (const [part, w] of [[BODY, .05], [EARN, .05]]) { const soft = part.pom; part.pom = (g, ...o) => Art.cel.traced(g, q => soft(q, ...o), '#4a1a12', w); }
  K.RADIUS.pom = 1.15; K.RADIUS.tuft = .3;

  /* ---------------- the sign on the front door, for somebody who has everything ---------------- */
  Art.gild = (q, w, h) => {
    const t = canvas(w, h), k = t.getContext('2d'), R = rng(4); k.drawImage(q.canvas, 0, 0); k.globalCompositeOperation = 'color'; k.fillStyle = '#f7a000'; k.fillRect(0, 0, w, h);      // the same letters, with the color changed
    k.globalCompositeOperation = 'soft-light'; const L = k.createLinearGradient(0, 0, 0, h); [[0, '#ffffff'], [.45, '#ffdf90'], [1, '#8a4200']].forEach(([a, c]) => L.addColorStop(a, c)); k.fillStyle = L; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'color-dodge'; k.fillStyle = '#332000'; k.fillRect(0, 0, w, h);
    k.globalCompositeOperation = 'destination-in'; k.drawImage(q.canvas, 0, 0); k.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 120; i++) { k.globalAlpha = .5 + R() * .5; star(k, R() * w, R() * h, h * (.008 + R() * .024), '#ffffff'); } k.globalAlpha = 1;
    q.clearRect(0, 0, w, h); q.save(); q.shadowColor = 'rgba(110,50,0,.75)'; q.shadowBlur = h * .03; q.shadowOffsetY = h * .02; q.drawImage(t, 0, 0); q.restore(); for (let i = 0; i < 9; i++) star(q, w * (.06 + i * .11), h * (.2 + R() * .55), h * (.05 + R() * .05), '#fffbe0');
  };

  /* ---------------- lights out: what everything looks like when it is the only thing shining ---------------- */
  Art.NEON = { fluff: '#c79bff', clod: '#5f86ff', achoo: '#ff9d52', zip: '#45e2ff', shimmer: '#ffd23e', tacky: '#ff48ac', pocket: '#8dff5a', squelch: '#4affe4', rerun: '#d0dcff', echo: '#a8f0ff', turnip: '#e08aff', polly: '#ff6a5a', pom: '#ffb443', tuft: '#ffb443', glint: '#ffe27a' };
  Art.stickon = k => make('uistick' + k, 1.3, 1.3, g => {
    const path = k === 1 ? () => { g.arc(0, 0, .5, .62, TAU - .62); g.quadraticCurveTo(-.12, 0, cos(.62) * .5, sin(.62) * .5); } : () => { for (let i = 0; i <= 10; i++) { const a = i / 10 * TAU - TAU / 4, q = i % 2 ? .27 : .56; if (i) g.lineTo(cos(a) * q, sin(a) * q); else g.moveTo(cos(a) * q, sin(a) * q); } };
    g.lineJoin = 'round'; g.beginPath(); path(); g.closePath(); const gold = k === 2; g.lineWidth = .16; g.strokeStyle = gold ? '#d98a00' : '#8df0a0'; g.stroke(); g.fillStyle = gold ? rad(g, -.1, -.14, .02, .66, '#fff6c4', '#ffd24a', '#f5a71c') : rad(g, -.1, -.14, .02, .62, '#fbffe9', '#d6ffc2', '#9af7ac'); g.fill(); g.lineWidth = .03; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
  }, .06, 90);
  Art.CEILING = (() => { const R = rng(77), L = []; for (let n = 0; n < 900 && L.length < 52; n++) { const s = { x: -7.6 + R() * 37, y: 5.1 + Math.pow(R(), .8) * 6.6, z: .34 + R() * .42, a: (R() - .5) * .9, k: R() < .1 ? 1 : 0 }; if (L.every(o => Math.hypot(o.x - s.x, o.y - s.y) > 1.55)) L.push(s); } return L; })();

  /* ---------------- seven new constellations ---------------- */
  const loop = n => Array.from({ length: n }, (_, i) => [i, (i + 1) % n]), poly = (n, f) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU + TAU / 4, q = f(i); return [cos(a) * q, sin(a) * q]; });
  Art.CHART = [
    { k: 'pocket', name: 'Gloryhole Minor', x: -2.2, y: 6.4, pts: [[-.85, .1], [-.7, -.75], [0, -1.15], [.7, -.75], [.85, .1], [.5, .55], [.42, 1.15], [.12, .72], [-.12, .72], [-.42, 1.15], [-.5, .55]], join: [...loop(11), [0, 4]] },
    { k: 'tacky', name: 'Stickius A', x: 1.9, y: 7.5, pts: [[-.8, -.2], [-.55, -.8], [.1, -1], [.7, -.65], [.85, 0], [.5, .55], [.62, 1.1], [.95, 1.02], [.05, .7], [-.4, .55], [-.62, 1.1], [-.95, 1]], join: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [5, 8], [8, 9], [9, 10], [10, 11], [9, 0]] },
    { k: 'fluff', name: 'Fluffer Major', x: 6, y: 6.3, pts: [[-.5, -.95], [.5, -.95], [.8, -.35], [.45, .15], [.56, 1.35], [.14, .28], [-.14, .28], [-.56, 1.3], [-.45, .15], [-.8, -.35]], join: loop(10) },
    { k: 'clod', name: 'Chodius', x: 10.1, y: 7.5, pts: [[-.9, -.9], [.9, -.9], [.9, .5], [.66, .55], [.62, 1.02], [.26, .96], [.22, .55], [-.22, .55], [-.26, .96], [-.62, 1.02], [-.66, .55], [-.9, .5]], join: loop(12) },
    { k: 'zip', name: 'Shockerus', x: 14.2, y: 6.4, pts: poly(14, i => i % 2 ? .58 : 1.18), join: loop(14) },
    { k: 'shimmer', name: 'Herpeda', x: 18.2, y: 7.4, pts: poly(10, i => i % 2 ? .5 : 1.18), join: loop(10) },
    { k: 'achoo', name: 'Orion’s Blowie', x: 21.9, y: 6.3, pts: [[-.8, -.95], [.8, -.95], [.92, -.35], [.46, .5], [0, .95], [-.46, .5], [-.92, -.35], [1.1, .35], [1.3, -.45], [-1.1, .35], [-1.3, -.45], [0, -.2]], join: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [3, 7], [7, 8], [5, 9], [9, 10]] }
  ].map(c => ({ s: .92, ...c }));
  /* q: how much of it has been joined up */
  const chart = (g, c, q, gleam = 1) => { g.lineCap = 'round'; g.strokeStyle = 'rgba(190,222,255,.75)'; g.lineWidth = .045; const n = c.join.length * q; for (let i = 0; i < n; i++) { const [a, b] = c.join[i], t = Math.min(1, n - i), [x, y] = c.pts[a], [u, v] = c.pts[b]; g.beginPath(); g.moveTo(x * c.s, -y * c.s); g.lineTo((x + (u - x) * t) * c.s, -(y + (v - y) * t) * c.s); g.stroke(); } if (gleam) c.pts.forEach(([x, y], i) => { const r = .1 + (i * 7 % 4) * .025; g.fillStyle = rad(g, x * c.s, -y * c.s, 0, r * 2.6, 'rgba(255,255,255,.95)', 'rgba(170,210,255,.35)', 'rgba(150,200,255,0)'); g.beginPath(); g.arc(x * c.s, -y * c.s, r * 2.6, 0, TAU); g.fill(); star(g, x * c.s, -y * c.s, r * 1.9, '#ffffff'); }); };
  Art.skychart = () => { const X = 9.9, Y = 6.9, sp = make('uisky', 27.4, 4.2, g => { for (const c of Art.CHART) { g.save(); g.translate(c.x - X, Y - c.y); chart(g, c, 1); g.restore(); } }, .1, 56); sp.x = X; sp.y = Y; return sp; };

  /* ---------------- the scenes ---------------- */
  const S = window.Scenes, { lerp, seg, smooth, glide, hop, arc, joy, stand, park, glitter } = S.tools, CREW = ['fluff', 'clod', 'achoo', 'zip', 'shimmer', 'tacky', 'pocket'];
  const pomAt = (k2, x, y, s, a) => { const sp = Art.body('tuft', .3); k2.stamp(sp, x, y, a, s / .3); };
  /* a heap of n pompoms: where the i-th one belongs, counted out from the middle */
  const heap = i => { const a = i * 2.39996, q = .3 * Math.sqrt(i + .4); return [cos(a) * q, sin(a) * q]; };
  const title = (k2, str, x, y, q, z = 1.7) => { if (q <= 0) return; k2.flat(); k2.g.globalAlpha = Math.min(1, q); Art.txt(k2.g, str, x, -y - smooth(Math.min(1, q)) * .4, z, '#fff3dc', { stroke: '#5a2446', sw: z * .16 }); k2.g.globalAlpha = 1; };

  /* 10. Every pompom in the house */
  const N1 = 58, CX = 14.6;
  S[10] = { room: 0, len: 17.4, lines: [[.4, 'Fluffer counted the last hairy ball in the shithole.'], [3.7, '“Where do we put all these balls?”'], [6.1, 'The balls had a suggestion.'], [9.3, 'Chode backed away. “Is that breathing? Is it… throbbing?”'], [12.3, 'The Great Hairy Ball opened his eyes. “Somebody cup me.”']],
    cam: t => { const q = smooth(seg(t, 5.8, 7.4)) - smooth(seg(t, 11.2, 12)); return { x: 2.4 * q, y: 0, z: 1 + .16 * q }; },
    cues(t, cue, Q) {
      cue(.9, 'one', () => Q.Sound('hit', 'fluff', 9)); cue(1.4, 'two', () => Q.Sound('hit', 'fluff', 5)); cue(4.6, 'hm', () => Q.Sound('say', 'fluff', 'hm')); for (let i = 0; i < 30; i++) cue(6.1 + i * .105, 'r' + i, () => Q.Sound('roll1')); cue(8, 'eep', () => Q.Sound('say', 'achoo', 'eep')); cue(9.5, 'sw', () => Q.Sound('swell')); cue(9.6, 'sh', () => Q.shake(.25)); cue(10.3, 'sh2', () => Q.shake(.4));
      cue(11.1, 'boom', () => { Q.Sound('grand'); Q.shake(.8); Q.buzz([90, 40, 160]); Q.dust(CX, 1, 40, 9, .6, '#ffd98a'); glitter(Q, CX, 2.6, 70, 10); Q.add({ k: 'ring', x: CX, y: 2.4, r: .6, gr: 9, t: 0, life: .6, c: '#fff3cf' }); }); cue(12.5, 'fan', () => Q.Sound('fanfare')); CREW.forEach((k, i) => cue(12.7 + i * .12, 'y' + i, () => Q.Sound('say', k, 'yay'))); for (let i = 0; i < 6; i++) cue(12.6 + i * .5, 'g' + i, () => glitter(Q, CX + (i % 2 ? -4 : 4), 7, 16, 5)); cue(13.6, 'pom', () => Q.Sound('say', 'pom', 'yay'));
    },
    draw(t, Q) {
      const wow = t > 11.1, spin = seg(t, 9.5, 11.1), big = t > 11.1; if (t > 1) [['mini', 20.2, .4], ['sweeper', 21.8, .7]].forEach(([k, x, w], i) => park(Q, k, x + glide(t, 11.6 + i * .2, 13.4, 0, 9), 0, wow ? 'eek' : t > 6.4 ? 'look' : 'smug'));
      CREW.forEach((k, i) => { const x = 8.7 - i * 1.32, h = t > 12.5 ? joy(t, i, .6) : t > 6.6 && t < 9 ? Math.abs(Math.sin(t * 9 + i)) * .16 : 0; stand(Q, k, x - (wow ? .8 * smooth(seg(t, 11.1, 11.5)) : 0), h, t > 12.4 ? 'happy' : wow || t > 8.6 ? 'fly' : t > 3.7 && t < 6.1 ? 'aim' : t < 2.4 ? 'happy' : 'calm'); });
      if (!big) for (let i = 0; i < N1; i++) {
        const [hx, hy] = heap(i), turn = spin * spin * 9, c = cos(turn), n = sin(turn), k = 1 - spin * .34, tx = CX + (hx * c - hy * n) * k, ty = 2.45 + (hx * n + hy * c) * k + spin * .4, z = .42;
        if (i === 0) { const [, y] = arc(t, .3, .9, 0, 9, 0, .4, 0), b = t > .9 ? Math.abs(Math.sin(Math.min(2, (t - .9) * 5) * 1.57)) * .5 * Math.exp(-(t - .9) * 3) : 0, up = smooth(seg(t, 6.2, 7.2)); Q.shade(CX, lerp(y - .4, ty, up), .9); pomAt(Q, lerp(CX, tx, up), lerp(Math.max(.4, y) + b, ty, up), z, t * .6 * up); continue; }
        const go = 6.1 + i * .05, land = go + 1.15, q = seg(t, go, land); if (q <= 0) continue; const from = i % 3 === 2 ? 0 : i % 2 ? 1 : -1, sx = from ? CX + from * (17 + i % 5) : CX + hx * 2, r = smooth(q); let x, y; if (from) { const flat1 = Math.min(1, r / .72), up = Math.max(0, (r - .72) / .28); x = lerp(sx, tx - from * -1.6, flat1); x = lerp(x, tx, up); y = lerp(.4, ty, up) + Math.sin(up * Math.PI) * 1.1; } else { x = tx; y = lerp(12, ty, q * q); } if (y < 3) Q.shade(x, Math.max(0, y - .4), .8); pomAt(Q, x, y, z, (from ? -from * -1 : 1) * r * 9 + i);
      }
      if (spin > 0 && !big) { Q.shine('#fff0c0', CX, 2.8, 5 + spin * 6, spin * spin * .95); }
      if (big) { const e = t - 11.1, sq = 1 - .3 * Math.exp(-e * 4) * Math.cos(e * 15), y = 1.15 * 2 * .97; Q.shade(CX, 0, 5.4); Q.bunny('pom', CX, y + (t > 12.6 ? Math.abs(Math.sin(t * 4)) * .22 : 0), t > 12.6 ? Math.sin(t * 4) * .05 : 0, t < 12 ? 'blink' : t < 12.5 ? 'calm' : t % 2.4 < .16 ? 'blink' : 'happy', { size: 2, sq, vy: t > 12.6 ? Math.cos(t * 4) * 4 : 0 }); if (e < .5) Q.shine('#ffffff', CX, 2.6, 14 * (1 - e), 1 - e * 2); }
      title(Q, 'Big Hairy Ball', 6.4, 4.7, seg(t, 13, 13.6), 1.7);
    } };

  /* 11. Every star in the house */
  const PILE = Array.from({ length: 24 }, (_, i) => { let r = 0, n = i, w = 7; while (n >= w) { n -= w; w--; r++; if (w < 1) { w = 1; break; } } return [(n - (w - 1) / 2) * .56 + (i % 3 - 1) * .05, .3 + r * .44, (i * 1.7) % 1.2 - .6]; });
  const DARK = 10.7;
  S[11] = { room: 1, len: 17.6, night: true, lines: [[.4, 'They’d won every star in the shithole.'], [3.4, 'They ran out of shelf space.'], [6, 'So they stuck the stars on the walls. And one on each nipple.'], [9, 'Shocker fingered the light switch.'], [12, 'Fluffer stayed up late. Everything looks better with the lights off.']],
    cam: t => { const q = smooth(seg(t, 11.4, 14.5)); return { x: 0, y: .7 * q, z: 1 + .06 * q }; },
    cues(t, cue, Q) {
      cue(.5, 'm', () => Q.Sound('medal')); [3.7, 4.4, 5].forEach((q, i) => cue(q, 'hm' + i, () => Q.Sound('say', ['clod', 'tacky', 'zip'][i], 'hm'))); for (let i = 0; i < 24; i++) { cue(6 + i * .1, 'u' + i, () => { if (i % 2) Q.Sound('rise'); }); cue(6.75 + i * .1, 't' + i, () => Q.Sound('tick')); }
      for (let i = 0; i < 4; i++) cue(9.3 + i * .32, 'w' + i, () => Q.Sound('hit', 'fluff', 10)); cue(DARK, 'click', () => { Q.Sound('lights'); Q.buzz(30); }); cue(11.3, 'glow', () => Q.Sound('glow')); for (let i = 0; i < 7; i++) cue(11.35 + i * .17, 'n' + i, () => Q.Sound('chart', i)); cue(12.2, 'oh', () => CREW.forEach((k, i) => i < 4 && Q.Sound('say', k, 'eep'))); CREW.forEach((k, i) => cue(13.6 + i * .16, 'y' + i, () => Q.Sound('say', k, 'yay'))); cue(14.4, 'g2', () => Q.Sound('glow'));
    },
    draw(t, Q) {
      const up = Art.CEILING.filter(s => s.x > -3 && s.x < 24 && s.y < 10.4).slice(0, 24), off = t > DARK ? seg(t, DARK, DARK + .12) : 0, lit = smooth(seg(t, 11.2, 13)), day = (x, y, a, z) => Q.stamp(Art.stickon(2), x, y, a, z);
      const PX = 13.4; Q.shade(PX, 0, 4.6 * (1 - seg(t, 6, 8.4))); const place = i => { const s = up[i % up.length], [px, py, pa] = PILE[i], q = smooth(seg(t, 6 + i * .1, 6.75 + i * .1)); return [lerp(PX + px, s.x, q), lerp(py, s.y, q) + Math.sin(q * Math.PI) * 1.2, lerp(pa, s.a, q) + q * TAU, lerp(.62, s.z, q)]; };
      const SW = [20.6, 3.1]; Q.stamp(Art.ui('switch1', 1, 1.5, g => { rr(g, -.42, -.66, .84, 1.32, .12); g.fillStyle = '#fff6e6'; g.fill(); g.lineWidth = .05; g.strokeStyle = '#c9b49a'; g.stroke(); rr(g, -.15, -.32, .3, .64, .06); g.fillStyle = '#e6d6c0'; g.fill(); g.stroke(); }), ...SW); Q.stamp(Art.ui('switch2', .5, .5, g => { rr(g, -.1, -.17, .2, .34, .05); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = .03; g.strokeStyle = '#a8927a'; g.stroke(); }), SW[0], SW[1] + (t > DARK ? -.12 : .12));
      const robots = [['mini', 17.2], ['sweeper', 23]], face = t > DARK ? 'eek' : t > 6 && t < 9 ? 'up' : 'look'; robots.forEach(([k, x]) => park(Q, k, x, 0, face)); if (!off) for (let i = 0; i < 24; i++) { const [x, y, a, z] = place(i); day(x, y, a, z); }
      /* they come on one at a time */
      const on = i => 11.35 + (i === 0 ? 6 : i - 1) * .17, crew = shining => CREW.forEach((k, i) => {
        if ((t > on(i)) !== shining) return; const x0 = 8.9 - i * 1.35; let x = x0, y = 0, m = t < 2.6 ? 'happy' : t > 3.4 && t < 6 ? 'aim' : t > 6 && t < 9 ? 'happy' : 'calm';
        if (k === 'fluff') { [x, y] = hop(t, 9.1, 10.3, x0, 18.6, 4, .6); if (t > 10.3) [x, y] = arc(t, 10.3, DARK, 18.6, 0, 20.1, 2.2, .7); if (t > DARK) [x, y] = arc(t, DARK, DARK + .55, 20.1, 2.2, 19, 0, .4); if (t > 9 && t < 11) m = 'aim'; }
        if (t < 2.6) y += joy(t, i, .45); if (t > DARK && t < 12.9) m = t > on(i) + .5 ? 'happy' : 'fly'; if (t > 12.9) { m = 'happy'; y += joy(t, i, .5) * seg(t, 13.4, 14); } Q.glow = shining ? 1 + 1.4 * Math.exp(-(t - on(i)) * 4) : 0; stand(Q, k, x, y, m); Q.glow = 0;
      });
      crew(false); if (off) { Q.nightfall(off); robots.forEach(([k, x]) => Q.shine(Art.SHELL[k].led, x, .3, 1.6, .5)); for (const [i, s] of Art.CEILING.entries()) { const w = lit * (.7 + .3 * Math.sin(Q.clock * (.8 + i % 5 * .13) + i * 2.1)); Q.shine('#a8ffb0', s.x, s.y, s.z * 3.4, .4 * w); Q.g.globalAlpha = lit; Q.stamp(Art.stickon(s.k), s.x, s.y, s.a, s.z * (1 + .5 * (1 - lit))); Q.g.globalAlpha = 1; } crew(true); }
      title(Q, 'Lights Out', 11, 5.2, seg(t, 14.2, 14.9), 1.9);
    } };

  /* 12. Every pompom on the far side */
  S[12] = { room: 6, len: 18.4, cam: t => ({ x: 0, y: 0, z: 1 - .2 * smooth(seg(t, 7.6, 11.4)) }), lines: [[.4, 'Even the Hairy Moon had hairy balls.'], [3.8, 'The Great Hairy Ball offered to tidy up.'], [7.2, 'He picked up a few.'], [9.8, 'Then a few more.'], [12.6, 'He’s a planet now. Chode goes down on him once an orbit.']],
    cues(t, cue, Q) {
      cue(3.9, 'in', () => Q.Sound('say', 'pom', 'whee')); for (let i = 0; i < 34; i++) cue(5.4 + i * .19, 'r' + i, () => Q.Sound('roll1')); [7.3, 9.9].forEach((q, i) => cue(q, 'grow' + i, () => { Q.Sound('swell'); Q.shake(.2 + i * .15); })); [8.4, 11].forEach((q, i) => cue(q, 'pop' + i, () => { Q.Sound('grand'); Q.shake(.4 + i * .25); Q.buzz(80); Q.add({ k: 'ring', x: 13.4, y: 4.2, r: 1, gr: 8, t: 0, life: .6, c: '#fff3cf' }); glitter(Q, 13.4, 4.2, 40, 9); }));
      cue(12.6, 'pull', () => Q.Sound('pull')); cue(13.2, 'fan', () => Q.Sound('fanfare')); CREW.forEach((k, i) => cue(13.6 + i * .2, 'w' + i, () => Q.Sound('say', k, 'whee'))); cue(15, 'huh', () => Q.Sound('huh'));
    },
    draw(t, Q) {
      const X = 13.4, Y = 4.2, come = smooth(seg(t, 3.6, 5.2)), step = (a, d) => { const e = seg(t, a, a + d); return e >= 1 ? 1 : e <= 0 ? 0 : 1 - Math.exp(-e * 5) * Math.cos(e * 13); }, size = 1 + .55 * step(8.4, .9) + .65 * step(11, .9), px = lerp(-6, X, come), py = Y + Math.sin(Q.clock * 1.1) * .14 + (1 - come) * 2, R0 = 1.15 * size;
      for (let i = 0; i < 64; i++) { const a = i * 2.39996 + Q.clock * .06, d = 4.4 + (i * 3.7) % 9, go = 5.2 + (i * 1.13) % 6.4, q = smooth(seg(t, go, go + 1.3)), r = lerp(d, 0, q), an = a + q * 2.2, show = seg(t, .1 + i * .02, .7 + i * .02); if (q >= 1 || !show) continue; const ex = X + Math.cos(an) * r * 1.25, ey = Y + Math.sin(an) * r * .8; pomAt(Q, ex, ey, .3 * show * (1 - q * .3), Q.clock * .8 + i); }
      const held = seg(t, 12.6, 14.6), ride = (i, n, rr1, sp) => { const a = i / n * TAU - Q.clock * sp; return [px + Math.cos(a) * rr1 * 1.18, py + Math.sin(a) * rr1 * .86, a, Math.sin(a) > 0]; }, crew = front => CREW.forEach((k, i) => { const [x, y, a] = ride(i, 7, 3.9, .42), sx = 6.4 - i * 1.3, sy = .5 + Math.sin(Q.clock * 1.6 + i) * .2, go = smooth(seg(t, 12.7 + i * .13, 14 + i * .13)); Q.bunny(k, lerp(sx, x, go), lerp(sy, y, go) + Math.sin(go * Math.PI) * 1.2, go * (a - TAU / 4) * .0 + Math.sin(Q.clock * 1.4 + i) * .3 * (1 - go) - go * Q.clock * .5, t > 13 ? 'happy' : t > 8.4 ? 'fly' : t > 3.7 && t < 5.4 ? 'happy' : 'calm', { vx: Math.sin(Q.clock * 2 + i) * 2, vy: 2 }); });
      if (held > 0) [['sweeper', 0], ['mini', 1], ['mini', 2], ['sock', 3], ['duck', 4], ['remote', 5]].forEach(([k, i]) => { const [x, y] = ride(i, 6, 5.6, -.26), q = smooth(seg(t, 12.6 + i * .12, 14.4 + i * .12)), far = 26 + i * 2, xx = lerp(far, x, q), yy = lerp(9 - i, y, q), a = Q.clock * (.7 + i * .1); if (k === 'sock') Q.stamp(Art.sock(), xx, yy, a, .9); else if (k === 'remote') Q.stamp(Art.remote(), xx, yy, a, .9); else if (k === 'duck') Q.stamp(Art.item({ k: 'duck', w: 1, h: .86, seed: 2, hp: 1, max: 1, mat: 'rubber' }), xx, yy, a); else Q.bot(k, xx, yy, a, 'eek'); });
      if (come > 0) { Q.shine('#ffc060', px, py, R0 * 5, .32 + .12 * Math.sin(Q.clock * 2)); Q.bunny('pom', px, py, Math.sin(Q.clock * .7) * .1, t > 8.4 && t < 9 || t > 11 && t < 11.7 ? 'fly' : t % 3.1 < .16 ? 'blink' : t > 12.6 || t < 6 ? 'happy' : 'calm', { size, helm: 1, vx: (1 - come) * 8, vy: Math.sin(Q.clock * 1.1) * 3 }); } crew();
      title(Q, 'Hairy Ball', 2.6, 7.6, seg(t, 14.4, 15.1), 1.35); title(Q, 'in Space', 2.6, 6.1, seg(t, 14.8, 15.5), 1.35);
    } };

  /* 13. Every star on the far side */
  const ALL = Art.CHART.flatMap((c, n) => c.pts.map(([x, y], i) => [c.x + x * c.s, c.y + y * c.s, n, i])), LOOSE = (() => { const R = rng(5); return ALL.map(() => [-5 + R() * 32, 5.2 + R() * 4]); })();
  S[13] = { room: 4, len: 18.6, cam: t => ({ x: 0, y: 0, z: 1 - .17 * smooth(seg(t, 2.6, 4.6)) }), lines: [[.4, 'The stars were due back by midnight.'], [3.4, 'The bunnies tossed them off into the sky.'], [7.6, '“Did you remember what goes where?”'], [10.4, 'The stars rearranged themselves. Into a dick, mostly.'], [14.6, 'Astronomers took one look and went back to bed.']],
    cues(t, cue, Q) { cue(.8, 'tw', () => Q.Sound('twinkle')); for (let i = 0; i < 20; i++) cue(3.4 + i * .17, 'u' + i, () => Q.Sound('rise')); for (let i = 0; i < 7; i++) cue(3.5 + i * .5, 'h' + i, () => Q.Sound('say', CREW[i], 'hup')); cue(8.2, 'tw2', () => Q.Sound('twinkle')); cue(10.4, 'glow', () => Q.Sound('glow')); for (let i = 0; i < 7; i++) cue(11.4 + i * .42, 'c' + i, () => Q.Sound('chart', i)); cue(14.6, 'fan', () => Q.Sound('fanfare')); CREW.forEach((k, i) => cue(14.9 + i * .12, 'y' + i, () => Q.Sound('say', k, 'yay'))); },
    draw(t, Q) {
      const g = Q.g; Q.flat(); Art.CHART.forEach((c, n) => { const q = smooth(seg(t, 11.4 + n * .42, 12.6 + n * .42)); if (q <= 0) return; g.save(); g.translate(c.x, -c.y); chart(g, c, q, 0); g.restore(); });
      ALL.forEach(([x, y, n, j], i) => { const go = 3.4 + (i * 7 % ALL.length) * .042, up = smooth(seg(t, go, go + 1)), k = n, sx = 7.5 - (i % 7) * 1.25, mv = smooth(seg(t, 10.3 + (i % 9) * .06, 11.6 + (i % 9) * .06)), [lx, ly] = LOOSE[i]; if (up <= 0) return; const wx = lerp(lx, x, mv), wy = lerp(ly, y, mv) + Math.sin(mv * Math.PI) * .5, X = lerp(sx, wx, up), Y = lerp(1.2, wy, up) + Math.sin(up * Math.PI) * 1.2, tw = .75 + .25 * Math.sin(Q.clock * (2 + i % 4) + i); Q.shine('#bcd8ff', X, Y, .9, .6 * tw * up); Q.flat(); star(g, X, -Y, .2 + (i * 7 % 4) * .035, '#ffffff'); });
      CREW.forEach((k, i) => { const x = 7.5 - i * 1.25, toss = t > 3.4 && t < 7.2 ? Math.max(0, Math.sin((t - 3.4) * 7 + i * 1.1)) * .5 : 0; stand(Q, k, x, toss + (t > 14.8 ? joy(t, i, .5) : 0), t > 14.6 || t > 3.4 && t < 7.2 ? 'happy' : t > 10.4 ? 'fly' : t > 7.6 ? 'aim' : 'calm', { helm: 1 }); });
      const p = smooth(seg(t, 1.2, 3)); Q.shade(12.2, 0, 2.2 * (1 - seg(t, 3.4, 6))); for (let i = 0; i < 16; i++) { const o = 1 - seg(t, 3.4 + i * .16, 3.6 + i * .16); if (!o) continue; const w = [6, 5, 4, 1], r = i < 6 ? 0 : i < 11 ? 1 : i < 15 ? 2 : 3, c = i - [0, 6, 11, 15][r]; Q.stamp(Art.stickon(2), 12.2 + (c - (w[r] - 1) / 2) * .52, .3 + r * .42, (i * 1.7) % 1.2 - .6, .62 * o); }
      if (t > 14.4) Art.CHART.forEach((c, n) => { const q = seg(t, 14.4 + n * .1, 15 + n * .1); Q.flat(); g.globalAlpha = q; Art.txt(g, c.name, c.x, -(c.y - 1.62), .5, '#cfe2ff', { stroke: '#1b1040', sw: .1 }); g.globalAlpha = 1; });
    } };
})();
