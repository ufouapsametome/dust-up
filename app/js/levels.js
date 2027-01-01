/* Dust-Up: every level, built from small stacking helpers.
   put() sets a thing down at height y and returns the height of its top, so stacks read top to bottom. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { let d = {}; try { d = require('./data.js'); } catch (e) { /* not made yet */ } require('./tricks.js'); require('./wild.js'); require('./wild2.js'); require('./gears.js'); require('./gears2.js'); require('./gears3.js'); require('./gears4.js'); require('./parcel_rules.js'); require('./parcel_more.js'); require('./gears5.js'); require('./gears56.js'); require('./gears6.js'); require('./tidetv_rules.js'); require('./gears7.js'); try { require('./rectall_rules.js'); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } /* RECTALL */ require('./shag_rules.js'); require('./parcel2_rules.js'); require('./shag_more_rules.js'); module.exports = make(require('./sim.js'), d); for (const f of ['space', 'tide', 'tv', 'yard', 'fridge', 'more1', 'more2', 'more3', 'more4', 'more5', 'more6', 'show', 'show2', 'clock1', 'clock2', 'clock3', 'clock4', 'tweak1', 'clock5', 'clock56', 'clock6', 'tidetv_levels', 'clock8', 'clock7']) try { require(`./${f}.js`); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND' || !String(e.message).includes(`./${f}.js`)) throw e; } try { require('./rectall_levels.js'); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } /* RECTALL */ try { require('./rectall_levels2.js'); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } /* RECTALL 2 */ for (const f of ['parcel_levels', 'parcel2_levels', 'shag_levels', 'shag_more_levels', 'rectall3_levels']) require(`./${f}.js`); module.exports.sort(); require('./round2.js'); require('./plans.js'); require('./bonus_levels.js'); require('./order.js'); }
  else root.Levels = make(root.Sim, root.DustData || {});
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, DATA) {
  'use strict';
  const { KIND, BOT } = Sim;

  /* everything that can be asked for when something is being built; c is where it all goes: { items, bots, ropes, pins, def, seed } */
  function tools(ctx) {
    const { items, bots, ropes, def } = ctx; ctx.next = () => ctx.seed++;
    const b = {
      put(k, x, y, o = {}) {
        const d = KIND[k], w = o.w || d.w || d.r * 2, h = o.h || d.h || d.r * 2;
        items.push({ k, x, y: y + h / 2, w, h, a: o.a || 0, seed: o.seed || ctx.seed++, fixed: !!o.fixed, style: o.style, deco: o.deco, weak: !!o.weak, heavy: o.heavy, strong: o.strong, orbit: o.orbit, ...o.with });
        return y + h;
      },
      stack(k, x, y, count, o) { for (let i = 0; i < count; i++) y = b.put(k, x, y, o); return y; },
      row(k, xs, y, o) { let t = y; for (const x of xs) t = b.put(k, x, y, o); return t; },
      /* set down exactly here, at this angle */
      lay(k, x, y, a, o = {}) { const d = KIND[k]; items.push({ k, x, y, w: o.w || d.w || d.r * 2, h: o.h || d.h || d.r * 2, a, seed: o.seed || ctx.seed++, weak: !!o.weak, heavy: o.heavy, strong: o.strong }); },
      /* scenery that never moves */
      prop(style, x, y, w, h, a) { items.push({ k: 'prop', x, y: y + h / 2, w, h, a: a || 0, seed: ctx.seed++, fixed: true, style }); return y + h; },
      /* two uprights and a roof */
      hut(post, x, y, gap, roof, o = {}) {
        const t = b.put(post, x - gap / 2, y, o.post); b.put(post, x + gap / 2, y, o.post);
        return b.put(roof, x, t, o.roof);
      },
      bot(k, x, y, o = {}) { bots.push({ k, x, y: y + BOT[k].h / 2, a: o.a || 0, hpk: o.hpk, roam: o.roam, hat: o.hat, wet: o.wet }); return y + BOT[k].h; },
      /* a robot or a thing, whichever it is; several side by side with a plus between them, and a minus for nothing */
      any(k, x, y, o) { return BOT[k] ? b.bot(k, x, y, o) : b.put(k, x, y, o); },
      line(who, x, y, gap = .16) { const l = who.split('+').filter(k => k !== '-'), w = l.map(k => (BOT[k] || KIND[k]).w || KIND[k].r * 2); let q = x - (w.reduce((s, v) => s + v, 0) + gap * (l.length - 1)) / 2, t = y; l.forEach((k, i) => { t = Math.max(t, b.any(k, q + w[i] / 2, y)); q += w[i] + gap; }); return t; },
      /* storeys: who is on each floor, from the ground up, and the last ones on the roof. weak: [floor, side] is the cracked post */
      floors(post, x, y, gap, roof, w, who, o = {}) {
        const l = who.split(' '), d = KIND[post], q = o.post || {}; l.forEach((k, f) => { b.line(k, x, y); if (f === l.length - 1) return; const g = gap - f * (o.in || 0); for (const s of [-1, 1]) b.put(post, x + s * g / 2, y, { ...q, weak: !!o.weak && o.weak[0] === f && o.weak[1] === s }); y = b.put(roof, x, y + (q.h || d.h), { w: w - f * (o.in || 0), ...o.roof }); });
        return y;
      },
      /* a heap, wide at the bottom, with somebody on top */
      pyramid(k, x, y, n, who = '-', o = {}) { const d = KIND[k], w = (o.w || d.w || d.r * 2) + .03; for (; n > 0; n--) y = b.row(k, Array.from({ length: n }, (_, i) => x + (i - (n - 1) / 2) * w), y, o); b.line(who, x, y); return y; },
      wall(k, x, y, cols, rows, o = {}) { const w = (o.w || KIND[k].w) + .02; for (let r = 0; r < rows; r++) y = b.row(k, Array.from({ length: cols }, (_, i) => x + (i - (cols - 1) / 2) * w), y, o); return y; },
      /* a loose shelf lying on two nails: knock it and it tips */
      shelf(x, y, w, k = 'pencil') { for (const q of [-1, 1]) items.push({ k: 'prop', x: x + q * (w / 2 - .45), y: y - .11, w: .2, h: .22, a: 0, seed: ctx.seed++, fixed: true, style: 'nail' }); return b.put(k, x, y, { w }); },
      /* build on a round world: everything made inside fn is wrapped onto planet i, deg degrees clockwise from its top */
      on(i, deg, fn) {
        const p = def.planets[i], t = deg * Math.PI / 180, c = Math.cos(t), q = Math.sin(t), n = [items.length, bots.length]; fn();
        [items, bots].forEach((l, j) => { for (let k = n[j]; k < l.length; k++) { const o = l[k], w = o.w || BOT[o.k].w, h = o.h || BOT[o.k].h; let y = o.y; if (y - h / 2 < 0.02) { const m = Math.max(0, Math.abs(o.x) - w / 2); y += Math.sqrt(p.r * p.r - m * m) - p.r; } const x = o.x, H = p.r + y; o.x = p.x + q * H + c * x; o.y = p.y + c * H - q * x; o.a = (o.a || 0) - t; o.lean = true; } });
      },
      /* build on the inside of a glass ball: deg degrees round from the bottom, up is toward the middle */
      inside(deg, fn) {
        const G = def.globe, t = deg * Math.PI / 180, c = Math.cos(t), q = Math.sin(t), n = [items.length, bots.length]; fn(); const made = [...items.slice(n[0]), ...bots.slice(n[1])], size = o => [o.w || BOT[o.k].w, o.h || BOT[o.k].h], sag = o => { const m = Math.abs(o.x) + size(o)[0] / 2; return G.r - Math.sqrt(Math.max(0, G.r * G.r - m * m)); }, low = o => o.y - size(o)[1] / 2 < 0.02; let up = 0; for (const o of made) if (low(o)) up = Math.max(up, sag(o));
        for (const o of made) { const H = G.r - o.y - (low(o) ? sag(o) : up) - 0.01, x = o.x; o.x = G.x + q * H + c * x; o.y = G.y - c * H + q * x; o.a = (o.a || 0) + t; o.lean = true; }
      },
      /* the big red switch, a round window in the wall, and a charging satellite going round and round */
      lever(x, y, a) { items.push({ k: 'prop', x, y, w: .7, h: .8, a: a || 0, seed: ctx.seed++, fixed: true, style: 'switch' }); },
      plug(x, y) { items.push({ k: 'plug', x, y, w: 1.5, h: 1.5, a: 0, seed: ctx.seed++ }); },
      /* a ledge hanging in nothing, at any angle */
      float(style, x, y, w, a = 0, h = .3) { items.push({ k: 'prop', x, y, w, h, a, seed: ctx.seed++, fixed: true, style }); },
      /* a robot standing on a floating bit of wire, whichever way up that is */
      perch(kind, x, y, a, w) { const h = BOT[kind].h / 2 + .16; b.float('wire', x, y, w, a); b.bot(kind, x - Math.sin(a) * h, y + Math.cos(a) * h - BOT[kind].h / 2, { a }); },
      window(x, y, h = 2.6, o = {}) { items.push({ k: 'window', x, y: y + h / 2, w: .3, h, a: 0, seed: ctx.seed++, strong: o.strong, weak: false }); return y + h; },
      sat(cx, cy, rx, ry, speed, phase = 0) { items.push({ k: 'satellite', x: cx + rx * Math.cos(phase), y: cy + ry * Math.sin(phase), w: 1.7, h: .55, a: 0, seed: ctx.seed++, orbit: { cx, cy, rx, ry, speed, phase } }); },
      /* a tilted ledge with balls lined up behind one small stopper */
      chute(style, cx, y, w, tilt, ball, n, stop, so = {}) {
        const th = .24, r = KIND[ball].r, c = Math.cos(tilt), q = Math.sin(tilt), at = (lx, ly) => [cx + lx * c - ly * q, y + th / 2 + lx * q + ly * c];
        items.push({ k: 'prop', x: cx, y: y + th / 2, w, h: th, a: tilt, seed: ctx.seed++, fixed: true, style });
        const sw = so.w || KIND[stop].w, sh = so.h || KIND[stop].h, x0 = w / 2 - sw - .12;
        for (let i = 0; i < n; i++) { const [x1, y1] = at(x0 - r - i * (2 * r + .01), th / 2 + r); b.lay(ball, x1, y1, 0); }
        const [sx, sy] = at(x0 + sw / 2 + .01, th / 2 + sh / 2); b.lay(stop, sx, sy, tilt, { ...so, w: sw, h: sh, weak: true });
      },
      /* ---- water: a hull floating at the surface; returns the height of its deck ---- */
      boat(x, w = 4.6, h = .8, o = {}) { const W = def.water.y, y = W - h * (o.low || .5); return b.put('hull', x, y, { ...o, w, h }); },
      raft(x, w = 3.6, o = {}) { return b.put('raft', x, def.water.y - .2, { ...o, w }); },
      /* anything that does something when it is hit: a faucet, a pause button, a buzzer, a rain cloud, a pole switch */
      push(style, x, y, a = 0, w = .9, h = .9) { items.push({ k: 'prop', x, y, w, h, a, seed: ctx.seed++, fixed: true, style }); },
      /* hung from a rope, or from two; the ropes go straight up unless told where to */
      hang(k, x, y, up, o = {}) { const t = b.put(k, x, y, o), i = items.length - 1, it = items[i], n = o.two === undefined ? it.w > 1.7 : o.two, L = n ? [-it.w * .4, it.w * .4] : [0]; for (const q of L) ropes.push({ i, at: [q, it.h / 2 - .02], a: [x + q * (o.narrow || 1) + (o.lean || 0), up] }); return t; },
      /* tied down to the bottom instead, for things that would rather float */
      tie(k, x, y, o = {}) { const t = b.put(k, x, y, o), i = items.length - 1, it = items[i]; ropes.push({ i, at: [0, -it.h / 2 + .02], a: [x + (o.lean || 0), .02] }); return t; },
      /* stuck to the door by a magnet until something knocks it off */
      pin(k, x, y, o = {}) { return b.put(k, x, y, { ...o, with: { pin: true } }); },
      /* a magnet: pinned where it is, or loose */
      mag(x, y, o = {}) { items.push({ k: o.coil ? 'coil' : 'magnet', x, y, w: o.coil ? 1.5 : .84, h: o.coil ? .9 : .84, a: 0, seed: ctx.seed++, pin: !o.loose && !o.coil, R: o.R, pull: o.pull }); },
      /* a robot stuck to the underside of a magnet */
      under(k, x, y, o) { return b.bot(k, x, y - .42 - BOT[k].h, o); },
      letter(ch, x, y, pol, o = {}) { return b.put('letter', x, y, { ...o, with: { ch, pol } }); },
      /* something waiting to grow: a gourd, a vine or a shroom */
      seed(grows, x, y = 0, o = {}) { return b.put('pip', x, y, { with: { grows, ...o } }); },
      belt(x, y, w, v = 2.4) { items.push({ k: 'prop', x, y: y - .2, w, h: .4, a: 0, seed: ctx.seed++, fixed: true, style: 'belt', v }); return y; },
      trap(x, y, w = 2.2, n = 1) { items.push({ k: 'prop', x, y: y - .12, w, h: .24, a: 0, seed: n, fixed: true, style: 'trap' }); return y; },
      arm(x, y, w = 4, spin = 1, a = 0) { items.push({ k: 'arm', x, y, w, h: .3, a, seed: ctx.seed++, spin }); },
      /* a lost sock, tucked somewhere odd */
      sock(x, y) { ctx.sock = { x, y }; }
    };
    for (const f of [].concat(Sim.X.tools || [])) f(b, ctx); return b;
  }

  function build(def, n, two) {
    if (def.n0 !== undefined) n = def.n0;                   // it has moved in the list (order.js, 10.15), and its brickwork has not
    const items = [], bots = [], ropes = [], pins = [], ctx = { items, bots, ropes, pins, def, seed: n * 97 + 5, sock: null, vent: null }; def.build(tools(ctx), !!two); const sock = ctx.sock;
    if (def.water) {                                        // every boat is trimmed: the hull sits under the middle of what it carries
      const hung = new Set(ropes.map(r => items[r.i])), mass = o => { const k = KIND[o.k], B = BOT[o.k]; return B ? B.w * B.h * B.density : (k.r ? Math.PI * o.w * o.w / 4 : o.w * o.h) * Sim.MAT[k.mat].density * (o.heavy || 1); };
      for (const h of items) { if (h.k !== 'hull' && h.k !== 'raft') continue; const top = h.y + h.h / 2 - .05; let M = 0, X = 0; for (const o of [...items, ...bots]) { if (o === h || o.fixed || o.pin || hung.has(o)) continue; const w = o.w || BOT[o.k].w, e = o.h || BOT[o.k].h; if (o.y - e / 2 < top || Math.abs(o.x - h.x) > h.w / 2 + .3) continue; const m = mass(o); M += m; X += m * o.x; } if (M) { const d = X / M - h.x, lim = h.w * .16; h.x += Math.max(-lim, Math.min(lim, d)); h.trim = +d.toFixed(2); h.load = +M.toFixed(2); } }
    }
    return frame({ ...def, ...(two ? { second: 1 } : {}), n, id: def.id, items, bots, sock, q: def.q.split(' '), goal: (DATA.CHAL || {})[def.id] || null, ...(ropes.length ? { ropes } : {}), ...(pins.length ? { pins } : {}), ...(ctx.vent ? { vent: ctx.vent } : {}), ...(ctx.lake ? { lake: ctx.lake } : {}), ...(ctx.pulleys ? { pulleys: ctx.pulleys } : {}), ...(ctx.rails ? { rails: ctx.rails } : {}) });
  }

  /* how far right and how high the picture has to reach, and how much water that needs */
  function frame(lv) {
    let right = 16, top = 0; const size = s => BOT[s.k] && BOT[s.k].w > 2 ? BOT[s.k] : s, all = [...lv.items, ...lv.bots];
    for (const s of all) { right = Math.max(right, s.x + (size(s).w || 1) / 2); top = Math.max(top, s.y + (size(s).h || 1) / 2); }
    for (const p of [...(lv.planets || []), ...(lv.globe ? [lv.globe] : [])]) { right = Math.max(right, p.x + p.r); top = Math.max(top, p.y + p.r); } for (const t of lv.tunnels || []) for (const m of [t.a, t.b]) { right = Math.max(right, m[0] + .4); top = Math.max(top, m[1] + .4); }
    if (lv.sock) { right = Math.max(right, lv.sock.x - 0.5); top = Math.max(top, lv.sock.y); }       // the sock is always in the picture
    for (const r of lv.ropes || []) top = Math.max(top, r.a[1] - 1.2); for (const r of lv.pulleys || []) top = Math.max(top, r.wa[1] + .3, r.wb[1] + .3); lv.right = right += 1.2; lv.top = top; if (lv.water) { const def = DEFS.find(d => d.id === lv.id), w = !lv.second && def && def.water || lv.water; lv.water = { ...w, x0: w.x0 || 5.3, x1: w.x1 || right - .3 }; }
    return lv;
  }

  /* a few levels start with things leaning on each other: let them find their resting place first */
  const rest = {};
  function settle(lv) {
    if (!lv.settle && !lv.water) return lv;
    const id = lv.cut || lv.id; if (!rest[id]) { const s = new Sim(lv); s.queue = []; s.loaded = null; for (const l of [s.items, s.bots]) for (const o of l) if (!o.fixed && !o.still) o.body.setAwake(true); for (let i = 0, n = lv.water ? 1500 : lv.settle === true ? 360 : lv.settle; i < n; i++) s.step(); s.after(); rest[id] = [s.items, s.bots].map(l => l.map(o => o.still || o.home || o.pin ? null : [o.x, o.y, o.a])); if (s.items.length !== lv.items.length || s.bots.length !== lv.bots.length) rest[id] = [[], []]; }
    ['items', 'bots'].forEach((k, j) => lv[k].forEach((o, i) => { const r = rest[id][j][i]; if (r) [o.x, o.y, o.a] = r; }));
    return lv;
  }

  const WORLDS = [
    { key: 'couch', name: 'The Casting Couch' },
    { key: 'kitchen', name: 'The Sticky Floor' },
    { key: 'attic', name: 'The Attic' },
    { key: 'laundry', name: 'The Laundry Room' },
    { key: 'socks', name: 'Crusty Sock Drawer' }           // bonus levels, one for each room's three lost socks
  ];

  const DEFS = [
    /* ---------------- Under the Couch ---------------- */
    { id: 'c1', world: 0, name: 'Popping Your Cherry', q: 'fluff fluff fluff', build(b) {
      const y = b.put('book', 15.5, 0);
      b.hut('domino', 15.5, y, 2.5, 'stick', { roof: { w: 3 } });
      b.bot('sweeper', 15.5, y);
    } },

    { id: 'c2', world: 0, name: 'Block Party', q: 'fluff fluff fluff', build(b) {
      const r = b.hut('matchv', 12.6, 0, 2.3, 'stick', { roof: { w: 3 } });
      b.bot('sweeper', 12.6, 0); b.put('superball', 12.6, r);                      // hit the ball and it goes looking for trouble
      b.bot('mini', 16.1, 0);
      b.row('block', [17.4, 18.45, 19.5], 0); b.row('block', [17.92, 18.97], 1); b.put('block', 18.45, 2);
    } },

    { id: 'c5', world: 0, name: 'Wake the Pussy', q: 'fluff fluff fluff', build(b) {
      let x = 9.7, h = 1.0;
      for (let i = 0; i < 6; i++) { b.put('domino', x, 0, { w: 0.22 + h * 0.09, h }); x += h * 0.62 + 0.28; h *= 1.22; }
      b.bot('sweeper', x + 0.55, 0);
      const s = b.stack('spool', 20.6, 0, 3);
      b.bot('mini', 20.6, s);
    } },

    { id: 'c3', world: 0, name: 'Second Base', q: 'fluff fluff fluff', build(b) {
      b.bot('wedge', 12.2, 0);                                                    // throw low and he sends you up over his head, which is where the roof is
      const y = b.hut('matchv', 15, 0, 2.4, 'pencil', { roof: { w: 3.2 } });
      b.bot('mini', 15, 0);
      b.bot('sweeper', 15, y);
      b.put('matchbox', 18.4, 0); b.put('matchbox', 18.4, 0.55); b.put('matchbox', 18.4, 1.1);
      b.sock(20.2, 6.3);
    } },

    { id: 'c4', world: 0, name: 'Under Glass', q: 'fluff fluff fluff', build(b) {
      b.put('tumbler', 13, 0); b.bot('sweeper', 13, 0);
      b.put('mug', 13, b.shelf(13, 4.3, 2.4, 'stick'));                            // something heavy, on something flimsy, over something fragile
      const y = b.stack('book', 17.3, 0, 2, { w: 2.8 });
      b.put('tumbler', 17.3, y); b.bot('mini', 17.3, y);
    } },

    { id: 'c6', world: 0, name: 'Drop In', q: 'clod clod', build(b) {
      for (const x of [13.9, 17.1]) { b.put('crayon', x, 0, { weak: x < 15 }); b.stack('block', x, 1.9, 3); }
      const y = b.put('stick', 15.5, 4.9, { w: 3 });
      b.bot('mini', 15.5, y);
      b.bot('sweeper', 15.5, 0);
      b.put('die', 13.6, 4.9, { w: .7, h: .7 }); b.put('die', 17.4, 4.9, { w: .7, h: .7 });
    } },

    { id: 'c8', settle: true, world: 0, name: 'Seesaw', q: 'clod fluff clod fluff', build(b) {
      b.prop('wedge', 14.4, 0, 1.1, 1.5);
      b.lay('ruler', 14.455, 1.5956, -0.58, { w: 5.4, strong: 9, heavy: 9 });
      b.lay('mug', 16.762, 0.929, -0.58);                                          // land on the high end and the mug goes flying
      b.bot('sweeper', 12.1, 0);
      const y = b.put('book', 20.3, 0, { w: 3.2 });
      const t = b.hut('matchv', 20.3, y, 2.1, 'stick', { post: { strong: .83 }, roof: { w: 3.2 } });
      b.bot('sweeper', 20.3, y); b.bot('mini', 20.3, t);
    } },

    { id: 'c7', world: 0, name: 'Stacked', q: 'fluff clod fluff fluff', build(b) {
      b.put('block', 10.7, 0, { weak: true }); b.put('block', 12.3, 0); b.stack('book', 11.5, 1, 3, { w: 2.6 });      // one cracked block props up the whole pile
      b.bot('mini', 14, 0);                                                       // roll off the books and you land on him
      let y = b.stack('book', 16.1, 0, 2, { w: 2.4 }); b.put('superball', 16.3, y);
      b.bot('mini', 18.2, 0);
      y = b.put('book', 20.2, 0, { w: 2.4 });
      b.bot('mini', 20.2, y);
      b.hut('matchv', 20.2, y, 1.9, 'stick', { roof: { w: 2.6 } });
      b.sock(-0.75, 4.3);
    } },

    { id: 'c9', tough: 1.6, world: 0, name: 'Top-Shelf Mags', q: 'fluff clod fluff clod', build(b) {
      for (const x of [12.9, 18.1]) {
        b.put('crayon', x - 1, 0, { weak: x < 15 }); b.put('crayon', x + 1, 0, { weak: x > 15 });
        const y = b.put('stick', x, 1.9);
        b.bot(x < 15 ? 'sweeper' : 'mini', x, 0);
        b.hut('spool', x, y, 1.7, 'stick');
      }
      const r = b.put('ruler', 15.5, 1.9 + 0.16 + 1.1 + 0.16, { w: 6.6 });
      const t = b.hut('domino', 15.5, r, 2, 'stick');
      b.bot('sweeper', 15.5, r);
      b.bot('mini', 15.5, t);
      b.put('mug', 12.75, r); b.put('mug', 18.25, r);
      b.sock(21.9, 0.45);
    } },

    { id: 'c10', world: 0, name: 'The Erection', boss: true, q: 'fluff clod fluff clod clod', build(b) {
      b.stack('block', 12.2, 0, 4);
      b.put('block', 13.7, 0, { weak: true }); b.put('spool', 13.7, 1); b.put('spool', 13.7, 2.1); b.put('block', 13.7, 3.2, { h: 0.8 });
      const y = b.put('book', 12.95, 4, { w: 2.7 });
      b.put('mug', 13.65, y); b.bot('mini', 12.4, y);                             // that block holds up the mug, and the mug is right over him
      b.bot('upright', 16.7, 0);
      b.hut('matchv', 20.2, 0, 1.9, 'stick');
      b.bot('sweeper', 20.2, 0);
    } },

    /* ---------------- The Kitchen Floor ---------------- */
    { id: 'k1', world: 1, name: 'Blow Me', q: 'achoo achoo fluff', build(b) {
      b.put('carton', 13, 0); b.put('carton', 17.8, 0);
      const y = b.hut('matchv', 15.4, 0, 1.8, 'stick', { roof: { w: 2.6 } });
      b.bot('sweeper', 15.4, 0);
      b.bot('mini', 13, 1.2); b.bot('mini', 17.8, 1.2);
      const z = b.put('carton', 15.4, y); b.bot('mini', 15.4, z);
    } },

    { id: 'k3', world: 1, name: 'Premature Popping', q: 'fluff fluff', build(b) {
      const y = b.hut('block', 13.4, 0, 2.4, 'stick', { roof: { w: 3.2 } });
      b.put('kernel', 13.1, 0); b.put('kernel', 13.7, 0);
      b.bot('sweeper', 13.4, y);
      const z = b.hut('spool', 18.4, 0, 2.6, 'pencil', { roof: { w: 3.6 } });
      b.put('kernel', 17.9, 0); b.put('kernel', 18.9, 0);
      b.bot('sweeper', 18.4, z);
      b.put('kernel', 16, 0); b.put('kernel', 15.4, 0);
    } },

    { id: 'k2', world: 1, name: 'Sugar Daddy’s Castle', q: 'fluff achoo fluff fluff', build(b) {
      for (const x of [11.9, 17.7]) for (let r = 0; r < 5; r++) { b.put('sugar', x, r * 0.7, { weak: r === 0 }); b.put('sugar', x + 0.71, r * 0.7); }
      b.bot('mini', 12.25, 3.5); b.put('mug', 18.05, 3.5);
      for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) b.put('sugar', 13.33 + i * 0.72, r * 0.7);
      const y = b.put('slide', 15.13, 1.4, { w: 4.2 });
      b.bot('sweeper', 15.13, y);
      b.bot('sweeper', 19.7, 0);                                                  // right where the tower comes down
      b.sock(23, 5.2);
    } },

    { id: 'k4', tough: 1.35, world: 1, name: 'Cold Snap', q: 'fluff clod fluff', build(b) {
      for (const x of [12.6, 17.7]) {
        const g = x < 15 ? 1.2 : 1.42;
        b.put('ice', x - g, 0, { weak: true }); b.stack('ice', x - g, 1, 2); b.stack('ice', x + g, 0, 3);
        const y = b.put('slide', x, 3, { w: g * 2 + 0.9 });
        b.put('tin', x, y); b.put('tin', x, y + 0.6);
        b.bot(x < 15 ? 'sweeper' : 'max', x, 0);
      }
    } },

    { id: 'k6', world: 1, name: 'Salt and Battery', q: 'zip zip fluff', build(b) {
      const y = b.hut('battery', 13.2, 0, 2.2, 'tin', { roof: { w: 3 } });
      b.bot('sweeper', 13.2, 0);
      b.put('shaker', 13.2, y);
      b.put('crayon', 16.7, 0, { weak: true }); b.put('battery', 19.3, 0);        // one leg of this one is only a crayon
      const z = b.put('tin', 18, 1.9, { w: 3.3 });
      b.bot('sweeper', 18, 0);
      const t = b.hut('shaker', 18, z, 1.8, 'slide', { roof: { w: 2.8 } });
      b.bot('mini', 18, z); b.bot('mini', 18, t);
    } },

    { id: 'k5', world: 1, name: 'Money Shot', q: 'fluff fluff fluff clod', build(b) {
      b.prop('towel', 12.2, 0, 1.9, 2.8);                                         // roll off the end of the towels, or bounce back off the sponge
      b.bot('sweeper', 14.5, 0);
      const y = b.stack('sugar', 16.8, 0, 2);
      b.bot('mini', 16.8, y);
      b.bot('mini', 12.2, 2.8);
      b.prop('sponge', 19.8, 0, 1.1, 5.6);
      b.sock(21.5, 6.8);
    } },

    { id: 'k7', tough: 1.45, world: 1, name: 'Glass House, No Curtains', q: 'fluff achoo clod', build(b) {
      for (const x of [13.2, 15.7, 18.2]) { b.put('tumbler', x, 0); b.bot(x === 15.7 ? 'sweeper' : 'mini', x, 0); }
      const y = b.row('slide', [14.45, 16.95], 1.75, { w: 2.45 });
      for (const x of [14.45, 16.95]) { b.put('tumbler', x, y); b.bot('mini', x, y); }
      const z = b.put('slide', 15.7, y + 1.75, { w: 3.4 });
      b.bot('sweeper', 15.7, z);
    } },

    { id: 'k8', tough: 1.5, world: 1, name: 'A Prize in Every Box', q: 'fluff clod fluff', build(b) {
      [[11.4, 2], [13, 2.5], [14.7, 3], [16.7, 3.6]].forEach(([x, h], i) => b.put('cereal', x, 0, { h, heavy: 2.2, seed: 21 + i }));      // four full boxes, each tall enough to reach the next
      b.bot('mini', 15.7, 0); b.bot('mini', 16.7, 3.6);
      const y = b.prop('cookie', 19.7, 0, 2.6, 1.2);
      b.bot('fan', 19.7, y, { hpk: 1.4 });
      b.sock(0.4, 7);
    } },

    { id: 'k9', tough: 1.7, world: 1, name: 'Blow Your Lid', q: 'fluff clod fluff', build(b) {
      b.stack('tin', 12.9, 0, 3); b.stack('tin', 18.1, 0, 3);
      const y = b.put('ruler', 15.5, 1.8, { w: 7 });
      b.bot('max', 15.5, 0, { hpk: 1.4 });
      const z = b.hut('spool', 15.5, y, 2.6, 'pencil', { roof: { w: 3.8 } });
      b.row('kernel', [14.94, 15.5, 16.06], y);
      const t = b.hut('mug', 15.5, z, 2.5, 'stick', { roof: { w: 3.8 } });
      b.bot('sweeper', 15.5, z);
      b.bot('mini', 15.5, t);
      b.bot('mini', 12.7, y); b.bot('mini', 18.3, y); b.bot('mini', 20.4, 0);
    } },

    { id: 'k10', settle: true, world: 1, name: 'Colonic Irrigation', boss: true, q: 'zip clod achoo clod', build(b) {
      b.stack('ice', 11.2, 0, 4); b.put('ice', 13.2, 0, { weak: true }); b.stack('ice', 13.2, 1, 3);
      const y = b.put('slide', 12.2, 4, { w: 3.2 });
      b.bot('sweeper', 12.2, y); b.put('mug', 13.2, y); b.bot('mini', 12.2, 0);
      b.put('mug', 16.3, 0, { weak: true }); b.put('mug', 19.3, 0); const p = b.put('tile', 17.8, 1.2, { w: 4.8 });                  // he is standing on two mugs, and one is cracked
      b.bot('upright', 17.8, p, { hpk: 1.9 });
      b.put('kernel', 14.8, 0); b.put('kernel', 17.8, 0); b.bot('mini', 22, 0);
    } },

    /* ---------------- The Attic ---------------- */
    { id: 'a1', world: 2, name: 'Loose Morals', q: 'shimmer shimmer fluff', build(b) {
      const hs = [2, 4, 3];
      [12.6, 15.5, 18.4].forEach((x, i) => {
        const y = b.stack('spool', x, 0, hs[i]);
        const t = b.put('slide', x, y, { w: 1.9 });
        b.bot('mini', x, t);
      });
    } },

    { id: 'a5', world: 2, name: 'Cavity Search', q: 'zip achoo shimmer fluff', build(b) {
      const h = [1.3, 2.7, 4.1];
      [12.6, 15.6, 18.6].forEach((x, i) => {
        const y = b.prop('suitcase', x, 0, 2.7, h[i]);
        if (i === 0) { b.hut('battery', x, y, 1.9, 'tin', { roof: { w: 2.5 } }); b.bot('sweeper', x, y); }
        if (i === 1) { b.hut('matchv', x, y, 1.8, 'stick', { roof: { w: 2.5 } }); b.bot('sweeper', x, y); b.bot('mini', x, y + 1.66); }
        if (i === 2) { b.put('tumbler', x, y); b.bot('sweeper', x, y); }
      });
      b.sock(9.6, 7.6);
    } },

    { id: 'a6', world: 2, name: 'Push My Buttons', q: 'fluff achoo fluff', build(b) {
      const y = b.prop('suitcase', 14.6, 0, 7, 1.5);
      b.row('button', [13.3, 15.5], y);
      const d = b.put('book', 14.4, y + 1, { w: 3.4 });
      const t = b.hut('matchv', 14.4, d, 2.2, 'stick', { roof: { w: 2.9 } });
      b.bot('sweeper', 14.4, d); b.bot('mini', 14.4, t);
      b.put('eraser', 16.6, y, { w: 0.5, h: 0.4 }); b.put('eraser', 12.2, y, { w: 0.5, h: 0.4 });
      b.bot('sweeper', 20, 0);
      b.put('tumbler', 20, 0);
    } },

    { id: 'a3', settle: true, world: 2, name: 'Coin Slot', q: 'fluff shimmer fluff', build(b) {
      b.prop('board', 13.2, 2.62, 5.6, 0.24, -0.05);
      [11.2, 12.06, 12.92, 13.78].forEach(x => b.lay('coin', x, 2.74 + 0.125 + 0.42 - (x - 13.2) * 0.05, 0));
      b.lay('die', 14.62, 2.74 + 0.13 + 0.35 - 0.071, -0.05, { w: .7, h: .7 });             // the die is all that is holding the change back
      b.bot('sweeper', 17, 0);
      b.prop('suitcase', 20.2, 0, 2.2, 2.2);
      b.bot('sweeper', 20.2, 2.2); b.bot('mini', 18.4, 0);
    } },

    { id: 'a4', world: 2, name: 'Crayon Box', q: 'fluff clod shimmer fluff', build(b) {
      const xs = [12.2, 14.4, 16.6, 18.8];
      xs.forEach((x, i) => b.put('crayon', x, 0, { weak: i === 1 || i === 2 }));
      b.row('pencil', [13.3, 17.7], 1.9, { w: 2.9 });
      const u = b.put('stick', 15.5, 2.14, { w: 2.6 });
      b.bot('sweeper', 13.3, 0); b.put('dock', 15.5, 0); b.bot('mini', 17.7, 0);
      b.bot('sweeper', 15.5, u);
      b.put('mug', 13.1, 2.14); b.put('mug', 17.9, 2.14);
    } },

    { id: 'a7', world: 2, name: 'Night Emissions', q: 'clod zip clod zip', build(b) {
      b.put('crayon', 14.5, 0, { weak: true }); b.put('battery', 17.5, 0); const y = b.put('tin', 16, 1.9, { w: 4 });
      b.bot('max', 16, 0);
      const z = b.hut('battery', 16, y, 2.4, 'tin', { roof: { w: 3.4 } });
      b.bot('sweeper', 16, y);
      const t = b.hut('spool', 16, z, 1.9, 'stick', { roof: { w: 2.9 } });
      b.bot('mini', 16, z); b.bot('mini', 16, t);
      const d = b.stack('die', 12, 0, 3);
      b.put('dock', 12, d);
    } },

    { id: 'a2', tough: 1.3, world: 2, name: 'Stool School', q: 'fluff shimmer fluff clod', build(b) {
      let y = 0;
      for (let f = 0; f < 4; f++) {
        const gap = 3.6 - f * 0.6;
        b.put('spool', 15.6 - gap / 2, y, { weak: f === 0 }); b.put('spool', 15.6 + gap / 2, y);
        if (f < 3) b.bot(f ? 'mini' : 'sweeper', 15.6, y);
        y = b.put('pencil', 15.6, y + 1.1, { w: gap + 1.3 });
      }
      b.bot('mini', 15.6, y);
      b.sock(21.4, 1.2);
    } },

    { id: 'a8', settle: true, world: 2, name: 'The Runs', q: 'fluff fluff shimmer fluff', build(b) {
      b.prop('suitcase', 11.9, 0, 3.4, 2.6);
      b.prop('board', 12.1, 2.72, 3.8, 0.2, -0.07);
      [10.75, 11.5, 12.25, 13].forEach(x => b.lay('bearing', x, 2.82 + 0.105 + 0.36 - (x - 12.1) * 0.07, 0));
      b.lay('die', 13.68, 2.82 + 0.105 + 0.3 - 0.11, -0.07, { w: .6, h: .6 });               // knock the die away and let gravity do the rest
      b.prop('board', 15.9, 1.62, 3.9, 0.22, -0.3);
      b.bot('mini', 18.2, 0); b.bot('sweeper', 19.6, 0); b.bot('mini', 21, 0);
      const z = b.prop('suitcase', 23.2, 0, 2.2, 2.2);
      b.put('tumbler', 23.2, z); b.bot('mini', 23.2, z);
      b.sock(15.2, 0.45);
    } },

    { id: 'a9', world: 2, name: 'Thirst Trap', q: 'shimmer clod achoo zip', build(b) {
      b.put('block', 11.6, 0, { weak: true }); b.put('block', 11.6, 1); b.stack('block', 19.6, 0, 2);
      b.put('ice', 14.1, 0, { weak: true }); b.put('ice', 14.1, 1); b.stack('ice', 17.1, 0, 2);
      const u = b.row('pencil', [12.85, 18.35], 2, { w: 3.3 });
      const y = b.put('slide', 15.6, u, { w: 3.8 });
      b.bot('sweeper', 12.85, 0); b.bot('sweeper', 15.4, 0); b.put('kernel', 16.32, 0); b.bot('sweeper', 18.35, 0);
      const z = b.hut('spool', 15.6, y, 2.6, 'ruler', { roof: { w: 5.6 } });
      b.put('kernel', 15.3, y); b.put('kernel', 15.95, y);
      b.hut('crayon', 15.6, z, 3.6, 'ruler', { roof: { w: 4.6 } });
      b.bot('max', 15.6, z);
      b.bot('mini', 15.6, z + 2.1);
      b.put('dock', 21.4, 0);
    } },

    { id: 'a10', world: 2, name: 'Spring Enema', boss: true, q: 'shimmer clod achoo zip clod fluff', build(b) {
      b.put('battery', 11.5, 0); b.put('crayon', 13.7, 0, { weak: true }); const y = b.put('book', 12.6, 1.9, { w: 3.2 });
      b.bot('max', 12.6, 0);
      b.hut('crayon', 12.6, y, 1.9, 'stick'); b.bot('sweeper', 12.6, y);
      const p = b.prop('suitcase', 17.4, 0, 4.4, 2);
      b.bot('upright', 17.4, p, { hpk: 2.3 });
      b.put('kernel', 15.6, p); b.put('kernel', 19.2, p);
      b.bot('sweeper', 21.35, 0);
      b.stack('ice', 22.8, 0, 2);
      b.stack('ice', 20.02, 0, 2, { w: 0.7 });
      const t = b.put('slide', 21.45, 2, { w: 3.6 });
      b.put('dock', 21.45, t);
    } },

    /* ---------------- The Laundry Room ---------------- */
    { id: 'l1', world: 3, name: 'Sticky Sheets', q: 'tacky tacky fluff', build(b) {
      const y = b.hut('spool', 14.6, 0, 2.2, 'book', { roof: { w: 3.2 } });
      const z = b.hut('spool', 14.6, y, 2.3, 'book', { roof: { w: 3.2 } });
      b.bot('sweeper', 14.6, y);
      const t = b.put('mug', 14.6, z); b.bot('mini', 14.6, t);
    } },

    { id: 'l3', world: 3, name: 'Don’t Drop the Soap', q: 'clod fluff shimmer fluff', build(b) {
      b.prop('puddle', 15, 0, 12.6, 0.07);                                        // wet floor: whatever lands here keeps going, and he is round to begin with
      b.bot('sudsy', 11, 0.07);
      b.bot('mini', 13.8, 0.07); b.bot('sweeper', 16, 0.07);
      b.put('soap', 20, 0.07, { weak: true }); b.put('soap', 20, 0.67); b.put('soap', 20, 1.27);
      b.bot('mini', 20, 1.87);
      b.sock(23.2, 4.6);
    } },

    { id: 'l5', world: 3, name: 'Shipshape', q: 'fluff tacky shimmer clod', build(b) {
      const y = b.prop('hull', 15.8, 0, 7.4, 1.3);
      b.bot('mini', 12.7, y);
      b.put('block', 14.3, y, { weak: true }); b.put('spool', 14.3, y + 1); let m = b.put('crayon', 14.3, y + 2.1, { deco: 'sail' }); m = b.put('stick', 14.3, m, { w: 2.2 });
      b.put('die', 13.6, m, { w: .6, h: .6 }); b.put('die', 15, m, { w: .6, h: .6 }); b.bot('mini', 14.3, m);
      const r = b.hut('matchv', 17.5, y, 2.2, 'stick', { roof: { w: 2.9 } });
      b.bot('sweeper', 17.5, y);
      const t = b.hut('matchv', 17.5, r, 1.7, 'stick', { roof: { w: 2.4 } });
      b.bot('sweeper', 17.5, t);
    } },

    { id: 'l6', world: 3, name: 'Castle Keep', q: 'clod tacky fluff clod', build(b) {
      for (const x of [11.8, 19.4]) { b.put('crayon', x, 0); b.stack('block', x, 1.9, 2); b.put('mug', x, 3.9, { w: .8, h: .8 }); }
      for (const x of [14, 17.2]) { b.put('block', x, 0, { weak: x < 15 }); b.put('block', x, 1); }
      b.bot('mini', 21, 0);
      let y = b.put('tile', 15.6, 2, { w: 4.4 });
      b.bot('sweeper', 15.6, 0);
      b.stack('block', 14.5, y, 1); b.stack('block', 16.7, y, 1); b.bot('sweeper', 15.6, y);
      y = b.put('tile', 15.6, y + 1, { w: 3.4 });
      b.row('die', [14.3, 16.9], y, { deco: 'flag' }); b.bot('mini', 15.6, y); b.bot('mini', 12.9, 0);
      b.sock(-0.9, 6);
    } },

    { id: 'l2', world: 3, name: 'Granny Panties', q: 'fluff tacky fluff clod', build(b) {
      const y = b.shelf(12.6, 3.4, 4.4, 'ruler'), z = b.shelf(18.4, 2.1, 4.6, 'ruler');            // the shelves are only resting on nails
      b.put('sockball', 11.1, y); b.bot('sweeper', 12.5, y); b.put('mug', 14, y);
      b.bot('mini', 14.2, 0);
      b.bot('mini', 17.4, z); b.put('superball', 18.9, z); b.put('mug', 19.9, z);
      b.bot('sweeper', 19.6, 0);
    } },

    { id: 'l4', tough: 1.5, world: 3, name: 'Birthday Suit', q: 'clod achoo tacky fluff', build(b) {
      const c = 15.6;
      b.row('cake', [c - 3, c - 1.8, c + 1.8, c + 3], 0); b.bot('sweeper', c, 0);
      let y = b.put('icing', c, 1, { w: 7.4 });
      b.row('cake', [c - 1.8, c + 1.8], y); b.bot('mini', c - 0.6, y); b.bot('mini', c + 0.6, y);
      y = b.put('icing', c, y + 1, { w: 5 });
      b.row('cake', [c - 0.61, c + 0.61], y);
      y = b.put('icing', c, y + 1, { w: 2.7 });
      b.row('candle', [c - 1, c + 1], y); b.bot('sweeper', c, y);
    } },

    { id: 'l7', world: 3, name: 'Full Load', q: 'tacky clod zip fluff', build(b) {
      let y = 0; const who = ['sweeper', 'mini', 'mini'];
      for (let f = 0; f < 3; f++) { const g = 3.1 - f * 0.4; b.put('mug', 15 - g / 2, y, { weak: f < 2 }); b.put('mug', 15 + g / 2, y, { weak: f === 0 }); b.bot(who[f], 15, y); y = b.put('tile', 15, y + 1.2, { w: g + 1.3 }); }
      b.put('bowling', 15, y);                                                    // on top of it all, a bowling ball
      b.put('dock', 19.4, 0);
    } },

    { id: 'l8', world: 3, name: 'OnlyFans Club', q: 'clod fluff clod fluff', build(b) {
      const h = [1.2, 2.6];
      [12.8, 17].forEach((x, i) => { const y = b.prop('basket', x, 0, 2.4, h[i]); b.bot('fan', x + .1, y); });
      b.bot('mini', 14.6, 0); b.bot('mini', 19.45, 0);                                // both are parked right under an edge
      b.stack('soap', 20.8, 0, 3);
      b.sock(10.4, 8);
    } },

    { id: 'l9', world: 3, name: 'Sitting on the Washer', q: 'tacky shimmer clod achoo zip', build(b) {
      b.put('jug', 12.2, 0, { weak: true }); b.put('jug', 14.6, 0, { weak: true });
      let y = b.put('tile', 13.4, 1.9, { w: 3.6 });
      b.bot('sweeper', 13.4, 0); b.bot('mini', 13.4, y);
      y = b.hut('soap', 13.4, y, 2.2, 'slide', { post: { w: 0.7, h: 1.1 }, roof: { w: 3.2 } });
      b.bot('mini', 13.4, y);
      const z = b.hut('carton', 18.8, 0, 3.5, 'tile', { roof: { w: 5.1 } });
      b.bot('max', 18.8, 0, { hpk: .7 });
      const t = b.hut('ice', 18.8, z, 2.6, 'slide', { roof: { w: 3.8 } });
      b.put('dock', 18.8, z);
      b.bot('fan', 18.8, t);
    } },

    { id: 'l10', world: 3, name: 'The Wet Vac Cometh', boss: true, q: 'tacky clod zip achoo clod shimmer', build(b) {
      b.put('mug', 11.5, 0); b.put('crayon', 13.9, 0, { h: 1.2, weak: true });
      let y = b.put('tile', 12.8, 1.2, { w: 3.8 });
      b.bot('sweeper', 12.8, 0);
      y = b.hut('block', 12.8, y, 2.2, 'tile', { roof: { w: 3.4 } });
      b.bot('mini', 12.2, y); b.put('bowling', 13.6, y);
      const p = b.prop('basket', 18.3, 0, 4.4, 1.2);
      b.bot('wetvac', 18.3, p, { hpk: 1.35 });
      b.put('dock', 22, 0);
      b.put('soap', 22, 0.75);
    } },

    /* ---------------- The Sock Drawer (bonus) ---------------- */
    { id: 's1', world: 4, room: 0, name: 'Odd Socks', q: 'fluff fluff fluff fluff', build(b) {
      let y = 0; const odd = [2, 0, 1, 1];
      for (let f = 0; f < 4; f++) { const n = 5 - f; for (let i = 0; i < n; i++) b.put(i === odd[f] ? 'superball' : 'sockball', 15.4 + (i - (n - 1) / 2) * 1.3, y, i === odd[f] ? { w: .84, h: .84 } : undefined); y = b.put('stick', 15.4, y + 0.84, { w: n * 1.3 + 0.3 }); }      // one ball in every row is not a sock
      b.bot('sweeper', 15.4, y); b.bot('mini', 11.4, 0); b.bot('mini', 19.4, 0);
    } },

    { id: 's2', world: 4, room: 1, name: 'Dirty Movie Night', q: 'fluff clod fluff', build(b) {
      let y = 0;
      for (let f = 0; f < 3; f++) { b.put('carton', 12.8, y, { weak: f === 0, heavy: 1.6 }); b.put('carton', 18, y, { heavy: 1.6 }); for (let i = 0; i < 4; i++) b.put('kernel', 14.2 + i * 0.8, y); if (f !== 1) b.bot('mini', 15.4, y + 0.54); y = b.put('ruler', 15.4, y + 1.2, { w: 7 }); }
      b.bot('sweeper', 13.6, y); b.bot('sweeper', 17.2, y); b.bot('sweeper', 20.6, 0); b.bot('mini', 10.6, 0);
    } },

    { id: 's3', world: 4, room: 2, name: 'Dominatrix Day', q: 'fluff fluff clod', build(b) {
      for (let i = 0; i < 6; i++) b.put('domino', 9.8 + i * 0.86, 0, { h: 1.3 + i * 0.09 });
      const y = b.prop('suitcase', 17.6, 0, 5, 1.2);
      b.bot('mini', 18, y + 1.9 + 0.24);
      const t = b.hut('crayon', 18, y, 2.4, 'pencil', { roof: { w: 3.6 } });
      b.bot('sweeper', 18, y);
      for (const x of [16.6, 19.4]) b.put('domino', x, t);
    } },

    { id: 's4', world: 4, room: 3, name: 'Tumble in the Hay', q: 'tacky tacky tacky', build(b) {
      let y = 0;
      for (let f = 0; f < 5; f++) { b.put('block', 14.4, y, { weak: f === 1 }); b.put('block', 16.6, y, { weak: f === 3 }); if (f === 1 || f === 3) b.bot('mini', 15.5, y); y = b.put('pencil', 15.5, y + 1, { w: 3.4 }); }
      b.bot('sweeper', 15.5, y);
      b.bot('mini', 18.8, 0);
    } }
  ];

  /* little staged shots that show, without many words, what each bunny and each trick does */
  const DEMOS = {
    fluff: { id: 'demo', world: 0, name: '', q: 'fluff', shot: [-2.273, -0.279], tap: 0.24, build(b) { b.prop('mags', 11.6, 0, 1.4, 3.4); b.bot('sweeper', 17.2, 0); } },
    clod: { id: 'demo', world: 0, name: '', q: 'clod', shot: [-1.921, -1.247], tap: 0.88, build(b) { b.prop('mags', 11.3, 0, 1.3, 2.6); b.prop('mags', 15.7, 0, 1.3, 2.6); b.bot('sweeper', 13.5, 0); } },
    achoo: { id: 'demo', world: 1, name: '', q: 'achoo', shot: [-2.165, -0.746], tap: 0.9, build(b) { b.put('carton', 12.6, 0); b.put('carton', 14.4, 0); b.put('carton', 13.5, 1.2); b.bot('mini', 13.5, 2.4); b.bot('mini', 16, 0); } },
    zip: { id: 'demo', world: 0, name: '', q: 'zip', shot: [-2.249, -0.478], tap: 0.55, build(b) { const L = 12.4, oak = (...p) => b.hill('oak', p, null, {}); b.panel(L + .1, 18.4, .02, 5.2, { lines: .8, bits: [['plate', 15.6, 4.5, 'NO MOANING', .3, '#ffe2a8', 2.2]] }); oak([L, 0], [L, 5.3], [18.5, 5.3], [18.5, 4.9], [L + .35, 4.9], [L + .35, 0]); oak([L + .35, 2.2], [L + .35, 2.5], [18.4, 2.5], [18.4, 2.2]); b.bot('mini', 13.7, 2.5); b.bot('sweeper', 15.5, 2.5); b.bot('mini', 17.2, 2.5); } },
    shimmer: { id: 'demo', world: 2, name: '', q: 'shimmer', shot: [-2.248, -0.437], tap: 0.3, build(b) { [12.6, 14.4, 16.2].forEach((x, i) => { const y = b.stack('ice', x, 0, i + 1); b.bot('mini', x, y); }); } },
    tacky: { id: 'demo', world: 3, name: '', q: 'tacky', shot: [-2.255, -0.398], tap: 1.56, build(b) { const y = b.hut('spool', 13.4, 0, 2, 'book', { roof: { w: 3 } }); const z = b.hut('spool', 13.4, y, 1.8, 'book', { roof: { w: 2.8 } }); b.bot('sweeper', 13.4, z); } },
    fan: { id: 'demo', world: 1, name: '', q: 'fluff fluff', shot: [-2.284, -0.16], shot2: [-0.573, -2.217], build(b) { const y = b.prop('cookie', 14.6, 0, 2.6, 1.2); b.bot('fan', 14.6, y); } },
    dock: { id: 'demo', world: 2, name: '', q: 'fluff clod fluff', gap: 3, shot: [-2.298, -0.080], shot2: [-2.264, -0.399], shot3: [-2.298, 0.080], build(b) { b.bot('mini', 12.2, 0); b.bot('mini', 13.6, 0); b.put('dock', 16.4, 0); } }
  };

  /* the scene behind the title */
  const title = { id: 'title', world: 0, name: '', q: 'fluff clod achoo zip shimmer tacky', build(b) {
    b.row('block', [17.2, 18.25, 19.3], 0); b.row('block', [17.72, 18.77], 1); b.bot('mini', 18.25, 2);
    b.hut('spool', 22, 0, 2.3, 'pencil', { roof: { w: 3.4 } }); b.bot('sweeper', 22, 0); b.put('matchbox', 22, 1.34);
    b.put('marble', 15.7, 0);
  } };
  /* newer levels are written in files of their own: put every one with its place */
  const sort = () => { const at = new Map(DEFS.map((d, i) => [d, i])); DEFS.sort((p, q) => p.world - q.world || at.get(p) - at.get(q)); for (const d of DEFS) { const t = (DATA.TUNE || {})[d.id]; if (t) [d.tough, d.q] = t; } };                  // and how hard it is, from data.js
  /* a batch of clockwork forts (clock1.js and so on) takes over from the ones that had their codes. What is written beside each of them is all that counts: its bunnies, how tough its robots are, its star, and the points for two and three pompoms (pom).
     Whatever data.js still says about the old fort is thrown out. game: the GAME these forts came with, so that old scores on them make way for the first new win and the map marks them New */
  const built = {}, batch = (game, set) => { const D = DATA, put = (k, id, v) => { if (v) (D[k] = D[k] || {})[id] = v; }; for (const id in set) { const d = DEFS.find(q => q.id === id), c = set[id], t = c.two || {}; if (!d) throw new Error('no level ' + id); Object.assign(d, c); for (const k of ['TUNE', 'TWO']) if (D[k]) delete D[k][id]; put('CHAL', id, c.star); put('GOALS', id, c.pom); put('CHAL2', id, t.star); put('GOALS2', id, t.pom); } built[game] = Object.keys(set); };
  return { WORLDS, sort, build, tools, frame, settle, title, DEMOS, DATA, built, batch, goal: id => (DATA.GOALS || {})[id] || [8000, 12000], get count() { return DEFS.length; }, defs: DEFS, get(i) { return settle(build(DEFS[i], i)); }, index: id => DEFS.findIndex(d => d.id === id) };
});
