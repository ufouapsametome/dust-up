/* Dust-Up: Total Rectall, levels 11 to 20 of every place: everything main.js wants to know about them. Ten more lessons, the words, what each new event looks and sounds like, and the progress code.
   Loaded right before main.js, after rectall2.js and everything that hangs itself onto it. main.js looks at window.Rectall when it starts. */
(function () {
  'use strict';
  const R = window.Rectall; if (!R) return; const { sin, cos, PI, min, max, abs } = Math, TAU = PI * 2, any = a => a[Math.random() * a.length | 0];

  /* ---------------- forty more levels, and what they have that the first forty did not ---------------- */
  const IDS3 = Array.from({ length: 40 }, (_, i) => 'tr' + (i + 41)), item = f => lv => lv.items.some(f), bot = k => lv => lv.bots.some(o => o.k === k);
  R.IDS = [...R.IDS, ...IDS3]; R.CAMPS[0].last = 'tr80';
  const TEACH = {
    ears: ['Swallow the pink one', 'Whoever takes a pink pill, bunny or robot, grows ears. For a while, everybody falls for them like they fall for a double.'],
    matron: ['Meet Head Nurse', 'She rolls over to any double she sees. The first robot in her way gets whatever is next on her tray.'],
    gas3: ['Swallow the green one', 'Green gives you gas, and robots too. Up you go like a balloon, until you can’t hold it in anymore. Bunnies tap to let go.'],
    mirror: ['Mind the mirror', 'Leave a double in front of it and there’s another one behind it, just as far in. Everybody back there falls for that one.'],
    sarge: ['Meet Sergeant Discharge', 'He shoots at doubles: dead straight, and right through small robots. Every shot kicks him back a step.'],
    plate: ['Turn the plate', 'Steel sends his shots on their way, like a mirror. Hit the plunger with the same letter and the plate turns, and so do his shots.'],
    bottle: ['Knock the valve off', 'Hit a gas bottle and it takes off the way it points. Robots and plaster don’t stop it. Walls do.'],
    flasher: ['Meet the Flasher', 'He opens his coat for any double. Whoever is in front of him goes stiff, and stiff ones break at a touch.'],
    thighs: ['Meet Thunder Thighs', 'She jumps any double she sees and comes straight down on that spot, with everything she’s got.'],
    rods: ['Raise the rods', 'They still work. Hit the plunger with the same letter and they go up or down. The dashed line shows how far.']
  };
  const NEEDS = { ears: item(o => o.k === 'pill' && o.hue === 'pink'), matron: bot('matron'), gas3: item(o => o.k === 'pill' && o.hue === 'green'), mirror: item(o => o.style === 'twoway9'), sarge: bot('sarge'), plate: item(o => o.style === 'plate9' && o.to9 !== undefined), bottle: item(o => o.k === 'bottle9'), flasher: bot('flasher'), thighs: bot('thighs'), rods: item(o => o.k === 'rod9') }, MET3 = Object.keys(NEEDS);
  Object.assign(R.TEACH, TEACH); Object.assign(R.NEEDS, NEEDS);
  /* how far along a place is, for the card after every fifth level. There are four of those now, and only one of them is half the way */
  R.far = lv => { const i = Levels.defs.findIndex(d => d.id === lv.id), L = Levels.defs.filter(d => d.world === lv.world); if (i < 0 || !L.some(d => IDS3.includes(d.id))) return ''; const q = (L.findIndex(d => d.id === lv.id) + 1) / L.length; return q < .4 ? 'just the tip' : q > .6 ? 'almost all the way in' : 'halfway in'; };

  /* ---------------- the progress code: one more kind. An older code still reads as it did ---------------- */
  { const code1 = R.code, coded1 = R.coded; let CODE = R.CODE + 1;
    R.code = last => CODE = code1(last) + 1;
    R.coded = (v, old) => { const q = coded1(v, old); return v >= CODE ? [[...q[0], ...IDS3], [...q[1], ...MET3], ...q.slice(2)] : q; };
    Object.defineProperty(R, 'CODE', { get: () => CODE, configurable: true, enumerable: true }); }

  /* ---------------- who is who, on the card after a loss ---------------- */
  { const join1 = R.join; R.join = T => { join1(T); Object.assign(T.WHO, { matron: 'Head Nurse', sarge: 'trigger-happy Sergeant', flasher: 'Flasher', thighs: 'Thunder Thighs' }); }; }

  /* ---------------- what each event looks and sounds like ---------------- */
  const PINK = '#ff8ad0', GREEN = '#c8ff7a', GOLD = '#ffe28a', LIGHT = '#dffaff', GAS = ['#d8ff8a', '#a8e05a', '#f0ffc0'];
  const puffs = (K, x, y, n, v, r, C, up = 0) => { for (let i = 0; i < n; i++) { const a = K.rand(0, TAU), q = v * Math.sqrt(Math.random()); K.add({ k: 'puff', x, y, vx: cos(a) * q, vy: sin(a) * q + up, r: r * K.rand(.6, 1.3), gr: r * 1.6, t: 0, life: K.rand(.4, 1), c: C[i % C.length], drag: 3 }); } };
  const ring = (K, x, y, c, gr = 1.6, life = .35, r = .3, late = 0) => K.add({ k: 'ring', x, y, r, gr, t: -late, life, c }), sparks = (K, x, y, n, v, c) => { for (let i = 0; i < n; i++) { const a = K.rand(0, TAU), q = v * K.rand(.4, 1); K.add({ k: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q, t: 0, life: K.rand(.2, .5), c, drag: 3 }); } };
  const face = (K, id, m, s) => K.faces.set(id, [m, K.clock + s]), shake = (K, v) => { K.cam.shake = max(K.cam.shake, v); };
  /* whatever is made of glass or china goes everywhere */
  const shards = (K, x, y, w, h, n, C) => { for (let i = 0; i < n; i++) K.add({ k: 'star', x: x + K.rand(-.5, .5) * w, y: y + K.rand(-.5, .5) * h, vx: K.rand(-4, 4), vy: K.rand(-1, 5), r: K.rand(.07, .17), t: 0, life: K.rand(.4, .9), c: C[i % C.length], drag: 1.4 }); };
  /* returning false: this one is for the first part of the campaign, which knows what to do with it */
  const EV = {
    pill(K, e) {
      if (e.hue !== 'pink' && e.hue !== 'green') return false; const p = e.hue === 'pink', c = p ? PINK : GREEN; K.go(p ? 'pink3' : 'green3'); K.buzz([12, 30, 30]); ring(K, e.x, e.y, c, 1.7); sparks(K, e.x, e.y, 10, 5, c); if (!e.bunny) face(K, e.id, p ? 'look' : 'eek', 2.4);
      K.say(e.x, e.y + 1.4, any(p ? e.bunny ? ['All ears!', 'I heard that!', 'Come and get it!'] : ['What’s up, everybody?', 'Why is everybody staring?', 'Do I look fat in these?'] : e.bunny ? ['Hold it... hold it...', 'Going up!', 'Clench!'] : ['Bloated!', 'Oh, that’s not good', 'I feel so light']), .8, c);
    },
    relief(K, e) { K.go('relief3', !e.bunny); K.buzz([30, 20, 40]); puffs(K, e.x, e.y - .4, 14, 5, .3, GAS, -2); K.say(e.x, e.y + 1, any(['Pffffffft!', 'Aaaaah...', 'It wasn’t me', 'Silent, but deadly']), .75, GREEN); },
    jab(K, e) { K.go('jab3'); K.buzz([10, 20, 10]); face(K, e.id, 'smug', 1.4); face(K, e.to, 'ouch', 1); sparks(K, e.x, e.y, 6, 4, '#ffffff'); K.say(e.x, e.y + 1.5, any(['Little prick!', 'Bend over', 'Next!', 'This won’t hurt me a bit']), .75, '#ffffff'); },
    shot(K, e) { K.go('shot3'); K.buzz(60); shake(K, .3); puffs(K, e.x, e.y, 7, 3, .2, ['#ffffff', '#e8dcc4', '#ffd98a']); sparks(K, e.x + cos(e.a) * .3, e.y + sin(e.a) * .3, 9, 9, '#fff3b0'); face(K, e.id, 'mad', 1); if (K.once('sh3', 1.1)) K.say(e.x, e.y + 1.2, any(['FIRE!', 'Premature!', 'Halt! Too late', 'I regret nothing!']), .8, GOLD); },
    ping(K, e) { K.go('ping3', e.n); K.buzz(14); sparks(K, e.x, e.y, 9, 8, '#fff3b0'); ring(K, e.x, e.y, '#ffffff', .8, .2); if (e.n > 1) K.say(e.x, e.y + .6, 'x' + e.n, .5, GOLD); },
    spent(K, e) { K.go('spent3'); K.dust(e.x, e.y, 4, 2, .16, '#e8dcc4'); },
    flash(K, e) { K.go('flash3'); K.go('stiff3', e.n); K.buzz([20, 30, 60]); shake(K, .12); ring(K, e.x, e.y, '#fffbe0', 6, .4, .4); face(K, e.id, 'laugh', 1.6); K.say(e.x, e.y + 1.3, any(['Ta-daaa!', 'Feast your eyes!', 'Look what I’ve got!', 'Any questions?']), .9, '#fff2a0'); if (!e.n && K.once('fl0', 1)) K.say(e.x, e.y + 2, 'Nobody? Really?', .5, '#ffffff'); },
    coat(K, e) { K.go('coat3'); face(K, e.id, 'smug', 1); if (K.once('co3', 2)) K.say(e.x, e.y + 1.2, any(['Same time tomorrow?', 'You’re welcome', 'Chilly']), .56, '#f6e0b0'); },
    coatup(K, e) { K.go('coatup3'); K.dust(e.x, e.y, 3, 1.4, .14, '#cfa468'); if (K.once('cu3', 1.6)) K.say(e.x, e.y + .9, any(['Not until you look', 'All buttoned up', 'Patience!']), .56, '#f6e0b0'); },
    shatter(K, e) { K.go('shatter3'); K.buzz(36); shake(K, .2); shards(K, e.x, e.y, e.w, e.h, 16, ['#ffffff', '#dfe8fa', '#a9b6da']); K.dust(e.x, e.y, 5, 3, .2, '#eef2ff'); if (K.once('sc3', .7)) K.say(e.x, e.y + 1, any(['Crash!', 'Fragile!', 'He went to pieces', 'Mind the bits']), .8, '#ffffff'); },
    leap(K, e) { K.go('leap3'); K.buzz(24); K.dust(e.x, e.y, 9, 3.4, .28); face(K, e.id, 'laugh', 1.4); K.say(e.x, e.y + 2, any(['Hup!', 'Make room!', 'Incoming!', 'Catch me!']), .75, '#ffc4ec'); },
    drop9(K, e) { K.go('drop3'); face(K, e.id, 'mad', 1.4); },
    stomp(K, e) { if (!K.once('st3' + e.id, .3)) return; K.go('stomp3'); K.buzz([90, 20, 40]); shake(K, .62); K.dust(e.x, e.y, 18, 6, .34); ring(K, e.x, e.y + .1, '#ffffff', 3.4, .3, .5); K.say(e.x, e.y + 2, any(['THUD!', 'Feel the burn!', 'And squat!', 'Was somebody sitting here?']), 1, '#ffc4ec'); },
    mirror(K, e) { K.go('mirror3'); ring(K, e.x, e.y, LIGHT, 1.3, .3); sparks(K, e.x, e.y, 6, 3, LIGHT); if (K.once('mi3', 3)) K.say(e.x, e.y + 1.1, any(['Two of him!', 'Seeing double', 'And from behind!']), .56, LIGHT); },
    crash(K, e) { K.go('crash3'); K.buzz([60, 20, 60]); shake(K, .4); const c = cos(e.a), n = sin(e.a); for (let i = 0; i < 26; i++) { const u = K.rand(-.5, .5) * e.w; K.add({ k: 'star', x: e.mx + c * u, y: e.my + n * u, vx: K.rand(-4, 4), vy: K.rand(-1, 4), r: K.rand(.08, .22), t: 0, life: K.rand(.5, 1.1), c: ['#ffffff', '#c8f6ff', '#a8e4f8'][i % 3], drag: 1 }); } K.say(e.x, e.y + 1.2, any(['Seven years’ bad luck!', 'That was a mirror', 'Oops']), .85, LIGHT); },
    hiss(K, e) { K.go('hiss3'); K.buzz([10, 10, 10, 10, 20]); K.say(e.x, e.y + .9, 'Psssssst...', .6, GREEN); },
    launch(K, e) { K.go('launch3'); K.buzz([40, 20, 60]); shake(K, .24); puffs(K, e.x - cos(e.a) * .8, e.y - sin(e.a) * .8, 14, 6, .3, ['#ffffff', ...GAS]); if (K.once('la3', .6)) K.say(e.x, e.y + 1, any(['There she blows!', 'Gangway!', 'Wheee!']), .75, GREEN); },
    fizzle(K, e) { K.go('fizzle3'); puffs(K, e.x, e.y, 4, 2, .2, GAS); K.say(e.x, e.y + .8, any(['Pfft', 'That’s it?', 'It happens']), .56, GREEN); },
    boom(K, e) { if (!e.gas) return false; K.go('bang'); K.buzz([70, 20, 40]); shake(K, .5); puffs(K, e.x, e.y, 24, 9, .42, ['#ffffff', ...GAS, '#ffe28a']); sparks(K, e.x, e.y, 12, 11, '#fff3b0'); ring(K, e.x, e.y, GREEN, 4.4, .3, .4); K.say(e.x, e.y + 1.2, any(['BOOM!', 'Bottoms up!']), 1.1, GREEN); },
    rods(K, e) { if (K.sim.tr && K.sim.tr.rods.length) { K.go('rods3'); shake(K, .16); K.buzz([20, 20, 20, 20, 40]); } else if (K.sim.tr && K.sim.tr.plates.length) K.go('plate3'); },
    rod(K, e) { K.dust(e.x, e.y, 5, 2, .2, '#c9b4e8'); if (e.up && K.once('ro3', 4)) K.say(e.x, e.y + 1.4, any(['Still got it!', 'Up she comes!', 'Good morning!']), .7, '#d8c4ff'); },
    clunk(K, e) { K.go('clunk3'); shake(K, .14); K.dust(e.x, e.y, 5, 2.4, .2, '#c9b4e8'); },
    cork(K, e) { K.go('cork3'); K.buzz([80, 20, 20, 20, 60]); shake(K, .5); puffs(K, e.x, e.y, 26, 8, .4, GAS, 6); ring(K, e.x, e.y, '#ffffff', 3, .3, .4); face(K, e.id, 'eek', 4); K.say(e.x, e.y + 3, any(['POP!', 'Cheers!', 'There goes the plug!']), 1.2, '#ffc4ec'); }
  };
  { const hear1 = R.hear; R.hear = (e, K) => { if (e.e && e.e.startsWith('tr-')) { const f = EV[e.e.slice(3)]; if (f && f(K, e) !== false) return true; } return hear1(e, K); }; }

  /* everybody can be sick, these four included. Where it comes out: see puke.js */
  if (window.Puke && window.Puke.GOB) Object.assign(window.Puke.GOB, { matron: [-.07, .29], sarge: [-.14, .2], flasher: [-.02, .35], thighs: [-.02, .27] });
})();
