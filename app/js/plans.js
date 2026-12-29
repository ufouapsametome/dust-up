/* Dust-Up: the plans Round 2 is built to. Each one takes the pieces of a Round 1 fort, puts them somewhere much worse, and brings in more of everything. E is the building site from round2.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { KIND, BOT } = Sim, { abs, max, min, round, floor, ceil, PI, hypot, cos, sin, atan2, sqrt } = Math, P = Levels.plans, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };

  /* how high somebody can sit at x and still be hit: the far edge of the best throw there is */
  Levels.ceilingAt = (lv, x) => { if (lv.planets) return 99; const v = 17.8 * (lv.v || 1) * .955, q = v * v / (lv.g || 13), d = x - 2.7; return 2.62 + (q * q - d * d) / (2 * q); };

  /* A shuffle, written out step by step. Sorting with a random answer would do as well, but how often the question is asked differs from one browser to the next, and then so would the forts. */
  function mix(a, R) {
    const n = a.length, less = () => R() - .5 < 0; if (n < 2) return a; let run = 2; const down = less(); while (run < n && less() === down) run++; if (down) for (let i = 0, j = run - 1; i < j; i++, j--) [a[i], a[j]] = [a[j], a[i]];
    for (let k = run; k < n; k++) { const x = a[k]; let l = 0, r = k; while (l < r) { const m = l + (r - l >> 1); if (less()) r = m; else l = m + 1; } for (let p = k; p > l; p--) a[p] = a[p - 1]; a[l] = x; } return a;
  }

  /* the liftable pieces, best first, as many as fit side by side in this width and under this height */
  function choose(E, wide, tall, most = 3, ok = () => true) {
    const L = E.G.filter(g => !g.used && !g.boat && !g.seed && !g.wall && !g.tun.length && g.w <= wide && g.t - max(0, g.y) <= tall && g.y < .1 && ok(g)).sort((p, q) => q.worth - p.worth), out = []; let w = 0; for (const g of L) { if (out.length >= most || w + g.w + (out.length ? .5 : 0) > wide) continue; w += g.w + (out.length ? .5 : 0); out.push(g); g.used = 1; } return mix(out, E.R);
  }
  const width = (L, gap = .5) => L.reduce((s, g) => s + g.w, 0) + max(0, L.length - 1) * gap;
  const row = (E, L, x, y, gap = .5) => { for (const g of L) { E.place(g, x, y); x = g.r + gap; } return x - gap; };
  /* what is left over either goes on the floor behind everything else, or not in at all */
  function rest(E, x, far = 25.4) { for (const g of E.G) { if (g.used) continue; const must = g.boat || g.tun.length || g.wall || g.big; if (g.w + x <= far && (must || g.bots.length)) { E.place(g, x, 0); g.used = 1; x = g.r + E.R.of(.5, 1); } else E.gone(g); } return x; }
  const guard = E => E.R.pick(['mini', 'mini', 'sweeper']);
  /* something to finish the picture off at the far end, if there is room and if anybody up there can still be reached */
  function tail(E, x, far = 25) {
    const { R, b } = E, room = far - x; if (room < 1.6) return; const c = x + 1; if (room < 3) { if (R.yes(.6)) E.keep(c, 0, R.int(1, 3), guard(E)); return; } const k = R(), m = x + 2.1;
    if (k < .45) E.tower(m, 0, R.pick([[E.mid(), guard(E)], [E.pair(), 'mini'], ['sweeper', 'mini', '-']])); else if (k < .75) { E.keep(m, 0, R.int(2, 4), guard(E)); } else { E.arcade(m - 1.7, 1, 0, [R.pick(['sweeper', E.mid(), 'mini'])]); b.line(guard(E), m, 1.15 + .52 + E.K.beam[1]); }
  }
  /* what stands in the way at the near end */
  function front(E, x) { const { R, b } = E, k = R(); if (x < 9.4) return; const c = x - R.of(1.1, 1.5); if (k < .34) E.wall(c, 0, R.int(2, 3)); else if (k < .6) E.keep(c, 0, R.int(1, 2), 'mini'); else if (k < .75) { b.put('tnt', c, 0); } else if (k < .9) b.bot('mini', c, 0); }
  function sky(E, x0, x1, y0 = 5.4) { const { R, K, lv } = E; if (lv.planets) return; const p = K.sky ? .55 : K.drone ? .42 : .12; if (!R.yes(p)) return; const x = R.of(x0, x1), y = min(R.of(y0, y0 + 1.6), Levels.ceilingAt(lv, x) - 1); if (K.drone) E.drone(x, y); else E.sky(x, max(3, y - .6), guard(E)); }

  /* on a hill, with a cave dug in under it */
  P.hill = E => {
    const { R, b } = E, h = R.pick([1.75, 2.05, 2.4]), L = choose(E, 9.4, 6.6 - h * .4), extra = width(L) < 5.4, x0 = R.of(10.4, 11.6), deep = R.of(2.7, 3.6); let x = row(E, L, x0 + .35, h) + .3; if (extra) { const m = x + 1.9; E.tower(m, h, R.pick([[E.pair(), guard(E)], ['sweeper', 'mini'], [E.mid(), '-']]), { lid: 0 }); x = m + 1.9; }
    const x1 = max(x, x0 + deep + 1.6); E.mesa(x0, x1, h, [deep, h - .5], { bits: R.yes(.5) ? [['window', x1 - 1, h * .55, .5, .4]] : [['lamp', x1 - .9, h * .6]] }); b.line(R.pick(['sweeper', 'mini+mini', 'sweeper', 'mini+tnt', 'sweeper+mini']), x0 + deep * .5 + .1, 0); if (R.yes(.6)) front(E, x0); const r = rest(E, x1 + 1.1, 25.2); tail(E, r); sky(E, x0 + 1, x1);
  };
  /* on a row of arches */
  P.arches = E => {
    const { R, b } = E, L = choose(E, 9.9, 5.6), n = width(L) > 6.6 || R.yes(.35) ? 3 : 2, x0 = R.of(10.2, 11.4), w = E.arcadeW(n), y = E.arcade(x0, n, 0, Array.from({ length: n }, (_, i) => R.pick(['sweeper', 'mini', E.mid(), 'mini+mini', i ? 'max' : 'sweeper'].filter(k => E.wide(k) < 1.75 && !k.split('+').some(q => BOT[q].h > .96))))), W = width(L); let x = x0 + max(0, (w - W) / 2) * R.of(.3, 1.2); x = row(E, L, min(x, x0 + max(0, w - W)), y); if (w - W > 3.6 && x + 2.6 < x0 + w) E.keep(x + 1.6, y, R.int(1, 2), guard(E)); else if (w - W > 1.4) b.line('mini', x + .7 < x0 + w - .3 ? x + .7 : x0 + .5, y);
    if (R.yes(.55)) front(E, x0); const r = rest(E, x0 + w + .9, 25.2); tail(E, r); sky(E, x0 + 1, x0 + w);
  };
  /* behind walls, between two towers */
  P.castle = E => {
    const { R, b } = E, x0 = R.of(9.4, 10.2), n1 = R.int(2, 4), n2 = n1 + R.int(1, 2), hi = E.K.block[2]; E.keep(x0 + .9, 0, max(2, round(n1 * 1.05 / hi)), guard(E)); let x = x0 + 2.6; const L = []; let w = 0; for (const g of E.G.slice().sort((p, q) => q.worth - p.worth)) if (!g.boat && w + g.w < 8.6 && L.length < 3) { L.push(g); g.used = 1; w += g.w + .5; } mix(L, R); for (const g of L) { E.place(g, x, 0); x = g.r + R.of(.4, .7); }
    if (w < 5) { const m = x + 1.7; if (R.yes(.5)) { E.arcade(m - 1.7, 1, 0, [R.pick(['sweeper', 'mini+mini', 'max'])]); const y = 1.67 + E.K.beam[1]; E.keep(m, y, R.int(1, 2), guard(E)); } else E.tower(m, 0, [E.mid(), E.pair(), '-'], { lid: 0 }); x = m + 2.1; }
    E.keep(x + 1, 0, max(2, round(n2 * 1.05 / hi)), R.pick(['sweeper', 'mini', '^', 'mini'])); rest(E, x + 2.7, 24.6); sky(E, x0 + 3, x - 1);
  };
  /* up a hillside in steps, somebody at every door */
  P.steps = E => {
    const { R, b } = E, x0 = R.of(10, 11), n = R.yes(.45) ? 3 : 2, H = n === 3 ? [1.2, 1.9, 1.7] : R.pick([[1.6, 2.1], [2, 1.9], [1.3, 2.2]]), T = [], caves = []; let y = 0, x = x0; const L = choose(E, 5.4, 5.6, n), S = [];
    rep(n, i => { y += H[i]; const g = L.shift(), who = R.pick(['sweeper', 'mini', 'mini+mini', E.mid()]), w = g ? g.w + .9 : R.of(2.4, 3.2), cave = H[i] >= 1.55 && (i > 0 || R.yes(.6)) ? R.of(1.7, 2.3) : 0; S.push([w, H[i], cave]); if (g) E.place(g, x + .5, y); else if (i === n - 1) E.tower(x + w / 2, y, [guard(E), '-'], { lid: 1 }); else b.line(who, x + w / 2, y); if (cave) caves.push([x + cave * .52, y - H[i], cave]); x += w; });
    E.steps(x0, S); for (const [cx, cy] of caves) b.line(R.pick(['sweeper', 'mini', 'mini', 'mini']), cx, cy); if (R.yes(.5)) front(E, x0); const r = rest(E, x + 1.2, 25); tail(E, r); sky(E, x0, x);
  };
  /* two cliffs and a rope bridge */
  P.gorge = E => {
    const { R, b, K } = E, h1 = R.of(2.1, 3), h2 = h1 + R.of(-.3, 1.1), L = choose(E, 4.6, 5.2, 2), w1 = L[0] ? L[0].w + .8 : 2.6, x0 = R.of(9, 9.7), a = x0 + w1, gap = R.of(4.6, 6), z = a + gap, w2 = L[1] ? L[1].w + .8 : 3.4; if (L[0]) E.place(L[0], x0 + .4, h1); else E.keep(x0 + w1 / 2, h1, R.int(1, 2), guard(E)); if (L[1]) E.place(L[1], z + .4, h2); else E.tower(z + 1.7, h2, [E.pair(), '-'], { lid: 1 });
    const cave = R.yes(.6) ? 1.9 : 0; E.mesa(x0, a, h1, 0, { slope: .2, bits: [['window', (x0 + a) / 2, h1 * .5, .5, .45]] }); if (cave) { E.mesa(z, z + w2, h2, [cave, min(1.5, h2 - .6)]); b.line(R.pick(['sweeper', 'mini']), z + cave * .55, 0); } else E.mesa(z, z + w2, h2, 0, { slope: .2 });
    b.span(K.beam[0], a - .1, h1 - .12, z + .1, h2 - .12, R.pick([5, 6]), { h: .2, snap: K.beam[0] === 'tile' ? 420 : 170, sag: .4 }); const mid = a + gap / 2, M = choose(E, gap - 1.6, h1 - .75, 1); if (M[0]) E.place(M[0], mid - M[0].w / 2, 0); else { b.line(R.pick(['sweeper', 'mini+mini', E.mid()]), mid - .9, 0); if (R.yes(.6)) b.put('tnt', mid + 1, 0); } const r = rest(E, z + w2 + 1.2, 25); tail(E, r); sky(E, a, z);
  };
  /* inside a mountain */
  P.hall = E => {
    const { R, b } = E, fy = R.pick([0, 0, .5]), L = choose(E, 8.2, 4.6, 3), w = max(4.4, width(L) + 1.6), tall = max(2.6, ...L.map(g => g.t - max(0, g.y))), ch = min(5.4, tall + R.of(.9, 1.4)), x0 = R.of(11, 12.2); let x = row(E, L, x0 + .9, fy); if (width(L) < 3.2) { const m = x + 1.5; b.line(E.mid(), m, fy); x = m + .8; } const x1 = max(x + .5, x0 + w), top = E.hall(x0, x1, fy, ch, { bits: [['lamp', x0 + 1.9, fy + ch + .5], ['lamp', x1 - 1.2, fy + ch + .5], ['sign', x1 + .5, fy + 1.4, 'KEEP IT IN', 1.3, .42]] });
    const lim = Levels.ceilingAt(E.lv, (x0 + x1) / 2) - 1.2, U = choose(E, 4.4, max(0, lim - top), 1, g => g.bots.length); if (U[0]) E.place(U[0], R.of(x0 + 1.6, max(x0 + 1.7, x1 - U[0].w - .4)), top); else if (top < lim) { b.line(guard(E), x0 + 2.2, top); if (x1 - x0 > 5) b.line('mini', x1 - 1, top); } if (R.yes(.6) && ch > 3.2) for (let i = 0; i < 12; i++) { const wx = x0 + R.of(.25, .85) * (x1 - x0), roof = max(fy, ...[...E.lv.items, ...E.lv.bots].filter(o => !o.cut && o.style !== 'land' && abs(o.x - wx) < (o.w || BOT[o.k].w) / 2 + .8 && o.y < fy + ch).map(o => o.y + (o.h || BOT[o.k].h) / 2)); if (fy + ch - roof > 2.3) { E.weight(wx, fy + ch - 1.9, fy + ch + .1); break; } } if (R.yes(.6)) front(E, x0 - .2); const r = rest(E, x1 + 2.6, 25); tail(E, r, 25.6);
  };
  /* one on top of another: every piece gets a floor of its own */
  P.storeys = E => {
    const { R, b, K } = E, L = choose(E, 6.6, 3.7, 3, g => !g.arm && !g.hung).sort((p, q) => q.w - p.w); if (!L.length) return P.castle(E); const cx = R.of(14.4, 15.8), t = .8; let y = 0; L.forEach((g, i) => { const hgt = g.t - max(0, g.y); E.place(g, cx - g.w / 2, y); if (i === L.length - 1 && y + hgt > 5.4) { y += hgt; return; } const h = max(1.3, hgt + .22), half = max(L[i + 1] ? L[i + 1].w / 2 + .2 : 0, g.w / 2 + t / 2 + .18), n = max(1, round(h / 1.1)); for (const s of [-1, 1]) for (let k = 0; k < n; k++) b.put(K.block[0], cx + s * half, y + k * h / n, { w: t, h: h / n }); y = b.put(K.beam[0], cx, y + h, { w: half * 2 + t + .3, h: .36, strong: true, heavy: 1.4 }); if (i === L.length - 1) { b.line(guard(E), cx - half * .5, y); b.line('mini', cx + half * .5, y); } });
    front(E, cx - L[0].w / 2 - 1.2); const r = rest(E, cx + L[0].w / 2 + 2.4, 25); tail(E, r); if (R.yes(.6)) sky(E, cx - 6, cx - 3, 3.6);
  };
  /* a whole skyline of towers, with planks from roof to roof */
  P.skyline = E => {
    const { R, b, K } = E, L = choose(E, 5, 5, 1), x0 = R.of(9.6, 10.6); let x = x0; if (L[0]) { E.place(L[0], x, 0); x = L[0].r + 1; } const N = 25.4 - x > 11 ? 3 : 2, tops = []; rep(N, i => { const m = x + 1.7, n = [2, 3, 2][i] + (R.yes(.3) ? 1 : 0), who = Array.from({ length: n }, (_, f) => f === 0 ? R.pick(['sweeper', E.mid(), 'mini+mini']) : R.pick(['mini', '-', 'sweeper'])); const y = E.tower(m, 0, [...who, '-'], { lid: 0 }); tops.push([m, y]); if (R.yes(.75)) b.line(R.pick(['mini', 'sweeper']), m, y); x = m + 1.7 + R.of(.9, 1.5); });
    rest(E, x, 24.8); sky(E, x0, x0 + 5, 6);
  };
  /* hung up out of reach */
  P.swing = E => {
    const { R, b, K } = E, L = choose(E, 4.2, 3.2, 2, g => !g.fixed && !g.arm && !g.hung && g.items.length < 9), x0 = R.of(10.4, 11.4); let x = x0; if (!L.length) return P.gorge(E); const decks = []; L.forEach((g, i) => { const y = R.of(2.6, 3.8) + i * .5, w = max(2.8, g.w + 1), m = x + w / 2; b.hang(K.beam[0], m, y, max(9.8, y + g.t + 2), { w, h: .3, two: true, strong: true, heavy: 1.6 }); E.place(g, m - g.w / 2, y + .3); decks.push([m, w]); x += w + R.of(1, 1.6); });
    for (const [m, w] of decks) { const k = R(); if (k < .4) E.arcade(m - 1.7, 1, 0, [R.pick(['sweeper', 'mini', 'max'])]); else if (k < .8) E.tower(m, 0, [E.mid(), '-'], { lid: 1 }); else b.line('sweeper+mini', m, 0); } if (R.yes(.6)) front(E, x0); const r = rest(E, x + .2, 25); tail(E, r);
  };
  /* one big step pyramid with rooms in it */
  P.ziggurat = E => {
    const { R, b, K } = E, L = choose(E, 5, 4, 1), top = L[0] ? L[0].w + .5 : 2.6, cx = R.of(15.4, 16.6), n = R.pick([2, 2, 3]), BW = max(1, min(1.2, K.block[1])), BH = max(.95, K.block[2]); let y = 0; for (let f = 0; f < n; f++) { const w = top + (n - f) * 2.6, rooms = max(1, round((w - 1.4) / 3)), who = Array.from({ length: rooms }, () => R.pick(['sweeper', 'mini', 'mini+mini', f ? 'mini' : E.mid()])).map(k => E.wide(k) > 1.75 ? 'sweeper' : k), cells = w - (rooms + 1) * BW, cw = cells / rooms, h = max(BH, ...who.map(k => max(...k.split('+').map(q => BOT[q].h)) + .16)); rep(rooms + 1, i => { const x = cx - w / 2 + BW / 2 + i * (BW + cw); b.put(K.block[0], x, y, { w: BW, h }); if (i < rooms) { if (cw > 1.25) b.line(who[i], x + BW / 2 + cw / 2, y); } }); const m = max(1, round(w / 5)); rep(rooms, i => { const l = cx - w / 2 + (i === 0 ? 0 : BW / 2 + i * (BW + cw)), r = cx - w / 2 + (i === rooms - 1 ? w : BW / 2 + (i + 1) * (BW + cw)); b.put(K.beam[0], (l + r) / 2, y + h, { w: r - l - .02, h: .3, strong: true }); }); y += h + .3; }
    if (L[0]) E.place(L[0], cx - L[0].w / 2, y); else E.cap(cx, y); const w0 = top + n * 2.6; front(E, cx - w0 / 2 - .2); const r = rest(E, cx + w0 / 2 + 1, 25); tail(E, r); sky(E, cx - w0 / 2 - 3, cx - 2, 4.6);
  };

  /* ---------------- where the floor is under water ---------------- */
  /* boats first, then an island with a cave above the water line */
  function boats(E, x, far) {
    const L = E.G.filter(g => g.boat || g.big || g.y < .1 && !g.used && g.fixed); let w = L.reduce((q, g) => q + g.w + .8, 0); for (const g of L.slice().sort((p, q) => p.worth - q.worth)) if (x + w > far && !g.big) { E.gone(g); g.used = 1; w -= g.w + .8; }       // whoever is in charge always gets a berth
    L.sort((p, q) => p.l - q.l); for (const g of L) { if (g.gone) continue; E.place(g, x, 0); g.used = 1; x = g.r + E.R.of(.6, 1.1); } return x;
  }
  const divers = (E, x0, x1) => { const { R, b, lv } = E; if (Levels.crew(E.def.world).all.has('diver') && R.yes(.5)) b.bot('diver', R.of(x0, x1), 0); };
  P.cove = E => {
    const { R, b, wet } = E, keepAll = E.G.reduce((s, g) => s + g.w, 0); let x = boats(E, R.of(7.6, 8.6), 17.4); x = max(x + .4, 14); const h1 = wet + .35, L = choose(E, 4.6, 4.4, 2), w1 = L[0] ? L[0].w + .9 : 2.8, w2 = L[1] ? L[1].w + .9 : 3, h2 = R.of(1.9, 2.3), cave = R.of(1.8, 2.3); E.steps(x, [[w1, h1, 0], [w2, h2, cave]], { bits: [['port', x + w1 * .5, h1 * .5, .3], ['port', x + w1 + w2 * .6, h1 * .7, .34]] }); if (L[0]) E.place(L[0], x + .45, h1); else E.keep(x + w1 / 2, h1, R.int(1, 2), guard(E)); b.line(R.pick(['sweeper', 'mini']), x + w1 + cave * .55, h1); if (L[1]) E.place(L[1], x + w1 + .45, h1 + h2); else E.tower(x + w1 + w2 / 2, h1 + h2, ['mini', '-'], { lid: 1 }); for (const g of E.G) if (!g.used) E.gone(g); sky(E, 8, 13, 5); divers(E, 9, x - 1);
  };
  /* two sea forts and a rope bridge over the boats */
  P.seafort = E => {
    const { R, b, wet, K } = E, h1 = wet + R.of(.5, 1.1), h2 = h1 + R.of(0, 1), x0 = R.of(7.8, 8.6), w1 = 2.6; E.mesa(x0, x0 + w1, h1, 0, { slope: .25, bits: [['port', x0 + w1 / 2, h1 * .55, .32]] }); E.keep(x0 + w1 / 2, h1, R.int(1, 2), guard(E)); let x = boats(E, x0 + w1 + .9, 19); x = max(x + .2, x0 + w1 + 5); const L = choose(E, 5.4, 4.8, 1), w2 = L[0] ? L[0].w + .9 : 3.2; E.mesa(x, x + w2, h2, 0, { slope: .25, bits: [['port', x + w2 / 2, h2 * .55, .34]] }); if (L[0]) E.place(L[0], x + .45, h2); else E.tower(x + w2 / 2, h2, [E.pair(), '-'], { lid: 1 }); const g = x - x0 - w1; if (g < 9 && max(...E.G.filter(q => q.boat && !q.gone).map(q => q.t), 0) < min(h1, h2) - .5) b.span(K.beam[0], x0 + w1 - .1, h1 - .12, x + .1, h2 - .12, max(5, round(g / 1.2)), { h: .2, snap: 190, sag: .45 }); for (const q of E.G) if (!q.used) E.gone(q); divers(E, x0 + 3.4, x - .8); if (x + w2 < 23) { E.mesa(x + w2 + 1.4, x + w2 + 3.2, h1, 0, { slope: .2 }); b.line(guard(E), x + w2 + 2.3, h1); }
  };
  /* everything on stilts */
  P.stilts = E => {
    const { R, b, wet, K, lv } = E, st = { 10: 'pier', 11: 'scaffold', 12: 'coral', 13: 'tile' }[lv.world] || 'pier', h = wet + R.of(.6, 1.1), L = choose(E, 9, 5.2, 3), W = max(6.4, width(L) + .9), n = round(W / 3.3), g = W / n; let x0 = boats(E, R.of(7.4, 8.4), 25 - W) + .5; x0 = max(x0, 9.6); rep(n + 1, i => b.prop(st, x0 + i * g, 0, .6, h)); rep(n, i => b.put(K.beam[0], x0 + (i + .5) * g, h, { w: g - .02 + (i === 0 || i === n - 1 ? .3 : 0) * 0, h: .3, strong: true })); let x = row(E, L, x0 + .5, h + .3); if (x0 + W - x > 2.8) E.keep(x0 + W - 1.3, h + .3, R.int(1, 2), guard(E)); else if (x0 + W - x > 1.2) b.line('mini', x0 + W - .6, h + .3);
    rep(n, i => { if (R.yes(.6)) { const w = min(2.4, g - .9); if (w > 1.6) { const y = b.raft(x0 + (i + .5) * g, w); b.line(R.pick(['mini', 'sweeper', 'tnt', 'mini']), x0 + (i + .5) * g, y); } } }); for (const q of E.G) if (!q.used) E.gone(q); divers(E, x0, x0 + W); sky(E, x0, x0 + W, 6);
  };
  /* more of a navy */
  P.fleet = E => {
    const { R, b } = E; let x = boats(E, R.of(7.2, 8), 25.6); const n = 0; if (x < 21.4) { const w = min(6, 26 - x), d = b.boat(x + w / 2, w, 1.1); E.tower(x + w / 2, d, [E.pair(), 'mini'], {}); x += w + .7; } if (x < 24) { const w = 2.6, y = b.raft(x + 1.3, w); b.line(R.pick(['sweeper', 'mini+mini', 'tnt']), x + 1.3, y); x += w + .5; } const L = choose(E, 4, 5, 1); if (L[0] && x + L[0].w + 1 < 26) { E.mesa(x + .2, x + L[0].w + 1, E.wet + .4, 0, { slope: .2 }); E.place(L[0], x + .6, E.wet + .4); } for (const q of E.G) if (!q.used) E.gone(q); sky(E, 9, 15, 5.2); sky(E, 16, 21, 5.8); divers(E, 10, 20);
  };
  P.sea = ['cove', 'seafort', 'stilts', 'fleet']; P.dry = ['hill', 'arches', 'castle', 'steps', 'gorge', 'hall', 'storeys', 'skyline', 'swing', 'ziggurat'];
  for (const k of ['sea', 'dry']) Object.defineProperty(P, k, { enumerable: false });

  /* ---------------- pieces that must stay together: the whole of Round 1, but up on something and with neighbours ---------------- */
  P.whole = E => {
    const { R, b, lv, K, G } = E, l = min(...G.map(g => g.l)), r = max(...G.map(g => g.r)), t = max(...G.map(g => g.t)); for (const g of G) g.used = 1; const h = R.pick([1.4, 1.7, 2]), solid = G.every(g => !g.wall && !g.boat && !g.seed), x0 = max(l - .5, 9.6), dx = x0 - (l - .5) + R.of(0, .8); if (solid && t + h < 10.4 && r - l < 14.4) { for (const g of G) shiftAll(lv, g, dx, h); for (const o of lv.items) if (Levels.kit.isSwitch(o)) { o.x += dx; o.y += h * .6; } const q = l - .5 + dx, z = min(26, r + .5 + dx), deep = R.of(2.4, 3.2); E.mesa(q, z, h, h > 1.5 ? [deep, h - .45] : 0, { bits: [['lamp', z - 1, h * .55]] }); if (h > 1.5) b.line(R.pick(['sweeper', 'mini', 'mini+tnt']), q + deep * .5, 0); if (z < 22.6) { const m = z + 2; R.yes(.5) ? E.tower(m, 0, [E.mid(), 'mini']) : E.keep(m, 0, R.int(2, 4), guard(E)); } if (q > 10.4) front(E, q); }
    else {                                                                 // something here cannot be moved, so everything else moves in around it
      const z = r + 1.1, busy = (x0, x1, y0, y1) => [...lv.items, ...lv.bots].some(o => { const w = (o.w || BOT[o.k].w) / 2, h = (o.h || BOT[o.k].h) / 2; return o.x - w < x1 && o.x + w > x0 && o.y - h < y1 && o.y + h > y0; }); let n = 0;
      if (l > 11.4) { const c = l - 1.7; if (l > 13.6 && R.yes(.6)) E.tower(l - 2.6, 0, [E.pair(), guard(E)]); else R.yes(.6) ? E.keep(c, 0, R.int(2, 4), guard(E)) : E.wall(c, 0, 3); n++; } if (z < 22.4) { tail(E, z, 25.8); n++; }
      const most = lv.bots.length > 6 ? 2 : lv.bots.length > 4 ? 3 : 4; for (let k = 0; k < 60 && n < most; k++) { const x = R.of(9.6, 23), kind = R.pick(['arch', 'tower', 'keep', 'deck']), w = kind === 'keep' ? 1.3 : 2.1, top = kind === 'deck' ? 0 : 4.4; if (kind === 'deck') { const y = R.of(4.2, 6.6); if (busy(x - 1.9, x + 1.9, y - .5, 9.4) || y > Levels.ceilingAt(lv, x) - 1.2) continue; b.hang(K.beam[0], x, y, 9.8, { w: 3, h: .28, two: true, strong: true }); b.line(R.pick(['mini+mini', 'sweeper', 'sweeper+mini']), x, y + .28); n++; continue; } if (busy(x - w - .3, x + w + .3, 0, top)) continue; n++; if (kind === 'arch') { E.arcade(x - 1.7, 1, 0, [R.pick(['sweeper', 'mini'])]); b.line(guard(E), x, 1.67 + K.beam[1]); } else if (kind === 'tower') E.tower(x, 0, [E.pair(), guard(E)]); else E.keep(x, 0, R.int(2, 3), guard(E)); }
      sky(E, l, r, min(8, t + .6)); }
  };
  /* sealed rooms in a hill of their own, and a new pair of socks that leads there */
  P.warren = E => {
    const { R, b, lv, K, G } = E, l = min(...G.map(g => g.l)), r = max(...G.map(g => g.r)); for (const g of G) g.used = 1; const room = 25.8 - r, L = Math.PI, UP = L / 2, over = lv.tunnels.map(t => [t.a, t.b]).flat();
    const free = (x, y) => over.every(m => hypot(m[0] - x, m[1] - y) > 2.2) && [...lv.items, ...lv.bots].every(o => abs(o.x - x) > (o.w || BOT[o.k].w) / 2 + 1 || abs(o.y - y) > (o.h || BOT[o.k].h) / 2 + 1), inside = (x, y) => { const k = R.pick(['mini+tnt', 'sweeper', 'mini', 'sweeper+mini']); b.line(k, x, y); };
    if (room > 4.6) {                                                      // round the back
      const x0 = r + 1, w = min(6, 25.8 - x0), h = R.of(3.6, 4.4), c0 = x0 + 1, c1 = x0 + w - .9; b.land(K.land, [[x0, 0], [x0 + .1, h * .7], [x0 + .9, h], [x0 + w - .9, h + .2], [x0 + w - .1, h * .6], [x0 + w + .2, 0]], { holes: [[[c0, .6], [c0, 2.2], [c0 + .6, 2.7], [c1 - .4, 2.7], [c1, 2.2], [c1, .6]]], bits: [['lamp', x0 + w / 2, h - .5]] }); inside((c0 + c1) / 2 - .35, .6); b.line(guard(E), x0 + w / 2 - .6, h + .02);
      for (let i = 0; i < 40; i++) { const x = R.of(8.6, 21), y = R.of(3.4, 8.2); if (free(x, y) && y < Levels.ceilingAt(lv, x) - 1) { lv.tunnels.push({ a: [x, y, R.pick([L, L, UP])], b: [c1 - .5, 1.6, L] }); break; } }
    } else { const x0 = max(9, l - 1.6), y = R.of(5.6, 7), w = 4.4; for (let i = 0; i < 60; i++) { const x = R.of(9.5, 20), yy = R.of(5, 7.6); if ([...lv.items, ...lv.bots].every(o => abs(o.x - x - w / 2) > (o.w || BOT[o.k].w) / 2 + w / 2 + .5 || abs(o.y - yy - 1.2) > (o.h || BOT[o.k].h) / 2 + 1.9) && over.every(m => abs(m[0] - x - w / 2) > w / 2 + 1.4 || abs(m[1] - yy - 1.2) > 2.4)) { b.land(K.land, [[x, yy + .4], [x + .1, yy + 1.8], [x + .8, yy + 2.6], [x + w - .7, yy + 2.6], [x + w, yy + 1.7], [x + w - .2, yy + .3], [x + w - 1, yy], [x + .8, yy]], { holes: [[[x + .6, yy + .5], [x + .6, yy + 1.7], [x + 1, yy + 2.1], [x + w - .9, yy + 2.1], [x + w - .5, yy + 1.6], [x + w - .5, yy + .5]]] }); inside(x + w / 2 - .4, yy + .5); for (let j = 0; j < 40; j++) { const a = R.of(8.6, 22), c = R.of(1.2, 8); if (free(a, c) && c < Levels.ceilingAt(lv, a) - 1) { lv.tunnels.push({ a: [a, c, c < 2 ? L : R.pick([L, UP])], b: [x + w - 1, yy + 1.25, L] }); break; } } break; } } }
    if (l > 11) front(E, l);
  };
  /* little round worlds: the whole sky turned about, more people living on every one, and one more to live on */
  P.orbit = E => {
    const { R, b, lv, K } = E, PL = lv.planets, near = Levels.kit.near, turn = (i, deg) => { const p = PL[i], t = -deg * PI / 180, c = cos(t), s = sin(t); for (const L of [lv.items, lv.bots]) for (const o of L) { if (o.orbit || near(lv, o) !== i) continue; const x = o.x - p.x, y = o.y - p.y; o.x = p.x + x * c - y * s; o.y = p.y + x * s + y * c; o.a = (o.a || 0) + t; o.lean = true; } };
    if (R.yes(.6)) { let l = 1e9, r = -1e9; for (const p of PL) { l = min(l, p.x - p.r); r = max(r, p.x + p.r); } const m = max(l, 9) + r; for (const p of PL) p.x = m - p.x; for (const L of [lv.items, lv.bots]) for (const o of L) { o.x = m - o.x; o.a = -(o.a || 0); if (o.orbit) o.orbit = { ...o.orbit, cx: m - o.orbit.cx, speed: -o.orbit.speed, phase: PI - o.orbit.phase }; } }
    PL.forEach((p, i) => turn(i, R.of(-40, 40))); const homes = PL.length, all = () => [...lv.items, ...lv.bots];
    if (PL.length < 4) for (let k = 0; k < 90; k++) { const r = R.of(.85, 1.35), x = R.of(10, 23), y = R.of(1.8, 9.2); if (PL.every(p => hypot(p.x - x, p.y - y) - p.r - r > 2.9) && all().every(o => hypot(o.x - x, o.y - y) - r > 1.7 + hypot(o.w || BOT[o.k].w, o.h || BOT[o.k].h) / 2) && hypot(x - 2.7, y - 2.6) - r > 5) { PL.push({ x, y, r, pull: 30, reach: r + 4.1, style: PL[0].style }); break; } }
    PL.forEach((p, i) => { const mine = all().filter(o => !o.orbit && near(lv, o) === i).map(o => { const a = atan2(o.x - p.x, o.y - p.y) * 180 / PI, w = (o.w || BOT[o.k].w) / 2 + .1; return [a, w / max(p.r, hypot(o.x - p.x, o.y - p.y) - (o.h || BOT[o.k].h) / 2) * 180 / PI]; }), fits = (a, w) => mine.every(([q, v]) => abs(((a - q) % 360 + 540) % 360 - 180) > v + w); let put = 0; const most = i < homes ? 1 : 2; for (let k = 0; k < 26 && put < most; k++) { const a = R.of(-150, 60), kind = R.pick(['keep', 'hut', 'pile', 'keep', 'bot']), half = kind === 'bot' ? .8 : kind === 'hut' ? 1.7 : 1.2, w = half / p.r * 180 / PI; if (w > 80 || !fits(a, w)) continue; mine.push([a, w]); put++;
      if (kind === 'keep') b.on(i, a, () => { let y = 0; rep(R.int(1, 2), () => { y = b.put('rock', 0, y, { w: 1.3, h: .8 }); }); b.line(guard(E), 0, y); }); else if (kind === 'hut') b.on(i, a, () => { const y = b.hut('can', 0, 0, 1.9, 'slab', { post: { w: .6, h: 1 }, roof: { w: 2.8 } }); b.line(R.pick(['mini', 'sweeper']), 0, .02); if (R.yes(.6)) b.line('mini', 0, y); }); else if (kind === 'pile') b.on(i, a, () => { const y = b.stack('rock', 0, 0, 2, { w: 1.2 }); b.put('boulder', 0, y); }); else b.on(i, a, () => b.line(R.pick(['sweeper', 'mini', 'scrap']), 0, 0)); } });
    if (R.yes(.3) && !lv.items.some(o => o.orbit)) { const p = R.pick(PL); }
  };
  /* the stopper and the snow globe, for people who thought they had seen those */
  P.odd = E => {
    const { R, b, lv } = E; if (lv.drain) { const D = lv.drain, t = R.of(150, 220) * PI / 180, c = cos(t), s = sin(t); for (const L of [lv.items, lv.bots]) for (const o of L) { if (o.k === 'plug') continue; const x = o.x - D.x, y = o.y - D.y; o.x = D.x + x * c - y * s; o.y = D.y + x * s + y * c; o.a = (o.a || 0) + t; o.lean = true; } rep(3, i => { const a = R.of(0, 2 * PI), d = R.of(3.2, 5); const x = D.x + cos(a) * d, y = D.y + sin(a) * d; if ([...lv.items, ...lv.bots].every(o => hypot(o.x - x, o.y - y) > 2.1) && y > .8 && y < 9.6) b.perch(R.pick(['mini', 'sweeper', 'scrap']), x, y, a + PI / 2 + R.of(-.3, .3), 2); }); b.put('boulder', D.x - 2.2, D.y + 2.6); }
    else { const G = lv.globe, t = R.of(8, 24) * PI / 180, c = cos(t), s = sin(t); for (const L of [lv.items, lv.bots]) for (const o of L) { const x = o.x - G.x, y = o.y - G.y; o.x = G.x + x * c - y * s; o.y = G.y + x * s + y * c; o.a = (o.a || 0) + t; o.lean = true; } b.inside(28, () => { b.put('slab', 0, 0, { w: 1.6 }); b.bot('sweeper', 0, .32); }); b.inside(-38, () => b.bot(R.pick(['scrap', 'max', 'sweeper']), 0, 0)); }
  };
  const shiftAll = (lv, g, dx, dy) => Levels.kit.shift(lv, g, dx, dy);
  return Levels;
});
