/* Dust-Up, The Shag Lodge, levels 11 to 20 of every place: what main.js has to be told about them. It comes after shag_extras.js and before main.js, and hangs itself onto window.Lodge5: the lessons, what is said and heard when something happens, the names and the mouths of the six new robots,
   the level the campaign ends with now, and the word on the map that there is more of it. */
(function () {
  'use strict';
  const L5 = window.Lodge5, { LODGE, MORE5 } = window.Sim, { sin, cos, PI, min, max, random } = Math, TAU = PI * 2, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, one = a => a[random() * a.length | 0];

  /* ---------------- lessons: what they are called, and which level gives them ---------------- */
  Object.assign(L5.teach, {
    cuckoo5: ['Here he comes', 'When the hand gets to the top, out he comes, and whatever’s in front of his door goes flying. The clock starts with your first throw.'],
    bear5: ['Heavy breather', 'He’s a rug, but he still snores. Breathing in, he sucks light things into his mouth. Breathing out, he coughs them up again.'],
    sled5: ['Get on and hold tight', 'One good push and she’s off, with whatever’s sitting on her. The heavier it is, the harder she hits.'],
    coin5: ['Exact change only', 'Hit the box and it takes your quarter. Whatever has the same color opens, shuts, or gets going.'],
    blower5: ['Suck and blow', 'What fits in his mouth comes out at the top. What doesn’t fit, he chokes on, and it takes three of those. Merkin fits. Until you tap.'],
    couple5: ['Meet Randy and Candy', 'Knock one out and the other one kisses it better, so get them both within three seconds. Or push one over an edge, and the other one blows a fuse.'],
    buzz5: ['Twenty-five cents a pop', 'A bed that takes quarters. Nothing in it moves, however steep it is, till somebody pays. Then everything does.'],
    disc5: ['Going round and round', 'Whatever comes down on a record gets thrown off the side. Hit the knob and it goes from 33 to 45 to 78. The faster, the further.'],
    block5: ['Meet the Cockblocker', 'Wherever you’re trying to get in, he’s there first, mattress and all. Get him to go the wrong way, then take him from behind.'],
    swing5: ['Everybody’s swinging', 'The seat’s been waxed and nobody’s holding on. Get it going, and sooner or later whoever’s on it slides off.'],
    tester5: ['How hard was that?', 'Three bells, and it’s how hard the pad gets hit that decides which one rings. Weigh more, or fall further.'],
    mirror5: ['All done with mirrors', 'Light bounces off a mirror. Give it a knock and it turns a bit, and the light goes somewhere else.']
  });
  const any = k => lv => lv.items.some(o => o.k === k), bot = k => lv => lv.bots.some(o => o.k === k);
  const seen = { cuckoo5: any('cuckoo5'), bear5: any('bear5'), sled5: any('sled5'), coin5: any('coin5'), blower5: bot('blower'), couple5: bot('randy'), buzz5: any('buzzbed5'), disc5: any('disc5'), block5: bot('blocker'), swing5: any('swing5'), tester5: any('tester5'), mirror5: any('mirror5') };
  const join0 = L5.join; L5.join = q => { join0(q); for (const k of MORE5) if (seen[k]) q.WILD[k] = seen[k]; };

  /* ---------------- when something happens ---------------- */
  const on0 = L5.on; L5.on = (e, G) => {
    const { sim, say, add, rand, buzz, cam, dust, clock, Sound, fx, faces } = G, k = e.e, now = (n, t) => { if (clock - (fx[n] || -9) < t) return false; fx[n] = clock; return true; }, face = (id, f, t) => id !== undefined && faces.set(id, [f, clock + t]);
    const ring = (c, r = 1, x = e.x, y = e.y) => add({ k: 'ring', x, y, r: .2, gr: r, t: 0, life: .38, c, flat: 1 }), sparks = (n, c, v = 6, x = e.x, y = e.y) => rep(n, () => { const a = rand(0, TAU), q = rand(v * .4, v); add({ k: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q, t: 0, life: rand(.16, .36), c, drag: 3 }); }), hearts = (n, x, y, c = ['#ff7a9a', '#ffb0c0', '#ffd0d8']) => rep(n, () => add({ k: 'star', x: x + rand(-.5, .5), y: y + rand(-.2, .4), vx: rand(-1.4, 1.4), vy: rand(1.2, 3.4), r: rand(.12, .24), t: 0, life: rand(.5, .9), gy: -3, c: one(c) }));
    switch (k) {
      case 'cuckoo5': Sound.go('cuckoo5'); if (now('ck5', 4)) say(e.x, e.y + 1.5, one(['Cuckoo!', 'Cock-oo!', 'I’m coming!']), .66, '#ffe28a'); return true;
      case 'pecked5': Sound.go('peck5'); buzz([26, 10, 12]); cam.shake = max(cam.shake, .16); dust(e.x, e.y, 4, 2, .2, '#f4e2ba'); ring('#fff2c8', 1.2); if (now('pk5', 2.6)) say(e.x + (e.dir || 1) * .4, e.y + 1, one(['Coming through!', 'Time’s up!', 'And out!']), .64, '#ffe28a'); return true;
      case 'snore5': case 'phew5': { const y = e.y, d = e.dir || 1, out = k === 'phew5'; if (now('sn5', .4)) Sound.go(k, e.T); rep(6, i => add({ k: 'puff', x: out ? e.x + d * .5 : e.x + d * rand(2, 6), y: y + rand(-.3, .5), vx: out ? d * rand(4, 7) : -d * rand(4, 6), vy: rand(-.2, .5), r: rand(.12, .24), t: -i * .12, life: rand(.5, .8), c: '#efe2cc', drag: 1.4, gr: .4 })); if (out && now('bb5', 14)) say(e.x + d * 1.2, y + 1.3, one(['Phew!', 'Somebody get him a mint', 'Zzz…']), .56, '#f4e2ba'); return true; }
      case 'gulp5': Sound.go('gulp5'); buzz(16); if (now('gu5', 1.6)) say(e.x, e.y + 1.5, one(['Gulp!', 'Down the hatch', 'He swallowed']), .68, '#ffe0a0'); return true;
      case 'cough5': Sound.go('cough5'); buzz([30, 20, 24]); cam.shake = max(cam.shake, .18); rep(12, () => add({ k: 'goo', x: e.x + .6 * e.dir, y: e.y + .1, vx: e.dir * rand(2, 8), vy: rand(1, 7), r: rand(.05, .13), t: 0, life: rand(.3, .6), gy: -12, c: one(['#dff0c8', '#f4f0d8', '#c8e0a8']) })); say(e.x + e.dir * .5, e.y + 1.5, one(['Hack!', 'Better out than in', 'Hrrrgh!']), .76, '#ffe28a'); return true;
      case 'stuffed5': Sound.go('stuffed5'); if (now('st5', 3)) say(e.x, e.y + 1.7, one(['Mmmpf!', 'Mouth full', 'That’ll shut him up']), .7, '#ffe28a'); return true;
      case 'faint5': Sound.go('faint5'); face(e.mate, 'eek', 3.2); rep(3, i => add({ k: 'star', x: e.x - .5 + i * .5, y: e.y + .9, vx: 0, vy: .3, r: .16, t: -i * .1, life: 1.2, c: '#ffe28a' })); say(e.x, e.y + 1.3, one(['Out cold!', 'Oh, Randy!', 'Somebody kiss it better']), .66, '#ffd0d8'); return true;
      case 'round5': Sound.go('round5'); hearts(9, e.x, e.y + .4); face(e.id, 'laugh', 1.6); face(e.mate, 'laugh', 1.2); say(e.x, e.y + 1.3, one(['Good as new!', 'Mwah!', 'Where were we?']), .7, '#ffb0c0'); return true;
      case 'together5': Sound.go('together5'); hearts(14, e.x, e.y + .5); ring('#ffb0c0', 2.4); buzz([24, 30, 40]); say(e.x, e.y + 1.8, one(['Together!', 'Both at once!', 'Simultaneous!']), .9, '#ffe28a'); return true;
      case 'grief5': Sound.go('grief5'); face(e.id, 'eek', 3); hearts(5, e.x, e.y + .5, ['#8aa0c8', '#a8b8d8']); say(e.x, e.y + 1.4, one(['Blew a fuse!', 'Single again!', 'Heartbreaker!']), .74, '#c8d8f4'); return true;
      case 'coin5': Sound.go('quarter5'); buzz([14, 30, 14]); ring('#ffe28a', 1.1); sparks(7, '#ffe28a', 5); say(e.x, e.y + 1, one(['Ka-ching!', 'Keep the change', 'Twenty-five cents!']), .7, '#ffe28a'); return true;
      case 'buzzon5': { const o = sim.items.find(q => q.id === e.id); Sound.go('buzzon5', o && o.buzzT ? o.buzzT - sim.t : 4); buzz([20, 20, 20, 20, 20, 20, 20, 20]); say(e.x, e.y + 1.7, one(['Brrrrrrr!', 'Oooh, that’s the spot', 'Good vibrations!']), .74, '#ffb0c0'); return true; }
      case 'buzzoff5': Sound.go('buzzoff5'); if (now('bo5', 3)) say(e.x, e.y + 1.5, one(['Is that it?', 'Got another quarter?', 'Was it good for you?']), .6, '#f4e2ba'); return true;
      case 'test5': Sound.go('test5', e.lev); buzz(20); ring('#ff9aa8', 1.2, e.x, e.y + .3); return true;
      case 'verdict5': Sound.go('verdict5', e.lev); say(e.x, e.y + .7, e.lev === 1 ? one(['Cold fish', 'Is it in yet?', 'Limp']) : e.lev === 2 ? one(['Warm!', 'Not bad', 'Keep going']) : one(['Hot stuff!', 'Yes! Yes! Yes!', 'Ding ding ding!']), .66 + .08 * e.lev, ['#a8d8f4', '#ffd98a', '#ff9a8a'][e.lev - 1]); if (e.lev === 3) { hearts(12, e.x, e.y); buzz([20, 20, 20, 20, 60]); cam.shake = max(cam.shake, .14); } return true;
      case 'mirror5': Sound.go('mirror5'); sparks(8, '#fffbe0', 5); if (now('mi5', 2.6)) say(e.x, e.y + 1.1, one(['Looking good', 'Kinky', 'A bit to the left']), .6, '#fff6d8'); return true;
      case 'rpm5': Sound.go('rpm5', e.at); buzz(14); say(e.x, e.y + .9, ['Thirty-three', 'Forty-five', 'Seventy-eight!'][e.at || 0], .66 + .06 * (e.at || 0), '#ffe0a0'); return true;
      case 'groove5': if (now('gr5', .25)) { Sound.go('groove5', e.at); ring('#f4e2ba', 1); dust(e.x, e.y, 3, 1.8, .16, '#d8c8a8'); if (now('gs5', 2)) say(e.x, e.y + .9, one([['Nice and slow', 'Slow dance'], ['Groovy!', 'In the groove'], ['Wheee!', 'Too fast!']][e.at || 0]), .64, '#ffe0a0'); } return true;
      case 'spot5': if (now('sp5', 1)) Sound.go('spot5'); face(e.id, 'mad', .9); if (now('ss5', 4)) say(e.x, e.y + 1.8, one(['I see you', 'Oh no you don’t', 'Not on my watch']), .56, '#f4e2ba'); return true;
      case 'blocked5': Sound.go('blocked5'); face(e.id, 'smug', 1.4); buzz(16); dust(e.x, e.y, 3, 1.6, .16, '#f4e8d1'); if (now('bk5', 1.4)) say(e.x - .3, e.y + 1.2, one(['Denied!', 'Not tonight', 'She’s with me']), .72, '#ffb09a'); return true;
      case 'slurp5': Sound.go('slurp5'); face(e.id, 'smug', .8); if (now('sl5', 1.4)) say(e.x + .4, e.y + 1.6, one(['Slurp!', 'He swallowed', 'Deep breath!']), .66, '#c8e8ff'); return true;
      case 'blown5': Sound.go('blown5'); buzz([20, 10, 20]); cam.shake = max(cam.shake, .14); rep(14, () => { const a = e.a + rand(-.35, .35), v = rand(5, 12); add({ k: 'puff', x: e.x, y: e.y, vx: cos(a) * v, vy: sin(a) * v, r: rand(.12, .26), t: 0, life: rand(.4, .8), c: '#f4faff', drag: 2.4, gr: .6 }); }); if (now('bw5', 1.4)) say(e.x - .6, e.y + 1.2, one(['Blown!', 'Out the top!', 'Whoosh!']), .7, '#dff0ff'); return true;
      case 'choke5': Sound.go('choke5'); face(e.id, 'ouch', 2.2); buzz([50, 30, 50, 30, 30]); cam.shake = max(cam.shake, .42); rep(18, () => add({ k: 'puff', x: e.x + rand(0, 2.4), y: e.y + rand(-.2, 2), vx: rand(-4, 2), vy: rand(1, 6), r: rand(.16, .36), t: 0, life: rand(.5, 1), c: one(['#5a4a48', '#8a7a74', '#c8c0b8']), drag: 2, gr: .7 })); say(e.x + .8, e.y + 2.6, one(['Hack! Kaff!', 'Too big!', 'Down the wrong pipe!']), .92, '#ffb09a'); return true;
      default: return on0(e, G);
    }
  };

  /* ---------------- who they are, for the card after a loss, and where their mouths are, for those who cannot take the strain (puke.js: across and up from the middle, facing left) ---------------- */
  L5.who = { randy: 'Randy', candy: 'Candy', rod: 'Rod', fanny: 'Fanny', blocker: 'Cockblocker', blower: 'Snowblower' }; L5.named = ['randy', 'candy', 'rod', 'fanny'];          // named: these go without "the"
  if (window.Puke && window.Puke.GOB) Object.assign(window.Puke.GOB, { randy: [0, -.12], candy: [0, -.1], rod: [0, -.16], fanny: [0, -.14], blocker: [-.12, .42], blower: [-1.4, -.5] });

  /* ---------------- what the note beside the launcher must not lie on: whatever somebody has to hit, and a lamp. (In four rounds of the first ten it does lie on a lamp, and there it stays where it has always been: only the second ten have an n9 of 1000 and more) ---------------- */
  L5.sees = (o, lv) => o.k === 'coin5' || o.k === 'rpm5' || o.k === 'mirror5' || o.k === 'spot5' && !!lv && lv.n9 > 999;

  /* ---------------- the campaign ends with the last boss there is now ---------------- */
  L5.camp.last = 'sh80';

  /* ---------------- somebody who has been playing is told once, on the map, that there is twice as much of the lodge, and since 9.7 of Total Rectall and Nice Package too: all three grew in the same version, so one message does for all of them. more5 in the player file: 1 is still to be told, 2 has been told or began with it ---------------- */
  const word0 = L5.word; L5.word = o => { const P = Array.isArray(o.players) ? o.players : [o]; return { ...word0(o), more5: o.more5 || (P.some(p => p && p.best && Object.keys(p.best).length) ? 1 : 2) }; };
  const news0 = L5.news; L5.news = q => {
    const { root, keep, toast, pic, here } = q; if (root.more5 === undefined) { root.more5 = 2; keep(); } if (root.lodge5) { if (root.more5 === 1) { root.more5 = 2; keep(); } return news0(q); }          // whoever is only now told about the lodge itself does not need to hear that it has grown
    if (root.more5 !== 1 || root.fresh) return news0(q); root.more5 = 2; keep(); setTimeout(() => { if (here()) toast(`<img src="${pic('key')}" alt=""><span><b>Three campaigns are twice as long</b>Total Rectall, Nice Package and The Shag Lodge: ten more levels in every place, and nobody has changed the sheets.</span>`); }, 700);
  };
})();
