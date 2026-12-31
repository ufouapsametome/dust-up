/* Dust-Up 9.0: stress vomit. Now and then somebody who is only standing there, waiting for something to happen, loses his lunch: a bunny in the line, the one on the launcher, or a robot.
 *
 * HOW OFTEN. Every time the player is left to think (a bunny is ready and nobody is in the air), each character rolls once: ODDS, one time in 200. If the player goes on thinking they roll again every EVERY seconds.
 *   With everybody who stands around in a level that comes to about one in every eight or nine levels. It never happens in a lesson, a story, a cutaway or while something is flying, and never to two at once.
 * WHAT. Cheeks full and eyes crossed, two heaves, a stream that falls the way things fall in that place (sideways on a small planet, slowly on the moon), onto whatever is under it: a puddle on the floor, or a mess that hangs over the edge of a crate and goes with it when the crate goes.
 *   Bunnies bring up carrots and corn, robots whatever was in the bag: nuts, screws, buttons and lint.
 * Pictures only: nothing in here touches the rules, and it never uses their dice (Math.random only), so no level plays differently because of it.
 *
 * main.js calls init once, tick for every frame of play, look (a bunny) and ill (a robot) when it draws them, draw over the fort, load when the line moves up, let when somebody is aimed, and clear when a level begins.
 * The test scripts set window.PUKE_OFF, because it rolls dice. To see it: Dust.puke('sling'), Dust.puke(0) for the first in line, Dust.puke('bot', 2) for the third robot. */
