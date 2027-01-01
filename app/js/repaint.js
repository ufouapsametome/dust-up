/* Dust-Up, fifty things painted anew (10.7): seven backdrops, and the planks, crates, boats, buttons, carpets and so on that stand in front of them. Painted in ChatGPT for the owner, tried out in a chat of its own, and laid over the old pieces here.
   It only draws. No level, shape, weight or rule knows about it. Loaded after all the other art and right before main.js.

   Every picture is laid over the piece it belongs to by putting itself round the old painter (over, item, back). If a picture is not there, the old painter does what it always did: that is why the old ones are all still in their files.
   make() in art.js still tints them for the place and turns them gray in The Skin Flick, and cracks and dents still go on top.

   All boxes are [x0, y0, x1, y1] in pixels of the paintings at full size ("Originals/Repainted things"). What the game loads is far smaller and has its empty edges cut off; AT says for each picture where its corner was and what share of its size is left.
   tools/slim/repaint.py makes the pictures and writes that line. */
(function () {
  'use strict';
  const Art = window.Art; if (!Art || typeof Image === 'undefined') return;
  const K = Art.kit, P = K.paint, Q = K.props, { txt, lin, canvas, rng } = Art, make = K.make, { min, max, round, abs, hypot, atan2, sin, PI } = Math, LAND = Art.big.LAND, BITS = Art.big.BITS;
  const AT = {'01-launcher': [236, 67, 0.41935, 0.4197], '02-plank': [73, 123, 0.41973, 0.42031], '03-crate': [47, 43, 0.32017, 0.32006], '04-dynamite': [219, 57, 0.12992, 0.13022], '05-red-button': [50, 37, 0.29009, 0.28996], '06-trapdoor': [62, 80, 0.2601, 0.25956], '07-sliding-gate': [58, 155, 0.41972, 0.42007], '08-signboard': [41, 160, 0.49966, 0.49917], '09-hanging-basket': [0, 0, 0.30019, 0.3], '10-shallow-tin': [63, 44, 0.34965, 0.35043], '11-upholstery': [0, 0, 0.27018, 0.27018], '11-upholstery-trim': [0, 0, 0.34, 0.34167], '12-sugar-cube': [52, 24, 0.30028, 0.29935], '13-soap': [58, 185, 0.29014, 0.29013], '15-lint-rock': [67, 55, 0.48003, 0.47979], '16-gravity-lever': [162, 72, 0.14975, 0.14951], '17-marble-planets': [56, 56, 0.67978, 0.67978], '18-radio-dish': [64, 104, 0.30029, 0.3001], '21-faucet': [42, 41, 0.23993, 0.23945], '22-toy-boat': [147, 57, 0.49967, 0.5003], '23-raft': [61, 115, 0.29986, 0.29975], '24-bathwater': [0, 0, 0.41995, 0.42052], '24-bathwater-surface': [0, 0, 0.5, 0.5], '26-skyscraper': [244, 54, 0.51969, 0.51967], '27-doomed-car': [334, 86, 0.19965, 0.2], '28-sandstone': [194, 54, 0.54989, 0.55037], '28-sandstone-texture': [0, 0, 0.30013, 0.30013], '29-pause-button': [74, 74, 0.16986, 0.16995], '30-rain-cloud': [46, 250, 0.29009, 0.29067], '31-log-post': [170, 74, 0.41984, 0.42011], '32-apple-core': [82, 118, 0.16017, 0.15982], '33-outhouse': [55, 220, 0.2, 0.19985], '35-ice-block': [74, 318, 0.3, 0.29965], '36-magnet-switch': [74, 74, 0.16986, 0.16995], '37-copper-coil': [94, 115, 0.1402, 0.14006], '38-fridge-steel': [0, 0, 0.1901, 0.1901], '38-fridge-steel-trim': [0, 0, 0.3, 0.29861], '39-bean-gas': [444, 85, 0.35049, 0.35006], '40-acid-pool': [0, 0, 0.45, 0.45], '41-x-ray-gate': [128, 82, 0.30035, 0.30012], '42-scoop-wheel': [93, 137, 0.30031, 0.29994], '43-hover-lift': [114, 238, 0.2301, 0.2291], '44-armored-glass': [82, 165, 0.30012, 0.2998], '47-shag-carpet': [112, 92, 0.27022, 0.27036], '48-bounce-pad': [112, 257, 0.26023, 0.25965], '49-rolled-rug': [82, 82, 0.15003, 0.14985], '50-hair-ball': [83, 88, 0.2, 0.19988]};

  /* ---------------- the pictures ---------------- */
  const ROOMS = { 4: '14-bg-moon', 10: '19-bg-reef', 11: '20-bg-deep-end', 14: '25-bg-movie-city', 22: '34-bg-freezer', 34: '45-bg-canyon', 35: '46-bg-wet-bar' };          // by the number of the painter in K.rooms
  const M = {}, waits = [...Object.keys(AT), ...Object.values(ROOMS)].map(n => new Promise(ok => { const im = new Image(); im.onload = () => { M[n] = im; ok(1); }; im.onerror = () => ok(0); im.src = 'img/repaint/' + n + '.avif'; }));
  if (Art.diorama) Art.diorama.ready = Promise.all([Art.diorama.ready, ...waits]);

  /* ---------------- laying them down ---------------- */
  /* a part of a painting, drawn into a box given in units */
  const cut = (g, n, x0, y0, x1, y1, x, y, w, h) => { const [ox, oy, kx, ky] = AT[n]; g.imageSmoothingQuality = 'high'; g.drawImage(M[n], (x0 - ox) * kx, (y0 - oy) * ky, (x1 - x0) * kx, (y1 - y0) * ky, x, y, w, h); };
  const full = (g, n, b, w, h) => cut(g, n, ...b, -w / 2, -h / 2, w, h);
  /* long pieces. dir: which way they run; caps: the two ends, which stay as they are; unit: [where it begins, how long it is], what is repeated in between, always a whole number of times; keep: what has to stay in the middle. Without a unit the middle is cropped or stretched, and laid end to end with its own mirror image (always an odd number of times, so that both ends fit) if that is not enough; plain: stretching never shows */
  const PIECES = {
    '02-plank': { honey: { box: [82, 132, 1453, 267], dir: 'x', caps: [130, 130] }, brown: { box: [82, 444, 1453, 580], dir: 'x', caps: [130, 130] }, red: { box: [82, 757, 1454, 892], dir: 'x', caps: [130, 130] } },
    '06-trapdoor': { red: { box: [71, 88, 1465, 223], dir: 'x', caps: [135, 218], unit: [135, 208] }, blue: { box: [72, 326, 1466, 461], dir: 'x', caps: [135, 218], unit: [135, 208] }, amber: { box: [72, 562, 1466, 697], dir: 'x', caps: [135, 218], unit: [135, 208] }, black: { box: [72, 800, 1466, 935], dir: 'x', caps: [135, 218], unit: [135, 208] } },
    '07-sliding-gate': { upright: { box: [67, 163, 213, 1372], dir: 'y', caps: [76, 100], unit: [76, 129] }, flat: { box: [261, 695, 1468, 841], dir: 'x', caps: [60, 192], unit: [60, 191] } },
    '15-lint-rock': { slab: { box: [76, 573, 1461, 747], dir: 'x', caps: [90, 90] } },
    '22-toy-boat': { yellow: { box: [158, 66, 1642, 351], dir: 'x', caps: [326, 383], unit: [326, 155] }, teal: { box: [158, 412, 1642, 698], dir: 'x', caps: [326, 383], unit: [326, 155] }, purple: { box: [158, 754, 1642, 1046], dir: 'x', caps: [326, 383], unit: [326, 155] }, blue: { box: [158, 1100, 1642, 1388], dir: 'x', caps: [326, 383], unit: [326, 155] }, red: { box: [158, 1446, 1642, 1731], dir: 'x', caps: [326, 383], unit: [326, 155] } },
    '23-raft': { rubber: { box: [69, 123, 1467, 350], dir: 'x', caps: [265, 262], keep: [635, 765] }, string: { box: [69, 674, 1467, 900], dir: 'x', caps: [265, 262], keep: [635, 765] } },
    '26-skyscraper': { low: { box: [253, 782, 547, 1139], dir: 'y', caps: [103, 94], unit: [103, 80], count: 2 }, middle: { box: [759, 423, 1041, 1138], dir: 'y', caps: [108, 47], unit: [108, 80], count: 7 }, tower: { box: [1295, 63, 1505, 1135], dir: 'y', caps: [116, 76], unit: [116, 80], count: 11 } },
    '31-log-post': { stubby: { box: [179, 983, 531, 1517], dir: 'y', caps: [190, 170] }, normal: { box: [623, 695, 977, 1517], dir: 'y', caps: [190, 170] }, tall: { box: [1067, 83, 1421, 1517], dir: 'y', caps: [190, 170] } },
    '41-x-ray-gate': { frame: { box: [136, 91, 465, 1710], dir: 'y', caps: [265, 75] } },
    '43-hover-lift': { deck: { box: [122, 247, 2278, 485], dir: 'x', caps: [560, 672], unit: [560, 462] } },
    '44-armored-glass': { upright: { box: [90, 173, 193, 1628], dir: 'y', caps: [97, 97], plain: 1 }, flat: { box: [255, 849, 1710, 952], dir: 'x', caps: [97, 97], plain: 1 } },
    '48-bounce-pad': { pad: { box: [121, 266, 2278, 533], dir: 'x', caps: [302, 302], unit: [1080, 255] } }
  };
  const piece = (g, n, name, w, h, o = {}) => {
    const q = PIECES[n][name], [x0, y0, x1, y1] = q.box, up = q.dir === 'y', top = o.top || 0, T = up ? w : h + top, s = T / (up ? x1 - x0 : y1 - y0), L = (up ? h : w) / s, W = up ? y1 - y0 : x1 - x0, [a, b] = q.caps, A = a * (o.k || 1), B = b * (o.k || 1);          // s: units to a pixel; L: how long the whole thing is, in pixels; top: how far it stands out above its box
    const put = (m, e, at, len, back) => { if (back) { g.save(); const c = (-L / 2 + at + len / 2) * s; up ? g.translate(0, 2 * c) : g.translate(2 * c, 0); up ? g.scale(1, -1) : g.scale(-1, 1); } up ? cut(g, n, x0, y0 + m, x1, y0 + e, -w / 2, -h / 2 + at * s, w, len * s) : cut(g, n, x0 + m, y0, x0 + e, y1, -w / 2 + at * s, -h / 2 - top, len * s, T); if (back) g.restore(); };
    const gap = L - A - B, z = .6, run = (m, e, at, len) => { const l = e - m, k = q.plain || len < l * 1.9 ? 1 : 2 * Math.ceil((len / l / 1.3 - 1) / 2) + 1; for (let i = 0; i < k; i++) put(m, len < l && !q.plain ? m + len : e, at + len * i / k, len / k + z, i % 2); }; let k = min(1, L / (A + B));
    if (gap > 0) {
      if (q.unit) { const [m, u] = q.unit, c = q.count || 1, t = round(gap / u); for (let i = 0; i < t; i++) put(m + u * (i % c), m + u * (i % c) + u, A + gap * i / t, gap / t + z); if (!t) k = L / (A + B); }
      else if (q.keep) { const [m, e] = q.keep, t = (gap - (e - m)) / 2; if (t > 0) { put(a, m, A, t + z); put(m, e, A + t, e - m); put(e, W - b, A + t + e - m, t + z); } else put(a, m, A, gap + z); }
      else run(a, W - b, A, gap);
    }
    put(0, a, 0, A * k); const F = !q.unit && !q.keep && !q.plain && gap > 0 && gap < W - a - b ? min(70, gap * .6) : 0; if (!F) return put(W - b, W, L - B * k, B * k);
    const on = g, c = canvas(on.canvas.width, on.canvas.height), o2 = c.getContext('2d'), t = on.getTransform(); o2.setTransform(t); g = o2; put(W - b - F, W, L - B - F, B + F); const u0 = (-L / 2 + L - B - F) * s, u1 = u0 + F * s; o2.globalCompositeOperation = 'destination-in'; o2.fillStyle = up ? lin(o2, 0, u0, 0, u1, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)') : lin(o2, u0, 0, u1, 0, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)'); o2.fillRect(-60, -60, 120, 120);
    on.save(); on.setTransform(1, 0, 0, 1, 0, 0); on.drawImage(c, 0, 0); on.restore();          // where part of the middle was left out, the far end is faded in over it, so that no joint shows
  };
  /* a board or a box with a frame round it: corners c pixels wide stay as they are, whatever shape the whole thing has. s: units to a pixel */
  const framed = (g, n, [x0, y0, x1, y1], c, x, y, w, h, s) => {
    const C = c * s, U = [x0, x0 + c, x1 - c, x1], V = [y0, y0 + c, y1 - c, y1], X = [x, x + C, x + w - C, x + w], Y = [y, y + C, y + h - C, y + h], e = .012;
    for (const j of [1, 0, 2]) for (const i of [1, 0, 2]) { const r = i < 2 ? e : 0, l = i === 2 ? e : 0, d = j < 2 ? e : 0, t = j === 2 ? e : 0, kx = (U[i + 1] - U[i]) / (X[i + 1] - X[i]), ky = (V[j + 1] - V[j]) / (Y[j + 1] - Y[j]); cut(g, n, U[i] - l * kx, V[j] - t * ky, U[i + 1] + r * kx, V[j + 1] + d * ky, X[i] - l, Y[j] - t, X[i + 1] - X[i] + l + r, Y[j + 1] - Y[j] + t + d); }
  };
  const pick = (r, a) => a[Math.floor((r ? r() : .3) * a.length) % a.length], lies = (g, w, h, f) => { g.save(); if (h > w) { g.rotate(-PI / 2); [w, h] = [h, w]; } f(w, h); g.restore(); };
  const over = (n, on, key, f) => { const old = on[key]; if (old) on[key] = (g, w, h, r, o) => M[n] ? f(g, w, h, r, o, old) : old(g, w, h, r, o); }, two = (n, on, key, up, down, s = 1) => over(n, on, key, (g, w, h, r, o) => full(g, n, o && o.down ? down : up, w * s, h * s));
  /* the lodge in the evening: what stands in it gets the colors of the evening, as pal() in shag_art.js gives them to everything else there */
  const evening = g => { if (!Art.lodge2) return; const c = g.canvas, q = canvas(c.width, c.height), t = g.getTransform(); q.getContext('2d').drawImage(c, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#dcb8ac'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(q, 0, 0); g.globalCompositeOperation = 'source-over'; g.setTransform(t); };

  /* ---------------- blocks ---------------- */
  over('02-plank', P, 'plank', (g, w, h, r) => piece(g, '02-plank', pick(r, ['honey', 'brown', 'red']), w, h));
  over('03-crate', P, 'crate', (g, w, h, r) => { framed(g, '03-crate', pick(r, [[59, 53, 673, 664], [781, 53, 1396, 664], [1506, 53, 2116, 664]]), 88, -w / 2, -h / 2, w, h, min(w, h, 1.3) / 612); if (w > .95 && r() < .7) txt(g, pick(r, ['THIS END UP YOURS', 'FRAGILE EGO', 'NOT A SEX TOY', 'DUST', 'USED']), 0, h * .1, .17, 'rgba(110,30,30,.75)', { max: w * .62, rot: -.08 }); });
  over('04-dynamite', P, 'tnt', (g, w, h) => { cut(g, '04-dynamite', 227, 65, 1304, 1485, -w / 2, -h / 2 - .15, w, h + .15); txt(g, 'BANG', 0, -.05, .2, '#b8202a', { max: w * .86 }); });
  over('10-shallow-tin', P, 'tin', (g, w, h, r) => { framed(g, '10-shallow-tin', pick(r, [[72, 699, 1465, 972], [72, 375, 1464, 648], [72, 53, 1465, 325]]), 96, -w / 2, -h / 2, w, h, min(h / 272, w / 480)); txt(g, 'VERY SMALL CONDOMS', 0, h * .1, h * .42, '#fff6df', { max: w * .74 }); });
  over('12-sugar-cube', P, 'sugar', (g, w, h, r) => { const q = r(); full(g, '12-sugar-cube', q < .125 ? [1036, 60, 1476, 477] : q < .35 ? [550, 32, 990, 477] : [60, 32, 504, 477], w, h); });          // mostly the whole one, now and then one with a corner off, seldom a stained one: otherwise a wall looks dirty
  const SOAP = [[68, 194, 740, 460], [796, 194, 1469, 460], [68, 636, 740, 902], [796, 636, 1469, 902], [432, 1077, 1105, 1341]];
  over('13-soap', P, 'soap', (g, w, h, r) => lies(g, w, h, (w, h) => { full(g, '13-soap', pick(r, SOAP), w, h); txt(g, 'LUBE', .013, .02, h * .45, 'rgba(255,255,255,.7)', { max: w * .6 }); txt(g, 'LUBE', 0, 0, h * .45, 'rgba(70,30,80,.6)', { max: w * .6 }); }));
  over('15-lint-rock', P, 'rock', (g, w, h) => { g.save(); if (h > w * 1.4) { g.rotate(-PI / 2); [w, h] = [h, w]; } cut(g, '15-lint-rock', 459, 64, 1077, 524, -w * .53, -h * .54, w * 1.06, h * 1.08); g.restore(); });
  over('15-lint-rock', P, 'slab', (g, w, h) => lies(g, w, h, (w, h) => piece(g, '15-lint-rock', 'slab', w, h + .04)));
  over('15-lint-rock', P, 'boulder', (g, w) => cut(g, '15-lint-rock', 109, 792, 723, 1404, -w * .52, -w * .52, w * 1.04, w * 1.04));
  over('22-toy-boat', P, 'hull', (g, w, h, r) => { const c = pick(r, ['yellow', 'teal', 'purple', 'blue', 'red']); piece(g, '22-toy-boat', c, w, h, { top: h * 52 / 234, k: .18 * w / h }); if (w > 3.2) txt(g, pick(r, Art.SHIPS), 0, h * .06, min(.34, h * .4), c === 'yellow' ? '#7a2f4a' : '#fff0c8', { max: w * .5 }); });          // the posts at bow and stern stand above the deck
  over('23-raft', P, 'raft', (g, w, h, r) => piece(g, '23-raft', pick(r, ['rubber', 'string']), w, h));
  over('26-skyscraper', P, 'tower', (g, w, h) => piece(g, '26-skyscraper', h / w < 1.8 ? 'low' : h / w < 3.6 ? 'middle' : 'tower', w, h));
  over('27-doomed-car', P, 'car', (g, w, h, r) => full(g, '27-doomed-car', pick(r, [[343, 95, 1457, 576], [344, 660, 1457, 1141], [344, 1223, 1457, 1706]]), w, h));
  over('31-log-post', P, 'log', (g, w, h) => h / w < 1.9 ? full(g, '31-log-post', PIECES['31-log-post'].stubby.box, w, h) : piece(g, '31-log-post', h / w < 3 ? 'normal' : 'tall', w, h));
  over('32-apple-core', P, 'core', (g, w, h, r) => { g.save(); if (w > h) { g.rotate(PI / 2); [w, h] = [h, w]; } full(g, '32-apple-core', pick(r, [[91, 126, 709, 1473], [892, 126, 1509, 1473]]), w, h * 1.03); g.restore(); });
  over('35-ice-block', P, 'ice', (g, w, h) => full(g, '35-ice-block', w / h > 1.2 ? [603, 373, 1241, 828] : w / h < .85 ? [1313, 328, 1675, 873] : [83, 373, 536, 827], w, h));
  over('37-copper-coil', P, 'coil', (g, w, h) => full(g, '37-copper-coil', [103, 123, 1697, 1078], w, h));
  over('43-hover-lift', P, 'pad7', (g, w, h, r, o, old) => {          // what stands on it, a pole with a second plate, is the old painter's; the lift itself comes on top
    if ((((o && (o.spec || o)) || {}).pad || {}).pole) { g.save(); g.beginPath(); g.rect(-50, -50, 100, 50 - h / 2 + .02); g.clip(); old(g, w, h, r, o); g.restore(); } for (const x of [-.3, .3]) cut(g, '43-hover-lift', 425, 470, 700, 552, w * x - h * .58, h / 2 - .05, h * 1.16, h * .345); piece(g, '43-hover-lift', 'deck', w, h);
  });
  over('48-bounce-pad', P, 'quilt5', (g, w, h) => { piece(g, '48-bounce-pad', 'pad', w, h * 1.06); evening(g); });

  /* ---------------- things to hit, two states each ---------------- */
  two('05-red-button', Q, 'plunger', [59, 45, 832, 834], [931, 45, 1705, 834]);
  two('16-gravity-lever', Q, 'switch', [170, 80, 870, 880], [1050, 80, 1750, 880]);
  two('21-faucet', Q, 'faucet', [50, 49, 909, 909], [1010, 49, 1871, 910], 1.3);          // a third bigger than the old cross, or the handle on its tile gets too small. What has to be hit is as big as it always was
  two('29-pause-button', Q, 'pause', [83, 83, 877, 878], [1042, 83, 1837, 878]);
  two('30-rain-cloud', Q, 'cloud', [54, 258, 905, 703], [1015, 258, 1865, 703]);
  two('36-magnet-switch', Q, 'poles', [83, 83, 877, 877], [1042, 83, 1837, 877]);

  /* ---------------- fixed things ---------------- */
  over('06-trapdoor', Q, 'trap', (g, w, h) => piece(g, '06-trapdoor', 'black', w, h));
  over('07-sliding-gate', Q, 'slider', (g, w, h) => piece(g, '07-sliding-gate', h > w ? 'upright' : 'flat', w, h));
  over('08-signboard', Q, 'placard', (g, w, h, r, o) => {
    const q = o.spec || o, t = [].concat(q.t), b = q.b || h, y0 = -h / 2; if (b < h) cut(g, '08-signboard', 382, 505, 418, 757, -.1, y0 + b * .96, .2, h - b * .96); framed(g, '08-signboard', [791, 169, 1485, 513], 64, -w / 2, y0, w, b, min(b / 344, w / 500, 1.25 / 344));
    t.forEach((s, i) => txt(g, s, 0, y0 + b * (i + .5 + (t.length > 1 ? (i ? -.08 : .1) : .02)) / t.length, b * (t.length > 1 ? .36 : .52), i ? '#4a2418' : '#b8202a', { max: w * .8 }));
  });
  over('28-sandstone', Q, 'mesa', (g, w, h, r, o, old) => {
    if (w < h * 2) return full(g, '28-sandstone', h / w > 1.7 ? [1162, 62, 1518, 1138] : [203, 504, 837, 1138], w, h); if (!M['28-sandstone-texture']) return old(g, w, h, r, o);
    const q = min(.24, h * .3), p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, [q, q, .05, .05]); g.save(); g.clip(p); for (let x = -w / 2; x < w / 2; x += 4.5) cut(g, '28-sandstone-texture', 0, 210, 1536, 210 + h / 4.5 * 1536, x, -h / 2, 4.51, h); g.fillStyle = 'rgba(120,30,40,.25)'; g.fillRect(w / 2 - .5, -h, w, h * 2); g.fillStyle = 'rgba(255,240,200,.35)'; g.fillRect(-w, -h / 2, w * 2, .12); g.restore(); g.lineWidth = .09; g.lineJoin = 'round'; g.strokeStyle = '#4a1030'; g.stroke(p);          // a ledge: far wider than it is high, and no grass on it
  });
  over('40-acid-pool', Q, 'vat', (g, w, h, r, o, old) => { if ((o.spec || o).look === 'shred') return old(g, w, h, r, o); const s = max(h, .6) / 300, L = 1800 * s; for (let x = -w / 2; x < w / 2; x += L) { const d = min(L, w / 2 - x); cut(g, '40-acid-pool', 0, 150, d / s, 150 + h / s, x, -h / 2, d + .01, h); } });
  over('41-x-ray-gate', Q, 'xgate', (g, w, h) => { const W = w * 1.35, s = W / 329, y = -h / 2 - .1; cut(g, '41-x-ray-gate', 813, 346, 988, 1663, -W * .3, -h / 2 + .3, W * .6, h - .4); piece(g, '41-x-ray-gate', 'frame', W, h + .2); txt(g, 'X-RAY', 0, y + 170 * s, 80 * s, '#fffbe0', { max: 250 * s }); });
  over('39-bean-gas', Q, 'gasvent', (g, w, h) => full(g, '39-bean-gas', [453, 1602, 1347, 1710], w + .12, h));
  over('44-armored-glass', Q, 'booth7', (g, w, h) => piece(g, '44-armored-glass', h > w ? 'upright' : 'flat', w, h));
  /* shag: rust-colored, or gold where it is tame and nobody gets charged on it, as it always was. Once whole, and its lower half once more in front, so that whoever rubs along it is in it and not on it (fringe in shag_art.js) */
  const shag = (g, w, h, o, up) => { const s = h * 1.25 / 214, L = 2160 * s, [a, b] = (o.spec || o).tame ? [484, 698] : [101, 315], t = h * 1.25 * up, off = ((o.seed || 0) * 137 % 5) / 5 * L, q = new Path2D(); q.roundRect(-w / 2, h / 2 - h * 1.25, w, h * 1.25, [h * .55, h * .55, 0, 0]); g.save(); g.clip(q); for (let x = -w / 2 - off; x < w / 2; x += L) { const u = max(x, -w / 2), e = min(x + L, w / 2); if (e > u) cut(g, '47-shag-carpet', 120 + (u - x) / s, b - (b - a) * up, 120 + (e - x) / s, b, u, h / 2 - t, e - u + .006, t); } g.restore(); };
  over('47-shag-carpet', Q, 'shag5', (g, w, h, r, o) => { shag(g, w, h, o, 1); evening(g); });
  const fringe = o => !M['47-shag-carpet'] ? null : make('fringeR' + o.w.toFixed(2) + ((o.spec || o).tame ? 't' : '') + (o.seed || 0) + (Art.lodge2 ? 'n' : ''), o.w, o.h, g => { shag(g, o.w, o.h, o, .62); evening(g); g.globalCompositeOperation = 'destination-in'; const y = o.h / 2 - o.h * 1.25 * .62; g.fillStyle = lin(g, 0, y, 0, y + o.h * .3, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)'); g.fillRect(-o.w, y - 1, o.w * 2, o.h * 2 + 1); g.globalCompositeOperation = 'source-over'; }, .12, 96);

  /* ---------------- solid ground: a cloth or a plate in the shape of the block, something along whatever faces up, and then the outline and what is painted on it as before ---------------- */
  const SOIL = { quilt: ['11-upholstery', 4, '#5a1a3c', ['11-upholstery-trim', 72, 14, 1528, 107]], mesa: ['28-sandstone-texture', 4.5, '#4a1030', 0], door: ['38-fridge-steel', 2.6, '#4a566c', ['38-fridge-steel-trim', 0, 15, 1920, 129]], moon: ['15-lint-rock', 2.4, '#4a3a6c', 0] };
  const tiles = (g, n, u, w, h) => { const b = n === '15-lint-rock' ? [816, 794, 1424, 1402] : [0, 0, 1536, 1536]; for (let x = -Math.ceil(w / 2 / u) * u; x < w / 2; x += u) for (let y = -Math.ceil(h / 2 / u) * u; y < h / 2; y += u) cut(g, n, ...b, x, y, u + .012, u + .012); };
  { const old = Q.land; Q.land = (g, w, h, r, o) => {
    const q = o.spec || o, t = SOIL[q.look]; if (!t || !M[t[0]]) return old(g, w, h, r, o); const [n, u, line, trim] = t, L = LAND[q.look], flip = A => A.map(([x, y]) => [x, -y]), V = flip(q.pts), caves = (q.holes || []).map(flip), path = (p, A) => { A.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p; };
    if (q.back) for (const B of q.back) Art.depths(g, flip(B), L, r); const p = path(new Path2D(), V); for (const H of caves) { path(p, H); g.fillStyle = Art.alpha(L[4], .62); g.fill(path(new Path2D(), H)); }
    g.save(); g.clip(p, 'evenodd'); tiles(g, n, u, w, h); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, 'rgba(255,255,255,.06)', 'rgba(255,255,255,0)', Art.alpha(L[4], .22)); g.fillRect(-w / 2 - 1, -h / 2 - 1, w + 2, h + 2);
    for (const [d, c] of [[.1, 'rgba(255,255,255,.26)'], [-.1, 'rgba(50,40,70,.3)']]) { g.save(); g.translate(d, d); g.lineWidth = .22; g.strokeStyle = c; g.stroke(p); g.restore(); }
    for (const [A, side] of [[V, 1], ...caves.map(H => [H, -1])]) { const k = Art.big.area(A) * side; A.forEach(([ax, ay], i) => {
      const [bx, by] = A[(i + 1) % A.length], up = k > 0 ? bx > ax : bx < ax; if (!up || abs(atan2(by - ay, abs(bx - ax))) > 1 || ay > h / 2 - .1 && by > h / 2 - .1) return;
      const [sx, sy, ex, ey] = ax < bx ? [ax, ay, bx, by] : [bx, by, ax, ay], l = hypot(ex - sx, ey - sy); g.save(); g.translate(sx, sy); g.rotate(atan2(ey - sy, ex - sx));
      if (trim && M[trim[0]]) { const s = .3 / (trim[4] - trim[2]), tw = (trim[3] - trim[1]) * s; for (let x = 0; x < l; x += tw) { const c = min(tw, l - x); cut(g, trim[0], trim[1], trim[2], trim[1] + c / s, trim[4], x, -.02, c + .006, .3); } }
      else if (q.look === 'mesa') grass(g, l); else { g.fillStyle = 'rgba(255,250,255,.5)'; g.fillRect(0, 0, l, .16); } g.restore();
    }); } g.restore(); g.strokeStyle = line; g.lineWidth = q.look === 'mesa' ? .11 : .07; g.lineJoin = 'round'; g.stroke(p); for (const b of q.bits || []) if (BITS[b[0]]) BITS[b[0]](g, b[1], -b[2], b, L, r);
  }; }
  /* the ledges and ramps of The Hairy Moon, out of the same lint as its hills (10.8). A thin one is a slab. There are ramps elsewhere, too, and those stay as they are: here is the room we are in */
  let here = -1; { const old = Art.world; Art.world = i => { here = i; return old(i); }; }
  /* 10.15: The Skin Flick is in black and white, and a gray robot in front of a gray town was hard to find. There every robot has a thin pale edge, and his eyes and lamps keep the color they have everywhere else, as if somebody had gone over the film by hand. make() in art.js has turned him gray by then, so he is painted once more in color to find them */
  { const robot0 = Art.robot, { SHELL } = Art, hsv = (r, g, b) => { const t = max(r, g, b), d = t - min(r, g, b); return [d ? (t === r ? (g - b) / d + 6 : t === g ? (b - r) / d + 2 : (r - g) / d + 4) % 6 : 0, t ? d / t : 0, t / 255]; };
    const byHand = (s, k, face, w, h) => {
      const W = s.c.width, H = s.c.height, px = W / s.w, g = s.c.getContext('2d'), pale = canvas(W, H), q = pale.getContext('2d'); q.drawImage(s.c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#f2e9d6'; q.fillRect(0, 0, W, H);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
      if (K.bots[k] && SHELL[k] && SHELL[k].led) {
        const c = canvas(W, H), p = c.getContext('2d', { willReadFrequently: true }), led = hsv(...[1, 3, 5].map(i => parseInt(SHELL[k].led.slice(i, i + 2), 16))); p.scale(px, px); p.translate(s.w / 2, s.h / 2); p.lineCap = p.lineJoin = 'round'; K.bots[k](p, face, w, h);
        const A = p.getImageData(0, 0, W, H), D = A.data; for (let i = 0; i < D.length; i += 4) { if (!D[i + 3]) continue; const [u, v, t] = hsv(D[i], D[i + 1], D[i + 2]), e = abs(u - led[0]), far = min(e, 6 - e); D[i + 3] *= min(1, max(0, (.5 - far) * 5)) * min(1, max(0, (v - .25) * 5)) * min(1, max(0, (t - .55) * 5)); }
        p.setTransform(1, 0, 0, 1, 0, 0); p.putImageData(A, 0, 0); g.globalCompositeOperation = 'source-atop'; g.drawImage(c, 0, 0);
      }
      g.globalCompositeOperation = 'destination-over'; for (let i = 0; i < 14; i++) g.drawImage(pale, Math.cos(i / 14 * PI * 2) * .04 * px, sin(i / 14 * PI * 2) * .04 * px); g.restore();
    };
    Art.robot = (k, face, w, h) => { const s = robot0(k, face, w, h); if (here === 14 && !s.byHand) { s.byHand = 1; byHand(s, k, face, w, h); } return s; }; }
  const lint = (g, w, h, r, pts) => Q.land(g, w, h, r, { spec: { look: 'moon', pts } }), bend = (x, y, q, a) => [0, 1, 2, 3, 4].map(i => [x + Math.cos(a - i * PI / 8) * q, y + sin(a - i * PI / 8) * q]);
  over('15-lint-rock', Q, 'crater', (g, w, h, r) => { if (h < .5) return piece(g, '15-lint-rock', 'slab', w, h + .04); const x = w / 2, y = h / 2, q = min(.22, h * .4); lint(g, w, h, r, [[-x, -y], ...bend(-x + q, y - q, q, PI), ...bend(x - q, y - q, q, PI / 2), [x, -y]]); });
  over('15-lint-rock', Q, 'ramp', (g, w, h, r, o, old) => { if (here !== 4) return old(g, w, h, r, o); const e = o && o.flip ? -1 : 1, x = e * w / 2, y = h / 2; lint(g, w, h, r, [[-x, y], [x, -y], [-x, -y]]); });
  /* the grass on a cliff, like the one on the painted stumps: two greens and a ragged lower edge */
  const grass = (g, l) => { const R = rng(round(l * 7) + 3); for (const [c, d, z] of [['#3f8f1c', .3, .07], ['#7cc62a', .2, .05]]) { g.fillStyle = c; g.beginPath(); g.moveTo(-.1, -.1); g.lineTo(l + .1, -.1); g.lineTo(l + .1, d); for (let x = l + .1; x > -.1;) { const a = .09 + R() * .1; g.quadraticCurveTo(x - a * .5, d + z + R() * z, x - a, d - R() * z * .6); x -= a; } g.lineTo(-.1, -.1); g.fill(); } g.fillStyle = 'rgba(214,255,140,.55)'; g.fillRect(-.1, .05, l + .2, .035); };

  /* ---------------- pictures that never went through paint or props ---------------- */
  { const old = Art.globe; Art.globe = (p, i) => p.style !== 'marble' || !M['17-marble-planets'] ? old(p, i) : make('globeR' + p.r + 'i' + i, p.r * 2, p.r * 2, g => full(g, '17-marble-planets', [[65, 64, 744, 744], [793, 64, 1472, 744], [65, 792, 744, 1472], [793, 792, 1472, 1472]][i % 4], p.r * 2, p.r * 2), .06, 90); }          // some planets are balls of yarn, and stay that
  { const old = Art.launcher; Art.launcher = k => k && k !== 'fork' || !M['01-launcher'] ? old(k) : make('launcherR', 2.2, 4, g => { const H = 3.62, W = H * 511 / 1384; cut(g, '01-launcher', 244, 75, 755, 1459, -W / 2, 2 - H, W, H); }, .1, 150); }
  { const old = Art.back; Art.back = o => o.k !== 'bucket' || !M['09-hanging-basket'] ? old(o) : make('backbucketR' + o.w + 'x' + o.h, o.w, o.h, g => full(g, '09-hanging-basket', [28, 2517, 1028, 2959], o.w, o.h), .06); }
  const wear = o => { const f = o.hp / o.max; return !(f < .75) ? 0 : f < .4 ? 2 : 1; }, HATCH = { B: 'blue', C: 'amber', D: ['red', '#8a5fd0'], E: ['red', '#2fa06a'] };
  { const old = Art.item; Art.item = o => {
    const q = o.spec || o, late = Art.lodge2 ? 'n' : '';
    if (o.k === 'bucket' && M['09-hanging-basket']) { const c = Math.floor(rng(o.seed % 7 + 3)() * 5), d = wear(o); return make('frontbucketR' + o.w + 'x' + o.h + 'c' + c + 'd' + d + (d ? 's' + o.seed % 7 : ''), o.w, o.h, g => { full(g, '09-hanging-basket', [30, 14 + 500 * c, 1026, 457 + 500 * c], o.w, o.h); if (d) K.cracks(g, o.w, o.h, o.seed, d * 4); }, .12); }
    if (o.fixed && o.style === 'trap' && q.by && M['06-trapdoor']) return make('hatchR' + q.by + o.w, o.w, o.h, g => { const c = HATCH[q.by] || 'red'; piece(g, '06-trapdoor', c.big ? c : c[0], o.w, o.h); if (!c.big) { g.globalCompositeOperation = 'hue'; g.beginPath(); g.rect(-o.w / 2 + o.h * .85, -o.h / 2 + .01, o.w - o.h * 1.8, o.h - .02); g.clip(); g.fillStyle = c[1]; g.fillRect(-o.w, -o.h, o.w * 2, o.h * 2); } }, .06, 110);          // purple and green: the red one with its hue turned
    if (o.fixed && o.style === 'faucet' && M['21-faucet']) return make('faucetR' + o.w + (o.down ? 'd' : ''), o.w, o.h, g => Q.faucet(g, o.w, o.h, null, o), o.w * .17);          // it is bigger than its box
    if (o.k === 'hull' && M['22-toy-boat']) { const d = wear(o); return make('hullR' + o.w + 'x' + o.h + 's' + o.seed % 11 + 'd' + d, o.w, o.h, g => { P.hull(g, o.w, o.h, rng(o.seed % 11 + 1)); if (d) K.cracks(g, o.w, o.h, o.seed, d * (o.w * o.h > 1.2 ? 4 : 3)); }, max(.2, o.h * .26)); }          // room above for the posts
    if (o.k === 'fuzz5' && M['50-hair-ball']) { const r = max(.3, round((o.r || o.w / 2) * 24) / 24); return make('fuzzR' + r.toFixed(3) + late, r * 2, r * 2, g => { full(g, '50-hair-ball', [92, 96, 1710, 1700], r * 2 + .2, r * 2 + .2); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,150,60,.16)'; g.fillRect(-r * 2, -r * 2, r * 4, r * 4); g.globalCompositeOperation = 'source-over'; evening(g); }, .16, 110); }
    if (o.k === 'rugroll5' && M['49-rolled-rug']) { const r = max(.1, round((o.r || o.w / 2) * 22) / 22); return make('rugR' + r + late, r * 2, r * 2, g => { full(g, '49-rolled-rug', [91, 90, 1706, 1709], r * 2.16, r * 2.16); evening(g); }, .16, 110); }
    return old(o);
  }; }

  /* ---------------- rooms, and the words in them, where the paintings have left space: text, x, y, size, color ---------------- */
  const WORDS = {
    14: g => { txt(g, 'MOTEL', 30.02, -9.2, .66, 'rgba(255,255,255,.85)', { max: 2.9 }); txt(g, 'HOURLY RATES', 30.02, -8.72, .27, 'rgba(255,255,255,.65)', { max: 2.9 }); },
    22: g => { for (const [t, x, y, h, w] of [['PEAS', -6.5, -13.1, 3.4, 5], ['FISH?', -1.9, -12.6, 2.4, 3], ['ICE CREAM', 2.7, -13.35, 3.9, 4.6], ['PIE', 7.5, -12.4, 2, 3], ['MORE PEAS', 19.7, -12.9, 3, 5.4], ['GRANDPA', 25.1, -13.4, 4, 3.4], ['DO NOT EAT', 30.5, -12.7, 2.6, 5], ['WAFFLES', -6.4, -7.2, 2.8, 4], ['AFTERBIRTH 2019', -1.9, -7.6, 3.6, 3.4], ['STILL PEAS', 23.6, -6.9, 2.2, 4], ['DO NOT THAW', 29.7, -7.5, 3.4, 5.4]]) txt(g, t, x, y, min(h * .34, .9), 'rgba(255,255,255,.9)', { max: w * .8 }); },
    34: g => { txt(g, 'MIND THE GAP', 30.76, -11.98, .38, '#4a2010', { max: 2.2 }); txt(g, 'IT MINDS YOU', 30.76, -11.48, .27, '#b8402c', { max: 2.2 }); },
    35: g => { txt(g, 'THE WET BAR', 12.4, -11.62, .92, '#fff0c0', { max: 5.6, stroke: '#7a2c0a', sw: .1 }); txt(g, 'NO DIVING. GO DOWN SLOWLY', 12.4, -10.72, .34, '#f8d49a', { max: 5.4 }); }
  };
  for (const i in ROOMS) { const old = K.rooms[i], n = ROOMS[i]; K.rooms[i] = (g, px) => { if (!M[n]) return old(g, px); g.imageSmoothingQuality = 'high'; g.drawImage(M[n], -10, -17, 44, 20); if (WORDS[i]) WORDS[i](g); }; }

  /* ---------------- what other files ask for, because their painters are their own: each says whether it has drawn anything ---------------- */
  const once = (n, f) => (...a) => M[n] ? (f(...a), true) : false;
  let net = null, tall = null;
  Art.repaint = {
    M, fringe,
    loo: once('33-outhouse', g => cut(g, '33-outhouse', 63, 228, 1137, 1572, -.984, -1.318, 1.99, 2.499)),          // KIND5.loo5 in art10.js, which letters the board after it
    dish: once('18-radio-dish', g => cut(g, '18-radio-dish', 72, 112, 751, 2192, -1.249, -4.17, 2.726, 8.336)),          // KIND5.dish5 in art10.js. Fits a focus of 3.4, the only one there is
    horn: once('18-radio-dish', g => cut(g, '18-radio-dish', 795, 779, 1457, 1526, -.885, -.885, 1.561, 1.761)),          // KIND5.horn5 in art10.js
    wheel: once('42-scoop-wheel', (g, r) => cut(g, '42-scoop-wheel', 102, 146, 1709, 1685, -r * 1.0366, -r * .9598, r * 2.0732, r * 1.9195)),          // noria in parcel_props.js, with six scoops
    /* light in the bathwater: flood(false) in main.js, inside its clip. s is the sea. At full strength it would drown the robots. The painting does not quite join up at its right edge, so that is faded into the left one */
    shimmer(g, s, clock) {
      const n = M['24-bathwater']; if (!n) return false; if (!net) { const F = 50, c = canvas(n.width - F, n.height), k = c.getContext('2d'), t = canvas(n.width, n.height), q = t.getContext('2d'); k.drawImage(n, 0, 0); q.drawImage(n, 0, 0); q.globalCompositeOperation = 'destination-in'; q.fillStyle = lin(q, c.width, 0, n.width, 0, 'rgba(0,0,0,1)', 'rgba(0,0,0,0)'); q.fillRect(0, 0, n.width, n.height); k.drawImage(t, c.width, 0, F, n.height, 0, 0, F, n.height); net = c; }
      const h = max(s.y * 1.05, 2.2), w = h * net.width / net.height; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28; for (let x = s.x0 - clock * .18 % w; x < s.x1; x += w) g.drawImage(net, x, -s.y, w + .01, h); g.restore(); return true;
    },
    /* soap foam on the surface, behind whatever floats: the last thing before the floaters. surf(x) is how high the water stands there */
    foam(g, s, clock, surf) {
      const n = M['24-bathwater-surface']; if (!n) return; const W = 7, k = W / n.width, hp = n.height * .304, H = hp * k, N = 28, off = clock * .05 % W; g.save(); g.beginPath(); g.rect(s.x0, -s.y - 3, s.x1 - s.x0, s.y + 3); g.clip(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .7;
      for (let x = s.x0 - off; x < s.x1; x += W) for (let i = 0; i < N; i++) { const u = x + W * i / N; if (u > s.x1 || u + W / N < s.x0) continue; g.drawImage(n, n.width * i / N, (n.height - hp) / 2, n.width / N, hp, u, -surf(u + W / N / 2) - H / 2, W / N + .01, H); } g.restore();
    },
    /* the gas over a vent: column in rectall_art.js. top: how high the grate is; H: how high the gas stands; k: 1 behind whoever rides on it, .26 in front */
    gas(g, o, top, H, clock, k) {
      const n = '39-bean-gas'; if (!M[n]) return false; const w = o.w + .1, b = w * 898 / 888, c = w / 2, T = 6;
      if (!tall) { const [ox, oy, kx, ky] = AT[n], iw = Math.floor(888 * kx), z = round(898 * ky); tall = canvas(iw, z * T); const q = tall.getContext('2d'); for (let i = 0; i < T; i++) q.drawImage(M[n], (458 - ox) * kx, (622 - oy) * ky, 888 * kx, 898 * ky, 0, i * z, iw, z); }          // several bodies in one picture, on whole pixels, so that no line shows where they meet
      const m = g.getTransform(), snap = y => (round(m.d * y + m.f) - m.f) / m.d, seam = snap(-top - min(max(0, H - c * .55), b * (T - 1))), body = -top - seam, px = tall.height / T, off = clock * .7 % b; g.save(); g.globalAlpha = k; g.translate(o.x, 0);          // the top meets the body on a whole pixel, for the same reason
      if (body > .02) g.drawImage(tall, 0, off / b * px, tall.width, body / b * px, -w / 2, seam, w, body); const q = 1 + sin(clock * 3) * .03; cut(g, n, 454, 94, 1348, 540, -w / 2, seam - c * q, w, c * q); g.restore(); return true;
    }
  };
})();
