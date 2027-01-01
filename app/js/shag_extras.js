/* Dust-Up, The Shag Lodge: everything main.js has to be told about it. What is said and heard when something happens (Lodge5.on), what each lesson is called (Lodge5.teach) and which level gives it, the dirty secrets (Lodge5.poke), the keys, the sweatband, the ski poles, the badge, and the mirror ball that comes with the second prize.
   Also which places and stories are the lodge's, its half of the progress code, the word that it is open, and the colors of its places on the map.
   It comes before main.js, which asks for Lodge5 by name; see patches.js. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, txt, mix, alpha } = Art, { oval, box, svg, fill, ink, inside, cel, curve, pill } = Art.cel, { P2, line } = Art.big, K = Art.kit, { make } = K, { brass, wood } = Art.lodge.kit, { sin, cos, PI, min, max, abs, floor, round, random } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); }, INK = '#2c1b12';
  const one = a => a[random() * a.length | 0], { camp, place: W0, room: R0, tale: T0, batch } = window.Sim.LODGE;

  /* ---------------- lessons ---------------- */
  const any = k => lv => lv.items.some(o => o.k === k), bot = k => lv => lv.bots.some(o => o.k === k);
  const teach = {
    merkin: ['Meet Merkin', 'All wool and nothing underneath. Tap and she fills whatever hole she’s in, and she stays that big. She’s a grower, not a shower.'],
    quilt5: ['Quilted for her pleasure', 'Quilting throws a bunny back harder than she came. The dots show you where.'],
    static5: ['Rub one out', 'Rub along the shag until she crackles, then touch some brass. A doorknob only opens for a shock. Knocking does nothing.'],
    humper5: ['Meet Humper', 'He’s padded front and rear, and he likes it when you try. The only way to do him in is the button on top, so land on it.'],
    bed5: ['Make some waves', 'Come down hard on one end of a waterbed and whoever is on the other end goes up.'],
    rug5: ['Roll it out', 'Give the rug a knock and it rolls out, over anybody in the way. Then it’s a floor. Whoever’s under it is safe there.'],
    lamp5: ['Up and down, up and down', 'Lava lamps carry them up and down. They keep their own time and start with your first throw, so watch one go around first.'],
    skid5: ['Meet Skidmark', 'He leaves a stripe wherever he goes, and it holds. Let him lay it where you need it, then stop him.'],
    cork5: ['One touch and it pops', 'That bottle’s been shaken all night. Touch it and the cork goes, dead straight, right through a bead curtain. A bunny gets her ears caught in one.'],
    light5: ['Eye contact', 'An electric eye opens what it’s wired to when light stays on it. This lamp’s in a boat: tip the boat, and the light goes somewhere else.'],
    hair5: ['It grows on you', 'Roll a ball of hair down the shag and it picks up everything on the way. The further it goes, the bigger and heavier it gets.'],
    lift5: ['Going up', 'The ski lift never stops. Whatever’s in the basket goes up, and at the top it gets tipped out.'],
    shove5: ['He’s not picky', 'Whatever Humper bumps into gets humped. Balls too, and they go a lot further than you do.'],
    spin5: ['Spin the bottle', 'It goes round and round, and one touch sends the cork wherever it’s pointing. Merkin’s soft enough to hold it still.'],
    boat5: ['Motorboating', 'Pop the bottle on the back and she’s off. She stops dead on the other side. Whatever’s on board doesn’t.']
  };
  const seen = { quilt5: any('quilt5'), static5: any('knob5'), humper5: bot('humper'), bed5: any('waterbed5'), rug5: any('rugroll5'), lamp5: any('lavablob5'), skid5: bot('skid'), light5: lv => lv.items.some(o => o.glow5), cork5: any('fizz5'), hair5: any('fuzz5'), lift5: any('gondola5'), shove5: lv => lv.id === 'sh8', spin5: lv => lv.items.some(o => o.style === 'spinner5'), boat5: any('dinghy5') };

  /* ---------------- when something happens ---------------- */
  const on = (e, G) => {
    const { say, add, rand, buzz, cam, dust, clock, Sound, fx, faces } = G, k = e.e, ring = (c, r = 1, x = e.x, y = e.y) => add({ k: 'ring', x, y, r: .2, gr: r, t: 0, life: .38, c, flat: 1 }), sparks = (n, c, v = 6, x = e.x, y = e.y) => rep(n, () => { const a = rand(0, TAU), q = rand(v * .4, v); add({ k: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q, t: 0, life: rand(.16, .36), c, drag: 3 }); }), now = (n, t) => { if (clock - (fx[n] || -9) < t) return false; fx[n] = clock; return true; };
    if (k === 'boing5') { Sound.go('boing5', e.n); ring('#fff2c8', 1); buzz(14); if (e.n === 1 && now('b5', 5)) say(e.x, e.y + .9, one(['Boing!', 'Sproing!', 'Ooh, firm']), .62, '#ffe0a0'); else if (e.n > 1) say(e.x, e.y + .9, one(['Again!', 'And again!', 'Harder!']), .66, '#ffe0a0'); }
    else if (k === 'static5') { Sound.go('static5'); sparks(9, '#bfe8ff', 5); say(e.x, e.y + .9, one(['Tingly!', 'All charged up', 'Hair’s on end']), .6, '#dff4ff'); buzz([8, 14, 8, 14, 8]); }
    else if (k === 'jolt5') { /* drawn from sim.jolt5 */ }
    else if (k === 'shock5') { Sound.go('shock5'); sparks(16, '#bfe8ff', 9); ring('#ffffff', 1.6); cam.shake = max(cam.shake, .16); buzz([30, 20, 30]); if (e.opened) say(e.x, e.y + 1, one(['Open sesame', 'That’s the spot!', 'Come on in']), .74, '#ffe28a'); else if (e.n) say(e.x, e.y + 1, one(['Zzzap!', 'Shocked!', 'Curly now']), .74, '#dff4ff'); }
    else if (k === 'earthed5') { Sound.go('fizzle5'); say(e.x, e.y + 1, one(['Mood killer', 'Went cold', 'Lost it']), .7, '#bfe0d8'); buzz(10); }
    else if (k === 'clunk5') { Sound.go('clunk5'); if (now('c5', 2.4)) say(e.x, e.y + .8, one(['Clunk', 'Nobody’s home', 'Didn’t feel a thing']), .55, '#f4e2ba'); }
    else if (k === 'boff5') { Sound.go('boff5'); dust(e.x, e.y, 3, 1.6, .16, '#f4e8d1'); if (now('f5', 2.2)) say(e.x, e.y + .9, one(['Pfff', 'Do that again', 'All padding']), .58, '#f4e2ba'); }
    else if (k === 'press5') { Sound.go('press5'); ring('#ffc857', 1.5); cam.shake = max(cam.shake, .2); buzz(36); say(e.x, e.y + 1, one(['Right on the button!', 'On top!', 'Off he goes']), .76, '#ffe28a'); }
    else if (k === 'hump5') { Sound.go('hump5'); if (now('h5', 3.6)) say(e.x, e.y + .9, one(['Pardon me', 'Again?', 'Buy me dinner first']), .5, '#f4e2ba'); }
    else if (k === 'slosh5') { Sound.go('slosh5', min(1, e.a / 12)); cam.shake = max(cam.shake, e.a * .018); buzz([18, 20, 12]); if (now('s5', 1.6)) say(e.x, e.y + 1.1, e.a > 6 ? one(['Surf’s up!', 'Whoa!', 'Big finish!']) : 'Slosh', e.a > 6 ? .8 : .5, '#c8f4f0'); }
    else if (k === 'unroll5') { Sound.go('unroll5'); buzz(24); } else if (k === 'unrolled5') { Sound.go('rugflop5'); dust(e.x, e.y, 7, 2.4, .24, '#e08a48'); } else if (k === 'under5') { if (now('u5', 1)) say(e.x, e.y + 1.1, one(['Swept under', 'Never happened', 'What robot?']), .6, '#f4e2ba'); }
    else if (k === 'eye5') { Sound.go('eye5'); ring('#c8ffb0', 1.4); buzz([14, 30, 24]); say(e.x, e.y - 1, one(['Seen it!', 'Eye-opener', 'I can’t unsee that']), .7, '#d8ffc0'); }
    else if (k === 'wedged5') { Sound.go('wedge5'); if (now('w5', 1)) say(e.x, e.y + 1.3, one(['Snug!', 'Tight fit', 'Full!']), .72, '#ffe28a'); buzz(26); }
    else if (k === 'pop5') { Sound.go('cork5'); buzz([26, 14, 10]); ring('#fffbe8', 1.1); rep(16, () => { const a = e.a + rand(-.5, .5), v = rand(3, 9); add({ k: 'goo', x: e.x, y: e.y, vx: cos(a) * v, vy: sin(a) * v, r: rand(.05, .13), t: 0, life: rand(.3, .7), gy: -12, c: one(['#fffbe8', '#ffe9a8', '#ffffff']) }); }); say(e.x, e.y + .9, one(['Pop!', 'Premature!', 'Sorry!']), .74, '#ffe28a'); }
    else if (k === 'beads5') { Sound.go('beads5'); if (now('d5', 3)) say(e.x, e.y + .9, one(['My ears!', 'Tangled!', 'Not again']), .56, '#f4e2ba'); }
    else if (k === 'grow5') { Sound.go('grow5', e.r); dust(e.x, e.y, 3, 1.4, .16, '#c8683a'); if (now('g5', 1.4)) say(e.x, e.y + e.r + .7, one(['It’s growing!', 'Hairy!', 'Bigger!', 'Somebody shave that']), .6, '#ffe0a0'); }
    else if (k === 'tip5') { Sound.go('tip5'); if (now('t5', 6)) say(e.x, e.y + 1.4, one(['Everybody off!', 'Top floor', 'Out you get']), .55, '#f4e2ba'); }
    else if (k === 'vroom5') { Sound.go('vroom5'); cam.shake = max(cam.shake, .22); buzz([20, 10, 40, 10, 40]); rep(14, () => add({ k: 'goo', x: e.x, y: .9, vx: rand(-5, 5), vy: rand(2, 6), r: rand(.05, .14), t: 0, life: rand(.3, .7), gy: -12, c: one(['#fffbe8', '#ffe2b0', '#ffffff']) })); say(e.x, e.y + 1.5, one(['Vroom!', 'Hold on to something!', 'Brrrrrrr!']), .78, '#ffe28a'); }
    else if (k === 'moor5') { Sound.go('moor5'); cam.shake = max(cam.shake, .28); buzz([40, 20, 14]); dust(e.x, e.y, 5, 2.4, .2, '#f4e2ba'); if (now('m5', 1)) say(e.x, e.y + 1.7, one(['Everybody off!', 'Land ho!', 'That was quick']), .66, '#c8f4f0'); }
    else if (k === 'ramup5') { Sound.go('ramup5'); faces.set(e.id, ['mad', clock + .9]); }
    else if (k === 'pound5') { Sound.go('pound5'); cam.shake = max(cam.shake, .42); buzz([60, 20, 20]); dust(e.x - 1.4, e.y + .1, 5, 3, .26, '#d8b890'); dust(e.x + 1.4, e.y + .1, 5, 3, .26, '#d8b890'); }
    else if (k === 'power' && e.p === 'puff5') { Sound.go('puff5'); ring('#fff6dc', 2); dust(e.x, e.y, 9, 3, .24, '#fff2d0'); say(e.x, e.y + 1.3, one(['Fwoomp!', 'Making room', 'She’s a grower']), .7, '#ffe28a'); return false; }
    else return false; return true;
  };
  /* ---------------- one dirty secret in every place: what it is called, how the list puts it, and what happens when somebody pokes the right spot ---------------- */
  const secrets = {
    room69: ['Room 69', 'Somebody is in the room at the end of the hall. Several somebodies. Keep knocking.'],
    owl5: ['Who’s next?', 'There is an owl on the wall of the pit, and he has seen everybody naked. Ask him who.'],
    lostkeys: ['Went down there yourself', 'A lot of keys have gone down Crotch Canyon. Go down there and feel around for some.'],
    cherry5: ['Bottoms up', 'There’s been a cherry in that drink since 1978. High time somebody popped it.']
  };
  const near = (x, y, X, Y, r) => Math.hypot(x - X, y - Y) < r;
  const poke = (room, x, y, G) => {
    const { say, Sound, secret, fx, clock, buzz, cam } = G;
    if (room === R0 && near(x, y, 26.25, 3.1, 2.5)) { fx.knock5 = (fx.knock5 || 0) + 1; Sound.go('hit', 'wood', 11); Sound.go('hit', 'wood', 9); buzz([16, 60, 16]); say(26.25, 6.9, ['Occupied!', 'Still occupied!', 'Get in here!'][(fx.knock5 - 1) % 3], .7, '#ffe28a'); if (fx.knock5 % 3 === 0) { cam.shake = max(cam.shake, .3); Sound.go('say', 'clod', 'yay'); secret('room69'); } return true; }
    if (room === R0 + 1 && near(x, y, -5.6, 9.4, 2.1)) { Sound.go('huh'); say(-5.6, 12.4, ['Who? Who?', 'Him? Again?', 'Everybody. Twice'][(fx.owl5 = (fx.owl5 || 0) + 1) % 3], .7, '#ffe28a'); secret('owl5'); return true; }
    if (room === R0 + 2) for (const [X, Y] of [[4, -2.2], [12.6, -1.9], [22, -2.3]]) if (near(x, y, X, Y, 1.7)) { Sound.go('keys5'); buzz(14); say(X, Y + 1.4, one(['Not mine', 'Finders keepers', 'Sticky!']), .7, '#ffe28a'); secret('lostkeys'); return true; }
    if (room === R0 + 3 && near(x, y, .27, 6.5, 1.2)) { if (clock - (fx.cherry5 || -9) < 1.2) return true; fx.cherry5 = clock; Sound.go('cork5'); buzz([20, 10, 10]); say(.6, 8, 'Pop!', .9, '#ff9a8a'); rep(12, () => G.add({ k: 'goo', x: .27, y: 6.5, vx: G.rand(-4, 4), vy: G.rand(1, 7), r: G.rand(.05, .13), t: 0, life: G.rand(.4, .8), gy: -12, c: one(['#d8443a', '#f0a850', '#ffd0a0']) })); secret('cherry5'); return true; }
    return false;
  };
  /* ---------------- which places are ours, and which story goes with each. The numbers are in Sim.LODGE, in shag_rules.js ---------------- */
  const mine = w => w >= W0 && w < W0 + 4, tale = w => T0 + w - W0;

  /* ---------------- the lodge's half of the progress code ----------------
     The game's own half stays exactly the way it was, however it is laid out by now; while that one is written or read, the lodge's entries in the game's lists step aside (aside). The lodge's half stands in front of it: SHAG-, its letters, a full stop, and then DUST- and the rest.
     In front, so that somebody who copies just the tip is still told so by the other half. A game without the lodge looks for DUST- and never minds what comes before it, and a code without SHAG- is from before the lodge.
     Every list is written with its length first. So a list may get longer at its end, when more levels are built, and the codes from before that can still be read. */
  const IDS = [1, 21, 41, 61, 11, 31, 51, 71].flatMap(n => Array.from({ length: 10 }, (_, i) => 'sh' + (n + i))), SEEN = ['merkin', ...Object.keys(seen), ...window.Sim.MORE5], TALES = [...Array.from({ length: 7 }, (_, i) => T0 + i), ...Array.from({ length: 16 }, (_, i) => 100 + R0 * 4 + i)], LOOKS = ['groove'], TOLD = Object.keys(secrets), OWN = ['headband', 'poles'], ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const OURS = new Set([...LOOKS, ...TOLD]), sum = b => b.reduce((c, v) => (c * 31 + v) % 4093, 11);
  const aside = (lists, f) => { const all = lists.map(a => a.slice()); lists.forEach(a => a.splice(0, a.length, ...a.filter(k => !OURS.has(k)))); try { return f(); } finally { lists.forEach((a, i) => a.splice(0, a.length, ...all[i])); } };
  const half = p => {
    const b = [], put = (v, n) => { v = max(0, min(2 ** n - 1, round(v))); for (let k = n - 1; k >= 0; k--) b.push(floor(v / 2 ** k) & 1); }, yes = v => put(v ? 1 : 0, 1), score = x => { yes(x); if (x) { put(x.s / 10, 17); put(x.t, 2); yes(x.old); } };
    put(IDS.length, 8); for (const id of IDS) { const x = p.best[id], y = p.best[id + 'r'], any = x || y || p.socks[id] || p.skip[id] || p.open[id] || p.chal[id]; yes(any); if (!any) continue; score(x); score(y); for (const k of [p.chal[id], p.chal[id + 'r'], p.socks[id], p.skip[id], p.open[id]]) yes(k); }
    put(SEEN.length, 6); for (const k of SEEN) put(p.seen[k] || 0, 2); for (const [L, has] of [[TALES, k => p.story[k]], [LOOKS, k => p[k]], [TOLD, k => p.eggs[k]], [OWN, k => p.own[k]]]) { put(L.length, 6); for (const k of L) yes(has(k)); }
    put(sum(b), 12); while (b.length % 6) b.push(0); let s = ''; for (let i = 0; i < b.length; i += 6) s += ABC[b.slice(i, i + 6).reduce((t, v) => t * 2 + v, 0)]; return 'SHAG-' + s + '.';
  };
  /* s: the whole code; p: the player that the game made out of its own half, or null if that one was damaged */
  const other = (s, p) => {
    s = String(s).replace(/\s+/g, ''); if (!p || !/SHAG-/.test(s)) return p; const m = /SHAG-([A-Za-z0-9_-]+?)\.?DUST-/.exec(s); if (!m) return null;
    const b = []; for (const ch of m[1]) { const v = ABC.indexOf(ch); for (let k = 5; k >= 0; k--) b.push(v >> k & 1); } let i = 0; const get = n => { let v = 0; while (n--) { if (i >= b.length) throw 0; v = v * 2 + b[i++]; } return v; }, score = () => { if (!get(1)) return null; const x = { s: get(17) * 10, t: get(2) }; if (get(1)) x.old = 1; return x; };
    try {
      const n = get(8); for (let q = 0; q < n; q++) { if (!get(1)) continue; const id = IDS[q], x = score(), y = score(); if (id && x) p.best[id] = x; if (id && y) p.best[id + 'r'] = y; for (const [o, k] of [[p.chal, id], [p.chal, id + 'r'], [p.socks, id], [p.skip, id], [p.open, id]]) if (get(1) && id) o[k] = 1; }          // a code from a bigger lodge than this one: what is not here yet is left out
      const m2 = get(6); for (let q = 0; q < m2; q++) { const v = get(2); if (v && SEEN[q]) p.seen[SEEN[q]] = v; } for (const [L, set] of [[TALES, k => { p.story[k] = 1; }], [LOOKS, (k, v) => { p[k] = v; }], [TOLD, k => { p.eggs[k] = 1; }], [OWN, k => { p.own[k] = 1; }]]) { const n2 = get(6); for (let q = 0; q < n2; q++) { const v = get(1); if (L[q] !== undefined && (v || set.length > 1)) set(L[q], v); } }
      const c = sum(b.slice(0, i)); return get(12) === c ? p : null;
    } catch (e) { return null; }
  };

  /* ---------------- somebody who has been playing a version without the lodge is told about it, once, on the map ---------------- */
  const word = o => { const P = Array.isArray(o.players) ? o.players : [o]; return o.lodge5 || (o.game | 0) < batch && P.some(p => p && p.best && Object.keys(p.best).length) ? { lodge5: 1 } : {}; };
  const news = ({ root, keep, toast, pic, here }) => { if (!root.lodge5 || root.fresh) return; delete root.lodge5; keep(); setTimeout(() => { if (here()) toast(`<img src="${pic('key')}" alt=""><span><b>Two new campaigns are open</b>Nice Package and The Shag Lodge. And Total Rectall is a whole lot longer.</span>`); }, 700); };          // if levels have been rebuilt as well, that comes first and this the next time

  /* ---------------- the colors of the four places on the map. They go by the number of the place, so they are here and not in index.html ---------------- */
  { const C = [['#d4551a', '#8a3a14', '#8a3a14', '#fff0d8'], ['#d89a2a', '#8a5414', '#8a5a14', '#fff6dc'], ['#b8683a', '#5a2c14', '#6b3a1c', '#ffeedc'], ['#e88a3a', '#8f4a1c', '#8f4a1c', '#fff2dc']], st = document.createElement('style'); st.textContent = C.map(([a, b, d, t], i) => `#worlds .w${W0 + i}{background:linear-gradient(120deg,${a},${b})}#levels.w${W0 + i}{--c:${i === 3 ? '#e08a3a' : a};--d:${d};--t:${t}}`).join('\n'); document.head.append(st); }

  /* main.js calls this once, below the lists its progress code is made of, so that nothing in those moves up a place: the lessons, the secrets, and the switch that comes with every star */
  const join = ({ WILD, SECRETS, TOLD: list, LOOK }) => { Object.assign(WILD, seen); Object.assign(SECRETS, secrets); list.push(...TOLD); LOOK[camp] = LOOKS[0]; };
  /* What main.js keeps in lists that go by the number of the campaign or of the room. On 8.4 these lines stood at the ends of those lists. Since 9.3 there are two campaigns in between that come out of files of their own, so main.js puts these in by number (LATER, there), the same way as Nice Package's */
  const own = { c: camp, room: R0, prizes: T0 + 5,
    camp: { name: 'The Shag Lodge', thing: 'key', one: 'A set of somebody’s keys', got: 'Somebody’s keys found', many: 'sets of keys', last: 'sh70', end: T0 + 4, won: 'The Shag Lodge belongs to the bunnies', where: 'in the Shag Lodge', face: 'merkin', room: R0 },
    songs: ['slope', 'keyparty', 'canyon', 'wetbar'], menu: 'm_lodge', poster: 'shag-lodge', night: [96, 128, 136], boss: 'sh10',
    gifts: ['headband', 'poles', 'A sweatband and a new launcher are in the toy box. You’ve earned a shower, too.', 'Give everybody their keys back and see what they have for you.'],
    trophy: [['The Groovy Ball', 'When he busts, everything in the room gets a shock.', 'Something very large has been rubbing up against the carpet.'], ['Disco inferno', 'The lights are down, the ball is up, and nobody is going home.', 'Somebody finds the switch for the ball.']],
    prize: ['Call him once per level in the Shag Lodge. He’s been rubbing up against the shag all evening, and everybody he touches knows about it.', 'The lights are down and the mirror ball is up, all over the lodge. The switch is on the trophy shelf.'],
    off: 'Lights back up', on2: 'Leave it spinning', look: 'What does this switch do?' };
  /* here: is this level or lesson one of ours? Events have names, too, and one of ours (pop5) is also what a toaster says in The Sticky Floor 19 */
  const here = lv => !!lv && (!!lv.lodge5 || lv.id !== 'demo' && mine(lv.world));
  window.Lodge5 = { ...own, teach, on, here, poke, mine, tale, join, aside, half, other, word, news };

  /* ---------------- what is hidden in every level: somebody's keys ---------------- */
  const find0 = Art.find; Art.find = (c, l) => c !== 'key' ? find0(c, l) : make('findkey5', 1.1, 1.1, g => {
    g.lineCap = g.lineJoin = 'round'; for (const [q, l] of [[INK, .14], ['#e9b84a', .075]]) { g.strokeStyle = q; g.lineWidth = l; g.beginPath(); g.arc(-.12, -.24, .19, 0, TAU); g.stroke(); }
    g.save(); g.translate(-.02, -.06); g.rotate(.75); cel(g, svg('M-.075,0H.075V.44L.0,.52L-.075,.44Z'), { base: '#e9b84a', shade: '#a8701e', sx: .03, sy: 0, ink: INK, lw: .05 }); for (const y of [.2, .32]) { fill(g, box(.06, y, .1, .07), '#e9b84a'); ink(g, box(.06, y, .1, .07), INK, .035); } g.restore();
    g.save(); g.translate(.1, .02); g.rotate(-.5); const p = box(-.15, .02, .34, .5, .08); cel(g, p, { base: '#d4551a', shade: '#8a3410', sx: .04, sy: .04, rim: '#ff9a5a', rw: .03, ink: INK, lw: .055 }); txt(g, '69', .02, .29, .27, '#f4e8d1', { max: .3 }); g.restore();
  }, .12, 200);

  /* ---------------- what the keys buy you ---------------- */
  const hat0 = Art.hat; Art.hat = k => k !== 'headband' ? hat0(k) : make('hat5band', 1.1, .8, g => { g.lineCap = g.lineJoin = 'round'; const p = svg('M-.47,.16Q0,-.04 .47,.16V.36Q0,.16 -.47,.36Z'); fill(g, p, '#f4e8d1'); inside(g, p, () => { ink(g, svg('M-.5,.2Q0,0 .5,.2'), '#d4551a', .05); ink(g, svg('M-.5,.32Q0,.12 .5,.32'), '#e8ae2b', .05); rep(14, i => line(g, 'rgba(90,50,20,.22)', .018, -.46 + i * .07, 0, -.45 + i * .07, .4)); }); ink(g, p, INK, .05); both(e => { const q = curve([[e * .08, .0], [e * .3, -.18], [e * .2, .03]]); fill(g, q, '#e8ae2b'); ink(g, q, INK, .035); }); const d = oval(0, .02, .06); fill(g, d, '#d4551a'); ink(g, d, INK, .03); rep(3, i => { const x = -.3 + i * .3, q = svg(`M${x},.42Q${x + .06},.53 ${x},.56Q${x - .06},.53 ${x},.42Z`); fill(g, q, '#9fdcf0'); ink(g, q, INK, .022); }); }, .1, 200);
  /* the Erection has dressed for the slope */
  const lid0 = Art.lid; Art.lid = k => k !== 'skihat' ? lid0(k) : make('lid5ski', 1.8, 1.3, g => { g.translate(0, .5); g.lineCap = g.lineJoin = 'round'; const p = svg('M-.5,.02Q-.52,-.62 0,-.66Q.52,-.62 .5,.02Z'); fill(g, p, '#d4551a'); inside(g, p, () => { fill(g, box(-.6, -.34, 1.2, .1), '#e8ae2b'); fill(g, box(-.6, -.24, 1.2, .07), '#f4e8d1'); rep(9, i => line(g, 'rgba(60,20,8,.28)', .022, -.48 + i * .12, 0, -.3 + i * .075, -.66)); fill(g, box(.18, -.8, .5, .9), 'rgba(80,20,10,.25)'); }); ink(g, p, INK, .055); const q = box(-.58, -.12, 1.16, .2, .09); cel(g, q, { base: '#f4e8d1', shade: '#c8a171', sx: .03, sy: .03, ink: INK, lw: .055 }); rep(8, i => line(g, 'rgba(90,50,20,.35)', .02, -.48 + i * .137, -.08, -.48 + i * .137, .04)); const r = curve(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU, d = i % 2 ? .22 : .17; return [cos(a) * d, -.78 + sin(a) * d]; })); cel(g, r, { base: '#f4e8d1', shade: '#d8a24a', sx: .05, sy: .05, ink: INK, lw: .05 }); }, .06, 150);
  const launch0 = Art.launcher; Art.launcher = k => k !== 'poles' ? launch0(k) : make('launch5poles', 1.9, 3.4, g => {
    g.lineCap = g.lineJoin = 'round'; const ref = launch0('canes'), H = ref ? ref.h : 3.4; both(e => { const x0 = e * .18, x1 = e * .55; for (const [c, l] of [[INK, .19], ['#e8ae2b', .11], ['#fff0b8', .03]]) line(g, c, l, x0, 1.5, x1, -1.05); const u = e * .23, b = oval(u, 1.18, .2, .075); ink(g, b, INK, .08); ink(g, b, '#f4e8d1', .035); g.save(); g.translate(x1, -1.05); g.rotate(e * .15); const p = box(-.1, -.36, .2, .46, .08); cel(g, p, { base: '#d4551a', shade: '#8a3410', sx: .04, sy: .02, ink: INK, lw: .05 }); g.restore(); }); const p = box(-.3, .5, .6, .16, .06); wood(g, p, { lw: .05 }); ink(g, svg('M-.3,.42Q0,.7 .3,.42'), '#d4551a', .07);
  }, .2, 130);
  const badge0 = Art.badge; Art.badge = i => i !== camp * 2 + 1 ? badge0(i) : make('badge5', 1.12, 1.12, g => { const o = { k: 'disco5', w: .9, h: .9, spec: {} }; line(g, INK, .06, 0, -.6, 0, -.4); line(g, '#e9b84a', .03, 0, -.6, 0, -.4); g.save(); g.scale(.62, .62); K.paint.disco5(g, 1.4, 1.4, null, o); g.restore(); rep(8, i => { const a = i / 8 * TAU + .2; line(g, '#ffc857', .035, cos(a) * .47, sin(a) * .47, cos(a) * .55, sin(a) * .55); }); }, .05, 150);

  /* the second prize: the lights go down and the ball comes up */
  Art.groove = (g, q, clock, flat, shine) => {
    const C = ['#ffc857', '#ff8a4a', '#ffe9c0', '#ffb0a0']; for (let i = 0; i < 34; i++) { const a = i * 2.399 + clock * .16, r = 2.4 + (i * 1.7 % 12), x = 12 + cos(a) * r * 1.35, y = 7 + sin(a) * r * .62, z = .5 + .5 * sin(clock * 1.7 + i * 2.3); if (y < 0) continue; shine(C[i % 4], x, y, .55 + .2 * z, (.3 + .5 * z) * q); }
    g.globalCompositeOperation = 'source-over'; flat(); const y = 11.6 + sin(clock * .7) * .1; g.globalAlpha = q; line(g, INK, .1, 12, -17, 12, -y - .5); line(g, '#e9b84a', .05, 12, -17, 12, -y - .5); g.save(); g.translate(12, -y); g.scale(.8, .8); K.paint.disco5(g, 1.4, 1.4, null, { spec: {} }); g.restore(); g.globalAlpha = 1;
  };
  /* what is on the floor of the wet bar. Nobody has asked */
  Art.lodgeSea = room => room === R0 + 3 ? ['#ffcf7a', '#d8862e'] : null;
})();
