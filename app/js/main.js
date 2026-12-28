/* Dust-Up: drawing, touch, camera, menus. The rules live in sim.js, the pictures in art.js, the levels in levels.js, the story in scenes.js. */
(function () {
  'use strict';
  const { STEP, PACE, GRAVITY, SLING, BUNNY, BOT, SPARE, GOALS } = Sim;
  const $ = id => document.getElementById(id);
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, rand = (a, b) => a + Math.random() * (b - a), smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const app = window.DustApp || null;                                  // present only inside the Android app
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FLOOR = 1.55;                                                  // how much floor shows below the line things stand on
  const DEFS = Levels.defs, WORLDS = Levels.WORLDS, DATA = Levels.DATA;
  /* the six campaigns: which places they have, what is hidden there, and how they end */
  const CAMPS = [
    { name: 'The House', thing: 'sock', one: 'A lost sock', got: 'Lost sock found', many: 'lost socks', last: 'l20', end: 4, won: 'The house belongs to the bunnies', where: 'in the house', face: 'fluff', room: 0 },
    { name: 'The Far Side', thing: 'remote', one: 'A remote control button', got: 'Remote button found', many: 'remote buttons', last: 'p20', end: 9, won: 'The far side belongs to the bunnies', where: 'on the far side', face: 'pocket', room: 4 },
    { name: 'High Tide', thing: 'duck', one: 'A lost duckling', got: 'Duckling found', many: 'ducklings', last: 'e20', end: 36, won: 'The bathroom belongs to the bunnies', where: 'in the bathroom', face: 'squelch', room: 8 },
    { name: 'Channel Hopping', thing: 'reel', one: 'A lost film reel', got: 'Film reel found', many: 'film reels', last: 'g20', end: 37, won: 'Every channel belongs to the bunnies', where: 'on television', face: 'rerun', room: 12 },
    { name: 'Out the Cat Door', thing: 'bug', one: 'A ladybug', got: 'Ladybug found', many: 'ladybugs', last: 'z20', end: 38, won: 'The yard belongs to the bunnies', where: 'in the yard', face: 'turnip', room: 17 },
    { name: 'The Fridge Door', thing: 'letter', one: 'A missing letter', got: 'Letter found', many: 'letters', last: 'w20', end: 39, won: 'The fridge belongs to the bunnies', where: 'on the fridge', face: 'polly', room: 21 }
  ], SPELL = 'DUSTBUNNIES!';
  const SONG = ['couch', 'kitchen', 'attic', 'laundry', 'moon', 'station', 'belt', 'planet', 'harbor', 'docks', 'reef', 'deep', 'toons', 'noon', 'late', 'show', 'patio', 'patch', 'tree', 'heap', 'list', 'letters', 'freezer', 'behind'];
  const camp = d => d.world < 5 ? 0 : d.world < 10 ? 1 : (WORLDS[d.world] || {}).camp || 0, side = d => d.world === 4 || d.world === 9, taleOf = w => w < 10 ? w : w + 10;      // side: the bonus levels, which are not on the way to anywhere
  const roomFor = d => side(d) ? d.room : d.world > 9 ? d.world - 2 : d.world > 4 ? d.world - 1 : d.world, boss = k => (BOT[k].cap || 999) < 100;
  const campNow = () => roomNow < 4 ? 0 : roomNow < 8 ? 1 : 2 + (roomNow - 8 >> 2), space = () => roomNow >= 4 && roomNow < 8;

  /* ---------------- saving ---------------- */
  const VERSION = '7.2', KEY = 'dust-up-1', SETS = { music: 1, sfx: 1, buzz: 1, tips: 1, pace: 1, line: 1, shake: 2 };
  const blank = () => ({ name: '', best: {}, skip: {}, seen: {}, fails: {}, chal: {}, socks: {}, story: {}, open: {}, eggs: {}, own: {}, wear: {}, daily: {}, diff: 1, spent: 0, last: '', dark: 1, sky: 1, wet: 1, film: 1, dusk: 1, snack: 1, deco: 1 });
  const BEFORE = [['c', 10], ['k', 10], ['a', 10], ['l', 10], ['s', 4]].flatMap(([k, n]) => Array.from({ length: n }, (_, i) => k + (i + 1)));      // the order the house was played in before the rooms were rearranged
  /* any version's saved game becomes this version's. GAME goes up whenever the forts change: from then on an old score makes way for the first new win, and everything won stays won. */
  const GAME = 6, aged = p => { for (const k in p.best) p.best[k] = { ...p.best[k], old: 1 }; return p; };
  function adopt(o) {
    if (!o || typeof o !== 'object') return null;
    if (o.v === 3 && Array.isArray(o.players) && o.players.length) return { v: 3, game: GAME, ...((o.game | 0) < GAME && o.players.some(p => p && p.best && Object.keys(p.best).length) || o.fresh ? { fresh: 1 } : {}), who: clamp(o.who | 0, 0, o.players.length - 1), players: o.players.slice(0, 3).map(p => (o.game | 0) < GAME ? aged({ ...blank(), ...p }) : { ...blank(), ...p }), set: { ...SETS, ...o.set } };
    const p = blank(), t = o.set || {}, had = id => p.best[id] || p.skip[id]; for (const k of ['best', 'skip', 'seen', 'fails', 'chal', 'socks', 'story']) if (o[k]) p[k] = { ...o[k] };
    for (const k in p.best) p.best[k] = { ...p.best[k], old: 1 };              // the forts have changed, so an old score makes way for the first new win; pompoms stay
    BEFORE.forEach((id, i) => { if (!i || had(id) || had(BEFORE[i - 1])) p.open[id] = 1; });
    return { v: 3, game: GAME, ...(Object.keys(p.best).length ? { fresh: 1 } : {}), who: 0, players: [p], set: { ...SETS, music: t.music === 0 ? 0 : 1, sfx: t.sfx === 0 ? 0 : 1, buzz: t.buzz === 0 ? 0 : 1, tips: t.tips === 0 ? 0 : 1 } };
  }
  /* Everybody starts here, with nothing. What has been won lives only in one file on this phone (or in this browser), never in the game's own code.
     If that file was ever damaged, the copy from the last good start takes over. */
  let root = { v: 3, game: GAME, who: 0, players: [blank()], set: { ...SETS } };
  const spareCopy = s => { try { if (app) app.saveSpare(s); else localStorage.setItem(KEY + '-spare', s); } catch (e) { /* an older shell, or storage is off */ } };
  { const read = f => { try { const s = f(); return s ? adopt(JSON.parse(s)) : null; } catch (e) { return null; } }, now = read(() => app ? app.load() : localStorage.getItem(KEY)), was = now || read(() => app ? app.loadSpare() : localStorage.getItem(KEY + '-spare')); if (was) root = was; if (now) spareCopy(JSON.stringify(now)); }
  let save = root.players[root.who]; const opt = root.set;
  function keep() { try { const s = JSON.stringify(root); if (app) app.save(s); else localStorage.setItem(KEY, s); } catch (e) { /* play on without saving */ } }
  const buzz = ms => { if (!opt.buzz) return; try { if (app) app.buzz([].concat(ms).join(',')); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* no motor */ } };
  const SOCKED = WORLDS.map((_, w) => w === 4 ? [] : DEFS.filter((d, i) => d.world === w && Levels.build(d, i).sock).map(d => d.id));
  const HIDES = new Set(SOCKED.flat()), IDS = CAMPS.map((_, c) => DEFS.filter(d => camp(d) === c).map(d => d.id)), HID = IDS.map(a => a.filter(id => HIDES.has(id))), BUTTONS = HID[1], RUN = CAMPS.map((_, c) => DEFS.map((d, i) => i).filter(i => camp(DEFS[i]) === c && !side(DEFS[i])));      // RUN: the levels of a campaign in order
  const letterOf = id => SPELL[HID[5].indexOf(id)] || '!', charm = (d, got = true) => { const c = CAMPS[camp(d)]; return (c.thing === 'letter' ? 'letter' + letterOf(d.id) : c.thing) + (got ? '' : '0'); };
  const tally = ids => ({ pom: [ids.reduce((t, id) => t + (save.best[id] ? save.best[id].t : 0), 0), ids.length * 3], star: [ids.filter(id => save.chal[id]).length, ids.length], sock: [ids.filter(id => HIDES.has(id) && save.socks[id]).length, ids.filter(id => HIDES.has(id)).length] });
  /* Two things to win in each campaign: every pompom and every star. A prize that has been seen is kept for good, even if more levels turn up later. */
  const PRIZES = CAMPS.flatMap((_, c) => ['pom', 'star'].map((what, k) => ({ half: c, what, tale: c < 2 ? 10 + c * 2 + k : 40 + (c - 2) * 2 + k }))), has = i => !!save.story[PRIZES[i].tale], due = () => PRIZES.find(p => { if (save.story[p.tale]) return false; const T = tally(IDS[p.half])[p.what]; return T[0] >= T[1]; }), golden = () => [0, 1, 2, 3].every(has), crowned = () => PRIZES.every((p, i) => has(i));
  /* and two in every place, in each round: a show for the last pompom and one for the last star. They are kept with the stories, as scenes 100 and up. */
  const PLACES = WORLDS.map((_, w) => w).filter(w => !side({ world: w })), inPlace = w => DEFS.filter(d => d.world === w).map(d => d.id), showNo = (w, what, two) => Shows.of(roomFor({ world: w }), what, two);
  const sweep = (w, what, two) => { const L = inPlace(w), k = two ? 'r' : ''; return what === 'pom' ? [L.reduce((t, id) => t + (save.best[id + k] ? save.best[id + k].t : 0), 0), L.length * 3] : [L.filter(id => save.chal[id + k]).length, L.length]; };
  const showDue = w => { if (side({ world: w })) return null; for (const two of [0, 1]) for (const what of ['pom', 'star']) { const n = showNo(w, what, two); if (save.story[n]) continue; const [a, b] = sweep(w, what, two); if (a >= b) return { w, what, two, n }; } return null; }, anyShow = () => { for (const w of PLACES) { const q = showDue(w); if (q) return q; } return null; };
  const LOOK = ['dark', 'sky', 'wet', 'film', 'dusk', 'snack'], lookOn = c => has(c * 2 + 1) && !!save[LOOK[c]];      // what every star in a campaign changes, and the switch for it
  const socksIn = w => SOCKED[w].filter(id => save.socks[id]).length, buttons = () => BUTTONS.filter(id => save.socks[id]).length;
  const done = i => !!(save.best[DEFS[i].id] || save.skip[DEFS[i].id]);
  const place = i => DEFS.slice(0, i).filter(d => d.world === DEFS[i].world).length + 1;
  const open = i => { const d = DEFS[i]; return d.world === 4 ? done(i) || !!save.open[d.id] || socksIn(d.room) === SOCKED[d.room].length : i === 0 || done(i) || !!save.open[d.id] || d.world === 9 || (place(i) > 1 ? done(i - 1) : camp(d) > 0 || done(i - 11)); };                    // in the house the next room opens halfway through the one before
  const frontier = c => { const L = RUN[c], i = L.find(i => !done(i)); return i === undefined ? L[L.length - 1] : i; };
  /* where "Keep playing" goes: on from the last level played */
  function onward() { const i = DEFS.findIndex(d => d.id === save.last); if (i < 0) return frontier(0); const c = camp(DEFS[i]), k = RUN[c].find(k => k >= i && !done(k)); return !side(DEFS[i]) && k !== undefined && open(k) ? k : frontier(c); }
  const num = n => Math.round(n).toLocaleString('en-US');
  const roomWon = w => DEFS.some(d => d.world === w && d.boss) ? DEFS.some(d => d.world === w && d.boss && save.best[d.id]) : w === 4 || w === 9;
  const DAY = 864e5, today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / DAY); };
  const hour = () => new Date().getHours(), late = () => hour() >= 23 || hour() < 5, festive = () => { const d = new Date(), m = d.getMonth(), q = d.getDate(); return m === 11 && q >= 10 || m === 0 && q <= 6; };

  /* ---------------- the stage ---------------- */
  const stage = $('stage'), cv = $('view'), g = cv.getContext('2d', { alpha: false });
  let W = 800, H = 400, DPR = 1, maxDPR = 2, turned = false, off = [0, 0], vig = null;
  function layout() {
    const prevW = W, prevH = H, wasTurned = turned, offset = off;
    const vw = innerWidth, vh = innerHeight, touch = matchMedia('(pointer: coarse)').matches;
    turned = touch && vh > vw * 1.15 && vw < 620;                      // phone held upright: draw the game sideways
    const sw = turned ? vh : vw, sh = turned ? vw : vh;
    W = sw; H = sh; if (W / H < 1.5) H = W / 1.5; if (W / H > 2.5) W = H * 2.5; W = Math.round(W); H = Math.round(H);
    off = [Math.round((sw - W) / 2), Math.round((sh - H) / 2)];
    stage.style.width = W + 'px'; stage.style.height = H + 'px'; stage.style.fontSize = clamp(Math.min(H / 412, W / 790) * 16, 11.5, 25) + 'px';
    stage.style.transform = (turned ? `translate(${vw}px,0) rotate(90deg) ` : '') + `translate(${off[0]}px,${off[1]}px)`;
    document.body.classList.toggle('turned', turned); document.body.classList.toggle('slim', W / H < 1.85);
    DPR = Math.min(maxDPR, window.devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    vig = Art.canvas(W / 4, H / 4); const q = vig.getContext('2d'), r = q.createRadialGradient(W / 8, H / 8, H / 9, W / 8, H / 8, W / 6.4); r.addColorStop(0, 'rgba(36,8,40,0)'); r.addColorStop(1, 'rgba(36,8,40,.46)'); q.fillStyle = r; q.fillRect(0, 0, W, H);
    if (level && (W !== prevW || H !== prevH || turned !== wasTurned || off[0] !== offset[0] || off[1] !== offset[1])) { clearTouch(); view = null; fit(); snapCam(); }
  }
  const spot = e => { const x = turned ? e.clientY : e.clientX, y = turned ? innerWidth - e.clientX : e.clientY; return [x - off[0], y - off[1]]; };

  /* ---------------- state ---------------- */
  let mode = 'one', helped = 0, fresh = true, hold = null, fast = 0, eggd = {}, idle = 0, landing = null, ring = null, fx = {}; let screen = 'title', level = null, li = 0, sim = null, paused = false, acc = 0, clock = 0, slow = 1, slowT = 0, intro = 0, room = null, roomNow = -1, rooms = [];
  let aim = null, demoT = 0, base = { s: 30, x: 12 }, shown = 0, ended = 0, focus = null, view = null, band = { x: 0, y: 0, vx: 0, vy: 0 }, loadT = -9;
  let chain = 0, chainT = -9, chimeT = -9, jeer = -9, stay = { t: -9, x: 0 }, lesson = null, rep = null, tale = null, flash = -9;
  const cam = { x: 12, y: 0, z: 1, s: 30, shake: 0 };
  let parts = [], trail = null, old = null, trail2 = null, faces = new Map(), hops = [], motes = [];
  for (let i = 0; i < 34; i++) motes.push({ x: rand(-6, 30), y: rand(0, 11), r: rand(.015, .05), p: rand(0, 9), v: rand(.05, .2) });

  function fit() {
    const left = level.q.length > 4 ? -2.9 - Math.max(0, level.q.length - 6) * .78 : -1.75, said = screen === 'demo' ? .235 : screen === 'scene' ? .2 : 0;
    let right = level.right, floor = FLOOR, top = level.top;
    const extents = [];
    if (screen === 'play' || screen === 'replay') {
      // Use the rotated footprint and include the anchors of suspended platforms.
      for (const o of [...level.items, ...level.bots]) {
        const d = BOT[o.k] || o, c = Math.abs(Math.cos(o.a || 0)), n = Math.abs(Math.sin(o.a || 0));
        const w = (c * d.w + n * d.h) / 2, h = (n * d.w + c * d.h) / 2;
        right = Math.max(right, o.x + w + .95); top = Math.max(top, o.y + h);
        floor = Math.max(floor, h - o.y + .6); extents.push([o.x + w, o.y + h]);
      }
      for (const r of level.ropes || []) top = Math.max(top, r.a[1]);
      if (level.sock) { right = Math.max(right, level.sock.x + .85); extents.push([level.sock.x + .45, level.sock.y + .45]); }
    }
    const x = (left + right) / 2;
    let s = Math.min(W / (right - left), H / (top + 1.5 + floor));
    // Leave the score plaque above targets that occupy its corner.
    for (const [r, t] of extents) if ((r - x) * s > .24 * W) s = Math.min(s, H * .755 / (t + floor + .24));
    const f = clamp(said * H / s, floor, 2.8);
    base = { s, f, x, g: H - f * s };
  }
  function snapCam() {
    const p = homeView(); cam.x = p.x; cam.y = p.y; cam.z = p.z; cam.s = base.s * p.z; cam.shake = 0; holdCam();
  }
  let warm = [];                                                       // rooms painted lately, newest first
  function enterRoom(w) {
    if (roomNow === w) return; roomNow = w; Art.world(w); room = rooms[w] || (rooms[w] = Art.room(w)); warm = [w, ...warm.filter(q => q !== w)]; for (const q of warm.splice(5)) { rooms[q].width = rooms[q].height = 0; delete rooms[q]; } odd = { t: clock + rand(4, 8), on: null };
    if (w === 0) Art.valance(); giant.t = -9;
  }
  const later = [];                                                    // faces nobody makes in the first second: one is painted per frame while the level opens
  function ready(lv) {                                                 // paint everything a level needs before it is needed
    later.length = 0; const want = (now, f) => now ? f() : later.push(f), seen = new Set();
    for (const o of sim.items) Art.item(o); for (const b of sim.bots) for (const k of b.k === 'scrap' ? ['scrap', 'scrapbare'] : [b.k]) { if (seen.has(k)) continue; seen.add(k); for (const f of ['idle', 'blink', 'look', 'mad', 'up', 'smug', 'eek', 'ouch', 'out', 'off', 'laugh']) want(k !== 'scrapbare' && (f === 'idle' || f === 'blink' || f === 'look' || f === 'mad' && boss(b.k)), () => Art.robot(k, f, b.w, b.h)); }
    (lv.planets || []).forEach((p, i) => Art.globe(p, i)); if (lv.drain) Art.drain(); if (lv.globe) { Art.snowglobe(lv.globe); Art.snowglobe(lv.globe, true); } for (const t of lv.tunnels || []) Art.mouth(t.hue || 0);
    if (lv.items.some(o => o.grows === 'vine') || lv.q.includes('turnip')) Art.vine(); if (lv.items.some(o => o.grows === 'shroom')) Art.shroom(); if (lv.items.some(o => o.grows === 'gourd')) Art.item({ k: 'gourd' }); if (LID[lv.id]) Art.lid(LID[lv.id]);
    for (const k of new Set(lv.q.includes('rerun') ? [...lv.q, 'echo'] : lv.q)) { Art.body(k, BUNNY[k].r); for (const e of Art.EARS[k]) Art.ear(k, e[3]); for (const m of ['calm', 'blink', 'aim', 'fly', 'hurt', 'happy']) want(m === 'calm' || m === 'blink' || m === 'aim', () => Art.face(k, BUNNY[k].r, m)); }
  }
  const LID = Object.fromEntries(Object.entries({ d: 'captain', h: 'hard', q: 'director', n: 'stetson', o: 'chef', v: 'straw', u: 'crown', i: 'bag', y: 'grad', f: 'scarf' }).flatMap(([k, v]) => [[k + 10, v], [k + 20, v]]));      // the ones in charge like to look it
  /* difficulty, and a bunny to spare when it has been a long evening. Spare bunnies that were a gift earn nothing. */
  function tuned(lv, o) { const n = (save.diff === 0 ? 1 : 0) + (o.gift || 0), k = lv.q.includes('fluff') ? 'fluff' : lv.q[lv.q.length - 1]; return { ...lv, q: [...lv.q, ...Array(n).fill(k)], gift: n, tough: (lv.tough || 1) * [.78, 1, 1.3][save.diff] }; }
  function begin(lv, i, o = {}) {
    clearTouch(); $('bFrame').hidden = true; li = i; level = o.still && !o.again ? lv : tuned(lv, o); helped = o.gift || 0; eggd = {}; idle = 0; landing = ring = null; hold = null; fast = 0; fx = {}; $('toast').classList.remove('go'); enterRoom(o.room === undefined ? roomFor(lv) : o.room); sim = new Sim(level); sim.before(); ready(lv);
    parts = []; trail = old = trail2 = null; aim = null; faces.clear(); acc = 0; slow = 1; slowT = 0; shown = 0; ended = 0; focus = null; view = null; paused = false; loadT = -9; demoT = clock; band = { x: 0, y: 0, vx: 0, vy: 0 };
    chain = 0; chainT = jeer = -9; stay = { t: -9, x: 0 }; rep = null; hops = level.q.map(() => ({ t: rand(.5, 4), y: 0 }));
    fit(); if (roomNow === 14) { giant.x = giant.at = base.x + W / 2 / base.s + 3 * bigness(); giant.to = undefined; }      // she looks in from the right
    intro = o.still || calm || !level.bots.length ? 0 : 1.48; cam.shake = 0;
    if (intro) {
      const xs = level.bots.map(b => b.x), span = Math.max(...xs) - Math.min(...xs) + 4;
      cam.z = clamp(Math.min(W / span, base.g / (level.top + 1.1)) / base.s, 1, 1.28);
      cam.x = (Math.min(...xs) + Math.max(...xs)) / 2; cam.y = 0; holdCam();
    } else snapCam();
  }
  /* what the level needs explained that has not been explained yet */
  /* the few things that turn up in Round 2 before they do in Round 1 */
  function lack2(i) { const lv = Levels.round2(DEFS[i].id); return Object.keys(WILD).find(k => !save.seen[k] && WILD[k](lv)) || null; }
  function lack(i) {
    const lv = Levels.get(i), S = save.seen;
    return lv.q.find(k => k !== 'fluff' && !S[k]) || (i > 0 && !S.fluff && lv.q.includes('fluff') ? 'fluff' : null) || (!S.fan && lv.bots.some(b => b.k === 'fan') ? 'fan' : null) || (!S.dock && lv.items.some(o => o.k === 'dock') ? 'dock' : null) || (!S.scrap && lv.bots.some(b => b.k === 'scrap') ? 'scrap' : null) || (!S.lever && lv.items.some(o => o.style === 'switch') ? 'lever' : null) || (!S.window && lv.items.some(o => o.k === 'window') ? 'window' : null) || (!S.planet && lv.planets ? 'planet' : null) || (!S.tunnel && lv.tunnels ? 'tunnel' : null) || (!S.plug && lv.drain ? 'plug' : null) || (!S.globe && lv.globe ? 'globe' : null) || (!S.satellite && lv.items.some(o => o.k === 'satellite') ? 'satellite' : null) || NEWS.find(k => !S[k] && SEEN[k](lv)) || Object.keys(WILD).find(k => !S[k] && WILD[k](lv)) || null;
  }
  const styled = q => lv => lv.items.some(o => o.style === q), SEEN = { faucet: styled('faucet'), skip: lv => lv.id === 'd2', toon: lv => !!lv.cartoon, pause: styled('pause'), quake: lv => !!lv.quake, buzzer: styled('buzzer'), seed: lv => lv.items.some(o => o.k === 'pip'), cloud: styled('cloud'), poles: styled('poles'), hum: lv => !!lv.hum }, NEWS = Object.keys(SEEN), has1 = k => lv => lv.items.some(o => o.k === k), WILD = { boom: has1('tnt'), balloon: has1('balloon'), cannon: styled('cannon') };
  /* the level as it should be played right now: as built, in its second round, or today's fort */
  function deal(i, o) {
    if (mode === 'daily') return { ...o.lv, key: 'daily' }; const id = DEFS[i].id;
    if (mode === 'two') return { ...Levels.round2(id), key: id + 'r' }; const lv = Levels.get(i); return { ...lv, key: lv.id };
  }
  let dealt = null;
  function play(i, o = {}) {
    if (o.mode) mode = o.mode; else if (!o.again) mode = 'one'; if (o.again) o = { ...dealt, ...o }; dealt = o;
    const d = mode === 'daily' ? o.lv : DEFS[i], r = mode === 'daily' ? d.room : roomFor(d), tale = taleOf(d.world);
    if (mode === 'one' && !side(d) && place(i) === 1 && !save.story[tale]) { story(tale, () => play(i, o)); return; }
    const k = mode === 'one' ? lack(i) : mode === 'two' ? lack2(i) : null; if (k) { teach(k, r, () => { save.seen[k] = 1; keep(); play(i, o); }); return; }
    show('play'); const lv = deal(i, o); begin(lv, i, { still: !!o.again, again: true, gift: o.gift || 0, room: r }); Sound.song(SONG[r]); Sound.room(SONG[r]); Sound.duck(false); if (mode === 'one') { save.last = d.id; keep(); }
    const b = save.best[level.key]; $('best').textContent = b && !b.old ? 'Best ' + num(b.s) : ''; $('pts').textContent = '0'; dial(true);
    const where = mode === 'daily' ? 'Fort of the Day' : mode === 'two' ? `Round 2, level ${place(i)}, ${WORLDS[d.world].name}` : `${side(d) ? 'Bonus level' : `Level ${place(i)}`}, ${WORLDS[d.world].name}`;
    $('name').innerHTML = `<b>${level.name}</b><span>${where}</span>${level.goal ? `<em>${save.chal[level.key] ? svg('star') : ''}Challenge: ${dare()}</em>` : ''}${mode === 'one' && HIDES.has(d.id) && !save.socks[d.id] ? `<em class="hid"><img src="${pic(charm(d))}" alt="">${CAMPS[camp(d)].one} is hidden here</em>` : ''}`;
    hint(level.id === 'c1' && !done(0) ? 'Pull Fluff back, aim, and let go' : level.tip && opt.tips && mode !== 'daily' && !o.again ? level.tip : ''); if (o.again) $('name').classList.remove('go'); else banner(); tag(); finds(); $('bRew').hidden = true; offerPom();
    if (late()) secret('night', 2.8); else if (festive() && r < 4 && done(0)) secret('lights', 2.8);
  }
  const redo = (o = {}) => play(li, { again: true, gift: 0, ...o });
  /* the pompom meter: how far along the score is, and where two and three pompoms sit */
  let goals = [8000, 12000], lit = 0;
  /* the two marks sit in the same spots on every level; the bar runs faster or slower between them to suit the fort */
  const MARKS = [.6, .89], along = (s, [a, b]) => s < a ? MARKS[0] * s / a : s < b ? MARKS[0] + (MARKS[1] - MARKS[0]) * (s - a) / (b - a) : Math.min(1, MARKS[1] + (1 - MARKS[1]) * (s - b) / (b * .12));
  function dial(clear) { const G = goals, m = $('meter'); if (clear) { goals = mode === 'two' ? DATA.GOALS2[level.id] || [8000, 12000] : mode === 'daily' ? level.goals : Levels.goal(level.id); m.hidden = !goals; lit = 0; if (goals) { m.querySelectorAll('img').forEach((q, i) => { q.src = pic('pom'); q.className = ''; q.style.left = MARKS[i] * 100 + '%'; }); m.firstChild.style.width = '0'; } return; } if (!G) return; const n = (shown >= G[0]) + (shown >= G[1]); m.firstChild.style.width = along(shown, G) * 100 + '%'; if (n > lit) { for (let i = lit; i < n; i++) m.querySelectorAll('img')[i].className = 'lit go'; lit = n; Sound.go('tuft', n); buzz(14); } }
  /* a star to win and maybe a sock to find: faint until you have it */
  function finds(pop) {
    const two = mode === 'two', on = screen === 'play' && (mode === 'one' || two) && level && DEFS[li] && DEFS[li].id === level.id, C = on && CAMPS[camp(level)], got = on && save.socks[level.id];
    $('finds').innerHTML = !on ? '' : (level.goal ? svg('star').replace('<svg ', `<svg class="${save.chal[level.key] ? '' : 'off'}" `) : '') + (!two && HIDES.has(level.id) ? `<img src="${pic(charm(level, got))}" class="${pop ? 'go' : ''}" alt="${got ? C.got : C.one + ' is still hidden here'}">` : '');
  }
  const sockLine = () => { if (mode !== 'one' || !HIDES.has(level.id)) return ''; const C = CAMPS[camp(level)], got = save.socks[level.id]; return `<p class="dare ${got ? 'got' : ''}"><img src="${pic(charm(level, got))}" alt="">${got ? C.got : `${C.one} is still hidden here`}</p>`; };
  const dare = () => { const c = level.goal; return c ? GOALS[c[0]].say(c[1], level) : ''; };
  function banner() { const nm = $('name'); nm.classList.remove('go', 'off'); void nm.offsetWidth; nm.classList.add('go'); }

  /* ---------------- reminders ---------------- */
  const ACT = { fluff: 'hop', clod: 'slam', achoo: 'sneeze', zip: 'zap', shimmer: 'split', tacky: 'yank', pocket: 'pull', squelch: 'spray', rerun: 'repeat', turnip: 'plant', polly: 'attract' }, NAME = { fluff: 'Fluff', clod: 'Clod', achoo: 'Achoo', zip: 'Zip', shimmer: 'Shimmer', tacky: 'Tacky', pocket: 'Pocket', squelch: 'Squelch', rerun: 'Rerun', turnip: 'Turnip', polly: 'Polly' };
  let tagged = '', tagOn = false, thumbOn = false;
  let tagX = -1, tagY = -1; function tagAt() { const [x, y] = [Math.round(W / 2 + ((tagged === 'pom' ? 4.3 : 3.72) - cam.x) * cam.s), Math.round(base.g - (1.35 - cam.y) * cam.s)]; if (x === tagX && y === tagY) return; tagX = x; tagY = y; const t = $('tag'); t.style.left = x + 'px'; t.style.top = y + 'px'; }      // it goes where the launcher goes
  function tag() {                                                     // the note beside the launcher
    const k = sim && sim.loaded, still = screen === 'play' && !paused && opt.tips && k && !aim && !sim.over && sim.winT < 0 && intro <= 0 && !(level.id === 'c1' && !done(0)) && clock - loadT > .4 && !sim.active() && !view; if (still || tagOn) tagAt();
    if (k && k !== tagged) { tagged = k; $('tag').innerHTML = `<b>${NAME[k] || 'The Great Pom'}</b>${k === 'tacky' ? 'let her stick, then tap' : 'tap to ' + (ACT[k] || 'burst')}`; }
    if (!!still !== tagOn) { tagOn = !!still; $('tag').classList.toggle('on', tagOn); }
  }
  function thumb() {                                                   // the pulsing hand while a tap would do something
    const b = sim && !paused && (screen === 'play' && opt.tips || screen === 'demo') && !sim.over ? sim.active() : null, now = !!b && (screen === 'play' || lesson && lesson.d.tap && sim.t - b.born > lesson.d.tap - .3 || clock - flash < .5);
    if (now !== thumbOn || now && $('thumb').dataset.kind !== b.k) {
      thumbOn = now; $('thumb').dataset.kind = now ? b.k : ''; $('thumb').classList.toggle('on', now);
      $('thumb').disabled = !now || screen !== 'play'; if (now) $('thumb').querySelector('b').textContent = (ACT[b.k] || 'burst').replace(/^./, c => c.toUpperCase()) + '!'; }
  }
  let toastT = 0; function toast(html) { const t = $('toast'); t.innerHTML = html; t.classList.remove('go'); void t.offsetWidth; t.classList.add('go'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('go'), 4200); }

  /* ---------------- touch ---------------- */
  /* Keep field inspection separate from firing. A second finger always takes
     over an unfinished pull. A drag cannot spend a power or poke the scenery. */
  const fingers = new Map(); let pinch = null;
  const toWorld = (x, y) => [(x - W / 2) / cam.s + cam.x, (base.g - y) / cam.s + cam.y];
  const toScreen = (x, y) => [W / 2 + (x - cam.x) * cam.s, base.g - (y - cam.y) * cam.s];
  let earlyPower = null;
  function clearTouch() { fingers.clear(); pinch = hold = aim = earlyPower = null; }
  function powerNow() {
    if (!sim.tap()) return false;
    earlyPower = null; view = null; hint(''); flash = clock; return true;
  }
  // Store the intention, not a synthetic tap in the recording. A quick second
  // touch can arrive before the launcher has released its projectile.
  function requestPower() {
    if (powerNow()) return true;
    const b = sim.last;
    if (!b || b.used || b.dead || b.inside || sim.over || sim.winT >= 0) return false;
    if (b.power === 'yank') earlyPower = { b, until: sim.t + .1 };
    else if (b.sling || sim.t - b.born < .06) earlyPower = { b, until: sim.t + .3 };
    else return false;
    return true;
  }
  // The on-screen hand is an explicit action button. It never needs to
  // wait to distinguish a tap from a pan or a pinch on the playfield.
  function powerButton(e) {
    if (screen !== 'play' || paused || !sim || !thumbOn || fingers.size || aim || sim.over) return;
    e.preventDefault(); e.stopPropagation(); powerNow();
  }
  $('thumb').addEventListener('pointerdown', powerButton);
  $('thumb').addEventListener('click', e => { if (!e.detail) powerButton(e); });
  function checkPower() {
    if (!earlyPower) return;
    const b = earlyPower.b;
    if (sim.last !== b || b.used || b.dead || b.inside || sim.over || sim.winT >= 0 || sim.t > earlyPower.until) earlyPower = null;
    else powerNow();
  }
  function resetView() {
    clearTouch(); view = null; intro = 0; stay.t = -9; $('bFrame').hidden = true;
    if (sim && sim.loaded) snapCam();
  }
  function inspect(x, y, z, seconds = 7) {
    intro = 0; view = { x, y, z, t: clock + seconds }; constrain(view);
    $('name').classList.add('off'); $('bFrame').hidden = false;
    cam.x = view.x; cam.y = view.y; cam.z = view.z; cam.s = base.s * cam.z;
  }
  function dragStart(id, x, y, on = false) {
    pinch = { drag: id, sx: x, sy: y, x: cam.x, y: cam.y, z: cam.z, on };
  }
  cv.addEventListener('pointerdown', e => {
    Sound.start(); if (screen === 'scene') { e.preventDefault(); turnPage(e); return; } if (screen === 'replay') { unwatch(); return; }
    if (screen !== 'play' || paused || !sim || sim.over || fingers.size >= 2) return;
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* fine */ }
    const [x, y] = spot(e); fingers.set(e.pointerId, [x, y]); idle = 0;
    if (fingers.size === 2) {
      const [a, b] = [...fingers.values()], [wx, wy] = toWorld((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      pinch = { d: Math.max(12, Math.hypot(a[0] - b[0], a[1] - b[1])), z: cam.z, wx, wy };
      hold = aim = null; return;
    }
    if (intro > 0) intro = Math.min(intro, .35);
    if (sim.canLaunch() && sim.winT < 0) {
      const [bx, by] = toScreen(SLING.x, SLING.y), reach = Math.max(42, Math.min(H * .16, cam.s * 2.05));
      if (bx >= 0 && bx <= W && by >= 0 && by <= H && Math.hypot(x - bx, y - by) < reach) {
        // A pull uses one scale from start to finish, even during the return from a hit.
        if (intro || clock - loadT < .36 || bx < cam.s * (SLING.pull + .5) || H - by < cam.s * (SLING.pull + .25)) snapCam();
        aim = { id: e.pointerId, sx: x, sy: y, s: cam.s, x: 0, y: 0, d: 0, last: 0 };
        intro = 0; view = null; stay.t = -9; hint(''); $('name').classList.add('off'); return;
      }
    }
    // Keep the position the player touched for a brief tap. A swipe, a
    // second pointer or a long press releases it without spending the move.
    hold = { id: e.pointerId, t: clock, x, y, shot: sim.last, ready: !!sim.active() }; dragStart(e.pointerId, x, y);
  });
  cv.addEventListener('pointermove', e => {
    if (!fingers.has(e.pointerId)) return; const [x, y] = spot(e); fingers.set(e.pointerId, [x, y]);
    if (aim && aim.id === e.pointerId) {
      const p = Sim.clampPull((x - aim.sx) / aim.s, -(y - aim.sy) / aim.s); aim.x = p.x; aim.y = p.y; aim.d = p.d;
      if (Math.abs(p.d - aim.last) > .16) { aim.last = p.d; Sound.go('stretch', p.d / SLING.pull); }
    } else if (pinch && pinch.d && fingers.size === 2) {
      const [a, b] = [...fingers.values()], z = clamp(pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d, wideZoom(), 2.4), q = base.s * z;
      inspect(pinch.wx - ((a[0] + b[0]) / 2 - W / 2) / q, pinch.wy - (base.g - (a[1] + b[1]) / 2) / q, z);
    } else if (pinch && pinch.drag === e.pointerId && (pinch.on || Math.hypot(x - pinch.sx, y - pinch.sy) > 10)) {
      if (!pinch.on) { pinch.on = true; hold = null; }
      const s = base.s * pinch.z;
      inspect(pinch.x - (x - pinch.sx) / s, pinch.y + (y - pinch.sy) / s, pinch.z);
      // Rebase at the wall so reversing direction moves the field immediately.
      dragStart(e.pointerId, x, y, true);
    }
  });
  function lift(e, cancel) {
    if (!fingers.has(e.pointerId)) return;
    const [x, y] = spot(e);
    const tap = !cancel && hold && hold.id === e.pointerId && !hold.spent && clock - hold.t < .30 && !fast && !paused &&
      Math.hypot(x - hold.x, y - hold.y) <= 10 && hold.shot === sim.last;
    if (hold && hold.id === e.pointerId) hold = null; fingers.delete(e.pointerId);
    if (pinch && pinch.d && fingers.size === 1) { const [[id, p]] = fingers; dragStart(id, ...p, true); }
    else pinch = null;
    if (view) view.t = clock + (view.returning ? .25 : 7);
    if (aim && aim.id === e.pointerId) {
      // Android may coalesce the final pointermove. The release itself
      // contains the freshest position, even on a very short flick.
      const a = aim; aim = null; demoT = clock;
      if (!cancel) Object.assign(a, Sim.clampPull((x - a.sx) / a.s, -(y - a.sy) / a.s));
      if (!cancel && a.d >= SLING.min) fire(a.x, a.y);
      else { band = { x: a.x, y: a.y, vx: 0, vy: 0 }; if (!cancel && a.d < .12) poke(a.sx, a.sy); }
    } else if (tap && !sim.over) {
      const far = lost.find(q => Math.hypot(x - q.sx, y - q.sy) < 34);
      if (far) { look(far.x, far.y); Sound.go('ui'); }
      else if (!requestPower()) poke(x, y);
    }
  }
  cv.addEventListener('wheel', e => {
    if (screen !== 'play' || paused || aim || !sim || sim.over) return;
    e.preventDefault(); const [x, y] = spot(e), [wx, wy] = toWorld(x, y), side = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
    const z = side ? cam.z : clamp(cam.z * Math.exp(-e.deltaY * .0016), wideZoom(), 2.4), q = base.s * z;
    if (side) inspect(cam.x + (e.deltaX || e.deltaY) / cam.s, cam.y, z);
    else inspect(wx - (x - W / 2) / q, wy - (base.g - y) / q, z);
  }, { passive: false });
  cv.addEventListener('pointerup', e => lift(e, false)); cv.addEventListener('pointercancel', e => lift(e, true));
  cv.addEventListener('lostpointercapture', e => lift(e, true)); addEventListener('blur', clearTouch);
  for (const t of ['touchstart', 'touchmove', 'gesturestart']) stage.addEventListener(t, e => { if (e.target === cv && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('contextmenu', e => { if (!e.target.closest || !e.target.closest('input,textarea')) e.preventDefault(); });   // but a progress code can be pasted
  /* the Great Pom comes when called, once in a level, and nobody counts anything while he is there */
  const pomReady = () => screen === 'play' && mode !== 'daily' && !!level && !!DEFS[li] && DEFS[li].id === level.id && has(camp(level) * 2) && sim && !sim.stat.pom && !sim.over && sim.winT < 0;
  let posed = false; function offerPom() { const y = pomReady(); $('bPom').hidden = !y; if (y && !posed) { posed = true; trophyPic($('bPom').querySelector('canvas'), 0, true); } }
  function callPom() {
    if (!pomReady()) return; if (sim.loaded) hops.unshift({ t: 2, y: 0 }); sim.egg('pom', camp(level)); clearTouch(); intro = 0; idle = 0; loading(); fx.pom = clock; fx.pomDown = 0; $('bPom').hidden = true; $('name').classList.add('off'); hint(''); Sound.go('pomcall');
  }
  function fire(x, y) {
    const b = sim.launch(x, y); if (!b) return null; if (screen === 'play') hint(''); old = trail; trail = { id: b.id, k: b.k, pts: [], t: 0, marks: [], b };
    band = { x, y, vx: -x * 34, vy: -y * 34 }; view = null; intro = 0; stay = { t: -9, x: 0 }; $('name').classList.add('off'); b.back = x > .3; stood = standing(); if (screen === 'play' && buttons() === BUTTONS.length && mode === 'one' && !fx.rewound) $('bRew').hidden = false; if (screen === 'play' && save.wear.launcher === 'tuning') Sound.go('tuning'); return b;
  }

  let keys = null;                                                     // keyboard: arrows aim, Enter or Space lets go
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { back(); return; } if (screen !== 'play' || paused || !sim || e.target.closest && e.target.closest('button,input,textarea')) return;
    if (e.key === 'Home') { e.preventDefault(); resetView(); return; }
    if (e.key === 'r' || e.key === 'R') { redo(); return; } if (e.key === 'f' || e.key === 'F') { hold = hold ? null : { id: 'key', t: clock - 1, x: 0, y: 0 }; return; }
    if (e.key.startsWith('Arrow') && sim.canLaunch() && !fingers.size) { e.preventDefault(); Sound.start(); view = null; intro = 0; keys = keys || { a: .35, p: 1 }; if (e.key === 'ArrowUp') keys.a += .025; if (e.key === 'ArrowDown') keys.a -= .025; if (e.key === 'ArrowLeft') keys.p = Math.min(1, keys.p + .04); if (e.key === 'ArrowRight') keys.p = Math.max(.25, keys.p - .04); keys.a = clamp(keys.a, -.5, 1.45); const d = SLING.pull * keys.p; aim = { id: 'keys', x: -Math.cos(keys.a) * d, y: -Math.sin(keys.a) * d, d, last: 0 }; hint(''); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Sound.start(); if (aim && aim.id === 'keys') { const a = aim; aim = null; fire(a.x, a.y); } else if (!e.repeat) requestPower(); }
  });

  /* ---------------- things that fly about ---------------- */
  const DUST = ['#efe2cf', '#f8efe0', '#cfc3e6'], CHIP = { frost: ['#ffffff', '#cfeefb', '#8cc8ea'], skin: ['#e8536b', '#fff1d6', '#4a8fd8'], wood: ['#f3d3a0', '#d9a562', '#a8703a'], card: ['#e2b67f', '#c08a4e', '#f7e3bd'], paper: ['#fbf2de', '#efe0c0', '#a8452a'], wax: ['#ef5a3c', '#3c8fd6', '#f2b41c'], glass: ['#ffffff', '#c4ecf8', '#8fd0e6'], sugar: ['#ffffff', '#efe8f2'], plastic: ['#fff6e6', '#2c2733', '#e2432f'], metal: ['#eef3f5', '#9aa6b0', '#5b6670'], rubber: ['#ee7f8f', '#4b6fb0'], foam: ['#ffe27a', '#3f9d86'], seed: ['#fffaf0', '#fff3d2'], bot: ['#d5dce4', '#5a5468', '#8793a3'], ceramic: ['#fff6e6', '#d98560', '#3678b4'], soap: ['#ffffff', '#f58cab', '#7fd6b6'], cake: ['#fbdc98', '#fffaf0', '#e0486a'], rock: ['#f1ebf8', '#c4b8d6', '#8678a4'], can: ['#eef3f8', '#a9b5c2', '#d8452f'], vinyl: ['#1c1826', '#5a5468', '#ff5fa2'], boat: ['#ff8a6a', '#fff2dc', '#d9a05e'], raft: ['#ffe2b0', '#eec790', '#a86a3a'], cork: ['#eec898', '#d9a873', '#9a6a40'], hay: ['#ffe58a', '#e3b445', '#b9822a'], iron: ['#8b93ab', '#474e66', '#c8d0e0'], brick: ['#e08a6a', '#c4553c', '#8a3430'], gourd: ['#ffb45a', '#f58a22', '#fff0c0'], vine: ['#c8f57c', '#5cae38', '#2f7a26'], shroom: ['#ff8a76', '#fff8ea', '#e83a2c'], veg: ['#ff8a4a', '#ffd0e0', '#7cc04a'], magnet: ['#ff8a7a', '#eef2f8', '#2f6fe0'], pip: ['#fff0c8', '#8fe05a'], scrap: ['#ffe6bd', '#c98f4e', '#7a4a22'], bowl: ['#33348c', '#7f8df0', '#15123f'] };
  const add = p => { if (parts.length < 320) parts.push(p); };
  function dust(x, y, n, v, r, c) { for (let i = 0; i < n; i++) { const a = rand(0, TAU), q = v * Math.sqrt(Math.random()); add({ k: 'puff', x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q + .4, r: r * rand(.6, 1.3), gr: r * 1.4, t: 0, life: rand(.35, .8), c: c || DUST[i % 3], drag: 3.4 }); } }
  function chips(o, x, y, vx, vy, n) { const cs = CHIP[o.mat] || CHIP.wood; for (let i = 0; i < n; i++) { const lx = rand(-.5, .5) * o.w, ly = rand(-.5, .5) * o.h, c = Math.cos(o.a || 0), s = Math.sin(o.a || 0); add({ k: o.mat === 'glass' ? 'shard' : 'chip', x: x + lx * c - ly * s, y: y + lx * s + ly * c, vx: vx * .5 + rand(-3.2, 3.2), vy: vy * .4 + rand(-.5, 4.6), a: rand(0, TAU), va: rand(-11, 11), w: rand(.07, .24), h: rand(.05, .15), c: cs[i % cs.length], t: 0, life: rand(.6, 1.25), gy: -13 }); } }
  function say(x, y, str, size, c, late = 0) { for (let k = 0; k < 5; k++) if (parts.some(p => p.k === 'text' && p.t < .5 && Math.abs(p.y - y) < (p.size + size) * .42 && Math.abs(p.x - x) < (p.str.length * p.size + str.length * size) * .3)) y += size * .8; add({ k: 'text', x, y, vx: 0, vy: 1.5, str, size, c, t: -late, life: size > .8 ? 1.3 : .9, drag: 2 }); }

  /* a run of breaks climbs a scale */
  function link() { chain = clock - chainT < 1.1 ? chain + 1 : 0; chainT = clock; if (chain && clock - chimeT > .05) { chimeT = clock; Sound.go('chain', Math.min(chain - 1, 16)); } }

  /* ---------------- secrets ---------------- */
  const SECRETS = {
    paw: ['Quick hands', 'Something lives above the couch forts, and it cannot resist a moving target.'], purr: ['Good cat', 'Those eyes under the couch belong to someone who likes to be petted.'],
    ants: ['Volunteers', 'The kitchen ants will carry anything small enough. Get their attention.'], oven: ['Nearly done', 'Something is baking in the kitchen. Knock.'],
    train: ['Special delivery', 'The attic train is carrying loose cargo.'], dark: ['Lights out', 'Attic robots do not do well in the dark.'],
    dryer: ['Nothing stays lost', 'In the laundry room, what sails out of sight comes back around.'], candles: ['Make a wish', 'A birthday cake, two candles, and somebody with a cold.'],
    rain: ['Butter, please', 'In Kernel Panic, leave nothing unpopped.'], dominoes: ['Every last one', 'One bunny. All the dominoes.'],
    around: ['The long way', 'Nobody ever said you have to aim at the robots.'], nap: ['Naptime', 'Give the bunnies a minute to themselves.'],
    night: ['Up past bedtime', 'Some clothes only come out after eleven at night.'], lights: ['Dressed up', 'The house dresses up for the holidays.'],
    logo: ['Fluffy letters', 'The name on the front door is softer than it looks.'], hole: ['Hole in one', 'There is a ball. There is a hole. You know what to do.'],
    flag: ['First footprint', 'Somebody got to the moon before you and left a flag. Say hello to it.'], laps: ['Around the world', 'Can one bunny go all the way around a marble?'],
    threesocks: ['Lost in the wash', 'In one sock, out the other, and again, and again.'], driver: ['All aboard', 'The attic train also runs in space. Wave when it passes.'],
    stone: ['Stone cold', 'A good flat stone can skip three times. So can a good flat bunny.'], quack: ['The harbor patrol', 'The ducks in the harbor are waiting for somebody to say hello.'], crane: ['Special handling', 'There is somebody up in the crane at the shipyard, and he takes requests.'], chain: ['Do not pull that', 'Follow the chain to the bottom of the deep end.'],
    sunny: ['Good morning, sunshine', 'The cartoon sun is ticklish.'], noon: ['One minute past', 'It has been noon in that town for as long as anyone can remember. Give it a nudge.'], kitty: ['Here, kitty', 'The monster in the late movie is lonelier than it looks.'], clap: ['Studio audience', 'The game show has a sign that tells people what to do.'],
    catdoor: ['Knock, knock', 'Somebody is still on the other side of the cat door.'], scare: ['Outstanding in his field', 'The scarecrow is wearing a hat. Something is wearing the scarecrow.'], hollow: ['Occupied', 'There are eyes in the big tree. They are friendly.'],
    noodles: ['We deliver, slowly', 'Everything on the fridge door still works, including the takeout menu.'], thaw: ['Do not thaw', 'It says so on the box. Three knocks should do it.'], hi: ['Spelling counts', 'Two letters on the edge of town spell a greeting.'], neighbors: ['Good neighbors', 'Seven houses behind the fridge. Knock on every one.']
  };
  const TOLD = Object.keys(SECRETS), found = () => TOLD.filter(k => save.eggs[k]).length;
  function secret(id, wait = 1.1) {                                      // let the surprise happen first, then say what it was
    if (save.eggs[id]) return; save.eggs[id] = 1; keep(); const n = found(); setTimeout(() => { Sound.go('secret'); buzz([16, 40, 16, 40, 40]); toast(`<img src="${pic('pom')}" alt=""><span><b>Secret: ${SECRETS[id][0]}</b>${n} of ${TOLD.length} found. You earned a pompom!</span>`); }, wait * 1000);
  }
  const fringeTop = q => Math.min(-1, -q * .35 + cam.y * cam.s * .1);
  const eyesAt = () => { const q = base.s * 1.05 * (1 + (cam.z - 1) * .5); return [W * odd.x + Math.sin((clock - odd.on) * .8) * 5, fringeTop(q) + q * .82]; };
  const trainAt = () => -7 + (clock - odd.on) * 2.75, starTrain = () => { const t = clock - odd.on; return [27 - t * 2.5, Math.min(9.6, base.g / base.s - 2.7) + Math.sin(t * .5) * .8]; };
  const BULB = [8.6, 6.9], OVEN = [5.4, 13.2, 5.2, 8.7];
  let stood = 0; const standing = () => sim ? sim.items.filter(o => o.k === 'domino' && Math.abs(Math.sin(o.a + (o.lean || 0))) < .5).length : 0;
  /* a finger on the scenery */
  function poke(x, y) {
    const [wx, wy] = toWorld(x, y);
    if (roomNow === 0 && odd.on) { const [ex, ey] = eyesAt(); if (Math.hypot(x - ex, y - ey) < Math.max(36, base.s)) { fx.pets = (fx.pets || 0) + 1; odd.on = Math.max(odd.on, clock - 1.2); if (fx.pets >= 3) { Sound.go('purr'); buzz([30, 20, 30, 20, 30]); secret('purr'); fx.pets = 0; } else Sound.go('mew'); return true; } }
    if (roomNow === 1 && odd.on && Math.abs(wy - 1.15) < .8 && !eggd.ants) { for (let i = 0; i < 9; i++) if (Math.abs(antAt(i) - wx) < .7) { if (sim.bots.some(b => !b.out && b.k === 'mini' && b.y < .6)) { eggd.ants = 1; sim.egg('ants'); say(wx, 1.2, 'Heave!', .6, '#fff6e2'); secret('ants'); } else dust(wx, .1, 3, 1, .14); Sound.go('huh'); return true; } }
    if (roomNow === 1 && wx > OVEN[0] && wx < OVEN[1] && wy > OVEN[2] && wy < OVEN[3]) { fx.knock = (fx.knock || 0) + 1; Sound.go('hit', 'glass', 6); if (fx.knock >= 2) { fx.oven = clock; fx.knock = 0; Sound.go('ding'); secret('oven'); } return true; }
    if (space() && odd.on) { const [tx, ty] = starTrain(); if (wx > tx - 1.4 && wx < tx + 5 && Math.abs(wy - ty) < 1.3) { fx.wave = clock; Sound.go('toot'); secret('driver'); return true; } }
    return pokeNew(wx, wy);
  }
  /* what a flying bunny might run into behind the scenes */
  function lookout() {
    if (screen !== 'play' || sim.over) return; const r = roomNow, zap = (n, b, ...a) => { eggd[n] = 1; sim.egg(n, b.id, ...a); };
    for (const b of sim.bunnies) {
      if (b.sling || b.inside || bit(b.k)) continue;
      if (r === 0 && odd.on && clock - odd.on > .3 && !eggd.paw) { const [ex, ey] = eyesAt(), [x, y] = toScreen(b.x, b.y); if (Math.hypot(x - ex, y - ey) < cam.s * 1.05) { zap('paw', b); fx.paw = clock; fx.pawAt = [b.x, b.y]; Sound.go('paw'); cam.shake = Math.max(cam.shake, .25); buzz(40); say(b.x, b.y - .9, 'Swat!', .9, '#ffe28a'); if (trail) trail.marks.push([b.x, b.y]); secret('paw'); } }
      if (r === 2 && !eggd.dark && Math.hypot(b.x - BULB[0], b.y - BULB[1] + .35) < .36 + b.r) { eggd.dark = 1; sim.egg('dark'); fx.dark = clock; Sound.go('smash', 'glass'); chips({ mat: 'glass', w: .5, h: .5 }, BULB[0], BULB[1] - .3, 0, 0, 12); say(BULB[0], BULB[1] + .5, 'Lights out', .7, '#cfd6ff'); secret('dark'); }
      if (r === 2 && odd.on && !eggd.cargo && b.y < 2.4) for (let i = 0; i < 3; i++) if (Math.abs(b.x - (trainAt() - i * 1.6)) < .75) { eggd.cargo = 1; sim.egg('cargo'); Sound.go('toot'); cam.shake = Math.max(cam.shake, .3); say(b.x, 3.2, 'Look out below', .8, '#ffe28a'); secret('train'); break; }
      if (r === 3 && !eggd.dryer && b.touchT < 0 && b.x > level.right + 2.6 && Art.SPIN) { zap('dryer', b, Art.SPIN.x, Art.SPIN.y); fx.dryer = clock; Sound.go('spit'); dust(Art.SPIN.x, Art.SPIN.y, 14, 5, .4, '#ffffff'); say(Art.SPIN.x, Art.SPIN.y + 1.6, 'Ding!', .9, '#ffe28a'); secret('dryer'); }
      if (!level.pad && !eggd.around && b.back && b.x < -6.6) { zap('around', b); Sound.go('swing'); secret('around'); }
      if (level.planets) { let p = null, d = 99; for (const q of level.planets) { const e = Math.hypot(b.x - q.x, b.y - q.y) - q.r; if (e < d && e < q.reach - q.r) { d = e; p = q; } } const a = p && Math.atan2(b.y - p.y, b.x - p.x); if (p && b.lapOf === p) { let e = a - b.lapA; if (e > Math.PI) e -= TAU; if (e < -Math.PI) e += TAU; b.lap += e; if (Math.abs(b.lap) > TAU * .98 && !fx.lap) { fx.lap = 1; Sound.go('fanfare'); say(b.x, b.y + 1, 'All the way around!', .8, '#ffe28a'); secret('laps'); } } else b.lap = 0; b.lapOf = p; b.lapA = a; }
      if (level.id === 'm2' && !fx.flag) { const f = sim.items.find(o => o.deco); if (f && Math.hypot(b.x - f.x - .4, b.y - f.y - .8) < 1) { fx.flag = clock; Sound.go('fanfare'); say(f.x, f.y + 2, 'Naps for all bunnykind', .62, '#ffe28a'); secret('flag'); } }
    }
    if (level.id === 'm2' && mode === 'one' && !fx.hole) { const o = sim.items.find(q => q.k === 'superball'); if (o && o.x > 15.7 && o.x < 18 && o.y < .66) { fx.hole = 1; Sound.go('fanfare'); say(o.x, 2, 'Hole in one!', 1.1, '#ffe28a'); secret('hole'); } }
    if (stood >= 5 && (level.id === 'c5' || level.id === 's3' || level.id === 'b3') && !fx.dom && sim.shots && standing() === 0) { fx.dom = 1; if (stood === level.items.filter(o => o.k === 'domino').length) { Sound.go('fanfare'); secret('dominoes'); } }
  }

  let ears = 0;                                                        // limits how many knocks sound at once
  function on(e) {
    if (e.e === 'launch') { Sound.go('launch', e.k, e.pow); buzz(14); dust(SLING.x, SLING.y - .2, 5, 1.6, .22); }
    else if (e.e === 'hit') {
      if (ears > 0 && e.J > .9) { ears--; Sound.go('hit', e.mat, e.J); } if (e.J > 3.2) { dust(e.x, e.y, Math.min(5, 1 + e.J * .3 | 0), 1.7, .16 + Math.min(.16, e.J * .012)); if (e.by) { cam.shake = Math.max(cam.shake, Math.min(.16, e.J * .009)); buzz(Math.min(24, 4 + e.J * 1.2)); } }
      if (e.by && e.J > 5 && trail && !trail.oof) { trail.oof = 1; Sound.go('say', trail.k, 'oof'); }
    } else if (e.e === 'break') { Sound.go('smash', e.o.mat); link(); chips(e.o, e.x, e.y, e.vx, e.vy, Math.min(16, 6 + e.o.area * 6 | 0)); if (e.o.area > .3) say(e.x, e.y + .2, num(e.pts), .42, '#fff6e2'); if (e.o.k === 'dock') { for (let i = 0; i < 12; i++) { const a = rand(0, TAU), v = rand(2, 7); add({ k: 'spark', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rand(.25, .5), c: '#c9ff6a', drag: 3 }); } say(e.x, e.y + .9, 'Unplugged!', .6, '#d9ff8a'); } }
    else if (e.e === 'pop') { Sound.go('pop'); dust(e.x, e.y, 9, 4.4, .34, '#fff6df'); add({ k: 'corn', i: Math.random() * 5 | 0, x: e.x, y: e.y, vx: rand(-2.5, 2.5), vy: rand(5, 8), a: 0, va: rand(-9, 9), t: 0, life: 1.7, gy: -13, floor: .3 }); add({ k: 'ring', x: e.x, y: e.y, r: .3, gr: 2.1, t: 0, life: .28, c: '#fff3cf' }); cam.shake = Math.max(cam.shake, .1); if (level.id === 'k3' && screen === 'play' && !sim.items.some(o => o.k === 'kernel')) { fx.rain = clock; secret('rain'); } }
    else if (e.e === 'ouch') { faces.set(e.id, ['ouch', clock + .9]); if (ears > 0) { ears--; Sound.go('ouch'); } }
    else if (e.e === 'out') {
      if (boss(e.k) && LID[level.id]) { const [, v, z] = headOf(e.k); add({ k: 'lid', lid: LID[level.id], x: e.x, y: e.y + v, vx: 2.4, vy: 10, a: 0, va: -4, z, t: 0, life: 2.4, gy: -15 }); }
      Sound.go('out', e.k); link(); buzz(boss(e.k) ? [40, 40, 90] : 26); focus = { x: e.x, y: e.y }; dust(e.x, e.y, 5, 1.8, .26, '#cfc6d8'); if (sim.queue.length || sim.loaded) { hops.forEach((h, i) => { h.t = .42 + i * .07; h.big = 1; }); if (sim.live() && Math.random() < .5) Sound.go('cheer', sim.loaded || sim.queue[0]); }      // they cheer for each other
      for (let i = 0; i < 7; i++) { const a = rand(0, TAU), v = rand(3, 7); add({ k: 'spark', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rand(.2, .45), c: Art.SHELL[e.k].led, drag: 3 }); }
    } else if (e.e === 'down') {
      Sound.go('down', e.o.k); const big = boss(e.o.k) ? 3 : 1; dust(e.x, e.y, 14 * big, 3.4 * Math.sqrt(big), .4 * Math.sqrt(big), '#b9adc6'); chips(e.o, e.x, e.y, e.vx, e.vy, 12 * big);
      for (let i = 0; i < 9 * big; i++) { const a = rand(0, TAU), v = rand(3, 8); add({ k: 'spark', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rand(.25, .5), c: Art.SHELL[e.o.k].led, drag: 3 }); }
      say(e.x, e.y + .5, num(e.pts), big > 1 ? 1.3 : .86, '#ffd76a'); cam.shake = Math.max(cam.shake, big > 1 ? .4 : .12);
    } else if (e.e === 'revive') { Sound.go('revive'); faces.set(e.id, ['smug', clock + 1.6]); add({ k: 'arc', x: e.from[0], y: e.from[1], x2: e.x, y2: e.y, t: 0, life: .5, c: 1 }); add({ k: 'ring', x: e.x, y: e.y, r: .3, gr: 1, t: 0, life: .35, c: '#d9ff8a' }); say(e.x, e.y + .7, 'Recharged!', .6, '#d9ff8a'); }
    else if (e.e === 'stick') { Sound.go('stick'); buzz(18); add({ k: 'ring', x: e.x, y: e.y, r: .25, gr: .7, t: 0, life: .28, c: '#ff9cc6' }); goo(e.x, e.y, 8); if (sim.live()) Sound.go('huh'); }
    else if (e.e === 'power') {
      if (trail && trail.id === e.id) trail.marks.push([e.x, e.y]);
      if (e.p === 'hop') { Sound.go('hop'); dust(e.x, e.y - .4, 6, 2, .24); add({ k: 'ring', x: e.x, y: e.y - .35, r: .2, gr: .6, t: 0, life: .25, c: '#ffffff', flat: 1 }); }
      if (e.p === 'slam') { Sound.go('slam'); for (let i = 0; i < 6; i++) add({ k: 'spark', x: e.x + rand(-.4, .4), y: e.y + rand(0, .8), vx: 0, vy: 5, t: 0, life: .3, c: '#cfe0ff' }); }
      if (e.p === 'sneeze') { Sound.go('sneeze'); buzz(45); dust(e.x, e.y, 20, 7.5, .42, '#fff0d2'); add({ k: 'ring', x: e.x, y: e.y, r: .4, gr: 3.3, t: 0, life: .34, c: '#fff6e4' }); say(e.x, e.y + 1.1, 'ACHOO!', .95, '#fff6e2'); cam.shake = Math.max(cam.shake, .28); }
      if (e.p === 'zap') { Sound.go('zap'); buzz([15, 20, 15]); for (const a of e.arcs) add({ k: 'arc', x: a[0], y: a[1], x2: a[2], y2: a[3], t: 0, life: .42 }); add({ k: 'ring', x: e.x, y: e.y, r: .3, gr: 1.2, t: 0, life: .25, c: '#c8f6ff' }); cam.shake = Math.max(cam.shake, .14); }
      if (e.p === 'scatter') { Sound.go('scatter'); for (let i = 0; i < 16; i++) { const a = rand(0, TAU), v = rand(1, 5); add({ k: 'star', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(.08, .2), t: 0, life: rand(.3, .8), c: i % 2 ? '#ffe28a' : '#ffffff', drag: 2.5 }); } }
      if (e.p === 'pull') { Sound.go('pull'); buzz([10, 20, 30, 20, 60]); fx.well = { t: clock, x: e.x, y: e.y }; for (let i = 0; i < 4; i++) add({ k: 'ring', x: e.x, y: e.y, r: 5.2 - i * .4, gr: -4.9, t: -i * .22, life: .7, c: i % 2 ? '#ffb35a' : '#d9c8ff' }); cam.shake = Math.max(cam.shake, .12); }
      if (e.p === 'sneeze' && level.id === 'l4' && !eggd.candles && screen === 'play') { const c = sim.items.filter(o => o.k === 'candle'); if (c.length > 1 && c.every(o => Math.hypot(o.x - e.x, o.y - e.y) < 4.2)) { eggd.candles = 1; sim.egg('dark'); fx.wish = clock; for (let i = 0; i < 60; i++) add({ k: 'chip', x: 15.6 + rand(-3, 3), y: rand(6, 11), vx: rand(-2, 2), vy: rand(-1, 3), a: rand(0, 6), va: rand(-8, 8), w: .16, h: .1, c: ['#ff5fa2', '#ffd24a', '#4abff0', '#7cd67a'][i % 4], t: 0, life: rand(1.4, 2.6), gy: -4 }); say(15.6, 6.4, 'Happy birthday!', 1.1, '#ffe28a'); Sound.go('fanfare'); secret('candles'); } }
      if (e.p === 'burst') { Sound.go('burst'); buzz([60, 20, 90]); cam.shake = Math.max(cam.shake, .6); dust(e.x, e.y, 34, 9, .6, '#ffd98a'); for (let i = 0; i < 3; i++) add({ k: 'ring', x: e.x, y: e.y, r: .6, gr: 5 - i, t: -i * .06, life: .45, c: i % 2 ? '#ffffff' : '#ffc35c' }); say(e.x, e.y + 1.8, 'POM!', 1.7, '#ffe28a'); }
      if (e.p === 'jet') { Sound.go('jet'); buzz([30, 12, 30]); drops(e.x, e.y, 14, 6); }
      if (e.p === 'echo') { Sound.go('rerun'); buzz(16); for (let i = 0; i < 3; i++) add({ k: 'ring', x: e.x, y: e.y, r: .3, gr: 1.2, t: -i * .09, life: .34, c: i % 2 ? '#ffffff' : '#a8f0ff' }); }
      if (e.p === 'plant') { Sound.go('plant'); buzz(24); }
      if (e.p === 'magnet') { Sound.go('magnet'); buzz([20, 16, 20, 16, 40]); for (let i = 0; i < 3; i++) add({ k: 'ring', x: e.x, y: e.y, r: 4.6 - i * .5, gr: -4, t: -i * .14, life: .6, c: i % 2 ? '#ffffff' : '#ff8a7a' }); cam.shake = Math.max(cam.shake, .1); }
      if (e.p === 'yank') { Sound.go('yank', e.hard); buzz(e.hard ? [12, 30, 34] : 14); goo(e.x, e.y, 7); if (e.hard) cam.shake = Math.max(cam.shake, .2); }
      hint('');
    } else if (e.e === 'thud') { Sound.go('thud'); buzz(38); dust(e.x, .15 + Math.max(0, e.y - .6), 12, 4, .34); add({ k: 'ring', x: e.x, y: e.y - .4, r: .4, gr: 2, t: 0, life: .3, c: '#ffffff', flat: 1 }); cam.shake = Math.max(cam.shake, .26); }
    else if (e.e === 'sniff') { Sound.go('sniff'); buzz(20); dust(e.x, e.y, 9, 4.4, .28, '#fff0d2'); add({ k: 'ring', x: e.x, y: e.y, r: .3, gr: 2.2, t: 0, life: .28, c: '#fff6e4' }); say(e.x, e.y + .8, '...choo', .56, '#fff6e2'); }
    else if (e.e === 'float') { Sound.go('float'); buzz([20, 30, 20]); fx.float = clock; say(e.x - 1, e.y + 1, 'Click!', .8, '#d9ff8a'); for (const o of sim.items) if (o.sw) o.down = true; } else if (e.e === 'drop') { Sound.go('fall'); buzz([20, 60, 90]); cam.shake = Math.max(cam.shake, .45); fx.float = 0; for (const o of sim.items) if (o.sw) o.down = false; }
    else if (e.e === 'plug') { Sound.go('plug'); buzz([50, 30, 90]); fx.drain = clock; cam.shake = Math.max(cam.shake, .4); say(e.x, e.y + 1.7, 'Pop!', 1.1, '#9ff0ff'); for (const o of sim.bots) if (!o.out) faces.set(o.id, ['eek', clock + 2.2]); add({ k: 'chip', w: 1.2, h: 1.2, x: e.x, y: e.y, vx: rand(-5, 5), vy: 9, a: 0, va: 7, t: 0, life: 1.6, gy: -9, c: '#34303f' }); }
    else if (e.e === 'glug') { Sound.go('glug', e.big); buzz(e.big ? 30 : 12); add({ k: 'ring', x: e.x, y: e.y, r: e.big ? 2 : 1.3, gr: -3.4, t: 0, life: .36, c: '#9ff0ff' }); if (e.bot) say(e.x, e.y + 1.5, ['Glug!', 'Down the drain!', 'Gurgle!'][Math.random() * 3 | 0], .8, '#9ff0ff'); }
    else if (e.e === 'leak') { Sound.go('leak'); buzz([60, 40, 60, 40, 60]); fx.leak = { t: clock, x: e.x, y: e.y }; cam.shake = Math.max(cam.shake, .5); for (const o of sim.bots) if (!o.out) faces.set(o.id, ['eek', clock + 2.4]); }
    else if (e.e === 'warp') { const b = e.bunny && sim.bunnies.find(q => q.id === e.id); Sound.go('warp', b && !bit(b.k) ? b.k : null); for (const q of [e.from, e.to]) { add({ k: 'ring', x: q[0], y: q[1], r: .3, gr: 1, t: 0, life: .3, c: '#ffe28a' }); dust(q[0], q[1], 5, 2.4, .22); } if (trail && trail.id === e.id) trail.pts.push(NaN, NaN); if (e.bunny && e.n >= 3 && screen === 'play') secret('threesocks'); }
    else if (e.e === 'gulp') { Sound.go('gulp', !!e.bad); fx.gulp = clock; fx.bad = e.bad ? clock : fx.bad; buzz(e.bad ? [30, 40, 70] : 16); if (e.bad) { faces.set(e.id, ['ouch', clock + (e.wait || 1) + .4]); say(e.x + 1, e.y + 1.8, e.full ? 'Too full!' : e.bunny ? 'Hic!' : 'Clunk!', .8, '#ffd76a'); } }
    else if (e.e === 'spit') { Sound.go('spit'); buzz(40); dust(e.x - .4, e.y, 14, 5, .36, '#d9c8ff'); cam.shake = Math.max(cam.shake, .25); fx.gulp = clock; }
    else if (e.e === 'let go') { Sound.go('letgo'); add({ k: 'ring', x: e.x, y: e.y, r: .4, gr: 2.6, t: 0, life: .3, c: '#d9c8ff' }); fx.well = null; } else if (e.e === 'swing') { Sound.go('swing'); goo(e.x, e.y, 5); }
    else if (e.e === 'teeter') { Sound.go('creak'); } else if (e.e === 'jolt') { Sound.go('jolt'); for (const a of e.arcs) add({ k: 'arc', x: a[0], y: a[1], x2: a[2], y2: a[3], t: 0, life: .3 }); }
    else if (e.e === 'clang') { if (ears > 0) { ears--; Sound.go('clang'); } faces.set(e.id, ['smug', clock + .7]); } else if (e.e === 'strip') { Sound.go('strip'); buzz(24); say(e.x, e.y + .9, 'Clatter!', .7, '#ffe6bd'); faces.set(e.id, ['eek', clock + 1.4]); }
    else if (e.e === 'load') { loading(); Sound.go('load', e.k); hops.shift(); if (!sim.stat.run && sim.live() && screen === 'play') { jeer = clock + 1.5; Sound.go('laugh', sim.bots.find(b => !b.out).k); } }
    else if (e.e === 'poof') { if (!e.silent) { Sound.go('poof'); dust(e.x, e.y, bit(e.k) ? 3 : e.k === 'pom' ? 26 : 9, e.k === 'pom' ? 4 : 1.8, e.k === 'pom' ? .5 : .3, Art.FUR[e.k].mid); } }
    else if (e.e === 'sock') { if (screen === 'play' && mode === 'one' && !save.socks[level.id]) foundSock(e); }
    else if (e.e === 'clear') { Sound.go('clear'); if (!calm && screen !== 'replay') { slow = .4; slowT = .8; } if (screen === 'play') for (const k of [sim.loaded, ...sim.queue].filter(Boolean).slice(0, 3)) Sound.go('say', k, 'yay'); }
    else if (e.e === 'end') { ended = clock; }
    else onNew(e);
  }
  function goo(x, y, n) { for (let i = 0; i < n; i++) { const a = rand(0, TAU), v = rand(1, 4); add({ k: 'goo', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(.05, .13), t: 0, life: rand(.3, .7), gy: -9, c: i % 3 ? '#ff5fa2' : '#ffb0d2' }); } }
  function foundSock(e) {
    save.socks[level.id] = 1; keep(); finds(true); Sound.go('sock'); buzz([16, 40, 16, 40, 30]); const w = level.world, c = camp(level), n = c ? HID[c].filter(id => save.socks[id]).length : socksIn(w), all = c ? HID[c].length : SOCKED[w].length;
    for (let i = 0; i < 18; i++) { const a = rand(0, TAU), v = rand(1.5, 6); add({ k: 'star', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(.1, .24), t: 0, life: rand(.4, 1), c: i % 2 ? '#ffe28a' : '#ffffff', drag: 2.5 }); }
    if (c > 1) { const G = GIFTS[c]; if (n === all) { save.own[G[0]] = save.own[G[1]] = 1; keep(); } toast(`<img src="${pic(charm(level))}" alt=""><span><b>${CAMPS[c].got}</b>${n === all ? `You found all ${all}! ${G[2]}` : c === 5 ? `${n} of ${all}. ${HID[5].map(id => save.socks[id] ? letterOf(id) : '_').join(' ')}` : `${n} of ${all}. ${G[3]}`}</span>`); return; }
    toast(c === 1 ? `<img src="${pic('remote')}" alt=""><span><b>A button from the lost remote</b>${n === all ? 'Remote fixed! Undo one shot per Round 1 level.' : `${n} of ${all}. Find the rest to fix the remote.`}</span>` : `<img src="${pic('sock')}" alt=""><span><b>Lost sock found</b>${n === all ? `All ${all} found here. The Sock Drawer has a new level.` : `${n} of ${all}, ${WORLDS[w].name}`}</span>`);
  }

  /* ---------------- the four newer campaigns: what happens there and how it looks ---------------- */
  const GIFTS = [0, 0,
    ['captain', 'brushes', 'The captain’s hat and a new launcher are in the dress-up box.', 'Bring the whole flock home for a reward.'],
    ['beret', 'mics', 'The director’s beret and a new launcher are in the dress-up box.', 'Whoever finds them all gets to be the director.'],
    ['daisy', 'rake', 'A daisy crown and a new launcher are in the dress-up box.', 'They are supposed to be lucky.'],
    ['cherry', 'whisk', 'Two cherries and a new launcher are in the dress-up box.', '']];
  const giant = { t: -9, x: 30, up: 0 }, bigness = () => clamp((base.g / base.s - .3) / 10.5, .76, 1.05), DROPS = ['#bfeaff', '#7fcdf0', '#ffffff'];
  const drops = (x, y, n, v, up = 1) => { for (let i = 0; i < n; i++) { const a = rand(.2, Math.PI - .2); add({ k: 'goo', x: x + rand(-.3, .3), y, vx: Math.cos(a) * v * rand(.3, 1), vy: Math.sin(a) * v * rand(.5, 1.1) * up, r: rand(.05, .14), t: 0, life: rand(.4, .9), gy: -11, c: DROPS[i % 3] }); } };
  /* returns true when the event was one of these */
  function onNew(e) {
    const k = e.e;
    if (k === 'splash') { Sound.go('splash', e.big); drops(e.x, e.y, 5 + e.big * 16 | 0, 3 + e.big * 5); add({ k: 'ring', x: e.x, y: e.y, r: .3, gr: 1 + e.big * 1.6, t: 0, life: .5, c: '#ffffff', flat: 1 }); if (e.big > .5) cam.shake = Math.max(cam.shake, .1 + e.big * .16); if (e.bunny) buzz(12 + e.big * 24); }
    else if (k === 'skip') { Sound.go('skip', e.n); drops(e.x, e.y, 6, 4); add({ k: 'ring', x: e.x, y: e.y, r: .2, gr: .9, t: 0, life: .4, c: '#ffffff', flat: 1 }); buzz(10); if (e.n > 1) say(e.x, e.y + .8, 'x' + e.n, .6, '#dff6ff'); if (e.n >= 3 && screen === 'play') secret('stone'); }
    else if (k === 'dunk') { Sound.go('gurgle'); say(e.x, e.y + 1, ['Glub', 'Blub', 'Gurgle'][Math.random() * 3 | 0], .6, '#dff6ff'); for (let i = 0; i < 8; i++) add({ k: 'suds', x: e.x + rand(-.4, .4), y: e.y, vx: rand(-.3, .3), vy: rand(1, 2.4), r: rand(.06, .18), t: 0, life: rand(.7, 1.4) }); }
    else if (k === 'tap') { Sound.go('faucet', e.up); buzz([20, 30, 20]); say(e.x, e.y + 1, e.up ? 'Filling up!' : 'Draining!', .7, '#dff6ff'); fx.pour = e.up ? clock : 0; fx.pourAt = [e.x, e.y]; }
    else if (k === 'current') { Sound.go('jolt'); fx.zapped = clock; if (e.n) say(e.x, e.y + 1.2, 'Never in the bath!', .62, '#c8f6ff'); }
    else if (k === 'soak') { Sound.go('soak'); drops(e.x, e.y + .3, 7, 3); }
    else if (k === 'freeze') { Sound.go('freeze'); Sound.duck(true); buzz([12, 12, 12]); fx.held = clock; say(e.x, e.y + 1.1, 'Pause!', .8, '#cfe4ff'); }
    else if (k === 'thaw') { Sound.go('thaw'); Sound.duck(false); fx.held = 0; cam.shake = Math.max(cam.shake, .16); }
    else if (k === 'hang') { if (e.bunny ? clock - (fx.hung || -9) > .4 : clock - (fx.hung || -9) > .5) { fx.hung = clock; Sound.go('hang'); } if (e.bot) faces.set(e.id, ['look', clock + .7]); }
    else if (k === 'notice') { if (e.bot) faces.set(e.id, ['eek', clock + 1.2]); if (clock - (fx.note || -9) > .25) { fx.note = clock; Sound.go('notice'); say(e.x, e.y + .9, '!', 1, '#ffe14a'); } }
    else if (k === 'stomp') { Sound.go('stomp', e.n); buzz(60); cam.shake = Math.max(cam.shake, .5); giant.x = giant.to === undefined ? giant.x : giant.to; giant.to = undefined; giant.t = clock; for (let i = 0; i < 12; i++) dust(rand(4, 24), .1, 1, 1.4, .3, '#c9c6d0'); }
    else if (k === 'buzz') { Sound.go('buzzer'); buzz([40, 30, 40]); fx.buzz = clock; say(e.x, e.y + 1, 'Bzzzt!', .8, '#ffd24a'); }
    else if (k === 'trap') { Sound.go('trap'); dust(e.x, e.y, 6, 2, .22); }
    else if (k === 'sprout') { Sound.go('sprout', e.k); buzz(16); dust(e.x, e.y, 6, 2.2, .2, '#8a5a3a'); for (let i = 0; i < 6; i++) add({ k: 'star', x: e.x, y: e.y, vx: rand(-2, 2), vy: rand(1, 4), r: rand(.06, .14), t: 0, life: .5, c: i % 2 ? '#c8f57c' : '#ffffff', drag: 2 }); }
    else if (k === 'vine') { Sound.go('grow'); buzz([10, 16, 24]); dust(e.x, e.y + .1, 10, 3, .3, '#8a5a3a'); }
    else if (k === 'rain') { Sound.go('rain'); fx.rainy = clock; say(e.x, e.y - 1, 'Finally', .6, '#cfe4ff'); }
    else if (k === 'mow') { Sound.go('mow'); for (let i = 0; i < 12; i++) add({ k: 'chip', x: e.x, y: e.y + rand(0, .4), vx: rand(-3, 3), vy: rand(1, 6), a: rand(0, 6), va: rand(-9, 9), w: .16, h: .08, c: ['#c8f57c', '#5cae38', '#2f7a26'][i % 3], t: 0, life: rand(.5, 1), gy: -12 }); }
    else if (k === 'snap') { Sound.go('snap'); buzz(18); chips({ mat: 'hay', w: .2, h: .2 }, e.x, e.y, 0, 0, 6); }
    else if (k === 'unpin') { if (ears > 0) { ears--; Sound.go('unpin'); } add({ k: 'ring', x: e.x, y: e.y, r: .2, gr: .6, t: 0, life: .22, c: '#ffd0c8' }); }
    else if (k === 'flip') { Sound.go('flip'); buzz([14, 20, 14]); fx.flip = clock; say(e.x, e.y + 1, 'Click!', .8, e.pole > 0 ? '#ffb0a0' : '#a8ccff'); }
    else if (k === 'hum') { Sound.go('hum', e.on); }
    else if (k === 'more') { Sound.go('more'); buzz([40, 30, 70]); cam.shake = Math.max(cam.shake, .3); faces.set(e.id, ['smug', clock + 1.6]); dust(e.x, e.y + 1, 16, 5, .4, '#ffd0ea'); say(e.x, e.y + 2.6, e.n === 1 ? 'But wait...' : 'And there is MORE!', .95, '#ffe14a'); }
    else if (k === 'cube') { Sound.go('cube'); faces.set(e.id, ['smug', clock + .8]); }
    else if (k === 'again') { Sound.go('again'); fx.again = clock; loop1(); trail2 = { id: e.id, pts: [], t: 0 }; }
    else if (k === 'unbolt') { Sound.go('unbolt'); buzz([40, 20, 60]); cam.shake = Math.max(cam.shake, .4); say(e.x, e.y + .8, 'Oops', 1.3, '#ffe14a'); for (let i = 0; i < 10; i++) add({ k: 'chip', x: e.x, y: e.y, vx: rand(-5, 5), vy: rand(1, 7), a: rand(0, 6), va: rand(-9, 9), w: .16, h: .16, c: i % 2 ? '#ffd35c' : '#8a5a34', t: 0, life: 1.2, gy: -13 }); for (const o of sim.bots) if (!o.out) faces.set(o.id, ['eek', clock + 2]); }
    else if (k === 'fuse') { Sound.go('fuse'); buzz(20); (fx.fuse = fx.fuse || {})[e.id] = clock; }
    else if (k === 'cannon') { Sound.go('cannon'); buzz([50, 20, 60]); cam.shake = Math.max(cam.shake, .42); const c = Math.cos(e.a), n = Math.sin(e.a); for (let i = 0; i < 22; i++) { const v = rand(2, 9), q = e.a + rand(-.5, .5); add({ k: 'puff', x: e.x, y: e.y, vx: Math.cos(q) * v, vy: Math.sin(q) * v, r: rand(.2, .5), gr: 1.2, t: 0, life: rand(.4, .9), drag: 4, c: i % 3 ? '#e9e2f0' : '#ffcf7a' }); } add({ k: 'ring', x: e.x + c * .4, y: e.y + n * .4, r: .3, gr: 3, t: 0, life: .25, c: '#ffe28a' }); say(e.x, e.y + 1.2, 'BOOM!', 1.1, '#ffe28a'); }
    else if (k === 'countdown') { Sound.go('countdown'); buzz([20, 180, 20, 180, 20]); ['3', '2', '1'].forEach((q, i) => say(e.x, e.y + 1 + i * .02, q, 1, '#ff9a8a', i * .26)); }
    else if (k === 'thrust') { if (clock - (fx.thrust || -9) > .5) { fx.thrust = clock; Sound.go('thrust'); buzz(60); } cam.shake = Math.max(cam.shake, .22); for (let i = 0; i < 9; i++) { const q = e.a - Math.PI / 2 + rand(-.45, .45), v = rand(4, 11); add({ k: 'puff', x: e.x + rand(-.3, .3), y: e.y, vx: Math.cos(q) * v, vy: Math.sin(q) * v, r: rand(.2, .5), gr: 1.6, t: 0, life: rand(.4, .9), drag: 3.2, c: i % 3 === 0 ? '#ffd24a' : i % 3 === 1 ? '#ff8a3c' : '#e6e0ee' }); } }
    else if (k === 'bang') { Sound.go('bang'); buzz([70, 20, 40]); cam.shake = Math.max(cam.shake, .5); for (let i = 0; i < 26; i++) { const a = rand(0, TAU), v = rand(2, 10); add({ k: 'puff', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(.2, .55), gr: 1.3, t: 0, life: rand(.35, .85), drag: 4, c: ['#ffe28a', '#ff8a3c', '#e8413c', '#e6dce6'][i % 4] }); } for (let i = 0; i < 14; i++) { const a = rand(0, TAU), v = rand(6, 14); add({ k: 'spark', x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rand(.2, .5), c: '#fff3b0', drag: 3 }); } add({ k: 'ring', x: e.x, y: e.y, r: .4, gr: e.r * 1.6, t: 0, life: .3, c: '#ffe28a' }); if (clock - (fx.bang || -9) > .35) say(e.x, e.y + .9, ['BANG!', 'KABOOM!', 'BLAM!'][Math.random() * 3 | 0], 1.1, '#ffd24a'); fx.bang = clock; }
    else if (k === 'flood') { Sound.go('flood'); buzz([90, 30, 90]); cam.shake = Math.max(cam.shake, .55); drops(e.x, e.y, 40, 10); say(e.x, e.y + 2, 'Whoosh!', 1.3, '#9ff0ff'); for (const o of sim.bots) if (!o.out) faces.set(o.id, ['eek', clock + 2]); }
    else if (k === 'rumble') { Sound.go('rumble'); buzz([40, 40, 40, 40, 80]); cam.shake = Math.max(cam.shake, .6); say(e.x, e.y + 1.6, 'Uh-oh', .9, '#ffb46a'); for (const o of sim.bots) if (!o.out) faces.set(o.id, ['eek', clock + 1.8]); }
    else if (k === 'spew') { if (!(e.n % 3)) Sound.go('spew'); cam.shake = Math.max(cam.shake, .16); for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + rand(-.5, .5), v = rand(4, 10); add({ k: i % 2 ? 'spark' : 'puff', x: e.x + rand(-.3, .3), y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(.15, .4), gr: .9, t: 0, life: rand(.4, .8), drag: 2, c: i % 2 ? '#ffe28a' : '#ff8a3c' }); } }
    else return false; return true;
  }
  const loop1 = () => { add({ k: 'ring', x: SLING.x, y: SLING.y, r: .3, gr: 1.4, t: 0, life: .4, c: '#a8f0ff' }); for (let i = 0; i < 10; i++) add({ k: 'spark', x: SLING.x, y: SLING.y, vx: rand(-5, 5), vy: rand(-4, 5), t: 0, life: rand(.2, .4), c: '#c8f6ff', drag: 3 }); };

  /* the flood, drawn once behind everything and once thinly in front */
  const BATH = [['#5fd0dc', '#1f86b0'], ['#7a6ab8', '#2a3478'], ['#3fc8d0', '#0f6ea0'], ['#1f7ab0', '#061f4c']];
  function surf(x) { const s = sim.sea; let y = s.y + Math.sin(x * 1.1 + clock * 1.6) * .034 + Math.sin(x * 2.4 - clock * 1.15) * .02; for (const w of sim.waves) { const f = 5.4 * (sim.t - w.t), e = Math.abs(x - w.x) - f; if (f >= 0 && Math.abs(e) < 1.3) y += Math.cos(e / 1.3 * Math.PI / 2) * w.a * .4 * Math.max(0, 1 - f / 9); } return y; }
  function flood(front, lit = 0) {
    const s = sim && sim.sea; if (!s) return; flat(); const [a, b] = BATH[clamp(roomNow - 8, 0, 3)]; g.beginPath(); g.moveTo(s.x0, .02); for (let x = s.x0; x < s.x1; x += .22) g.lineTo(x, -surf(x)); g.lineTo(s.x1, -surf(s.x1)); g.lineTo(s.x1, .02); g.closePath();
    if (!front) { g.fillStyle = Art.lin(g, 0, -s.y, 0, 0, Art.alpha(a, .72), Art.alpha(b, .9)); g.fill(); g.save(); g.clip(); g.globalAlpha = .16; g.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { const x = s.x0 + ((i * 3.7 + clock * .3) % (s.x1 - s.x0 + 3)) - 1.5; g.beginPath(); g.moveTo(x, -s.y - 1); g.lineTo(x + .7, -s.y - 1); g.lineTo(x - .5, .1); g.lineTo(x - 1.6, .1); g.fill(); } g.restore(); g.globalAlpha = 1; return; }
    g.fillStyle = Art.lin(g, 0, -s.y, 0, 0, Art.alpha(a, .26), Art.alpha(b, .5)); g.fill(); g.lineCap = 'round'; g.beginPath(); for (let x = s.x0 + .05; x < s.x1; x += .22) g.lineTo(x, -surf(x)); g.lineTo(s.x1 - .05, -surf(s.x1)); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = .075; g.stroke(); g.strokeStyle = Art.alpha(a, .8); g.lineWidth = .05; g.translate(0, .1); g.stroke(); flat();
    for (let i = 0; i < 7; i++) { const x = s.x0 + 1 + ((i * 2.9 + Math.sin(clock * .3 + i) * .6 + (s.flow || 0) * clock * .5) % (s.x1 - s.x0 - 2) + (s.x1 - s.x0 - 2)) % (s.x1 - s.x0 - 2), y = surf(x) - .22 - i % 3 * .16; g.globalAlpha = .5; g.strokeStyle = '#ffffff'; g.lineWidth = .035; g.beginPath(); g.moveTo(x, -y); g.quadraticCurveTo(x + .3, -y - .05, x + .6 + i % 2 * .3, -y); g.stroke(); } g.globalAlpha = 1;
    if (fx.zapped && clock - fx.zapped < .5) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(150,240,255,${.9 * (1 - (clock - fx.zapped) * 2)})`; g.lineWidth = .12; for (let j = 0; j < 2; j++) { g.beginPath(); for (let x = s.x0; x < s.x1; x += .4) g.lineTo(x, -surf(x) + .1 + j * .3 + Math.sin(x * 9 + clock * 90 + j) * .12); g.stroke(); } g.globalCompositeOperation = 'source-over'; }
    if (live() && Math.random() < .12) { const x = rand(s.x0 + .5, s.x1 - .5); add({ k: 'suds', x, y: rand(.1, s.y * .5), vx: 0, vy: rand(.4, .9), r: rand(.03, .08), t: 0, life: s.y * .9 }); }
  }
  /* the water of a night swim gives off a light of its own */
  function nightlife(q) {
    const c = campNow(); if (c === 2 && sim.sea) { const s = sim.sea; g.globalCompositeOperation = 'lighter'; flat(); g.lineCap = 'round'; for (const [w, a] of [[.7, .1], [.34, .2], [.09, .7]]) { g.strokeStyle = `rgba(90,255,230,${a * q})`; g.lineWidth = w; g.beginPath(); for (let x = s.x0; x < s.x1; x += .3) g.lineTo(x, -surf(x)); g.stroke(); } for (let i = 0; i < 26; i++) { const x = s.x0 + (i * 1.618 % 1) * (s.x1 - s.x0), y = (i * .377 % 1) * s.y * .9, t = .5 + .5 * Math.sin(clock * (1 + i % 5 * .3) + i * 2); g.globalAlpha = t * .7 * q; stamp(Art.puff('#8affea'), x, y, 0, .4); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    if (c === 4) for (let i = 0; i < 26; i++) { const t = clock * .35 + i * 7.3, x = 4 + (i * 2.71 % 22) + Math.sin(t) * 1.4, y = 1 + (i * 1.37 % 7) + Math.cos(t * 1.3) * .8, a = Math.max(0, Math.sin(clock * 1.4 + i * 1.9)); if (a > .05) { shine('#e8ff8a', x, y, 1.1, a * .7 * q); shine('#ffffff', x, y, .26, a * q); } }
    if (c === 5) { g.globalCompositeOperation = 'lighter'; flat(); g.fillStyle = Art.lin(g, 4, -14, 16, 0, `rgba(255,236,180,${.42 * q})`, 'rgba(255,226,160,0)'); g.beginPath(); g.moveTo(-10, -18); g.lineTo(7, -18); g.lineTo(26, 3); g.lineTo(-4, 3); g.fill(); g.globalCompositeOperation = 'source-over'; }
  }
  /* an old film, projected by somebody with unsteady hands */
  function film() {
    g.setTransform(1, 0, 0, 1, 0, 0); const w = cv.width, h = cv.height, n = Math.floor(clock * 14); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#f0d8ae'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; const q = i => (Math.sin(n * 12.9898 + i * 78.233) * 43758.5453 % 1 + 1) % 1; g.fillStyle = `rgba(255,240,210,${.03 + q(1) * .05})`; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,24,16,.4)'; g.lineWidth = 1.2 * DPR; for (let i = 0; i < 3; i++) if (q(i + 2) < .5) { const x = q(i + 7) * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (q(i + 9) - .5) * 9, h); g.stroke(); } g.fillStyle = 'rgba(40,24,16,.5)'; for (let i = 0; i < 6; i++) if (q(i + 12) < .55) { g.beginPath(); g.ellipse(q(i + 20) * w, q(i + 30) * h, (1 + q(i + 40) * 3) * DPR, (1 + q(i + 50) * 2) * DPR, q(i) * 3, 0, TAU); g.fill(); }
  }
  /* time standing still, seen from outside */
  function stillness() {
    const t = clamp((clock - (fx.held || clock)) * 6, 0, 1); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(120,170,255,${.13 * t})`; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = `rgba(230,240,255,${.05 * t})`; for (let y = (clock * 60 * DPR) % (9 * DPR); y < cv.height; y += 9 * DPR) g.fillRect(0, y, cv.width, 2 * DPR);
    const left = clamp((sim.heldT - sim.t) / 3, 0, 1), x = cv.width / 2, y = 30 * DPR, r = 15 * DPR; g.globalAlpha = t; g.fillStyle = 'rgba(30,20,70,.6)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = '#cfe4ff'; g.lineWidth = 3.5 * DPR; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * left); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(x - 5 * DPR, y - 6 * DPR, 3.4 * DPR, 12 * DPR); g.fillRect(x + 1.6 * DPR, y - 6 * DPR, 3.4 * DPR, 12 * DPR); g.globalAlpha = 1;
  }
  /* behind the fort: water, whatever holds things up, and how far a magnet can feel */
  function behind() {
    if (!sim) return; if (level.lake) lake(level.lake); if (sim.sea) { flood(false); for (const x of [sim.sea.x0 - .18, sim.sea.x1 + .18]) { const h = Math.max(level.water.y, level.water.then || 0) + .14; if (level.water.lip || h) stamp(Art.item({ k: 'prop', fixed: 1, style: 'tub', w: .5, h: level.water.lip || h, seed: 1, hp: 1, max: 1 }), x, (level.water.lip || h) / 2, 0); } if (fx.pour && sim.sea.to !== sim.sea.y) { const [x, y] = fx.pourAt; flat(); g.fillStyle = 'rgba(190,236,255,.8)'; const w = .14 + Math.sin(clock * 30) * .02; g.fillRect(x - w, -y + .3, w * 2, y - sim.sea.y); if (Math.random() < .6) drops(x, sim.sea.y, 2, 3); } }
    if (level.hum || sim.items.some(o => o.k === 'magnet' || o.k === 'coil')) for (const o of sim.items) { if (o.k !== 'magnet' && o.k !== 'coil') continue; const on = level.hum ? sim.liveWas : 1, R = o.spec.R || 3.4, c = sim.pole > 0 ? '#ff8a7a' : '#7aa8ff'; flat(); g.save(); g.lineCap = 'round'; g.strokeStyle = c; for (let i = 0; i < 3; i++) { const p = ((clock * .55 + i / 3) % 1), r = sim.pole > 0 ? R * (1 - p) : R * p; if (!on || r < .5) continue; g.globalAlpha = Math.sin(p * Math.PI) * .4; g.lineWidth = .05; g.beginPath(); g.arc(o.x, -o.y, r, 0, TAU); g.stroke(); } g.globalAlpha = on ? .4 : .16; g.setLineDash([.1, .34]); g.lineWidth = .05; g.beginPath(); g.arc(o.x, -o.y, R, 0, TAU); g.stroke(); g.restore(); g.globalAlpha = 1; }
    if (sim.ropes) for (const R of sim.ropes) cord(R);
  }
  /* what the dam is holding back, until it does not */
  function lake(L) {
    const held = sim.items.some(o => o.k === 'dam' && !o.dead); if (!held && !fx.lake) fx.lake = clock; const q = held ? 0 : clamp((clock - fx.lake) / 1.1, 0, 1), y = L.y * (1 - q * q); if (y < .08) return; const [a, b] = BATH[clamp(roomNow - 8, 0, 3)]; flat(); g.fillStyle = Art.lin(g, 0, -y, 0, 0, Art.alpha(a, .85), Art.alpha(b, .95)); g.beginPath(); g.moveTo(L.x0, 0); for (let x = L.x0; x <= L.x1 + .1; x += .2) g.lineTo(x, -y - Math.sin(x * 2 + clock * 1.8) * .035); g.lineTo(L.x1, 0); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = .07; g.lineCap = 'round'; g.beginPath(); for (let x = L.x0; x <= L.x1 + .1; x += .2) g.lineTo(x, -y - Math.sin(x * 2 + clock * 1.8) * .035); g.stroke();
  }
  function cord(R) {
    const line = (x0, y0, x1, y1, sag, al) => { flat(); g.globalAlpha = al; g.lineCap = 'round'; for (const [c, w, d] of [['#5a3420', .13, 0], ['#d9a766', .085, 0], ['#8a5a34', .03, 1]]) { g.strokeStyle = c; g.lineWidth = w; if (d) g.setLineDash([.07, .1]); g.beginPath(); g.moveTo(x0, -y0); g.quadraticCurveTo((x0 + x1) / 2 + sag, -((y0 + y1) / 2), x1, -y1); g.stroke(); g.setLineDash([]); } g.globalAlpha = 1; };
    if (!R.cut) { const [ax, ay] = R.a, L = Math.hypot(R.x - ax, R.y - ay); line(ax, ay, R.x, R.y, Math.max(0, R.L - L) * .5, 1); return; }
    const t = sim.t - R.cut; if (t > 1.6) return; const [ax, ay] = R.a, [cx, cy] = R.at || [R.x, R.y], l = Math.hypot(cx - ax, cy - ay), dn = cy < ay ? -1 : 1, s = Math.sin(t * 7) * .5 * Math.exp(-t * 1.6); line(ax, ay, ax + Math.sin(s) * l, ay + dn * Math.cos(s) * l, .1, clamp(1.6 - t, 0, 1)); if (!R.o.dead) line(R.x, R.y, R.x + Math.sin(t * 5) * .3, R.y - .6, .1, clamp(.9 - t, 0, 1));
  }
  /* a loose thing, in whatever state it is in. Most are just their picture; what grows has to come up out of the ground. */
  function thing(o, x, y, a) {
    if (o.k === 'vine' || o.k === 'shroom') {
      const [bx, by] = o.base || [x, y - o.h / 2], [ux, uy] = o.up || UP, tx = x + ux * o.h / 2, ty = y + uy * o.h / 2; g.save(); flat(); const n = Math.atan2(-ux, uy); g.translate(bx, -by); g.rotate(-n); g.beginPath(); g.rect(-1.8, -9, 3.6, 9.04); g.clip();
      if (o.k === 'vine') stamp(Art.vine(), tx - ux * 3.3, ty - uy * 3.3, a); else { const z = o.w / 2.2, hgt = Math.max(.05, (y - by)); flat(); g.fillStyle = Art.lin(g, x - .2 * z, 0, x + .2 * z, 0, '#fffaf0', '#f2dfc4', '#b8977c'); g.beginPath(); g.moveTo(x - .2 * z, -y); g.lineTo(x + .2 * z, -y); g.lineTo(x + .32 * z, -y + hgt); g.lineTo(x - .32 * z, -y + hgt); g.fill(); const q = sim.stat && o.boing && clock - o.boing < .3 ? 1 - .2 * Math.sin((clock - o.boing) / .3 * Math.PI) : 1; stamp(Art.shroom(), x, y - o.h * .41, 0, z, o.h / .94 * q); }
      g.restore(); if (o.vineT && sim.t - o.vineT < .7 && Math.random() < .5) dust(bx, by + .08, 1, 1.6, .2, '#8a5a3a'); return;
    }
    if (o.k === 'rim') return; if (o.burn && sim.t >= o.burn) { const c = Math.cos(a), n = Math.sin(a), d = -o.h / 2 + .3; g.globalAlpha = .8; stamp(Art.puff('#ffb43c'), x - n * (d - .8), y + c * (d - .8), 0, 3.6 + Math.sin(clock * 50) * .4); g.globalAlpha = 1; stamp(Art.flame(Math.floor(clock * 18) % 3), x - n * (d - .95), y + c * (d - .95), a, 1, 1 + .16 * Math.sin(clock * 47)); }
    if (o.k === 'gourd') { const p = o.swell ? 1 + Math.sin(clock * 34) * .03 : 1; stamp(Art.item(o), x, y, a, o.r * p, o.r / p); return; }
    if (o.k === 'pip') { const t = Math.sin(clock * 3 + o.id); g.globalAlpha = .3 + .12 * t; stamp(Art.puff('#d8ff8a'), x, y, 0, 1.3); g.globalAlpha = 1; stamp(Art.item(o), x, y, a, 1 + t * .03); return; }
    if (o.k === 'magnet') { stamp(Art.item({ k: 'magnet', w: o.w, h: o.h, pole: sim.pole }), x, y, a); return; }
    const j = o.hangT && !o.fell && sim.t - o.hangT > .5 ? Math.sin(clock * 60) * .03 : 0; stamp(Art.item(o), x + j, y, a);
    if (o.pin && o.k !== 'coil') { const c = Math.cos(a), n = Math.sin(a), d = Math.min(o.h / 2 - .02, Math.max(.12, o.h / 2 - .26)); stamp(Art.item({ k: 'magnet', w: .42, h: .42, pole: sim.pole }), x - n * d, y + c * d, 0); }
    if (o.k === 'loco' && Math.abs(o.x - o.px) > .002 && live() && Math.random() < .3) { const c = Math.cos(a), n = Math.sin(a), u = -o.w * .34, v = o.h / 2; add({ k: 'puff', x: x + u * c - v * n, y: y + u * n + v * c, vx: rand(-.2, .5), vy: rand(1, 2), r: rand(.14, .26), gr: .5, t: 0, life: rand(.7, 1.2), c: '#e6e0ee' }); }
    if (o.k === 'tnt') { const c = Math.cos(a), n = Math.sin(a), v = o.h / 2 + .02, q = .6 + .4 * Math.sin(clock * 9 + o.id * 2); g.globalAlpha = .35 * q; stamp(Art.puff('#ffd24a'), x + .17 * c - v * n, y + .17 * n + v * c, 0, .8); g.globalAlpha = 1; }
    if (o.k === 'arm') stamp(Art.hub(), x, y, a * .2); if (o.k === 'coil' && sim.liveWas) { g.globalAlpha = .4 + .25 * Math.sin(clock * 40); stamp(Art.puff('#ffb46a'), x, y, 0, 2.6); g.globalAlpha = 1; }
    if (o.soaked && live() && Math.random() < .12) add({ k: 'goo', x: x + rand(-.5, .5) * o.w, y: y - o.h * .4, vx: 0, vy: -1, r: .05, t: 0, life: .5, gy: -9, c: '#9fe0f6' });
  }
  /* fixed things that move after all */
  function fixture(o) {
    if (o.style === 'trap' && o.open !== undefined) { const t = clamp((sim.t - o.open) / .24, 0, 1), a = t * t * 1.35, L = o.w / 2; if (sim.t - o.open > 9) return; stamp(Art.item(o), o.x - L + Math.cos(a) * L, o.y - Math.sin(a) * L, -a); return; }
    const kick = o.style === 'cannon' && fx.fuse && fx.fuse[o.id] ? clock - fx.fuse[o.id] - .42 : 9, back = kick >= 0 && kick < .5 ? .34 * Math.exp(-kick * 7) : 0; stamp(Art.item(o), o.x - (back ? Math.cos(o.spec.aim) * back : 0), o.y, o.a);
    if (kick < 0 && live()) { const c = Math.cos(o.spec.aim), n = Math.sin(o.spec.aim); add({ k: 'spark', x: o.x - c * .8, y: o.y + .16 - n * .8, vx: rand(-2, 2), vy: rand(1, 4), t: 0, life: .2, c: '#ffe28a' }); }
    if (o.style === 'belt' && o.run) { flat(); const v = Math.sign(o.spec.v || 1); g.strokeStyle = '#ffd24a'; g.lineWidth = .06; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const p = ((clock * 1.1 * v + i / 6) % 1 + 1) % 1, x = o.x - o.w / 2 + .3 + p * (o.w - .6); g.globalAlpha = Math.sin(p * Math.PI); g.beginPath(); g.moveTo(x - .1 * v, -o.y - o.h / 2 + .06); g.lineTo(x + .06 * v, -o.y - o.h / 2 + .16); g.lineTo(x - .1 * v, -o.y - o.h / 2 + .26); g.stroke(); } g.globalAlpha = 1; }
    if (o.sw && o.style !== 'switch' && !o.down && !sim.shots) { g.globalAlpha = .24 + .14 * Math.sin(clock * 3.4); stamp(Art.puff('#fff3b0'), o.x, o.y, 0, 2.2); g.globalAlpha = 1; }
    if (o.style === 'cloud' && fx.rainy && sim.t - sim.rainT < 3 && live() && Math.random() < .9) add({ k: 'spark', x: rand(5, level.right + 1), y: Math.min(o.y, 7) + rand(0, 1), vx: -.6, vy: -11, t: 0, life: .55, c: '#bfe4ff' });
  }
  /* bunnies with something of their own going on */
  function around(b, x, y) {
    if (b.jet && sim.t - b.jet[0] < .6) { const [, dx, dy] = b.jet, t = (sim.t - b.jet[0]) / .6, L = 6.6 * Math.min(1, t * 4), n = -dy, m = dx; flat(); g.lineCap = 'round'; for (const [c, w, al] of [['#7fd4f4', .52, .5], ['#c8f0ff', .3, .8], ['#ffffff', .1, .95]]) { g.strokeStyle = c; g.globalAlpha = al * (1 - t * t * .7); g.lineWidth = w * (1 - t * .4); g.beginPath(); for (let i = 0; i <= 8; i++) { const q = i / 8 * L, s = Math.sin(clock * 40 + i * 1.7) * .05 * i / 3; g.lineTo(x + dx * q + n * s, -(y + dy * q + m * s)); } g.stroke(); } g.globalAlpha = 1; if (live()) drops(x + dx * rand(1, L), y + dy * rand(1, L), 1, 4); }
    if (b.trick === 'mag') { flat(); g.strokeStyle = '#ff9a8a'; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const p = (clock * 1.4 + i / 3) % 1; g.globalAlpha = Math.sin(p * Math.PI) * .7; g.lineWidth = .07; g.beginPath(); g.arc(x, -y, 4.4 * (1 - p) + .4, 0, TAU); g.stroke(); } g.globalAlpha = 1; }
  }
  /* something in the background worth a second look */
  function newOdd() {
    const t = clock - odd.on, r = roomNow, on = !!odd.on;
    if (r === 14 && screen !== 'scene') {
      const due = sim && sim.steps && sim.steps.length ? sim.steps[0] : 0, soon = due ? clamp(1 - (due - sim.t) / 1.1, 0, 1) : 0;
      if (!due && giant.to !== undefined) { giant.x = giant.at; giant.to = undefined; }                                                   // the level was started over in the middle of a step
      if (soon > 0 && giant.to === undefined) { if (giant.x < -18) giant.x = 42.5; giant.to = giant.x - 4.2; giant.at0 = soon; }      // off one side of the picture and back in at the other
      const p = giant.to === undefined ? 0 : clamp((soon - giant.at0) / (1 - giant.at0), 0, 1), x = giant.to === undefined ? giant.x : lerp(giant.x, giant.to, smooth(p)), q = fx.kitty ? clock - fx.kitty : 9, z = bigness();
      g.globalAlpha = .96; act('kaiju', x, 1.2 + Art.KAIJU * z, { sx: z, step: p, eyes: q < .26 ? 'wide' : q < 2.4 ? 'purr' : '' }); g.globalAlpha = 1; giant.at = x; if (q < 2.4 && Math.random() < .1) add({ k: 'star', x: x - 4 * z + rand(-1.4, 1.4), y: 1.2 + rand(8, 9.6) * z, vx: 0, vy: .8, r: .16, t: 0, life: 1, c: '#ffffff' });
    }
    if (r === 22) { flat(); g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) { const p = (clock * (.05 + i % 5 * .012) + i * .618) % 1; g.globalAlpha = Math.sin(p * Math.PI) * .8; g.beginPath(); g.arc(-4 + (i * 3.31 % 32) + Math.sin(clock * .6 + i) * .5, -14 * (1 - p), .035 + i % 3 * .02, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    if (r === 19) for (let i = 0; i < 14; i++) { const q = clock * .4 + i * 5.1, a = Math.max(0, Math.sin(clock * 1.7 + i * 2.3)); if (a > .1) { g.globalAlpha = a * .8; stamp(Art.puff('#e8ff8a'), 2 + (i * 3.7 % 24) + Math.sin(q) * 1.3, 2 + (i * 1.9 % 8) + Math.cos(q * 1.2), 0, .5); } } g.globalAlpha = 1;
    if (r === 8 && fx.quack && clock - fx.quack < 7) { const q = (clock - fx.quack) * 1.7; for (let i = 0; i < 4; i++) stamp(Art.find('duck'), 26 - q - i * 1.1, 2.75 + Math.abs(Math.sin(clock * 5 + i)) * .12, Math.sin(clock * 5 + i) * .06, i ? .62 : .95); }
    if (r === 9 && fx.crane && clock - fx.crane < 1.6) { const q = clock - fx.crane; flat(); g.strokeStyle = '#2a2450'; g.lineWidth = .12; g.beginPath(); g.moveTo(fx.craneX, -18); g.lineTo(fx.craneX, -11 - q); g.stroke(); }
    if (r === 11 && on) act('whale', 34 - t * 2.7, Math.min(9, base.g / base.s - 2.9) + Math.sin(t * .7) * 1.1, { a: Math.sin(t * .7 + 1) * .08 }); if (r === 10 && on) for (let i = 0; i < 5; i++) { const x = 33 - t * 2.4 - i * 1.1 - i % 2 * .3, y = Math.min(8, base.g / base.s - 2.6) + Math.sin(t + i) * .5 + i % 3 * .8; flat(); g.fillStyle = i % 2 ? '#ffd24a' : '#ff9f6a'; g.strokeStyle = '#123a5a'; g.lineWidth = .06; g.lineCap = g.lineJoin = 'round'; const w = Math.sin(clock * 14 + i) * .08; g.beginPath(); g.moveTo(x + .34, -y); g.lineTo(x + .7, -y - .22 + w); g.lineTo(x + .7, -y + .22 + w); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x, -y, .42, .24, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#123a5a'; g.beginPath(); g.arc(x - .22, -y - .04, .05, 0, TAU); g.fill(); }
    if (r === 12 && fx.sunny && clock - fx.sunny < 3) { const q = clock - fx.sunny; flat(); g.fillStyle = '#ffd93a'; g.beginPath(); g.arc(26, -11.6, 2.12, 0, TAU); g.fill(); g.strokeStyle = '#4a1d53'; g.lineWidth = .13; g.lineCap = 'round'; g.beginPath(); g.moveTo(24.8, -11.9); g.quadraticCurveTo(25.3, -12.4, 25.7, -11.9); g.moveTo(26.4, -11.9); g.quadraticCurveTo(26.8, -12.4, 27.2, -11.9); g.moveTo(25, -10.9); g.quadraticCurveTo(26, -10 + Math.sin(q * 12) * .1, 27, -10.9); g.stroke(); }
    if (r === 13) { if (fx.noon) { const q = clamp((clock - fx.noon) / 2, 0, 1); flat(); g.fillStyle = `rgba(255,190,110,${.0 + .16 * q})`; g.fillRect(-10, -17, 44, 16); } if (on) { const x = -8 + t * 2.7, y = 1.9 + Math.abs(Math.sin(t * 2.2)) * .7; stamp(Art.weed(), x, y, -t * 2.6); } }
    if (r === 15) { flat(); g.globalCompositeOperation = 'lighter'; for (const [x, p] of [[4, 0], [22, 2]]) { const a = Math.sin(clock * .5 + p) * .4; g.fillStyle = Art.lin(g, x, -17, x + a * 16, 0, 'rgba(255,220,250,.2)', 'rgba(255,220,250,0)'); g.beginPath(); g.moveTo(x - .3, -17); g.lineTo(x + .3, -17); g.lineTo(x + a * 18 + 2.6, 0); g.lineTo(x + a * 18 - 2.6, 0); g.fill(); } g.globalCompositeOperation = 'source-over'; if (fx.clap && clock - fx.clap < 3) { const b = Math.sin(clock * 16) > 0; flat(); Art.rr(g, 21.4, -13.4, 7, 2.2, .5); g.fillStyle = b ? '#ff5a5a' : '#7a1030'; g.fill(); Art.txt(g, 'APPLAUSE', 24.9, -12.3, 1, b ? '#fff6e0' : '#ffb0b0', { max: 5.8 }); } }
    if ((r === 16 || r === 17 || r === 18) && on) for (let i = 0; i < 2; i++) { const x = 30 - t * 2.1 - i * 2.4, y = 5.5 + Math.sin(t * 1.9 + i * 2) * 1.2 + i; const f = Math.sin(clock * 22 + i); stamp(Art.butterfly(i + r, f > .3 ? 0 : f > -.4 ? 1 : 2), x, y, Math.sin(t * 3) * .3); }
    if (r === 16 && fx.cat && clock - fx.cat < 2.6) { const q = clock - fx.cat, u = smooth(Math.min(q / .3, (2.6 - q) / .3)); g.save(); flat(); g.beginPath(); g.roundRect(-2.6, -4.2, 2.8, 2.6, .4); g.clip(); g.fillStyle = `rgba(40,16,30,${.8 * u})`; g.fillRect(-3, -4.4, 4, 3); const e = Art.catEyes(q > 1.2 && q < 1.34 ? .15 : 1, Math.sin(clock * .9)); g.globalAlpha = u; stamp(e, -1.2, 2.7, 0, 1.3); g.globalAlpha = 1; g.restore(); }
    if (r === 17 && fx.scare && clock - fx.scare < 2.4) { const q = clock - fx.scare, u = Math.sin(Math.min(1, q / 2.4) * Math.PI); flat(); g.fillStyle = '#c8954a'; g.save(); g.translate(23.6 + u * .3, -8.1 - u * 1.2); g.rotate(u * .3); g.beginPath(); for (const [a, b] of [[-1.5, 0], [1.5, 0], [.7, -.3], [.4, -1.3], [-.4, -1.3], [-.7, -.3]]) g.lineTo(a, b); g.closePath(); g.fill(); g.restore(); stamp(Art.relative(), 23.6, 8.4 + u * .35, 0, .9); }
    if (r === 18 && fx.owl && clock - fx.owl < 2.4) { const q = clock - fx.owl, u = smooth(Math.min(q / .25, (2.4 - q) / .3)); stamp(Art.relative(), -4.6, 5.1 + u * .5, Math.sin(q * 7) * .1, 1.5 * u + .01); }
    if (r === 22 && fx.thaw && clock - fx.thaw < 3.4) { const q = clock - fx.thaw, u = smooth(Math.min(q / .4, (3.4 - q) / .4)); const cold = q > 2.5 && q < 3 ? Math.sin(q * 80) * .025 : 0; act('mammoth', 29.7 + cold, 9 + u * .9, { a: Math.sin(q * 8) * .06, sx: u + .01, lift: smooth(clamp((q - .5) / .4, 0, 1)) * smooth(clamp((2.5 - q) / .4, 0, 1)) * (.62 + Math.sin(q * 9) * .1) }); if (live()) for (const at of [.95, 1.35, 1.75]) if (q >= at && fx.frost !== at && q < at + .2) { fx.frost = at; add({ k: 'puff', x: 28.75, y: 9.6, vx: rand(-1.1, -.6), vy: rand(.3, .8), r: .1, gr: .34, t: 0, life: 1.1, c: '#d8f2ff', drag: 1.4 }); } }
    if (r === 23) { fx.homes = fx.homes || {}; for (const i in fx.homes) { const [x, h] = HOMES[i], q = clock - fx.homes[i]; if (q < 2.6) stamp(Art.relative(), x, 1.2 + h * smooth(Math.min(q / .3, (2.6 - q) / .3)) + .2, Math.sin(q * 9) * .12, .9); else { flat(); g.globalAlpha = .4 + .1 * Math.sin(clock * 3 + x); stamp(Art.puff('#ffcf7a'), x, 1.2 + h * .5, 0, 3); g.globalAlpha = 1; } } }
    if (r === 21 && fx.hi && clock - fx.hi < 3) say2(fx.hi);
  }
  const say2 = () => {}, HOMES = [[-7, 3.6], [-3, 2.6], [1, 4.4], [8, 2.2], [22.6, 3.2], [26.4, 4.6], [30.6, 2.8]];
  /* a finger on the newer scenery: [room, x, y, how near, what happens] */
  const SPOTS = [
    [8, 1, 3.2, 2, () => { fx.quack = clock; Sound.go('quack'); say(-.1, 4.6, 'Quack', .7, '#ffe28a'); secret('quack'); }],
    [9, .8, 11.9, 1.7, () => { if (eggd.crate || sim.over) return; eggd.crate = 1; fx.crane = clock; fx.craneX = (sim.bots.find(b => !b.out) || { x: 15 }).x; sim.egg('crate'); Sound.go('horn'); say(fx.craneX, 9, 'Mind your heads', .8, '#ffe28a'); secret('crane'); }],
    [11, 28.2, 1.6, 2.2, () => { if (eggd.chain || sim.over || !sim.sea) return; eggd.chain = 1; sim.egg('chain'); Sound.go('plug'); cam.shake = .3; say(26, 3.6, 'Glug', .9, '#9ff0ff'); secret('chain'); }],
    [12, 26, 11.6, 2.8, () => { fx.sunny = clock; Sound.go('giggle'); secret('sunny'); }],
    [13, 13, 13, 2.4, () => { if (!fx.noon) { fx.noon = clock; Sound.go('dong'); say(13, 10.4, '12:01', 1, '#fff6e0'); secret('noon'); } }],
    [15, 24.9, 12.3, 3, () => { fx.clap = clock; Sound.go('clap'); secret('clap'); }],
    [16, -1.2, 2.9, 1.8, () => { fx.cat = clock; Sound.go('mew'); secret('catdoor'); }],
    [17, 23.6, 5.4, 2.2, () => { fx.scare = clock; Sound.go('huh'); secret('scare'); }],
    [18, -4.6, 5.4, 1.5, () => { fx.owl = clock; Sound.go('huh'); secret('hollow'); }],
    [20, 24.4, 11.4, 3, () => { if (fx.order || sim.over) return; fx.order = clock; Sound.go('doorbell'); say(24.4, 7.6, 'Forty-five minutes', .7, '#ffe28a'); }],
    [22, 29.7, 7.4, 2.4, () => { fx.thawN = (fx.thawN || 0) + 1; Sound.go('hit', 'glass', 6); if (fx.thawN >= 3) { fx.thawN = 0; fx.thaw = clock; Sound.go('toot'); secret('thaw'); } }]
  ];
  function pokeNew(x, y) {
    if (roomNow < 8 || !sim) return false; if (roomNow === 14 && giant.at !== undefined && Math.abs(x - giant.at) < 6.4 * bigness() && y > 1.4 && y < 1.2 + 10.4 * bigness()) { fx.kitty = clock; Sound.go('purr'); buzz([30, 20, 30, 20, 30]); say(giant.at - 7.4 * bigness(), 1.2 + 8 * bigness(), 'Prrrr', 1, '#ffffff'); secret('kitty'); return true; }
    if (roomNow === 21) { for (const [c, lx, ly] of [['H', -7.6, 13.4], ['I', -5.6, 13.8]]) if (Math.hypot(x - lx, y - ly) < 1.4) { Sound.go('unpin'); if (c === 'I' && fx.hiH && clock - fx.hiH < 4) { say(-6.4, 11.4, 'Hi.', 1.2, '#ffffff'); secret('hi'); } fx.hiH = c === 'H' ? clock : 0; return true; } }
    if (roomNow === 23) { const i = HOMES.findIndex(([hx, h]) => Math.abs(x - hx) < 1.4 && y > 1 && y < 1.6 + h); if (i >= 0) { fx.homes = fx.homes || {}; if (!fx.homes[i] || clock - fx.homes[i] > 2.6) { fx.homes[i] = clock; Sound.go('say', 'fluff', 'yay'); } if (Object.keys(fx.homes).length >= HOMES.length) secret('neighbors'); return true; } }
    const s = SPOTS.find(q => q[0] === roomNow && Math.hypot(x - q[1], y - q[2]) < q[3]); if (!s) return false; s[4](); return true;
  }
  /* what has been ordered does arrive */
  function deliver() { if (fx.order > 0 && clock - fx.order > 6 && sim && !sim.over && screen === 'play' && !paused) { fx.order = -1; const b = sim.bots.filter(q => !q.out).pop(); sim.egg('noodles'); Sound.go('doorbell'); say(b ? b.x : 15, 8.6, 'Extra hot!', .8, '#ffe28a'); secret('noodles', 1.4); } }

  /* ---------------- each frame ---------------- */
  let last = 0, skip = 0, meter = 0, meterN = 0;
  const live = () => screen === 'play' && !paused || screen === 'demo' || screen === 'replay';
  let touched = performance.now(), bright = false; addEventListener('pointerdown', () => { touched = performance.now(); }, true);
  /* the phone may not go dark in the middle of a throw or a story; three minutes without a touch and it may */
  function stayLit() { const on = (live() || screen === 'scene') && performance.now() - touched < 18e4; if (on === bright) return; bright = on; try { if (app) app.awake(on); } catch (e) { /* an older shell */ } }
  function frame(ts) {
    requestAnimationFrame(frame); stayLit(); if (later.length) later.shift()(); let dt = (ts - last) / 1000; last = ts; if (!(dt > 0) || dt > .25) dt = .016;
    if (!live() && screen !== 'scene') { skip ^= 1; if (skip && dt < .012) return; }
    if (screen === 'play' && !paused) { meter += dt; if (++meterN === 150) { if (meter / 150 > .0215 && maxDPR > 1.2) { maxDPR = Math.max(1.2, maxDPR - .4); layout(); } meter = meterN = 0; } }
    tickBy(Math.min(dt, .05)); try { if (screen === 'scene') paintTale(); else draw(); } catch (e) { cv.width = cv.width; console.error('a frame was skipped:', e.message); }      // one lost picture must never stop the game
  }
  /* Everybody has been thrown, and something is still creeping toward an edge. The game waits, and so does everybody watching. */
  function suspense() {
    const h = screen === 'play' && !sim.over && sim.winT < 0 && !sim.loaded && !sim.queue.length && sim.lastT && sim.t - sim.lastT > 1.5 && sim.hope && !sim.hope.dead ? sim.hope : null; if (h) { fx.tense = h; fx.calmT = clock; if (!fx.wait && !fast) { fx.wait = 1; hint((save.seen.hold || 0) < 4 ? 'Wait for it… (hold to speed it up)' : 'Wait for it…'); Sound.go('tense'); } return; }
    if (fx.tense && clock - fx.calmT > .4) fx.tense = null; if (fx.wait === 1 && (sim.over || sim.winT >= 0)) { fx.wait = 2; hint(''); }
  }
  function tickBy(dt) {
    clock += dt; ears = Math.min(5, ears + dt * 60);
    if (screen === 'scene') tellTale(dt); else if (screen === 'demo') teachBy(dt); else if (screen === 'replay' && !rep.ready) seek(10);
    if (rep && !rep.ready && screen === 'play') seek(5);
    if (live() && !(screen === 'demo' && !lesson.i) && !(screen === 'replay' && !rep.ready)) {
      if (slowT > 0) { slowT -= dt; if (slowT <= 0) slow = 1; }
      fast = screen === 'play' && hold && clock - hold.t > .3 && !aim && sim.shots && !(pinch && (pinch.on || pinch.d)) ? 3 : 0; $('fast').classList.toggle('on', !!fast);
      // Keep at most 110 ms of simulation time in reserve for a possible
      // tap. Resume from the exact physics tick that was visible at contact.
      const mine = screen === 'play' && hold && hold.ready && hold.shot === sim.last, pending = mine && clock - hold.t <= .11;
      // By then a drag or a pinch would have shown itself, so a finger that is still resting there means the power, however slow the press.
      if (mine && !pending && fingers.size === 1) { hold.ready = false; if (powerNow()) { hold.spent = true; hold.t = clock + .35; } }
      acc += (pending ? 0 : dt) * (fast ? Math.max(slow, 1) * fast : slow) * (screen === 'replay' ? rep.pace() : PACE * [.8, 1, 1.25][opt.pace]); let n = 0;
      while (acc >= STEP && n++ < 14) { if (screen === 'replay') feed(rep, fire); else if (screen === 'demo') teachStep(); else if (earlyPower) checkPower(); sim.before(); sim.step(); sim.after(); acc -= STEP; follow(); lookout(); if (sim.events.length) { const q = sim.events; sim.events = []; q.forEach(on); } }
      if (acc > STEP * 4) acc = 0;
      if (screen === 'play' && !sim.over && sim.winT < 0 && !sim.loaded && !sim.queue.length && sim.lastT && sim.t - sim.lastT > 1 && !sim.active() && (save.seen.hold || 0) < 3 && !fast && !fx.told) { fx.told = 1; save.seen.hold = (save.seen.hold || 0) + 1; hint('Press and hold to fast-forward'); }
      suspense();
      if (screen === 'play' && ended && clock - ended > .35) { ended = 0; results(sim.over === 'win'); }
      if (screen === 'replay' && ended && clock - ended > 1.1) unwatch();
    }
    const gt = paused ? 0 : dt * (screen === 'replay' ? rep.pace() * 1.2 : slow) * (fast || 1);
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += gt; if (p.t < 0) continue; if (p.t >= p.life) { parts.splice(i, 1); continue; } if (p.vx !== undefined) { p.x += p.vx * gt; p.y += p.vy * gt; if (p.gy) p.vy += p.gy * gt; if (p.drag) { const k = Math.exp(-p.drag * gt); p.vx *= k; p.vy *= k; } if (p.va) p.a += p.va * gt; const fl = p.floor || .05; if (p.gy && p.y < fl && p.vy < 0) { p.y = fl; p.vy *= -.35; p.vx *= .6; p.va *= .5; } } if (p.gr) p.r += p.gr * gt / p.life; }
    if (!aim) { const k = 900, d = 16; band.vx += (-band.x * k - band.vx * d) * dt; band.vy += (-band.y * k - band.vy * d) * dt; band.x += band.vx * dt; band.y += band.vy * dt; if (Math.abs(band.x) > 3 || Math.abs(band.y) > 3) band = { x: 0, y: 0, vx: 0, vy: 0 }; }
    for (const h of hops) { h.t -= dt; if (h.t < 0) { h.t = rand(1.6, 5); h.big = 0; } h.y = h.t < .42 ? Math.abs(Math.sin(h.t / .42 * Math.PI)) * (sim && sim.over === 'win' ? .8 : h.big ? .7 : .34) : 0; if (sim && sim.over === 'win' && h.t > .5) h.t = rand(.3, .5); }
    if (sim && live()) for (const o of sim.bots) if (o.out && Math.random() < dt * 16) { const a = rand(0, TAU); add(Math.random() < .5 ? { k: 'spark', x: o.x + rand(-.4, .4) * o.w, y: o.y + rand(0, .4) * o.h, vx: Math.cos(a) * 3, vy: Math.abs(Math.sin(a)) * 4, t: 0, life: .22, c: Art.SHELL[o.k].led, drag: 3 } : { k: 'puff', x: o.x + rand(-.3, .3) * o.w, y: o.y + o.h * .4, vx: 0, vy: 1.1, r: .12, gr: .3, t: 0, life: .7, c: '#8f869e', drag: 1 }); }
    if (screen === 'play' && !paused && sim && !sim.over) { idle = aim || fast || sim.bunnies.length ? 0 : idle + dt; if (idle > 40) { if (!fx.nap || clock - fx.nap > 1.7) { const k = Math.random() * (sim.queue.length + 1) | 0, q = k ? sim.queue[k - 1] : sim.loaded; fx.nap = clock; if (q) { add({ k: 'zed', x: (k ? 1.32 - (k - 1) * Math.min(1.02, 2.75 / Math.max(1, sim.queue.length - 1)) : SLING.x) + .3, y: k ? 1.2 : SLING.y + .6, vx: .35, vy: .75, r: .17, gr: .12, t: 0, life: 1.9, drag: .2 }); Sound.go('snore'); } } secret('nap'); } }
    if (fx.rain && clock - fx.rain < 3.2 && Math.random() < dt * 30) add({ k: 'corn', i: Math.random() * 5 | 0, x: rand(4, 22), y: 12, vx: rand(-1, 1), vy: rand(-3, 0), a: 0, va: rand(-7, 7), t: 0, life: 2.6, gy: -9, floor: .3 });
    if (fx.leak && clock - fx.leak.t < 3.4 && live()) for (let i = 0; i < 2; i++) { const a = rand(0, TAU), q = rand(2, 8), x = fx.leak.x - Math.abs(Math.cos(a)) * q, y = Math.max(.1, fx.leak.y + Math.sin(a) * q * .6); add({ k: 'spark', x, y, vx: (fx.leak.x - x) * 2.6, vy: (fx.leak.y - y) * 2.6, t: 0, life: .34, c: '#dff4ff' }); }
    if (fx.pom && !fx.pomDown && clock - fx.pom > .62) { fx.pomDown = 1; Sound.go('grand'); cam.shake = Math.max(cam.shake, .6); buzz([70, 30, 120]); dust(SLING.x, .3, 26, 7, .5); for (let i = 0; i < 14; i++) add({ k: 'star', x: SLING.x, y: SLING.y, vx: rand(-6, 6), vy: rand(-1, 7), r: rand(.1, .26), t: 0, life: rand(.5, 1.1), c: i % 2 ? '#ffe28a' : '#ffffff', drag: 2 }); hops.forEach((h, i) => { h.t = .42 + i * .05; h.big = 1; }); for (const o of sim.bots) if (!o.out) faces.set(o.id, ['eek', clock + 2.4]); say(SLING.x + 3.4, 5.6, 'The Great Pom', 1.1, '#ffe28a'); }
    wonder(dt); deliver(); steer(dt); tag(); thumb();
    if (screen === 'play' && sim) { if (Math.abs(shown - sim.score) > 1) { shown += (sim.score - shown) * (1 - Math.exp(-dt * 9)); if (Math.abs(shown - sim.score) < 6) shown = sim.score; $('pts').textContent = num(shown); dial(); } }
  }
  function follow() { if (!trail) return; const b = sim.bunnies.find(q => q.id === trail.id); if (!b || b.sling || b.touchT >= 0) return; trail.t += STEP; if (trail.t > .042) { trail.t = 0; trail.pts.push(b.x, b.y); } }
  /* The art stops at the edges of the room. The screen's horizon (base.g)
     stays fixed in pixels as the zoom changes, so compute both vertical
     limits in world coordinates at the actual scale. */
  function wideZoom() {
    const V = Art.VIEW;
    return Math.max(.56, W / (V.x1 - V.x0 - .7) / base.s, H / (V.y1 - V.y0 - .7) / base.s);
  }
  function constrain(p, airborne = false) {
    const V = Art.VIEW, edge = .35;
    p.z = clamp(p.z, airborne ? .26 : wideZoom(), 2.4);
    const s = base.s * p.z, half = W / (2 * s);
    const extra = Math.max(0, half + edge - (V.x1 - V.x0) / 2);
    p.x = clamp(p.x, V.x0 + half + edge - extra, V.x1 - half - edge + extra);
    const low = V.y0 + edge + (H - base.g) / s, high = V.y1 - edge - base.g / s;
    p.y = clamp(p.y, low - (airborne && level.pad ? 9 : 0), high + (airborne ? 32 : 0));
  }
  function holdCam(airborne = false) { constrain(cam, airborne); cam.s = base.s * cam.z; }
  /* At rest the full structure, sling and queue share one frame. Include
     displaced robots, even those that rolled past the original boundary. */
  function homeView(extra) {
    const half = W / (2 * base.s);
    let l = base.x - half, r = base.x + half, t = base.g / base.s, b = (base.g - H) / base.s;
    if (screen === 'play' && sim && !sim.over) for (const o of sim.bots) if (!o.out && !o.carried) {
      l = Math.min(l, o.x - o.w / 2 - .8); r = Math.max(r, o.x + o.w / 2 + .8);
      t = Math.max(t, o.y + o.h / 2 + .95); b = Math.min(b, o.y - o.h / 2 - .6);
    }
    if (extra) {
      l = Math.min(l, extra.x - 1.5); r = Math.max(r, extra.x + 1.5);
      t = Math.max(t, extra.y + 2.1 + clamp(extra.vy * .14, 0, 2)); b = Math.min(b, extra.y - 1.25);
    }
    const s = Math.min(base.s, W / (r - l), H / (t - b));
    return { x: (l + r) / 2, y: clamp(0, t - base.g / s, b + (H - base.g) / s), z: s / base.s };
  }
  function loading() {
    loadT = clock; stay = { t: -9, from: { x: cam.x, y: cam.y, z: cam.z } };
    if (!fingers.size) view = null; else if (view) view.returning = true;
  }
  /* Track the latest shot, never a bunny from an earlier turn. Shimmer's
     spray travels as a group. Let the camera lead a climb and leave room
     for the structure ahead, without a hard cut at the top of the arc. */
  function shotSubject() {
    const q = sim.last;
    if (!q) return null;
    if (q.k === 'glint') {
      const group = sim.bunnies.filter(b => b.k === 'glint' && b.born === q.born && !b.dead && !b.inside);
      if (!group.length) return null;
      const mid = k => group.reduce((s, b) => s + b[k], 0) / group.length;
      return { x: mid('x'), y: mid('y'), vx: mid('vx'), vy: mid('vy'), top: Math.max(...group.map(b => b.y)), touchT: group.some(b => b.touchT < 0) ? -1 : 0 };
    }
    return q.dead || q.inside || q.k === 'tuft' ? null : q;
  }
  const maxNear = o => (base.g - H * .14) / Math.max(1, o.y + 1.8) / base.s;
  function steer(dt) {
    if (!level || !sim || screen === 'scene' || screen === 'play' && paused) return;
    if (view && !fingers.size && (clock > view.t || sim.winT >= 0 || sim.over)) view = null;
    if ($('bFrame').hidden !== !view) $('bFrame').hidden = !view;
    const replay = screen === 'replay', playing = screen === 'play' || replay || screen === 'demo';
    const b = playing && !sim.over && sim.winT < 0 ? shotSubject() : null;
    const flying = b && b.touchT < 0, waiting = !!sim.loaded && !replay;
    const home = homeView(flying && (waiting || calm) ? b : null);
    let x = home.x, y = home.y, z = home.z, k = 7.5, subject = null;
    if (intro > 0) {
      intro = Math.max(0, intro - dt);
      if (intro > .87) { x = cam.x; y = cam.y; z = cam.z; } else k = 6.8;
    } else if (view) {
      ({ x, y, z } = view); k = view.slow ? 7 : Infinity;
    } else if (aim && aim.id !== 'keys') {
      x = cam.x; y = cam.y; z = cam.z; k = Infinity;
    } else if (!calm && !aim && playing && !sim.over && sim.winT >= 0 && focus) {
      z = 1.25; x = lerp(focus.x, base.x, .28); y = Math.max(0, focus.y - (base.g - H * .53) / (base.s * z)); k = 3.5;
    } else if (waiting && stay.from && clock - loadT <= .36) {
      // Finish the camera move as the new bunny reaches the pouch. Keep the
      // entire field visible if the previous one is still in orbit.
      const f = calm ? 1 : smooth((clock - loadT) / .36), p = stay.from;
      x = lerp(p.x, x, f); y = lerp(p.y, y, f); z = lerp(p.z, z, f); k = Infinity;
    } else if (!waiting && !calm && !aim && playing && !sim.over) {
      if (b && !b.sling && (flying || b.teeter || Math.hypot(b.vx, b.vy) > .7 || b.stuck)) {
        const lead = clamp(b.vx * .2, -3.3, 3.3), high = (b.top || b.y) + clamp(b.vy * .18, 0, 2.5) + 1.2;
        const maxZoom = replay ? 1.44 : b.teeter ? 1.34 : flying ? 1.17 : 1.22;
        z = clamp((base.g - H * .105) / Math.max(1, high) / base.s, Math.max(.85, wideZoom()), maxZoom);
        const s = base.s * z, reach = W / s * .18;
        x = lerp(home.x, b.x + lead, replay ? .84 : .68);
        x = clamp(x, home.x - reach, home.x + reach);
        y = Math.max(0, high - (base.g - H * .15) / s);
        if (level.pad && b.y < 0) y = Math.min(0, b.y + (H * .75 - base.g) / s);
        k = fast ? 12 : 6.6; subject = b; stay = { x, y, z, t: clock + .65 };
      } else if (clock < stay.t && stay.z) {
        ({ x, y, z } = stay); k = 4;
      } else if (fx.tense && !fx.tense.dead) { const h = fx.tense; z = Math.min(1.24, maxNear(h)); x = lerp(home.x, h.x, .62); y = Math.max(0, h.y + 1.6 - (base.g - H * .2) / (base.s * z)); k = 1.7; }      // everybody leans in
      else if (replay && focus) { x = focus.x; y = Math.max(0, focus.y - 3); z = 1.26; k = 3; }
    }
    const f = k === Infinity ? 1 : 1 - Math.exp(-dt * k);
    cam.x += (x - cam.x) * f; cam.y += (y - cam.y) * f; cam.z += (z - cam.z) * f;
    if (calm && flying && !aim && !view) {
      // Backward portals can cross the whole field in one tick. Reframe
      // once on exit rather than sweeping the camera across the room.
      const [sx, sy] = toScreen(b.x, b.y);
      if (sx < 0 || sx > W || sy < 0 || sy > H) { cam.x = home.x; cam.y = home.y; cam.z = home.z; }
    }
    if (subject) {
      // A portal, a tap or fast-forward can move farther than the easing
      // catches up in one frame. Keep the action inside the safe area.
      const s = base.s * cam.z, sy = (base.g - (subject.y - cam.y) * s) / H;
      const hud = replay ? 0 : smooth((.46 - sy) / .17);
      cam.x = clamp(cam.x, subject.x - W * (.32 - .16 * hud) / s, subject.x + W * (.39 - .15 * hud) / s);
      cam.y = clamp(cam.y, subject.y - (base.g - H * (roomNow ? .15 : .215)) / s, subject.y + (H * .88 - base.g) / s);
    }
    const easingBack = cam.z < wideZoom() - .001 || cam.y + base.g / (base.s * cam.z) > Art.VIEW.y1;
    holdCam(!view && (subject || flying || clock - loadT < .36 || easingBack));
    cam.shake = aim ? 0 : Math.max(0, cam.shake - dt * .75);
  }
  const look = (x, y) => {
    const z = Math.max(1.2, cam.z);
    view = { x, y: y - (base.g - H * .54) / (base.s * z), z, t: clock + 3.5, slow: 1 }; constrain(view);
  };
  /* robots still going but out of the picture: a face at the edge says where, and a tap takes you there */
  let lost = [];
  function strays() {
    lost = []; if (screen !== 'play' || !sim || sim.over || sim.winT >= 0 || intro > 0 || aim || !sim.loaded) { fx.gone = null; return; } const m = Math.max(26, H * .075);
    if (!fx.looked && opt.tips && (save.seen.look || 0) < 2 && sim.loaded && !aim && !sim.bunnies.length && homeView().z < .97) { fx.looked = 1; save.seen.look = (save.seen.look || 0) + 1; keep(); hint('Drag to look around. Pinch to zoom.'); }      // the first time a robot rolls away
    for (const o of sim.bots) { if (o.out || o.carried) continue; const [x, y] = toScreen(o.x, o.y), side = x < -o.w * .2 * cam.s ? -1 : x > W + o.w * .2 * cam.s ? 1 : 0; if (!side) { o.awayT = 0; continue; } o.awayT = o.awayT || clock; if (clock - o.awayT < .35) continue; lost.push({ o, side, x: o.x, y: o.y, sx: side < 0 ? m * 1.45 : W - m * 1.45, sy: clamp(y, H * .3, H * .8) }); }
    lost.forEach((q, i) => { for (let j = 0; j < i; j++) if (lost[j].side === q.side && Math.abs(lost[j].sy - q.sy) < m * 1.7) q.sy = lost[j].sy - m * 1.8; });
    for (const q of lost) { const r = m * .78, n = Math.sin(clock * 5) * 3 * q.side; g.setTransform(DPR, 0, 0, DPR, DPR * (q.sx + n), DPR * q.sy); g.globalAlpha = Math.min(1, (clock - q.o.awayT - .35) * 5); g.fillStyle = 'rgba(40,10,36,.35)'; g.beginPath(); g.arc(0, 3, r + 2, 0, TAU); g.fill(); g.fillStyle = '#fff6e2'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.moveTo(q.side * r * 1.62, 0); g.lineTo(q.side * r * .82, -r * .56); g.lineTo(q.side * r * .82, r * .56); g.closePath(); g.fill(); g.strokeStyle = '#e8503d'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, r * .86, 0, TAU); g.stroke(); const s = Art.robot(q.o.k, 'smug', q.o.w, q.o.h), z = r * 1.36 / Math.max(s.w, s.h); g.drawImage(s.c, -s.w * z / 2, -s.h * z / 2, s.w * z, s.h * z); g.globalAlpha = 1; }
  }
  const jolted = () => calm ? 0 : cam.shake * opt.shake / 2;


  /* ---------------- odd things in the background ---------------- */
  let odd = { t: 6, on: null };
  function wonder(dt) {
    if (calm || screen === 'map' || screen === 'camps') return;
    if (!odd.on) { if (clock > odd.t) { odd.on = clock; odd.x = rand(.3, .8); fx.pets = 0; if (roomNow === 2 && screen === 'play') Sound.go('toot'); } return; }
    const len = roomNow > 7 ? 16 : roomNow > 3 ? 14 : [5.4, 15, 13, 7][roomNow]; if (clock - odd.on > len) { odd.on = null; odd.t = clock + rand(13, 26); }
    if (roomNow === 3 && Math.random() < dt * 1.2) add({ k: 'suds', x: rand(0, 21), y: rand(0, 3), vx: rand(-.3, .3), vy: rand(.5, 1.1), r: rand(.09, .24), t: 0, life: rand(3, 5) });
  }
  const antAt = i => 25 - (clock - odd.on - i * .34) * 2.35;
  function drawOdd() {                                                 // behind everything, so easy to miss
    if (roomNow === 3 && Art.SPIN) spin(Art.SPIN, null, fx.dryer && clock - fx.dryer < 1.5 ? 3.4 : 1);
    if (roomNow === 2 && screen !== 'scene') { const lit = !(eggd.dark && fx.dark), a = Math.sin(clock * .8) * .03 + (fx.dark ? Math.sin((clock - fx.dark) * 7) * .5 * Math.exp(-(clock - fx.dark) * 1.1) : 0); flat(); g.strokeStyle = '#2b2440'; g.lineWidth = .05; g.beginPath(); g.moveTo(BULB[0], -18); g.lineTo(BULB[0], -BULB[1] - .6); g.stroke(); if (lit) { g.globalAlpha = .5 + .05 * Math.sin(clock * 13); stamp(Art.puff('#ffdf8a'), BULB[0], BULB[1] - .3, 0, 3.4); g.globalAlpha = 1; } stamp(Art.bulb(lit ? 1 : 0), BULB[0] + a * .6, BULB[1], a); }
    if (roomNow === 1 && fx.oven && clock - fx.oven < 6) { const t = clock - fx.oven, up = smooth(Math.min(t / .5, (6 - t) / .5)); g.save(); flat(); g.beginPath(); g.roundRect(OVEN[0], -OVEN[3], OVEN[1] - OVEN[0], OVEN[3] - OVEN[2], .3); g.clip(); g.fillStyle = `rgba(255,190,90,${.62 * up})`; g.fillRect(OVEN[0], -OVEN[3], 9, 4); stamp(Art.ginger(), 9.3, OVEN[2] - 1.2 + up * 2.35 + Math.abs(Math.sin(t * 6)) * .07 * up, Math.sin(t * 6) * .14); g.restore(); }
    if (roomNow > 7) { newOdd(); return; }
    if (space() && odd.on) { const [x, y] = starTrain(), w = fx.wave && clock - fx.wave < 3 ? clock - fx.wave : -1; for (let i = 0; i < 3; i++) { const X = x + i * 1.35, Y = y + Math.sin(clock * 2 - i * .5) * .12; if (X > -9 && X < 33) stamp(Art.train(i), X, Y, Math.cos(clock * 2 - i * .5) * .06, .84, .84); } if (w >= 0) act('puppet', x - .3, y + .95 + Math.min(.35, w), { a: Math.sin(w * 9) * .2, sx: .52, nod: Math.sin(w * 9 - .9) * .16 }); if (Math.random() < .25) add({ k: 'star', x: x - .2, y: y + .7, vx: .5, vy: .7, r: rand(.08, .18), t: 0, life: 1.1, c: '#ffe28a', drag: 1 }); return; }
    if (!odd.on) return; const t = clock - odd.on;
    if (roomNow === 1) { for (let i = 0; i < 9; i++) { const x = antAt(i), y = 1.08, s = Math.sin(clock * 17 + i) * .02; if (x < -6 || x > 26) continue; stamp(Art.ant(Math.floor(clock * 14 + i) % 2), x, y + .07 + s * .5, 0, -.72, .72); if (i === 4) { flat(); g.fillStyle = '#f0c478'; g.beginPath(); g.roundRect(x - .24, -y - .34, .48, .2, .04); g.fill(); g.fillStyle = '#b9803a'; for (const q of [-.12, 0, .12]) g.fillRect(x + q - .012, -y - .27, .03, .03); } } }
    else if (roomNow === 2) { const x = -7 + t * 2.75; for (let i = 0; i < 3; i++) { const s = Art.train(i), X = x - i * 1.6; if (X < -9 || X > 33) continue; stamp(s, X, 1.42 + Math.abs(Math.sin(clock * 9 + i)) * .02, 0, -1, 1); } if (Math.random() < .12 && x < 28) add({ k: 'puff', x: x + .5, y: 2.1, vx: -.4, vy: .8, r: .1, gr: .34, t: 0, life: 1.1, c: '#d8d2ee' }); }
  }
  function lidOf(t, len) { const q = Math.min(t, len - t); return q < .12 ? .15 : q < .24 ? .5 : (t > 1.5 && t < 1.62) || (t > 2.9 && t < 3) ? .15 : 1; }
  /* what is going round in the dryer */
  function spin(D, who, boost = 1) {
    g.save(); flat(); g.beginPath(); g.arc(D.x, -D.y, D.r * .985, 0, TAU); g.clip(); const w = clock * 2.6 * boost;
    [['#e8788f', .82, 0], ['#f5d27a', .7, 1.5], ['#7cc4a6', .62, 2.9], ['#f3ecff', .74, 4.2], ['#7d92e0', .6, 5.3]].forEach(([c, r, p], i) => { const a = w + p, q = 1.5 + .35 * Math.sin(a * 2 + i), x = D.x + Math.cos(a) * q, y = -D.y + Math.sin(a) * q * .92; g.fillStyle = c; g.save(); g.translate(x, y); g.rotate(a * 1.7); g.beginPath(); g.ellipse(0, 0, r, r * .58, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(30,20,80,.2)'; g.beginPath(); g.ellipse(r * .2, r * .16, r * .6, r * .22, .4, 0, TAU); g.fill(); g.restore(); });
    g.restore(); if (who) who(D.x + Math.cos(w + .8) * 1.12, D.y - Math.sin(w + .8) * 1.08, -w * 1.2);
    else if (odd.on) { const a = clock * 1.1, t = clock - odd.on, L = lidOf(t, 7), x = D.x + Math.cos(a) * .9, y = D.y + Math.sin(a) * .7; if (L > .4) for (const s of [-1, 1]) { flat(); g.fillStyle = '#fffbe8'; g.beginPath(); g.ellipse(x + s * .26, -y, .17, .22 * L, 0, 0, TAU); g.fill(); g.fillStyle = '#1b1a42'; g.beginPath(); g.arc(x + s * .26 + .04, -y, .09 * L, 0, TAU); g.fill(); } }
    flat(); g.fillStyle = 'rgba(255,255,255,.13)'; g.beginPath(); g.ellipse(D.x - .95, -D.y - 1.05, .5, 1.15, .7, 0, TAU); g.fill();
  }

  /* ---------------- drawing ---------------- */
  let ox = 0, oy = 0, S = 30, K = 30;
  function stamp(sp, x, y, a = 0, sx = 1, sy = sx) { const c = Math.cos(a), n = Math.sin(a); g.setTransform(K * c * sx, -K * n * sx, K * n * sy, K * c * sy, DPR * (ox + x * S), DPR * (oy - y * S)); g.drawImage(sp.c, -sp.w / 2, -sp.h / 2, sp.w, sp.h); }
  const flat = () => g.setTransform(K, 0, 0, K, DPR * ox, DPR * oy);   // world units, y down
  /* somebody made of moving parts: see cameos.js */
  const act = (who, x, y, o = {}) => Art.act(g, flat, who, x, y, { t: clock, ...o });
  const UP = [0, 1];
  const bit = k => k === 'glint' || k === 'tuft';
  /* Lights out: the picture goes dark, and the bunnies and the stars on the ceiling do not. On the far side it is dark already, so there it is a new sky and a tail behind every bunny. */
  /* what the place shows left behind: pompoms on a string, and a constellation on the wall */
  function decor() {
    if (!save.deco || !looking() || mode === 'daily') return; const n = 100 + roomNow * 4, on = k => save.story[n + k], t = calm ? 0 : clock; if (on(0) || on(2)) { const sp = Art.garland(!!on(2)); for (let k = -1; k < 3; k++) stamp(sp, -1.6 + k * 13, 8.5 + Math.sin(t * .8 + k) * .05); }
    if (on(1) || on(3)) { const x = 6.6, y = 6.2 + Math.sin(t * .7) * .1, a = Math.sin(t * .5) * .04, z = .52; stamp(Art.sign(roomNow, !!on(3)), x, y, a, z); if (on(3)) { flat(); g.save(); g.translate(x, -y); g.rotate(-a); Art.figure(g, roomNow, 2.6 * z, { join: 0, bare: 1, eyes: 1, t: clock, look: aim ? .8 : Math.sin(t * .6), alpha: .9 }); g.restore(); } }
  }
  let glow = 0; const looking = () => screen === 'play' || screen === 'replay' || screen === 'demo', darkNow = () => looking() && !space() && campNow() !== 3 && lookOn(campNow()) ? 1 : 0, skyNow = () => looking() && space() && lookOn(1) ? 1 : 0, filmNow = () => looking() && campNow() === 3 && lookOn(3);
  const NIGHT = [[163, 153, 70], 0, [190, 130, 62], 0, [158, 150, 84], [176, 168, 96]];      // how much of each color goes
  function nightfall(q) { if (q <= 0) return; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; const [a, b, c] = NIGHT[campNow()] || NIGHT[0]; g.fillStyle = `rgb(${Math.round(255 - a * q)},${Math.round(255 - b * q)},${Math.round(255 - c * q)})`; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over'; }
  const shine = (c, x, y, z, al) => { g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; stamp(Art.puff(c), x, y, 0, z); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  /* glow-in-the-dark stars, stuck up wherever nothing is in front of them */
  function ceiling(q) {
    const tall = sim ? sim.items.concat(sim.bots).filter(o => o.y + Math.max(o.w, o.h) / 2 > 4.4) : [];
    for (const [i, s] of Art.CEILING.entries()) { if (tall.some(o => Math.abs(o.x - s.x) < o.w / 2 + .5 && Math.abs(o.y - s.y) < o.h / 2 + .5)) continue; const t = .72 + .28 * Math.sin(clock * (.7 + i % 5 * .13) + i * 2.1); shine('#a8ffb0', s.x, s.y, s.z * 3.2, .34 * q * t); g.globalAlpha = q * (.62 + .38 * t); stamp(Art.stickon(s.k), s.x, s.y, s.a, s.z); g.globalAlpha = 1; }
  }
  function treasure() { if (sim.sock && !sim.sock.got && !save.socks[level.id] && screen !== 'replay' && mode === 'one') { const s = sim.sock, y = s.y + Math.sin(clock * 2) * .07; g.globalAlpha = .5 + .2 * Math.sin(clock * 3); stamp(Art.puff('#ffe9a0'), s.x, y, 0, 1.9); g.globalAlpha = 1; stamp(findArt(DEFS[li] || level), s.x, y, Math.sin(clock * 1.6) * .16, .82); } }
  const findArt = d => { const c = CAMPS[camp(d)].thing; return c === 'sock' ? Art.sock() : c === 'remote' ? Art.remote() : Art.find(c, letterOf(d.id)); };
  /* everything that still gives off light once the lamps are out */
  function embers(q) {
    if (campNow() === 0) ceiling(q); else nightlife(q); treasure(); for (const o of sim.bots) { const [r, x, y] = [Math.max(o.w, o.h), o.x, o.y]; if (o.out && Math.sin(clock * 40) > 0) continue; shine(Art.SHELL[o.k].led, x, y + o.h * .06, r * 1.5, .5 * q); }
    for (const o of sim.items) if (o.k === 'dock' || o.k === 'satellite') shine('#c9ff6a', o.x, o.y, 2.4, .5 * q); else if (o.k === 'candle' && !fx.wish) shine('#ffc04a', o.x, o.y + o.h / 2, 3, .55 * q);
  }
  /* a comet's tail behind whoever is flying */
  function comet(T) { const P = T.pts, n = Math.min(26, P.length / 2 | 0), c = Art.NEON[T.k]; if (n < 3 || T !== trail || !T.b || T.b.dead || T.b.touchT >= 0) return; flat(); g.lineCap = 'round'; g.globalCompositeOperation = 'lighter'; const at = i => i === n ? [T.b.x, T.b.y] : [P[P.length - 2 * (n - i)], P[P.length - 2 * (n - i) + 1]]; for (const [col, wide] of [[c, 1.5], ['#ffffff', .5]]) { g.strokeStyle = col; for (let i = 0; i < n; i++) { const [x0, y0] = at(i), [x1, y1] = at(i + 1); if (x0 !== x0 || x1 !== x1) continue; const q = (i + 1) / n; g.globalAlpha = q * q * .34; g.lineWidth = T.b.r * wide * q; g.beginPath(); g.moveTo(x0, -y0); g.lineTo(x1, -y1); g.stroke(); } } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; if (Math.random() < .5) add({ k: 'star', x: T.b.x + rand(-.3, .3), y: T.b.y + rand(-.3, .3), vx: rand(-.6, .6), vy: rand(-.6, .6), r: rand(.05, .14), t: 0, life: rand(.4, .9), c: Math.random() < .5 ? '#ffffff' : c }); }
  function bunny(k, x, y, a, mood, o = {}) {
    const r = BUNNY[k].r, c = Math.cos(a), n = Math.sin(a), q = o.size || 1, vx = o.vx || 0, vy = o.vy || 0, lx = vx * c + vy * n, ly = -vx * n + vy * c, sq = o.sq || 1, up = o.up || UP, lift = Art.ride(k, a - Math.atan2(-up[0], up[1])) * r * q * (o.land === undefined ? 1 : o.land); x += up[0] * lift; y += up[1] * lift; if (glow) shine(Art.NEON[k], x, y, r * q * 5.6, .55 * glow);      // a brick tumbles, a ball rolls
    const ears = f0 => { for (const [ex, ey, er, side, front] of Art.EARS[k] || []) { if (!!front !== f0) continue; const f = clamp(-lx * .045, -1.1, 1.1) * (front ? -1 : 1) + clamp(ly * .035, -.5, .9) * side + Math.sin(clock * 2.3 + x + side) * .03; const wx = ex * q, wy = -ey * q * sq; stamp(Art.ear(k, side), x + wx * c - wy * n, y + wx * n + wy * c, a - er - f, q); } };
    const lit = f => { if (!glow) return; g.globalCompositeOperation = 'lighter'; g.globalAlpha = .4 * glow; f(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
    ears(false); lit(() => ears(false)); stamp(Art.body(k, r), x, y, a, q * (2 - sq), q * sq); lit(() => stamp(Art.body(k, r), x, y, a, q * (2 - sq), q * sq)); if (!bit(k)) stamp(Art.face(k, r, mood), x, y, a, q * (2 - sq), q * sq); ears(true);
    if (!bit(k) && !o.bare) {
      const w = save.wear[k === 'echo' ? 'rerun' : k] || (late() && screen !== 'scene' && k !== 'pom' ? 'night' : ''), glass = (space() && !o.free || o.helm) && k !== 'echo', u = Math.min(1.5, r / .43), d = ((glass ? Art.OVER : Art.TOP)[k] * r + .3 * u) * q * sq; if (glass) stamp(Art.helmet(k), x, y, a, q); if (w) stamp(Art.hat(w), x - n * d + c * .02, y + c * d, a - .06, u * q); }
    if (k === 'tacky' && (mood === 'calm' || o.chew)) { const p = (clock * .3 + (o.i || 0) * .37) % 1, z = p > .5 && p < .94 ? (p - .5) / .44 : 0; if (z) { const u = (.1 + z * .13) * q, v = -.045 * q; stamp(Art.bubble(), x + u * c - v * n, y + u * n + v * c, 0, z * .46 * q); } }
  }
  const wink = s => ((clock * .31 + s * .37) % 1) < .035;
  const BANDS = [['#8f2736', .05, 1], ['#ee5a47', 0, 1], ['#ff9c82', 0, .32]];
  function strap(x, y, r, side) {                                      // the hair tie, from a fork tine to behind the bunny
    const d = Math.hypot(x, y), t = Math.min(1, d / .5), ux = lerp(-.35, d > .05 ? x / d : 0, t), uy = lerp(-.8, d > .05 ? y / d : 0, t), bx = SLING.x + x + ux * r * .8, by = SLING.y + y + uy * r * .8, tx = SLING.x + side * .46, ty = SLING.y + .42, w = .19 - Math.min(.075, d * .032);
    flat(); g.lineCap = 'round'; for (const [c, more, k] of BANDS) { g.strokeStyle = c; g.lineWidth = w * k + more; if (k < 1) g.setLineDash([.07, .07]); g.beginPath(); g.moveTo(tx, -ty); g.quadraticCurveTo((tx + bx) / 2, -((ty + by) / 2 - .12 * (1 - t)), bx, -by); g.stroke(); g.setLineDash([]); }
  }
  function loop(x, y, r) {                                             // the part of it that hugs her back
    const d = Math.hypot(x, y); if (d < .3) return;                    // at rest it is out of sight behind her
    const t = Math.min(1, (d - .3) / .5), a = Math.atan2(-y / d, x / d), w = (.19 - Math.min(.06, d * .026)) * t;
    flat(); g.lineCap = 'round'; for (const [c, more, k] of BANDS) { g.strokeStyle = c; g.lineWidth = w * k + more; if (k < 1) g.setLineDash([.07, .07]); g.beginPath(); g.arc(SLING.x + x, -(SLING.y + y), r * .97, a - .62 * t, a + .62 * t); g.stroke(); g.setLineDash([]); }
  }
  const shade2 = (x, y, w) => { if (y > 5 || level && level.pad) return; g.globalAlpha = clamp(1 - y / 4.5, 0, 1) * .9; stamp(Art.shadow(), x + y * .12, -.02, 0, (w + .5) / 2 * (1 + y * .08), .8); g.globalAlpha = 1; };
  function setView() {
    S = cam.s; K = DPR * S; const j = jolted();
    ox = W / 2 - cam.x * S + Math.sin(clock * 71) * j * S * .5;
    oy = base.g + cam.y * S + Math.cos(clock * 59) * j * S * .5;
    const V = Art.VIEW, w = V.x1 - V.x0; flat();
    // Very high orbits need extra space around the room so that the sling
    // can return on time while the bunny is still visible.
    if (ox / S > -V.x0 || (W - ox) / S > V.x1) {
      g.fillStyle = '#1a0e31'; g.fillRect(-ox / S - 1, -oy / S - 1, W / S + 2, H / S + 2);
      for (const left of [true, false]) {
        const edge = left ? V.x0 : V.x1, x = left ? edge - 4 : edge;
        g.drawImage(room, left ? 0 : room.width - 1, 0, 1, room.height, x, -V.y1, 4, V.y1 - V.y0);
        const fade = g.createLinearGradient(edge, 0, left ? edge - 4 : edge + 4, 0);
        fade.addColorStop(0, 'rgba(26,14,49,0)'); fade.addColorStop(1, '#1a0e31');
        g.fillStyle = fade; g.fillRect(x, -V.y1, 4, V.y1 - V.y0);
      }
    }
    // Orbits can dip below the picture. Fade the border into deep space
    // instead of exposing stale pixels from the previous frame.
    for (const top of [true, false]) {
      const depth = top ? oy / S - V.y1 : (H - oy) / S + V.y0;
      if (depth <= 0) continue;
      const edge = top ? -V.y1 : -V.y0, y = top ? edge - depth - .1 : edge - .1;
      g.drawImage(room, 0, top ? 0 : room.height - 1, room.width, 1, V.x0, y, w, depth + .2);
      const fade = g.createLinearGradient(0, edge, 0, edge + (top ? -5 : 5));
      fade.addColorStop(0, 'rgba(26,14,49,0)'); fade.addColorStop(1, '#1a0e31');
      g.fillStyle = fade; g.fillRect(V.x0, y, w, depth + .2);
    }
    g.drawImage(room, V.x0, -V.y1, w, V.y1 - V.y0);
  }
  /* a robot, with whatever its kind needs drawn over it */
  function bot(k, x, y, a, face, alive = true, o = null) {
    if (k === 'saucer' && alive) { const c = Math.cos(a), n = Math.sin(a), d = -1.1, q = .4 + .12 * Math.sin(clock * 7); g.globalAlpha = q; stamp(Art.beam(), x - n * (d - .35), y + c * (d - .35), a, 1, 1 + .06 * Math.sin(clock * 5)); g.globalAlpha = 1; }
    const b = BOT[k], look = k === 'scrap' && o && !(o.coat > 0) ? 'scrapbare' : k; if (k === 'hover' && alive) { const c = Math.cos(a), n = Math.sin(a), d = -.52; g.globalAlpha = .5 + .12 * Math.sin(clock * 30); stamp(Art.puff('#ffc46a'), x - n * d, y + c * d, 0, 1.3, .8); g.globalAlpha = 1; stamp(Art.flames(Math.floor(clock * 14)), x - n * d, y + c * d, a, 1, .94 + .1 * Math.sin(clock * 41)); }
    const fat = k === 'bigvac' && alive ? 1 + Math.sin(clock * 5) * .008 + (fx.gulp ? .05 * Math.exp(-(clock - fx.gulp) * 5) * Math.cos((clock - fx.gulp) * 24) : 0) : 1; stamp(Art.robot(look, face, b.w, b.h), x, y, a, fat, 2 - fat);
    if (k === 'fan') { const hx = x - Math.sin(a) * .17, hy = y + Math.cos(a) * .17; stamp(Art.blades(), hx, hy, alive ? -clock * 19 : -clock * 3); stamp(Art.grill(), hx, hy, a); }
  }
  /* what the ones in charge wear: where it sits on the head, how big */
  const HEAD = { upright: [0, 1.7, 1.12], wetvac: [.28, 1.69, 1.2] }, headOf = k => LID[level.id] === 'scarf' ? [0, -.56, .86] : HEAD[k] || [0, BOT[k].h / 2, 1];
  function topper(k, x, y, a) { const [u, v, z] = headOf(k), t = Math.sin(clock * 2.1) * .02, c = Math.cos(a), n = Math.sin(a); stamp(Art.lid(LID[level.id]), x + u * c - v * n, y + u * n + v * c, a + t, z); }
  /* everything rushing into the big one's mouth */
  function suckin(o) {
    if (sim.t < o.clogT) return; const [mx, my] = sim.mouth(o); flat(); g.lineCap = 'round';
    for (let i = 0; i < 13; i++) { const p = (clock * (.85 + i % 3 * .22) + i * .137) % 1, q = 1 - p, x = mx - q * 7, y = my + ((i * .37) % 1 - .5) * (.9 + q * 6.5) + Math.sin(clock * 4 + i) * .08 * q, e = Math.max(0, q - .11), x2 = mx - e * 7, y2 = my + ((i * .37) % 1 - .5) * (.9 + e * 6.5); g.globalAlpha = Math.sin(p * Math.PI) * .6; g.strokeStyle = '#d9c8ff'; g.lineWidth = .05; g.beginPath(); g.moveTo(x, -Math.max(.05, y)); g.lineTo(x2, -Math.max(.05, y2)); g.stroke(); } g.globalAlpha = 1;
  }
  /* the ground itself, where it is not a floor: a ledge, little round worlds, socks */
  function places() {
    if (level.pad) stamp(Art.ledge(), -.5, -1.3); if (level.drain) plughole(); if (level.globe) { const G = level.globe; stamp(Art.snowglobe(G), G.x, G.y); snow(G, 0, 46); }
    (level.planets || []).forEach((p, i) => { flat(); g.save(); g.setLineDash([.12, .42]); g.lineCap = 'round'; g.lineWidth = .06; g.strokeStyle = 'rgba(255,236,210,.42)'; g.lineDashOffset = -clock * .5; g.beginPath(); g.arc(p.x, -p.y, p.reach, 0, TAU); g.stroke(); g.restore(); g.globalAlpha = .35; stamp(Art.puff(p.style === 'yarn' ? '#ffd0e0' : '#c8e4ff'), p.x, p.y, 0, p.r * 3); g.globalAlpha = 1; stamp(Art.globe(p, i), p.x, p.y, p.style === 'yarn' ? 0 : Math.sin(clock * .1 + i) * .04); });
    for (const T of level.tunnels || []) for (const m of [T.a, T.b]) { const c = Math.cos(m[2]), n = Math.sin(m[2]), near = sim.bunnies.some(b => Math.hypot(b.x - m[0], b.y - m[1]) < 2.4), q = 1 + Math.sin(clock * 3 + m[0]) * .015 + (near ? .07 : 0); if (c < -.5) stamp(Art.mouth(T.hue || 0), m[0] + .46, m[1], 0, -q, q); else stamp(Art.mouth(T.hue || 0), m[0] - c * .46, m[1] - n * .46, m[2], q); }
  }
  /* what a tap would do this very moment */
  function foresee() {
    ring = null; if (!sim || sim.over || screen === 'replay' || lesson && !lesson.d.tap || save.diff === 2 || !opt.tips && screen === 'play') return; const b = sim.active(); if (!b || paused) return; const al = clamp((sim.t - b.born - .08) / .14, 0, 1) * .92, v = sim.preview(b); if (!v || al <= 0) return; ring = v; const hot = v.bot || v.bots && v.bots.length, col = hot ? '#d9ff7a' : '#fffaf0';
    flat(); g.globalAlpha = al; g.lineCap = 'round'; const mark = (x, y) => { const q = .3 + .05 * Math.sin(clock * 11); for (const [c, w] of [['rgba(60,20,54,.6)', .13], [col, .07]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, -y, q, q * .55, 0, 0, TAU); g.stroke(); } };
    if (v.kind === 'path') { const P = v.pts; let d = 0; for (let i = 2; i < P.length - 2; i += 2) { d += Math.hypot(P[i] - P[i - 2], P[i + 1] - P[i - 1]); if (d < .42) continue; d = 0; g.fillStyle = 'rgba(60,20,54,.5)'; g.beginPath(); g.arc(P[i], -P[i + 1] + .02, .085, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(P[i], -P[i + 1], .06, 0, TAU); g.fill(); } if (P.length > 6) mark(P[P.length - 2], P[P.length - 1]); }
    else if (v.kind === 'line') { const [x, y, x2, y2] = v.pts; for (const [c, w] of [['rgba(60,20,54,.5)', .12], [col, .065]]) { g.strokeStyle = c; g.lineWidth = w; g.setLineDash([.16, .22]); g.lineDashOffset = -clock * 2.4; g.beginPath(); g.moveTo(x, -y); g.lineTo(x2, -y2); g.stroke(); } g.setLineDash([]); mark(x2, y2); }
    else if (v.kind === 'ring') { g.globalAlpha = al * .16; g.fillStyle = col; g.beginPath(); g.arc(v.x, -v.y, v.r, 0, TAU); g.fill(); g.globalAlpha = al; g.setLineDash([.24, .26]); g.lineDashOffset = -clock * 1.6; for (const [c, w] of [['rgba(60,20,54,.45)', .12], [col, .06]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(v.x, -v.y, v.r, 0, TAU); g.stroke(); } g.setLineDash([]); }
    else if (v.kind === 'jet') { const c = Math.cos(v.a), n = Math.sin(v.a); for (let i = 0; i < 9; i++) { const q = .8 + i * .62 + (clock * 2.4 % .62), w = .08 + q * .05; if (q > v.len) continue; g.globalAlpha = al * (1 - q / (v.len * 1.15)); g.fillStyle = hot ? '#d9ff7a' : '#c8f0ff'; for (const o of [-1, 0, 1]) { g.beginPath(); g.arc(v.x + c * q - n * o * w * 2, -(v.y + n * q + c * o * w * 2), .06, 0, TAU); g.fill(); } } }
    else if (v.kind === 'again') { const P = v.pts; let d = 0; for (let i = 2; i < P.length; i += 2) { d += Math.hypot(P[i] - P[i - 2], P[i + 1] - P[i - 1]); if (d < .5) continue; d = 0; g.fillStyle = 'rgba(40,20,90,.45)'; g.beginPath(); g.arc(P[i], -P[i + 1] + .02, .08, 0, TAU); g.fill(); g.fillStyle = '#a8f0ff'; g.beginPath(); g.arc(P[i], -P[i + 1], .055, 0, TAU); g.fill(); } }
    else if (v.kind === 'stalk') { for (const [c, w] of [['rgba(30,60,20,.5)', .14], [hot ? '#d9ff7a' : '#c8f57c', .08]]) { g.strokeStyle = c; g.lineWidth = w; g.setLineDash([.2, .2]); g.lineDashOffset = -clock * 2; g.beginPath(); g.moveTo(v.x, -v.y); g.lineTo(v.x2, -v.y2); g.stroke(); } g.setLineDash([]); mark(v.x, v.y + .06); const a = Math.atan2(v.y2 - v.y, v.x2 - v.x); g.beginPath(); for (const s of [-1, 1]) { g.moveTo(v.x2, -v.y2); g.lineTo(v.x2 - Math.cos(a + s * .6) * .4, -(v.y2 - Math.sin(a + s * .6) * .4)); } g.stroke(); }
    else if (v.kind === 'spray') for (const o of [-2, -1, 0, 1, 2]) { const a = v.a + o * v.w, c = Math.cos(a), n = Math.sin(a); for (let i = 0; i < 7; i++) { const q = .8 + i * .42 + (clock * 1.8 % .42); g.globalAlpha = al * (1 - i / 7.5); g.fillStyle = '#ffe28a'; g.beginPath(); g.arc(v.x + c * q, -(v.y + n * q), .06, 0, TAU); g.fill(); } }
    g.globalAlpha = 1;
  }
  function ride(o, x, y, a) { const [sp, dx, dy] = Art.deco(o.deco, clock + o.id), c = Math.cos(a), n = Math.sin(a); stamp(sp, x + dx * c - dy * n, y + dx * n + dy * c, a); }
  /* the wind in front of a fan */
  function wind(o) {
    const w = o.wind, x0 = o.x - o.w * .42, cy = o.y + (w.at || .1); flat(); g.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const p = (clock * (.75 + i % 3 * .16) + i * .173) % 1, x = x0 - p * w.len, y = cy + ((i * .37) % 1 - .5) * (1.15 + p * 1.1) + Math.sin(clock * 3 + i * 2) * .07, l = .5 + .5 * (1 - p); g.globalAlpha = Math.sin(p * Math.PI) * .62; g.strokeStyle = '#ffffff'; g.lineWidth = .05; g.beginPath(); g.moveTo(x, -y); g.quadraticCurveTo(x - l * .5, -y - .1 * Math.sin(i * 2 + clock * 5), x - l, -y); g.stroke(); } g.globalAlpha = 1;
  }
  /* the string of gum between Tacky and the fork */
  function strand(b, x, y) {
    const pulled = b.pullT ? sim.t - b.pullT : -1; if (pulled > .5) return; const x0 = SLING.x + .1, y0 = SLING.y + .3, d = Math.hypot(x - x0, y - y0), sag = pulled >= 0 ? 0 : b.stuck ? Math.min(1.5, d * .13) + Math.sin(clock * 5) * .06 : d * .05, w = pulled >= 0 ? .13 - pulled * .14 : .085, j = pulled >= 0 ? Math.sin(clock * 90) * .07 : 0;
    flat(); g.lineCap = 'round'; for (const [c, k] of [['#c62d74', 1.5], ['#ff5fa2', 1], ['#ffc4dd', .34]]) { g.strokeStyle = c; g.lineWidth = Math.max(.02, w * k); g.beginPath(); g.moveTo(x0, -y0); g.quadraticCurveTo((x0 + x) / 2, -((y0 + y) / 2 - sag + j), x, -y); g.stroke(); }
  }
  function draw() {
    if (!sim || !room) return; const dk = darkNow(), sky = skyNow(); glow = dk || sky * .55; setView(); if (sky && roomNow !== 5) skychart(1); decor();
    const f = clamp(acc / STEP, 0, 1), P = o => { const x = lerp(o.px, o.x, f), y = lerp(o.py, o.y, f); return [x, y, lerp(o.pa, o.a, f)]; };
    drawOdd(); places(); behind(); flat();
    if (sim.floating && sim.floating()) { g.fillStyle = `rgba(150,255,214,${.1 + .04 * Math.sin(clock * 9)})`; g.fillRect(-12, -20, 48, 26); }
    for (const o of sim.items) if (o.fixed && o.style === 'board') { g.strokeStyle = 'rgba(214,190,150,.55)'; g.lineWidth = .05; const c = Math.cos(o.a), s = Math.sin(o.a), up = o.h > o.w, e = (up ? o.h : o.w) / 2 - .16; g.beginPath(); for (const q of up ? [1] : [-1, 1]) { const x = o.x + (up ? 0 : q * e * c), y = o.y + (up ? e : q * e * s); g.moveTo(x, -y); g.lineTo(x, -18); } g.stroke(); }

    for (const o of sim.items) if (o.y - o.h / 2 < 3 || o.fixed) { const [x, y, a] = P(o), hw = Math.abs(Math.cos(a)) * o.w + Math.abs(Math.sin(a)) * o.h, hh = Math.abs(Math.sin(a)) * o.w + Math.abs(Math.cos(a)) * o.h; if (y - hh / 2 < 2.5) shade2(x, Math.max(0, y - hh / 2), hw); }
    for (const o of sim.bots) { const [x, y] = P(o); if (y - o.h / 2 < 3) shade2(x, Math.max(0, y - o.h / 2), o.w); } for (const b of sim.bunnies) { const [x, y] = P(b); shade2(x, Math.max(0, y - b.r), b.r * 1.7); }
    const gaps = Math.max(1, level.q.length - 2, sim.queue.length - 1), gap = Math.min(1.12, (3.58 + Math.max(0, level.q.length - 6) * .78) / gaps);
    const queueScale = Math.min(1, gap / 1.15), qx = i => 1.32 - i * gap;
    shade2(SLING.x, 0, 1.5); sim.queue.forEach((k, i) => shade2(qx(i), 0, .9 * queueScale));

    const L = Art.launcher(save.wear.launcher), idle = screen === 'play' && !paused && sim.shots === 0 && !aim && level.id === 'c1' && !done(0) && intro <= 0;
    let pull = aim ? { x: aim.x, y: aim.y, d: aim.d } : { x: band.x, y: band.y, d: Math.hypot(band.x, band.y) }, finger = null;
    if (idle) { const t = (clock - demoT) % 3.2, q = t < .5 ? 0 : t < 1.4 ? (1 - Math.cos((t - .5) / .9 * Math.PI)) / 2 : t < 2.2 ? 1 : t < 2.35 ? 1 - (t - 2.2) / .15 : 0; pull = { x: -1.95 * q, y: -.62 * q, d: 2.05 * q }; finger = { a: t < 2.25 ? 1 : 0, q }; }
    if (screen === 'demo' && lesson.phase === 'pull') { const v = lesson.shots[lesson.i], q = smooth(lesson.t / .8), d = Math.hypot(v[0], v[1]); pull = { x: v[0] * q, y: v[1] * q, d: d * q }; finger = { a: 1, q }; }
    const kind = sim.loaded, r = kind ? BUNNY[kind].r : .3, lt = clamp((clock - loadT) / (kind === 'pom' ? .62 : .36), 0, 1), here = kind && lt >= 1;
    strap(pull.x, pull.y, here ? r : .1, -1); stamp(L, SLING.x, 1.98, 0); strap(pull.x, pull.y, here ? r : .1, 1);

    const flight = () => { if (sky && trail) comet(trail); for (const T of [old, trail]) if (T) { const c = Art.FUR[T.k].hi; g.globalAlpha = T === old ? .28 : .8; flat(); g.fillStyle = c; for (let i = 0; i < T.pts.length; i += 2) { if (T.pts[i] !== T.pts[i]) continue; g.beginPath(); g.arc(T.pts[i], -T.pts[i + 1], (i / 2) % 3 ? .055 : .085, 0, TAU); g.fill(); } for (const [x, y] of T.marks) Art.star(g, x, -y, .26, '#ffe28a'); } if (trail2) { flat(); g.globalAlpha = .55; g.fillStyle = '#a8f0ff'; for (let i = 0; i < trail2.pts.length; i += 2) { g.beginPath(); g.arc(trail2.pts[i], -trail2.pts[i + 1], .06, 0, TAU); g.fill(); } } g.globalAlpha = 1; };

    const dots = () => { if ((aim || finger && finger.q > .05) && pull.d >= SLING.min && kind) {   // where the first part of the flight will go
      const v = Sim.speedFor(kind, pull.d, level), far1 = level.planets || level.tunnels ? 2.1 : 1, n = Math.round(15 * far1 * [.55, 1, 1.9][opt.line] * [1.35, 1, .6][save.diff]), P = Sim.path(sim.level, SLING.x, SLING.y, -pull.x / pull.d * v, -pull.y / pull.d * v, n * .06 / (level.v || 1) + .01, .06 / (level.v || 1), kind); flat();
      for (let i = 0; i < n && i * 2 < P.length; i++) { const x = P[i * 2], y = P[i * 2 + 1], q = 1 - i / (n * 1.25); if (!level.pad && y < .1) break; g.globalAlpha = q; g.fillStyle = 'rgba(60,20,54,.55)'; g.beginPath(); g.arc(x, -y + .02, .07 + .055 * q, 0, TAU); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(x, -y, .042 + .053 * q, 0, TAU); g.fill(); } g.globalAlpha = 1;
    } };

    const crowd = () => {
    for (let i = sim.queue.length - 1; i >= 0; i--) { const k = sim.queue[i], h = hops[i] || { y: 0 }, R = BUNNY[k].r; bunny(k, qx(i), R * .97 * queueScale + h.y, 0, sim.over === 'win' || h.big ? 'happy' : sim.over === 'lose' ? 'hurt' : idle > 40 ? 'blink' : sim.bunnies.some(b => b.teeter) ? 'fly' : wink(i + 3) ? 'blink' : 'calm', { size: queueScale, vy: h.y > 0 ? 3 : 0, sq: h.y > 0 ? 1.05 : 1 + Math.sin(clock * 2.6 + i) * .015, i }); }
    if (kind === 'pom' && !here) bunny('pom', SLING.x, SLING.y + 15 * (1 - lt * lt), 0, 'happy', { vy: -14 }); else if (kind && !here) { const t = lt, sx = 1.32, R = r, x = lerp(sx, SLING.x, t), y = lerp(R, SLING.y, t) + Math.sin(t * Math.PI) * 1.5; bunny(kind, x, y, -t * TAU, 'happy', { size: lerp(queueScale, 1, t), vy: 4 }); }
    };
    if (!dk) { flight(); dots(); crowd(); }

    const flyer = sim.bunnies.find(b => b.touchT < 0);
    for (const o of sim.items) if (o.fixed) fixture(o);
    if (!dk) treasure();
    for (const o of sim.items) if (Art.HOLLOW[o.k] || o.k === 'rim') { const [x, y, a] = P(o); if (o.k === 'rim' && o.driven) { flat(); g.lineCap = 'round'; for (const q of [-1, 1]) for (const [c, w] of [['#4a2a5c', .3], ['#b48ad8', .16], ['rgba(255,255,255,.5)', .04]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, -y); g.lineTo(x + q * y * .42, 0); g.stroke(); } } stamp(o.k === 'rim' ? Art.item(o) : Art.back(o), x, y, a); }
    const plugs = sim.items.filter(o => o.k === 'dock' || o.k === 'satellite'), marked = ring ? ring.bots || [ring.bot] : [];
    for (const o of sim.bots) {
      const [x, y, a0] = P(o); let m = 'idle', a = a0; const F = faces.get(o.id), near = flyer && Math.hypot(flyer.x - o.x, flyer.y - o.y) < 6.5 && flyer.vx * (o.x - flyer.x) > 0, big = boss(o.k);
      if (o.out) { const t = (sim.t - o.outT) / o.fade; m = t > .55 && Math.sin(clock * 40) > (1 - t) * 2 - .4 ? 'off' : 'out'; a += Math.sin(clock * 46 + o.id) * .035 * (1 - t * .5); }
      else if (F && clock < F[1]) m = F[0]; else if (o.dozy && !big) m = 'blink'; else if (flyer && (marked.includes(o.id) || Math.abs(flyer.x - o.x) < 1.5 && flyer.y > o.y + 1 && flyer.vy < 0)) m = 'up'; else if (near) m = 'eek'; else if (clock < jeer) m = 'laugh'; else if (sim.over === 'lose') m = 'laugh'; else if (big) m = 'mad'; else if (Math.sin(clock * .7 + o.id * 2.1) > .86 && sim.shots) m = 'smug'; else if (wink(o.id)) m = 'blink'; else if (Math.sin(clock * .9 + o.id * 1.7) > .55) m = 'look';
      const jig = !o.out && (sim.over === 'lose' || clock < jeer) ? Math.abs(Math.sin(clock * 11 + o.id)) * .1 : 0;
      if (o.wind && !o.out && !o.dozy && Math.abs(a) < .7) wind(o); if (o.suck && !o.out) suckin(o);
      if (marked.includes(o.id) && !o.out) { g.globalAlpha = .55 + .2 * Math.sin(clock * 12); stamp(Art.puff('#d9ff7a'), x, y, 0, Math.max(o.w, o.h) * 1.7); g.globalAlpha = 1; }
      if (o.k === 'bigvac' && sim.t < o.clogT) a += Math.sin(clock * 38) * .012; bot(o.k, x, y + jig, a, m, !o.out, o); if (big && LID[level.id] && !o.out) topper(o.k, x, y + jig, a); if (o.dozy && !o.out && !big && Math.random() < .006) add({ k: 'zed', x: x + .4, y: y + .5, vx: .3, vy: .6, r: .12, gr: .1, t: 0, life: 1.5, drag: .2 });
      if (o.carried && !o.out) for (let i = 0; i < 4; i++) stamp(Art.ant(Math.floor(clock * 14 + i) % 2), x - .42 + i * .28, y - o.h / 2 + .02, 0, .62);
      const p = plugs.find(q => q.k === 'dock' || Math.hypot(q.x - x, q.y - y) < 5); if (o.out && p && !big && sim.winT < 0) { const n = 8; flat(); g.strokeStyle = '#c9ff6a'; g.lineWidth = .05; g.globalAlpha = .35 + .4 * Math.random(); g.beginPath(); g.moveTo(p.x, -p.y); for (let i = 1; i < n; i++) g.lineTo(lerp(p.x, x, i / n), -lerp(p.y, y, i / n) - Math.sin(i / n * Math.PI) * .5 + rand(-.12, .12)); g.lineTo(x, -y); g.stroke(); g.globalAlpha = 1; }
      if (big && o.hp < o.max && !o.out) { flat(); const w = 1.8, yy = -(y + o.h / 2 + .45); g.fillStyle = 'rgba(40,10,36,.75)'; Art.rr(g, x - w / 2 - .06, yy - .06, w + .12, .28, .14); g.fill(); g.fillStyle = '#ffd35c'; Art.rr(g, x - w / 2, yy, Math.max(.16, w * o.hp / o.max), .16, .08); g.fill(); }
    }
    for (const o of sim.items) if (!o.fixed) {
      const [x, y, a] = P(o); if (o.deco === 'flag') { ride(o, x, y, a); if (level.id === 'm2') { const c = Math.cos(a), n = Math.sin(a); stamp(Art.ui('nap', 1, .5, q => Art.txt(q, 'NAP', 0, 0, .42, '#fff6dc')), x + .52 * c - 1.42 * n, y + .52 * n + 1.42 * c, a - .06); } } thing(o, x, y, a); if (o.deco === 'sail') ride(o, x, y, a);
      if (o.k === 'dock') { g.globalAlpha = .28 + .22 * Math.sin(clock * 4); stamp(Art.puff('#c9ff6a'), x, y + .1, 0, 1.5); g.globalAlpha = 1; } else if (o.k === 'satellite') { g.globalAlpha = .3 + .22 * Math.sin(clock * 4); stamp(Art.puff('#c9ff6a'), x, y, 0, 2.2); g.globalAlpha = 1; } else if (o.k === 'candle' && Math.abs(a) < .8 && !fx.wish) { g.globalAlpha = .42 + .1 * Math.sin(clock * 17 + o.id); stamp(Art.puff('#ffc04a'), x, y + o.h / 2 - .12, 0, 1.15); g.globalAlpha = 1; }
    }
    if (dk) { fringe(); nightfall(dk); embers(dk); flight(); dots(); crowd(); }
    foresee();
    for (const b of sim.bunnies) {
      if (b.inside) continue; const [x, y, a] = P(b), sp = Math.hypot(b.vx, b.vy); let ang = a, m = 'fly', sq = 1;
      if (b.touchT < 0) { ang = clamp(b.vy * .03, -.6, .5) + (b.used && b.power === 'hop' ? a : 0); sq = b.slam ? 1.063 : 1 - Math.min(.026, sp * .0016); }
      else { const s = sim.t - b.touchT; m = s < .45 ? 'hurt' : sp > 2.2 ? 'fly' : wink(b.id) ? 'blink' : 'calm'; sq = 1 - .103 * Math.exp(-s * 8.5) * Math.cos(s * 27);
        if (b.restT > .22) { const near = Math.round(a / TAU) * TAU; ang = lerp(a, near, smooth((b.restT - .22) / .3)); if (sim.winT >= 0 || b.restT > .7) m = 'happy'; }                    // she stops, sits up, and looks pleased
        if (b.teeter) { m = 'fly'; const u = Math.round(a / TAU) * TAU; ang = u - b.teeter * (.16 + .1 * Math.sin(clock * 21)); sq = 1 + Math.sin(clock * 34) * .035; if (Math.random() < .12) add({ k: 'spark', x: x + b.teeter * -.4, y: y + .35, vx: b.teeter * -2.6, vy: 2.6, t: 0, life: .26, c: '#dff0ff' }); } if (b.power === 'sneeze' && !b.used) { m = 'aim'; sq = 1 + Math.min(.106, Math.sin(s * 34) * .04 * s + s * .073); } if (b.power === 'yank' && b.stuck && !b.used) { m = wink(b.id * 3) ? 'blink' : 'aim'; ang = 0; sq = 1 + Math.sin(clock * 12) * .03; } else if (b.pullT) m = 'happy'; }
      if (b.k === 'tacky') strand(b, x, y); if (b.trick || b.jet) around(b, x, y); if (b.k === 'echo') { if (trail2 && trail2.id === b.id && b.touchT < 0) { trail2.t++; if (trail2.t % 5 === 0) trail2.pts.push(x, y); } g.globalAlpha = .45; stamp(Art.puff('#a8f0ff'), x, y, 0, 2.2); g.globalAlpha = 1; }
      if (bit(b.k)) bunny(b.k, x, y, a, 'calm'); else { const land = b.touchT < 0 || b.stuck ? 0 : Math.min(1, (sim.t - b.touchT) * 7), up = level.planets ? sim.up(b.x, b.y) : UP; bunny(b.k, x, y, ang, m, b.teeter ? { vx: Math.sin(clock * 31) * 15, vy: 4 + Math.cos(clock * 27) * 12, sq, land, up } : { vx: b.vx, vy: b.vy, sq, land, up }); if (b.well) { g.globalAlpha = .6; stamp(Art.puff('#c9a8ff'), x, y, 0, 2.6 + Math.sin(clock * 30) * .3); g.globalAlpha = 1; } if (b.k === 'zip' && !b.used && Math.random() < .5) add({ k: 'arc', x: b.x + rand(-.4, .4), y: b.y + rand(-.4, .4), x2: b.x + rand(-.8, .8), y2: b.y + rand(-.8, .8), t: 0, life: .07, thin: 1 }); if (b.k === 'shimmer' && b.touchT < 0 && Math.random() < .3) add({ k: 'star', x: b.x, y: b.y, vx: rand(-.5, .5), vy: rand(-1, .4), r: rand(.05, .13), t: 0, life: .5, c: '#ffe28a' }); }
    }
    if (here) { const x = SLING.x + pull.x, y = SLING.y + pull.y, t = pull.d / SLING.pull, m = aim || finger && finger.q > .1 ? 'aim' : idle > 40 ? 'blink' : wink(1) ? 'blink' : 'calm', shy = aim && t > .93 ? Math.sin(clock * 60) * .018 : 0; bunny(kind, x + shy, y, aim || finger ? clamp(Math.atan2(-pull.y, -pull.x) * .5, -.5, .6) * Math.min(1, t * 2) : 0, m, { vx: -pull.x * -3, sq: 1 - t * .06 }); loop(x - SLING.x + shy, y - SLING.y, r); }
    if (finger && finger.a) { flat(); const x = SLING.x + pull.x, y = -(SLING.y + pull.y) + .1; g.globalAlpha = .9; g.fillStyle = 'rgba(255,250,240,.35)'; g.beginPath(); g.arc(x, y, .62, 0, TAU); g.fill(); g.lineWidth = .07; g.strokeStyle = '#fffaf0'; g.beginPath(); g.arc(x, y, .62 + (finger.q < .02 ? Math.sin(clock * 8) * .05 : 0), 0, TAU); g.stroke(); g.globalAlpha = 1; }
    if (fx.paw && clock - fx.paw < .62) { const t = clock - fx.paw, e = t < .1 ? t / .1 : t < .3 ? 1 : 1 - (t - .3) / .32, [px, py] = fx.pawAt, sw = t < .1 ? .5 : .5 - Math.min(1, (t - .1) / .1) * .9; const A = .55 + sw * .5, X = px + 2 + (1 - e) * 4.2, Y = py + 1.1 + (1 - e) * 3.6;
      if (t > .08 && t < .34) { flat(); g.lineCap = 'round'; g.strokeStyle = '#ffffff'; const T = (t - .08) / .26; for (const [d, w] of [[1.75, .1], [2.2, .07], [2.65, .05]]) { g.globalAlpha = .5 * (1 - T); g.lineWidth = w; g.beginPath(); g.arc(X + .4, -Y, d, Math.PI - A - .1 - .75 * (1 - T), Math.PI - A - .1); g.stroke(); } g.globalAlpha = 1; }
      const c = Math.cos(A), n = Math.sin(A); stamp(Art.paw(t < .3), X + 1.2 * c, Y + 1.2 * n, A, 1); }
    if (level.globe) { const G = level.globe; snow(G, 46, 70); stamp(Art.snowglobe(G, true), G.x, G.y); }
    if (sim.sea) flood(true); drawParts(); if (sim.held) stillness(); if (filmNow()) film(); foreground(); strays();
  }
  /* snow in the globe drifts toward the glass on every side */
  function snow(G, from, to) { flat(); g.fillStyle = '#ffffff'; for (let i = from; i < to; i++) { const p = (clock * (.05 + i % 5 * .014) + i * .618) % 1, a = i * 2.4 + Math.sin(clock * .5 + i) * .16, r = G.r * (.06 + .9 * p); g.globalAlpha = Math.sin(p * Math.PI) * .85; g.beginPath(); g.arc(G.x + Math.cos(a) * r, -(G.y + Math.sin(a) * r), .03 + i % 4 * .014, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  /* the plughole, quiet or not */
  function plughole() {
    const D = level.drain, on = sim && sim.level.drain && sim.level.drain.on, t = on ? Math.min(1, (clock - (fx.drain || clock - 9)) / 1.2) : 0; flat();
    if (on) { g.lineCap = 'round'; for (let k = 0; k < 6; k++) for (let i = 0; i < 16; i++) { const q0 = i / 16, q1 = (i + 1.1) / 16, at = q => { const r = D.r + (D.reach * .8 - D.r) * Math.pow(q, 1.25), a = k * TAU / 6 + Math.log(r) * 2.1 + clock * 1.9; return [D.x + Math.cos(a) * r, -(D.y + Math.sin(a) * r)]; }, [x0, y0] = at(q0), [x1, y1] = at(q1); g.globalAlpha = t * (1 - q0) * (k % 2 ? .5 : .28); g.strokeStyle = k % 2 ? '#c9f6ff' : '#8fa4ff'; g.lineWidth = .05 + (1 - q0) * .13; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } g.globalAlpha = 1; if (live() && Math.random() < .5) { const a = rand(0, TAU), r = rand(2.5, D.reach * .7); add({ k: 'spark', x: D.x + Math.cos(a) * r, y: D.y + Math.sin(a) * r, vx: -Math.cos(a) * 5 - Math.sin(a) * 4, vy: -Math.sin(a) * 5 + Math.cos(a) * 4, t: 0, life: .4, c: '#c9f6ff' }); } }
    else { g.globalAlpha = .3; g.save(); g.setLineDash([.12, .42]); g.lineCap = 'round'; g.lineWidth = .06; g.strokeStyle = 'rgba(190,230,255,.8)'; g.lineDashOffset = clock * .4; g.beginPath(); g.arc(D.x, -D.y, D.reach * .62, 0, TAU); g.stroke(); g.restore(); g.globalAlpha = 1; }
    stamp(Art.drain(), D.x, D.y, on ? clock * .7 : 0);
  }
  function drawParts() {
    for (const p of parts) {
      if (p.t < 0) continue; const q = p.t / p.life, al = 1 - q;
      if (p.k === 'puff') { g.globalAlpha = al * .8; stamp(Art.puff(p.c), p.x, p.y, 0, p.r * 2); }
      else if (p.k === 'suds') { g.globalAlpha = Math.min(1, al * 5) * .8; stamp(Art.suds(), p.x + Math.sin(p.t * 2 + p.r * 40) * .2, p.y, 0, p.r * 2); }
      else if (p.k === 'corn') { g.globalAlpha = Math.min(1, al * 4); stamp(Art.popcorn(p.i), p.x, p.y, p.a); }
      else {
        flat(); g.globalAlpha = Math.min(1, al * 2);
        if (p.k === 'chip' || p.k === 'shard') { const c = Math.cos(p.a), n = Math.sin(p.a); g.setTransform(K * c, -K * n, K * n, K * c, DPR * (ox + p.x * S), DPR * (oy - p.y * S)); g.fillStyle = p.c; if (p.k === 'chip') g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); else { g.beginPath(); g.moveTo(-p.w / 2, p.h / 2); g.lineTo(p.w * .1, -p.h); g.lineTo(p.w / 2, p.h / 2); g.fill(); } }
        else if (p.k === 'spark') { g.strokeStyle = p.c; g.lineWidth = .07 * al + .02; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x, -p.y); g.lineTo(p.x - p.vx * .06, -p.y + p.vy * .06); g.stroke(); }
        else if (p.k === 'lid') stamp(Art.lid(p.lid), p.x, p.y, p.a, p.z);
        else if (p.k === 'zed') { const r = p.r, w = Math.sin(p.t * 4) * .08; g.lineCap = g.lineJoin = 'round'; for (const [c, k] of [['#4a1c40', .62], ['#fff3dc', .32]]) { g.strokeStyle = c; g.lineWidth = r * k; g.beginPath(); g.moveTo(p.x - r + w, -p.y - r); g.lineTo(p.x + r + w, -p.y - r); g.lineTo(p.x - r + w, -p.y + r); g.lineTo(p.x + r + w, -p.y + r); g.stroke(); } }
        else if (p.k === 'goo') { g.fillStyle = p.c; g.beginPath(); g.arc(p.x, -p.y, Math.max(.01, p.r * (.4 + al * .6)), 0, TAU); g.fill(); }
        else if (p.k === 'star') Art.star(g, p.x, -p.y, p.r * al, p.c);
        else if (p.k === 'ring') { g.globalAlpha = al * .85; g.strokeStyle = p.c; g.lineWidth = .16 * al + .02; g.beginPath(); const r = Math.max(.01, p.r); g.ellipse(p.x, -p.y, r, p.flat ? r * .28 : r, 0, 0, TAU); g.stroke(); }
        else if (p.k === 'arc') { const n = p.thin ? 3 : 9, dx = p.x2 - p.x, dy = p.y2 - p.y, L2 = Math.hypot(dx, dy) || 1, wob = p.thin ? .12 : .3; for (const [c, w] of p.thin ? [['#e6fbff', .035]] : p.c ? [['rgba(190,255,90,.45)', .26], ['#d4ff86', .11], ['#ffffff', .045]] : [['rgba(110,220,255,.5)', .28], ['#9deeff', .12], ['#ffffff', .05]]) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); g.moveTo(p.x, -p.y); for (let i = 1; i < n; i++) { const o = Math.sin(i * 12.9 + Math.floor(p.t * 40) * 7.7) * wob; g.lineTo(p.x + dx * i / n - dy / L2 * o, -(p.y + dy * i / n + dx / L2 * o)); } g.lineTo(p.x2, -p.y2); g.stroke(); } }
        else if (p.k === 'text') { const z = p.size * (p.t < .14 ? .5 + p.t / .14 * .62 : 1.12 - Math.min(.12, (p.t - .14) * .8)); Art.txt(g, p.str, p.x, -p.y, z, p.c, { stroke: '#4a1c40', sw: z * .2 }); }
      }
    }
    g.globalAlpha = 1; flat();
  }
  function fringe() { if (roomNow !== 0) return; const v = Art.valance(), q = base.s * 1.05 * (1 + (cam.z - 1) * .5); g.setTransform(DPR * q, 0, 0, DPR * q, DPR * (W / 2 - cam.x * S * .12), DPR * fringeTop(q)); g.drawImage(v.c, -v.w / 2, 0, v.w, v.h); }
  function skychart(q) { const c = Art.skychart(); g.globalAlpha = .62 * q; stamp(c, c.x, c.y); g.globalAlpha = 1; for (let i = 0; i < Art.CHART.length; i++) { const p = Art.CHART[i], j = Math.floor(clock * .5 + i * 1.7) % p.pts.length, t = (clock * .5 + i * 1.7) % 1; shine('#dff0ff', p.x + p.pts[j][0] * p.s, p.y + p.pts[j][1] * p.s, 1.1, Math.sin(t * Math.PI) * .7 * q); } }
  function foreground() {                                              // dust in the light, the couch's fringe, and the dark at the edges
    if (!calm) { g.fillStyle = roomNow > 1 ? '#e6ecff' : '#fff3d0'; for (const m of motes) { const t = clock * m.v, x = ((m.x + t * 1.6 + Math.sin(t * 3 + m.p) * .8 + 8) % 38) - 8, y = m.y + Math.sin(t * 4 + m.p) * .6; g.globalAlpha = (.35 + .3 * Math.sin(clock + m.p * 3)) * .8; g.beginPath(); g.arc(x, -y, m.r, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    if (roomNow === 0) {
      const q = base.s * 1.05 * (1 + (cam.z - 1) * .5), top = fringeTop(q); if (!darkNow() && !(tale && tale.s.night)) fringe();
      if (odd.on && screen !== 'scene') { const t = clock - odd.on, e = Art.catEyes(lidOf(t, 4.4), Math.sin(clock * .9)), z = .62; g.setTransform(DPR * q * z, 0, 0, DPR * q * z, DPR * (W * odd.x + Math.sin(t * .8) * 5), DPR * (top + q * .82)); g.drawImage(e.c, -e.w / 2, -e.h / 2, e.w, e.h); }
    }
    if (festive() && roomNow < 4 && screen !== 'replay') { g.setTransform(DPR, 0, 0, DPR, 0, 0); const n = Math.round(W / 36), yy = x => H * .035 + (roomNow === 0 ? H * .055 : 0) + Math.sin(x / W * Math.PI * 5) * H * .012; g.strokeStyle = 'rgba(30,60,40,.8)'; g.lineWidth = 1.5; g.beginPath(); for (let x = 0; x <= W; x += 14) g.lineTo(x, yy(x)); g.stroke(); for (let i = 0; i < n; i++) { const x = (i + .5) * W / n, y = yy(x) + 5, c = ['#ff5a5a', '#ffd24a', '#5ad08a', '#5ab4ff', '#ff8ad0'][i % 5], on = Math.sin(clock * 2.2 + i * 1.9) > -.35; if (on) { g.globalAlpha = .4; g.fillStyle = c; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); } g.globalAlpha = on ? 1 : .45; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 3, 4.4, 0, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    if (fx.dark && screen !== 'scene') { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(10,8,38,${.42 * Math.min(1, (clock - fx.dark) * 3)})`; g.fillRect(0, 0, cv.width, cv.height); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(vig, 0, 0, cv.width, cv.height);
    if (screen === 'replay') { g.fillStyle = 'rgba(24,8,28,.92)'; const h = cv.height * .085; g.fillRect(0, 0, cv.width, h); g.fillRect(0, cv.height - h, cv.width, h); }
  }

  /* ---------------- animated lessons ---------------- */
  const TEACH = {
    fluff: ['Fluff can hop', 'Tap to hop over a wall, even after landing. The dots show where Fluff will land.'], clod: ['Meet Clod', 'Tap above a target to slam down. If Clod has landed, he hops first.'],
    achoo: ['Meet Achoo', 'Tap near cardboard for a powerful sneeze. A second sneeze follows on its own.'], zip: ['Meet Zip', 'Tap near a robot to release a spark. It can jump through metal to other robots.'],
    shimmer: ['Meet Shimmer', 'Tap in flight to split Shimmer into five sparks. Tap early for a wider spread.'], tacky: ['Meet Tacky', 'Let Tacky stick to a support. Tap to yank it toward you and swing back in.'], plug: ['Pull the plug', 'Break the stopper to pull loose objects toward the drain.'], globe: ['Inside out', 'Gravity pulls toward the glass. Aim low to roll around the inside of the globe.'], pocket: ['Meet Pocket', 'Tap near a cluster of targets. Pocket pulls them together like a tiny black hole.'],
    fan: ['Watch the fan', 'The fan blows low shots back. Lob a bunny over the blades.'], dock: ['Break the dock', 'A dock revives fallen robots. Smash it first or take them all out together.'],
    scrap: ['Dressed for trouble', 'Scrap armor absorbs hits. Knock it off or let Zip send a shock through it.'], lever: ['The big red switch', 'Hit the switch to turn gravity off for a moment. Watch where the pieces land.'],
    window: ['Mind the window', 'Break the glass to suck nearby robots out into space.'], planet: ['Little round worlds', 'Each planet bends your shot. Aim past the edge to curve around the far side.'],
    tunnel: ['In one sock, out the other', 'A shot through one sock flies out of the other at the same speed.'], satellite: ['Charging from above', 'The satellite revives nearby robots. Knock it down or wait until it moves away.'],
    squelch: ['Meet Squelch', 'Squelch weighs boats down. Tap to spray water in the direction of travel.'], rerun: ['Meet Rerun', 'Tap to send Rerun again. The second run starts the moment you tap and can drift a touch off the first.'], turnip: ['Meet Turnip', 'Tap above a target to dive. A vine grows beneath Turnip and lifts the fort.'], polly: ['Meet Polly', 'A magnet in a fur coat. Tap to attract nearby metal, including robots.'],
    skip: ['Skipping stones', 'Skim a light bunny across the water. Heavy bunnies like Clod sink.'], faucet: ['Hit the faucet', 'Hit the faucet to change the water level. Most robots can’t swim.'], toon: ['Nobody looks down', 'Cartoon physics! Knock away a support and the fort hangs in the air before it falls.'], pause: ['The pause button', 'Hit Pause to freeze the fort for three seconds. Bunnies can still move.'],
    quake: ['Watch the cat', 'The cat takes one step after each throw. Whatever you’ve knocked loose will shake.'], buzzer: ['Hit the buzzer', 'The buzzer opens trapdoors and starts conveyor belts. Mind the prizes.'], seed: ['Plant something', 'Hit a seed to grow a plant under the fort. It can lift the whole structure.'], cloud: ['Make it rain', 'Hit the cloud to water all the seeds at once.'],
    poles: ['Flip the magnets', 'Hit the switch to release pinned objects and change how the magnets pull.'], hum: ['The hum', 'After each throw the coils hum and grab any metal you’ve knocked loose. Then they let go.'],
    boom: ['Boom crates', 'Hit a red crate and stand well back. One can set off the next.'], balloon: ['Going up', 'Pop the balloon or rock the basket. Either way, down they come.'], cannon: ['Somebody left it loaded', 'Hit the cannon and it fires wherever it’s pointing.']
  };
  function teach(k, r, then) {
    const d = { ...Levels.DEMOS[k], world: r }; show('demo'); Sound.song(SONG[r]); Sound.room(SONG[r]); Sound.duck(true); lesson = { k, d, shots: [d.shot, d.shot2, d.shot3].filter(Boolean), then, r }; again();
    $('lesson').innerHTML = `<div><b>${TEACH[k][0]}</b><span>${TEACH[k][1]}</span></div><button class="btn" data-go="learned">Got it</button>`;
  }
  function again() { begin(Levels.build(lesson.d, 0), -1, { still: true, room: lesson.r }); Object.assign(lesson, { i: 0, t: 0, phase: 'wait', shotT: 0, last: null, tapped: false }); }
  function teachBy(dt) {
    const L = lesson; L.t += dt;
    if (L.phase === 'wait') { if (L.i === 0 ? L.t > .7 : sim.t - L.shotT > (L.d.gap || 3) - 1.05 * PACE && sim.canLaunch()) { L.phase = 'pull'; L.t = 0; Sound.go('stretch', .5); } }
    else if (L.phase === 'pull') { if (L.i === 0 && L.t > 1.05) loose(); }
    else if (L.phase === 'fly') { if (L.i < L.shots.length) { if (sim.t - L.shotT > 1.6) L.phase = 'wait'; } else if (sim.over && L.t > 1.2 || sim.t - L.shotT > 5) { L.phase = 'gone'; L.t = 0; } }
    else if (L.t > .5) again();
    stage.classList.toggle('dim', L.phase === 'gone');
  }
  function loose() { const L = lesson, v = L.shots[L.i++]; L.last = fire(v[0], v[1]); L.shotT = sim.t; L.phase = 'fly'; L.t = 0; L.tapped = !L.d.tap; }
  function teachStep() {
    const L = lesson; if (L.phase === 'pull' && L.i > 0 && sim.canLaunch() && sim.t >= L.shotT + (L.d.gap || 3)) loose();
    if (L.last && !L.tapped && sim.t - L.last.born >= L.d.tap - 1e-9) { L.tapped = true; sim.tap(); flash = clock; slow = .4; slowT = .55; }
  }
  function learned() { const t = lesson.then; stage.classList.remove('dim'); lesson = null; t(); }

  /* ---------------- the winning shot again, slowly ---------------- */
  function rewind() { const log = sim.log.slice(); let cut = 0; for (const e of log) if (e[0] === 'L') cut = e[1]; const s = new Sim(level); rep = { sim: s, log, cut: Math.max(0, cut - 16), src: sim, ready: false, eye: null, pace: () => { const b = trail && trail.b, t = b && b.touchT >= 0 ? sim.t - b.touchT : -1; return t < 0 ? .46 : t < .45 ? .17 : .36; } }; }
  function feed(r, launch) { while (r.log.length && r.log[0][1] <= r.sim.n) { const e = r.log.shift(); if (e[0] === 'L') launch(e[2], e[3]); else if (e[0] === 'T') r.sim.tap(); else r.sim.egg(e[2], ...e[3]); } }
  function seek(ms) { const r = rep, s = r.sim, t0 = performance.now(); while (s.n < r.cut) { feed(r, (x, y) => s.launch(x, y)); s.before(); s.step(); s.after(); s.events.length = 0; if (performance.now() - t0 > ms) return; } s.after(); s.before(); r.ready = true; }
  function watch() { clearTouch(); view = null; stay.t = -9; snapCam(); if (!rep) rewind(); shade.hidden = true; paused = false; screen = 'replay'; stage.dataset.screen = 'replay'; $('hud').hidden = true; $('reel').hidden = false; sim = rep.sim; parts = []; trail = old = trail2 = null; ended = 0; focus = null; acc = 0; faces.clear(); loadT = -9; jeer = -9; Sound.duck(true); }
  function unwatch() { sim = rep.src; screen = 'play'; stage.dataset.screen = 'play'; $('hud').hidden = false; $('reel').hidden = true; shade.hidden = false; paused = true; ended = 0; parts = []; trail = old = trail2 = null; loadT = -9; acc = 0; snapCam(); rewind(); }

  /* ---------------- the story ---------------- */
  function story(n, then) {
    show('scene'); const s = Scenes[n]; level = { id: 'scene', world: s.room, name: '', q: ['fluff'], right: 23.4, top: 5, items: [], bots: [] }; sim = null; enterRoom(s.room); fit(); snapCam(); parts = []; odd.on = null; odd.t = clock + 99;
    tale = { n, s, t: 0, did: new Set(), then, line: -1 }; $('words').textContent = ''; Sound.song(SONG[s.room]); Sound.room(SONG[s.room]); Sound.duck(!s.loud);
  }
  function cue(at, key, fn) { if (tale.t >= at && !tale.did.has(key)) { tale.did.add(key); if (tale.t - at < .5) fn(); } }
  function tellTale(dt) {
    const T = tale; if (!T) return; T.t += dt; let k = -1; T.s.lines.forEach((l, i) => { if (T.t >= l[0]) k = i; });
    if (k !== T.line) { T.line = k; const w = $('words'); w.textContent = k < 0 ? '' : T.s.lines[k][1]; w.classList.remove('go'); void w.offsetWidth; if (k >= 0) { w.classList.add('go'); Sound.go('page'); } }
    if (T.s.move && T.t >= T.s.move[0] && roomNow !== T.s.move[1]) { enterRoom(T.s.move[1]); level.world = T.s.move[1]; odd.on = null; odd.t = clock + 99; Sound.song(SONG[T.s.move[1]]); Sound.room(SONG[T.s.move[1]]); }
    stage.classList.toggle('dim', T.t > T.s.len - .4 || !!T.s.move && Math.abs(T.t - T.s.move[0]) < .32);
    T.s.cues(T.t, cue, kit); const c = T.s.cam ? T.s.cam(T.t) : null; cam.x = base.x + (c ? c.x || 0 : 0); cam.y = c ? c.y || 0 : 0; cam.z = c ? c.z || 1 : 1; cam.s = base.s * cam.z; holdCam(); cam.shake = Math.max(0, cam.shake - dt * .75);
    if (T.t > T.s.len) endTale();
  }
  function turnPage(e) {
    const T = tale; if (!T) return; if (T.s.show) { if (e) { const [x, y] = toWorld(...spot(e)); Sound.go('tuft', Math.floor(rand(0, 5))); for (let i = 0; i < 12; i++) { const a = rand(0, TAU), v = rand(1.5, 6); add({ k: 'star', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(.1, .26), t: 0, life: rand(.5, 1.1), gy: -5, c: ['#ffe28a', '#ffffff', '#ff9ad0', '#8ff0dc'][i % 4], drag: 1.4 }); } } return; }      // a party is not a page: a tap throws stars, and only Skip ends it
    const nx = T.s.lines.find(l => l[0] > T.t + .05); if (nx) T.t = nx[0]; else endTale(); }
  function endTale() { const T = tale; if (!T) return; tale = null; stage.classList.remove('dim'); save.story[T.n] = 1; keep(); T.then(); }
  function paintTale() { if (!tale || !room) return; glow = 0; setView(); if (roomNow === 3) spin(Art.SPIN, tale.s.inDryer ? tale.s.inDryer(tale.t, kit) : null, 1.3); tale.s.draw(tale.t, kit); drawParts(); foreground(); }
  const kit = {
    get g() { return g; }, flat: () => flat(), stamp: (...a) => stamp(...a), act: (...a) => act(...a), shade: (...a) => shade2(...a), bunny: (...a) => bunny(...a), bot: (...a) => bot(...a), strap: (...a) => strap(...a), loop: (...a) => loop(...a), wind, lerp, smooth, clamp, rand, dust, say, add, goo, buzz, Sound: (...a) => Sound.go(...a), shake: v => { cam.shake = calm ? 0 : v; }, nightfall, shine, film, fringe: () => fringe(), skychart: q => skychart(q), get glow() { return glow; }, set glow(v) { glow = v; }, get clock() { return clock; }, SLING, BUNNY, BOT, Art
  };

  /* ---------------- menus ---------------- */
  const I = { cup: '<path d="M8 4.500h8v5a4 4 0 0 1-8 0zM8 6H5v1.200a3 3 0 0 0 3 3M16 6h3v1.200a3 3 0 0 1-3 3M12 13.500v3.500M8.500 19.500h7"/>', rew: '<path d="M11.500 6L4.500 12l7 6zM19.500 6l-7 6 7 6z" fill="currentColor"/>', ff: '<path d="M4.500 6l7 6-7 6zM12.500 6l7 6-7 6z" fill="currentColor"/>', gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 3.500v3M12 17.500v3M3.500 12h3M17.500 12h3M6 6l2.100 2.100M15.900 15.900L18 18M18 6l-2.100 2.100M8.100 15.900L6 18"/>', day: '<path d="M5 6.500h14v13H5zM5 10.500h14M9 4v4M15 4v4"/><circle cx="12" cy="15" r="1.400" fill="currentColor"/>', hat: '<path d="M3.500 17.500h17M6.500 17.500c0-7 2-11 5.500-11s5.500 4 5.500 11M12 6.500V4"/>', eye: '<path d="M3 12c2.500-4 5.500-6 9-6s6.500 2 9 6c-2.500 4-5.500 6-9 6s-6.500-2-9-6z"/><circle cx="12" cy="12" r="2.600" fill="currentColor"/>', shut: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>', pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>', redo: '<path d="M19 12a7 7 0 1 1-2.2-5.1M19 3.8v4h-4"/>', grid: '<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/>', next: '<path d="M8 5l9 7-9 7z" fill="currentColor"/>', music: '<path d="M9 17V6l10-2v11"/><circle cx="6.5" cy="17" r="2.5" fill="currentColor"/><circle cx="16.5" cy="15" r="2.5" fill="currentColor"/>', sfx: '<path d="M4 9.5v5h3.5L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', buzz: '<path d="M8.500 4.500h7v15h-7zM4.500 9v6M19.500 9v6"/>', back: '<path d="M14.500 5.500L8 12l6.500 6.500"/>', lock: '<path d="M7 11V8.500a5 5 0 0 1 10 0V11"/><path d="M5.500 11h13v8.500h-13z" fill="currentColor"/>', tips: '<path d="M9 11.500V5.300a1.600 1.600 0 0 1 3.200 0V10l5 1.100a2.200 2.200 0 0 1 1.700 2.600l-.8 4a3 3 0 0 1-3 2.400h-3.400a3.200 3.200 0 0 1-2.500-1.200l-4-5a1.500 1.500 0 0 1 2.200-2z"/>', film: '<path d="M4 6h16v12H4zM8 6v12M16 6v12M4 10h4M4 14h4M16 10h4M16 14h4"/>', star: '<path d="M12 3.500l2.500 5.400 5.900.7-4.400 4 1.200 5.900-5.200-3-5.200 3 1.200-5.900-4.400-4 5.900-.7z" fill="currentColor"/>', book: '<path d="M12 6.500C9.500 4.800 6.500 4.500 4 5v13c2.500-.5 5.500-.2 8 1.500 2.500-1.700 5.500-2 8-1.500V5c-2.500-.5-5.500-.2-8 1.500zM12 6.500v13"/>' };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  document.querySelectorAll('[data-i]').forEach(b => { b.insertAdjacentHTML('afterbegin', svg(b.dataset.i)); });
  const shade = $('shade'), card = $('card');
  function show(s) { screen = s; stage.dataset.screen = s; stage.classList.remove('dim'); $('title').hidden = s !== 'title'; $('map').hidden = s !== 'map'; $('camps').hidden = s !== 'camps'; $('hud').hidden = s !== 'play'; $('lesson').hidden = s !== 'demo'; $('reel').hidden = s !== 'replay'; $('tale').hidden = s !== 'scene'; hint(''); close(); try { if (app) app.playing(s === 'play' || s === 'scene' || s === 'demo'); } catch (e) { /* older build of the app */ } }
  function close() { shade.hidden = true; paused = false; }
  function ask(html, cls = '') { card.className = cls; card.innerHTML = html; shade.hidden = false; const f = card.querySelector('[data-go].main') || card.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
  function hint(t) { const h = $('hint'); h.textContent = t; h.hidden = !t; }
  const pics = {}; const pic = n => { if (pics[n]) return pics[n]; const got = !n.endsWith('0'), k = got ? n : n.slice(0, -1), c = k === 'sock' ? Art.sock().c : k === 'remote' ? Art.remote().c : k.startsWith('letter') ? Art.find('letter', k.slice(6) || '!').c : ['duck', 'reel', 'bug'].includes(k) ? Art.find(k).c : Art.pom(n === 'pom'); return pics[n] = (got ? c : ghost(c)).toDataURL(); };
  /* the same shape with nothing in it: a dashed outline where something is still missing */
  function ghost(c) { const o = Art.canvas(c.width, c.height), q = o.getContext('2d'), w = c.width * .045, tint = Art.canvas(c.width, c.height), t = tint.getContext('2d'); t.drawImage(c, 0, 0); t.globalCompositeOperation = 'source-in'; t.fillStyle = '#ffe9cd'; t.fillRect(0, 0, c.width, c.height); for (let i = 0; i < 20; i++) q.drawImage(tint, Math.cos(i / 20 * TAU) * w, Math.sin(i / 20 * TAU) * w); q.globalCompositeOperation = 'destination-out'; q.drawImage(c, 0, 0); q.globalCompositeOperation = 'destination-over'; const d = q => { t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, c.width, c.height); t.globalAlpha = 1; t.drawImage(c, 0, 0); t.globalCompositeOperation = 'source-atop'; t.globalAlpha = q; t.fillStyle = '#3a2344'; t.fillRect(0, 0, c.width, c.height); }; d(.72); q.globalAlpha = .62; q.drawImage(tint, 0, 0); return o; }
  const tufts = (n, cls = '') => `<span class="tufts ${cls}" role="img" aria-label="${n} of 3 pompoms">${[0, 1, 2].map(i => `<img src="${pic(i < n ? 'pom' : 'none')}" alt="" class="${i < n ? 'lit' : ''}">`).join('')}</span>`;

  /* ---------------- pompoms are money ---------------- */
  const earned = () => Object.values(save.best).reduce((t, b) => t + (b.t || 0), 0) + Object.values(save.daily).reduce((t, b) => t + (b.t || 0), 0) + found(), purse = () => Math.max(0, earned() - save.spent);
  const HATS = { thimble: ['Thimble', 3], cap: ['Bottle cap', 3], boat: ['Paper boat', 5], acorn: ['Acorn cap', 6], party: ['Party cone', 8], bow: ['Big bow', 8], beanie: ['Propeller cap', 12], crown: ['Tiny crown', 20], night: ['Nightcap', 0], captain: ['Captain’s hat', 0, 2], beret: ['Director’s beret', 0, 3], daisy: ['Daisy crown', 0, 4], cherry: ['Two cherries', 0, 5] };
  const FORKS = { fork: ['Dinner fork', 0], twig: ['Twig', 5], wrench: ['Tiny wrench', 10], canes: ['Candy canes', 12], antenna: ['TV antenna', 15], tuning: ['Tuning fork', 20], brushes: ['Two toothbrushes', 0, 2], mics: ['Microphones', 0, 3], rake: ['Garden fork', 0, 4], whisk: ['Whisk', 0, 5] };

  let sign = null;
  function frontDoor() { const gold = crowned() ? 2 : golden() ? 1 : 0; if (sign === gold) return; sign = gold; const l = Art.logo('DUST-UP', 190), h = $('logo'), q = (h.width = l.width, h.height = l.height, h.getContext('2d')); q.drawImage(l, 0, 0); if (gold === 2) Art.rainbow(q, l.width, l.height); else if (gold) Art.gild(q, l.width, l.height); $('title').querySelector('p').textContent = ['Dust bunnies against the robot vacuums', 'Dust bunnies, undefeated', 'Dust bunnies, on every channel, in every room'][gold]; }
  function title() {
    show('title'); frontDoor(); mode = 'one'; if (!level || level.id !== 'title') begin(Levels.build(Levels.title, 0), 0, { still: true }); sim.loaded = golden() ? 'pom' : level.q[0]; Sound.song('couch'); Sound.room(null); Sound.duck(false); const any = Object.keys(save.best).length > 0;
    $('bPlay').querySelector('span').textContent = any ? 'Keep playing' : 'Play'; $('more').hidden = !any; $('more').querySelector('[data-go=levels]').classList.toggle('fresh', any && !save.seen.camps); marks();
  }
  let tab = 0, part = 'one', waiting = 0;
  /* Each campaign owns a separate pre-rendered scene. There is no drawing
     dependency between cards, and all six work offline on first launch. */
  const posters = ['house', 'far-side', 'high-tide', 'channels', 'garden', 'fridge'];
  function camps() {
    show('camps'); mode = 'one'; if (!save.seen.camps) { save.seen.camps = 1; keep(); } if (!sim) begin(Levels.build(Levels.title, 0), 0, { still: true }); Sound.duck(false); Sound.room(null); const i0 = DEFS.findIndex(d => d.id === save.last), here = i0 < 0 ? 0 : camp(DEFS[i0]);
    $('posters').innerHTML = CAMPS.map((C, c) => { const T = tally(IDS[c]), fresh1 = !IDS[c].some(id => save.best[id] || save.skip[id]), full = T.pom[0] === T.pom[1] && T.star[0] === T.star[1] && T.sock[0] === T.sock[1]; return `<button data-camp="${c}" class="${c === here ? 'here' : ''}" aria-label="${C.name}. ${T.pom[0]} of ${T.pom[1]} pompoms"><img class="art" alt="" src="img/campaign-${posters[c]}.webp"><b>${C.name}</b><span><em class="${T.pom[0] === T.pom[1] ? 'full' : ''}"><img src="${pic('pom')}" alt="">${T.pom[0]}<small>/${T.pom[1]}</small></em><em class="${T.star[0] === T.star[1] ? 'full' : ''}">${svg('star')}${T.star[0]}<small>/${T.star[1]}</small></em></span>${full ? `<u>${svg('cup')}</u>` : fresh1 && c ? '<i>New</i>' : ''}</button>`; }).join('');
  }
  const comeAndSee = () => { if (!due() && !anyShow()) return; clearTimeout(waiting); waiting = setTimeout(() => { if (screen !== 'map' || !shade.hidden) return; const q = showDue(tab) || anyShow(), p = due(); if (q) party(q); else if (p) prize(p); }, 900); };
  /* the show, and then what it leaves behind */
  function party(q) {
    story(q.n, () => { part = q.two ? 'two' : 'one'; map(q.w); const name = Shows.FIG[roomFor({ world: q.w })][0]; setTimeout(() => { if (screen === 'map') toast(q.what === 'pom' ? `<img src="${pic('pom')}" alt=""><span><b>${q.two ? 'Now they light up' : 'The pompoms are staying up'}</b>Look for them in every level here.</span>` : `${svg('star')}<span><b>${name}</b>${q.two ? 'Wide awake, in every level here.' : 'It shines over every level here now.'}</span>`); }, 500); });
  }
  function map(w) {
    show('map'); mode = 'one'; if (!sim) begin(Levels.build(Levels.title, 0), 0, { still: true });          // after a story there is no level left to show behind the menu
    const was = DEFS.findIndex(d => d.id === save.last); tab = w === undefined ? DEFS[was < 0 ? frontier(0) : onward()].world : w; const half = camp({ world: tab }), C = CAMPS[half], all = DEFS; Sound.duck(false); Sound.room(null);
    const ids = w => all.filter(d => d.world === w), key = d => d.id + (part === 'two' ? 'r' : ''), thing = C.thing === 'letter' ? 'letterD' : C.thing, word = C.many;
    const count = (icon, [n, of], what) => of ? `<em class="${n === of ? 'full' : ''}" aria-label="${n} of ${of} ${what}">${icon}${n}<small>/${of}</small></em>` : '', counts = T => count(`<img src="${pic('pom')}" alt="">`, T.pom, 'pompoms') + count(svg('star'), T.star, 'stars') + count(`<img src="${pic(thing)}" alt="">`, T.sock, word);
    $('bCamp').querySelector('b').textContent = C.name; document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === part));
    $('totals').innerHTML = counts(tally(IDS[half])) + `<i>${svg('cup')}</i>`; { const T = tally(IDS[half]); $('totals').setAttribute('aria-label', `Trophy shelf. ${T.pom[0]} of ${T.pom[1]} pompoms, ${T.star[0]} of ${T.star[1]} stars, ${T.sock[0]} of ${T.sock[1]} ${word}`); }
    $('worlds').innerHTML = WORLDS.map((o, i) => { if (camp({ world: i }) !== half) return ''; const l = ids(i), first = all.indexOf(l[0]), ok = i === 4 ? l.some(d => open(all.indexOf(d))) : open(first); return `<button data-w="${i}" class="w${i}" aria-pressed="${i === tab}"><b>${o.name}</b><span>${!ok ? i === 4 ? 'Find the lost socks' : 'Beat level 10 above to open' : part === 'two' ? count(`<img src="${pic('pom')}" alt="">`, sweep(i, 'pom', 1), 'Round 2 pompoms') + count(svg('star'), sweep(i, 'star', 1), 'Round 2 stars') : counts(tally(l.map(d => d.id)))}</span></button>`; }).join('');
    const L = $('levels'); L.className = 'w' + tab + (part === 'two' ? ' two' : '') + (ids(tab).length > 10 ? ' many' : ''); const chief = all.find(d => d.world === tab && d.boss);
    L.innerHTML = part === 'two' && !roomWon(tab) ? `<p class="none">Beat level ${place(all.indexOf(chief))} (${chief.name}) to unlock Round 2 here. Every level you clear comes back bigger, meaner and better defended.</p>` : part !== 'one' && !ids(tab).some(d => save.best[d.id]) ? `<p class="none">Clear a bonus level to unlock its second round here.</p>` : all.map((d, i) => {
      if (d.world !== tab) return ''; const won = !!save.best[d.id], o = part === 'one' ? open(i) : won, b = save.best[key(d)], now = part === 'one' && tab !== 4 && !b && i === frontier(half), need = d.world === 4 && !o && part === 'one';
      return `<button data-l="${i}" ${o ? '' : 'disabled'} class="${b ? 'won' : ''} ${now ? 'now' : ''} ${d.boss ? 'boss' : ''} ${d.show ? 'grand' : ''} ${d.show && b && b.old ? 'anew' : ''}" aria-label="Level ${place(i)}, ${d.name}${d.show ? ', a showpiece' : ''}${o ? (b ? `, best ${num(b.s)}, ${b.t} of 3 pompoms` : '') + (save.chal[key(d)] ? ', star won' : ', star not won yet') + (part === 'one' ? (HIDES.has(d.id) ? save.socks[d.id] ? `, ${C.got.toLowerCase()}` : `, ${C.one.toLowerCase()} is still hidden here` : '') : '') : ', locked'}"><i>${o ? `<b>${place(i)}</b>` : svg('lock')}${o ? `<u class="${save.chal[key(d)] ? '' : 'off'}">${svg('star')}</u>${part === 'one' && HIDES.has(d.id) ? `<s class="${save.socks[d.id] ? '' : 'off'}"><img src="${pic(charm(d, !!save.socks[d.id]))}" alt=""></s>` : ''}` : ''}</i>${need ? `<span class="tufts">${SOCKED[d.room].map((id, k) => `<img src="${pic('sock')}" alt="" class="${k < socksIn(d.room) ? '' : 'faint'}">`).join('')}</span><small>${WORLDS[d.room].name}</small>` : `${tufts(b ? b.t : 0)}<small>${b ? num(b.s) : ''}</small>`}</button>`;
    }).join('');
    comeAndSee(); if (root.fresh) { delete root.fresh; keep(); setTimeout(() => { if (screen === 'map') toast(`<img src="${pic('pom')}" alt=""><span><b>Red flags mark the big builds</b>There are 24 new ones to find. Every Round 2 fort is new, too.</span>`); }, 700); }
    const tale = !side({ world: tab }) && (save.story[taleOf(tab)] || open(all.findIndex(d => d.world === tab))); $('bTale').hidden = !tale || part !== 'one'; $('bEnd').hidden = part !== 'one' || !(tab === lastPlace(half) && save.story[C.end]);
    for (const [id, what] of [['bParty', 'pom'], ['bStars', 'star']]) { const b = $(id), n = side({ world: tab }) ? 0 : showNo(tab, what, part === 'two'); b.hidden = !n || !save.story[n]; b.dataset.n = n; if (id === 'bParty' && !b.firstChild) b.innerHTML = `<img src="${pic('pom')}" alt="">`; }
  }
  const lastPlace = c => DEFS.find(d => d.id === CAMPS[c].last).world;
  function pickLevel(i) { play(i, { mode: part }); }

  /* ---------------- cards ---------------- */
  const top = (h, extra = '') => `<div class="head"><h2>${h}</h2>${extra}<button class="ico" data-go="shut" aria-label="Close">${svg('shut')}</button></div>`, money = () => `<span class="purse"><img src="${pic('pom')}" alt="Pompoms to spend">${num(purse())} to spend</span>`;
  const seg = (k, names, v) => `<div class="seg">${names.map((n, i) => `<button data-opt="${k}" data-v="${i}" aria-pressed="${i === v}">${n}</button>`).join('')}</div>`, pips = k => `<div class="pips">${[0, .25, .5, .75, 1].map((v, i) => `<button data-opt="${k}" data-v="${v}" class="${opt[k] >= v && (v || !opt[k]) ? 'on' : ''}" style="height:${i ? 30 + i * 17 : 16}%" aria-label="${Math.round(v * 100)}%"></button>`).join('')}</div>`;
  const nameOf = (p, i) => p.name || `Player ${i + 1}`;
  const EASE = ['One extra bunny, weaker robots and a longer aiming line.', 'Standard robots, lineup and aiming line.', 'Tougher robots, a shorter aiming line and no power previews.'];
  function settings() {
    if (screen === 'play') paused = true; const poms = p => Object.values(p.best).reduce((t, b) => t + (b.t || 0), 0);
    ask(`${top('Settings')}<div class="cols"><div><h3>Players</h3><div class="who">${[0, 1, 2].map(i => { const p = root.players[i]; return i > root.players.length ? '<span></span>' : `<button data-go="who" data-n="${i}" aria-pressed="${i === root.who}">${p ? `<b></b>${poms(p)} pompoms` : '<b>+</b>New player'}</button>`; }).join('')}</div><div class="opt"><span>Name</span><input id="nm" maxlength="12" aria-label="Player name" autocomplete="off"></div>
      <h3>Difficulty</h3>${seg('diff', ['Easy', 'Normal', 'Hard'], save.diff)}<div class="opt"><small>${EASE[save.diff]}${screen === 'play' ? ' Changes apply on your next try.' : ''}</small></div><h3>Progress</h3><button class="link" data-go="move">Transfer progress</button> &nbsp; <button class="link" data-go="over">Start over</button><div class="opt note"><small>Saved on this ${app ? 'phone' : 'device'} as you play. Dust-Up ${VERSION}.</small></div></div>
      <div><h3>Sound and controls</h3><div class="opt"><span>Music</span>${pips('music')}</div><div class="opt"><span>Sound</span>${pips('sfx')}</div><div class="opt"><span>Game speed</span>${seg('pace', ['Calm', 'Normal', 'Quick'], opt.pace)}</div><div class="opt"><span>Aiming line</span>${seg('line', ['Short', 'Normal', 'Long'], opt.line)}</div><div class="opt"><span>Screen shake</span>${seg('shake', ['Off', 'A little', 'Full'], opt.shake)}</div><div class="opt"><span>Vibration</span>${seg('buzz', ['Off', 'On'], opt.buzz ? 1 : 0)}</div><div class="opt"><span>Reminders and hints</span>${seg('tips', ['Off', 'On'], opt.tips ? 1 : 0)}</div></div></div>`, 'wide');
    card.querySelectorAll('[data-go=who] b').forEach((b, i) => { if (root.players[i]) b.textContent = nameOf(root.players[i], i); }); const nm = $('nm'); nm.value = save.name; nm.placeholder = nameOf(blank(), root.who); nm.oninput = () => { save.name = nm.value.trim(); keep(); const b = card.querySelector(`[data-go=who][data-n="${root.who}"] b`); if (b) b.textContent = nameOf(save, root.who); };
  }
  function choose(k, v) {
    if (k === 'diff') save.diff = v; else opt[k] = v; keep(); if (k === 'music' || k === 'sfx') Sound.set(k, v); if (k === 'buzz') buzz(30); marks(); const y = card.scrollTop; settings(); card.scrollTop = y;
  }
  const marks = () => document.querySelectorAll('#title [data-set]').forEach(q => q.setAttribute('aria-pressed', !!opt[q.dataset.set]));
  function who(n) { if (n === root.who) return; if (!root.players[n]) root.players.push(blank()); root.who = Math.min(n, root.players.length - 1); save = root.players[root.who]; keep(); if (screen === 'play') { map(); } else if (screen === 'map') map(); else if (screen === 'camps') camps(); else title(); settings(); }
  /* everything a player has done, as a line of text */
  const LIST5 = [['c', 10], ['k', 10], ['a', 10], ['l', 10], ['s', 4], ['m', 10], ['t', 10], ['b', 10], ['p', 10], ['j', 2], ...[...'dhreqnxgovuziyfw'].map(k => [k, 10])].flatMap(([k, n]) => Array.from({ length: n }, (_, i) => k + (i + 1))), MET = ['fluff', 'clod', 'achoo', 'zip', 'shimmer', 'tacky', 'pocket', 'fan', 'dock', 'scrap', 'lever', 'window', 'planet', 'tunnel', 'satellite', 'hold', 'plug', 'globe', 'squelch', 'rerun', 'turnip', 'polly', ...NEWS, ...Object.keys(WILD)], MET6 = MET.slice(0, 22 + NEWS.length), LIST = [...LIST5, ...[...'ckalmtbpdhreqnxgovuziyfw'].flatMap(k => Array.from({ length: 10 }, (_, i) => k + (i + 11)))], TALES5 = [...Array(14).keys(), ...Array.from({ length: 28 }, (_, i) => i + 20)], TALES = [...TALES5, ...Array.from({ length: 96 }, (_, i) => i + 100)], OWNED = ['thimble', 'cap', 'boat', 'acorn', 'party', 'bow', 'beanie', 'crown', 'night', 'fork', 'twig', 'wrench', 'canes', 'antenna', 'tuning', 'captain', 'beret', 'daisy', 'cherry', 'brushes', 'mics', 'rake', 'whisk'], CODED = v => v > 5 ? [LIST, v > 6 ? MET : MET6, TALES, LOOK, TOLD, OWNED] : v > 4 ? [LIST5, MET6, TALES5, LOOK, TOLD, OWNED] : v > 3 ? [LIST5.slice(0, 86), MET.slice(0, 18), TALES5.slice(0, 14), LOOK.slice(0, 2), TOLD.slice(0, 20), OWNED.slice(0, 15)] : [LIST5.slice(0, 84), MET.slice(0, 16), TALES5.slice(0, 10), [], TOLD.slice(0, 20), OWNED.slice(0, 15)];
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function toCode(p) {
    const b = [], put = (v, n) => { v = Math.max(0, Math.min(2 ** n - 1, Math.round(v))); for (let k = n - 1; k >= 0; k--) b.push(Math.floor(v / 2 ** k) & 1); }; put(7, 4);
    for (const id of LIST) { const x = p.best[id], y = p.best[id + 'r'], any = x || y || p.socks[id] || p.skip[id] || p.open[id]; put(any ? 1 : 0, 1); if (!any) continue; put(x ? 1 : 0, 1); if (x) { put(x.s / 10, 17); put(x.t, 2); put(x.old ? 1 : 0, 1); } put(y ? 1 : 0, 1); if (y) { put(y.s / 10, 17); put(y.t, 2); put(y.old ? 1 : 0, 1); } put(p.chal[id] ? 1 : 0, 1); put(p.chal[id + 'r'] ? 1 : 0, 1); put(p.socks[id] ? 1 : 0, 1); put(p.skip[id] ? 1 : 0, 1); put(p.open[id] ? 1 : 0, 1); }
    for (const k of MET) put(p.seen[k] || 0, 2); for (const i of TALES) put(p.story[i] ? 1 : 0, 1); for (const k of LOOK) put(p[k] ? 1 : 0, 1); for (const k of TOLD) put(p.eggs[k] ? 1 : 0, 1); for (const k of OWNED) put(p.own[k] ? 1 : 0, 1); put(p.spent, 10); put(p.diff, 2); put(Object.values(p.daily).reduce((t, d) => t + d.t, 0), 12);
    let c = 7; for (const v of b) c = (c * 31 + v) % 4093; put(c, 12); while (b.length % 6) b.push(0); let s = ''; for (let i = 0; i < b.length; i += 6) s += ABC[b.slice(i, i + 6).reduce((t, v) => t * 2 + v, 0)]; return 'DUST-' + s;
  }
  function fromCode(s) {
    s = String(s).replace(/\s+/g, ''); const m = /DUST-([A-Za-z0-9_-]+)/.exec(s); if (!m) return null; const b = []; for (const ch of m[1]) { const v = ABC.indexOf(ch); for (let k = 5; k >= 0; k--) b.push(v >> k & 1); } let i = 0; const get = n => { let v = 0; while (n--) { if (i >= b.length) throw 0; v = v * 2 + b[i++]; } return v; };
    try {
      const p = blank(), v = get(4); if (v < 3 || v > 7) return null; const [list, met, tales, looks, told, owned] = CODED(v);
      for (const id of list) { if (!get(1)) continue; if (get(1)) { p.best[id] = { s: get(17) * 10, t: get(2) }; if (get(1)) p.best[id].old = 1; } if (get(1)) { const y = p.best[id + 'r'] = { s: get(17) * 10, t: get(2) }; if (v > 5 && get(1)) y.old = 1; } if (get(1)) p.chal[id] = 1; if (v > 5 && get(1)) p.chal[id + 'r'] = 1; if (get(1)) p.socks[id] = 1; if (get(1)) p.skip[id] = 1; if (get(1)) p.open[id] = 1; }
      for (const k of met) { const n = get(2); if (n) p.seen[k] = n; } for (const k of tales) if (get(1)) p.story[k] = 1; for (const k of looks) p[k] = get(1); for (const k of told) if (get(1)) p.eggs[k] = 1; for (const k of owned) if (get(1)) p.own[k] = 1; p.spent = get(10); p.diff = Math.min(2, get(2)); const t = get(12); if (t) p.daily.old = { s: 0, t }; let c = 7; for (let k = 0; k < i; k++) c = (c * 31 + b[k]) % 4093; if (get(12) !== c) return null; return v < 7 ? aged(p) : p;
    } catch (e) { return null; }
  }
  function moveCard(msg) { const who = nameOf(save, root.who).replace(/[<>&]/g, ''); ask(`${top('Transfer progress')}<div class="cols move"><div><h3>Export</h3><p>Copy this code. In the other game, open Settings and choose Transfer progress.</p><textarea id="mine" readonly aria-label="Your code"></textarea><button class="btn main" data-go="copy">Copy my code</button></div><div><h3>Import</h3><p>${msg ? `<b>${msg}</b>` : `Paste the code here. Importing replaces ${who}’s progress on this device.`}</p><textarea id="theirs" aria-label="Paste a code" placeholder="Paste a code here" autocomplete="off"></textarea><div class="acts"><button class="btn soft" data-go="fetch">Paste</button><button class="btn soft" data-go="paste">Use this code</button></div></div></div>`, 'wide'); $('mine').value = toCode(save); }
  function fetch1() { const t = $('theirs'), put = v => { if (v) { t.value = v.trim().slice(0, 8000); Sound.go('ui'); } else { t.focus(); t.placeholder = 'Press and hold here, then choose Paste'; } }; if (app && app.paste) put(app.paste()); else if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(put, () => put('')); else put(''); }
  function copy() { const t = $('mine'); if (app && app.copy && app.copy(t.value)) { card.querySelector('[data-go=copy]').textContent = 'Copied'; return; } let ok = false; t.focus(); t.select(); t.setSelectionRange(0, t.value.length); try { ok = document.execCommand('copy'); } catch (e) { /* no clipboard */ } const say2 = y => { const b = card.querySelector('[data-go=copy]'); if (b) b.textContent = y ? 'Copied' : 'Press and hold the code to copy it'; }; if (ok) say2(true); else if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(() => say2(true), () => say2(false)); else say2(false); }
  function paste() { const p = fromCode($('theirs').value); if (!p) { Sound.go('no'); moveCard('Invalid code. Copy the entire code and try again.'); return; } p.name = save.name; root.players[root.who] = save = p; keep(); Sound.go('medal'); if (screen === 'map' || screen === 'play') map(); else title(); toast(`<img src="${pic('pom')}" alt=""><span><b>Progress imported</b>You’re ready to play.</span>`); }
  function overCard() { ask(`<h2>Start ${nameOf(save, root.who).replace(/[<>&]/g, '')} over?</h2><p>This permanently clears this player’s scores, collectibles, prizes and unlocks. Other players keep their progress.</p><div class="acts"><button class="btn main" data-go="settings">Keep everything</button><button class="btn soft" data-go="wipe">Start over</button></div>`, ''); }

  function secrets() { ask(`${top(`Secrets, ${found()} of ${TOLD.length}`, '<em class="tip">Drag to explore the edges. Pinch to zoom.</em>')}<div class="scroll"><div class="secrets">${TOLD.map(k => save.eggs[k] ? `<div class="got">${svg('star')}<span><b>${SECRETS[k][0]}</b></span></div>` : `<div>${svg('eye')}<span>${SECRETS[k][1]}</span></div>`).join('')}</div></div>`, 'wide'); if (screen === 'play') paused = true; }

  /* ---------------- the trophy shelf ---------------- */
  const TROPHY = [['The Great Pom', 'Call him once in every level of the house.', 'Something very large happens.'], ['Lights out', 'The house glows in the dark.', 'Something very dark happens.'], ['The Great Pom in Space', 'He answers on the far side too.', 'Something very heavy happens.'], ['Seven new constellations', 'Bunnies leave trails across a new sky.', 'Something happens to the sky.'],
    ['The Great Pom at Sea', 'He makes a very large splash.', 'Something very large gets wet.'], ['Night swimming', 'After dark, the water glows.', 'Something happens to the water.'], ['The Great Pom Live', 'His burst freezes the action.', 'Something very large is on every channel.'], ['The old projector', 'Every channel shows an old film.', 'Something happens to the picture.'],
    ['The Great Pom in Bloom', 'His burst makes plants grow.', 'Something very large comes through a very small door.'], ['Midsummer night', 'The yard after dark, with fireflies.', 'Somebody switches off the sun.'], ['The Magnetic Pom', 'Everything on the door is drawn to him.', 'Something very large sticks to the fridge.'], ['Midnight snack', 'The kitchen is dark and the fridge is open.', 'Somebody opens the door.']];
  function trophyPic(c, i, got = has(i)) {
    const z = 168, q = c.getContext('2d'); c.width = c.height = z;
    if (i > 3 && i % 2) { const s = z / 1.12, sp = Art.badge(i); q.drawImage(sp.c, z / 2 - sp.w * s / 2, z / 2 - sp.h * s / 2, sp.w * s, sp.h * s); }
    else if (i % 2 === 0) { const s = z / 5, at = (sp, x, y, a) => { q.save(); q.translate(z / 2 + x * s, z * .735 + y * s); q.rotate(a); q.drawImage(sp.c, -sp.w / 2 * s, -sp.h / 2 * s, sp.w * s, sp.h * s); q.restore(); }; for (const [x, y, a, e] of Art.EARS.pom) at(Art.ear('pom', e), x, y, a); at(Art.body('pom', 1.15), 0, 0, 0); if (got) at(Art.face('pom', 1.15, 'calm'), 0, 0, 0); if (i === 2) at(Art.helmet('pom'), 0, 0, 0); if (i > 3) { const H = Art.hat(GIFTS[i / 2][0]), k = s * 2.2; q.save(); q.translate(z / 2, z * .735 - 1.2 * s); q.drawImage(H.c, -H.w / 2 * k, -H.h / 2 * k - .3 * k * .7, H.w * k, H.h * k); q.restore(); } }
    else { const s = z / 1.5, sp = i === 1 ? Art.stickon(0) : null; if (sp) q.drawImage(sp.c, z / 2 - sp.w * s / 2, z / 2 - sp.h * s / 2, sp.w * s, sp.h * s); else { const C = Art.CHART[2], k = z / 3.1, P = C.pts.map(([x, y]) => [z / 2 + x * k, z * .56 - y * k]); q.strokeStyle = '#8fb4ff'; q.lineWidth = 4; q.beginPath(); C.join.forEach(([a, b]) => { q.moveTo(...P[a]); q.lineTo(...P[b]); }); q.stroke(); P.forEach(([x, y]) => { Art.star(q, x, y, 17, '#5a74c8'); Art.star(q, x, y, 13, '#ffe28a'); }); } }
    if (!got) { q.globalCompositeOperation = 'source-in'; q.fillStyle = '#cdb9c6'; q.fillRect(0, 0, z, z); }
  }
  function shelf() {
    if (screen === 'play') paused = true; const T = IDS.map(tally), bar = ([n, of], what) => `<div class="bar"><i style="width:${Math.round(n / of * 100)}%"></i><em>${n} of ${of} ${what}</em></div>`;
    const cell = i => { const c = i >> 1, what = PRIZES[i].what, got = has(i), W0 = TROPHY[i], k = i % 2 ? LOOK[c] : ''; return `<div class="prize ${got ? 'got' : ''}"><canvas data-trophy="${i}"></canvas><div><b>${got ? W0[0] : what === 'pom' ? 'Every pompom' : 'Every star'}</b><span>${got ? W0[1] : W0[2]}</span>${bar(T[c][what], what === 'pom' ? 'pompoms' : 'stars')}</div>${got ? `<div class="tools">${k ? `<button class="tog" data-go="look" data-k="${k}" aria-pressed="${!!save[k]}" aria-label="${W0[0]}">${save[k] ? 'On' : 'Off'}</button>` : ''}<button class="ico" data-go="rewatch" data-n="${i}" aria-label="Watch it again">${svg('film')}</button></div>` : ''}</div>`; };
    const medal = (w, what, two) => { const n = showNo(w, what, two), got = !!save.story[n], [a, b] = sweep(w, what, two), name = `${what === 'pom' ? 'Pompoms' : 'Stars'} ${Shows.PLACE[roomFor({ world: w })]}, Round ${two + 1}`; return `<button class="med ${got ? 'got' : ''}" data-go="encore" data-n="${n}" ${got ? '' : 'disabled'} aria-label="${name}: ${got ? 'watch it again' : `${a} of ${b}`}">${what === 'pom' ? `<img src="${pic('pom')}" alt="">` : svg('star')}<em>${got ? '' : `${a}/${b}`}</em></button>`; }, spots1 = c => `<div class="spots">${PLACES.filter(w => camp({ world: w }) === c).map(w => `<div><b>${WORLDS[w].name}</b><i>1</i>${medal(w, 'pom', 0)}${medal(w, 'star', 0)}<i>2</i>${medal(w, 'pom', 1)}${medal(w, 'star', 1)}</div>`).join('')}</div>`;
    const small = c => { const C = CAMPS[c], all = T[c].sock[0] === T[c].sock[1]; return `<div class="prize small ${c && all ? 'got' : ''}"><img src="${pic(C.thing === 'letter' ? 'letterD' : C.thing)}" alt=""><div><span>${c === 0 ? 'Find all three socks in a room to unlock a Sock Drawer level.' : c === 1 ? 'Find all 12 buttons to undo one shot per Round 1 level.' : all ? GIFTS[c][2] : `All ${T[c].sock[1]} unlock a hat and a launcher.`}</span>${bar(T[c].sock, C.many)}</div></div>`; };
    ask(`${top('Trophy shelf', `<span class="decos">Decorations <button class="tog" data-go="deco" aria-pressed="${!!save.deco}" aria-label="Pompoms and constellations in the levels">${save.deco ? 'On' : 'Off'}</button></span>`)}<div class="scroll shelf">${CAMPS.map((C, c) => `<div class="row6"><h3>${C.name}</h3>${cell(c * 2)}${cell(c * 2 + 1)}${small(c)}${spots1(c)}</div>`).join('')}</div><p class="dare ${golden() ? 'got' : ''}">${svg('star')}${crowned() ? 'All 12 trophies! Check out the rainbow title.' : golden() ? 'Your title is gold. Win all 12 trophies for one last surprise.' : 'Win all four trophies in The House and The Far Side to turn the title gold.'}</p>`, 'wide'); card.querySelectorAll('[data-trophy]').forEach(c => trophyPic(c, +c.dataset.trophy));
    const at = card.querySelectorAll('.row6')[screen === 'map' ? camp({ world: tab }) : screen === 'play' ? camp(level) : 0]; if (at) at.parentNode.scrollTop = at.offsetTop - at.parentNode.offsetTop;
  }
  /* the scene, and then what it means */
  function prize(p) {
    const i = PRIZES.indexOf(p), was = golden(), was2 = crowned(); if (i < 0) return; part = 'one';
    story(p.tale, () => { map(DEFS[frontier(p.half)].world); prizeCard(i, !was && golden() ? 1 : !was2 && crowned() ? 2 : 0); });
  }
  function prizeCard(i, gold) {
    const W0 = TROPHY[i], TXT = ['Tap the pompom next to Restart to call him once per level in The House. Assisted scores don’t count.', 'Every room in the house glows in the dark now. The switch is on the trophy shelf.', 'Call him once per level in The Far Side. He’s so big he has his own gravity.', 'You’ve filled the sky with constellations. Toggle them on the trophy shelf.',
      'Call him once per level in High Tide. His splash can capsize a boat.', 'The water now glows in the dark. Toggle night swimming on the trophy shelf.', 'Call him once per level in Channel Hopping. His burst briefly freezes the action.', 'Every channel is an old film now, scratches and all. The switch is on the trophy shelf.',
      'Call him once per level in the yard. He grows plants under the robots.', 'It is always a summer night in the yard now. The switch is on the trophy shelf.', 'Call him once per level on the fridge. Even pinned objects fly toward him.', 'The kitchen is dark and somebody has left the fridge open. The switch is on the trophy shelf.'];
    ask(`<h2>${W0[0]}</h2><canvas data-trophy="${i}" class="won"></canvas><p>${TXT[i]}</p>${gold ? `<p class="dare got">${svg('star')}${gold === 2 ? 'You won all 12 trophies!' : 'You won all four trophies in The House and The Far Side!'} Check out the title screen.</p>` : ''}<div class="acts">${i % 2 ? `<button class="btn soft" data-go="look" data-k="${LOOK[i >> 1]}" data-v="0">${['Lights back on', 'Put them away', 'Switch it off', 'Back to color', 'Back to daylight', 'Shut the fridge'][i >> 1]}</button><button class="btn main" data-go="look" data-k="${LOOK[i >> 1]}" data-v="1">${['Leave them off', 'Leave them up', 'Leave it glowing', 'Leave it running', 'Stay up late', 'Leave it open'][i >> 1]}</button>` : `<button class="btn soft" data-go="shut">${svg('grid')}Levels</button><button class="btn main" data-go="trypom" data-n="${i}">${svg('next')}Try him now</button>`}</div>`, 'prizecard'); card.querySelectorAll('[data-trophy]').forEach(c => trophyPic(c, i));
  }

  let model = 'fluff', rack = 'hats';
  function thumbOf(c, sp, z = 140) { const q = c.getContext('2d'), k = z / Math.max(sp.w, sp.h); c.width = sp.w * k; c.height = sp.h * k; q.drawImage(sp.c, 0, 0, c.width, c.height); }
  /* a question mark for what is still locked, and a plain "none" sign for a bare head */
  function blankOf(c, k) { const q = c.getContext('2d'), z = 140; c.width = c.height = z; q.lineCap = 'round'; if (k === '?') { q.fillStyle = 'rgba(90,40,80,.13)'; q.beginPath(); q.arc(70, 70, 56, 0, TAU); q.fill(); Art.txt(q, '?', 70, 72, 74, '#a98fa6'); return; } q.strokeStyle = '#b79fb0'; q.lineWidth = 11; q.beginPath(); q.arc(70, 70, 44, 0, TAU); q.moveTo(40, 100); q.lineTo(100, 40); q.stroke(); }
  function dress() {
    const kinds = Object.keys(NAME), hats = rack === 'hats', all = hats ? HATS : FORKS; if (!met(model)) model = 'fluff'; const on = hats ? save.wear[model] || '' : save.wear.launcher || 'fork', have = k => k === '' || (all[k][2] ? !!save.own[k] : all[k][1] === 0 && k !== 'night' || save.own[k] || k === 'night' && save.eggs.night);
    const cell = k => k === 'night' && !have(k) ? '<button disabled aria-label="A secret hat"><canvas data-t="?"></canvas><span>Locked</span><em>A secret</em></button>' : k && all[k][2] && !have(k) ? `<button disabled aria-label="Locked. Find all ${HID[all[k][2]].length} ${CAMPS[all[k][2]].many} to win it"><canvas data-t="?"></canvas><span>Locked</span><em><img src="${pic(CAMPS[all[k][2]].thing === 'letter' ? 'letterD' : CAMPS[all[k][2]].thing)}" alt="">Find all ${HID[all[k][2]].length}</em></button>` : `<button data-go="wear" data-k="${k}" aria-pressed="${on === k}" class="${!have(k) && purse() < all[k][1] ? 'far' : ''}"><canvas data-t="${k}"></canvas><span>${k ? all[k][0] : 'Nothing'}</span>${have(k) ? '' : `<em><img src="${pic('pom')}" alt="">${all[k][1]}</em>`}</button>`;
    ask(`${top('Dress-up box', `<div class="seg"><button data-go="rack" data-k="hats" aria-pressed="${hats}">Hats</button><button data-go="rack" data-k="forks" aria-pressed="${!hats}">Launchers</button></div>${money()}`)}${hats ? `<div class="heads many">${kinds.map(k => `<button data-go="model" data-k="${k}" aria-pressed="${k === model}" ${met(k) ? '' : 'disabled'} aria-label="${met(k) ? NAME[k] : 'Still hidden'}"><canvas data-face="${k}"></canvas></button>`).join('')}</div>` : ''}<div class="scroll shopwrap"><div class="shop">${(hats ? [''] : []).concat(Object.keys(all)).map(cell).join('')}</div></div>`, 'wide');
    card.querySelectorAll('[data-face]').forEach(c => portrait(c, c.dataset.face, !met(c.dataset.face), true)); card.querySelectorAll('[data-t]').forEach(c => { const k = c.dataset.t; if (k && k !== '?') thumbOf(c, hats ? Art.hat(k) : Art.launcher(k)); else blankOf(c, k); }); if (screen === 'play') paused = true;
  }
  function wear(k) {
    const hats = rack === 'hats', all = hats ? HATS : FORKS, cost = k ? all[k][1] : 0, owned = !k || !cost || save.own[k]; if (!owned) { if (purse() < cost) { Sound.go('no'); return; } save.spent += cost; save.own[k] = 1; Sound.go('buy'); buzz([14, 30, 24]); }
    if (hats) { if (k) save.wear[model] = k; else delete save.wear[model]; if (k && met(model)) Sound.go('say', model, 'yay'); } else { save.wear.launcher = k; if (k === 'tuning') Sound.go('tuning'); } keep(); dress();
  }

  /* ---------------- a new fort every day ---------------- */
  function daily() {
    const n = today(), D = window.Daily && Daily.of(n); if (!D) { toast('<span><b>No fort today</b></span>'); return; } const b = save.daily[n]; let run = 0; for (let k = b ? n : n - 1; save.daily[k]; k--) run++; const when = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    ask(`${top('Fort of the Day', `<span class="purse">${when}</span>`)}<h2>${D.name}</h2><div class="heads">${D.q.split(' ').map(k => `<canvas data-face="${k}" style="width:3.7em;height:3.7em"></canvas>`).join('')}</div>${b ? tufts(b.t) + `<p>Your best today: ${num(b.s)}</p>` : '<p>You have until midnight to beat today’s fort.</p>'}${run > 1 ? `<p class="dare got">${svg('star')}${run} days in a row</p>` : ''}<div class="acts"><button class="btn main" data-go="today">${svg('next')}${b ? 'Play again' : 'Play'}</button></div>`, 'wide'); card.querySelectorAll('[data-face]').forEach(c => portrait(c, c.dataset.face));
  }
  function playDaily() { const n = today(), D = Daily.of(n), lv = Levels.build(D, 900); play(-1, { mode: 'daily', day: n, lv: { ...lv, room: D.room, goals: D.goals, goal: null } }); }

  function pauseCard() { ask(`<h2>Paused</h2><p>${level.name}</p>${level.goal ? `<p class="dare ${save.chal[level.key] ? 'got' : ''}">${svg('star')}${dare()}</p>` : ''}${sockLine()}<div class="acts"><button class="btn soft" data-go="map">${svg('grid')}Levels</button><button class="btn soft" data-go="again">${svg('redo')}Restart</button><button class="btn main" data-go="resume">${svg('next')}Resume</button></div><div class="foot"><button class="btn soft" data-go="guide">${svg('book')}Bunny guide</button><button class="btn soft" data-go="settings">${svg('gear')}Settings</button><button class="btn soft" data-go="secrets">${svg('eye')}Secrets</button></div>`, 'pause'); }
  function pause() { if (screen !== 'play' || !shade.hidden || ended || sim.over) return; paused = true; clearTouch(); Sound.duck(true); pauseCard(); }

  /* ---------------- the bunny guide ---------------- */
  const GOOD = { fluff: 'Goes up and over walls', clod: 'Smashes wood', achoo: 'Blows cardboard away', zip: 'Shocks through metal', shimmer: 'Shreds glass', tacky: 'Pulls towers down', pocket: 'Pulls targets together', squelch: 'Sinks ships', rerun: 'Repeats your shot', turnip: 'Lifts from below', polly: 'Attracts metal' };
  function portrait(c, k, dark, hat) {
    const q = c.getContext('2d'), z = 200; c.width = c.height = z; const r = BUNNY[k].r, s = z / (hat ? 2.1 : 1.9), at = (sp, x, y, a, m = 1) => { q.save(); q.translate(z / 2 + x * s, z * (hat ? .7 : .69) + y * s); q.rotate(a); q.drawImage(sp.c, -sp.w / 2 * s * m, -sp.h / 2 * s * m, sp.w * s * m, sp.h * s * m); q.restore(); };
    const ears = f => { for (const [ex, ey, er, e, front] of Art.EARS[k]) if (!!front === f) at(Art.ear(k, e), ex, ey, er); }; ears(false); at(Art.body(k, r), 0, 0, 0); if (!dark) at(Art.face(k, r, 'calm'), 0, 0, 0); ears(true);
    if (dark) { q.globalCompositeOperation = 'source-in'; q.fillStyle = '#cdb9c6'; q.fillRect(0, 0, z, z); } else { const w = hat && save.wear[k], u = Math.min(1.5, r / .43); if (w) at(Art.hat(w), 0, -(Art.TOP[k] * r + .3 * u), -.06, u); }
  }
  const met = k => k === 'fluff' || !!save.seen[k];
  function guide() {
    ask(`<div class="head"><h2>Bunny guide</h2><em class="tip">Tap a bunny to watch the trick.</em><button class="ico" data-go="paused" aria-label="Back">${svg('shut')}</button></div><div class="crew seven">${Object.keys(NAME).map(k => `<button data-go="show" data-k="${k}" ${met(k) ? '' : 'disabled'}><canvas data-face="${k}"></canvas><span><b>${met(k) ? NAME[k] : 'Still hidden'}</b>${met(k) ? `<em>Tap to ${ACT[k]}</em>${GOOD[k]}` : ''}</span></button>`).join('')}</div>`, 'guide');
    card.querySelectorAll('[data-face]').forEach(c => portrait(c, c.dataset.face, !met(c.dataset.face)));
  }
  /* a lesson watched from the guide, with the level kept as it was */
  function showOff(k) {
    const h = { level, li, sim, trail, old, shown, loadT, hops, r: roomNow, base, eggd, helped, fx, goals, stood };
    teach(k, h.r, () => { show('play'); ({ level, li, sim, trail, old, shown, loadT, hops, base, eggd, helped, fx, goals, stood } = h); parts = []; faces.clear(); aim = null; acc = 0; ended = 0; focus = null; view = null; intro = 0; slow = 1; band = { x: 0, y: 0, vx: 0, vy: 0 }; stay.t = -9; fit(); snapCam(); $('pts').textContent = num(shown); paused = true; Sound.duck(true); guide(); });
  }

  const LOST = ['The robots win this one', 'Vacuumed', 'Swept away', 'Back under the couch'], WHO = { mini: 'little one', sweeper: 'sweeper', max: 'big one', fan: 'fan', hover: 'hoverer', scrap: 'armored robot', upright: 'Upright', wetvac: 'Wet Vac', bigvac: 'Vacuum of Space', diver: 'diver', mower: 'mower', octo: 'Deep Cleaner', promo: 'infomercial', rideon: 'Ride-On', icer: 'Ice Maker', saucer: 'saucer' };
  /* how close it was, and the one thing most worth knowing */
  function closeness() {
    const up = sim.bots.filter(b => !b.out), all = level.bots.length, chief = up.find(b => boss(b.k)), one = up.length === 1 ? up[0] : null; let a;
    if (one && one.hp / one.max < .4) a = `<b>So close.</b> One robot left, and it was down to its last bolt.`; else if (chief && up.length === 1) a = `Only the ${WHO[chief.k]} was left, with <b>${Math.max(1, Math.round(100 * chief.hp / chief.max))}%</b> of its strength.`; else if (one) a = `<b>One robot left.</b> Watch the ${WHO[one.k]}.`; else if (up.length > all || sim.bots.some(b => b.fresh)) a = `<b>${up.length} robots left.</b> Watch for reinforcements.`; else a = `You knocked out <b>${all - up.length} of ${all}</b> robots.`;
    const crack = sim.items.find(o => o.weak), dock = sim.docks().length, T = [];
    if (dock && sim.kos && sim.kos.length > all - up.length) T.push('The charger keeps bringing them back. Break it first.'); if (crack) T.push('Aim for the cracked piece. It takes less force to break.'); if (sim.items.some(o => o.style === 'switch') && sim.floatT < 0) T.push('Hit the red switch to turn off gravity for a moment.'); if (sim.items.some(o => o.k === 'window')) T.push('Shatter the window to pull nearby robots out of the station.'); if (sim.level.drain && !sim.level.drain.on) T.push('Knock out the plug to open the drain.'); if (level.globe) T.push('Aim low to roll around the inside of the globe.'); if (level.tunnels && !sim.stat.warps) T.push(level.cartoon ? 'That tunnel is only painted on. Try it anyway.' : 'Aim through one sock to shoot out of the other.'); const st = q => !sim.stat.pressed && sim.items.some(o => o.style === q); if (st('faucet')) T.push('Hit the faucet to change the water level.'); if (st('pause')) T.push('Hit Pause to freeze the fort for a moment.'); if (st('buzzer')) T.push('Try the buzzer. It opens trapdoors and starts conveyor belts.'); if (st('poles')) T.push('Hit the magnet switch to shake things loose.'); if (st('cloud')) T.push('Hit the cloud to water all the seeds at once.'); else if (sim.items.some(o => o.k === 'pip')) T.push('Hit a seed to grow a plant under the fort.'); if (sim.ropes && sim.ropes.some(r => !r.cut)) T.push('A bunny can snap a rope by flying through it.'); if (sim.sea && !sim.stat.dunked && up.some(b => !BOT[b.k].wet && !b.spec?.wet)) T.push('Most robots short out underwater. Try knocking them in.'); if (level.quake) T.push('Crack a support and let the next footstep finish the job.');
    if (!sim.stat.taps && sim.shots > 1) T.push('Tap after launch to use a bunny’s special power.'); if (sim.items.some(o => ['superball', 'bowling', 'boulder', 'bearing'].includes(o.k))) T.push('Nudge a ball toward a row of robots.'); if (level.bots.some(b => b.k === 'fan')) T.push('Fans only blow forward. Come in from above.'); T.push('Pull all the way back for a powerful shot.', 'Try knocking out the support beneath a robot.', 'Roll a bunny off a ledge onto a robot below.');
    return [a, T[(save.fails[level.key] || 0) % Math.min(T.length, 3)]];
  }
  function results(win) {
    paused = true; hold = null; Sound.duck(true); const id = level.id, key = level.key, first1 = mode === 'one'; $('bRew').hidden = true;
    if (!win) {
      const F = save.fails, n = F[key] = (F[key] || 0) + 1; keep(); Sound.go('lose'); const stuck = first1 && n >= 5 && !done(li) && !CAMPS.some(c => c.last === id) && !side(level), [how, tip] = closeness(), wand = first1 && buttons() === BUTTONS.length && !fx.rewound;
      ask(`<h2>${LOST[n % LOST.length]}</h2><p>${how}</p><p>${tip}</p><div class="acts"><button class="btn soft" data-go="map">${svg('grid')}Levels</button>${wand ? `<button class="btn soft" data-go="takeback">${svg('rew')}Take it back</button>` : n >= 3 && !helped ? `<button class="btn soft" data-go="gift">Take a spare bunny</button>` : ''}<button class="btn main" data-go="again">${svg('redo')}Try again</button></div>${n >= 3 && !helped && !wand ? '<p class="dare">Using a spare limits this run to two pompoms.</p>' : ''}${stuck ? '<button class="link" data-go="skip">Skip this level for now</button>' : ''}`, 'lose'); return;
    }
    const s = sim.score, big = !!sim.stat.pom, just = big, G = goals || [0, 0], store = mode === 'daily' ? save.daily : save.best, slot = mode === 'daily' ? dealt.day : key; let n = 1 + (s >= G[0]) + (s >= G[1]); if (helped) n = Math.min(2, n);
    const was = store[slot], b = was && !was.old ? was : null, rec = !b || s > b.s; if (!just) store[slot] = { s: rec ? s : b.s, t: Math.max(n, was ? was.t : 0) }; save.fails[key] = 0;
    const c = (first1 || mode === 'two') && !big ? level.goal : null, met = !!(c && GOALS[c[0]].ok(sim, c[1])), first = met && !save.chal[key]; if (met) save.chal[key] = 1; if (first) finds(); if (first1 && level.world !== 4) { const nx = DEFS[li + 1]; save.last = nx && camp(nx) === camp(level) && !side(nx) ? nx.id : id; } keep(); Sound.go('win'); buzz([20, 60, 20, 60, 50]);
    const here = CAMPS[mode === 'daily' ? 0 : camp(level)], end = first1 && !big && id === here.last, endNow = end && !save.story[here.end], show1 = (first1 || mode === 'two') && !big && !endNow ? showDue(level.world) : null, gift = first1 && !big && !show1 && !endNow ? due() : null,          // an ending nobody has seen yet goes first; the rest waits on the map
      bonus = level.world === 4 || !DEFS[li + 1] || camp(DEFS[li + 1]) !== camp(level), sib = mode === 'two' && DEFS[li + 1] && DEFS[li + 1].world === DEFS[li].world && save.best[DEFS[li + 1].id], on1 = first1 && !bonus && !end || sib, half1 = first1 && level.boss && !big && place(li) === 10, roomDone = first1 && level.boss && !end && !big && !half1, head = end ? here.won : roomDone ? `${WORLDS[level.world].name}: all clear` : half1 ? `${WORLDS[level.world].name}: halfway` : big ? 'The Great Pom was here' : sim.shots === 1 ? 'One shot!' : 'Level cleared';
    const spare = big ? 'The Great Pom helped. This score won’t be saved.' : sim.spare ? `${sim.spare} spare ${sim.spare > 1 ? 'bunnies' : 'bunny'}, +${num(sim.spare * SPARE)}` : n < 3 && !(helped && n === 2) ? `${num(G[n - 1])} for ${n === 1 ? 'two' : 'three'} pompoms` : level.name;
    ask(`<h2>${head}</h2>${just ? '' : tufts(n, 'big')}<strong id="sum">0</strong><p>${rec && b && !just ? `New best${spare === level.name ? '!' : `. ${spare}`}` : spare}</p>${c ? `<p class="dare ${met ? 'got' : ''}">${svg('star')}${met ? 'Star earned · ' : save.chal[key] ? 'Star already earned · ' : 'Challenge: '}${dare()}</p>` : ''}${sockLine()}${gift ? `<p class="dare got">${svg('star')}That was the last ${gift.what === 'pom' ? 'pompom' : 'star'} ${CAMPS[gift.half].where}.</p>` : ''}${show1 ? `<p class="dare got">${svg('star')}That was the last ${show1.what === 'pom' ? 'pompom' : 'star'} ${Shows.PLACE[roomFor({ world: show1.w })]}${show1.two ? ' in Round 2' : ''}.</p>` : ''}<div class="acts"><button class="btn ${on1 || end || gift || show1 ? 'soft' : 'main'}" data-go="map">${svg('grid')}Levels</button>${gift || show1 ? '' : `<button class="btn soft" data-go="again">${svg('redo')}Again</button><button class="btn soft" data-go="watch">${svg('film')}Watch</button>`}${show1 ? `<button class="btn main" data-go="party">${show1.what === 'pom' ? 'What is that noise?' : 'Look up'}${svg('next')}</button>` : gift ? `<button class="btn main" data-go="prize">${gift.what === 'pom' ? 'What is that rumbling?' : ['Now what?', 'Look up', 'Look at the water', 'Fix the picture', 'Look outside', 'Who opened that?'][gift.half]}${svg('next')}</button>` : end ? `<button class="btn main" data-go="ending">The end${svg('next')}</button>` : on1 ? `<button class="btn main" data-go="next">Next${svg('next')}</button>` : ''}</div>`, 'win');
    const lit2 = [...card.querySelectorAll('.lit')]; lit2.forEach((im, i) => setTimeout(() => { im.classList.add('pop'); if (im.isConnected && screen === 'play') { Sound.go('tuft', i); buzz(16); } }, calm ? 0 : 420 + i * 330));
    if (first) setTimeout(() => { if (screen === 'play' && !shade.hidden) Sound.go('medal'); }, 420 + n * 330 + 150);
    if (half1 && !save.seen['two' + level.world]) { save.seen['two' + level.world] = 1; keep(); setTimeout(() => toast(`<img src="${pic('pom')}" alt=""><span><b>Round 2 is open</b>${camp(level) === 0 && DEFS[li + 11] && !side(DEFS[li + 11]) ? `So is ${WORLDS[DEFS[li + 11].world].name}.` : `The robots rebuilt every fort you’ve cleared: hills, castles, caves, the lot.`}</span>`), 1700); }
    const t0 = performance.now(), sum = $('sum'), D = calm ? 1 : 1100; (function count() { if (!sum.isConnected) return; const t = clamp((performance.now() - t0) / D, 0, 1); sum.textContent = num(s * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(count); })();
    rewind();
  }
  /* The mended remote: play the level again in a blink, up to just before the last throw. */
  function takeBack() {
    clearTouch();
    if (fx.rewound || !sim) return; const log = sim.log.slice(); let cut = -1; log.forEach((e, i) => { if (e[0] === 'L') cut = i; }); if (cut < 0) return; const n = log[cut][1], r = { log: log.slice(0, cut), sim: new Sim(level) }, s = r.sim; while (s.n < n) { feed(r, (x, y) => s.launch(x, y)); s.before(); s.step(); s.after(); s.events.length = 0; } feed(r, (x, y) => s.launch(x, y)); s.events.length = 0; s.after(); s.before();
    sim = s; rep = null; close(); $('hud').hidden = false; fx = { rewound: 1 }; eggd = {}; for (const e of s.log) if (e[0] === 'E') eggd[e[2]] = 1; parts = []; trail = old = trail2 = null; aim = null; ended = 0; focus = null; view = null; acc = 0; slow = 1; slowT = 0; faces.clear(); loadT = -9; stay.t = -9; hops = sim.queue.map(() => ({ t: rand(.5, 4), y: 0 })); $('bRew').hidden = true; Sound.duck(false); Sound.go('stretch', 1); Sound.go('swing'); say(SLING.x + 3, 5, 'Again!', .9, '#ff9ad0'); snapCam();
  }
  function back() {                                                    // the Back gesture on Android, or Escape
    if (screen === 'scene') { endTale(); return true; } if (screen === 'demo') { learned(); return true; } if (screen === 'replay') { unwatch(); return true; }
    if (screen === 'play') { if (!shade.hidden) { const m = card.querySelector('[data-go="resume"],[data-go="paused"],[data-go="shut"],.main[data-go="settings"]'); if (m) m.click(); else press.map(); } else pause(); return true; }
    if (!shade.hidden) { const m = card.querySelector('.main[data-go="settings"]'); if (m) m.click(); else close(); return true; } if (screen === 'map') { camps(); return true; } if (screen === 'camps') { title(); return true; } return false;
  }
  window.dustBack = back; window.dustHide = () => { pause(); Sound.sleep(); }; window.dustShow = () => Sound.wake();

  function whole() {                                                   // in a browser on a phone, fill the screen and lie sideways when allowed
    if (app || !matchMedia('(pointer: coarse)').matches || document.fullscreenElement) return; const d = document.documentElement; if (!d.requestFullscreen) return;
    try { const p = d.requestFullscreen({ navigationUI: 'hide' }); if (p && p.then) p.then(() => { const o = window.screen.orientation; if (o && o.lock) return o.lock('landscape'); }).catch(() => {}); } catch (e) { /* not allowed here */ }
  }
  const press = {
    map: () => { if (mode !== 'daily') part = mode; map(mode === 'daily' ? undefined : level.world); }, again: () => redo(), resume: () => { close(); Sound.duck(false); }, next: () => { let i = li + 1; if (mode === 'one') while (i < DEFS.length && DEFS[i].world === 4) i++; play(i, { mode }); }, skip: () => { save.skip[level.id] = 1; keep(); play(li + 1); },
    gift: () => redo({ gift: 1 }), takeback: takeBack, levels: () => camps(), camps, title, settings, secrets, daily, dress, shut: () => { if (screen === 'play') { if (sim.over) results(sim.over === 'win'); else pauseCard(); } else { close(); if (screen === 'map') comeAndSee(); } },
    who: b => who(+b.dataset.n), move: () => moveCard(), copy, paste, fetch: fetch1, over: overCard, wipe: () => { const name = save.name; root.players[root.who] = save = { ...blank(), name }; keep(); spareCopy(JSON.stringify(root)); title(); }, rack: b => { rack = b.dataset.k; dress(); }, model: b => { model = b.dataset.k; Sound.go('say', model, 'hm'); dress(); }, wear: b => wear(b.dataset.k),
    today: playDaily,
    shelf, prize: () => { const p = due(); if (p) prize(p); else map(); }, party: () => { const q = showDue(level.world) || anyShow(); if (q) party(q); else map(level.world); }, encore: b => { const n = +b.dataset.n, w = tab, from = screen === 'map' && shade.hidden; story(n, () => { map(w); if (!from) shelf(); }); }, deco: () => { save.deco = save.deco ? 0 : 1; keep(); shelf(); Sound.go(save.deco ? 'glow' : 'tick'); }, rewatch: b => { const p = PRIZES[+b.dataset.n], w = tab; story(p.tale, () => { map(w); shelf(); }); }, trypom: b => { const i = +b.dataset.n; close(); play(DEFS.findIndex(d => d.id === ['c10', 'p10', 'd10', 'q10', 'o10', 'i10'][i >> 1])); setTimeout(callPom, 1500); },
    look: b => { const k = b.dataset.k, v = b.dataset.v; save[k] = v === undefined ? save[k] ? 0 : 1 : +v; keep(); if (v === undefined) shelf(); else { close(); comeAndSee(); } if (save[k]) Sound.go('glow'); else Sound.go('tick'); },
    learned, watch, unwatch, guide, paused: pauseCard, show: b => showOff(b.dataset.k), ending: () => { const c = camp(level); story(CAMPS[c].end, () => map(lastPlace(c))); }, skipTale: endTale
  };
  stage.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled || b.id === 'thumb') return; Sound.start(); Sound.go('ui');
    if (b.id === 'bFrame') { resetView(); b.blur(); }
    else if (b.id === 'bPlay') { whole(); part = 'one'; play(Object.keys(save.best).length ? onward() : 0); }
    else if (b.id === 'bPause') pause(); else if (b.id === 'bRedo') redo(); else if (b.id === 'bRew') takeBack(); else if (b.id === 'bPom') callPom(); else if (b.id === 'bHome') camps();
    else if (b.id === 'bTale') { const w = tab; story(taleOf(w), () => map(w)); } else if (b.id === 'bEnd') { const w = tab; story(CAMPS[camp({ world: w })].end, () => map(w)); }
    else if (b.dataset.camp) { const c = +b.dataset.camp, i = DEFS.findIndex(d => d.id === save.last); part = 'one'; map(i >= 0 && camp(DEFS[i]) === c && !side(DEFS[i]) ? DEFS[i].world : DEFS[frontier(c)].world); } else if (b.dataset.mode) { part = b.dataset.mode; map(tab); }
    else if (b.dataset.w) map(+b.dataset.w); else if (b.dataset.l) { whole(); pickLevel(+b.dataset.l); } else if (b.dataset.opt) choose(b.dataset.opt, +b.dataset.v);
    else if (b.dataset.set) { const k = b.dataset.set; opt[k] = opt[k] ? 0 : 1; keep(); if (k === 'music' || k === 'sfx') Sound.set(k, opt[k]); marks(); }
    else if (press[b.dataset.go]) press[b.dataset.go](b);
  });

  /* ---------------- start ---------------- */
  addEventListener('resize', layout); addEventListener('orientationchange', () => setTimeout(layout, 120));
  document.addEventListener('visibilitychange', () => { if (document.hidden) window.dustHide(); else window.dustShow(); });
  const set = document.fonts ? Promise.race([Promise.all(['400 40px "Bagel Fat One"', '800 16px "Nunito"', '700 16px "Nunito"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve(), cloth = Promise.race([Art.diorama ? Art.diorama.ready : 0, new Promise(r => setTimeout(r, 1500))]);        // the first room is painted once its fabrics are here
  Promise.all([set.catch(() => {}), cloth]).then(() => {
    Sound.set('music', opt.music); Sound.set('sfx', opt.sfx); marks();
    layout(); const h = $('logo');
    let pats = 0; h.addEventListener('click', () => { if (screen !== 'title') return; Sound.start(); Sound.go('hit', 'fluff', 12); for (let i = 0; i < 10; i++) add({ k: 'puff', x: base.x + rand(-6, 6), y: rand(7, 9), vx: rand(-2, 2), vy: rand(-1, 2), r: rand(.2, .4), gr: .5, t: 0, life: rand(.6, 1.3), c: ['#f4eef8', '#b9adc6', '#ffffff'][i % 3], drag: 2 }); if (++pats === 5) { pats = 0; Sound.go('say', 'fluff', 'yay'); for (let i = 0; i < 46; i++) add({ k: 'puff', x: base.x + rand(-8, 8), y: rand(6.5, 9.5), vx: rand(-6, 6), vy: rand(-2, 6), r: rand(.2, .6), gr: .8, t: 0, life: rand(.8, 1.8), c: ['#f4eef8', '#ffb443', '#ffffff'][i % 3], drag: 2 }); secret('logo'); } });
    title(); document.body.classList.add('ready');
    if (turned) setTimeout(() => document.body.classList.add('told'), 4200);
    window.Dust = { PLACES, sweep, showDue, anyShow, showNo, party, GAME, CAMPS, HID, RUN, LOOK, camps, camp, crowned, frontier, get giant() { return giant; }, has, due, prize, prizeCard, shelf, callPom, golden, PRIZES, tally, IDS, get glow() { return glow; }, get sim() { return sim; }, get level() { return level; }, get cam() { return cam; }, get base() { return base; }, get screen() { return screen; }, get lesson() { return lesson; }, get rep() { return rep; }, get tale() { return tale; }, get odd() { return odd; }, play, map, title, results, on, get opt() { return opt; }, get root() { return root; }, get mode() { return mode; }, get fx() { return fx; }, get eggd() { return eggd; }, get goals() { return goals; }, get hold() { return hold; }, set hold(v) { hold = v; }, toCode, fromCode, adopt, settings, secrets, dress, daily, playDaily, takeBack, poke, secret, onward, SECRETS, stamp: (...a) => stamp(...a), setSave(o) { const r = adopt(o); root = r; save = r.players[r.who]; Object.assign(opt, r.set); }, setOdd(o) { Object.assign(odd, o); }, enterRoom, fire, story, teach, watch, unwatch, turnPage, toScreen, spotOf: (x, y) => turned ? [innerWidth - (y + off[1]), x + off[0]] : [x + off[0], y + off[1]], get save() { return save; }, tickBy, draw: () => { if (screen === 'scene') paintTale(); else draw(); }, get parts() { return parts; }, get clock() { return clock; }, get pace() { return PACE; }, eyesAt, trainAt, starTrain, antAt, get lost() { return lost; } };
    requestAnimationFrame(frame);
  });
})();
