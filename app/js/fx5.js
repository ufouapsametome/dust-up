/* Dust-Up: what happens on the screen and in the speaker when the fifth batch of clockwork does something (8.7). One function for each new event. main.js calls it with the event and a box of tools (`add` a speck, `say` a word, `dust`, `buzz`, `faces`, `cam`, `sim`, `clock`).
   The sounds are at the end. Pictures and noises only: nothing in here has any say in how a level plays. */
(function () {
  'use strict';
  const { sin, cos, PI, max, min } = Math, TAU = PI * 2, any = L => L[Math.random() * L.length | 0], rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const all = (T, mood, secs) => { for (const o of T.sim.bots) if (!o.out) T.faces.set(o.id, [mood, T.clock + secs]); };
  const ring = (T, x, y, r, gr, life, c, o) => T.add({ k: 'ring', x, y, r, gr, t: 0, life, c, ...o }), shake = (T, v) => { T.cam.shake = max(T.cam.shake, v); };
  const FX = window.FX5 = {
    /* ---- wind and fire ---- */
    fart5(e, T) {
      const big = e.big > 2; Sound.go('fart5', big ? 1 : .5); T.buzz(big ? [70, 30, 60, 20, 40] : [30, 20, 20]); shake(T, big ? .3 : .12); rep(big ? 26 : 13, i => { const a = Math.atan2(e.dy, e.dx) + T.rand(-.3, .3), v = T.rand(3, big ? 13 : 8); T.add({ k: 'puff', x: e.x, y: e.y, vx: cos(a) * v, vy: sin(a) * v, r: T.rand(.12, .34), gr: 1.3, t: -i * .016, life: T.rand(.5, 1.1), drag: 3, c: any(['#c8d86a', '#a8c04a', '#e2e6a0', '#8fae3c']) }); });
      T.say(e.x + e.dx, e.y + 1.3, big ? any(['PFFFFRRRT!', 'BRRRAAAP!', 'FFFRRROOP!']) : any(['Pffft', 'Frrrp', 'Phhht']), big ? 1.05 : .7, '#dcea8a'); all(T, big ? 'eek' : 'up', 1.2);
    },
    squeak5(e, T) { Sound.go('squeak5'); T.buzz(8); T.say(e.x, e.y + .9, any(['pip', 'pfft', 'eep']), .5, '#ffd0de'); all(T, 'laugh', 1.1); },
    whoosh5(e, T) { Sound.go('whoosh5'); T.buzz([90, 20, 60]); shake(T, .34); rep(16, () => { const v = T.rand(4, 13), a = Math.atan2(e.dy, e.dx) + T.rand(-.25, .25); T.add({ k: 'spark', x: e.x + e.dx, y: e.y + e.dy, vx: cos(a) * v, vy: sin(a) * v + 1, t: 0, life: T.rand(.3, .8), c: any(['#ffe28a', '#ff9a3c', '#fff6d0']), drag: 1.4 }); }); },
    catch5(e, T) { Sound.go('catch5'); rep(3, () => T.add({ k: 'spark', x: e.x + T.rand(-.2, .2), y: e.y + T.rand(-.5, .5), vx: T.rand(-1, 1), vy: T.rand(1.5, 4.5), t: 0, life: T.rand(.3, .8), c: any(['#ffe28a', '#ff9a3c']), drag: 1 })); },
    toast5(e, T) { Sound.go('toast5'); T.buzz(18); rep(7, () => T.add({ k: 'puff', x: e.x + T.rand(-.3, .3), y: e.y, vx: T.rand(-.5, .5), vy: T.rand(1, 2.4), r: T.rand(.12, .26), gr: .6, t: 0, life: T.rand(.7, 1.4), drag: .6, c: any(['#3a3440', '#5a5260', '#2a2430']) })); if (Math.random() < .34) T.say(e.x, e.y + 1, any(['Crispy!', 'Extra crispy!', 'Well done!', 'Medium rare!']), .62, '#ffb46a'); },
    snuff5(e, T) { Sound.go('snuff5'); rep(5, () => T.add({ k: 'puff', x: e.x, y: e.y, vx: T.rand(-.3, .3), vy: T.rand(.6, 1.6), r: .1, gr: .5, t: 0, life: 1.1, drag: .5, c: '#d8d2dc' })); T.say(e.x, e.y + .8, 'Aw', .6, '#dfe6f2'); },
    light5(e, T) { Sound.go('light5'); T.buzz(14); ring(T, e.x, e.y, .2, 1.3, .35, '#ffd28a'); rep(6, () => T.add({ k: 'star', x: e.x, y: e.y, vx: T.rand(-2, 2), vy: T.rand(0, 3), r: T.rand(.06, .13), t: 0, life: .5, c: '#ffe9a8', drag: 2 })); },
    /* ---- the airliner ---- */
    bank5(e, T) { Sound.go('bank5'); T.buzz([30, 30, 50]); shake(T, .16); T.say(e.x + (e.a < 0 ? 2 : -2), e.y + 3.1, any(['Bing-bong!', 'Seat belts!', 'Turbulence!', 'Going down!', 'Brace! Brace!']), .72, '#ffe6a8'); all(T, 'eek', 1.4); },
    trolley5(e, T) { Sound.go('trolley5', Math.min(1, Math.abs(e.v) / 6)); if (Math.abs(e.v) > 4) T.add({ k: 'puff', x: e.x, y: e.y - .4, vx: 0, vy: .4, r: .08, gr: .3, t: 0, life: .4, drag: 1, c: '#fff2e2' }); },
    served5(e, T) { Sound.go('served5'); T.buzz(22); shake(T, .1); rep(6, () => T.add({ k: 'spark', x: e.x, y: e.y + .3, vx: T.rand(-3, 3), vy: T.rand(1, 5), t: 0, life: T.rand(.3, .7), c: any(['#c8862c', '#ffd23a', '#fff6e2', '#e0364c']), drag: 1 })); if (Math.random() < .6) T.say(e.x, e.y + 1, any(['Nuts?', 'Coffee?', 'Tea?', 'Chicken?', 'Beef?', 'Mind your elbows!', 'Napkin?', 'More nuts?']), .56, '#fff2c0'); },
    /* ---- the washing machine ---- */
    spin5(e, T) {
      Sound.go('spin5', e.secs / 6); T.buzz([20, 40, 20, 40, 20]); T.say(e.bx, e.by + 1.2, any(['Click!', 'Spin cycle!', 'Tumble!']), .62, '#ffe6a8'); const n = e.secs * 9 | 0; rep(n, i => { const a = T.rand(0, TAU), r = T.rand(.2, e.r * .9), x = e.x + cos(a) * r, y = e.y + sin(a) * r; T.add({ k: i % 3 ? 'puff' : 'ring', x, y, r: T.rand(.05, .16), gr: T.rand(.1, .5), vx: -sin(a) * -2, vy: cos(a) * -2, t: -i / 9, life: T.rand(.4, .8), drag: 1, c: i % 3 ? '#f4fbff' : '#e8f6ff' }); });
      for (const o of T.sim.bots) if (!o.out && Math.hypot(o.x - e.x, o.y - e.y) < e.r) T.faces.set(o.id, ['eek', T.clock + e.secs]);
    },
    park5(e, T) { Sound.go('park5'); T.buzz([40, 30, 60]); T.say(e.x, e.y + 1.7, any(['No parking!', 'TOOT TOOT!', 'Parked!', 'All ashore!']), .8, '#ffe9a0'); all(T, 'laugh', 2); },
    rock5(e, T) { Sound.go('rock5'); T.buzz([12, 60, 12, 60, 12]); T.say(e.bx, e.by + 1.2, any(['Rock-a-bye!', 'Gently!', 'Shhh…']), .6, '#cfe8ff'); rep(16, i => { const a = T.rand(0, TAU), r = T.rand(.2, e.r * .8); T.add({ k: 'ring', x: e.x + cos(a) * r, y: e.y + sin(a) * r, r: T.rand(.05, .12), gr: .2, vx: 0, vy: .5, t: -i * .2, life: .7, drag: 1, c: '#e8f6ff' }); }); for (const o of T.sim.bots) if (!o.out && Math.hypot(o.x - e.x, o.y - e.y) < 3) T.faces.set(o.id, ['laugh', T.clock + e.secs]); T.say(e.x, e.y + .5, any(['Hee hee!', 'Ooh, that tickles!', 'Again! Again!', 'So soft!']), .62, '#fff6e2'); },
    knob5(e, T) { Sound.go('dial5', e.n ? 1 : .2); T.buzz(12); T.say(e.x - .3, e.y + 1.25, e.n ? any(['Heavy duty!', 'Oh, it’s on!', 'No more nice!']) : any(['Delicates!', 'Gentle!']), .62, e.n ? '#ff9a9a' : '#cfe8ff'); if (e.n) all(T, 'eek', 1.4); },
    done5(e, T) { Sound.go('done5'); T.buzz(12); T.say(e.x, e.y + .4, e.open ? any(['Ding!', 'All done!']) : any(['Ding!', 'Locked!', 'Clunk!']), .6, e.open ? '#b8f0a8' : '#ffc0b0'); for (const o of T.sim.bots) if (!o.out && Math.hypot(o.x - e.x, o.y - e.y) < 3) T.faces.set(o.id, ['laugh', T.clock + 1.4]); },
    washed5(e, T) { Sound.go('washed5'); T.buzz(20); shake(T, .12); ring(T, e.x, e.y, .2, 2.2, .3, '#ffffff'); rep(5, () => T.add({ k: 'star', x: e.x, y: e.y, vx: T.rand(-4, 4), vy: T.rand(-2, 4), r: T.rand(.07, .14), t: 0, life: .5, c: '#ffe9a8', drag: 2 })); if (Math.random() < .5) T.say(e.x, e.y + .8, any(['Clonk!', 'Bonk!', 'Rinsed!', 'Pressed!', 'Dunk!']), .56, '#fff6e2'); },
    click5(e, T) { Sound.go('click5'); T.buzz(8); T.say(e.x, e.y + 1.1, any(['Busy!', 'Wait!']), .5, '#ffd0c0'); },
    /* ---- the row of balls ---- */
    clack5(e, T) { Sound.go('clack5', min(1, e.v / 2.2)); if (e.v > 1.2) { T.buzz(10); ring(T, e.x + 1.2, e.y, .15, 1.2, .2, '#ffffff'); } },
    slam5(e, T) { Sound.go('slam5'); T.buzz([40, 20, 40]); shake(T, .3); ring(T, e.x + .5, e.y, .2, 3, .3, '#fff2c0'); rep(12, () => T.add({ k: 'spark', x: e.x + .4, y: e.y, vx: T.rand(-7, 1), vy: T.rand(-2, 6), t: 0, life: T.rand(.3, .8), c: any(['#ffd56a', '#fff6d0', '#e8a83c']), drag: 1 })); T.say(e.x - .4, e.y + 1.2, any(['CLANG!', 'KA-CHANG!', 'DOINNNG!']), .8, '#ffe28a'); all(T, 'eek', 1.2); },
    crush5(e, T) { Sound.go('slam5', .6); T.buzz(40); shake(T, .24); T.dust(e.x, 0, 10); T.say(e.x, e.y + 1.2, any(['SPLAT!', 'CRUNCH!', 'Flat!']), .7, '#ffd0c0'); },
    wool5(e, T) { Sound.go('wool5'); T.say(e.x, e.y + 1.1, any(['Pff', 'Fomp', 'Mmf']), .62, '#ffd0e4'); rep(7, () => T.add({ k: 'puff', x: e.x, y: e.y, vx: T.rand(-2, 2), vy: T.rand(-1, 2), r: T.rand(.06, .14), gr: .3, t: 0, life: .8, drag: 2, c: '#ffc2dc' })); },
    /* ---- upside down, and run over ---- */
    flip5(e, T) { Sound.go(e.up ? 'flip5' : 'flop5'); T.buzz([30, 30, 80]); shake(T, .34); ring(T, e.x, e.y, .3, 5, .5, '#ffe28a'); T.say(e.x - .4, e.y + 1.4, e.up ? any(['Up yours!', 'Bottoms up!', 'Whoa!', 'Wrong way up!']) : any(['Down again!', 'Oof!', 'Going down!']), .72, '#ffe28a'); all(T, 'eek', 1.6); rep(22, () => T.add({ k: 'puff', x: T.rand(4, 23), y: e.up ? .2 : 9, vx: 0, vy: (e.up ? 1 : -1) * T.rand(4, 11), r: T.rand(.05, .14), gr: .1, t: 0, life: T.rand(.6, 1.2), drag: .4, c: '#cfe2f4' })); },
    flat5(e, T) { Sound.go('flat5'); T.buzz(34); shake(T, .2); ring(T, e.x, e.y, .2, 2, .25, '#fff2c0'); T.say(e.x, e.y + 1, any(['CRUNCH!', 'Squish!', 'Flat!', 'Pancake!']), .62, '#ffd0c0'); },
    /* ---- the dish ---- */
    ping5(e, T) { Sound.go('ping5', e.n / e.need); T.buzz(12); ring(T, e.x, e.y, .15, 1.6, .3, '#7af0a0'); T.say(e.x + .6, e.y + 1.0 + e.n * .3, e.n >= e.need ? 'FULL!' : e.n + ' of ' + e.need, .58, '#b8f8c8'); },
    signal5(e, T) { Sound.go('signal5'); T.buzz([60, 30, 60, 30, 120]); shake(T, .4); T.say(e.x - 1, e.y + 2.2, any(['LOUD AND CLEAR!', 'FULL FRONTAL SIGNAL!', 'COMING THROUGH!']), 1.0, '#ffe14d'); all(T, 'eek', 1.6); },
    fry5(e, T) { Sound.go('fry5'); T.buzz(20); rep(9, () => T.add({ k: 'spark', x: e.x, y: e.y + .5, vx: T.rand(-4, 4), vy: T.rand(0, 6), t: 0, life: T.rand(.3, .7), c: any(['#7af0a0', '#ffe14d', '#ffffff']), drag: 1.4 })); if (Math.random() < .5) T.say(e.x, e.y + 1.1, any(['Bzzzt!', 'Static!', 'Kssshh!', 'Mmm, jazz!']), .56, '#b8f8c8'); },
    tilt5(e, T) { Sound.go('tilt5'); T.buzz([16, 20, 16]); shake(T, .1); T.say(e.x - .6, e.y + 1, e.stuck ? 'Stuck!' : any(['Creeeak!', 'Clunk!', 'Ka-chunk!']), .6, '#dfe6f2'); },
    /* ---- the hole, and what goes through it ---- */
    rollhole5(e, T) { Sound.go('rollhole5'); T.buzz(18); T.say(e.x, e.y + 1.2, any(['Boing!', 'Wheee!', 'Roll with it!']), .62, '#ffe28a'); },
    flop5(e, T) { Sound.go('flop10'); T.buzz(16); T.say(e.x, e.y + 1.7, e.miss ? 'Aww!' : any(['Flop!', 'Fwip!', 'Slap!']), .62, '#e6d8ff'); rep(6, i => T.add({ k: 'puff', x: e.x + (i - 2.5) * .3, y: e.y + .1, vx: (i - 2.5) * .9, vy: .5, r: .12, gr: .4, t: 0, life: .5, drag: 2, c: '#fff6e2' })); },
    gape5(e, T) { Sound.go('gape5'); all(T, 'eek', 1.2); },
    holed5(e, T) { Sound.go('flat5'); T.buzz(20); T.dust(e.x, e.y - .2, 6, 2, .2, '#fff6e2'); T.say(e.x, e.y + 1, any(['Ooof!', 'Splat!', 'Thud!']), .6, '#ffd0c0'); },
    quake5(e, T) { Sound.go('quake5'); T.buzz([80, 30, 50]); shake(T, .55); ring(T, e.x, e.y + .1, .4, 6, .4, '#fff2c0'); rep(18, () => T.add({ k: 'puff', x: e.x + T.rand(-1.6, 1.6), y: e.y + .1, vx: T.rand(-5, 5), vy: T.rand(.5, 3.5), r: T.rand(.12, .3), gr: .9, t: 0, life: T.rand(.5, 1), drag: 2.4, c: '#efe2c8' })); T.say(e.x, e.y + 2, any(['WHUMP!', 'KLANNNG!', 'DOOOM!']), .95, '#ffe28a'); },
    /* ---- the slot machine ---- */
    nudge5(e, T) { Sound.go('nudge5'); T.buzz(16); ring(T, e.x, e.y, .2, 1.4, .25, '#ffe9a0'); T.say(e.x - .3, e.y + 1, any(['Nudge!', 'Boop!', 'Ka-chik!']), .56, '#ffe9a0'); },
    arm5(e, T) { Sound.go('arm5'); T.buzz([20, 30, 60]); shake(T, .14); T.say(e.x, e.y + 1.2, any(['Give it a yank!', 'Pull!', 'Ka-CHUNK!']), .66, '#ffe9a0'); },
    reels5(e, T) { Sound.go('reels5', e.two ? 1 : .5); if (e.two && Math.random() < .6) T.say(e.x, e.y + 2.6, any(['So close!', 'Just a pair!', 'One short!']), .6, '#ffc0d8'); },
    jackpot5(e, T) { Sound.go('jackpot5'); T.buzz([60, 40, 60, 40, 60, 40, 200]); shake(T, .3); T.say(e.x, e.y + 3, e.what === 'dd' ? 'DOUBLE Ds!' : any(['JACKPOT!', 'THREE OF A KIND!']), 1.15, '#ffe14d'); all(T, 'eek', 2); rep(40, i => T.add({ k: 'star', x: e.x + T.rand(-3, 3), y: e.y + 2, vx: T.rand(-5, 5), vy: T.rand(1, 7), r: T.rand(.08, .18), t: -i * .02, life: T.rand(.6, 1.2), c: any(['#ffe14d', '#ff5f9c', '#4fd0ff']), drag: 1 })); },
    coin5(e, T) { if (e.i % 2) return; Sound.go('coin5', T.rand(.6, 1)); },
    paid5(e, T) { Sound.go('flat5', .7); T.buzz(20); T.say(e.x, e.y + 1, any(['Ka-ching!', 'Cha-ching!', 'Buried!', 'Keep the change!']), .56, '#ffe9a0'); },
    /* ---- the power strip ---- */
    unplug5(e, T) { Sound.go('unplug5'); T.buzz([14, 20, 40]); rep(10, () => T.add({ k: 'spark', x: e.x + .4, y: e.y, vx: T.rand(-6, 1), vy: T.rand(-2, 4), t: 0, life: T.rand(.2, .6), c: any(['#fff6b0', '#8fd8ff', '#ffffff']), drag: 1 })); T.say(e.x - .6, e.y + 1, e.what === 'lamp' ? any(['Lights out!', 'Who did that?', 'Ooh, dark!']) : e.what === 'strip' ? any(['All at once!', 'Everything off!', 'The full strip!']) : any(['Pop!', 'Yoink!', 'Bzzt!', 'Pulled out!']), .66, '#ffe9a0'); if (e.what === 'lamp') all(T, 'eek', 1.6); },
    /* ---- the worm ---- */
    thump5(e, T) { Sound.go('thump5'); T.buzz(24); T.dust(e.x, e.y + .1, 6, 2, .18, '#c8a070'); },
    dig5(e, T) { Sound.go('dig5'); shake(T, .07); rep(3, () => T.add({ k: 'puff', x: e.x + T.rand(-.3, .3), y: e.y + .05, vx: T.rand(-1, 1), vy: T.rand(1.5, 3.5), r: T.rand(.06, .12), gr: .1, t: 0, life: .5, drag: .6, c: any(['#8a5a34', '#6a4024', '#a8774a']) })); },
    ram5(e, T) { Sound.go('ram5'); T.buzz([50, 20, 30]); shake(T, .3); rep(16, () => T.add({ k: 'puff', x: e.x + T.rand(-.4, .4), y: e.y + .2, vx: T.rand(-4, 4), vy: T.rand(3, 9), r: T.rand(.08, .2), gr: .2, t: 0, life: T.rand(.5, 1), drag: 1, c: any(['#8a5a34', '#6a4024', '#a8774a']) })); T.say(e.x, e.y + 2.6, e.loo ? any(['OCCUPIED!', 'Blast off!', 'Mind the gap!', 'Up she goes!']) : any(['Hello?', 'Who’s there?', 'Anybody?']), e.loo ? .85 : .6, '#ffd0de'); },
    dump5(e, T) { Sound.go('dump5'); T.buzz([40, 20, 30]); shake(T, .3); T.dust(e.x, e.y - .6, 12, 4, .3, '#8a5a34'); T.chips && T.chips(e.x, e.y, 'wood', 8); T.say(e.x, e.y + 1.4, any(['SPLOSH!', 'CRASH!', 'Flushed!', 'What a dump!']), .82, '#ffe0a8'); },
    loos5(e, T) { shake(T, .4); T.say(e.x, e.y + 2.2, any(['Double flush!', 'Number two!', 'Two for one!']), .8, '#ffe14d'); },
    worm5(e, T) { Sound.go('flat5', .6); T.buzz(16); T.say(e.x, e.y + 1, any(['Slurp!', 'Squish!', 'Coming through!']), .56, '#ffd0de'); },
    snap5(e, T) { Sound.go('snap5'); T.buzz(30); shake(T, .16); T.say(e.x, e.y + 1.2, 'SNAP!', .8, '#ffe28a'); },
    ow5(e, T) { Sound.go('ow5'); T.buzz([60, 40, 60]); T.say(e.x, e.y + 1.2, any(['OW! OW! OW!', 'YOWWW!', 'My end! Which end?']), .85, '#ffb0c4'); all(T, 'laugh', 2.4); },
    /* ---- the toilet ---- */
    flush5(e, T) { Sound.go('flush5'); T.buzz([30, 30, 80, 30, 60]); shake(T, .2); T.say(e.x - .6, e.y + 1.2, e.open ? any(['Whoosh!', 'All clear!']) : any(['FWOOOSH!', 'Uh-oh!', 'It’s coming up!', 'Oh no no no!']), .8, '#9fe8ff'); if (!e.open) rep(30, i => T.add({ k: 'drop', x: T.sim.wc5.x + T.rand(-1.6, 1.6), y: T.sim.wc5.H, vx: T.rand(-4, 4), vy: T.rand(3, 9), r: T.rand(.05, .13), t: -i * .04, life: 1.2, c: any(['#9fdff2', '#7fb8a8', '#d8f6ff']) })); },
    valve5(e, T) { Sound.go('valve5'); T.buzz([80, 30, 40, 30, 120]); shake(T, .34); T.say(T.sim.wc5.x, T.sim.wc5.H + 1.8, any(['GLUG GLUG GLUG!', 'It’s moving!', 'Down she goes!']), .95, '#9fe8ff'); all(T, 'eek', 3); },
    light6(e, T) { Sound.go('click5'); T.say(e.x, e.y + 1.6, any(['Harder!', 'Too light!', 'Put some weight on it!']), .56, '#ffd0c0'); },
    seep5(e, T) { T.say(e.x, e.y + .6, any(['It’s going down…', 'Drip, drip…']), .6, '#9fe8ff'); },
    glug5(e, T) { Sound.go('glug5'); T.buzz(26); T.say(e.x, e.y + 2.2, any(['Glorp!', 'Shlurp!', 'Bye bye!', 'Bloop!']), .7, '#9fe8ff'); rep(5, () => T.add({ k: 'ring', x: e.x + T.rand(-.5, .5), y: e.y + T.rand(0, .8), r: T.rand(.06, .16), gr: .3, vy: 1.6, t: 0, life: .7, c: '#d8f6ff' })); },
    /* ---- breakfast ---- */
    lever5(e, T) { Sound.go('lever5'); T.buzz(16); T.say(e.x - .4, e.y + 1, any(['Click!', 'Tick tick tick…', 'Get it up!']), .6, '#ffe9a0'); },
    empty5(e, T) { Sound.go('click5'); T.say(e.x - .4, e.y + 1, any(['No more bread!', 'All out!', 'Empty!']), .6, '#ffd0c0'); },
    dial5(e, T) { Sound.go('dial5', e.n / 3); T.buzz(12); T.say(e.x, e.y + .9, ['Pale!', 'Golden!', 'Black!'][e.n - 1], .62, '#ffe9a0'); },
    pop5(e, T) { Sound.go(e.stuck ? 'stuck5' : 'pop5'); T.buzz([10, 20, 30]); if (e.stuck) { T.say(e.x, e.y + 1.3, any(['Stuck!', 'It’s burning!', 'Mmmf!']), .8, '#ffb46a'); rep(14, i => T.add({ k: 'puff', x: e.x + T.rand(-.4, .4), y: e.y, vx: T.rand(-.4, .4), vy: T.rand(1, 2.4), r: T.rand(.12, .28), gr: .6, t: -i * .08, life: 1.4, drag: .5, c: any(['#4a4450', '#2a2430']) })); } else { T.say(e.x, e.y + .9, any(['POP!', 'BOING!', 'It’s up!']), .85, '#ffe9a0'); rep(8, () => T.add({ k: 'spark', x: e.x, y: e.y, vx: T.rand(-3, 3), vy: T.rand(3, 8), t: 0, life: .5, c: '#ffd9a0', drag: 1 })); } },
    topple5(e, T) { all(T, 'eek', 1.4); },
    crumb5(e, T) { Sound.go('crumb5'); rep(12, () => T.add({ k: 'puff', x: e.x, y: e.y, vx: T.rand(-3, 3), vy: T.rand(-1, 4), r: T.rand(.04, .1), gr: 0, t: 0, life: T.rand(.4, .8), drag: .8, c: any(['#ffd9a0', '#c87a34', '#e8a860']) })); T.say(e.x, e.y + .7, 'Crunch!', .56, '#ffe9a0'); },
    box5(e, T) { Sound.go('box5', e.n / 7); T.buzz(8); shake(T, .06 + e.n * .015); },
    bridge5(e, T) { Sound.go('tilt5'); T.buzz(20); T.say(e.x + 1, e.y + 1, any(['Clunk!', 'Bridge down!']), .6, '#ffe9a0'); },
    off5(e, T) { T.say(e.x, e.y + .8, e.k === 'cosy5' ? any(['Take it off!', 'Ooh, chilly!']) : any(['Lid’s off!', 'Clang!']), .62, '#ffd0e4'); if (e.k === 'lid5') Sound.go('slam5', .4); },
    gone5(e, T) { Sound.go('poof'); T.dust(e.x, e.y, 7, 1.6, .24, '#fff6e2'); }
  };
  if (!window.Sound || !Sound.kit) return;
  const K = Sound.kit, { tone, puff, voice, hz, rand, S } = K;
  Object.assign(S, {
    fart5(v = 1) { const n = v > .8 ? 15 : 7, f0 = v > .8 ? rand(88, 104) : rand(170, 205); for (let i = 0; i < n; i++) { const f = f0 * (1 + .16 * sin(i * 1.7)) * (1 - .02 * i) * rand(.94, 1.06); tone(f, f * .86, .06, .26 * v + .05, 'sawtooth', i * .042); tone(f * .5, f * .46, .06, .2 * v, 'square', i * .042); } puff(420, 190, .042 * n + .1, .55 * v, 'bandpass', 1.4); },
    squeak5() { tone(520, 760, .07, .12, 'sawtooth'); tone(640, 420, .09, .1, 'sawtooth', .07); puff(1200, 800, .1, .12, 'bandpass', 3); },
    whoosh5() { puff(180, 900, .28, .9, 'lowpass', .7); puff(900, 260, .7, .75, 'lowpass', .7, .2); puff(2600, 1400, .6, .22, 'bandpass', .8, .1); tone(70, 46, .7, .34, 'sawtooth', .05); },
    catch5() { for (let i = 0; i < 4; i++) puff(rand(2200, 5200), 1800, .018, .34, 'bandpass', 3, rand(0, .16)); puff(700, 380, .22, .2, 'lowpass', .8); },
    toast5() { puff(3400, 5200, .4, .2, 'highpass', .7); tone(190, 90, .16, .2, 'triangle'); },
    snuff5() { puff(2800, 900, .22, .4, 'bandpass', .8); },
    light5() { puff(1600, 4200, .16, .4, 'bandpass', 1.4); tone(880, 1320, .16, .08, 'triangle', .08); },
    bank5() { tone(784, 780, .5, .16, 'sine'); tone(622, 618, .7, .16, 'sine', .32); tone(150, 92, .5, .22, 'sawtooth', .02); puff(300, 160, .6, .3, 'lowpass', .8); },
    trolley5(v = 1) { for (let i = 0; i < 5; i++) { puff(rand(2400, 3600), 2000, .02, .16 * v + .03, 'bandpass', 5, i * .085 + rand(0, .02)); tone(rand(1500, 2300), 1500, .02, .035 * v + .01, 'triangle', i * .085); } puff(240, 200, .42, .22 * v, 'lowpass', 1); },
    served5() { tone(210, 120, .12, .3, 'square'); for (let i = 0; i < 4; i++) tone(rand(1700, 3100), rand(1500, 2600), .09, .07, 'triangle', .02 + i * .045); puff(1800, 700, .12, .4, 'bandpass', 1); },
    spin5(v = 1) { const n = v * 11 | 0; puff(2200, 900, .05, .5, 'bandpass', 1.5); for (let i = 0; i < n; i++) { const t = .12 + i * .54; puff(260, 130, .4, .42, 'lowpass', .9, t); tone(74, 56, .34, .26, 'triangle', t); puff(900, 420, .22, .1, 'bandpass', .8, t + .2); } },
    park5() { for (const [i, d] of [[0, .16], [.24, .5]]) { tone(147, 147, d, .12, 'sawtooth', i); tone(185, 185, d, .09, 'sawtooth', i); puff(500, 400, d, .16, 'lowpass', .8, i); } },
    rock5() { for (let i = 0; i < 4; i++) { puff(240, 150, .5, .3, 'lowpass', .8, i * .85); tone(i % 2 ? 392 : 523, i % 2 ? 392 : 523, .6, .07, 'sine', .1 + i * .85); tone(i % 2 ? 494 : 659, i % 2 ? 494 : 659, .6, .05, 'sine', .1 + i * .85); } },
    done5() { tone(1318, 1318, .3, .09, 'triangle'); tone(1976, 1976, .5, .06, 'sine', .02); puff(900, 300, .07, .5, 'bandpass', 1.6, .06); tone(180, 110, .08, .24, 'square', .06); },
    washed5() { tone(230, 88, .16, .42, 'triangle'); puff(700, 260, .1, .5, 'lowpass', 1); tone(980, 760, .12, .07, 'square', .01); },
    click5() { tone(320, 240, .04, .16, 'square'); puff(1500, 900, .03, .3, 'bandpass', 2); },
    clack5(v = 1) { tone(rand(2300, 2500), 2200, .05, .05 + .12 * v, 'triangle'); tone(3600, 3400, .03, .05 * v, 'sine'); puff(3200, 2000, .015, .3 * v + .05, 'bandpass', 3); },
    slam5(v = 1) { puff(1400, 300, .22, .8 * v, 'lowpass', .8); tone(196, 180, .5, .22 * v, 'square'); tone(523, 510, .7, .1 * v, 'triangle'); tone(887, 870, .8, .07 * v, 'triangle', .01); tone(1410, 1400, .5, .04 * v, 'sine', .01); },
    wool5() { puff(420, 160, .18, .6, 'lowpass', .7); tone(120, 80, .1, .16, 'sine'); },
    flip5() { tone(90, 420, .5, .26, 'sawtooth'); tone(180, 840, .5, .1, 'triangle', .03); puff(300, 2400, .45, .5, 'bandpass', .8); tone(1200, 1210, .3, .05, 'sine', .42); },
    flop5() { tone(420, 80, .5, .26, 'sawtooth'); tone(840, 160, .5, .1, 'triangle', .03); puff(2400, 260, .45, .5, 'bandpass', .8); },
    flat5() { puff(900, 180, .16, .8, 'lowpass', .9); tone(150, 62, .16, .4, 'square'); for (let i = 0; i < 3; i++) puff(rand(1800, 3200), 1200, .03, .3, 'bandpass', 3, .02 + i * .03); },
    ping5(v = .5) { const f = 660 + 660 * v; tone(f, f, .22, .12, 'sine'); tone(f * 2, f * 2, .14, .05, 'triangle', .01); },
    signal5() { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .16, .1, 'square', i * .07)); tone(110, 880, .7, .16, 'sawtooth', .2); puff(600, 4200, .7, .35, 'bandpass', 1.2, .2); },
    fry5() { for (let i = 0; i < 5; i++) { puff(rand(2600, 5200), 2400, .03, .32, 'highpass', 1, i * .035); tone(rand(90, 130), 90, .04, .14, 'sawtooth', i * .035); } },
    tilt5() { tone(160, 118, .3, .2, 'sawtooth'); tone(204, 150, .26, .09, 'square', .05); puff(700, 300, .06, .5, 'bandpass', 1.6, .26); },
    rollhole5() { tone(180, 520, .22, .22, 'triangle'); for (let i = 0; i < 5; i++) tone(300 + i * 40, 260 + i * 40, .05, .08, 'sine', .22 + i * .09); },
    flop10() { puff(1200, 300, .1, .6, 'bandpass', .9); tone(260, 90, .14, .2, 'triangle', .02); },
    gape5() { tone(880, 110, .7, .14, 'sine', .1); tone(886, 114, .7, .08, 'triangle', .1); },
    quake5() { tone(120, 38, .5, .42, 'sine'); puff(500, 90, .35, .7, 'lowpass', .8); tone(620, 600, .7, .1, 'square', .01); tone(1420, 1400, .6, .05, 'triangle', .01); },
    nudge5() { for (let i = 0; i < 4; i++) { puff(2100, 1200, .02, .4, 'bandpass', 4, i * .07); tone(520, 500, .02, .08, 'square', i * .07); } tone(220, 160, .06, .2, 'square'); },
    arm5() { tone(140, 70, .3, .3, 'sawtooth'); puff(900, 300, .1, .6, 'bandpass', 1.4); for (let i = 0; i < 7; i++) puff(2300, 1300, .02, .36, 'bandpass', 4, .22 + i * .055); },
    reels5(v = 1) { const f = v > .8 ? [523, 659] : [330, 262]; f.forEach((q, i) => tone(q, q, .14, .09, 'triangle', i * .12)); },
    jackpot5() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { tone(f, f, .13, .1, 'square', i * .1); tone(f * 2, f * 2, .1, .04, 'triangle', i * .1); }); for (let i = 0; i < 9; i++) tone(1568, 1568, .05, .06, 'square', .75 + i * .08); },
    coin5(v = 1) { tone(rand(2100, 2500), 2300, .05, .06 * v, 'triangle'); tone(rand(3100, 3500), 3200, .07, .04 * v, 'sine', .02); },
    unplug5() { puff(2600, 900, .05, .6, 'bandpass', 1.6); for (let i = 0; i < 4; i++) puff(rand(3000, 6000), 2600, .02, .3, 'highpass', 1, .04 + i * .03); tone(120, 40, .4, .24, 'sawtooth', .05); },
    thump5() { tone(95, 48, .16, .42, 'sine'); puff(260, 120, .12, .4, 'lowpass', .8); },
    dig5() { puff(rand(200, 320), 140, .22, .36, 'lowpass', 1); tone(rand(58, 70), 50, .18, .14, 'triangle'); },
    ram5() { tone(70, 300, .22, .4, 'triangle'); puff(500, 200, .2, .7, 'lowpass', .8); puff(1700, 600, .12, .3, 'bandpass', 1, .05); },
    dump5() { puff(1500, 260, .26, .8, 'lowpass', .8); for (let i = 0; i < 6; i++) tone(rand(180, 420), rand(120, 200), .05, .14, 'square', i * .035); puff(340, 180, .3, .5, 'lowpass', 1, .12); },
    snap5() { puff(3200, 900, .04, 1, 'bandpass', 1.2); tone(900, 300, .05, .24, 'square'); },
    ow5() { tone(620, 980, .12, .14, 'sawtooth'); tone(980, 420, .4, .14, 'sawtooth', .12); tone(486, 210, .4, .08, 'square', .12); },
    flush5() { puff(600, 2400, .5, .6, 'bandpass', .7); puff(2400, 500, 1.6, .7, 'bandpass', .7, .4); puff(220, 120, 1.8, .5, 'lowpass', .8, .3); tone(90, 60, .2, .3, 'square'); },
    valve5() { for (let i = 0; i < 9; i++) { const f = rand(120, 190); tone(f, f * 2.1, .1, .22, 'sine', .1 + i * .17); } puff(900, 260, 1.7, .6, 'bandpass', .8, .1); tone(70, 50, .3, .4, 'triangle'); },
    glug5() { tone(150, 420, .12, .3, 'sine'); tone(180, 520, .12, .26, 'sine', .14); puff(700, 300, .2, .3, 'bandpass', 1.4, .05); },
    lever5() { tone(300, 180, .05, .24, 'square'); puff(1200, 700, .04, .5, 'bandpass', 2); for (let i = 0; i < 9; i++) puff(3000, 2600, .012, .26, 'bandpass', 6, .14 + i * .12); },
    dial5(v = .5) { puff(2000, 1300, .02, .5, 'bandpass', 4); const f = 440 + 330 * v; tone(f, f, .08, .1, 'triangle', .03); },
    pop5() { tone(180, 920, .09, .34, 'triangle'); puff(900, 2400, .08, .5, 'bandpass', 1.2); tone(1568, 1568, .4, .07, 'sine', .08); },
    stuck5() { tone(180, 120, .16, .3, 'triangle'); puff(500, 200, .2, .5, 'lowpass', .8); puff(3000, 4600, .8, .14, 'highpass', .7, .15); },
    crumb5() { for (let i = 0; i < 6; i++) puff(rand(2400, 4600), 1800, .02, .34, 'bandpass', 2, i * .025); },
    box5(v = .5) { const f = 150 + 130 * v; tone(f, f * .6, .08, .26, 'triangle'); puff(900 + 500 * v, 400, .05, .4, 'bandpass', 1.1); }
  });
})();
