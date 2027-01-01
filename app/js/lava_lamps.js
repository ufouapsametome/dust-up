/* Dust-Up, The Shag Lodge: the lava lamps, "The Original". A brass rocket lamp with a collar round the outside of it, and wax that lifts the collar.
   Designed with ChatGPT for the owner, who picked it out of six; the shapes and colors are from its generator (source/generate-lamp.cjs in the package), redrawn here for the canvas.
   It only draws. Where the platform is, how it moves and what it stops is in shag_rules.js (lava5), and nothing of that is touched.

   From back to front: the light round the lamp, the liquid, the loose wax, the wax that lifts the platform, the shine on the glass with the cap and the base, and then, drawn by main.js as before, whoever rides it and the platform.
   The light, the liquid, the front and the platform are still pictures (make). Only the wax is drawn afresh every time.

   Art.lava5.lamp(g, flat, stamp, { x, y, w, h, top, clock, seed, solid, slant }) draws a lamp anywhere: x and y its middle, top the height of the platform's surface, all in world units with y pointing up. shag_story.js uses it for the scene in which they ride them.
   Has to be loaded after shag_cast.js and shag_more_art.js, and before main.js. */
(function () {
  'use strict';
  const Art = window.Art, { make } = Art.kit, { sin, cos, PI, min, max, abs, sqrt, round } = Math, TAU = PI * 2;
  /* the drawing is in pixels of the design, 300 to a unit, y down, 0,0 the top left corner of the lamp */
  const U = 300, CAP = 120, BASE = 192, PLAT = 78;
  const DAY = { ink: '#3b2113', plat: '#38200f', glassInk: '#76502e', brass: '#edb23d', shade: '#ad7012', light: '#f8cd63', glint: '#fff5d0', rim: '#c18419', liquid: '#ffc76d', liquidTop: '#ffcd85', liquidHot: '#ffc15d', edge: '#ffefc4', wax: '#f54b0e', waxShade: '#ce390a', waxLight: '#ff7119', waxGlint: '#ffc487', glow: '#ffbf56' };
  const LATE = { ink: '#382015', plat: '#35200e', glassInk: '#91552c', brass: '#e7a82e', shade: '#a7650c', light: '#faca61', glint: '#fff5d2', rim: '#bc7a12', liquid: '#ffbf61', liquidTop: '#ffce84', liquidHot: '#ffb343', edge: '#ffebc1', wax: '#fa4b0d', waxShade: '#d23a08', waxLight: '#ff7418', waxGlint: '#ffc88b', glow: '#ffa84a' };
  const pal = () => Art.lodge2 ? LATE : DAY, late = () => Art.lodge2 ? 'n' : '';

  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const see = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
  const fill = (g, d, c) => { g.fillStyle = c; g.fill(typeof d === 'string' ? new Path2D(d) : d); }, ink = (g, d, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(typeof d === 'string' ? new Path2D(d) : d); }, inside = (g, d, f) => { g.save(); g.clip(typeof d === 'string' ? new Path2D(d) : d); f(); g.restore(); };
  const grad = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (const [at, c] of stops) q.addColorStop(at, c); return q; };
  const metal = (g, x0, x1, c) => grad(g, x0, 0, x1, 0, [[0, c.rim], [.09, c.brass], [.19, c.light], [.29, c.brass], [.63, c.brass], [.76, c.rim], [.9, c.shade], [1, c.rim]]);

  /* ---------------- the shape of the glass: a bullet, as wide as the platform where it is widest ---------------- */
  const bez = ([a, b, c, d], t) => { const u = 1 - t, p = u * u * u, q = 3 * u * u * t, r = 3 * u * t * t, s = t * t * t; return [a[0] * p + b[0] * q + c[0] * r + d[0] * s, a[1] * p + b[1] * q + c[1] * r + d[1] * s]; };
  const known = new Map();
  function geom(W, H) {
    const key = W + 'x' + H; let G = known.get(key); if (G) return G;
    const p = W - .5 * U, c = W / 2, q = (p - 14) / 2, broad = smooth(220, 800, p), top = q * mix(.62, .39, broad), low = q * mix(.88, .81, broad), gh = H - CAP - BASE, D = q - top, E = q - low;
    const L = [[[c - top, 0], [c - top - D * .56, gh * .2], [c - q, gh * .42], [c - q, gh * .63]], [[c - q, gh * .63], [c - q, gh * .76], [c - q + E * .37, gh * .89], [c - low, gh]]], R = L.map(s => s.map(([x, y]) => [W - x, y]));
    const C = s => `C ${s.slice(1).map(v => v.join(' ')).join(' ')}`, back = s => C(s.slice().reverse());
    const path = `M ${L[0][0].join(' ')} ${L.map(C).join(' ')} H ${c + low} ${back(R[1])} ${back(R[0])} Z`;
    /* how wide it is at every height, so that nobody has to work that out again for every blob in every picture */
    const n = 96, half = []; { let y = 0, k = 0, t = 0; for (let i = 0; i <= n; i++) { y = gh * i / n; let lo = 0, hi = 1; k = y <= L[0][3][1] ? 0 : 1; for (let j = 0; j < 18; j++) { t = (lo + hi) / 2; if (bez(L[k], t)[1] < y) lo = t; else hi = t; } half.push(c - bez(L[k], t)[0]); } }
    G = { W, H, p, c, q, top, low, gh, L, R, path, clip: new Path2D(path), at: y => { const v = clamp(y / gh) * n, i = min(n - 1, v | 0); return mix(half[i], half[i + 1], v - i); } }; if (known.size > 40) known.clear(); known.set(key, G); return G;
  }

  /* ---------------- cap, base, glass: still pictures ---------------- */
  const capPath = G => { const { c, top } = G, u = top * .64, r = clamp(top / 100, .65, 1); return `M ${c - u + 19 * r} 7 Q ${c - u + 4 * r} 7 ${c - u - 3 * r} 20 C ${c - u - 11 * r} 35 ${c - top + 9 * r} ${CAP - 27} ${c - top + 2 * r} ${CAP - 7} H ${c + top - 2 * r} C ${c + top - 9 * r} ${CAP - 27} ${c + u + 11 * r} 35 ${c + u + 3 * r} 20 Q ${c + u - 4 * r} 7 ${c + u - 19 * r} 7 Z`; };
  function cap(g, G, k) {
    const { c, top } = G, u = top * .64, r = clamp(top / 110, .6, 1), d = capPath(G); fill(g, d, metal(g, c - top, c + top, k));
    inside(g, d, () => { fill(g, `M ${c + u - 20 * r} 5 H ${c + u + 13 * r} L ${c + top + 7 * r} ${CAP} H ${c + top - 38 * r} Z`, grad(g, c + u - 20 * r, 0, c + top + 7 * r, 0, [[0, see(k.shade, 0)], [.5, see(k.shade, .42)], [1, see(k.shade, .75)]])); fill(g, `M ${c - u + 15 * r} 19 C ${c - u + 23 * r} 12 ${c - u + 48 * r} 14 ${c - u + 40 * r} 30 L ${c - top + 49 * r} 91 Q ${c - top + 24 * r} 110 ${c - top + 23 * r} 88 Z`, k.glint); }); ink(g, d, k.ink, 14);
  }
  const footOf = G => ({ neck: G.low, waist: G.low * .95, foot: G.p / 2 + mix(24, -11, smooth(300, 960, G.p)) });
  const bodyPath = G => { const { c } = G, { neck, waist, foot } = footOf(G), B = BASE; return `M ${c - neck} 27 Q ${c - waist} 92 ${c - foot + 13} ${B - 37} Q ${c - foot - 7} ${B - 25} ${c - foot + 2} ${B - 16} Q ${c - foot + 18} ${B - 2} ${c} ${B - 5} Q ${c + foot - 18} ${B - 2} ${c + foot - 2} ${B - 16} Q ${c + foot + 7} ${B - 25} ${c + foot - 13} ${B - 37} Q ${c + waist} 92 ${c + neck} 27 Z`; };
  const ringPath = G => { const { c } = G, n = G.low; return `M ${c - n - 7} 7 Q ${c} 16 ${c + n + 7} 7 Q ${c + n + 13} 7 ${c + n + 12} 16 L ${c + n + 5} 34 Q ${c} 48 ${c - n - 5} 34 L ${c - n - 12} 16 Q ${c - n - 13} 7 ${c - n - 7} 7 Z`; };
  function base(g, G, k) {
    const { c } = G, { neck, waist, foot } = footOf(G), B = BASE, r = clamp(neck / 150, .6, 1), body = bodyPath(G), ring = ringPath(G); fill(g, body, metal(g, c - foot, c + foot, k));
    inside(g, body, () => {
      fill(g, `M ${c + neck - 90 * r} 32 H ${c + neck + 8 * r} Q ${c + waist + 4 * r} 96 ${c + foot + 8 * r} ${B - 12} H ${c + foot - 96 * r} Q ${c + waist - 76 * r} 97 ${c + neck - 90 * r} 32 Z`, grad(g, c + neck - 90 * r, 0, c + foot + 8 * r, 0, [[0, see(k.shade, 0)], [.46, see(k.shade, .3)], [1, see(k.shade, .76)]]));
      fill(g, `M ${c - neck + 6 * r} 33 H ${c - neck + 41 * r} Q ${c - waist + 35 * r} 96 ${c - foot + 46 * r} ${B - 14} H ${c - foot + 11 * r} Q ${c - waist} 102 ${c - neck + 6 * r} 33 Z`, see(k.light, .7));
      fill(g, `M ${c - neck + 38 * r} 46 H ${c - neck + 83 * r} Q ${c - waist + 70 * r} 105 ${c - foot + 90 * r} ${B - 30} Q ${c - foot + 72 * r} ${B - 20} ${c - foot + 49 * r} ${B - 28} Q ${c - waist + 30 * r} 108 ${c - neck + 38 * r} 46 Z`, k.glint);
      ink(g, `M ${c - foot + 13} ${B - 25} Q ${c} ${B - 3} ${c + foot - 13} ${B - 25}`, see(k.shade, .72), 8); ink(g, `M ${c - foot + 22} ${B - 17} Q ${c} ${B - 2} ${c + foot - 22} ${B - 17}`, see(k.light, .9), 5);
    }); ink(g, body, k.ink, 14);
    fill(g, ring, grad(g, 0, 7, 0, 44, [[0, k.light], [.37, k.brass], [.79, k.rim], [1, k.shade]])); ink(g, ring, k.ink, 12); inside(g, ring, () => ink(g, `M ${c - neck + 9} 15 Q ${c} 24 ${c + neck - 9} 15`, see(k.glint, .85), 6));
  }
  /* a shine that follows the glass, pointed at both ends: along the side S from a to b, where 0 to 1 is the upper curve and 1 to 2 the lower one */
  const shine = (S, a, b, off, w) => { const P = []; for (let i = 0; i <= 40; i++) { const v = mix(a, b, i / 40), k = v < 1 ? 0 : 1; P.push([...bez(S[k], v - k), w / 2 * sqrt(max(0, sin(PI * i / 40)))]); } return `M ${P.map(([x, y, h]) => `${x + off - h} ${y}`).join(' L ')} L ${P.reverse().map(([x, y, h]) => `${x + off + h} ${y}`).join(' L ')} Z`; };
  function glass(g, G, k) {
    /* in a slim lamp the shine is narrower and lets more through, or it cuts the side off the big blobs */
    const { q, L, R } = G, f = smooth(120, 260, q), w = min(42, q * mix(.15, .28, f)), off = min(48, q * mix(.17, .3, f)), side = S => `M ${S[0][0].join(' ')} ${S.map(s => `C ${s.slice(1).map(v => v.join(' ')).join(' ')}`).join(' ')}`;
    inside(g, G.clip, () => { fill(g, shine(L, .075, .77, off, w), see(k.edge, mix(.6, .92, f))); fill(g, shine(L, .84, 1.86, off * .86, min(11, q * .09)), see(k.edge, mix(.4, .64, f))); fill(g, shine(R, .22, 1.76, -off * .79, min(10, q * .075)), see(k.edge, .36)); });
    ink(g, side(L), see(k.glassInk, .95), 14); ink(g, side(R), see(k.glassInk, .95), 14);
  }
  const lampPic = (part, w, h, pad, px, draw) => { const W = round(w * U), H = round(h * U); return make('5lava' + part + w.toFixed(2) + 'x' + h.toFixed(2) + late(), w, h, g => { g.scale(1 / U, 1 / U); g.translate(-W / 2, -H / 2); draw(g, geom(W, H), pal()); }, pad, px); };
  const backPic = (w, h) => lampPic('back', w, h, .04, 60, (g, G, k) => { const a = Art.lodge2 ? .91 : .82; g.translate(0, CAP); fill(g, G.clip, grad(g, 0, 0, 0, G.gh, [[0, see(k.liquidTop, a)], [.39, see(k.liquid, a)], [.81, see(k.liquid, a - .04)], [1, see(k.liquidHot, a)]])); });
  const frontPic = (w, h) => lampPic('front', w, h, .08, 110, (g, G, k) => { g.save(); g.translate(0, CAP); glass(g, G, k); g.restore(); cap(g, G, k); g.translate(0, G.H - BASE); base(g, G, k); });
  /* the light: the shadow of the lamp in the color of the light, three times over, wide and soft. It is blurred anyway, so it is kept very small. A canvas measures a shadow in its own pixels, whatever the scale */
  const glowPic = (w, h) => lampPic('glow', w, h, 1.7, 24, (g, G, k) => {
    const night = Art.lodge2, far = 6000, s = 24 / U, all = new Path2D(capPath(G)), m = (p, y) => all.addPath(new Path2D(p), new DOMMatrix([1, 0, 0, 1, 0, y])); m(G.path, CAP); m(bodyPath(G), G.H - BASE); m(ringPath(G), G.H - BASE);
    for (const [r, a] of night ? [[2.3, .55], [1.2, .55], [.45, .5]] : [[1.6, .1], [.6, .12]]) { g.save(); g.shadowColor = see(k.glow, a); g.shadowBlur = r * 24; g.shadowOffsetX = far * s; g.translate(-far, 0); g.fillStyle = '#000'; g.fill(all); g.restore(); }
  });
  /* the platform: a fat brass tube. Its upper edge is where the rules say it is; what is under that is only paint */
  const platPic = o => { const q = o.spec || o, d = (q.slant || 0) * U, W = round(o.w * U), H = round(o.h * U); return make('5lavaplat' + o.w.toFixed(2) + 'x' + o.h.toFixed(2) + 's' + (q.slant || 0) + late(), o.w, o.h, g => {
    const k = pal(); g.scale(1 / U, 1 / U); g.translate(-W / 2, -H / 2); if (d) g.transform(1, d / W, 0, 1, 0, 0); const box = (x, y, w, h, r) => { const p = new Path2D(); p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.arc(x + w - r, y + r, r, -PI / 2, PI / 2); p.lineTo(x + r, y + h); p.arc(x + r, y + r, r, PI / 2, PI * 1.5); p.closePath(); return p; };
    fill(g, box(0, 0, W, PLAT, PLAT / 2), k.plat); fill(g, box(14, 14, W - 28, PLAT - 28, PLAT / 2 - 14), grad(g, 0, 14, 0, PLAT - 14, [[0, k.light], [.28, k.light], [.54, k.brass], [.78, k.rim], [1, k.shade]])); ink(g, `M ${min(40, W * .16)} 23 H ${W * .82}`, k.glint, 8);
  }, .1 + (d ? .1 : 0), 110); };

  /* ---------------- the wax ---------------- */
  /* one outline for every height: how far down, and then the middle and half the width of it while it is low, halfway and high. A low pool is one soft curve, and the more room there is the more it turns into a pool with a neck */
  const KNOTS = [[0, .5, .45, .5, .43, .5, .42], [.08, .497, .425, .485, .36, .475, .3], [.2, .488, .388, .46, .25, .43, .15], [.34, .474, .358, .42, .165, .388, .082], [.48, .46, .345, .385, .138, .35, .072], [.61, .449, .347, .375, .186, .345, .118], [.73, .443, .36, .4, .278, .378, .235], [.84, .441, .376, .433, .365, .43, .375], [.93, .441, .382, .45, .396, .452, .4], [1, .441, .365, .45, .343, .45, .34]];
  const TUBE = [[0, .5, .47], [.08, .5, .494], [.25, .504, .474], [.46, .5, .495], [.64, .502, .472], [.84, .498, .494], [1, .5, .47]];
  function outline(w, h, solid) {
    const grow = smooth(30, 560, h) * smooth(.06, .7, h / w), thin = smooth(350, 1100, h), long = smooth(1100, 1900, h);
    return solid ? TUBE.map(([t, c, r]) => [t, (c - r) * w, (c + r) * w]) : KNOTS.map(([t, a, p, b, q, d, s]) => { const e = sin(PI * t), c = mix(mix(a, b, grow), d, thin) - .035 * long * e * e, r = mix(mix(p, q, grow), s, thin) * (1 - .18 * long * e * e * e * e); return [t, (c - r) * w, (c + r) * w]; });
  }
  /* slopes that never overshoot, so that the edge has no kinks and no bumps in it */
  const slopes = (T, X) => { const D = X.slice(1).map((x, i) => (x - X[i]) / (T[i + 1] - T[i])); return X.map((_, i) => { if (!i) return D[0]; if (i === X.length - 1) return D[i - 1]; const a = D[i - 1], b = D[i]; if (a * b <= 0) return 0; const p = T[i] - T[i - 1], q = T[i + 1] - T[i], u = 2 * q + p, v = q + 2 * p; return (u + v) / (u / a + v / b); }); };
  function waxShape(w, h, solid, slant) {
    const O = outline(w, h, solid), T = O.map(o => o[0]), A = O.map(o => o[1]), B = O.map(o => o[2]), a = slopes(T, A), b = slopes(T, B), n = T.length - 1, e = min(w * .043, h * .3), Y = (x, t) => h * t + (slant ? slant * (x / w) * (1 - t) : 0), p = new Path2D();
    p.moveTo(A[0] + e, Y(A[0] + e, 0)); p.lineTo(B[0] - e, Y(B[0] - e, 0)); p.quadraticCurveTo(B[0], Y(B[0], 0), B[0], Y(B[0], 0) + min(e, h * .06));
    for (let i = 0; i < n; i++) { const d = (T[i + 1] - T[i]) / 3, x1 = B[i] + b[i] * d, x2 = B[i + 1] - b[i + 1] * d; p.bezierCurveTo(x1, Y(x1, T[i] + d), x2, Y(x2, T[i + 1] - d), B[i + 1], Y(B[i + 1], T[i + 1])); }
    p.lineTo(A[n], h); for (let i = n; i > 0; i--) { const d = (T[i] - T[i - 1]) / 3, x1 = A[i] - a[i] * d, x2 = A[i - 1] + a[i - 1] * d; p.bezierCurveTo(x1, Y(x1, T[i] - d), x2, Y(x2, T[i - 1] + d), A[i - 1], Y(A[i - 1], T[i - 1]) + (i === 1 ? min(e, h * .06) : 0)); } p.quadraticCurveTo(A[0], Y(A[0], 0), A[0] + e, Y(A[0] + e, 0)); p.closePath(); return { p, O, Y };
  }
  function wax(g, w, h, k, solid, slant) {
    if (h < 3) return; const { p, O, Y } = waxShape(w, h, solid, slant), low = O[O.length - 2], r = (low[2] - low[1]) / 2;
    fill(g, p, grad(g, 0, 0, min(w, h) * .12, h, [[0, k.waxShade], [min(.3, 150 / h), k.wax], [.62, k.wax], [1, k.waxLight]]));
    g.save(); g.clip(p); { g.save(); g.scale(w, h + (slant || 0)); const q = g.createRadialGradient(.42, .86, 0, .42, .86, .5); q.addColorStop(0, see(k.waxLight, .98)); q.addColorStop(.75, see(k.waxLight, .25)); q.addColorStop(1, see(k.waxLight, 0)); g.fillStyle = q; g.fillRect(0, 0, 1, 1); g.fillStyle = grad(g, 0, 0, 1, .1, [[0, see(k.waxShade, .5)], [.42, see(k.waxShade, 0)], [.72, see(k.waxShade, 0)], [1, see(k.waxShade, .3)]]); g.fillRect(0, 0, 1, 1); g.restore(); }
    /* the soft dark edge: four lines of different widths instead of a blur, which a phone would have to work out again for every picture */
    const e = min(34, w * .09, h * .2); for (const m of [1.3, .95, .62, .32]) ink(g, p, see(k.waxShade, .16), e * m); ink(g, p, see(k.waxShade, .5), min(9, h * .03));
    const x = low[1] + r * .45, y = Y(x, .86); g.globalAlpha *= .94 * smooth(10, 90, h); g.beginPath(); g.ellipse(x, y, min(w * .086, h * .18), min(w * .032, h * .075), -.65, 0, TAU); g.fillStyle = k.waxGlint; g.fill(); g.restore();
  }
  /* the loose wax. Three big ones gather over the platform as it goes down and melt into the column on its way up, and four small ones go their own way */
  const BLOB = [[52, 76], [75, 57], [83, 122], [112, 155], [228, 244], [284, 218], [360, 292]];
  const blobPic = i => { const [w, h] = BLOB[i]; return make('5lavablob' + i + late(), w / U, h / U, g => { const k = pal(), a = w * .443, b = h * .443; g.scale(1 / U, 1 / U); g.save(); g.scale(a, b); const q = g.createRadialGradient(-.36, -.34, 0, -.36, -.34, 1.7); q.addColorStop(0, k.waxLight); q.addColorStop(.57, k.wax); q.addColorStop(1, k.waxShade); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); g.beginPath(); g.ellipse(0, 0, a, b, 0, 0, TAU); g.strokeStyle = see(k.waxShade, .42); g.lineWidth = min(6, w * .055); g.stroke(); g.beginPath(); g.ellipse(-a * .39, -b * .41, min(w * .078, h * .13), min(h * .045, w * .074), -.66, 0, TAU); g.fillStyle = k.waxGlint; g.fill(); }, .02, 110); };
  /* i: which one, y: how far down, x: -1 to 1 across, z: no bigger than this, y0 and y1: the room there is. It always ends up all the way inside the glass */
  function fit(G, i, y, x, z, y0, y1) { const [w, h] = BLOB[i], m = 9; let s = clamp(min(z, (y1 - y0 - 2 * m) / h)), half = 0; for (let j = 0; j < 3; j++) { y = clamp(y, y0 + h * s / 2 + m, max(y0 + h * s / 2 + m, y1 - h * s / 2 - m)); half = min(G.at(y - h * s / 2), G.at(y + h * s / 2)); s = clamp(min(s, 2 * (half - m) / w)); } return [i, G.c + x * max(0, half - w * s / 2 - m), y, s]; }
  function loose(G, up, room, t, seed) {
    const wide = smooth(530, 1050, G.W), join = smooth(.37, .98, up), gone = 1 - smooth(.48, .97, up), out = [], sway = (i, v) => sin(t * v + i * 2.4 + seed * 1.7);
    if (gone > .01) [[4, mix(.22, .26, wide), mix(-.25, -.93, wide)], [5, mix(.48, .39, wide), mix(.44, .93, wide)], [6, mix(.75, .77, wide), mix(-.32, -.1, wide)]].forEach(([i, a, x]) => { const y = room * mix(a, .89, join) + sway(i, .41) * 13 * (1 - join); out.push([...fit(G, i, y, clamp((x + sway(i, .29) * .16) * (1 - .45 * join), -1, 1), min(1, room * mix(.225, .4, wide) / BLOB[i][1]) * (1 - .67 * join), 0, room), gone]); });
    [[0, .12, .13, .92], [2, .36, .44, .98], [3, .64, .65, .96], [1, .86, .79, -.94]].forEach(([i, a, b, x]) => { const z = min(1, G.p / 465) * (1 - .1 * sin(PI * up)); out.push([...fit(G, i, G.gh * mix(a, b, up) + sway(i, .5) * 24, x - abs(sway(i, .33)) * .22 * Math.sign(x), z, 0, G.gh), i === 1 ? mix(.7, .02, smooth(.32, .85, up)) : mix(.48, 1, smooth(.28, .81, up))]); }); return out;
  }

  /* ---------------- all of it together ---------------- */
  function lamp(g, flat, stamp, o) {
    const { x, y, w, h, top, clock = 0, seed = 0 } = o, W = round(w * U), H = round(h * U), G = geom(W, H), k = pal(), down = (y + h / 2 - top) * U, up = clamp((H - .9 * U - down) / (H - 1.8 * U)), slant = (o.slant || 0) * U;
    g.globalAlpha = .92 + .08 * sin(clock * 1.25 + seed); stamp(glowPic(w, h), x, y); g.globalAlpha = 1; stamp(backPic(w, h), x, y);
    flat(); g.save(); g.translate(x - w / 2, -(y + h / 2)); g.scale(1 / U, 1 / U); g.translate(0, CAP); g.clip(G.clip); const room = clamp(down - CAP, 1, G.gh);
    for (const [i, bx, by, s, a] of loose(G, up, room, clock, seed)) { if (a < .02 || s < .02) continue; const q = blobPic(i); g.globalAlpha = a; g.drawImage(q.c, bx - q.w * U * s / 2, by - q.h * U * s / 2, q.w * U * s, q.h * U * s); } g.globalAlpha = 1;
    /* it begins halfway down behind the platform, so that there is never a gap between them */
    const y0 = down - CAP + PLAT * .5; g.translate(G.c - G.p / 2, y0); wax(g, G.p, G.gh + 8 - y0, k, o.solid, slant); g.restore(); stamp(frontPic(w, h), x, y);
  }
  const blank = () => make('5none', .1, .1, () => {}, 0, 10);
  /* main.js asks for a picture of the lamp and stamps it. In a level that is nothing at all: it has been drawn already, behind everything (Art.behind7). Anywhere else it is a lamp with only the loose wax in it */
  const item0 = Art.item; Art.item = o => {
    if (o.k === 'lavablob5') return platPic(o); if (o.style !== 'lavalamp5') return item0(o); if (o.body) return blank();
    return lampPic('all', o.w, o.h, .1, 96, (g, G, k) => { g.drawImage(backPic(o.w, o.h).c, -.04 * U, -.04 * U, G.W + .08 * U, G.H + .08 * U); g.save(); g.translate(0, CAP); g.clip(G.clip); for (const [i, bx, by, s, a] of loose(G, .1, G.gh * .95, 0, o.seed || 0)) { const q = blobPic(i); g.globalAlpha = a; g.drawImage(q.c, bx - q.w * U * s / 2, by - q.h * U * s / 2, q.w * U * s, q.h * U * s); } g.restore(); g.drawImage(frontPic(o.w, o.h).c, -.08 * U, -.08 * U, G.W + .16 * U, G.H + .16 * U); });
  };
  const behind0 = Art.behind7; Art.behind7 = (g, sim, flat, clock, stamp) => {
    behind0(g, sim, flat, clock, stamp); if (!sim.lodge5 || !stamp) return;
    for (const o of sim.items) { if (o.style !== 'lavalamp5') continue; const q = o.rider5 || (o.rider5 = sim.items.find(u => u.k === 'lavablob5' && abs(u.x - o.x) < .02)); if (!q) continue; lamp(g, flat, stamp, { x: o.x, y: o.y, w: o.w, h: o.h, top: q.body.getPosition().y + q.h / 2, clock, seed: o.x, solid: q.h > 1, slant: (q.spec || q).slant }); }
  };
  Art.lava5 = { lamp, geom, waxShape, loose, CAP, BASE, PLAT, U };
})();
