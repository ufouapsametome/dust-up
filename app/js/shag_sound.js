/* Dust-Up, The Shag Lodge: what it all sounds like. Springs, static, a waterbed, a cork, a rug that rolls out, beads, somebody very large hitting the floor, a new voice, and the four rooms when nothing is going on.
   Everything is made out of the same few tones and puffs of noise as the rest of the game (Sound.kit), so there are no sound files. */
(function () {
  'use strict';
  const K = window.Sound.kit, { tone, puff, voice, hz, rand, HIT, BREAK, S, BEDS, BITS, PITCH, SIZE } = K, one = a => a[Math.random() * a.length | 0], rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };

  Object.assign(PITCH, { merkin: 350 }); Object.assign(SIZE, { merkin: .76 });
  /* the new robots borrow a voice each */
  const as = { humper: 'max', skid: 'mini', bouncer: 'bigvac', pile: 'wetvac' }; for (const n of ['out', 'down', 'laugh', 'ouch', 'huh']) { const f = S[n]; if (f) S[n] = (k, ...a) => f(as[k] || k, ...a); }

  /* ---------------- what things are made of ---------------- */
  Object.assign(HIT, {
    shagw5: v => { puff(420, 160, .1, v * 1.1, 'lowpass'); puff(2100, 900, .05, v * .22, 'bandpass', .7); },
    quilt5: v => { puff(360, 150, .11, v * 1.2, 'lowpass'); tone(rand(150, 180), 96, .1, v * .6); },
    bedskin5: v => { tone(rand(120, 150), 70, .26, v * .8); puff(480, 170, .24, v * .8, 'lowpass'); tone(rand(300, 380), 210, .12, v * .18, 'sine', .05); },
    bottle5: v => { const f = rand(980, 1180); tone(f, f * .995, .34, v * .3, 'triangle'); tone(f * 2.62, f * 2.6, .16, v * .12); puff(3000, 1900, .02, v * .4); },
    chrome5: v => { const f = rand(820, 960); tone(f, f * .996, .5, v * .26, 'triangle'); tone(f * 2.76, f * 2.74, .3, v * .14); tone(f * 5.1, f * 5.1, .12, v * .06); puff(3600, 2400, .025, v * .4); }
  });
  Object.assign(BREAK, { bottle5: () => { BREAK.glass(); puff(900, 300, .3, .4, 'lowpass', 1, .04); }, shagw5: () => { puff(520, 180, .2, .7, 'lowpass'); }, quilt5: () => { BREAK.cloth ? BREAK.cloth() : puff(520, 180, .2, .7, 'lowpass'); }, bedskin5: () => { S.splash(1); }, chrome5: () => { HIT.chrome5(1); tone(140, 70, .2, .4); } });

  /* ---------------- what happens ---------------- */
  Object.assign(S, {
    boing5(n) { const f = 150 * Math.pow(1.19, Math.min(5, (n || 1) - 1)); tone(f, f * 2.3, .1, .34, 'sine'); tone(f * 2.3, f * 1.5, .16, .22, 'sine', .09); tone(f * 1.5, f * 1.9, .12, .1, 'sine', .22); tone(f * 4, f * 5.2, .07, .06, 'triangle', .01); puff(420, 190, .09, .5, 'lowpass'); },
    static5() { rep(9, i => { puff(rand(3400, 7600), rand(2600, 5200), .018, rand(.2, .5), 'bandpass', 5, i * .033 + rand(0, .02)); tone(rand(1800, 3200), rand(500, 900), .014, .07, 'sawtooth', i * .035 + .01); }); tone(300, 1500, .34, .06, 'sine'); },
    shock5() { puff(6400, 1500, .1, .75, 'highpass'); rep(6, i => tone(rand(1100, 2900), rand(180, 480), .035, .15, 'sawtooth', i * .022)); tone(1560, 90, .22, .22, 'square'); tone(118, 60, .26, .4); puff(3200, 5200, .3, .12, 'bandpass', 3, .08); },
    fizzle5() { tone(520, 70, .55, .2, 'triangle'); rep(7, i => puff(rand(1400, 3600), 700, .03, .26 * (1 - i / 8), 'bandpass', 4, i * .055)); tone(196, 92, .4, .14, 'sine', .12); },
    clunk5() { const f = rand(300, 340); tone(f, f * .99, .2, .26, 'triangle'); tone(f * 2.7, f * 2.7, .1, .12); puff(1500, 800, .03, .5, 'bandpass', 2); },
    boff5() { puff(520, 150, .16, .85, 'lowpass'); puff(2400, 1000, .12, .14, 'bandpass', .7, .02); tone(170, 92, .13, .3); },
    press5() { puff(2400, 1500, .02, .6, 'bandpass', 4); tone(240, 150, .06, .34, 'square'); [659, 880].forEach((f, i) => { tone(f, f, .34, .13, 'triangle', .05 + i * .09); tone(f * 2, f * 2, .22, .05, 'sine', .05 + i * .09); }); },
    hump5() { puff(400, 190, .07, .34, 'lowpass'); tone(190, 250, .06, .12, 'sine', .02); },
    slosh5(a) { const v = .25 + .55 * (a || 0); puff(280, 760, .5, v, 'lowpass', .7); puff(700, 240, .5, v * .5, 'lowpass', .8, .34); tone(92, 58, .5, v * .5); rep(3 + a * 5 | 0, i => { const f = rand(180, 420); tone(f, f * 1.8, rand(.05, .1), .08 + .06 * a, 'sine', .08 + i * .07); }); },
    unroll5() { rep(11, i => puff(rand(300, 460), 190, .07, .34, 'lowpass', 1, i * .062)); puff(700, 1500, .7, .16, 'bandpass', .8); }, rugflop5() { puff(520, 110, .2, .9, 'lowpass'); tone(128, 62, .16, .4); },
    eye5() { [523, 784, 1047].forEach((f, i) => { tone(f, f, .5 - i * .08, .13, 'sine', i * .085); tone(f * 2.01, f * 2, .28, .04, 'triangle', i * .085); }); puff(3000, 1900, .02, .4, 'bandpass', 4); },
    wedge5() { rep(6, i => { const f = 150 + i * 34; tone(f, f * 1.12, .06, .15, 'sawtooth', i * .045); }); puff(420, 190, .12, .6, 'lowpass', 1, .26); tone(130, 100, .16, .34, 'sine', .27); },
    puff5() { puff(260, 1900, .16, .72, 'bandpass', .7); puff(520, 150, .22, .8, 'lowpass', 1, .1); tone(110, 330, .14, .34, 'sine'); tone(330, 140, .18, .2, 'sine', .12); S.say('merkin', 'hup'); },
    cork5() { tone(270, 1250, .05, .5, 'triangle'); puff(2600, 500, .06, .85, 'bandpass', 1); tone(150, 60, .16, .4); puff(5600, 3800, 1.1, .16, 'highpass', 1, .05); rep(8, i => { const f = rand(500, 1300); tone(f, f * 1.7, .035, .04, 'sine', .1 + i * .08); }); },
    beads5() { rep(12, i => { const f = rand(1500, 2900); tone(f, f * .98, .035, rand(.04, .11), 'triangle', i * .03 + rand(0, .02)); puff(rand(3000, 4600), 2200, .012, .24, 'bandpass', 5, i * .03); }); },
    /* hair picking up more hair, a basket tipping over, and a motorboat that was a bottle a moment ago */
    grow5(r) { const f = 300 - 150 * Math.min(1, r || .4); rep(4, i => puff(f * rand(1.4, 2.2), f, .05, .3, 'lowpass', 1, i * .04)); tone(f * .5, f * .8, .13, .22, 'sine', .02); tone(f * .8, f * 1.1, .08, .08, 'triangle', .1); },
    tip5() { const f = rand(520, 600); tone(f, f * .99, .22, .16, 'triangle'); tone(f * 1.5, f * 1.49, .16, .08, 'triangle', .07); puff(1700, 800, .04, .35, 'bandpass', 3); rep(3, i => puff(rand(700, 1000), 500, .03, .16, 'bandpass', 4, .1 + i * .06)); },
    vroom5() { rep(12, i => { const f = 62 + i * 9; tone(f, f * 1.06, .06, .3, 'sawtooth', i * .055); puff(260 + i * 40, 160, .05, .34, 'lowpass', 1, i * .055); }); puff(900, 2200, .75, .2, 'bandpass', .8, .05); tone(120, 300, .6, .12, 'square', .1); S.splash(.6); },
    moor5() { tone(130, 52, .22, .7); puff(420, 120, .2, .9, 'lowpass'); puff(1500, 500, .05, .4, 'bandpass', 2); rep(3, i => { const f = rand(200, 380); tone(f, f * 1.7, .07, .08, 'sine', .14 + i * .08); }); S.splash(.4); },
    ramup5() { rep(8, i => { tone(110 + i * 16, 104 + i * 16, .03, .16, 'square', i * .085); puff(1800, 1100, .015, .3, 'bandpass', 4, i * .085); }); tone(90, 210, .7, .12, 'sawtooth'); },
    pound5() { tone(92, 30, .5, .8); puff(300, 60, .4, .9, 'lowpass'); puff(1500, 300, .1, .5, 'bandpass', .8); HIT.chrome5(.5); rep(4, i => puff(rand(500, 1100), 300, .04, .24, 'lowpass', 1, .1 + i * .05)); },
    keys5() { rep(7, i => { const f = rand(2300, 4100); tone(f, f * .995, rand(.08, .22), .07, 'triangle', i * .035 + rand(0, .02)); }); puff(4200, 3000, .05, .16, 'highpass'); }, disco5() { [0, 4, 7, 11, 14, 16, 19].forEach((n, i) => tone(hz(76 + n), hz(76 + n), .5, .055, 'sine', i * .055)); }
  });

  /* ---------------- the rooms ---------------- */
  Object.assign(BEDS, {
    slope(L) { L('bandpass', 420, .8, .07, { sway: [.08, 160], pulse: [.1, .6] }); L('lowpass', 240, .6, .07); }, keyparty(L) { L('lowpass', 300, .7, .09, { sway: [.12, 90], pulse: [.14, .5] }); L('bandpass', 620, 1.4, .06, { sway: [.21, 120], pulse: [.23, .6] }); },
    canyon(L) { L('bandpass', 260, 1.2, .16, { sway: [.06, 110], pulse: [.07, .6] }); L('sine', 55, 0, .03, { pulse: [.09, .5] }); }, wetbar(L) { L('sine', 60, 0, .04); L('triangle', 120, 0, .012, { pulse: [.3, .4] }); L('bandpass', 760, 1.2, .05, { sway: [.19, 160], pulse: [.21, .6] }); }
  });
  const fire = (n, a) => rep(n, i => puff(rand(1200, 4200), 800, .012, rand(.1, .3), 'bandpass', 4, i * rand(.04, .14), a)), ice = (n, a) => rep(n, i => { const f = rand(2500, 4200); tone(f, f * .99, .14, .03, 'triangle', i * rand(.05, .12), a); }), murmur = a => voice([[0, rand(150, 210)], [.14, rand(170, 240)], [.3, rand(130, 180)], [.44, rand(160, 210)]], one(['ah', 'oh', 'eh']), .05, 0, { size: .8, wob: 6, dep: .04 });
  Object.assign(BITS, {
    slope(n, a) { fire(3 + n % 4, a); return rand(2, 5); }, keyparty(n, a) { if (n % 4 === 1) ice(3, a); else if (n % 4 === 3) { const f = hz(one([67, 70, 74])); tone(f, f, .5, .02, 'sine', 0, a); } else fire(3, a); return rand(3, 7); },
    canyon(n, a) { if (n % 3 === 0) { const f = rand(700, 1100); tone(f, f * .99, .06, .05, 'triangle', 0, a); tone(f, f * .99, .06, .025, 'triangle', .3, a); tone(f, f * .99, .06, .012, 'triangle', .6, a); } else puff(420, 200, 1.4, .1, 'bandpass', 2, 0, a); return rand(4, 9); }, wetbar(n, a) { if (n % 3 === 0) ice(4, a); else if (n % 3 === 1) { const f = rand(320, 520); rep(3, i => tone(f * (1 + i * .2), f * (1.5 + i * .2), .05, .05, 'sine', i * .09, a)); } else fire(2, a); return rand(3, 7); }
  });
})();
