/* Dust-Up, the bonus levels: everything main.js has to be told about them. When each one opens (B.open, B.wants), the word that it has, the card with its rules, the Easter eggs hidden in ordinary levels, what happens on the screen when something happens in a level (FX5.b13), and their part of the progress code.
   What has been opened is kept in the saved game as `bon13`, by the level's id: 1 when it has opened and nobody has been told, 2 when the player knows, 3 when it has been played. */
(function () {
  'use strict';
  const B = window.Bonus13, D = B.D, Art = window.Art, Levels = window.Levels, Sound = window.Sound, ALL = Levels.bonus13.ALL, { oval, box, svg, sh, at, line, P, txt, fill, ink, both, rep, sin, cos, PI, TAU, INK, hypot, max, min, floor } = D;
  const byId = Object.fromEntries(ALL.map(d => [d.id, d])), byEgg = Object.fromEntries(ALL.filter(d => d.by[0] === 'egg').map(d => [d.by[1], d])), place = d => Levels.WORLDS[d.world].name;

  /* ---------------- when is one open? ---------------- */
  B.open = (save, d) => !!(save.bon13 && save.bon13[d.id]);
  /* how far along whatever opens it is: [so many, of so many] */
  const count = (d, G) => { const [what, w] = d.by; if (what === 'egg') return null; return w === undefined ? G.tally(G.IDS[d.c])[what] : G.sweep(w, what, 0); };
  /* goes through all of them and opens what has been earned. Gives back whatever is new */
  const scan = G => { const save = G.save; save.bon13 = save.bon13 || {}; const got = []; for (const d of ALL) { if (save.bon13[d.id]) continue; const c = count(d, G); if (c && c[1] && c[0] >= c[1]) { save.bon13[d.id] = 1; got.push(d); } } if (got.length) G.keep(); return got; };
  const news = (G, wait) => { const save = G.save, L = ALL.filter(d => save.bon13 && save.bon13[d.id] === 1); if (!L.length) return; setTimeout(() => { if (G.here && !G.here()) return; const M = ALL.filter(d => save.bon13[d.id] === 1); if (!M.length) return; for (const d of M) save.bon13[d.id] = 2; G.keep(); Sound.go('unlock13'); const d = M[0]; G.toast(`<img src="${G.pic('pom')}" alt=""><span><b>${M.length > 1 ? `${M.length} bonus levels just opened` : 'A bonus level just opened'}</b>${M.length > 1 ? 'Look at the end of every campaign. Brace yourself.' : `${d.name}. It’s in ${/^The /.test(place(d)) ? place(d).replace(/^The/, 'the') : place(d)}, at the very end.`}</span>`); }, wait); };
  B.look = G => { scan(G); news(G, 1000); };
  B.won = G => { scan(G); news(G, 2300); };
  B.lost = () => {};
  /* what stands under a locked one on the map */
  B.wants = (d, G) => { const [what, w] = d.by, c = count(d, G); if (!c) return '<small class="want13">Hidden in some level. Somewhere. Good luck</small>'; return `<small class="want13"><img src="${what === 'pom' ? G.pic('pom') : 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#f2b820" stroke="#7a3a12" stroke-width="1.6" stroke-linejoin="round" d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>')}" alt="">${c[0]}/${c[1]} in ${w === undefined ? 'the campaign' : Levels.WORLDS[w].name}</small>`; };

  /* ---------------- the card with the rules, once ---------------- */
  /* 10.1: whoever only gets in because "Unlock every level" is on (the developer options) has not opened anything and has not read anything: the level is locked again afterwards, its Easter egg still waits to be found, and the card comes again when it has been earned. Until then it is shown once each time the game is started */
  const peeked = new Set();
  B.brief = (d, G) => { const S = G.save.bon13 = G.save.bon13 || {}, mine = !!S[d.id] || !!G.save.best[d.id]; if (S[d.id]) S[d.id] = 3; if (!d.rule || S['r' + d.id] || !mine && peeked.has(d.id)) { G.keep(); return; } if (mine) S['r' + d.id] = 1; else peeked.add(d.id); G.keep(); G.stop(); G.ask(`<h2>${d.rule[0]}</h2><p>${d.rule[1]}</p><div class="acts"><button class="btn main" data-go="resume">Yes, daddy</button></div>`, 'rules13'); };

  /* and in the pause, for whoever has forgotten them */
  B.again = level => { const d = level && level.bonus13 && byId[level.id]; return d && d.rule ? `<p class="again13">${d.rule[1]}</p>` : ''; };

  /* ---------------- on the screen and in the speaker: one event does it all ---------------- */
  const any = L => L[Math.random() * L.length | 0];
  window.FX5.b13 = (e, T) => {
    const { x, y } = e, c = e.col || '#ffffff'; if (e.snd) Sound.go(...e.snd); if (e.buzz) T.buzz(e.buzz); if (e.shake) T.cam.shake = max(T.cam.shake, e.shake);
    if (e.say) T.say(x, y + .4, Array.isArray(e.say) ? any(e.say) : e.say, e.size || .72, c);
    if (e.puff) rep(e.puff, () => { const a = T.rand(0, TAU), v = T.rand(1, 5); T.add({ k: 'puff', x, y, vx: cos(a) * v, vy: sin(a) * v, r: T.rand(.12, .34), gr: .9, t: 0, life: T.rand(.35, .8), drag: 3, c: /^#/.test(c) ? c : '#ffffff' }); });
    if (e.spark) rep(e.spark, () => { const a = T.rand(0, TAU), v = T.rand(3, 9); T.add({ k: 'spark', x, y, vx: cos(a) * v, vy: sin(a) * v, t: 0, life: T.rand(.14, .34), c, drag: 3 }); });
    if (e.stars) rep(e.stars, () => T.add({ k: 'star', x, y, vx: T.rand(-4, 4), vy: T.rand(-1, 6), r: T.rand(.08, .22), t: 0, life: T.rand(.4, .9), c: any([c, '#ffffff']), drag: 2 }));
    if (e.goo) rep(e.goo, () => { const a = T.rand(0, TAU), v = T.rand(2, 7); T.add({ k: 'goo', x, y, vx: cos(a) * v, vy: sin(a) * v + 2, r: T.rand(.05, .16), t: 0, life: T.rand(.4, .9), gy: -12, c }); });
    if (e.confetti) rep(e.confetti, () => T.add({ k: 'chip', x: x + T.rand(-3, 3), y: y + T.rand(0, 2), vx: T.rand(-3, 3), vy: T.rand(1, 6), a: T.rand(0, 6), va: T.rand(-9, 9), w: .18, h: .1, c: any(['#ff5fa2', '#ffd24a', '#4abff0', '#7cd67a', '#b48aff']), t: 0, life: T.rand(1, 2.2), gy: -6 }));
    if (e.ring) T.add({ k: 'ring', x, y, r: .25, gr: e.ring === true ? 1.2 : e.ring, t: 0, life: .34, c });
    if (e.face) { const [id, mood, secs] = e.face; if (id === 'all') { for (const o of T.sim.bots) if (!o.out) T.faces.set(o.id, [mood, T.clock + secs]); } else T.faces.set(id, [mood, T.clock + secs]); }
  };

  /* ---------------- Easter eggs: something in an ordinary level that has no business there ----------------
     Pictures only, and only in Round 1: the rules of the level never hear of them, so it plays exactly as before.
     how: 'finger' (tap it, n times), 'bunny' (hit it with one), 'idle' (n seconds without a throw), 'back' (throw one the wrong way), 'up' (throw one straight up and let her come down on the launcher) */
  const { F, clamp } = D, note = (g, w, h, c, d, a, f) => at(g, 0, 0, () => { sh(g, box(-w / 2, -h / 2, w, h, .05), c, d, .06); f(); }, a);
  const EGGS = B.EGGS = {
    /* c0, The Laundry Room, Hand-Me-Downs: a scrap of bubble wrap on the floor. Nobody can leave it alone */
    l12: { opens: 'wrap', how: 'finger', x: 8.6, y: -.62, r: .8, n: 3, title: 'You couldn’t leave it alone', text: 'There’s more where that came from.', each: (C, st) => Sound.go('pop13', st.n * 3), after: () => Sound.go('pop13', Math.random() * 20 | 0),
      draw(g, st, c) { const n = st.done ? 3 : st.n; at(g, 0, 0, () => { sh(g, svg('M-.78,-.3L-.5,-.42L-.2,-.36L.3,-.44L.74,-.3L.7,.2L.8,.36L.3,.42L-.1,.36L-.62,.44Z'), 'rgba(214,236,250,.72)', 'rgba(150,190,220,.5)', .045); rep(6, i => { const x = -.46 + (i % 3) * .46, y = -.16 + (i / 3 | 0) * .34, p = i < n; if (p) { ink(g, oval(x, y, .13, .09), 'rgba(90,130,170,.7)', .03); line(g, 'rgba(90,130,170,.7)', .025, x - .07, y, x + .06, y + .02); } else { sh(g, oval(x, y, .16, .13), 'rgba(236,248,255,.95)', 'rgba(150,196,230,.8)', .035, [.03, .05]); fill(g, oval(x - .05, y - .05, .04, .025), '#fff'); } }); }, -.06, 1 + .05 * max(0, 1 - (c - st.at) * 5)); } },
    /* c1, The Hairy Moon, Low Gravity, High Stakes: a sign that says not to */
    m16: { opens: 'brick', how: 'up', x: 8.7, y: 6, r: 1.1, title: 'You read the sign, and you did it anyway', text: 'She came down exactly where she went up.', spot: () => [8.7, .95],
      draw(g, st) { line(g, INK, .16, 0, 0, 0, 1); line(g, '#a8a4b8', .09, 0, 0, 0, 1); at(g, 0, -.32, () => { sh(g, box(-1.05, -.55, 2.1, 1.06, .1), '#ffd23a', '#c8901c', .07); ink(g, box(-.95, -.45, 1.9, .86, .06), INK, .035); txt(g, 'DO NOT THROW', 0, -.2, .27, INK, { font: F.stencil, max: 1.7 }); txt(g, 'STRAIGHT UP', 0, .13, .27, '#c8322c', { font: F.stencil, max: 1.7 }); if (st.done) at(g, .5, .3, () => { ink(g, box(-.5, -.13, 1, .27, .04), '#c8322c', .035); txt(g, 'too late', 0, .01, .22, '#c8322c', { font: F.marker }); }, -.14); }, .05); } },
    /* c2, Floater Harbor, The Poop Deck: something else is floating behind the boat */
    d7: { opens: 'toot', how: 'bunny', x: 18.7, y: 2.1, r: .5, title: 'That wasn’t the boat', text: 'Somebody left a whoopee cushion in the water.', each: () => Sound.go('fart13', 1),
      draw(g, st, c) { const b = Math.sin(c * 1.7) * .05, u = c - st.at, f = st.done ? max(.5, 1 - u * 1.4) : 1; at(g, 0, b, () => { sh(g, svg('M-.5,.08Q-.52,-.26 0,-.28Q.44,-.26 .48,-.06L.78,-.18L.82,.14L.48,.12Q.4,.34 0,.34Q-.46,.34 -.5,.08Z'), '#ff6a9a', '#b8305c', .06, [.05, .07]); txt(g, 'SIT', -.04, .03, .22, '#ffe0ec', { font: F.luck }); if (st.done && u < 1.4) rep(5, i => { g.globalAlpha = max(0, .7 - u * .5); fill(g, oval(.8 + u * (1 + i * .4), -.1 - u * (.3 + i * .16), .1 + u * .16), '#c8e070'); }); g.globalAlpha = 1; }, .06 * Math.sin(c * 1.3), 1, f); line(g, 'rgba(255,255,255,.6)', .05, -.62, .3, .6, .3); } },
    /* c3, Reverse Cowgirl, Fastest Gun, Sadly: he who does not shoot for a very long time */
    n12: { opens: 'skip', how: 'idle', x: 10.3, y: 8.5, n: 45, title: 'You held out for 45 seconds', text: 'A personal best, by the sound of it.',
      draw(g, st, c) { const u = c - st.t0; if (st.done || u < 9 || u > 1e5) return; g.globalAlpha = clamp((u - 9) / 4, 0, 1) * .85; rep(8, i => { const a = i * PI / 4, k = ((c * 8 | 0) - i + 800) % 8; fill(g, oval(cos(a) * .3, sin(a) * .3, .075), `rgba(90,40,20,${1 - k * .11})`); }); if (u > 20) txt(g, u > 36 ? 'don’t you dare' : u > 28 ? 'almost …' : 'hold it …', 0, .68, .34, '#5a2814', { font: F.type }); } },
    /* c5, The Shit List, The Midnight Condom Run: a note with an arrow. The first throw has to go the other way */
    i10: { opens: 'clock', how: 'back', x: -1, y: 0, title: 'You went the wrong way', text: 'As it turns out, there’s something back there.', spot: () => [6, 4.7],
      draw(g, st) { note(g, 1.5, 1.06, '#ffe98a', '#e0bc4a', -.07, () => { txt(g, 'LAST WEEK', .06, -.2, .27, '#4a2a5a', { font: F.marker, max: 1.3 }); line(g, '#c8322c', .08, .48, .2, -.44, .2); line(g, '#c8322c', .08, -.24, .04, -.46, .2, -.24, .36); }); sh(g, oval(0, -.46, .1), '#d8322c', 0, .04); if (st.done) txt(g, 'told you', .1, .84, .26, '#8a3a2a', { font: F.hand }); } },
    /* c6, Rectall, Inc., Double-Blind Study: a box one should not look into */
    tr44: { opens: 'box', how: 'finger', x: 12.3, y: .5, r: .75, n: 4, title: 'You looked', text: 'Now it’s both of them, and it’s your fault.', each: (C, st) => Sound.go(st.n > 2 ? 'meow13' : 'thud13'), after: () => Sound.go('meow13'),
      draw(g, st, c) { const u = c - st.at, k = u < .4 ? Math.sin(u * 50) * .09 * (1 - u / .4) : 0, o = st.done ? min(1, u * 4) : 0; at(g, 0, .5, () => { if (o) { fill(g, box(-.5, -1.1, 1, .3), '#140a1c'); at(g, .1, -.9 - o * .28, () => { sh(g, svg('M-.3,.3Q-.36,-.06 -.28,-.26L-.12,-.12H.12L.28,-.26Q.36,-.06 .3,.3Z'), '#2a2434', 0, .05); both(q => { fill(g, oval(q * .12, .02, .07, .06), '#ffe14a'); fill(g, box(q * .12 - .015, -.03, .03, .1), INK); }); }); } sh(g, box(-.62, -.95, 1.24, .95, .03), '#d9a566', '#a87438', .07); both(q => sh(g, P(q * .62, -.95, q * (.62 + .3 * (o || .3)), -1.16 + (o ? .1 : 0), q * .06, -1.16 + (o ? -.3 : .16), q * .02, -.95), '#e8bc82', 0, .05)); txt(g, 'DO NOT', 0, -.68, .24, '#5a2e10', { font: F.stencil }); txt(g, 'LOOK INSIDE', 0, -.42, .2, '#5a2e10', { font: F.stencil, max: 1.1 }); line(g, '#c8322c', .05, -.4, -.2, .4, -.2); }, k); } },
    /* c7, Tilt-a-Hurl, Step Right Up: an ad, and its little x does not want to be hit */
    dlp19: { opens: 'ad', how: 'finger', x: 9.8, y: 8.7, r: .5, n: 5, title: 'You closed an ad', text: 'On the fifth try. It opened something else.', each: (C, st) => Sound.go(st.n > 4 ? 'shut13' : 'popup13'), after: () => {},
      spot: st => { const [x, y] = [[1.62, .42], [-1.62, .42], [1.62, -.42], [-1.62, -.42], [.3, -.42], [0, 0]][min(st.done ? 5 : st.n, 5)]; return [9.8 + x, 8.7 + y]; },
      draw(g, st, c) { if (st.done) return; const [ex, ey] = EGGS.dlp19.spot(st); at(g, 9.8 - ex, ey - 8.7, () => { sh(g, box(-1.8, -.6, 3.6, 1.2, .08), '#1c8af0', '#0c50a0', .07); fill(g, box(-1.7, -.5, 1, 1, .05), '#8ad84a'); line(g, '#fff', .06, -1.5, .3, -1.2, -.2, -.96, .1); sh(g, oval(-1.2, -.08, .2), '#ffd23a', 0, .04); txt(g, 'ONLY 1% CAN', .5, -.24, .3, '#fff', { font: F.bang, max: 2 }); txt(g, 'BEAT THIS', .5, .06, .3, '#ffe14a', { font: F.bang, max: 2 }); at(g, .5, .38, () => { fill(g, box(-.5, -.12, 1, .24, .1), (c * 2 | 0) % 2 ? '#ff4a5a' : '#ff8a3a'); txt(g, 'PLAY', 0, .01, .18, '#fff', { font: F.bang }); }); }); fill(g, oval(0, 0, .19), 'rgba(20,20,30,.8)'); line(g, '#fff', .045, -.08, -.08, .08, .08); line(g, '#fff', .045, .08, -.08, -.08, .08); } },
    /* c8, The Key Party, Safe Word: somebody small is hanging from the lamp */
    sh26: { opens: 'doll', how: 'bunny', x: 9.1, y: 9.05, r: .5, title: 'He felt that', text: 'Somewhere, a robot is holding his ass and doesn’t know why.', each: () => Sound.go('voodoo13'),
      draw(g, st, c) { const u = c - st.at, a = st.done && u < 3 ? Math.sin(u * 9) * .8 * (1 - u / 3) : .08 * Math.sin(c * 1.6); at(g, 0, -1.3, () => { line(g, INK, .06, 0, 0, 0, .9); line(g, '#e8d8c0', .03, 0, 0, 0, .9); at(g, 0, 1.3, () => { both(q => { sh(g, oval(q * .3, .06, .12, .09), '#e8c89a', '#b8905c', .045); sh(g, oval(q * .13, .4, .1, .13), '#e8c89a', '#b8905c', .045); }); sh(g, svg('M-.25,.32Q-.34,-.02 -.22,-.08H.22Q.34,-.02 .25,.32Z'), '#ff7a5a', '#b84a34', .05); sh(g, svg('M-.3,-.08Q-.36,-.44 0,-.46Q.36,-.44 .3,-.08Q0,.06 -.3,-.08Z'), '#e8c89a', '#b8905c', .05); both(q => { line(g, INK, .04, q * .13 - .05, -.29, q * .13 + .05, -.19); line(g, INK, .04, q * .13 + .05, -.29, q * .13 - .05, -.19); }); line(g, INK, .03, -.1, -.08, .1, -.08); line(g, '#d8e0f0', .03, .2, -.36, .4, -.62); fill(g, oval(.42, -.64, .06), '#ff4a7a'); }); }, a); } }
  };
  let egg = null, st = null;
  const eggOf = (level, mode) => mode === 'one' && level && !level.bonus13 ? EGGS[level.id] : null;
  const hatch = (E, C) => { const d = byEgg[E.opens], S = C.save.bon13 = C.save.bon13 || {}; if (S[d.id]) return; S[d.id] = 2; C.keep(); Sound.go('unlock13'); C.toast(`<img src="${C.pic('pom')}" alt=""><span><b>${E.title}</b>${E.text} A bonus level is open: ${d.name}.</span>`); };
  const known = (E, C) => { const S = C.save.bon13 || {}; return !!S[byEgg[E.opens].id]; };
  /* a finger on it. Gives back true if there was something there */
  B.poke = (x, y, C) => {
    const E = C.screen === 'play' ? eggOf(C.level, C.mode) : null; if (!E || E.how !== 'finger' || !st || st.level !== C.level.id) return false; const [ex, ey] = E.spot ? E.spot(st) : [E.x, E.y]; if (hypot(x - ex, y - ey) > E.r) return false;
    if (st.done) { if (E.after) E.after(C, st); return true; } st.n++; st.at = C.clock; if (E.each) E.each(C, st); if (st.n >= E.n) { st.done = 1; hatch(E, C); } return true;
  };
  /* once a frame, after everything else has been drawn */
  const watch = (g, flat, sim, clock, K13) => {
    const level = K13.level, E = eggOf(level, K13.mode); if (!E || K13.screen !== 'play') { if (!E) st = null; return; } if (!st || st.sim !== sim) st = { level: level.id, sim, n: st && st.level === level.id && E.keeps ? st.n : 0, t0: clock, at: -9, done: known(E, K13) && !E.again ? 1 : 0, was: 0 };
    if (!st.done) {
      if (E.how === 'bunny') for (const b of sim.bunnies) { if (!b.sling && !b.dead && hypot(b.x - E.x, b.y - E.y) < E.r + b.r) { st.done = 1; st.at = clock; if (E.each) E.each(K13, st); hatch(E, K13); break; } }
      else if (E.how === 'idle') { if (sim.shots) st.t0 = clock + 1e6; else if (clock - st.t0 > E.n) { st.done = 1; st.at = clock; hatch(E, K13); } }
      else if (E.how === 'back') { if (sim.shots === 1) for (const b of sim.bunnies) if (!b.sling && b.x < E.x) { st.done = 1; st.at = clock; hatch(E, K13); } }
      else if (E.how === 'up') for (const b of sim.bunnies) { if (b.sling) continue; if (b.y > E.y) b.high13 = 1; if (b.high13 && b.vy < 0 && b.y < 3.4 && b.y > 1.6 && Math.abs(b.x - 2.7) < E.r) { st.done = 1; st.at = clock; hatch(E, K13); break; } }
    }
    flat(); g.save(); g.lineCap = g.lineJoin = 'round'; const [ex, ey] = E.spot ? E.spot(st) : [E.x, E.y]; g.translate(ex, -ey); E.draw(g, st, clock); g.restore(); g.globalAlpha = 1;
  };
  { const over0 = B.over; B.over = (g, flat, sim, clock, K13) => { over0(g, flat, sim, clock, K13); watch(g, flat, sim, clock, K13); }; }

  /* ---------------- names, notes and colors ---------------- */
  B.join = ({ ACT, NAME, WHO, CHIP }) => { const hide = (o, k, v) => { if (!(k in o)) Object.defineProperty(o, k, { value: v, enumerable: false, configurable: true }); }; for (const k in B.CREW) { hide(NAME, k, B.CREW[k].name); hide(ACT, k, B.CREW[k].act); } const TINT = { wood13: ['#d9a566', '#b47c40', '#f0cc94'], glass13: ['#dff6ff', '#a8dcf0', '#ffffff'], card13: ['#e0b884', '#c89a64', '#f4d8b0'], china13: ['#ffffff', '#d8e0ec', '#c0d0e4'], rock13: ['#9a94a8', '#7a7490', '#c0bccc'], paper13: ['#fff4dc', '#e8d8b8', '#ffffff'], tin13: ['#b8c4d4', '#8c9ab0', '#e4ecf6'], wax13: ['#f0b0c8', '#d88aa8', '#ffe0ea'], foam13: ['#ffe28a', '#e8c060', '#fff4cc'], rubber13: ['#e0707a', '#b84a58', '#ffa8ac'] }; for (const k in TINT) hide(CHIP, k, TINT[k]); for (const [k, v] of Object.entries(B.WHO || {})) if (!(k in WHO)) WHO[k] = v; };
  B.WHO = { ball13: 'one with a number on him' };

  /* ---------------- the code for another phone: this half stands in front, BONE-, its letters, a full stop, and then the rest ---------------- */
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', sum = b => b.reduce((c, v) => (c * 31 + v) % 4093, 13), IDS = Array.from({ length: 48 }, (_, i) => 'bx' + (i + 1));
  B.half = p => {
    const b = [], put = (v, n) => { v = max(0, min(2 ** n - 1, Math.round(v))); for (let k = n - 1; k >= 0; k--) b.push(floor(v / 2 ** k) & 1); }, S = p.bon13 || {}; put(IDS.length, 8);
    for (const id of IDS) { const x = p.best[id], s = S[id] || 0, any = s || x || p.chal[id] || S['r' + id]; put(any ? 1 : 0, 1); if (!any) continue; put(s, 2); put(S['r' + id] ? 1 : 0, 1); put(x ? 1 : 0, 1); if (x) { put(x.s / 10, 17); put(x.t, 2); } put(p.chal[id] ? 1 : 0, 1); }
    put(sum(b), 12); while (b.length % 6) b.push(0); let s = ''; for (let i = 0; i < b.length; i += 6) s += ABC[b.slice(i, i + 6).reduce((t, v) => t * 2 + v, 0)]; return 'BONE-' + s + '.';
  };
  /* s: the whole code. p: the player the rest of it gave, or null if that was damaged. A code without BONE- is from before there were any bonus levels */
  B.other = (s, p) => {
    s = String(s).replace(/\s+/g, ''); if (!p || !/BONE-/.test(s)) return p; const m = /BONE-([A-Za-z0-9_-]+?)\.(?=[A-Z]{4}-)/.exec(s); if (!m) return null; const b = []; for (const ch of m[1]) { const v = ABC.indexOf(ch); for (let k = 5; k >= 0; k--) b.push(v >> k & 1); } let i = 0; const get = n => { let v = 0; while (n--) { if (i >= b.length) throw 0; v = v * 2 + b[i++]; } return v; };
    try { const S = p.bon13 = p.bon13 || {}, n = get(8); for (let q = 0; q < n; q++) { const id = 'bx' + (q + 1); if (!get(1)) continue; const v = get(2), r = get(1), x = get(1) ? { s: get(17) * 10, t: get(2) } : null, c = get(1); if (!byId[id]) continue; if (v) S[id] = v; if (r) S['r' + id] = 1; if (x) p.best[id] = x; if (c) p.chal[id] = 1; } const c = sum(b.slice(0, i)); return get(12) === c ? p : null; } catch (e) { return null; }
  };

  /* the typefaces the pictures use are in fonts_gags.css; asked for early, so that a backdrop is never painted before its letters are there */
  B.fonts = d => { const A = B.art[d.id]; if (!A || !document.fonts || !document.fonts.load) return Promise.resolve(); return Promise.all((A.fonts || []).map(f => document.fonts.load(`40px "${f}"`, 'Aa0').catch(() => {}))); };
  { const f = () => { for (const d of ALL) B.fonts(d); }; if (window.requestIdleCallback) requestIdleCallback(f, { timeout: 6000 }); else setTimeout(f, 3000); }

  { const w = Levels.bonus13.PLACES, C = [null, null, ['#3aa6a0', '#1c5a6a', '#1c5a6a', '#e8fffa'], ['#8a5ad8', '#3a1c6a', '#4a2480', '#f0e6ff'], ['#6aa83a', '#2c5a1c', '#2f5a1c', '#f0ffdc'], ['#e08a3a', '#8a3a1c', '#8a3a1c', '#fff0dc'], ['#d84a6a', '#6a1430', '#7a1a38', '#ffe6ec'], ['#b8804a', '#5a3418', '#5a3418', '#fff0dc'], ['#a85ab0', '#4a1c58', '#54205f', '#fbe8ff']], el = document.createElement('style');
    el.textContent = C.map((c, i) => c ? `#worlds .w${w[i]}{background:linear-gradient(120deg,${c[0]},${c[1]})}#levels.w${w[i]} button.won i{border-color:${c[2]}}` : '').join('') + '#card .again13{font-size:.8em;line-height:1.3;opacity:.86;max-width:38em;margin:.1em auto .35em;text-wrap:balance}#levels.w4,#levels.w9{grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:1fr 1fr;padding-inline:.55em}#levels.w4 i,#levels.w9 i{font-size:1em}#levels .want13{display:block;text-align:center;height:auto;margin-top:.55em;line-height:1.12;white-space:normal;text-wrap:balance;font-size:.66em;opacity:.95;max-width:11.5em}#levels .want13 img{width:1.2em;height:1.2em;object-fit:contain;display:inline;vertical-align:-.25em;margin-right:.2em}'; document.head.appendChild(el); }
})();
