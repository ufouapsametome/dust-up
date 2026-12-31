/* Dust-Up: what happens on the screen and in the speaker when the sixth batch of clockwork (tidetv_rules.js, tidetv_levels.js) does something. Laid out like fx5.js, and added to the same list (window.FX5), so main.js finds these by themselves: one function for each new event.
   The sounds are at the end. Pictures and noises only: nothing in here has any say in how a level plays. */
(function () {
  'use strict';
  const { sin, cos, PI, max, min } = Math, TAU = PI * 2, any = L => L[Math.random() * L.length | 0], rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const all = (T, mood, secs) => { for (const o of T.sim.bots) if (!o.out) T.faces.set(o.id, [mood, T.clock + secs]); }, near = (T, x, y, r, mood, secs) => { for (const o of T.sim.bots) if (!o.out && Math.hypot(o.x - x, o.y - y) < r) T.faces.set(o.id, [mood, T.clock + secs]); };
  const ring = (T, x, y, r, gr, life, c, o) => T.add({ k: 'ring', x, y, r, gr, t: 0, life, c, ...o }), shake = (T, v) => { T.cam.shake = max(T.cam.shake, v); };
  /* a drop of something wet, and a bit of something broken. r: how big */
  const wet = (T, p) => T.add({ k: 'goo', gy: -13, ...p }), bit = (T, p) => T.add({ k: 'chip', a: T.rand(0, 6), va: T.rand(-9, 9), w: p.r * 1.7, h: p.r, gy: -13, ...p });
  const drops = (T, x, y, n, v, c = ['#bfeaff', '#7fd0f0', '#e8fbff']) => rep(n, () => { const a = T.rand(0, TAU), q = T.rand(v * .3, v); wet(T, { x, y, vx: cos(a) * q, vy: sin(a) * q + v * .35, r: T.rand(.05, .14), t: 0, life: T.rand(.4, .9), c: any(c) }); });
  const puffs = (T, x, y, n, v, c, r = .2) => rep(n, () => T.add({ k: 'puff', x: x + T.rand(-.2, .2), y: y + T.rand(-.15, .15), vx: T.rand(-v, v), vy: T.rand(0, v), r: T.rand(r * .6, r * 1.3), gr: .6, t: 0, life: T.rand(.4, .9), drag: 1.6, c: any(c) }));
  const sparks = (T, x, y, n, v, c = ['#ffe28a', '#ff9a3c', '#fff6d0']) => rep(n, () => { const a = T.rand(0, TAU), q = T.rand(v * .3, v); T.add({ k: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q + 1, gy: -9, t: 0, life: T.rand(.25, .7), drag: 1.2, c: any(c) }); });
  const stars = (T, x, y, n, c = '#ffe9a8') => rep(n, () => T.add({ k: 'star', x, y, vx: T.rand(-4, 4), vy: T.rand(-1, 5), r: T.rand(.08, .18), t: 0, life: T.rand(.4, .7), c, drag: 2 })), chips = (T, x, y, n, c) => rep(n, () => bit(T, { x, y, vx: T.rand(-4, 4), vy: T.rand(1, 6), r: T.rand(.06, .15), t: 0, life: T.rand(.5, 1), drag: .8, c: any(c) }));
  const clamp01 = v => max(0, min(1, v)); const FX = window.FX5 = window.FX5 || {};
  Object.assign(FX, {
    /* ---- a rubber on a tap ---- */
    fill34(e, T) { Sound.go('fill34', min(1, e.n / 4)); T.buzz([12, 20, 12]); T.say(e.x + .2, e.y + 1.2, ['', any(['Glug!', 'Snug!']), any(['Glug glug!', 'It’s growing!']), any(['Getting bigger!', 'Ooh, large!']), any(['MAGNUM!', 'It’s huge!'])][min(4, e.n)] || 'Too much!', .55 + .09 * min(4, e.n), '#bfeaff'); all(T, e.n > 2 ? 'eek' : 'up', 1.2); },
    spill34(e, T) { Sound.go('fill34', .3); drops(T, e.x, e.y - .2, 14, 2.4); T.say(e.x + 1, e.y - .6, any(['Nobody’s wearing it!', 'All over the floor!', 'Too late!']), .56, '#bfeaff'); },
    burst34(e, T) { Sound.go('burst34', min(1, e.r)); T.buzz([50, 20, 70]); shake(T, .22 + e.r * .2); ring(T, e.x, e.y, e.r * .5, 3, .32, '#ffffff'); drops(T, e.x, e.y, 20 + e.r * 34 | 0, 4 + e.r * 5); rep(6, () => bit(T, { x: e.x, y: e.y, vx: T.rand(-5, 5), vy: T.rand(0, 6), r: T.rand(.08, .16), t: 0, life: 1, drag: .8, c: any(['#ffc0a8', '#f09a8a']) })); T.say(e.x, e.y + e.r + .7, e.why === 'nail' ? any(['SPLOOSH! It broke!', 'Not rated for that!', 'The arch wins!']) : e.why === 'full' ? any(['TOO MUCH!', 'It said LARGE!']) : any(['SPLOOSH!', 'It broke!', 'One use only!']), .8, '#e8fbff'); all(T, 'laugh', 1.6); },
    drip34(e, T) { Sound.go('drip34'); wet(T, { x: e.x, y: e.y - .1, vx: 0, vy: -1, r: .1, t: 0, life: .9, c: '#8fd8f4' }); },
    drop34(e, T) { Sound.go('stretch34'); T.buzz(14); T.say(e.x + 1, e.y + .3, e.n > 90 ? any(['LOOK OUT BELOW!', 'Here it comes!']) : any(['Off it comes!', 'Slipped off!']), .66, '#ffd0c0'); all(T, 'eek', 1.6); },
    flop34(e, T) { Sound.go('sad34'); T.say(e.x + .3, e.y - .6, any(['Empty.', 'Nothing in it.', 'Shooting blanks.']), .6, '#ffd0c0'); all(T, 'laugh', 1.6); },
    squash34(e, T) { Sound.go('squash34'); T.buzz(30); shake(T, .18); puffs(T, e.x, e.y, 7, 3, ['#fff2e2', '#e6d2c4']); chips(T, e.x, e.y, 5, ['#8a94aa', '#c8d0de', '#ff8a5a']); T.say(e.x, e.y + .95, any(['Squish!', 'Flat!', 'Rolled!', 'Oof!']), .6, '#fff2c0'); },
    dive34(e, T) { Sound.go('splash34'); T.buzz(16); drops(T, e.x, e.y, 18, 5); ring(T, e.x, e.y, .3, 1.8, .4, '#e8fbff'); },
    /* ---- rolling logs ---- */
    jam34(e, T) { Sound.go('jam34'); T.buzz([20, 30, 20]); T.say(e.x, e.y + 2, any(['Jammed!', 'Blocked up!', 'It won’t budge!', 'Three’s a crowd!']), .72, '#ffb0a0'); puffs(T, e.x, e.y + .3, 4, 1.4, ['#d9a766']); all(T, 'laugh', 1.4); },
    roll34(e, T) { Sound.go('roll34'); T.buzz([12, 30, 12, 30, 12, 30]); const L = T.sim.logs34; if (L) for (const o of L.logs) rep(5, i => wet(T, { x: o.x + T.rand(-.9, .9), y: L.y + .2, vx: T.rand(-1.6, 1.6), vy: T.rand(1, 3.4), r: T.rand(.05, .1), t: -i * .1, life: .6, c: '#cfe8f4' })); all(T, 'eek', 1.3); },
    shove34(e, T) { Sound.go('roll34'); T.buzz(20); T.say(e.x, e.y + 1.5, e.far > 1 ? any(['A big push!', 'Bear down!']) : any(['Shove!', 'It’s moving!']), .64, '#ffe0b0'); all(T, 'eek', 1.2); },
    off34(e, T) { Sound.go('plop34'); T.say(e.x, e.y + 1.4, any(['That’s a relief!', 'Out it goes!', 'Unblocked!']), .7, '#ffe0b0'); },
    thunk34(e, T) { Sound.go('thunk34'); T.buzz(18); shake(T, .12); puffs(T, e.x, e.y - .6, 5, 2, ['#d9a766', '#c98a50']); },
    mangle34(e, T) { Sound.go('mangle34'); T.buzz([30, 15, 30, 15]); shake(T, .16); chips(T, e.x, e.y + .6, 9, ['#8a94aa', '#c8d0de', '#ff8a5a', '#ffd56a']); T.say(e.x, e.y + 1.7, any(['Crunch!', 'Sucked in!', 'Down the crack!', 'Gobbled!']), .64, '#ffd0a0'); },
    spit34(e, T) { Sound.go('spit34'); T.buzz(12); puffs(T, e.x, e.y, 4, 2, ['#cfe8f4', '#ffffff']); T.say(e.x, e.y + 1, any(['Ptooey!', 'Out he comes!', 'Wheee!']), .56, '#cfe8ff'); },
    home34(e, T) { Sound.go('home34'); T.say(e.x, e.y + 1.1, any(['Home safe!', 'Shore leave!', 'Can’t touch this!']), .72, '#ffb0a0'); near(T, e.x, e.y, 2.4, 'laugh', 4); },
    plop34(e, T) { Sound.go('thunk34', .5); puffs(T, e.x, e.y - .3, 3, 1.2, ['#d9a766']); near(T, e.x, e.y, .6, 'laugh', 1.4); },
    /* ---- the tank ---- */
    unhook34(e, T) { Sound.go('unhook34'); T.buzz(12); T.say(e.x + .6, e.y + .9, any(['Unhooked!', 'Clink!', 'One-handed, too!']), .56, '#fff2c0'); all(T, 'eek', 1.2); },
    rise34(e, T) { Sound.go('rise34'); rep(12, i => T.add({ k: 'ring', x: e.x + T.rand(-2.8, 2.8), y: e.y - T.rand(.2, 1.4), r: T.rand(.04, .1), gr: .15, vx: 0, vy: 1.2, t: -i * .05, life: .7, drag: 0, c: '#e8fbff' })); T.say(e.x, e.y + .7, any(['It’s rising!', 'Going up!', 'Wetter!']), .62, '#bfeaff'); all(T, 'eek', 1.6); },
    /* ---- the pufferfish ---- */
    gulp34(e, T) { Sound.go('gulp34'); T.buzz(16); T.say(e.x, e.y + 1.5, '!', 1.2, '#ffe14d'); near(T, e.x, e.y, 6, 'eek', 1.4); },
    parp34(e, T) { Sound.go('parp34'); T.buzz([60, 20, 40, 20, 30]); shake(T, .2); rep(20, i => { const v = T.rand(2, 9); T.add({ k: 'puff', x: e.x - e.dir * .5, y: e.y + T.rand(-.15, .15), vx: -e.dir * v, vy: T.rand(-1.2, 1.6), r: T.rand(.12, .3), gr: 1.1, t: -i * .014, life: T.rand(.5, 1.1), drag: 3, c: any(['#c8d86a', '#a8c04a', '#e2e6a0', '#d8f0a0']) }); }); rep(8, i => T.add({ k: 'ring', x: e.x - e.dir * T.rand(.4, 1.6), y: e.y + T.rand(-.2, .3), r: T.rand(.06, .14), gr: .2, vx: -e.dir * 1.5, vy: 1.4, t: -i * .03, life: .9, drag: 1, c: '#e8fbff' })); T.say(e.x - e.dir * 1.6, e.y + 1.2, any(['PFFFRRRT!', 'BLUB-BRAAAP!', 'FRRRPPP!', 'Pardon!']), .9, '#dcea8a'); },
    ram34(e, T) { Sound.go('squash34'); T.buzz(24); shake(T, .14); stars(T, e.x, e.y, 4); T.say(e.x, e.y + .9, any(['Wham!', 'Poked!', 'Bowled over!', 'Speared!']), .58, '#fff2c0'); },
    bonk34(e, T) { Sound.go('bonk34'); T.buzz(14); stars(T, e.x, e.y + .3, 5, '#ffe14d'); T.say(e.x, e.y + 1.1, any(['Bonk.', 'Ow.', 'Zzz…']), .5, '#fff6e2'); },
    /* ---- the bottle ---- */
    wire34(e, T) { Sound.go('unhook34'); T.buzz(12); sparks(T, e.x, e.y, 6, 4, ['#eef3fa', '#c8d0de']); T.say(e.x, e.y + .9, any(['Topless!', 'The wire’s off!', 'Uncaged!']), .66, '#fff2c0'); },
    shake34(e, T) { Sound.go('shake34', e.n / e.need); T.buzz([14, 14, 14, 14]); rep(4 + 5 * e.n, i => T.add({ k: 'ring', x: e.x + T.rand(-1.2, 1.2), y: e.y + T.rand(-.4, .1), r: T.rand(.03, .08), gr: .1, vx: 0, vy: 1.2, t: -i * .02, life: .6, drag: 0, c: '#fff6c8' })); T.say(e.x, e.y + 1.4, e.n >= e.need ? any(['SHE’S GONNA BLOW!', 'NO HOLDING IT NOW!']) : e.need - e.n === 1 ? any(['So close!', 'Don’t stop now!']) : any(['Fizz…', 'Shake it!', 'Keep going!']), e.n >= e.need ? .9 : .62, '#ffe9a0'); if (e.n >= e.need) all(T, 'eek', 2); },
    flat34(e, T) { Sound.go('sad34', .5); T.say(e.x, e.y + 1.2, any(['Losing it…', 'Going flat…', 'The moment’s passing…']), .56, '#cfe8ff'); all(T, 'laugh', 1); },
    shatter34(e, T) { Sound.go('burst34', 1); T.buzz([50, 20, 50]); shake(T, .3); chips(T, e.x, e.y, 16, ['#5ab868', '#8fe0a0', '#2f8a4a']); drops(T, e.x, e.y, 26, 7, ['#fff6c8', '#ffe9a0', '#ffffff']); T.say(e.x, e.y + 1.4, any(['With the wire still on!', 'All over himself!']), .72, '#ffb0a0'); },
    pop34(e, T) { Sound.go('pop34'); T.buzz([80, 20, 60]); shake(T, .4); ring(T, e.x, e.y, .2, 3, .3, '#ffffff'); rep(34, i => { const a = Math.atan2(e.dy, e.dx) + T.rand(-.32, .32), v = T.rand(3, 15); (i % 3 ? wet : (T, p) => T.add({ k: 'puff', gr: .8, drag: 2, ...p }))(T, { x: e.x, y: e.y, vx: cos(a) * v, vy: sin(a) * v, r: T.rand(.07, .18), t: -i * .02, life: T.rand(.4, 1), c: any(['#fff6c8', '#ffffff', '#ffe9a0']) }); }); T.say(e.x + e.dx, e.y + 1.4, any(['POP!', 'THERE SHE BLOWS!', 'FWOOOSH!']), 1.1, '#fff6c8'); if (e.tied) T.say(e.x - e.dx * 2, e.y + 1.6, any(['Tied down!', 'Held back!']), .6, '#ffb0a0'); all(T, 'eek', 2); },
    corked34(e, T) { Sound.go('bonk34'); T.buzz(20); stars(T, e.x, e.y, 5); T.say(e.x, e.y + .9, any(['Corked!', 'Plugged!', 'Stoppered!']), .62, '#fff2c0'); },
    /* ---- the barge ---- */
    docked34(e, T) { Sound.go('horn34'); T.say(e.x, e.y + 1.6, any(['Toot!', 'Docked!', 'Slipped right in!']), .62, '#ffe9a0'); },
    valve34(e, T) { Sound.go('valve34'); T.buzz([12, 20, 12]); T.say(e.x, e.y + 1.1, any(['Squeak!', 'Off and on!', 'Plumbing!']), .56, '#bfeaff'); },
    douse34(e, T) { Sound.go('douse34'); T.buzz(20); puffs(T, e.x, e.y, 8, 1.6, ['#d8d2dc', '#f4f4fa']); T.say(e.x, e.y + 1.1, any(['Psssh.', 'Cold shower!', 'Mood killer!']), .7, '#cfe8ff'); all(T, 'laugh', 1.8); },
    soggy34(e, T) { Sound.go('sad34'); drops(T, e.x, e.y, 8, 2); T.say(e.x, e.y + 1.2, any(['Soggy.', 'Limp.', 'It’s gone all soft.']), .7, '#cfe8ff'); all(T, 'laugh', 1.8); },
    fuse34(e, T) { Sound.go('fuse34'); T.buzz([10, 30, 10, 30, 10, 30, 10]); sparks(T, e.x + .3, e.y + .6, 10, 4); T.say(e.x, e.y + 1.8, any(['It’s lit!', 'Tssssss!', 'Short fuse!']), .8, '#ffe14d'); all(T, 'eek', 3); },
    boom34(e, T) { Sound.go('boom34'); T.buzz([120, 30, 90]); shake(T, .75); ring(T, e.x, e.y, .4, 8, .45, '#fff2c0'); sparks(T, e.x, e.y, 34, 13); puffs(T, e.x, e.y, 18, 6, ['#ffb43c', '#ff7a3c', '#5a4a5a', '#fff0c0'], .4); chips(T, e.x, e.y, 12, ['#c8503c', '#8a5a3a', '#fff0d2']); T.say(e.x, e.y + 2.2, e.here ? any(['FAST FINISH!', 'KA-BOOM!', 'SHE CAME IN HOT!']) : any(['TOO SOON!', 'PREMATURE!']), 1.1, e.here ? '#ffe14d' : '#ffb0a0'); if (!e.here) all(T, 'laugh', 2.4); },
    /* ---- the seesaws ---- */
    creak34(e, T) { Sound.go('creak34'); T.buzz(8); T.say(e.x, e.y + 1.5, e.empty ? any(['Nothing on it!', 'Bare!']) : any(['Not even a wobble!', 'Too light!', 'Bring a bigger friend!']), .56, '#ffd0c0'); },
    fling34(e, T) { Sound.go('fling34', e.size / 3); T.buzz(18 + 14 * e.size); shake(T, .06 + .08 * e.size); puffs(T, e.x, e.y - .3, 4 + 2 * e.size, 2.4, ['#fff2dc', '#e8c890']); T.say(e.x, e.y + 1.2, ['', any(['Boing!', 'Hup!']), any(['Up she goes!', 'Heave!']), any(['HNNNGH!', 'ONE TON, UP!'])][e.size], .5 + .12 * e.size, '#fff2c0'); all(T, 'eek', 1.6); },
    crank34(e, T) { Sound.go('valve34'); T.buzz(16); T.say(e.x, e.y + 1.2, any(['Other end!', 'Flip her over!', 'About face!']), .6, '#ffd23a'); },
    dud34(e, T) { Sound.go('click5'); T.say(e.x, e.y + 1.1, any(['Clunk.', 'Wrong end!', 'Not there!']), .5, '#ffd0c0'); },
    hang34(e, T) { Sound.go('hang34'); T.say(e.x + .9, e.y + .5, any(['…', 'Uh-oh.', '?']), .7, '#ffffff'); },
    crush34(e, T) { Sound.go('crush34'); T.buzz([110, 30, 80]); shake(T, .7); ring(T, e.x, e.y, .4, 5, .4, '#fff2c0'); puffs(T, e.x, e.y, 20, 6, ['#fff2dc', '#e8c890', '#c89a60'], .34); chips(T, e.x, e.y, 14, ['#ff8a4a', '#c8743c', '#8a94aa']); T.say(e.x, e.y + 2.2, any(['CRUSHED IT!', 'THAT’S A TON!', 'HEAVY!']), 1.1, '#ffe14d'); },
    miss34(e, T) { Sound.go('thunk34'); T.buzz(20 + 14 * e.size); shake(T, .08 * e.size); puffs(T, e.x, e.y, 6, 3, ['#fff2dc', '#e8c890']); T.say(e.x, e.y + 1.3, any(['Wrong way!', 'Nobody there!', 'Swing and a miss!']), .64, '#ffd0c0'); all(T, 'laugh', 1.6); },
    clonk34(e, T) { Sound.go('clonk34'); T.buzz(20 + 12 * e.size); shake(T, .07 * e.size); stars(T, e.x, e.y, 4); T.say(e.x, e.y + 1.2, any(['Weight on weight!', 'It’s taken!', 'Wrong end!']), .62, '#ffd0c0'); all(T, 'laugh', 1.4); },
    cushion34(e, T) { Sound.go('squash34'); T.buzz(30); puffs(T, e.x, e.y, 6, 2.4, ['#fff2dc']); T.say(e.x, e.y + 1.3, any(['He broke the fall!', 'Cushioned!', 'Something soft!']), .64, '#ffd0c0'); },
    land34(e, T) { Sound.go('thunk34'); T.buzz(20 + 14 * e.size); shake(T, .09 * e.size); ring(T, e.x, e.y - .3, .2, 2, .25, '#fff2c0'); },
    /* ---- the bar fight ---- */
    struck34(e, T) { Sound.go('ow34'); T.buzz(18); stars(T, e.x, e.y + .3, 4); T.say(e.x, e.y + 1.5, any(['Hey!', 'Who did that?', 'You again!', 'Why, you…!', 'My drink!']), .54, '#ffd0a0'); T.faces.set(e.id, ['up', T.clock + 1]); },
    thump34(e, T) { Sound.go('thump34'); T.buzz(20); puffs(T, e.x, e.y - .4, 7, 2, ['#e8c890', '#d9a766']); T.say(e.x, e.y + .9, 'THUMP!', .72, '#ffe9a0'); for (const m of (T.sim.brawl34 || { men: [] }).men) if (!m.out && !m.drunk) { T.say(m.x, m.y + 1.5, '?', .5, '#ffffff'); T.faces.set(m.id, ['up', T.clock + 1.4]); } },
    hic34(e, T) { Sound.go('hic34'); T.say(e.x, e.y + 1.2, 'Hic!', .6, '#d8ffb0'); },
    slug34(e, T) { Sound.go('slug34'); T.buzz(26); shake(T, .16); ring(T, e.x, e.y, .15, 2, .2, '#ffffff'); stars(T, e.x, e.y, 5, '#ffe14d'); T.say(e.x, e.y + 1.9, any(['POW!', 'SOCK!', 'BIFF!', 'WHOMP!', 'SMACK!']), .78, any(['#ffe14d', '#ff9ad0', '#8fe8ff'])); },
    whiff34(e, T) { Sound.go('whiff34'); T.say(e.x, e.y + 1.2, any(['Whiff!', 'Missed!', 'Nobody there!']), .6, '#cfe8ff'); puffs(T, e.x, e.y, 3, 1.4, ['#ffffff']); all(T, 'laugh', 1.4); },
    /* ---- the hairball ---- */
    wind34(e, T) { Sound.go('wind34'); T.buzz([14, 30, 14]); T.say(e.x + e.dir * 1.6, e.y + .4, any(['Whoosh!', 'She blows!', 'Cock-a-doodle!']), .72, '#fff2d8'); rep(18, i => T.add({ k: 'puff', x: 15 - e.dir * T.rand(2, 9), y: T.rand(.3, 4), vx: e.dir * T.rand(6, 12), vy: T.rand(-.3, .3), r: T.rand(.06, .16), gr: .3, t: -i * .03, life: T.rand(.6, 1.2), drag: .3, c: any(['#f0d8a8', '#e8c890', '#fff2d8']) })); },
    eat34(e, T) { Sound.go('eat34', min(1, e.n / 5)); T.buzz(20); shake(T, .08); rep(8, () => bit(T, { x: e.x, y: e.y, vx: T.rand(-3, 3), vy: T.rand(1, 4), r: T.rand(.05, .1), t: 0, life: .7, drag: 1, c: any(['#8a5024', '#5a2c12', '#c88a4a']) })); T.say(e.x, e.y + 1.5, any(['Nom!', 'Rolled up!', 'Hair today!', 'In the bush!', 'Tangled!']), .5 + .06 * e.n, '#ffe0b0'); },
    prick34(e, T) { Sound.go('prick34'); T.buzz([10, 14, 10]); rep(12, () => bit(T, { x: e.x, y: e.y, vx: T.rand(-3, 3), vy: T.rand(1, 5), r: T.rand(.05, .1), t: 0, life: .8, drag: 1, c: any(['#8a5024', '#5a2c12', '#c88a4a', '#4fa84a']) })); T.say(e.x, e.y + 1.2, any(['Just a little prick!', 'Trimmed!', 'Shaved!']), .68, '#d8ffb0'); },
    toobig34(e, T) { Sound.go('bonk34'); T.say(e.x, e.y + 1.4, any(['Bigger than you!', 'Need more bush!', 'Nope!', 'Is that all you’ve got?']), .64, '#ffb0a0'); near(T, e.x, e.y, 2, 'laugh', 2); },
    /* ---- the storm ---- */
    erect34(e, T) { Sound.go('erect34'); T.buzz([10, 14, 10, 14, 20]); T.say(e.x + .2, e.y + .8, any(['Up it goes!', 'Boing!', 'Mine’s bigger!', 'Impressive!']), .66, '#ffffff'); if (e.linked) { const q = T.sim.storm34.T[e.n + 1]; T.say(q.x + .2, q.h + max(.4, q.mast) + .7, any(['Aww.', 'It happens.', 'Shrinkage!']), .52, '#c8ccd4'); } all(T, 'up', 1.2); },
    rod34(e, T) { Sound.go('clonk34'); T.buzz(24); shake(T, .14); sparks(T, e.x, e.y, 8, 5); T.say(e.x, e.y + .7, any(['Snapped off!', 'Cut down to size!', 'Ouch, the rod!']), .72, '#ffc08a'); all(T, 'eek', 1.6); },
    ding34(e, T) { Sound.go('ding34'); T.buzz(8); ring(T, e.x, e.y, .12, 1.4, .3, '#ffd0a0'); },
    bolt34(e, T) { Sound.go('bolt34'); T.buzz([90, 20, 60, 40, 30]); shake(T, .42); sparks(T, e.x, e.y, 16, 8, ['#ffffff', '#ffe9a0', '#cfe0ff']); T.say(e.x + .4, e.y + 1.1, e.bunny ? any(['HAIR-RAISING!', 'SHE’S THE TALLEST!']) : e.rod ? any(['Grounded.', 'The rod took it.', 'Safe!']) : 'KRAKOOM!', e.rod ? .6 : .95, '#fff6c8'); all(T, e.rod ? 'laugh' : 'eek', 1.4); },
    fried34(e, T) { T.buzz(40); puffs(T, e.x, e.y, 10, 3, ['#3a3a44', '#5a5a64', '#8a8a94'], .3); chips(T, e.x, e.y, 10, ['#8a8a94', '#c8ccd4', '#3a3a44']); T.say(e.x, e.y - 1.7, any(['Fried!', 'Lights out!', 'Size isn’t everything!']), .7, '#ffe9a0'); },
    /* ---- the bomb ---- */
    kaboom34(e, T) { Sound.go('boom34', .65); T.buzz([100, 30, 60]); shake(T, .5); ring(T, e.x, e.y, .3, 2 * e.r / .45 * .8, .4, '#fff2c0'); sparks(T, e.x, e.y, 22, 10, ['#ffe28a', '#ff4fa0', '#fff6d0', '#7ff0ff']); puffs(T, e.x, e.y, 12, 4, ['#ffb43c', '#ff7a3c', '#5a4a5a'], .34); rep(12, () => bit(T, { x: e.x, y: e.y, vx: T.rand(-6, 6), vy: T.rand(1, 8), r: T.rand(.06, .12), t: 0, life: 1.1, drag: .8, c: any(['#ff4fa0', '#ffd23a', '#7ff0ff', '#b8ff9a']) })); T.say(e.x, e.y + 1.4, any(['BOOM!', 'YOU’RE OUT!', 'SURPRISE!', 'PARCEL’S OPEN!']), .95, '#ffe14d'); },
    serve34(e, T) { Sound.go('serve34'); T.say(e.x, e.y + .9, any(['Another one!', 'Around again!', 'Your turn!']), .6, '#ffd0ea'); all(T, 'up', 1); },
    hush34(e, T) { Sound.go('hush34'); T.buzz([30, 20]); T.say(e.x, e.y + 1.5, any(['MUSIC STOPS!', 'FREEZE!', 'HANDS OFF!']), .78, '#ff9a9a'); all(T, 'eek', 1); },
    fumble34(e, T) { Sound.go('hush34'); T.say(e.x, e.y + 1.6, any(['Butterfingers!', 'He dropped it!', 'Uh-oh!']), .7, '#ff9a9a'); near(T, e.x, e.y, 2.4, 'eek', 1); },
    pass34(e, T) { Sound.go('pass34'); },
    tink34(e, T) { Sound.go('ding34', .5); },
    /* ---- the high striker ---- */
    whack34(e, T) { Sound.go('whack34', min(1, e.m / 5)); T.buzz(14 + 10 * e.m); shake(T, .05 + .04 * e.m); puffs(T, e.x, e.y, 5, 2.6, ['#ffd0ea', '#ffffff']); T.say(e.x - .5, e.y + 1.3, e.m ? ['', 'Limp!', 'Semi!', 'Stiff!', 'Rock hard!', 'OH YES!'][min(5, e.m)] : any(['Barely felt it!', 'Is it in yet?']), .55 + .08 * e.m, ['#cfe8ff', '#b8f0a8', '#ffe14d', '#ffb43c', '#ff7a9a', '#ffffff'][min(5, e.m)]); all(T, e.m > 2 ? 'eek' : 'laugh', 1.2); },
    gong34(e, T) { Sound.go('gong34'); T.buzz([60, 30, 60]); shake(T, .2); ring(T, e.x, e.y + 1, .3, 5, .5, '#ffe9a0'); stars(T, e.x, e.y + 1, 14, '#ffe14d'); T.say(e.x, e.y + 2, any(['DING DING DING!', 'HAPPY ENDING!', 'WE HAVE A WINNER!']), 1.05, '#ffe14d'); all(T, 'eek', 2); },
    boot34(e, T) { Sound.go(e.hit ? 'slug34' : 'whiff34'); if (e.hit) { T.buzz(26); stars(T, e.x + .6, e.y, 6); T.say(e.x + 1, e.y + 1.2, any(['Punched!', 'KO!', 'Low blow!', 'Below the belt!']), .68, '#ffe14d'); } else T.say(e.x + .4, e.y + .7, any(['Whiff!', 'Nobody there!']), .5, '#cfe8ff'); },
    prize34(e, T) { Sound.go('crush34'); T.buzz([110, 30, 80]); shake(T, .7); puffs(T, e.x, e.y, 18, 6, ['#ffd0ea', '#ffffff', '#c8a0ff'], .34); rep(26, () => bit(T, { x: e.x + T.rand(-1.6, 1.6), y: e.y + 1, vx: T.rand(-5, 5), vy: T.rand(2, 9), r: T.rand(.06, .13), t: 0, life: 1.4, drag: .8, c: any(['#ff4fa0', '#ffd23a', '#7ff0ff', '#b8ff9a', '#ffffff']) })); T.say(e.x, e.y + 2.4, any(['GRAND PRIZE!', 'CONGRATULATIONS!', 'NO RETURNS!']), 1, '#ffe14d'); },
    /* ---- the flaps ---- */
    flush34(e, T) { Sound.go('flush34'); T.buzz([30, 30, 30, 30, 60]); T.say(e.x + 2.2, e.y + .3, any(['Bombs away!', 'Here it comes!', 'Dropping a load!', 'FLUSH!']), .8, '#dfe8f2'); all(T, 'eek', 2); },
    load34(e, T) { Sound.go('thunk34', .4); },
    knock34(e, T) { Sound.go('knock34'); T.buzz(6); sparks(T, e.x, e.y + .3, 3, 3, ['#ffe9a0', '#ffffff']); },
    flap34(e, T) { if (e.how !== 'bunny') return; Sound.go('knock34'); T.buzz(12); T.say(e.x, e.y + .8, any(['Flip!', 'Other way!', 'Flap!']), .56, '#ffd0a0'); },
    hat34(e, T) { Sound.go('bonk34'); T.buzz(20); stars(T, e.x, e.y, 5, '#ffe14d'); T.say(e.x, e.y + .8, any(['Hard hat!', 'Safety first!', 'Protection works!']), .66, '#ffe14d'); near(T, e.x, e.y, 1, 'laugh', 1.6); },
    waste34(e, T) { Sound.go('thunk34', .7); puffs(T, e.x, e.y, 4, 1.6, ['#c8a06a', '#e8d0a8']); T.say(e.x, e.y + 1.2, any(['Plop.', 'Nobody home.', 'What a waste!']), .54, '#cfe8ff'); },
    /* ---- the wave pool ---- */
    plunge34(e, T) { const v = e.big ? 1 : .6, good = e.up > .25; Sound.go('splash34'); Sound.go('swell34', clamp01(.5 + e.up)); T.buzz(good ? [20, 20, 50] : 18); shake(T, .1 + .1 * v); drops(T, e.x, e.y, 14 + 16 * v | 0, 5 + 4 * v); ring(T, e.x, e.y, .3, 2.4, .45, '#e8fbff', { flat: 1 }); T.say(e.x, e.y + 1.7, good ? any(['Right on the beat!', 'That’s it! Again!', 'Bigger!', 'Feel that motion!']) : e.up < -.12 ? any(['Killed the mood.', 'Off beat!', 'Wrong moment!']) : any(['Splash!', 'Sploosh!']), good ? .84 : .62, good ? '#ffe14d' : '#cfe8ff'); all(T, good ? 'eek' : 'laugh', 1.4); },
    /* ---- the gun ---- */
    bang34(e, T) { Sound.go('bang34'); T.buzz([50, 20, 20]); shake(T, .22); sparks(T, e.x, e.y, 10, 7); puffs(T, e.x + e.dir * .3, e.y, 6, 2, ['#f4ead8', '#d8ccc0']); T.say(e.x - e.dir * .6, e.y + 1.3, any(['BANG!', 'Already?', 'Went off early!', 'Oops!']), .8, '#ffe14d'); all(T, 'eek', 1.4); },
    ping34(e, T) { Sound.go('ping34', min(1, e.n / 8)); T.buzz(8); sparks(T, e.x, e.y, 6, 6, ['#ffffff', '#ffe9a0']); T.say(e.x + .2, e.y + .6, any(['Ping!', 'Ding!', 'Pwing!', 'Zing!']), .5, '#ffffff'); },
    pan34(e, T) { if (e.how !== 'bunny') return; Sound.go('clonk34'); T.buzz(14); stars(T, e.x, e.y, 3); T.say(e.x, e.y + .9, any(['Bong!', 'Clang!', 'Other way!']), .62, '#dfe6f2'); },
    shot34(e, T) { Sound.go('squash34'); T.buzz(20); stars(T, e.x, e.y, 5); T.say(e.x, e.y + .9, any(['Gotcha!', 'Bullseye!', 'My hat!', 'Right through!']), .6, '#ffd0a0'); },
    spent34(e, T) { Sound.go('whiff34'); puffs(T, max(6, min(25, e.x)), max(.2, e.y), 4, 1.6, ['#e8c890', '#f0d8a8']); },
    /* ---- the cable car ---- */
    bell34(e, T) { Sound.go('trolley34'); T.buzz([20, 30, 20]); T.say(e.x + .4, e.y + 1.4, any(['Ding ding!', 'All aboard!', 'Hold on tight!']), .74, '#ffffff'); all(T, 'eek', 2.4); },
    switch34(e, T) { Sound.go('lever34'); T.buzz(18); T.say(e.x, e.y + 1.1, e.up > 0 ? any(['Up!', 'High road!']) : any(['Down!', 'Low road!']), .62, '#ffffff'); },
    points34(e, T) { Sound.go('knock34'); T.buzz(8); },
    drift34(e, T) { Sound.go('drift34'); T.buzz([40, 10, 40, 10, 40, 10, 80]); shake(T, .45); sparks(T, e.x, e.y + .6, 26, 9, ['#ffffff', '#ffe9a0', '#cfd8e8']); T.say(e.x + 1, e.y + 3.6, e.n > 1 ? any(['AGAIN!', 'BOTH! TWICE!']) : any(['WHY NOT BOTH?', 'SHE GOES BOTH WAYS!', 'PROBLEM SOLVED!']), 1.05, '#ffe14d'); all(T, 'eek', 3); },
    runover34(e, T) { Sound.go('squash34'); T.buzz(26); shake(T, .16); chips(T, e.x, e.y, 6, ['#8a8a94', '#e8e8ec', '#c8a06a']); T.say(e.x, e.y + 1.1, any(['Fare, please!', 'Mind the gap!', 'Ding!', 'End of the line!']), .58, '#ffffff'); },
    buffer34(e, T) { Sound.go('crush34'); T.buzz([60, 20, 40]); shake(T, .3); puffs(T, e.x, e.y + .6, 9, 3, ['#8a8a94', '#c8ccd4']); T.say(e.x - .8, e.y + 2.2, any(['That was quick!', 'Finished already?', 'Last stop!']), .72, '#ffffff'); },
    /* ---- the wall with the holes ---- */
    plug34(e, T) { Sound.go(e.open ? 'cork34' : 'thunk34'); T.buzz(e.open ? [14, 20, 40] : 14); if (e.dry) { T.say(e.x - 1.2, e.y + .7, any(['Bone dry.', 'Nothing left.', 'Shooting air.']), .62, '#e8e2f2'); all(T, 'laugh', 1.4); return; } if (e.open) { drops(T, e.x - .2, e.y, 12, 5); T.say(e.x - 1.6, e.y + .8, any(['Pop!', 'Thar she blows!', 'What a relief!', 'It’s coming!']), .7, '#bfeaff'); all(T, 'eek', 1.4); } else { drops(T, e.x - .2, e.y, 6, 2); T.say(e.x - 1.4, e.y + .8, any(['Back in it goes!', 'Hold it!', 'Clench!']), .64, '#ffe0f0'); } },
    gush34(e, T) { Sound.go('gush34', min(1, e.J / 3)); for (const [x, y] of e.S) rep(3, () => wet(T, { x, y: y + .1, vx: T.rand(-4, .6), vy: T.rand(1, 4.4), r: T.rand(.05, .12), t: 0, life: T.rand(.3, .7), c: any(['#bfeaff', '#ffffff', '#7fd0f0']) })); },
    dribble34(e, T) { Sound.go('drip34'); rep(4, i => wet(T, { x: e.x - .15, y: e.y - .1, vx: T.rand(-.5, 0), vy: -.4, r: .09, t: -i * .12, life: .8, c: '#8fd8f4' })); T.say(e.x - 1.1, e.y - .5, any(['Drip, drip.', 'That’s all of it.', 'All dribbled out.']), .5, '#bfeaff'); },
    wash34(e, T) { Sound.go('splash34'); T.buzz(24); drops(T, e.x, e.y, 18, 6); ring(T, e.x, e.y, .3, 1.8, .35, '#e8fbff'); T.say(e.x - .4, e.y + 1, any(['Hosed!', 'Right in the face!', 'Sploosh!', 'Power wash!', 'All over him!']), .68, '#e8fbff'); },
    /* ---- nuns and cans ---- */
    flip34(e, T) { Sound.go('flip34', e.p < 0 ? .3 : .8); T.buzz(16); stars(T, e.x, e.y, 6, e.p < 0 ? '#8af0a4' : '#ff9a8a'); T.say(e.x, e.y + 1.2, e.p < 0 ? any(['She’s a can now!', 'Dropped the habit!', 'Yes, she can!']) : any(['Took her vows!', 'Back in the habit!', 'She’s a nun again!']), .64, e.p < 0 ? '#c8ffd4' : '#ffd0c8'); },
    kiss34(e, T) { Sound.go('kiss34'); T.buzz(20); rep(7, () => T.add({ k: 'star', x: e.x, y: e.y + .3, vx: T.rand(-2.4, 2.4), vy: T.rand(1, 4), r: T.rand(.1, .18), t: 0, life: T.rand(.4, .7), c: any(['#ff7ab0', '#ffc0d8']), drag: 2 })); T.say(e.x, e.y + 1.3, any(['Smooch!', 'Oh, sister!', 'Get a room!', 'Holy moly!']), .74, '#ffc0d8'); near(T, e.x, e.y, 3, 'eek', 1); },
    bloop34(e, T) { Sound.go('boom34', .65); Sound.go('splash34'); T.buzz([100, 30, 60]); shake(T, .42); ring(T, e.x, e.y, .3, 7, .42, '#fff2c0'); sparks(T, e.x, e.y + .3, 20, 10); drops(T, e.x, e.y, 30, 10); puffs(T, e.x, e.y + .3, 10, 4, ['#ffb43c', '#ff7a3c', '#f4ead8'], .32); rep(10, () => bit(T, { x: e.x, y: e.y, vx: T.rand(-6, 6), vy: T.rand(2, 9), r: T.rand(.07, .14), t: 0, life: 1.1, drag: .8, c: any(['#e8344a', '#2cb45c', '#ffffff']) })); T.say(e.x, e.y + 2, e.n > 2 ? any(['THREESOME!', 'ALL TOGETHER NOW!', 'O COME, ALL YE FAITHFUL!']) : e.n ? any(['HALLELUJAH!', 'SECOND COMING!', 'OH GOD, YES!']) : any(['OH GOD!', 'Just the two of them.']), .9, '#ffe14d'); },
    /* ---- everybody out ---- */
    alarm34(e, T) { Sound.go('alarm34'); T.buzz([40, 60, 40, 60, 40]); T.say(e.x, e.y - .2, any(['EVERYBODY OUT!', 'GOTTA GO, GOTTA GO!', 'THIS IS NOT A DRILL!']), .86, '#ff8a94'); all(T, 'eek', 2.4); },
    sign34(e, T) { Sound.go('lever34'); T.buzz(16); stars(T, e.x, e.y, 4, '#ffffff'); T.say(e.x, e.y + .75, e.d > 0 ? any(['That way!', 'Wrong way!', 'Change of plan!']) : any(['Back that way!', 'Turn around!']), .6, '#ffffff'); },
    obey34(e, T) { Sound.go('tick34'); T.say(e.x, e.y + .7, any(['Oh.', 'If you say so.', 'Right.', 'Yes, sir.']), .44, '#ffffff'); },
    nose34(e, T) { Sound.go('bonk34'); T.say(e.x - .2, e.y + .8, any(['Bonk.', 'Ow.', 'Wall.']), .46, '#e8e2f2'); },
    hole34(e, T) { Sound.go('whiff34'); T.say(e.x + .3, e.y + .9, any(['Wheee!', 'Going down!']), .5, '#ffffff'); }, thud34(e, T) { Sound.go('thump34'); puffs(T, e.x, e.y + .05, 4, 1.4, ['#d8d4e0', '#a8a4b4']); },
    safe34(e, T) { Sound.go('sad34'); T.buzz([30, 40, 60]); T.say(e.x - .8, e.y + 1.7, any(['He made it!', 'Out just in time!', 'Relieved!']), .74, '#ffffff'); all(T, 'laugh', 2); },
    aboard34(e, T) { Sound.go('ding34'); T.buzz(12); T.say(e.x + .1, e.y + 1.5, e.n > e.max ? any(['ONE TOO MANY!', 'TOO MANY PIES!']) : e.n === e.max ? any(['Full!', 'Suck it in!']) : any(['Ding!', 'Going up?', 'Room for one more!']), e.n > e.max ? .8 : .56, '#ffffff'); },
    over34(e, T) { Sound.go('creak34'); T.buzz([10, 30, 10, 30, 10]); shake(T, .12); sparks(T, e.x, e.y + 1.4, 8, 5, ['#ffffff', '#d8d4e0']); all(T, 'eek', 1.6); },
    snapped34(e, T) { Sound.go('twang34'); T.buzz(40); sparks(T, e.x, e.y, 12, 7, ['#ffffff', '#ffe9a0']); T.say(e.x - 1.2, e.y - .8, any(['SNAP!', 'Uh-oh.', 'Take the stairs!']), .8, '#ffffff'); },
    crash34(e, T) { Sound.go('crush34'); Sound.go('boom34', .4); T.buzz([120, 30, 80]); shake(T, .5); ring(T, e.x, e.y, .3, 7, .4, '#ffffff'); puffs(T, e.x, e.y, 16, 5, ['#d8d4e0', '#a8a4b4', '#ffffff'], .34); chips(T, e.x, e.y + .4, 16, ['#8a8a94', '#e8e8ec', '#5a5664']); T.say(e.x - 1, e.y + 2.6, e.n > 4 ? any(['GROUND FLOOR!', 'EVERYBODY OFF!', 'EVACUATED!']) : any(['CRASH!', 'Missed one!']), .95, '#ffe14d'); },
    /* ---- double or nothing ---- */
    answer34(e, T) { if (e.ok) { Sound.go('right34', min(1, Math.log2(e.pot * 2) / 4)); T.buzz([12, 30, 12]); stars(T, e.x, e.y, 10); T.say(e.x - .2, e.y + 1, any(['CORRECT!', 'Double!', 'Smart-ass!', 'You knew that?']), .72, '#b8ffc8'); all(T, 'eek', 1.4); } else { Sound.go('wrong34'); T.buzz([60, 30, 90]); shake(T, .16); T.say(e.x - .2, e.y + 1, any(['WRONG!', 'Dead wrong!', 'Dumb-ass!', 'So wrong!']), e.pot > 3 ? .95 : .76, '#ffb0a8'); all(T, 'eek', 1.4); } },
    trap34(e, T) { Sound.go('trap34'); T.buzz(22); puffs(T, e.x, e.y, 5, 2, ['#ffd56a', '#ff9ac0']); T.say(e.x, e.y + 1.3, any(['Bye!', 'Next!', 'Down the hole!', 'Whoops!', 'So long!']), .6, '#ffe14d'); },
    late34(e, T) { Sound.go('late34'); T.buzz([40, 40, 40]); all(T, 'laugh', 1.8); }
  });
  if (!window.Sound || !Sound.kit) return;
  const K = Sound.kit, { tone, puff, rand, S } = K;
  Object.assign(S, {
    fill34(v = .5) { for (let i = 0; i < 5; i++) { const f = 150 + 90 * v + i * 26; tone(f, f * 2.2, .1, .24, 'sine', .04 + i * .1); } puff(900, 1700 + 900 * v, .55, .34, 'bandpass', 1); tone(240, 330 + 260 * v, .5, .07, 'sawtooth', .06); },
    drip34() { tone(900, 1500, .05, .1, 'sine'); },
    burst34(v = .7) { puff(1500, 260, .3 + .2 * v, 1, 'bandpass', .7); tone(300, 60, .14, .4, 'triangle'); puff(500, 160, .5, .7 * v, 'lowpass', .8, .04); for (let i = 0; i < 6; i++) tone(rand(500, 1100), rand(900, 1700), .05, .07, 'sine', .12 + i * .06); },
    stretch34() { tone(340, 900, .12, .16, 'sawtooth'); puff(2600, 900, .05, .7, 'bandpass', 1.5, .1); tone(900, 180, .16, .24, 'triangle', .12); },
    sad34(v = 1) { tone(330, 300, .2, .12 * v, 'sawtooth'); tone(294, 262, .22, .12 * v, 'sawtooth', .22); tone(262, 150, .5, .13 * v, 'sawtooth', .46); },
    squash34() { tone(260, 70, .14, .36, 'triangle'); puff(900, 260, .12, .6, 'lowpass', 1); puff(2400, 1200, .03, .3, 'bandpass', 3, .02); },
    splash34() { puff(700, 2400, .12, .5, 'bandpass', .8); puff(1800, 400, .5, .55, 'bandpass', .7, .06); tone(160, 70, .16, .2, 'sine'); },
    jam34() { tone(120, 104, .1, .3, 'square'); tone(112, 90, .16, .3, 'square', .13); puff(600, 260, .1, .5, 'lowpass', 1); },
    roll34() { for (let i = 0; i < 9; i++) { puff(rand(200, 340), 140, .1, .4, 'lowpass', 1, i * .1); tone(rand(70, 96), 60, .09, .16, 'triangle', i * .1); } puff(1200, 700, .8, .12, 'bandpass', .8); },
    plop34() { tone(420, 90, .16, .34, 'sine'); puff(900, 300, .4, .6, 'bandpass', .8, .1); tone(120, 60, .2, .3, 'sine', .1); },
    thunk34(v = 1) { tone(150, 58, .16, .44 * v, 'triangle'); puff(500, 160, .12, .7 * v, 'lowpass', .9); },
    mangle34() { for (let i = 0; i < 6; i++) { tone(rand(180, 420), rand(90, 200), .05, .18, 'square', i * .05); puff(rand(1200, 2800), 700, .04, .4, 'bandpass', 2, i * .05); } },
    spit34() { puff(500, 2200, .06, .6, 'bandpass', 1.2); tone(220, 780, .14, .22, 'triangle'); },
    home34() { tone(392, 392, .1, .1, 'square'); tone(523, 523, .1, .1, 'square', .1); tone(659, 659, .22, .1, 'square', .2); },
    unhook34() { tone(1900, 1500, .05, .1, 'triangle'); tone(2500, 2300, .12, .07, 'triangle', .04); puff(3200, 1600, .04, .4, 'bandpass', 3); },
    rise34() { tone(130, 300, .7, .16, 'sine'); for (let i = 0; i < 6; i++) tone(rand(300, 600), rand(700, 1100), .06, .09, 'sine', i * .11); puff(500, 1100, .7, .24, 'bandpass', .8); },
    gulp34() { tone(200, 420, .1, .3, 'sine'); tone(300, 900, .38, .12, 'sawtooth', .12); puff(400, 1400, .4, .2, 'bandpass', 1.4, .1); },
    parp34() { for (let i = 0; i < 13; i++) { const f = 130 * (1 + .2 * sin(i * 1.5)) * (1 - .02 * i) * rand(.94, 1.06); tone(f, f * .84, .055, .28, 'sawtooth', i * .038); tone(f * .5, f * .46, .055, .18, 'square', i * .038); } puff(500, 240, .55, .5, 'bandpass', 1.4); for (let i = 0; i < 5; i++) tone(rand(400, 800), rand(900, 1500), .05, .07, 'sine', .3 + i * .07); },
    bonk34() { tone(520, 300, .07, .3, 'triangle'); tone(260, 150, .12, .26, 'sine', .02); tone(1200, 1190, .18, .05, 'sine', .02); },
    shake34(v = .5) { for (let i = 0; i < 4; i++) puff(700 + 900 * v, 1500 + 900 * v, .05, .5, 'bandpass', 1.4, i * .08); puff(3800, 6200, .5, .1 + .2 * v, 'highpass', .8, .1); tone(300 + 500 * v, 500 + 800 * v, .3, .05, 'triangle', .1); },
    pop34() { tone(160, 1100, .06, .5, 'triangle'); puff(900, 3000, .06, 1, 'bandpass', 1); puff(3200, 1400, .9, .5, 'bandpass', .6, .05); puff(5200, 2600, 1.1, .22, 'highpass', .6, .1); tone(90, 50, .2, .4, 'sine', .01); },
    horn34() { tone(147, 147, .4, .12, 'sawtooth'); tone(185, 185, .4, .09, 'sawtooth'); puff(500, 400, .4, .16, 'lowpass', .8); },
    valve34() { for (let i = 0; i < 4; i++) { tone(rand(900, 1300), rand(700, 1500), .07, .08, 'sawtooth', i * .08); puff(2200, 1200, .02, .3, 'bandpass', 4, i * .08); } tone(180, 120, .08, .22, 'square', .3); },
    douse34() { puff(4200, 1400, .6, .6, 'bandpass', .7); tone(300, 120, .3, .08, 'sine', .1); },
    fuse34() { for (let i = 0; i < 12; i++) puff(rand(3600, 6400), 3000, .05, .3, 'highpass', 1, i * .05 + rand(0, .03)); puff(5000, 4200, 1.6, .16, 'highpass', .8, .3); },
    boom34(v = .75) { puff(260, 60, .9, 1 * v, 'lowpass', .7); puff(1600, 200, .4, .8 * v, 'bandpass', .6); tone(90, 28, .7, .55 * v, 'sine'); tone(180, 44, .3, .3 * v, 'sawtooth'); for (let i = 0; i < 7; i++) puff(rand(600, 2400), 300, .05, .22 * v, 'bandpass', 2, .25 + i * .07); },
    creak34() { tone(240, 300, .16, .1, 'sawtooth'); tone(300, 210, .2, .1, 'sawtooth', .16); },
    fling34(v = .5) { tone(240 - 100 * v, 900 - 400 * v, .3, .28, 'triangle'); puff(300, 1800, .34, .5, 'bandpass', .8); tone(120, 60, .1, .3 + .16 * v, 'square'); },
    hang34() { tone(660, 640, .5, .06, 'sine'); tone(666, 646, .5, .05, 'triangle'); },
    crush34() { tone(80, 26, .6, .45, 'sine'); puff(700, 90, .5, .75, 'lowpass', .8); for (let i = 0; i < 8; i++) { puff(rand(800, 2800), 500, .04, .28, 'bandpass', 2, .05 + i * .045); tone(rand(140, 340), 90, .05, .12, 'square', .05 + i * .045); } tone(440, 430, .7, .07, 'square', .01); },
    clonk34() { tone(420, 400, .3, .2, 'square'); tone(980, 960, .4, .1, 'triangle'); tone(1570, 1550, .3, .06, 'sine', .01); puff(1200, 400, .08, .6, 'bandpass', 1); },
    ow34() { tone(rand(380, 460), rand(520, 620), .07, .2, 'sawtooth'); tone(rand(500, 600), 260, .14, .18, 'sawtooth', .07); },
    thump34() { tone(110, 46, .2, .5, 'sine'); puff(340, 120, .16, .6, 'lowpass', .8); for (let i = 0; i < 4; i++) tone(rand(1800, 2900), rand(1700, 2600), .08, .04, 'triangle', .06 + i * .04); },
    hic34() { tone(300, 760, .07, .2, 'triangle'); },
    slug34() { puff(1300, 260, .1, .9, 'bandpass', .8); tone(200, 70, .12, .5, 'square'); puff(3400, 1800, .02, .5, 'highpass', 1); },
    whiff34() { puff(500, 2200, .13, .5, 'bandpass', .9); puff(2200, 600, .13, .3, 'bandpass', .9, .12); },
    wind34() { puff(300, 1100, .7, .7, 'bandpass', .9); puff(1100, 380, .9, .6, 'bandpass', .9, .5); [660, 990, 880, 1320, 700].forEach((f, i) => tone(f, f * (i === 3 ? .92 : 1.05), i === 3 ? .3 : .08, .09, 'sawtooth', .02 + [0, .1, .19, .28, .58][i])); },
    eat34(v = .4) { const f = 260 - 110 * v; for (let i = 0; i < 3; i++) { puff(rand(900, 1700), 500, .05, .5, 'bandpass', 1.6, i * .08); tone(f, f * .7, .06, .24, 'triangle', i * .08); } tone(f * .6, f * 1.4, .14, .24, 'sine', .26); },
    prick34() { tone(1700, 900, .06, .14, 'sawtooth'); for (let i = 0; i < 6; i++) puff(rand(2600, 5200), 2200, .025, .4, 'bandpass', 2.4, .04 + i * .035); puff(2600, 700, .3, .3, 'bandpass', 1, .1); },
    erect34() { for (let i = 0; i < 3; i++) { puff(700, 1500, .07, .4, 'bandpass', 1.2, i * .1); tone(300 + i * 130, 460 + i * 150, .09, .16, 'triangle', i * .1); } tone(980, 1960, .14, .1, 'sine', .32); },
    ding34(v = 1) { tone(1400, 1390, .5, .1 * v, 'sine'); tone(2940, 2930, .3, .05 * v, 'sine', .01); },
    bolt34() { puff(5200, 900, .16, 1, 'highpass', .5); puff(900, 90, 1.5, .9, 'lowpass', .7, .05); tone(60, 30, 1.2, .4, 'sine', .08); for (let i = 0; i < 7; i++) puff(rand(200, 700), 120, .16, .4, 'lowpass', .8, .2 + i * .14); tone(2200, 90, .12, .2, 'sawtooth'); },
    serve34() { [523, 659, 784].forEach((f, i) => tone(f, f, .08, .09, 'square', i * .07)); },
    hush34() { tone(700, 90, .34, .2, 'sawtooth'); puff(3000, 900, .1, .5, 'bandpass', 1.2); tone(180, 170, .3, .16, 'square', .3); },
    pass34() { tone(520, 660, .06, .08, 'triangle'); },
    whack34(v = .5) { tone(180 - 60 * v, 60, .16, .4 + .15 * v, 'triangle'); puff(900, 220, .1, .7, 'lowpass', .9); tone(200, 400 + 900 * v, .2 + .3 * v, .13, 'sine', .05); },
    gong34() { for (let i = 0; i < 3; i++) { tone(1318, 1310, .7, .16, 'triangle', i * .16); tone(2637, 2620, .5, .08, 'sine', i * .16); tone(3951, 3940, .3, .04, 'sine', i * .16); } },
    flush34() { puff(600, 2400, .5, .6, 'bandpass', .7); puff(2400, 500, 1.4, .6, 'bandpass', .7, .35); tone(900, 700, .04, .12, 'triangle'); tone(120, 60, .2, .3, 'square', .05); },
    knock34() { tone(rand(300, 380), 180, .06, .3, 'triangle'); puff(1500, 700, .035, .5, 'bandpass', 2); },
    swell34(v = .5) { puff(180, 420 + 500 * v, .9, .3 + .4 * v, 'lowpass', .8, .1); puff(420 + 400 * v, 160, .9, .25 + .3 * v, 'lowpass', .8, .9); },
    bang34() { puff(2400, 260, .22, 1, 'bandpass', .6); puff(500, 90, .3, .8, 'lowpass', .8); tone(220, 50, .16, .5, 'square'); tone(1500, 500, .3, .08, 'sine', .06); },
    ping34(v = .3) { const f = 1300 + 900 * v; tone(f, f * .97, .34, .14, 'triangle'); tone(f * 2.1, f * 2, .2, .06, 'sine'); tone(f * 1.4, f * .5, .22, .05, 'sawtooth', .02); },
    trolley34() { for (const t of [0, .2]) { tone(1568, 1560, .34, .15, 'triangle', t); tone(3136, 3120, .24, .06, 'sine', t); } puff(300, 200, 1.2, .24, 'lowpass', .9, .4); tone(60, 90, 1.2, .16, 'sawtooth', .4); },
    lever34() { tone(260, 150, .06, .3, 'square'); puff(1500, 700, .04, .6, 'bandpass', 2); tone(520, 500, .18, .08, 'triangle', .07); puff(2400, 1500, .03, .5, 'bandpass', 3, .12); },
    drift34() { for (let i = 0; i < 14; i++) { const f = rand(1500, 2300); tone(f, f * rand(.8, 1.2), .09, .17, 'sawtooth', i * .07); puff(rand(2600, 5200), 2200, .06, .55, 'bandpass', 2, i * .07); } puff(300, 120, 1, .6, 'lowpass', .8); },
    cork34() { tone(220, 900, .05, .42, 'triangle'); puff(900, 2600, .06, .9, 'bandpass', 1); puff(1400, 3000, .5, .3, 'bandpass', .7, .05); for (let i = 0; i < 5; i++) tone(rand(300, 600), rand(700, 1200), .05, .07, 'sine', .08 + i * .06); },
    gush34(v = .5) { puff(700 + 900 * v, 900 + 700 * v, .24, .1 + .16 * v, 'bandpass', .6); puff(260, 220, .24, .08 + .12 * v, 'lowpass', .8); },
    flip34(v = .5) { tone(240 + 200 * v, 620 + 300 * v, .12, .24, 'triangle'); tone(880 + 300 * v, 870 + 300 * v, .4, .09, 'sine', .08); puff(1400, 700, .04, .4, 'bandpass', 2); },
    kiss34() { puff(2600, 1200, .1, .35, 'bandpass', 2.4); tone(900, 1500, .09, .16, 'sine', .08); puff(3600, 1500, .035, .7, 'bandpass', 2, .17); tone(500, 180, .05, .2, 'triangle', .17); },
    alarm34() { for (let i = 0; i < 5; i++) { tone(740, 735, .15, .1, 'square', i * .32); tone(587, 584, .15, .1, 'square', .16 + i * .32); } },
    tick34() { tone(700, 520, .035, .1, 'triangle'); },
    twang34() { tone(900, 120, .5, .26, 'sawtooth'); tone(1340, 200, .4, .12, 'triangle', .01); puff(3200, 900, .05, .7, 'bandpass', 2); puff(300, 1100, .5, .4, 'bandpass', .8, .1); },
    right34(v = .3) { const f = 523 * (1 + .5 * v); [1, 1.26, 1.5, 2].forEach((k, i) => tone(f * k, f * k, .11, .1, 'square', i * .07)); tone(f * 4, f * 4, .3, .05, 'triangle', .28); },
    wrong34() { tone(116, 110, .55, .2, 'sawtooth'); tone(122, 116, .55, .17, 'square'); puff(400, 260, .4, .22, 'lowpass', .8); },
    late34() { for (const [f, t] of [[392, 0], [370, .22], [349, .44], [262, .66]]) tone(f, f * (t > .6 ? .86 : .99), t > .6 ? .6 : .2, .12, 'sawtooth', t); },
    trap34() { puff(1800, 500, .04, .7, 'bandpass', 1.6); tone(200, 110, .07, .3, 'square'); tone(1300, 260, .45, .13, 'sine', .06); puff(500, 160, .2, .5, 'lowpass', .8, .48); }
  });
})();
