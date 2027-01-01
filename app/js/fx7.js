/* Dust-Up: what happens on the screen and in the speaker when the eighth batch of clockwork (the opposites) does something. One function for each new event, added to the ones in fx5.js: main.js calls it with the event and a box of tools (`add` a speck, `say` a word, `dust`, `buzz`, `faces`, `cam`, `sim`, `clock`).
   The sounds are at the end. Pictures and noises only: nothing in here has any say in how a level plays. */
(function () {
  'use strict';
  const { sin, cos, PI, max, min, hypot } = Math, TAU = PI * 2, any = L => L[Math.random() * L.length | 0], rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const all = (T, mood, secs) => { for (const o of T.sim.bots) if (!o.out) T.faces.set(o.id, [mood, T.clock + secs]); }, near = (T, x, y, r, mood, secs) => { for (const o of T.sim.bots) if (!o.out && hypot(o.x - x, o.y - y) < r) T.faces.set(o.id, [mood, T.clock + secs]); };
  const ring = (T, x, y, r, gr, life, c) => T.add({ k: 'ring', x, y, r, gr, t: 0, life, c }), shake = (T, v) => { T.cam.shake = max(T.cam.shake, v); };
  const puffs = (T, x, y, n, c, o = {}) => rep(n, i => T.add({ k: 'puff', x: x + T.rand(-1, 1) * (o.w || .25), y: y + T.rand(-1, 1) * (o.h || .2), vx: T.rand(-1, 1) * (o.v || 1) + (o.vx || 0), vy: T.rand(-.2, 1) * (o.v || 1) + (o.vy || 0), r: T.rand(.08, .2) * (o.r || 1), gr: o.gr === undefined ? .6 : o.gr, t: -i * (o.lag || 0), life: T.rand(.5, 1.1) * (o.life || 1), drag: o.drag || 1.4, c: any(c) }));
  const sparks = (T, x, y, n, v, c = ['#ffe28a', '#ff9a3c', '#fff6d0'], up = 0) => rep(n, () => { const a = T.rand(0, TAU), q = T.rand(.3, 1) * v; T.add({ k: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q + up, t: 0, life: T.rand(.25, .7), c: any(c), drag: 1.4 }); });
  const drops = (T, x, y, n, v, c = ['#a8ecff', '#7ac8f0', '#ffffff'], up = 2) => rep(n, () => T.add({ k: 'goo', x: x + T.rand(-.2, .2), y, vx: T.rand(-v, v), vy: T.rand(.3, 1) * v + up, r: T.rand(.04, .11), t: 0, life: T.rand(.3, .7), gy: -12, c: any(c) }));
  const stars = (T, x, y, n, v = 4) => rep(n, () => T.add({ k: 'star', x, y, vx: T.rand(-v, v), vy: T.rand(-1, v), r: T.rand(.08, .16), t: 0, life: T.rand(.4, .8), c: '#ffe9a8', drag: 2 }));
  const confetti = (T, x, y, n, v = 4) => sparks(T, x, y, n, v, ['#ff4f8f', '#ffe14a', '#7af0e0', '#ff8a2f', '#ffffff'], 2);
  let last = {}; const now = (T, k, secs) => { const c = T.clock; if (last[k] > c) last = {}; if (last[k] !== undefined && c - last[k] < secs) return false; last[k] = c; return true; };
  Object.assign(window.FX5 = window.FX5 || {}, {
    /* ---- the parcels ---- */
    gift21(e, T) { Sound.go('sproing21'); T.buzz(12); confetti(T, e.x, e.y, 9, 3.4); if (e.by && now(T, 'gift', 1.2)) T.say(e.x, e.y + 1.2, any(['For me?', 'Open it!', 'You shouldn’t have', 'Ooh, a present']), .56, '#fff2b0'); },
    pow21(e, T) { Sound.go('pow21', e.far ? .7 : 1); T.buzz([30, 20, 40]); shake(T, .22); stars(T, e.x, e.y, 10, 5); ring(T, e.x, e.y, .2, 3.4, .28, '#fff6d0'); T.say(e.x, e.y + .9, e.far ? any(['And you!', 'Pass it on!', 'Domino!']) : any(['POW!', 'BIFF!', 'SOCK!', 'Thanks for playing!', 'WHAM!']), e.far ? .6 : .82, e.far ? '#ffd0e0' : '#ffe14a'); near(T, e.x, e.y, 3.2, 'up', 1.2); },
    whiff21(e, T) { Sound.go('whiff21'); puffs(T, e.x, e.y, 4, ['#ffffff', '#e8e0f0'], { v: .8, life: .6 }); if (now(T, 'whiff', 1.5)) T.say(e.x, e.y + .7, any(['Whiff', 'Nobody home', 'Swing and a miss', 'Fresh air']), .52, '#e8e0f0'); },
    relay21(e, T) { Sound.go('pow21', .6); stars(T, e.x, e.y, 6, 4); T.say(e.x, e.y + .8, any(['Oof!', 'Not me!', 'Return to sender']), .56, '#ffd0e0'); },
    /* ---- the typewriter ---- */
    key21(e, T) { Sound.go('clack21'); T.buzz(8); sparks(T, e.x, e.y + .2, 3, 1.6, ['#fff6e2', '#d8d0c0']); },
    hammer21(e, T) { Sound.go('clack21', 1.3); shake(T, .08); T.say(e.x, e.y + 1.5, e.letter, 1.0, '#20081c'); },
    typed21(e, T) { T.buzz([20, 20, 30]); stars(T, e.x, e.y, 8, 4.5); ring(T, e.x, e.y, .2, 3, .25, '#fff6d0'); if (now(T, 'typed', .9)) T.say(e.x, e.y + 1, any(['Noted!', 'Struck off', 'Dear Sir', 'He’s been written off', 'Ow, my font']), .56, '#ffe14a'); near(T, e.x, e.y, 3, 'up', 1); },
    blank21(e, T) { if (now(T, 'blank', 1.2)) T.say(e.x, e.y + 1.2, any(['Typo', 'Nobody there', 'A wasted letter']), .5, '#e8e0f0'); },
    jam21(e, T) { Sound.go('clang21'); T.buzz([60, 30, 60]); shake(T, .3); sparks(T, e.x, e.y, 14, 5); T.say(e.x, e.y + 1.6, any(['It’s bent!', 'Hard return', 'That key’s fucked']), .7, '#ff8a8a'); all(T, 'smug', 2.5); },
    dead21(e, T) { Sound.go('clack21', .4); if (now(T, 'dead', 1.4)) T.say(e.x, e.y + 1.2, any(['Still bent', 'Nothing', 'Limp']), .5, '#e8e0f0'); },
    space21(e, T) { Sound.go('thock21'); T.buzz(10); puffs(T, e.x, e.y + .2, 3, ['#ffffff', '#e8e0d0'], { v: .7, life: .5 }); if (now(T, 'space', 1.5)) T.say(e.x, e.y + .9, any(['Space', 'Skip', 'Moving on']), .5, '#fff2b0'); },
    return21(e, T) { Sound.go('zip21'); T.buzz(20); },
    ding21(e, T) { Sound.go('ding21'); if (e.none && now(T, 'home', 1.5)) T.say(e.x, e.y + .9, 'Already home', .5, '#e8e0f0'); },
    bang21(e, T) { Sound.go('thock21', 1.5); shake(T, e.far >= 3 ? .3 : .12); puffs(T, e.x, e.y, 5, ['#ffffff', '#d8d0c0'], { v: 1.4 }); },
    thrown21(e, T) { stars(T, e.x, e.y, 8, 5); T.say(e.x, e.y + 1, any(['Wheee!', 'Carriage return!', 'End of the line!']), .6, '#ffe14a'); },
    clear21(e, T) { Sound.go('clang21', .6); sparks(T, e.x, e.y, 8, 3.5); if (now(T, 'clear', 1.5)) T.say(e.x, e.y + .9, any(['Paperweight, meet floor', 'That’s one way']), .5, '#fff2b0'); },
    margin21(e, T) { Sound.go('ding21', .6); if (now(T, 'margin', 1.5)) T.say(e.x, e.y + .6, any(['End of the line', 'The keys are locked', 'Out of page']), .52, '#e8e0f0'); },
    /* ---- the banana ---- */
    snip21(e, T) { Sound.go('snip21'); T.buzz(12); sparks(T, e.x, e.y, 6, 2.5, ['#d9a766', '#fff6d0']); if (now(T, 'snip', 1.2)) T.say(e.x, e.y + .8, e.left ? any(['Snip', 'One down', 'Slack']) : any(['And away', 'No strings attached']), .52, '#fff2b0'); },
    pop21(e, T) { Sound.go('bang21'); T.buzz([80, 40, 120]); shake(T, .5); ring(T, e.x, e.y, .3, 7, .35, '#fff6a0'); rep(16, () => T.add({ k: 'spark', x: e.x, y: e.y - .5, vx: T.rand(-6, 6), vy: T.rand(-2, 5), t: 0, life: T.rand(.5, 1), c: any(['#ffd23a', '#ffe98a', '#c89a1a']), drag: 1.2 })); T.say(e.x, e.y - .4, any(['POP!', 'Peeled!', 'Limp banana!']), .9, '#ffe14a'); all(T, 'up', 2); },
    fell21(e, T) { if (now(T, 'fell', .6)) T.say(e.x, e.y + .6, any(['Aaaaah', 'Not the banana!', 'Mayday']), .52, '#ffd0e0'); },
    away21(e, T) { Sound.go('away21'); T.say(e.x, e.y, any(['Up, up and away', 'Bye!', 'So long, suckers']), .64, '#ffd0e0'); all(T, 'smug', 3); },
    porch21(e, T) { Sound.go('door21'); shake(T, .12); puffs(T, e.x, e.y, 5, ['#ffffff', '#e8d8c0'], { v: 1 }); T.say(e.x, e.y + 1.6, any(['Members only', 'This is our stop', 'Mind the gap']), .6, '#ffd0e0'); all(T, 'smug', 3); },
    /* ---- the hot spring ---- */
    rouse21(e, T) { if (now(T, 'rouse' + e.id, 1)) T.say(e.x, e.y + .8, any(['Huh?', 'Wha?', 'I was asleep', 'Five more minutes']), .5, '#e8e0f0'); drops(T, e.x, e.y, 5, 1.5); },
    snore21(e, T) { if (now(T, 'snore', 1.4)) { Sound.go('snore21'); T.say(e.x, e.y + .4, any(['Zzz', 'Zzzzz', 'Hnnnk']), .5, '#c8c0f0'); } },
    tickle21(e, T) { Sound.go('bloop21'); rep(8, () => T.add({ k: 'puff', x: e.x + T.rand(-.5, .5), y: e.y - T.rand(.2, 1), vx: T.rand(-.3, .3), vy: T.rand(.6, 1.6), r: T.rand(.05, .12), gr: .1, t: 0, life: T.rand(.5, .9), drag: .6, c: '#e8fbff' })); if (now(T, 'tickle', 1.2)) T.say(e.x, e.y + .9, any(['Hee hee', 'That tickles', 'Uh-oh', 'Here it comes']), .52, '#a8ecff'); },
    blow21(e, T) { Sound.go('whoosh21'); T.buzz([40, 20, 90]); shake(T, .3); drops(T, e.x, e.y + 1, 26, 3.5, undefined, 9); },
    burst21(e, T) { Sound.go('whoosh21', 1.6); Sound.go('bang21', .7); T.buzz([120, 40, 160]); shake(T, .7); drops(T, e.x, e.y + 1, 50, 6, undefined, 11); ring(T, e.x, e.y + 1, .4, 9, .4, '#e8fbff'); T.say(e.x, e.y + 4, any(['THAR SHE BLOWS', 'Better out than in!', 'OLD FARTFUL!']), .9, '#a8ecff'); },
    cork21(e, T) { Sound.go('mmph21'); T.buzz(50); shake(T, .18); puffs(T, e.x, e.y, 6, ['#ffffff', '#d8f4ff'], { v: 1.3, w: .7 }); T.say(e.x, e.y + 1.2, e.burst ? any(['Mmmph', 'Holding it in', 'Clench!']) : any(['Mmmph', 'Plugged', 'Nothing. It’s blocked']), .6, '#ffd0a0'); },
    launch21(e, T) { stars(T, e.x, e.y, 6, 4); if (now(T, 'launch', .7)) T.say(e.x, e.y + 1, any(['Wheeee', 'Houston!', 'Too hot!', 'My ring!']), .54, '#ffe14a'); },
    /* ---- the boat ---- */
    shackle21(e, T) { Sound.go('clang21', .8); T.buzz(30); sparks(T, e.x, e.y, 10, 3.5, ['#ffe28a', '#c8ccd8', '#ffffff']); T.say(e.x, e.y + .9, e.wet ? any(['Off she comes', 'Let go!']) : any(['Off. And?', 'It’s loose. Nothing happens']), .56, '#fff2b0'); },
    clink21(e, T) { Sound.go('clack21', .6); if (now(T, 'clink', 1.4)) T.say(e.x, e.y + .8, any(['Clink. Too light', 'It’s rusted shut', 'Needs a fat one']), .5, '#e8e0f0'); },
    bung21(e, T) { Sound.go('pop21'); T.buzz(20); rep(14, () => T.add({ k: 'puff', x: e.x + T.rand(-.2, .2), y: e.y, vx: T.rand(-.5, .5), vy: T.rand(1, 3), r: T.rand(.06, .14), gr: .2, t: 0, life: T.rand(.6, 1.2), drag: .7, c: '#e8fbff' })); T.say(e.x, e.y + 1, any(['Pffffft', 'There goes the air', 'Who pulled that?']), .58, '#ffd0a0'); near(T, e.x, e.y - 1.5, 3, 'up', 2); },
    plug21(e, T) { Sound.go('pop21', .8); stars(T, e.x, e.y, 6, 3); T.say(e.x, e.y + .9, e.dry ? any(['Airtight', 'Plugged', 'Snug']) : any(['Too late: no air left', 'A cork in a wet hole']), .56, e.dry ? '#fff2b0' : '#ffd0a0'); },
    thunk21(e, T) { Sound.go('thock21', 1.4); shake(T, .2); puffs(T, e.x, e.y, 6, ['#d8f4ff', '#ffffff'], { v: 1.2, w: 1.5 }); },
    ram21(e, T) { Sound.go('bang21'); Sound.go('clang21', .7); T.buzz([100, 40, 140]); shake(T, .6); ring(T, e.x, e.y, .3, 8, .35, '#fff6d0'); sparks(T, e.x, e.y, 18, 6); drops(T, e.x, e.y - .3, 30, 5, undefined, 6); T.say(e.x, e.y + 1.6, any(['KEELHAULED!', 'Thar she blows!', 'Up periscope!']), .9, '#ffe14a'); },
    keel21(e, T) { stars(T, e.x, e.y, 7, 5); },
    soft21(e, T) { if (now(T, 'soft', 2)) T.say(e.x, e.y + .8, any(['Bump', 'Gently does it', 'Nobody noticed']), .52, '#e8e0f0'); },
    /* ---- the shop ---- */
    billed21(e, T) { Sound.go('till21'); T.buzz([30, 20, 60]); stars(T, e.x, e.y, 8, 4); T.say(e.x, e.y + 1.5, '$' + (e.price || 0).toFixed(2), .7, '#fff6e2'); T.say(e.x, e.y + .8, any(['CARD DECLINED', 'You broke it, pal', 'Security!', 'Out!']), .58, '#ff8a8a'); all(T, 'up', 1.5); },
    coupon21(e, T) { Sound.go('ding21'); confetti(T, e.bx, e.by + .5, 12, 3); T.say(e.bx, e.by + 1.4, 'COUPON!', .7, '#ffe14a'); T.say(e.bx, e.by + .8, any(['First one’s free', 'No charge, sir', 'On the house']), .52, '#fff2b0'); all(T, 'smug', 2.5); },
    fined21(e, T) { if (!e.k) { if (now(T, 'fined', 1)) T.say(e.x, e.y + .8, 'That too', .5, '#ff8a8a'); return; } Sound.go('till21', .8); T.buzz([60, 30, 60]); T.say(e.x, e.y + 1.5, '$' + (e.price || 0).toFixed(2), .7, '#fff6e2'); T.say(e.x, e.y + .8, any(['YOU BOUGHT IT', 'That’ll be one bunny', 'Cash or bunny?']), .58, '#ff8a8a'); all(T, 'smug', 2.5); },
    smash21(e, T) { if (!e.more && now(T, 'smash', 2)) T.say(e.x, e.y + .7, any(['Nobody saw that', 'Wasn’t me']), .48, '#e8e0f0'); }
  });

  /* ---------------- what it sounds like ---------------- */
  if (!window.Sound || !Sound.kit) return;
  const { tone, puff, rand, S } = Sound.kit;
  Object.assign(S, {
    sproing21() { for (let i = 0; i < 5; i++) tone(240 + i * 46, 420 + i * 70, .07, .16 - i * .022, 'sine', i * .055); puff(2600, 900, .05, .5, 'bandpass', 1.4); },
    pow21(v = 1) { puff(900, 140, .1, .9 * v, 'lowpass', .9); tone(170, 60, .16, .34 * v, 'square'); tone(900, 300, .06, .12 * v, 'sawtooth', .01); },
    whiff21() { puff(1800, 500, .22, .3, 'bandpass', 1.2); tone(330, 250, .3, .07, 'sine', .08); },
    clack21(v = 1) { puff(3200, 1200, .03, .6 * v, 'highpass', .8); tone(520, 180, .04, .16 * v, 'square'); },
    thock21(v = 1) { puff(500, 160, .07, .7 * v, 'lowpass', .9); tone(140, 70, .1, .2 * v, 'sine'); },
    clang21(v = 1) { for (const f of [410, 617, 923]) tone(f, f * .985, .55, .09 * v, 'triangle'); puff(2400, 800, .05, .5 * v, 'bandpass', 1.5); },
    zip21() { tone(300, 1300, .42, .1, 'sawtooth'); puff(1500, 3200, .4, .22, 'bandpass', 2); },
    ding21(v = 1) { tone(1760, 1750, .7, .14 * v, 'sine'); tone(2640, 2630, .4, .05 * v, 'sine'); },
    snip21() { puff(4200, 2200, .03, .5, 'highpass', 1); puff(3600, 1800, .03, .5, 'highpass', 1, .07); },
    bang21(v = 1) { puff(1400, 90, .26, 1.0 * v, 'lowpass', .8); tone(120, 40, .28, .4 * v, 'sine'); },
    away21() { tone(300, 900, .9, .08, 'sine'); tone(450, 1350, .9, .04, 'sine', .05); },
    door21() { puff(420, 120, .12, .8, 'lowpass', .9); tone(95, 60, .18, .3, 'square', .02); },
    snore21() { tone(90, 60, .5, .1, 'sawtooth'); puff(500, 200, .5, .12, 'lowpass', 1.2); },
    bloop21() { for (let i = 0; i < 4; i++) tone(300 + i * 120 + rand(-30, 30), 520 + i * 140, .08, .1, 'sine', i * .09); },
    whoosh21(v = 1) { puff(400, 2600, .5, .7 * v, 'bandpass', .9); puff(2600, 500, .7, .5 * v, 'bandpass', .8, .4); tone(70, 140, .6, .2 * v, 'sine'); },
    mmph21() { tone(110, 70, .3, .3, 'sine'); puff(300, 120, .25, .6, 'lowpass', 1); },
    pop21(v = 1) { tone(900, 200, .08, .3 * v, 'sine'); puff(2000, 600, .05, .5 * v, 'bandpass', 1.5); },
    till21(v = 1) { puff(3000, 1500, .04, .4 * v, 'highpass', 1); tone(1320, 1320, .12, .12 * v, 'square', .05); tone(1980, 1980, .5, .12 * v, 'sine', .16); tone(2640, 2640, .5, .06 * v, 'sine', .16); }
  });
})();
