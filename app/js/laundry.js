/* Dust-Up, The Laundry Room: the washer and the dryer, "The Streamliner". Cream and mint, round shoulders, three bands of pewter that run round the doors. The washer washes now, too.
   Designed with ChatGPT for the owner, who picked it out of six. The pictures are cut out of the painting itself: img/laundry-washer.avif, img/laundry-dryer.avif, and img/laundry-bits.avif with all that moves on one sheet (CELLS).
   It only draws. Nothing in the game touches the machines. The dryer's window is where it always was (Art.SPIN), because the secret "Ding!", Sticky and the hole to the Hairy Moon all go by it.

   From back to front: the wall, the drum, what is being washed or dried, the glass, and then the machines themselves once more, sharp, with a hole for each window and with the washing that hangs in front of them (sheet).
   The wall is painted at 46 pixels to a unit, which is fine for a wall. The machines are looked at more closely, so what covers them is painted at 92.

   Art.laundry.paint(g)    paints both into the room, standing still. art.js calls it, and paints the old machines if it says no (a picture is missing)
   Art.laundry.live(...)   everything that moves, once for every picture. main.js calls it in spin()
   Has to be loaded after diorama.js and before main.js. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, txt, canvas } = Art, K = Art.kit, { sin, cos, min, max, hypot, PI } = Math, deg = PI / 180;
  const BIT = 100, PX = 92, R = 2.45, Y = -5.9, W = 6.55, D = 15.55;      // pixels to a unit on the sheet of bits and in front; the windows: how big, how high, and the middle of each. y points down here, as in art.js
  const CELLS = { 'washer-drum': [0, 0, 490, 490], 'dryer-drum': [493, 0, 490, 490], 'water-back': [0, 493, 980, 300], 'water-front': [0, 796, 980, 300], 'washer-glass': [0, 1099, 165, 181], 'clothes-6': [168, 1099, 177, 162], 'clothes-3-washer': [348, 1099, 150, 141], 'clothes-8': [501, 1099, 62, 141], 'clothes-3': [566, 1099, 154, 133], 'clothes-7': [723, 1099, 133, 127], 'clothes-1': [859, 1099, 108, 122], 'clothes-5': [0, 1283, 129, 122], 'clothes-4': [132, 1283, 104, 114], 'streamliner-link-trim': [239, 1283, 111, 103], 'clothes-2': [353, 1283, 111, 85], 'foam-4': [467, 1283, 182, 76], 'foam-3': [652, 1283, 131, 63], 'bubble-3': [786, 1283, 57, 57], 'foam-2': [846, 1283, 91, 48], 'bubble-2': [940, 1283, 39, 39], 'foam-1': [0, 1408, 56, 35], 'bubble-1': [59, 1408, 25, 25] };
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, soft = t => { t = clamp(t); return t * t * (3 - 2 * t); }, wrap = (v, n) => ((v % n) + n) % n;

  /* ---------------- the pictures ---------------- */
  const PIC = {}, waits = ['washer', 'dryer', 'bits'].map(n => typeof Image === 'undefined' ? 0 : new Promise(ok => { const im = new Image(); im.onload = () => { if (n === 'bits') { PIC.bits = canvas(im.naturalWidth, im.naturalHeight); PIC.bits.getContext('2d').drawImage(im, 0, 0); } else PIC[n] = im; ok(1); }; im.onerror = () => ok(0); im.src = 'img/laundry-' + n + '.avif'; }));
  if (Art.diorama) Art.diorama.ready = Promise.all([Art.diorama.ready, ...waits]);
  const here = () => !!(PIC.washer && PIC.dryer && PIC.bits);
  /* one piece from the sheet, its middle at x, y; turned by a, z times as large, and squeezed by k along the direction d */
  function bit(g, n, x, y, a = 0, z = 1, al = 1, k = 0, d = 0) {
    const c = CELLS[n], w = c[2] / BIT * z, h = c[3] / BIT * z; g.save(); if (al < 1) g.globalAlpha *= al; g.translate(x, y); if (k) { g.rotate(d); g.scale(1 - k, 1 + k); g.rotate(-d); } if (a) g.rotate(a); g.drawImage(PIC.bits, c[0], c[1], c[2], c[3], -w / 2, -h / 2, w, h); g.restore();
  }

  /* ---------------- in the dryer: up along the left side with the drum, over the top, and down through the middle ---------------- */
  const UP = .58, A0 = 62 * deg, A1 = 240 * deg, B = [[1.66 * cos(A1), 1.66 * sin(A1)], [.04, -2], [.62, -.36], [1.66 * cos(A0), 1.66 * sin(A0)]];
  const DRY = [['clothes-6', 0, .94, -.4], ['clothes-1', .19, 1.06, .3], ['clothes-3', .4, .98, .1], ['clothes-4', .61, 1.04, -.2], ['clothes-5', .8, 1, .25]];      // what, when, how far out, how it lies
  function tumble(u, far) {                                             // where somebody's pants are, u of the way round: x, y, how far they have turned, how flat they are and which way
    if (u < UP) { const q = u / UP, a = A0 + (A1 - A0) * q, flop = q < .16 ? sin(q / .16 * PI) * .1 : 0; return [cos(a) * 1.66 * far, sin(a) * 1.66 * far, (A1 - A0) * q, flop, a]; }
    const q = (u - UP) / (1 - UP), p = 1 - q, c = [p * p * p, 3 * p * p * q, 3 * p * q * q, q * q * q]; return [(c[0] * B[0][0] + c[1] * B[1][0] + c[2] * B[2][0] + c[3] * B[3][0]) * far, (c[0] * B[0][1] + c[1] * B[1][1] + c[2] * B[2][1] + c[3] * B[3][1]) * far, A1 - A0 + (TAU - A1 + A0) * q, sin(q * PI) * -.05, PI / 2];
  }
  function dryer(g, turn) {                                             // turn: how far the drum has gone round, in radians
    bit(g, 'dryer-drum', D, Y, turn);
    for (const [n, at, far, lie] of DRY) { const [x, y, a, k, d] = tumble(wrap(turn / TAU + at, 1), far); bit(g, n, D + x, Y + y, a + lie + sin(turn * .37 + at * 9) * .22, 1, 1, k, d); }
  }

  /* ---------------- in the washer: a few turns one way, a few the other, and the water always a little late ---------------- */
  const WAVE = 4.9, TOP = -.133, crest = x => TOP + .08 + .39 * (1 - cos(x / WAVE * TAU));      // the top of the water, down from the middle of the window
  const WET = [['clothes-8', -.2, 1.86, 1.35, 2.7, .1], ['clothes-7', 1.16, 1.18, -.45, 1.9, .1], ['clothes-3-washer', -1.05, 1.22, .1, 0, .12], ['clothes-2', .42, 1.5, .1, 4.1, .16]];      // what, where it likes to be, how it lies, when, how far it strays from the rest
  const FOAM = [[-2.1, 'bubble-3', .9], [-1.75, 'bubble-1', .9], [-1.42, 'foam-2', .9], [-.8, 'bubble-3', 1.05], [-.38, 'bubble-2', .8], [.02, 'bubble-1', .8], [.34, 'foam-1', 1], [.8, 'bubble-3', .75], [1.18, 'bubble-2', .9], [1.52, 'foam-3', .72], [2.1, 'bubble-2', 1]];
  function washer(g, t) {
    const way = sin(t * TAU / 11), slosh = sin(t * TAU / 2.7), slide = 1.2 * sin(t * TAU / 11 - .6) + .3 * slosh + .16 * t, lift = .1 * sin(t * TAU / 2.7 + 1.1), tip = -.055 * cos(t * TAU / 11 - .3) + .02 * slosh;
    const h = x => crest(x - slide) + lift; bit(g, 'washer-drum', W, Y, 5.4 * way);
    const strip = (n, s, up = 0) => { const c = CELLS[n]; g.drawImage(PIC.bits, c[0], c[1], c[2], c[3], -R - .1 - wrap(-R - .1 - s, WAVE), TOP + lift - up, c[2] / BIT, c[3] / BIT); };
    g.save(); g.translate(W, Y); g.rotate(tip); g.globalAlpha = .5; strip('water-back', slide * .55 + 2 + .3 * sin(t * .9), .16); g.globalAlpha = 1; strip('water-back', slide + .13 * sin(t * 1.3));      // another wave farther back, and the water itself, which may not lag more than its crest is thick
    for (const [n, bx, by, lie, p, go] of WET) { let x = bx + .26 * sin(t * TAU / 5.4) + .22 * way + go * sin(t * TAU / 3.7 + p), y = max(by + .16 * sin(t * TAU / 2.7 + p), h(x) + .52); const r = hypot(x, y); if (r > 1.86) { x *= 1.86 / r; y *= 1.86 / r; } bit(g, n, x, y, lie + .3 * sin(t * TAU / 4.3 + p * 2) + .3 * way); }
    for (let i = 0; i < 6; i++) { const q = wrap(t / (2.6 + i * .35) + i * .37, 1), x = -1.5 + i * .62 + .1 * sin(t * 3 + i), y0 = 2.1 - .16 * x * x, y = y0 + (h(x) - y0) * q; bit(g, i % 3 ? 'bubble-1' : 'bubble-2', x, y, 0, .4 + .35 * q, .85 * min(1, q * 6, (1 - q) * 9)); }      // on their way up
    strip('water-front', slide);
    FOAM.forEach(([at, n, z], i) => { const L = 5 + i * 1.3 % 3.7, q = wrap(t / L + i * .29, 1), x = at + .34 * sin(t * TAU / 5.4 + i) + .2 * way; bit(g, n, x, h(x) - .02 - CELLS[n][3] / BIT * z * .22 + .03 * sin(t * 3.1 + i * 2), 0, z * soft(q * 9) * (1 + .1 * q), 1 - soft((q - .955) / .045)); });      // each grows, floats along and pops
    for (let i = 0; i < 3; i++) { const q = wrap(t / (4.4 + i) + i * .41, 1), x = -1.1 + i * 1.05 + .16 * sin(t * 1.7 + i * 2); bit(g, i === 1 ? 'bubble-2' : 'bubble-1', x, h(x) - .1 - 1.15 * q, 0, .7 + .3 * q, .9 * min(1, q * 5, (1 - q) * 5)); }      // and a few that get away
    g.restore();
  }

  /* ---------------- the machines ---------------- */
  const BODY = [['washer', 2.28, W, 'WASH'], ['dryer', 11.28, D, 'DRY 40']], BW = 786 / PX, BH = 1086 / PX, T = -13.2, sign = x => [x + 874 / 150, T + 513 / 150];
  const glass = (g, x) => bit(g, 'washer-glass', x - 1.065, Y - 1.125);
  function paint(g) {
    if (!here()) return false; g.save();
    for (const [, x] of BODY) { g.fillStyle = 'rgba(30,30,96,.3)'; g.beginPath(); g.ellipse(x + BW / 2 + .3, -1.36, BW * .53, .26, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(30,34,104,.1)'; for (const q of [.1, .22, .34]) { g.beginPath(); g.roundRect(x + .36 + q, T + 1 + q, BW - .7, BH - 1.4, 2); g.fill(); } }
    bit(g, 'streamliner-link-trim', 2.28 + 1315.5 / 150, T + 1350.5 / 150);
    for (const [n, x, m, name] of BODY) {
      g.save(); g.beginPath(); g.arc(m, Y, R + .1, 0, TAU); g.clip(); if (n === 'washer') washer(g, 1.4); else dryer(g, .6); glass(g, m); g.restore();
      g.drawImage(PIC[n], x, T, BW, BH); txt(g, name, ...sign(x), .5, '#9ff0ff', { max: 1.72 });
    }
    g.restore(); return true;
  }
  /* what stands in front of the windows: the same corner of the room once more, twice as sharp, and only where the machines are */
  const X0 = 2.28, X1 = 11.28 + BW, room0 = Art.room;
  function sheet() {
    const c = canvas(Math.ceil((X1 - X0) * PX), 1086), g = c.getContext('2d'), m = canvas(c.width, c.height), q = m.getContext('2d'), on = x => x.setTransform(PX, 0, 0, PX, -X0 * PX, -T * PX);
    on(g); K.rooms[3](g, PX); K.grain(c, .13, 8);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const f = Art.diorama && Art.diorama.pattern && Art.diorama.pattern(g, 'felt', 1.5); if (f) { g.globalAlpha = .1; g.fillStyle = f; g.fillRect(0, 0, c.width, c.height); g.globalAlpha = 1; }      // the finish every wall gets in diorama.js, lighter and finer
    on(g); const v = g.createRadialGradient(12, -7.8, 7.6, 12, -7, 27.28); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(.76, 'rgba(26,10,36,.06)'); v.addColorStop(1, 'rgba(24,8,34,.28)'); g.fillStyle = v; g.fillRect(X0, T, X1 - X0, BH); g.restore();
    on(q); for (const [n, x] of BODY) q.drawImage(PIC[n], x, T, BW, BH); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(m, 0, 0); g.restore(); m.width = m.height = 0; return c;
  }
  Art.room = function (i) { const c = room0.call(Art, i); if (i === 3 && here()) c.front = sheet(); return c; };      // it goes when the wall goes

  /* ---------------- all that moves ----------------
     g the pen, flat puts it into world units, wall the painted room, clock in seconds, boost how fast the dryer goes, who somebody stuck in there (a story), eyes(D, y up) whoever is looking out */
  let turn = .6, pace = 1, was = null;
  function live(g, flat, wall, clock, boost = 1, who, eyes) {
    const dt = was === null || clock < was ? 0 : min(.5, clock - was), ding = boost > 2; was = clock; pace += (boost - pace) * min(1, dt * 9); turn += dt * 2.6 * pace;
    flat(); g.save(); g.beginPath(); g.rect(W - R - .1, Y - R - .1, 2 * R + .2, 2 * R + .2); g.rect(D - R - .1, Y - R - .1, 2 * R + .2, 2 * R + .2); g.clip(); washer(g, clock); glass(g, W); dryer(g, turn); g.restore();
    if (who) who(D + cos(turn + .8) * 1.12, -Y - sin(turn + .8) * 1.08, -turn * 1.2); else if (eyes) eyes();
    flat(); glass(g, D); if (wall && wall.front) g.drawImage(wall.front, X0, T, wall.front.width / PX, wall.front.height / PX);
    for (const [n, x] of BODY) { const [sx, sy] = sign(x), a = n === 'dryer' && ding ? .3 + .3 * sin(clock * 26) : .05 + .05 * sin(clock * 2.4 + x); g.fillStyle = `rgba(159,240,255,${a.toFixed(3)})`; g.beginPath(); g.roundRect(sx - 1.04, sy - .35, 2.08, .7, .3); g.fill(); }      // the little signs glow, and the dryer's blinks when it goes "Ding!"
  }
  Art.laundry = { paint, live, get ok() { return here(); }, get turn() { return turn; }, tumble, crest, ready: Promise.all(waits), CELLS };
})();