(function () {
  'use strict';
  const Art = window.Art, K = Art.kit, { make, FACEN, RADIUS, FUR, mark, fit, splat } = K, { TAU, rng, lin } = Art, ODDS = 1 / 200, EVERY = 10, rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  /* two kinds of it: 0 is what comes out of a bunny, 1 what comes out of a robot */
  const BILE = [
    { rim: '#33420a', deep: '#8fae22', mid: '#b2d236', lit: '#eaf88a', edge: '#7f9c1e', dim: ['rgba(50,60,0,0)', 'rgba(50,60,0,.42)'], gleam: 'rgba(250,255,214,.65)', glint: '252,255,224' },
    { rim: '#2b2712', deep: '#857c40', mid: '#a89e58', lit: '#e2daa2', edge: '#6e6634', dim: ['rgba(40,34,10,0)', 'rgba(40,34,10,.45)'], gleam: 'rgba(255,250,220,.5)', glint: '255,250,224' }
  ], INK = '#2a1230';

  /* ---------------- the pictures ---------------- */
  /* what is in it. Bunnies: carrot, corn, a bit of greens. Robots: a nut, a screw, a shirt button, a ball of lint */
  const inked = (g, path, c, lw = .02) => { path(); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = lw * 2; g.stroke(); path(); g.fillStyle = c; g.fill(); };
  const BITS = [[
    g => { inked(g, () => { g.beginPath(); g.moveTo(-.065, -.05); g.lineTo(.05, -.065); g.lineTo(.07, .04); g.lineTo(-.045, .065); g.closePath(); }, '#ff8a2c'); g.fillStyle = '#ffc06a'; g.beginPath(); g.moveTo(-.055, -.042); g.lineTo(.045, -.055); g.lineTo(.04, -.025); g.lineTo(-.045, -.01); g.fill(); },
    g => { inked(g, () => { g.beginPath(); g.ellipse(0, 0, .058, .043, .4, 0, TAU); }, '#ffdc4c', .018); g.fillStyle = '#fff6b0'; g.beginPath(); g.ellipse(-.012, -.014, .022, .012, .4, 0, TAU); g.fill(); },
    g => { inked(g, () => { g.beginPath(); g.moveTo(-.07, .02); g.quadraticCurveTo(-.01, -.07, .075, -.02); g.quadraticCurveTo(.02, .05, -.07, .02); }, '#4e9a34', .016); }
  ], [
    g => { const hex = r => { g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(Math.cos(i / 6 * TAU + .3) * r, Math.sin(i / 6 * TAU + .3) * r); g.closePath(); }; inked(g, () => hex(.082), '#c3cbd8'); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, .036, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = .014; g.beginPath(); g.arc(0, 0, .06, 3.3, 4.7); g.stroke(); },
    g => { g.save(); g.rotate(-.6); inked(g, () => { g.beginPath(); g.rect(-.06, -.016, .12, .032); }, '#aab3c2', .017); inked(g, () => { g.beginPath(); g.rect(-.085, -.046, .035, .092); }, '#dfe5ee', .017); g.strokeStyle = INK; g.lineWidth = .009; for (const x of [-.02, .01, .04]) { g.beginPath(); g.moveTo(x, -.016); g.lineTo(x + .012, .016); g.stroke(); } g.restore(); },
    g => { inked(g, () => { g.beginPath(); g.arc(0, 0, .066, 0, TAU); }, '#e2483c', .018); g.fillStyle = INK; for (const [x, y] of [[-.018, -.018], [.018, -.018], [-.018, .018], [.018, .018]]) { g.beginPath(); g.arc(x, y, .0095, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = .012; g.beginPath(); g.arc(0, 0, .046, 3.4, 4.8); g.stroke(); },
    g => { const R = rng(9); g.fillStyle = '#b9adc6'; g.strokeStyle = '#6f6480'; g.lineWidth = .014; g.beginPath(); g.arc(0, 0, .06, 0, TAU); g.fill(); g.stroke(); g.lineWidth = .009; for (let i = 0; i < 9; i++) { const a = R() * TAU, r = .05 + R() * .03; g.beginPath(); g.arc(Math.cos(a) * .02, Math.sin(a) * .02, r, a, a + 1.1); g.stroke(); } }
  ]];
  Art.pukebit = (kind, i) => make('pukebit' + kind + i % BITS[kind].length, .19, .19, g => BITS[kind][i % BITS[kind].length](g), .02, 190);
  /* a puddle on the floor. It is drawn lying down (pressed flat), so the bits in it are stretched here to look right there */
  Art.pukepool = (kind, i) => make('pukepool' + kind + i % 3, 3, 3, g => { splat(g, rng(407 + i % 3 * 31 + kind * 7), .95, 1, BILE[kind]); const R = rng(53 + i % 3 * 11 + kind), n = BITS[kind].length; for (let k = 0; k < 9; k++) { const a = k * 2.4 + R(), r = (.12 + R() * .62), sp = Art.pukebit(kind, k % n); g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.scale(1.25, 3.2); g.rotate(R() * .8 - .4); g.drawImage(sp.c, -sp.w / 2, -sp.h / 2, sp.w, sp.h); g.restore(); } }, .05, 110);
  /* what is left on something that has an edge: a slick along the top, and it runs over. The top of the thing is the line y = 0 */
  const DROOL = [[-.33, .2, .075], [-.09, .5, .1], [.22, .3, .085], [.42, .17, .05]];
  Art.pukemess = (kind, i) => make('pukemess' + kind + i % 2, 1.2, 1.3, g => {
    const C = BILE[kind], f = i % 2 ? -1 : 1, L = DROOL.map(([x, d, w]) => [x * f, d, w]).sort((a, b) => a[0] - b[0]);
    const path = () => { g.beginPath(); g.moveTo(-.52, .02); g.quadraticCurveTo(-.5, -.075, -.34, -.085); g.quadraticCurveTo(-.12, -.13, .04, -.095); g.quadraticCurveTo(.26, -.125, .4, -.07); g.quadraticCurveTo(.52, -.06, .52, .02); let x1 = .52; for (const [x, d, w] of L.slice().reverse()) { g.quadraticCurveTo((x1 + x + w) / 2, .085, x + w * .8, .1); g.lineTo(x + w * .72, d - w); g.arc(x, d, w * 1.06, -.75, Math.PI + .75); g.lineTo(x - w * .8, .1); x1 = x - w; } g.quadraticCurveTo(-.5, .085, -.52, .02); g.closePath(); };
    g.lineJoin = 'round'; path(); g.strokeStyle = C.rim; g.lineWidth = .07; g.stroke(); path(); g.fillStyle = lin(g, 0, -.12, 0, .5, C.lit, C.mid, C.deep); g.fill();
    g.save(); path(); g.clip(); g.strokeStyle = C.gleam; g.lineCap = 'round'; g.lineWidth = .028; g.beginPath(); g.moveTo(-.4, -.045); g.quadraticCurveTo(-.1, -.095, .3, -.07); g.stroke(); for (const [x, d, w] of L) { g.lineWidth = .02; g.beginPath(); g.moveTo(x - w * .4, .1); g.lineTo(x - w * .42, d - w * .3); g.stroke(); } g.restore();
    const n = BITS[kind].length; [[-.3, -.05, .3], [-.02, -.07, 1.2], [.27, -.05, 2.3], [.12, .06, .8]].forEach(([x, y, a], k) => { const sp = Art.pukebit(kind, k % n); g.save(); g.translate(x * f, y); g.rotate(a); g.drawImage(sp.c, -sp.w / 2, -sp.h / 2, sp.w, sp.h); g.restore(); });
  }, .06, 120);

  /* Their faces. Each bunny's own: crossed eyes, with a green tinge round the nose; cheeks full (sick), or the mouth as wide as it goes (barf). MOUTH says where it is, with her radius as 1: middle, top, half its width, height */
  const MOUTH = { fluff: [.22, .25, .31, .46], clod: [.32, -.04, .45, .5], achoo: [.17, .15, .26, .36], zip: [.15, .22, .4, .5], shimmer: [.08, .18, .23, .34], tacky: [.05, .08, .32, .42], pocket: [.01, -.56, .21, .28], squelch: [.12, .27, .34, .42], rerun: [-.19, .2, .27, .34], turnip: [.12, .18, .31, .44], polly: [.15, .58, .29, .36], quickie: [.2, .16, .3, .42], rebound: [.17, .2, .3, .42], snacky: [.03, .16, .36, .42], scooter: [.06, .22, .29, .42], merkin: [.2, .31, .27, .38] };
  const FIT = { pocket: [1, .87], rerun: [.9, 1.04], squelch: [.946, 1] };          // as in bunnies.js
  const face0 = Art.face; Art.face = (k, r, mood) => {
    if (mood !== 'sick' && mood !== 'barf') return face0(k, r, mood); if (Art.xr9 || !MOUTH[k] || !FACEN[k]) return face0(k, r, 'hurt');
    const body = Art.body(k, r);
    return make('face' + k + mood, r * (k === 'fluff' ? 3 : 2.6), r * 2.8, g => {
      /* the tinge stays on her: where her body is, and nowhere else */
      const [x, y, w, h] = MOUTH[k], c = FUR[k].ink, my = y + h * .4, Z = 120, tmp = Art.canvas(r * 3 * Z, r * 3 * Z), t = tmp.getContext('2d'); t.translate(tmp.width / 2, tmp.height / 2); t.scale(Z, Z); t.save(); fit(t, k, r); const tinge = t.createRadialGradient(x, my, .05, x, my, .78); tinge.addColorStop(0, 'rgba(120,176,30,.62)'); tinge.addColorStop(.55, 'rgba(120,176,30,.36)'); tinge.addColorStop(1, 'rgba(120,176,30,0)'); t.fillStyle = tinge; t.fillRect(-1.5, -1.5, 3, 3); t.restore(); t.globalCompositeOperation = 'destination-in'; t.drawImage(body.c, -body.w / 2, -body.h / 2, body.w, body.h); g.drawImage(tmp, -tmp.width / 2 / Z, -tmp.height / 2 / Z, tmp.width / Z, tmp.height / Z);
      fit(g, k, r); g.lineCap = g.lineJoin = 'round';
      FACEN[k](g, 'hurt'); if (mood === 'sick') { for (const s of [-1, 1]) { const q = x + s * (w + .13); g.fillStyle = 'rgba(196,226,92,.6)'; g.beginPath(); g.ellipse(q, my, .15, .17, 0, 0, TAU); g.fill(); mark(g, c, .05, [[q + s * .02, my - .18], [q + s * .16, my], [q + s * .02, my + .18]]); } return; }
      if (k === 'rerun') { g.fillStyle = c; g.beginPath(); g.roundRect(x - w - .05, y - .05, w * 2 + .1, h + .1, .08); g.fill(); g.fillStyle = BILE[0].mid; g.beginPath(); g.roundRect(x - w + .02, y + .02, w * 2 - .04, h - .04, .05); g.fill(); g.strokeStyle = FUR.rerun.led; g.lineWidth = .035; g.stroke(); return; }
      /* wide open, corners down, full to the brim, and some of it already on her chin */
      const o = () => { g.beginPath(); g.moveTo(x - w * .82, y + h * .98); g.bezierCurveTo(x - w * 1.12, y + h * .2, x - w * .5, y - h * .1, x, y - h * .1); g.bezierCurveTo(x + w * .5, y - h * .1, x + w * 1.12, y + h * .2, x + w * .82, y + h * .98); g.quadraticCurveTo(x + w * .74, y + h * 1.34, x + w * .5, y + h * 1.04); g.quadraticCurveTo(x + w * .1, y + h * .94, x - w * .28, y + h * 1.04); g.quadraticCurveTo(x - w * .6, y + h * 1.6, x - w * .82, y + h * .98); g.closePath(); };
      o(); g.strokeStyle = c; g.lineWidth = .13; g.stroke(); g.fillStyle = '#4a1024'; g.fill(); g.save(); o(); g.clip(); g.fillStyle = BILE[0].mid; g.beginPath(); g.moveTo(x - w * 1.4, y + h * 1.9); g.lineTo(x - w * 1.4, y + h * .44); g.quadraticCurveTo(x - w * .5, y + h * .2, x, y + h * .38); g.quadraticCurveTo(x + w * .6, y + h * .52, x + w * 1.4, y + h * .32); g.lineTo(x + w * 1.4, y + h * 1.9); g.fill(); g.strokeStyle = BILE[0].lit; g.lineWidth = .06; g.beginPath(); g.moveTo(x - w * .7, y + h * .5); g.quadraticCurveTo(x - w * .3, y + h * .34, x + w * .1, y + h * .5); g.stroke(); g.restore();
    }, .06, 120);
  };
  /* where a robot's mouth is, from his middle: x to the right, y up. They look left */
  const GOB = { mini: [-.05, -.1], sweeper: [-.12, -.05], max: [-.25, -.04], fan: [-.1, -.5], upright: [-.12, .13], wetvac: [.04, .87], hover: [0, -.19], scrap: [-.1, -.14], bigvac: [-1.72, -.5], diver: [-.14, -.08], mower: [-.2, -.04], octo: [0, -.36], promo: [0, .14], rideon: [-1.1, -.47], icer: [0, .86], saucer: [0, .13], sudsy: [-.04, 0], wedge: [-.03, -.07], scoop: [0, .17], plowboy: [-.23, .1], wife: [-.12, -.04], patdown: [-.02, .1], drilldo: [.06, .06], clench: [0, .27], swarm: [0, -.2], claw: [-.2, .04], head7: [-.25, -.36], plumb7: [-.78, -.5], ring7: [-.2, .2], post7: [-.2, 1.02], humper: [0, -.05], skid: [.02, 0], bouncer: [0, -.08], pile: [0, .07] };

  /* ---------------- the noises ---------------- */
  const S = window.Sound.kit.S;
  /* the warning: a swallow that goes the wrong way */
  S.hurk = (r, bot) => { const { tone, puff, voice } = window.Sound.kit, f = (bot ? 300 : 560) * Math.pow(.45 / r, .8), z = clamp(.45 / r, .5, 1.3); voice([[0, f * .62], [.09, f * .95], [.24, f * .4]], ['oo', 'oh'], bot ? .2 : .25, 0, { size: z, wob: 26, dep: .1, type: bot ? 'square' : 'sawtooth' }); puff(420, 180, .16, .22, 'lowpass', 1, .05); if (bot) tone(90, 60, .2, .16, 'square', .04); };
  /* and out it comes, with everything that was in it */
  S.barf = (r, bot, len = .8) => { const { tone, puff, voice, rand } = window.Sound.kit, f = (bot ? 250 : 470) * Math.pow(.45 / r, .8), z = clamp(.45 / r, .5, 1.3), v = bot ? r > 1 ? 1.6 : 1.3 : 1.75; voice([[0, f * .7], [.1, f * 1.12], [len * .6, f * .8], [len, f * .42]], ['eh', 'oh'], .21 * v, 0, { size: z, wob: 33, dep: .17, type: bot ? 'square' : 'sawtooth' }); puff(950, 340, len, .34 * v, 'bandpass', 1.2, .05); puff(380, 160, len + .15, .3 * v, 'lowpass', 1, .1); for (let i = 0; i < 4 + len * 8; i++) puff(rand(600, 1500), rand(240, 480), .055, .17 * v, 'bandpass', 4, .2 + i * .085 + rand(0, .05)); if (bot) for (let i = 0; i < 4; i++) { const q = rand(1500, 2900); tone(q, q * .98, .08, .06, 'triangle', .35 + i * .13 + rand(0, .06)); } };

  /* ---------------- who, and when ---------------- */
  let H = null, P = null, next = 0, mess = [];                          // P: whoever is at it right now. mess: what is left on things
  const HEAVES = [[.95, .72], [2.05, .34]], END = 3.3, over = [];
  const level = () => H.sim.level || H.level, field = (x, y) => window.Sim.fieldAt(level(), x, y), wet = (x, y) => { const s = H.sim.sea; return !!s && y < s.y && x > s.x0 && x < s.x1; };
  const able = o => !o.out && !o.dead && !o.dozy && !o.carried && !!GOB[o.k] && !wet(o.x, o.y) && !P;
  const waiting = () => H.waiting() && !P;
  function roll() {
    if (level().bonus13) return; const s = H.sim, all = [{ sling: 1, k: s.loaded }, ...s.queue.map((k, i) => ({ q: i, k })), ...s.bots.filter(able).map(o => ({ bot: o.id, k: o.k }))].filter(c => c.bot !== undefined || MOUTH[c.k]), hit = all.filter(() => Math.random() < ODDS); if (hit.length) start(pick(hit), rand(0, 2.5));
  }
  function start(c, late = 0) {
    const bot = c.bot !== undefined, o = bot ? H.sim.bots.find(b => b.id === c.bot) : null; if (bot ? !o || !GOB[o.k] : !MOUTH[c.k]) return;          // nobody there, or nobody with a mouth
    const r = bot ? Math.max(.4, Math.sqrt(o.w * o.h) * .5) : RADIUS[c.k];
    P = { ...c, bot, id: c.bot, r, t: -late, n: 0, shot: 0, dir: bot ? (o.face > 0 ? 1 : -1) : 1, wide: bot ? clamp(.11 + o.w * .1, .17, .55) : .18 + r * .16, v: bot ? [2.7 + r, 1.7 + r * .9] : [2.1, 1.8], seed: Math.random() * 99 };
    for (const f of ['sick', 'barf']) if (bot) Art.robot(o.k, f, window.Sim.BOT[o.k].w, window.Sim.BOT[o.k].h); else Art.face(c.k, RADIUS[c.k], f);          // painted now, so that nothing stutters when it starts
  }
  /* whoever was at it is no longer there to be at it. What is in the air still comes down */
  function drop() { if (!P) return; const h = P.jet; if (h && h.t1 === undefined) h.t1 = H.clock; P = null; }
  const phase = p => { for (const [a, l] of HEAVES) if (p.t >= a && p.t < a + l) return 'barf'; return p.t < HEAVES[1][0] ? 'sick' : 'blink'; };
  /* how somebody looks who is at it: a face, a lean (into it), and a squeeze */
  const pose = p => { const f = phase(p), t = p.t, up = clamp(t * 1.4, 0, 1); if (f === 'barf') return { face: f, a: -p.dir * (p.bot ? .07 : .3) + Math.sin(t * 55) * .025, sq: 1.06 + Math.sin(t * 38) * .03 }; if (f === 'blink') return { face: f, a: -p.dir * .04, sq: .97 + Math.sin(t * 7) * .015 }; return { face: f, a: p.dir * (p.bot ? .04 : .1) * up + Math.sin(t * 46) * .022 * up, sq: 1 + Math.sin(t * 15) * .05 * up }; };
  const mine = (p, c) => p && p.t >= 0 && p.t < END && (c.sling ? p.sling : p.q === c.q && p.q !== undefined);
  const look = c => mine(P, c) && P.k === c.k ? pose(P) : null, ill = o => P && P.bot && P.id === o.id && P.t >= 0 && P.t < END && !o.out ? pose(P) : null;

  /* where the mouth is at this moment. at: middle, lean, size and squeeze, as main.js last drew whoever it is */
  function mouth(p) { const A = p.at; if (!A) return null; let x, y; if (p.bot) { [x, y] = GOB[p.k]; x *= -p.dir; } else { const [mx, my, , h] = MOUTH[p.k], [fx, fy] = FIT[p.k] || [1, 1]; x = mx * p.r * fx * A.z * (2 - A.sq); y = -(my + h * .55) * p.r * fy * A.z * A.sq; } const c = Math.cos(A.a), n = Math.sin(A.a); return [A.x + x * c - y * n, A.y + x * n + y * c]; }
  /* the way it falls, and what is in the way: points .03 of a second apart, and the last one is where it lands */
  function fall(x, y, vx, vy, self) {
    const pts = [[x, y]], dt = .03, w = H.sim.world; let land = null;
    for (let i = 0; i < 80 && !land; i++) {
      const [ax, ay] = field(x, y); vx += ax * dt; vy += ay * dt; const nx = x + vx * dt, ny = y + vy * dt; if (wet(nx, ny)) { land = { x: nx, y: H.sim.sea.y, water: 1 }; pts.push([nx, ny]); break; }
      let near = 2, hit = null; w.rayCast({ x, y }, { x: nx, y: ny }, (f, at, no, q) => { const b = f.getBody(), u = b.getUserData(); if (f.isSensor() || !u || u.type === 'bunny' || self && b === self.body) return -1; if (q < near) { near = q; hit = { x: at.x, y: at.y, nx: no.x, ny: no.y, b, u }; } return q; });
      if (hit) { land = hit; pts.push([hit.x, hit.y]); } else pts.push([nx, ny]); x = nx; y = ny; if (y < -9 || x < -12 || x > 45) break;
    }
    return { pts, land };
  }
  /* it has arrived */
  function lands(p, L) {
    const kind = p.bot ? 1 : 0, big = clamp(p.bot ? p.r * 1.6 : .8, .66, 2); H.splash(L.x, L.y, BILE[kind]);
    if (L.water) { for (let i = 0; i < 7; i++) H.add({ k: 'puff', x: L.x + rand(-.3, .3), y: L.y - rand(.05, .35), vx: rand(-.35, .35), vy: rand(-.25, .1), r: rand(.1, .2) * (1 + big * .5), gr: .4, t: 0, life: rand(2, 3.6), drag: .6, c: BILE[kind].mid }); return; }
    if (L.u.type === 'ground' && H.flatFloor && L.y < .12 && L.ny > .6) { H.puddle(L.x, big, kind + 1); return; }
    const o = L.u, box = o && o.w && !o.r && o.type !== 'ground', a = Math.atan2(-L.nx, L.ny), lie = box ? Math.abs(Math.cos(a - o.body.getAngle())) * o.w + Math.abs(Math.sin(a - o.body.getAngle())) * o.h : o && o.r ? o.r * 1.1 : 9, z = Math.min(big * 1.15, lie * .96), t = [L.ny, -L.nx]; let { x, y } = L;
    if (box) { const m = o.body.getPosition(), off = (x - m.x) * t[0] + (y - m.y) * t[1], room = Math.max(0, (lie - z) / 2), to = clamp(off, -room, room); x += (to - off) * t[0]; y += (to - off) * t[1]; }          // not over the edge
    const q = L.b.getLocalPoint({ x, y }); mess.push({ b: L.b, u: o, x: q.x, y: q.y, a: a - L.b.getAngle(), z, kind, i: Math.random() * 2 | 0, t: H.clock }); if (mess.length > 12) mess.shift();
  }
  function tick(dt) {
    if (!waiting()) { if (!P) next = 0; } else { if (!next) next = H.clock + rand(.5, 1.4); if (H.clock > next) { next = H.clock + EVERY; if (!window.PUKE_OFF) roll(); } }
    for (let i = over.length - 1; i >= 0; i--) if (over[i].t1 !== undefined && H.clock - over[i].t1 > 3) over.splice(i, 1);
    if (!P) return; const p = P, o = p.bot ? H.sim.bots.find(b => b.id === p.id) : null; if (H.over() || p.bot && (!o || o.out || o.dead) || !p.bot && p.t < 0 && !H.waiting()) { drop(); return; }
    const was = p.t; p.t += dt; const at = q => was < q && p.t >= q; if (p.t < 0) return; if (at(.12) || at(.58)) { window.Sound.go('hurk', p.r, p.bot); if (at(.58)) H.buzz(12); }
    HEAVES.forEach(([a, l], n) => {
      if (at(a)) { window.Sound.go('barf', p.r, p.bot, l); H.buzz(n ? 14 : [24, 30, 40]); p.jet = { p, t0: H.clock, k: n ? .72 : 1, kind: p.bot ? 1 : 0 }; over.push(p.jet); const m = mouth(p); if (m && !n) { H.say(m[0], m[1] + p.r + .5, pick(p.bot ? ['Hurrrk', 'Bag full!', 'Blorp!', 'Error: lunch'] : ['Hurrrk', 'Blaaargh', 'Hyuuurk', 'Nerves!']), .72, p.bot ? '#ded79a' : '#dff07a'); H.stare(p); } }
      if (at(a + l) && p.jet) p.jet.t1 = H.clock;
    });
    if (p.t >= END) P = null;
  }

  /* ---------------- drawing ---------------- */
  /* the stream, as long as what has left the mouth and not landed yet. It is one ribbon: ink round it, the color, a streak of light, and lunch riding along in it */
  function ribbon(J) {
    const p = J.p, now = H.clock, m = mouth(p); if (J.t1 === undefined || !J.way) { if (!m) return; const o = p.bot ? H.sim.bots.find(b => b.id === p.id) : null, h = .92 + .1 * Math.sin(now * 31 + p.seed); J.way = fall(m[0], m[1], p.v[0] * p.dir * h * J.k, p.v[1] * h * J.k, o); }
    const { pts, land } = J.way, age = (now - J.t0) / .03, from = J.t1 === undefined ? 0 : (now - J.t1) / .03, end = pts.length - 1, to = Math.min(age, end); if (land && age >= end && !J.down) { J.down = 1; lands(p, land); } if (land && age >= end && from < end && Math.random() < .5) H.spit(land.x, land.y, BILE[J.kind]); if (from >= end || to <= from) return;
    const at = q => { const i = clamp(Math.floor(q), 0, end), j = Math.min(end, i + 1), f = q - i; return [pts[i][0] + (pts[j][0] - pts[i][0]) * f, pts[i][1] + (pts[j][1] - pts[i][1]) * f]; }, W = p.wide * J.k, g = H.g, C = BILE[J.kind], M = [], sd = p.seed;
    /* how thick it is at a place. The lumps belong to what is falling (age - q), so they travel with it; and it spreads on the way down */
    const thick = q => { const u = age - q; return W * (.92 + .3 * Math.sin(u * 1.15 + sd) + .2 * Math.sin(u * 2.7 + sd * 2)) * (.8 + .5 * q / Math.max(12, end)) * Math.min(1, .45 + (to - q) * .3) * (J.t1 === undefined ? 1 : Math.min(1, .3 + (q - from) * .35)); };
    for (let q = from; ; q = Math.min(to, q + .7)) { const [x, y] = at(q), [x1, y1] = at(Math.max(0, q - .5)), [x2, y2] = at(Math.min(end, q + .5)), d = Math.hypot(x2 - x1, y2 - y1) || 1, bend = Math.sin((age - q) * .8 + sd) * W * .16 * Math.min(1, q / 4), nx = -(y2 - y1) / d, ny = (x2 - x1) / d; M.push([x + nx * bend, y + ny * bend, nx, ny, thick(q) / 2]); if (q >= to) break; }
    const shape = (grow, off = 0) => { const p = new Path2D(), e = M.length - 1; M.forEach(([x, y, nx, ny, w], i) => { const h = w * grow, X = x + nx * (h + off * w), Y = -(y + ny * (h + off * w)); i ? p.lineTo(X, Y) : p.moveTo(X, Y); }); for (let i = e; i >= 0; i--) { const [x, y, nx, ny, w] = M[i], h = w * grow; p.lineTo(x - nx * (h - off * w), -(y - ny * (h - off * w))); } p.closePath(); for (const i of [0, e]) { const [x, y, nx, ny, w] = M[i], X = x + nx * off * w, Y = -(y + ny * off * w), h = Math.max(.01, w * grow); p.moveTo(X + h, Y); p.arc(X, Y, h, 0, TAU); } return p; };
    H.flat(); g.lineCap = g.lineJoin = 'round'; const S0 = shape(1); g.strokeStyle = C.rim; g.lineWidth = .085; g.stroke(S0); g.fillStyle = C.mid; g.fill(S0); g.fillStyle = C.lit; g.fill(shape(.5, .22 * -p.dir)); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(shape(.12, .5 * -p.dir));
    if (J.t1 === undefined && Math.random() < .5) { const [x, y] = pts[0]; H.add({ k: 'goo', x, y, vx: p.dir * rand(1, 3.4), vy: rand(1, 3), r: rand(.03, .07) * (1 + p.r * .5), t: 0, life: rand(.35, .7), gy: -13, c: Math.random() < .5 ? C.mid : C.lit }); }
    const n = BITS[J.kind].length; for (let k = 0; k < 40; k++) { const q = age - k * 2.7 - (p.seed % 1); if (q < from + .6) break; if (q > to - .4) continue; const [x, y] = at(q), s = Math.sin(k * 7.3 + p.seed); H.stamp(Art.pukebit(J.kind, k % n), x + s * W * .3, y + s * W * .12, k * 1.9 + now * 5, clamp(W / .16, .9, 2.1) * (.85 + .25 * Math.sin(k * 3.1))); }
  }
  function draw() {
    for (const q of mess) { if (q.u && (q.u.dead || q.u.out && H.sim.t - q.u.outT > (q.u.fade || 1) * .6)) continue; const w = q.b.getWorldPoint({ x: q.x, y: q.y }), t = H.clock - q.t, grow = clamp(.3 + t * 2.2, 0, 1), run = clamp(.35 + t * .4, 0, 1), a = q.a + q.b.getAngle(), dn = -.65 * q.z * run + .05 * q.z; H.stamp(Art.pukemess(q.kind, q.i), w.x, w.y, a, q.z * grow, q.z * run); }
    for (const J of over) ribbon(J);
  }

  window.Puke = { init(h) { H = h; }, tick, draw, look, ill, mouth, drop, start, able, roll, waiting, ODDS, EVERY, HEAVES, END, MOUTH, GOB,
    /* main.js tells where it has just drawn him */ at(x, y, a, z = 1, sq = 1) { if (P) P.at = { x, y, a, z, sq }; },
    /* the line moves up: the next one hops onto the launcher, and that is no moment to be sick */ load() { if (!P || P.bot) return; if (P.sling || !P.q) { drop(); return; } P.q--; },
    /* a hand on her: she pulls herself together */ let() { if (P && P.sling) drop(); },
    clear() { P = null; next = 0; mess = []; over.length = 0; }, get now() { return P; }, get mess() { return mess; }, get jets() { return over; } };
})();
