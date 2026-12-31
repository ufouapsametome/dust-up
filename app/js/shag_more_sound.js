/* Dust-Up, The Shag Lodge, levels 11 to 20 of every place: what the new things sound like. A cuckoo, a bear who snores, a kiss, a bed that takes quarters, a love tester, a record, somebody on a pole, a snowblower.
   Made out of the same few tones and puffs of noise as everything else (Sound.kit), so there are no sound files. It comes after shag_sound.js. */
(function () {
  'use strict';
  const K = window.Sound.kit, { tone, puff, voice, rand, S } = K, one = a => a[Math.random() * a.length | 0], rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };

  /* the new robots borrow a voice each, the way Humper and the others do */
  const as = { randy: 'sweeper', candy: 'mini', rod: 'upright', fanny: 'hover', blocker: 'max', blower: 'wetvac' }; for (const n of ['out', 'down', 'laugh', 'ouch', 'huh']) { const f = S[n]; if (f) S[n] = (k, ...a) => f(as[k] || k, ...a); }

  Object.assign(S, {
    /* the shutters, the bird, and the spring he sits on */
    cuckoo5() { puff(2200, 1200, .025, .5, 'bandpass', 3); puff(1700, 900, .025, .4, 'bandpass', 3, .05); for (const [f, t] of [[784, .06], [622, .26]]) { tone(f, f * .985, .15, .24, 'sine', t); tone(f * 2, f * 1.97, .1, .05, 'triangle', t); puff(f * 2, f * 1.8, .1, .1, 'bandpass', 6, t); } tone(180, 420, .1, .12, 'triangle', .02); tone(420, 260, .14, .08, 'triangle', .5); },
    peck5() { puff(1500, 420, .06, .9, 'bandpass', 1); tone(300, 90, .14, .5, 'triangle'); tone(130, 380, .12, .22, 'sine', .03); rep(3, i => tone(520 - i * 70, 470 - i * 70, .05, .08, 'triangle', .1 + i * .07)); },
    snore5(T) { const L = Math.min(2.6, (T || 3) * .8); puff(160, 420, L, .26, 'lowpass', 1); puff(700, 1500, L * .9, .08, 'bandpass', 2, .05); rep(L * 13 | 0, i => tone(rand(62, 74), 58, .045, .13, 'sawtooth', .1 + i / 13)); },
    phew5(T) { const L = Math.min(2.4, (T || 3) * .75); puff(900, 260, L, .26, 'lowpass', .8); puff(2600, 1200, L * .7, .05, 'bandpass', 3); tone(1250, 620, L * .7, .03, 'sine', .08); },
    gulp5() { tone(240, 120, .09, .5, 'sine'); tone(110, 300, .11, .4, 'sine', .1); puff(420, 200, .12, .5, 'lowpass', 1, .06); },
    cough5() { rep(2, i => { puff(820, 260, .16, .9, 'bandpass', .8, i * .17); tone(150, 72, .15, .42, 'sawtooth', i * .17); }); puff(500, 2200, .2, .5, 'bandpass', .8, .32); tone(120, 420, .16, .34, 'triangle', .32); },
    stuffed5() { voice([[0, 150], [.14, 120], [.34, 132], [.5, 96]], 'oo', .16, 0, { size: .7, wob: 7, dep: .05 }); puff(300, 140, .3, .5, 'lowpass'); },
    /* somebody has the vapors; a kiss; the two of them together; and somebody who blows a fuse */
    faint5() { tone(980, 260, .5, .16, 'sine'); tone(1470, 390, .5, .05, 'triangle'); puff(500, 160, .16, .6, 'lowpass', 1, .48); tone(140, 70, .14, .3, 'sine', .48); },
    round5() { puff(1500, 3000, .07, .6, 'bandpass', 4); puff(2600, 900, .03, .8, 'bandpass', 2, .07); [523, 659, 784, 1047].forEach((f, i) => { tone(f, f, .22, .1, 'triangle', .14 + i * .07); tone(f * 2, f * 2, .14, .03, 'sine', .14 + i * .07); }); },
    together5() { [880, 740, 587, 440].forEach((f, i) => { tone(f, f * .97, .16, .12, 'square', i * .09); tone(f * 1.26, f * 1.22, .16, .1, 'square', i * .09); }); puff(420, 120, .3, .7, 'lowpass', 1, .4); [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .3, .07, 'sine', .5 + i * .05)); },
    grief5() { [392, 370, 349].forEach((f, i) => { tone(f, f * .985, .2, .17, 'sawtooth', i * .24); tone(f / 2, f * .49, .2, .1, 'triangle', i * .24); }); tone(330, 208, .7, .18, 'sawtooth', .72); tone(165, 104, .7, .1, 'triangle', .72); },
    /* a quarter, and what one gets for it */
    quarter5() { tone(2300, 2280, .12, .18, 'triangle'); tone(3450, 3430, .08, .07); rep(3, i => { puff(2600, 1500, .02, .4, 'bandpass', 5, .1 + i * .07); tone(1500 - i * 260, 1440 - i * 260, .05, .09, 'triangle', .1 + i * .07); }); tone(170, 90, .1, .4, 'square', .32); puff(900, 300, .06, .6, 'bandpass', 1, .32); [1319, 1760].forEach((f, i) => tone(f, f, .3, .08, 'triangle', .4 + i * .08)); },
    buzzon5(T) { const L = Math.min(6, T || 4); rep(L * 9 | 0, i => { const v = i < 3 ? .1 : .17, w = i / 9; tone(66 + i % 2 * 9, 60, .085, v, 'sawtooth', w); puff(240, 170, .07, v * 1.5, 'lowpass', 1, w); if (i % 2) tone(rand(900, 1300), 800, .02, .025, 'triangle', w); }); },
    buzzoff5() { rep(5, i => { tone(64 - i * 6, 52 - i * 5, .09, .15 - i * .02, 'sawtooth', i * (.11 + i * .02)); }); puff(400, 160, .2, .4, 'lowpass', 1, .5); tone(520, 300, .2, .06, 'sine', .55); },
    /* the love tester makes up its mind */
    test5(n) { puff(420, 130, .1, .9, 'lowpass'); tone(170, 80, .12, .5); const L = .2 + .22 * (n || 1); rep(L * 22 | 0, i => tone(300 + i * 62, 330 + i * 62, .04, .09, 'square', .06 + i / 22)); },
    verdict5(n) { if (n === 1) { tone(392, 370, .16, .16, 'square'); tone(294, 220, .4, .16, 'square', .17); } else if (n === 2) rep(2, i => { tone(1175, 1170, .5, .16, 'triangle', i * .16); tone(2350, 2340, .3, .05, 'sine', i * .16); }); else { rep(7, i => { tone(1568, 1560, .16, .14, 'triangle', i * .085); tone(3136, 3120, .1, .05, 'sine', i * .085); }); tone(620, 980, .3, .08, 'square', .1); tone(980, 620, .3, .08, 'square', .4); } },
    mirror5() { tone(1900, 2700, .07, .07, 'sawtooth'); puff(3800, 2600, .03, .5, 'bandpass', 5); [1760, 2637].forEach((f, i) => tone(f, f * .998, .5, .09, 'sine', .03 + i * .04)); tone(230, 200, .05, .2, 'square', .08); },
    rpm5(at) { puff(1900, 900, .02, .8, 'bandpass', 4); tone(320, 210, .04, .3, 'square'); const f = [150, 220, 380][at || 0]; tone(f * .6, f, .4, .13, 'sawtooth', .05); puff(900, 1700, .3, .16, 'bandpass', 2, .05); },
    groove5(at) { const up = 700 + 500 * (at || 0); puff(up, up * 2.6, .07, .8, 'bandpass', 3); puff(up * 2.4, up * .7, .09, .8, 'bandpass', 3, .08); tone(170 + 60 * (at || 0), 320 + 180 * (at || 0), .16, .22, 'triangle', .02); },
    /* the one on the pole */
    spot5() { tone(1500, 2300, .06, .06, 'sawtooth'); puff(3000, 4600, .16, .16, 'bandpass', 4, .02); tone(300, 440, .08, .1, 'square', .12); },
    blocked5() { puff(460, 140, .16, .9, 'lowpass'); tone(150, 84, .14, .4); tone(220, 196, .1, .16, 'square', .16); tone(174, 150, .22, .16, 'square', .28); },
    /* in at the front, out at the top, or neither */
    slurp5() { puff(300, 2600, .22, .8, 'bandpass', 2); tone(180, 760, .2, .22, 'sine'); puff(700, 240, .14, .6, 'lowpass', 1, .22); tone(120, 90, .14, .3, 'sine', .24); },
    blown5() { puff(260, 1500, .1, .9, 'bandpass', .8); puff(1800, 400, .34, .8, 'bandpass', .7, .06); tone(96, 210, .14, .5, 'triangle'); tone(210, 90, .3, .2, 'triangle', .12); },
    choke5() { rep(6, i => { tone(rand(90, 120), 52, .07, .42, 'sawtooth', i * .1); puff(rand(500, 900), 200, .07, .7, 'bandpass', .8, i * .1); }); puff(1400, 260, .5, .5, 'lowpass', 1, .6); tone(240, 60, .6, .2, 'square', .6); }
  });
})();
