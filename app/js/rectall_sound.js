/* Dust-Up: the sound of Total Rectall. Two voices, a waiting room, a customs hall, a bad street and a hole in the ground, and a great deal of gas. Made on the spot like everything in sound.js and sound2.js; only the tunes are recordings (js/music). */
(function () {
  'use strict';
  const K = window.Sound.kit, { tone, puff, voice, hz, rand, HIT, BREAK, S, BEDS, BITS, PITCH, SIZE } = K;

  /* ---------------- voices and knocks ---------------- */
  Object.assign(PITCH, { quickie: 700, rebound: 480 }); Object.assign(SIZE, { quickie: 1.06, rebound: .88 });
  Object.assign(HIT, {
    pill: v => { puff(2400, 1600, .025, v * .7, 'bandpass', 4); tone(rand(760, 900), 640, .05, v * .4, 'triangle'); },
    orb: v => { tone(92, 58, .2, v * 1.1); tone(rand(300, 330), 296, .5, v * .16, 'sine'); puff(420, 180, .07, v * .8, 'lowpass'); },
    face: v => { tone(170, 380, .1, v * .7); puff(700, 300, .06, v * .7, 'lowpass'); },
    cast: v => { puff(520, 260, .08, v * 1.6, 'lowpass'); tone(140, 100, .06, v * .5); puff(1900, 1300, .025, v * .4, 'bandpass', 2); },
    cabby: v => { const f = rand(240, 300); tone(f, f * .98, .16, v * .4, 'triangle'); puff(900, 500, .05, v * .8, 'bandpass', 2); }
  });
  Object.assign(BREAK, { cast: () => { puff(900, 200, .26, .8, 'lowpass'); for (let i = 0; i < 6; i++) puff(rand(700, 2200), 500, .05, .38, 'bandpass', 1.6, i * .03 * rand(.6, 1.5)); tone(150, 60, .16, .4); }, face: () => BREAK.rubber(), pill: () => {}, orb: () => {}, cabby: () => {} });
  const as = { plowboy: 'max', wife: 'fan', patdown: 'hover', drilldo: 'scrap', clench: 'wetvac' }; for (const n of ['out', 'down', 'laugh']) { const f = S[n]; S[n] = k => f(as[k] || k); }
  /* wind, the kind nobody admits to: a flapping reed with a pitch that wanders. f where it starts and ends, len how long, v how loud, r how loose */
  const wind = (f, f2, len, v, r = 1, wait = 0) => { const n = Math.max(3, Math.round(len * 26)); for (let i = 0; i < n; i++) { const t = i / n, q = f + (f2 - f) * t + Math.sin(i * 1.7) * f * .09 * r, l = len / n * 1.35; tone(q * rand(.94, 1.06), q * rand(.8, .95), l, v * (.5 + .5 * Math.sin(Math.PI * Math.min(1, t * 1.15 + .12))) * rand(.7, 1.1), 'sawtooth', wait + t * len, undefined, .005); puff(q * 5, q * 3, l, v * .8, 'bandpass', 1.2, wait + t * len); } };
  const chirps = (L, v = .1, type = 'square', gap = .07) => L.forEach((f, i) => tone(f, f * 1.01, gap * .9, v, type, i * gap));

  Object.assign(S, {
    /* bunnies */
    ghost9() { tone(500, 2400, .16, .13, 'sine'); tone(760, 3300, .14, .06, 'triangle', .03); puff(1800, 5200, .16, .2, 'bandpass', 3); tone(1760, 1760, .22, .05, 'sine', .15); S.say('quickie', 'hup'); },
    fade9() { tone(1900, 420, .2, .08, 'sine'); puff(5200, 1800, .18, .1, 'highpass'); },
    kick9() { tone(190, 70, .12, .5); puff(1300, 400, .08, .5, 'bandpass', 1.2); tone(520, 1040, .14, .12, 'triangle', .04); S.say('rebound', 'hup'); },
    bank9(n = 1) { const f = hz(64 + [0, 4, 7, 11, 14, 16][Math.max(0, Math.min(5, n - 1))]); tone(f, f * 1.5, .1, .3, 'triangle'); tone(120, 260, .1, .3); puff(900, 500, .05, .4, 'bandpass', 2); },
    /* robots */
    spot9() { tone(740, 1180, .07, .13, 'square'); tone(1180, 1180, .1, .13, 'square', .08); },
    beep9() { for (let i = 0; i < 2; i++) tone(980, 980, .07, .09, 'square', i * .13); puff(260, 180, .25, .2, 'lowpass'); },
    bonk9() { tone(260, 110, .12, .5, 'triangle'); puff(600, 200, .08, .6, 'lowpass'); tone(880, 700, .08, .08, 'square', .05); },
    glass9() { const f = rand(1500, 1800); tone(f, f * .995, .7, .16, 'sine'); tone(f * 2.76, f * 2.75, .4, .06, 'sine'); puff(3000, 2200, .03, .4, 'bandpass', 3); },
    clash9() { HIT.iron(1.1); tone(70, 36, .3, .7); puff(1500, 300, .25, .6, 'bandpass', .8); for (let i = 0; i < 4; i++) tone(rand(900, 2400), rand(700, 1800), .12, .1, 'triangle', i * .03); },
    dodge9() { puff(1600, 4200, .14, .35, 'bandpass', 2); tone(900, 1700, .1, .07, 'sine'); },
    boing9() { tone(150, 520, .12, .4); tone(520, 240, .22, .22, 'sine', .11); tone(300, 380, .2, .1, 'triangle', .12); },
    /* the clinic */
    thunk9() { puff(420, 200, .1, .8, 'lowpass'); tone(110, 80, .08, .4); puff(1700, 1200, .02, .3, 'bandpass', 2); },
    gulp9(blue) { tone(420, 110, .16, .4); puff(1200, 240, .14, .4, 'lowpass'); if (blue) { tone(80, 300, .55, .36, 'triangle', .16); tone(160, 604, .55, .14, 'sawtooth', .16); tone(1320, 1320, .3, .08, 'sine', .66); } else { wind(110, 70, .5, .2, 1.4, .2); tone(300, 90, .4, .12, 'sine', .2); } },
    nurse9() { for (const w of [0, .17]) { tone(1568, 1568, .12, .15, 'sine', w); tone(1976, 1976, .12, .08, 'sine', w); } puff(2400, 1800, .02, .4, 'bandpass', 4); for (let i = 0; i < 4; i++) tone(rand(700, 900), 620, .04, .12, 'triangle', .36 + i * .09); },
    rewind9(none) { tone(240, 160, .05, .3, 'square'); puff(2600, 1800, .02, .5, 'bandpass', 4); if (none) { tone(200, 150, .2, .16, 'square', .1); return; } for (let i = 0; i < 16; i++) { tone(rand(900, 2600), rand(1400, 3600), .05, .06, 'sawtooth', .1 + i * .055); } tone(260, 1500, 1.0, .08, 'triangle', .1); puff(900, 4200, 1.0, .2, 'bandpass', 3, .1); },
    back9() { tone(260, 120, .06, .4, 'square'); tone(94, 48, .2, .6); puff(900, 260, .12, .5, 'lowpass'); tone(1047, 1047, .2, .1, 'triangle', .08); },
    cabdoor9() { puff(500, 200, .09, .7, 'lowpass'); tone(120, 70, .1, .5); tone(1319, 1319, .1, .12, 'square', .14); tone(1319, 1319, .1, .12, 'square', .3); },
    cab9() { tone(70, 150, .5, .16, 'sawtooth'); tone(105, 230, .5, .1, 'sawtooth', .02); puff(300, 900, .5, .3, 'bandpass', 1); for (let i = 0; i < 9; i++) tone(rand(1500, 1900), 1300, .02, .08, 'square', i * .05); },
    brake9() { tone(2100, 1500, .3, .09, 'sawtooth'); tone(2600, 1900, .28, .05, 'square', .01); puff(3200, 1400, .3, .35, 'bandpass', 2.5); tone(100, 50, .16, .5, 'sine', .22); },
    honk9() { for (const f of [392, 494]) tone(f, f * .99, .13, .07, 'sawtooth'); },
    /* customs */
    xray9() { tone(180, 1500, .22, .1, 'sawtooth'); tone(2400, 2400, .06, .07, 'square', .02); tone(2400, 2400, .06, .07, 'square', .12); for (let i = 0; i < 6; i++) puff(rand(3000, 6000), 2600, .015, .3, 'highpass', 1, rand(0, .3)); },
    head9(n = 0) { const f = [330, 360, 300, 420][n % 4], b = 1 + n * .12, M = ['oo', 'eh', 'oo', 'ee'][n % 4]; if (n % 2 === 0) voice([[0, f], [.1, f * 1.3 * b], [.34, f * .92]], M, .2, 0, { size: 1.12, dep: .05 * b }); else { voice([[0, f], [.12, f * 1.2 * b]], 'eh', .2, 0, { size: 1.12 }); voice([[0, f * 1.1], [.12, f * 1.45 * b], [.3, f * .9]], 'ee', .2, .15, { size: 1.12, dep: .07 * b }); } if (n > 1) for (let i = 0; i < n * 2; i++) tone(rand(300, 1500), rand(200, 900), .03, .07, 'square', rand(0, .4)); },
    lid9() { puff(1800, 300, .2, .8, 'lowpass'); HIT.iron(.8); tone(60, 34, .3, .7); },
    /* Venereal Heights */
    plug9(on) { if (on) { wind(170, 60, .3, .22, 1); tone(160, 60, .12, .4); puff(500, 200, .1, .5, 'lowpass'); } else { tone(140, 620, .06, .4, 'triangle'); wind(90, 180, .35, .2, 1.3, .05); } },
    coin9() { tone(1976, 1976, .07, .14, 'square'); tone(2637, 2637, .3, .14, 'square', .08); for (let i = 0; i < 3; i++) tone(rand(3000, 4200), 2800, .05, .06, 'triangle', .2 + i * .07); },
    peep9() { S.shutter(0); [[0, 57], [.16, 60], [.24, 64], [.42, 63]].forEach(([t, m]) => { tone(hz(m), hz(m) * .99, .16, .13, 'sawtooth', .12 + t); tone(hz(m + 12), hz(m + 12), .14, .05, 'square', .12 + t); }); },
    chop9() { S.shutter(1); tone(110, 40, .2, .7, 'sine', .2); puff(4200, 2400, .06, .5, 'highpass', 1, .18); },
    rub9() { for (let i = 0; i < 14; i++) puff(420, 300, .03, .6 * Math.sin((i + 1) / 15 * Math.PI), 'bandpass', 1.2, i * .035); voice([[0, 250], [.12, 400], [.4, 330], [.55, 460]], ['oh', 'ee'], .16, .1, { size: .8, wob: 12, dep: .06 }); },
    /* the Shaft */
    dig9() { puff(rand(500, 900), 160, .16, .8, 'lowpass'); for (let i = 0; i < 4; i++) { puff(rand(700, 2000), 500, .035, .35, 'bandpass', 1.6, i * .03); tone(rand(130, 170), 110, .03, .16, 'sawtooth', i * .035); } },
    reactor9() { tone(46, 92, 2.6, .5, 'sine', 0, undefined, .2); tone(69, 138, 2.6, .16, 'sawtooth', 0, undefined, .5); puff(180, 2400, 2.2, .4, 'bandpass', .8); [48, 55, 60, 64, 67, 72, 76].forEach((m, i) => { tone(hz(m), hz(m), 2 - i * .1, .06, 'triangle', .25 + i * .11, undefined, .1); }); wind(58, 44, 1.4, .26, 1.2, .5); },
    light9(on) { tone(on ? 120 : 760, on ? 760 : 90, 1, .18, 'sine'); tone(on ? 180 : 1140, on ? 1140 : 134, 1, .07, 'triangle', .04); [0, .07, .14].forEach((w, i) => tone([660, 880, 1320][on ? i : 2 - i], [660, 880, 1320][on ? i : 2 - i], .16, .1, 'square', w)); puff(400, on ? 2600 : 300, .9, .14, 'bandpass', 1.4); },
    main9(on) { HIT.iron(.7); if (on) { puff(300, 1600, 1.4, .5, 'bandpass', .8, .08); wind(64, 92, 1, .24, 1, .15); } else puff(1400, 200, .6, .4, 'bandpass', .9); },
    slurp9(gas) { tone(160, 900, .4, .2, 'sine'); puff(400, 2600, .45, .6, 'bandpass', 1.4); if (gas) for (let i = 0; i < 6; i++) tone(rand(150, 260), rand(80, 120), .08, .26, 'sine', .3 + i * .1); else tone(300, 200, .2, .14, 'square', .45); },
    gauge9(q = 0) { const n = 3 + Math.round(q * 5); for (let i = 0; i < n; i++) tone(300 + i * 60 * (1 + q), 330 + i * 60 * (1 + q), .05, .1, 'square', i * .055); tone(70, 70 + q * 60, .7, .3, 'sine', .1); if (q > .6) { tone(1400, 2300, .6, .05, 'sine', .3); wind(130, 160, .3, .14, .6, .6); } },
    bigone9() { tone(60, 28, 2.6, .9, 'sine'); puff(700, 90, 2.4, .9, 'lowpass'); wind(120, 46, 2.3, .55, 1.6); wind(74, 38, 2.5, .4, 1.2, .08); puff(2400, 300, 1.8, .4, 'bandpass', .7, .05); [784, 988, 1319, 1568].forEach((f, i) => tone(f, f, .5, .06, 'triangle', 2.3 + i * .08)); },
    shred9() { for (let i = 0; i < 12; i++) { tone(rand(140, 260), rand(90, 160), .05, .24, 'sawtooth', i * .035); puff(rand(1500, 4200), 900, .04, .4, 'bandpass', 1.4, i * .035); } tone(1800, 200, .4, .1, 'square', .1); },
    /* the scenery */
    board9() { for (let i = 0; i < 22; i++) puff(rand(1800, 3400), 1500, .018, .5, 'bandpass', 4, i * .032 + rand(0, .01)); chirps([1047, 784], .08, 'triangle', .16); },
    moon9() { wind(150, 96, .7, .3, 1); S.say('rebound', 'yay'); },
    cage9() { for (let i = 0; i < 7; i++) HIT.metal(.3); for (let i = 0; i < 6; i++) tone(rand(900, 1500), rand(800, 1300), .08, .1, 'triangle', i * .07); voice([[0, 420], [.14, 620], [.4, 540]], ['oh', 'ah'], .14, .2, { size: .9, wob: 14, dep: .07 }); },
    toot9() { tone(48, 30, 1.6, .7); wind(90, 40, 1.5, .5, 1.5); puff(300, 80, 1.6, .7, 'lowpass'); }
  });

  /* ---------------- rooms ---------------- */
  Object.assign(BEDS, {
    rectall(L) { L('sine', 60, 0, .04); L('triangle', 120, 0, .014, { pulse: [.3, .4] }); L('lowpass', 620, .5, .06, { sway: [.07, 140] }); L('bandpass', 1500, 2, .02, { pulse: [.13, .8] }); },
    customs(L) { L('bandpass', 620, 1.4, .13, { sway: [.08, 260], pulse: [.07, .7] }); L('lowpass', 180, .8, .14, { pulse: [2.4, .25] }); },
    heights(L) { L('sawtooth', 119, 0, .005, { pulse: [7.3, .7] }); L('lowpass', 260, .7, .12); L('bandpass', 3400, .8, .03, { sway: [.1, 600], pulse: [.16, .9] }); },
    shaft(L) { L('sine', 41, 0, .1, { pulse: [.11, .6] }); L('triangle', 82, 0, .03, { pulse: [.17, .7] }); L('bandpass', 300, 2, .12, { sway: [.05, 90], pulse: [.08, .7] }); }
  });
  Object.assign(BITS, {
    rectall(n, a) { if (n % 4 === 0) { [784, 659, 523].forEach((f, i) => tone(f, f, .5, .045, 'sine', i * .26, a)); for (let i = 0; i < 6; i++) tone(rand(170, 240), rand(170, 240), .09, .02, 'sawtooth', 1 + i * .13, a); } else for (let i = 0; i < 5; i++) puff(rand(900, 1500), 700, .02, .14, 'bandpass', 3, i * .34, a); return rand(5, 10); },
    customs(n, a) { if (n % 3 === 0) { puff(500, 1300, 1.6, .12, 'bandpass', 1.2, 0, a); } else { for (let i = 0; i < 4; i++) puff(rand(300, 420), 220, .05, .3, 'lowpass', 1, i * .3, a); if (n % 3 === 1) tone(1480, 1480, .09, .03, 'square', .5, a); } return rand(4, 8); },
    heights(n, a) { if (n % 4 === 1) { voice([[0, 300], [.16, 420], [.5, 260]], ['oh', 'ah'], .035, 0, { size: .9 }); } else if (n % 4 === 3) { for (const w of [0, .3]) tone(330, 326, .2, .035, 'sawtooth', w, a); } else for (let i = 0; i < 4; i++) puff(rand(3000, 5000), 2600, .014, .22, 'highpass', 1, rand(0, .5), a); return rand(3, 8); },
    shaft(n, a) { if (n % 4 === 2) { tone(64, 40, 1.1, .2, 'sine', 0, a, .2); tone(90, 62, .8, .06, 'sawtooth', .1, a, .1); } else { const f = rand(1300, 1900); tone(f, f * .6, .05, .07, 'sine', 0, a); tone(f * .8, f * .5, .05, .03, 'sine', .18, a); } return rand(3, 8); }
  });
})();
