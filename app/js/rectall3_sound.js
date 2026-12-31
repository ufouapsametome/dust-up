/* Dust-Up: the sound of Total Rectall, levels 11 to 20 of every place. Made on the spot, like everything in rectall_sound.js. Nothing in here takes the place of a sound that was there before. */
(function () {
  'use strict';
  const K = window.Sound && window.Sound.kit; if (!K) return; const { tone, puff, voice, hz, rand, HIT, S, BREAK } = K;
  /* what the new robots sound like when they fall over, get up or laugh: like somebody we know */
  const as = { matron: 'fan', sarge: 'scrap', flasher: 'hover', thighs: 'wetvac' }; for (const n of ['out', 'down', 'laugh']) { const f = S[n]; S[n] = (k, ...a) => f(as[k] || k, ...a); }
  /* the kind of wind nobody admits to. f to f2 is where it starts and ends, len how long, v how loud, r how loose */
  const wind = (f, f2, len, v, r = 1, wait = 0) => { const n = Math.max(3, Math.round(len * 26)); for (let i = 0; i < n; i++) { const t = i / n, q = f + (f2 - f) * t + Math.sin(i * 1.7) * f * .09 * r, l = len / n * 1.35; tone(q * rand(.94, 1.06), q * rand(.8, .95), l, v * (.5 + .5 * Math.sin(Math.PI * Math.min(1, t * 1.15 + .12))) * rand(.7, 1.1), 'sawtooth', wait + t * len, undefined, .005); puff(q * 5, q * 3, l, v * .8, 'bandpass', 1.2, wait + t * len); } };
  /* a drum roll, or a snare rattling along with something heavy */
  const roll = (n, gap, v, wait = 0) => { for (let i = 0; i < n; i++) puff(rand(1700, 2300), 1300, .03, v * (.5 + .5 * i / n), 'bandpass', 1.6, wait + i * gap); };

  Object.assign(S, {
    /* the clinic */
    pink3() { tone(420, 110, .14, .34); puff(1200, 240, .12, .3, 'lowpass'); for (const [w, f] of [[.16, 300], [.3, 380]]) { tone(f, f * 2.6, .13, .26, 'sine', w); tone(f * 2.6, f * 2.1, .12, .1, 'triangle', w + .12); } tone(1568, 1568, .16, .07, 'triangle', .46); tone(2093, 2093, .22, .06, 'triangle', .54); },
    green3() { tone(420, 110, .14, .34); puff(1200, 240, .12, .3, 'lowpass'); for (let i = 0; i < 7; i++) tone(rand(120, 220), rand(240, 420), .07, .2, 'sine', .14 + i * .06); tone(110, 330, .7, .16, 'triangle', .3); puff(300, 1100, .7, .18, 'bandpass', 2, .3); },
    relief3(big) { wind(big ? 96 : 170, big ? 58 : 110, big ? .9 : .6, big ? .3 : .22, 1.5); puff(900, 240, .7, .3, 'lowpass', 1, .05); },
    jab3() { puff(5200, 3400, .03, .5, 'highpass'); tone(2600, 1500, .07, .12, 'triangle'); voice([[0, 420], [.05, 760], [.22, 600]], ['oh', 'ee'], .13, .05, { size: .9 }); for (let i = 0; i < 3; i++) tone(300 - i * 40, 200 - i * 30, .06, .16, 'sine', .22 + i * .07); },
    /* customs */
    shot3() { puff(5200, 700, .05, 1, 'highpass'); puff(1500, 120, .3, 1, 'lowpass'); tone(150, 36, .3, .9); tone(320, 60, .12, .4, 'sawtooth'); wind(130, 74, .22, .16, 1, .16); },
    ping3(n = 1) { const f = 1500 + Math.min(5, n) * 330; HIT.iron(.45); tone(f, f * 1.7, .06, .16, 'triangle'); tone(f * 1.7, f * .55, .4, .1, 'sine', .04); puff(f * 1.4, f * .6, .3, .16, 'bandpass', 6, .03); },
    spent3() { puff(900, 200, .09, .7, 'lowpass'); tone(140, 80, .08, .3); },
    hiss3() { puff(3200, 6200, .5, .5, 'highpass', 1); tone(900, 2300, .4, .05, 'sawtooth'); HIT.iron(.4); },
    launch3() { puff(500, 2600, .5, .8, 'bandpass', .9); wind(150, 210, .55, .24, 1.3); tone(90, 260, .4, .3, 'sawtooth'); },
    fizzle3() { wind(150, 60, .45, .16, 1.6); tone(500, 180, .3, .1, 'triangle', .1); },
    plate3() { HIT.iron(.7); puff(700, 1500, .22, .3, 'bandpass', 3); tone(330, 520, .2, .1, 'triangle', .04); HIT.metal(.5); },
    /* Venereal Heights */
    flash3() { puff(3200, 5200, .12, .5, 'bandpass', 2); tone(180, 520, .12, .22, 'triangle'); puff(7000, 2500, .09, 1, 'highpass', 1, .12); tone(2400, 700, .1, .24, 'square', .12); tone(5200, 9000, .7, .03, 'sine', .2); [784, 988, 1175].forEach((f, i) => tone(f, f, .3, .07, 'triangle', .14 + i * .035)); },
    stiff3(n = 1) { for (let i = 0; i < Math.min(6, n); i++) { tone(1900 + i * 260, 1880 + i * 260, .22, .08, 'sine', i * .05); puff(3600, 2600, .02, .25, 'bandpass', 5, i * .05); } },
    coat3() { puff(1500, 600, .12, .5, 'bandpass', 1.4); puff(900, 300, .1, .5, 'lowpass', 1, .09); tone(300, 160, .08, .14, 'triangle', .1); },
    coatup3() { puff(500, 240, .1, .8, 'lowpass'); tone(170, 110, .08, .3); },
    shatter3() { puff(4200, 1800, .08, .7, 'highpass'); for (let i = 0; i < 9; i++) { const f = rand(1700, 4600); tone(f, f * .97, rand(.08, .26), .08, 'sine', i * .018 * rand(.6, 1.6)); } for (let i = 0; i < 5; i++) puff(rand(2200, 5200), 1800, .03, .3, 'bandpass', 4, .08 + i * .05); },
    mirror3() { tone(2400, 900, .16, .07, 'sine', .05); tone(3300, 1300, .14, .04, 'triangle', .08); puff(5200, 2400, .16, .12, 'bandpass', 3, .05); },
    crash3() { if (BREAK.glass) BREAK.glass(); puff(6000, 1500, .3, .8, 'highpass'); for (let i = 0; i < 14; i++) tone(rand(1800, 5200), rand(1500, 4200), rand(.06, .3), .06, 'sine', .04 + i * .03 * rand(.5, 1.5)); },
    /* the Shaft */
    leap3() { tone(110, 420, .22, .5, 'triangle'); tone(220, 860, .2, .12, 'sine', .02); puff(300, 900, .16, .5, 'lowpass'); voice([[0, 260], [.1, 420], [.24, 380]], ['ah', 'oh'], .15, .02, { size: 1.2 }); },
    drop3() { tone(1500, 240, .55, .12, 'sine'); puff(1200, 300, .5, .16, 'bandpass', 2); },
    stomp3() { tone(82, 26, .55, .8); tone(160, 40, .2, .5, 'triangle'); puff(420, 70, .42, .8, 'lowpass'); puff(1400, 300, .12, .4, 'bandpass', 1); roll(5, .035, .22, .06); tone(300, 380, .3, .08, 'sine', .14); },
    rods3() { tone(55, 82, .8, .4, 'sawtooth', 0, undefined, .06); puff(200, 520, .8, .7, 'lowpass'); [48, 55, 63].forEach((m, i) => tone(hz(m), hz(m) * 1.01, .6, .08, 'triangle', .05 + i * .08)); roll(8, .09, .12, .05); },
    clunk3() { tone(90, 48, .16, .7); puff(700, 200, .1, .8, 'lowpass'); HIT.iron(.35); },
    cork3() { tone(180, 1100, .07, .7, 'triangle'); puff(900, 2600, .06, .8, 'bandpass', 1.6); tone(500, 2600, .6, .14, 'sine', .07); wind(210, 330, .3, .18, 1, .04); [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, f, .22, .06, 'triangle', .2 + i * .07)); }
  });
})();
