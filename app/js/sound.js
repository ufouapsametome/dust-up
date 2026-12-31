/* Dust-Up: every knock, crash and voice is made on the spot. Only the soundtrack is recorded: see js/music and tools/music. */
(function () {
  'use strict';
  let ac = null, out, hall, fx, mus, air, hiss, timer = 0, song = null, want = null, room = null, wantRoom = null, bed = [];
  const on = { music: 1, sfx: 1 };                                       // 0 is off, 1 is full
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const rand = (a, b) => a + Math.random() * (b - a);
  const MUS = 0.44, DUCK = 0.15, AIR = 0.42;

  function start() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { ac = new C({ latencyHint: 'interactive' }); } catch (e) { return; }
    const squash = ac.createDynamicsCompressor(); squash.threshold.value = -14; squash.ratio.value = 5; squash.connect(ac.destination);
    out = ac.createGain(); out.gain.value = 0.9; out.connect(squash);
    hall = ac.createGain(); hall.connect(out);                              // everything the game itself plays goes through here, so that hush() can silence it all while a pin-up girl is on
    fx = ac.createGain(); fx.gain.value = on.sfx; fx.connect(hall);
    mus = ac.createGain(); mus.gain.value = on.music * MUS; mus.connect(hall);
    air = ac.createGain(); air.gain.value = on.sfx * AIR; air.connect(hall);
    const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; hiss = b;
    ac.resume().catch(() => {});
    tick(); if (want) play(want); if (wantRoom) ambience(wantRoom);
  }

  /* one note that slides from f to f2 and fades */
  function tone(f, f2, len, v, type = 'sine', wait = 0, bus = fx, attack = 0.004) {
    if (!ac) return; const t = ac.currentTime + wait, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(20, f), t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + len);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + attack + 0.03);
  }
  /* a puff of filtered noise */
  function puff(f, f2, len, v, type = 'bandpass', q = 1, wait = 0, bus = fx) {
    if (!ac) return; const t = ac.currentTime + wait, s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = hiss; k.type = type; k.Q.value = q; k.frequency.setValueAtTime(f, t); if (f2 !== f) k.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(k); k.connect(g); g.connect(bus); s.start(t, Math.random() * 1.4, len + 0.05);
  }
  /* a small creature's voice: a reedy buzz through two "mouth" filters. path = [[seconds, pitch], ...] */
  const MOUTH = { ee: [460, 3100], eh: [820, 2700], ah: [1250, 1950], oh: [760, 1300], oo: [520, 1050] };
  function voice(path, mouth, v, wait = 0, o = {}) {
    if (!ac) return; const t = ac.currentTime + wait, end = path[path.length - 1][0], a = ac.createOscillator(), g = ac.createGain(), k = o.size || 1;
    a.type = o.type || 'sawtooth'; a.frequency.setValueAtTime(path[0][1], t); for (const [s, f] of path.slice(1)) a.frequency.linearRampToValueAtTime(f, t + s);
    const wob = ac.createOscillator(), wg = ac.createGain(); wob.frequency.value = o.wob || 9; wg.gain.value = path[0][1] * (o.dep === undefined ? .025 : o.dep); wob.connect(wg); wg.connect(a.frequency); wob.start(t); wob.stop(t + end + .05);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .018); g.gain.setValueAtTime(v, t + Math.max(.02, end - .07)); g.gain.exponentialRampToValueAtTime(0.0001, t + end + .02);
    const [m1, m2] = [].concat(mouth); [0, 1].forEach(i => { const q = ac.createBiquadFilter(), l = ac.createGain(); q.type = 'bandpass'; q.Q.value = 5; q.frequency.setValueAtTime(MOUTH[m1][i] * k, t); if (m2) q.frequency.linearRampToValueAtTime(MOUTH[m2][i] * k, t + end); l.gain.value = i ? .7 : 1.5; a.connect(q); q.connect(l); l.connect(g); });
    g.connect(fx); a.start(t); a.stop(t + end + .06);
  }

  const HIT = {
    wood: v => { puff(900, 600, .06, v * .9, 'bandpass', 2.2); tone(rand(180, 230), 130, .09, v * .8); },
    card: v => { puff(680, 300, .09, v * 1.7, 'lowpass'); puff(1500, 900, .03, v * .4); },
    paper: v => { puff(300, 160, .1, v, 'lowpass'); tone(95, 70, .08, v * .7); },
    wax: v => { puff(760, 500, .05, v * .7, 'bandpass', 3); tone(260, 210, .05, v * .5, 'triangle'); },
    glass: v => { tone(rand(2300, 3000), 2200, .13, v * .3); tone(rand(3600, 4400), 3500, .09, v * .2); },
    sugar: v => { puff(3600, 2600, .05, v * .5, 'highpass'); },
    plastic: v => { puff(1800, 1400, .035, v * .7, 'bandpass', 5); tone(rand(480, 580), 430, .04, v * .4, 'triangle'); },
    ceramic: v => { const f = rand(1050, 1300); tone(f, f * .98, .12, v * .42, 'triangle'); tone(f * 2.31, f * 2.3, .07, v * .22); puff(2100, 1500, .03, v * .6, 'bandpass', 3); tone(170, 120, .06, v * .5); },
    metal: v => { const f = rand(560, 700); tone(f, f, .34, v * .3, 'triangle'); tone(f * 1.58, f * 1.58, .26, v * .2); tone(f * 2.71, f * 2.71, .18, v * .13); puff(2600, 2600, .02, v * .4); },
    soap: v => { puff(620, 380, .05, v * .7, 'lowpass'); tone(rand(300, 360), 420, .05, v * .35); },
    rubber: v => { tone(150, 330, .13, v * .7); },
    foam: v => { puff(320, 180, .1, v * .7, 'lowpass'); tone(130, 240, .1, v * .3); },
    cake: v => { puff(420, 180, .1, v * 1.7, 'lowpass'); puff(1300, 700, .05, v * .5); },
    seed: v => { puff(1500, 1100, .03, v * .5, 'bandpass', 4); },
    rock: v => { puff(260, 140, .12, v * 1.2, 'lowpass'); tone(120, 80, .1, v * .6); },
    can: v => { const f = rand(380, 520); tone(f, f * .97, .2, v * .3, 'triangle'); tone(f * 1.87, f * 1.8, .13, v * .2); puff(1700, 1200, .03, v * .5, 'bandpass', 3); },
    vinyl: v => { puff(1300, 900, .05, v * .6, 'bandpass', 3); tone(rand(330, 390), 300, .06, v * .35, 'triangle'); },
    scrap: v => { const f = rand(900, 1500); tone(f, f, .16, v * .24, 'triangle'); tone(f * 1.41, f * 1.41, .1, v * .16); },
    bowl: v => { tone(105, 62, .16, v * 1.1); puff(500, 200, .06, v * .7, 'lowpass'); tone(640, 600, .05, v * .2, 'triangle'); },
    bot: v => { tone(210, 160, .05, v * .3, 'square'); puff(1300, 900, .04, v * .6, 'bandpass', 2); },
    fluff: v => { puff(380, 200, .09, v * .6, 'lowpass'); },
    floor: v => { puff(240, 120, .1, v * .9, 'lowpass'); tone(88, 60, .1, v * .7); }
  };
  const BREAK = {
    wood: () => { for (let i = 0; i < 4; i++) puff(rand(700, 1700), 500, .05, .5, 'bandpass', 1.6, i * .022 * rand(.6, 1.5)); tone(190, 90, .14, .3, 'triangle'); },
    card: () => { puff(1500, 500, .16, .4, 'bandpass', .8); puff(400, 200, .12, .4, 'lowpass'); for (let i = 0; i < 3; i++) puff(rand(900, 2200), 700, .04, .22, 'bandpass', 2, .05 + i * .04); },
    paper: () => { puff(1100, 300, .22, .45, 'bandpass', .7); tone(110, 70, .12, .3); },
    wax: () => { puff(1200, 600, .06, .5, 'bandpass', 2); puff(900, 500, .05, .4, 'bandpass', 2, .03); },
    glass: () => { puff(4200, 2800, .2, .32, 'highpass'); for (let i = 0; i < 6; i++) tone(rand(1900, 5200), rand(1800, 4800), rand(.08, .3), .075, 'sine', i * .024 * rand(.5, 1.6)); },
    sugar: () => { for (let i = 0; i < 3; i++) puff(rand(2600, 4600), 2200, .07, .28, 'highpass', 1, i * .03); },
    plastic: () => { puff(1900, 900, .08, .6, 'bandpass', 2); tone(520, 240, .1, .25, 'triangle'); },
    ceramic: () => { puff(2400, 1200, .12, .5, 'bandpass', .9); for (let i = 0; i < 5; i++) { const f = rand(800, 2300); tone(f, f * .96, rand(.05, .14), .13, 'triangle', i * .03 * rand(.5, 1.5)); } tone(150, 80, .12, .35); },
    metal: () => { HIT.metal(1.2); puff(1800, 600, .25, .4); },
    soap: () => { puff(900, 300, .12, .4, 'lowpass'); for (let i = 0; i < 4; i++) tone(rand(500, 900), rand(1100, 1700), .05, .07, 'sine', i * .035); },
    cake: () => { puff(500, 130, .16, .6, 'lowpass'); tone(150, 60, .12, .25); },
    rock: () => { puff(700, 160, .24, .7, 'lowpass'); for (let i = 0; i < 3; i++) puff(rand(300, 700), 200, .06, .4, 'lowpass', 1, i * .05); }, can: () => { HIT.can(1.1); HIT.can(.7); puff(2200, 800, .16, .4); }, vinyl: () => { for (let i = 0; i < 4; i++) puff(rand(1200, 2600), 900, .04, .45, 'bandpass', 2.4, i * .025); tone(420, 180, .12, .22, 'triangle'); }, scrap: () => HIT.scrap(1), bowl: () => HIT.bowl(1.2), rubber: () => { tone(280, 70, .3, .4); }, foam: () => { puff(700, 200, .25, .5, 'lowpass'); }, seed: () => {}
  };

  /* each bunny's own register */
  const PITCH = { fluff: 640, clod: 250, achoo: 540, zip: 860, shimmer: 740, tacky: 460, pocket: 390, glint: 1000, pom: 128, tuft: 900 }, SIZE = { fluff: 1, clod: .62, achoo: .95, zip: 1.2, shimmer: 1.1, tacky: .84, pocket: 1.3, pom: .46 };
  const S = {
    stretch(p) { tone(100 + p * 190, 118 + p * 210, .05, .07, 'triangle'); puff(500 + p * 600, 500, .03, .05, 'bandpass', 6); },
    launch(k, p) { tone(330 * (.7 + p * .4), 82, .28, .3, 'triangle'); puff(500, 2000, .3, .16 + p * .14, 'bandpass', 1.1); S.say(k, 'whee'); },
    /* what bunnies say: whee, hup, oof, hm, yay, eep, zzz */
    say(k, what) {
      const f = PITCH[k] || 600, z = { size: SIZE[k] || 1 };
      if (what === 'whee') voice([[0, f * .8], [.09, f * 1.25], [.34, f * 1.5], [.46, f * 1.2]], ['eh', 'ee'], .14, .04, z);
      else if (what === 'hup') voice([[0, f * 1.05], [.07, f * 1.45], [.12, f * 1.3]], 'ah', .2, 0, z);
      else if (what === 'oof') voice([[0, f * 1.05], [.05, f * .95], [.2, f * .58]], ['oh', 'oo'], .15, 0, z);
      else if (what === 'hm') { voice([[0, f * .95], [.09, f * 1.12]], 'oo', .08, 0, z); voice([[0, f * 1.18], [.12, f * 1.34]], 'ee', .08, .12, z); }
      else if (what === 'yay') voice([[0, f], [.1, f * 1.5], [.3, f * 1.62], [.46, f * 1.3]], ['ah', 'eh'], .12, Math.random() * .16, { ...z, wob: 14, dep: .05 });
      else if (what === 'eep') voice([[0, f * 1.35], [.05, f * 1.9], [.16, f * 1.75]], 'ee', .12, 0, z);
      else if (what === 'zzz') voice([[0, f * .5], [.5, f * .62], [.95, f * .42]], ['oo', 'oh'], .13, 0, { ...z, wob: 22, dep: .06 });
    },
    hit(mat, J) { (HIT[mat] || HIT.wood)(Math.min(.55, .06 + J * .032)); },
    smash(mat) { (BREAK[mat] || BREAK.wood)(); },
    /* a chain climbs a scale, one step for every thing that goes */
    chain(n) { const st = [0, 2, 4, 7, 9][n % 5] + 12 * Math.floor(n / 5), f = hz(Math.min(108, 65 + st)); tone(f, f * 1.003, .2, .11, 'triangle'); tone(f * 2, f * 2, .12, .045, 'sine', .01); },
    ouch() { tone(620, 480, .06, .12, 'square'); tone(420, 300, .08, .12, 'square', .07); },
    /* a robot running down */
    out(k) { const b = k === 'mini' ? 1.35 : k === 'fan' ? 1.15 : k === 'max' ? .72 : k === 'upright' ? .5 : k === 'wetvac' ? .42 : k === 'bigvac' ? .3 : k === 'hover' ? 1.5 : k === 'scrap' ? .8 : 1; [880, 740, 587, 440, 330, 220].forEach((f, i) => tone(f * b, f * b * (.92 - i * .02), .07 + i * .012, .12, 'square', i * (.075 + i * .008))); for (let i = 0; i < 4; i++) puff(rand(3200, 5600), 2400, .03, .16, 'highpass', 1, .1 + i * .13 * rand(.6, 1.4)); if (b < .6) { tone(130, 28, 1.3, .42, 'sawtooth', .3); puff(500, 90, 1.2, .5, 'lowpass', 1, .3); } },
    down(k) { const big = k === 'upright' || k === 'wetvac' || k === 'bigvac'; puff(big ? 700 : 1100, 160, big ? .6 : .26, big ? .6 : .34, 'lowpass'); tone(big ? 160 : 420, big ? 40 : 140, big ? .5 : .12, .26, 'triangle'); tone(1480, 1480, .05, .05, 'square', .06); },
    revive() { [330, 494, 659, 988].forEach((f, i) => tone(f, f * 1.02, .07, .12, 'square', i * .07)); puff(3000, 5200, .25, .16, 'highpass'); },
    laugh(k) { const b = k === 'mini' ? 1.3 : k === 'max' ? .7 : k === 'upright' || k === 'wetvac' ? .5 : k === 'bigvac' ? .34 : k === 'hover' ? 1.45 : 1; for (let i = 0; i < 5; i++) { const f = (620 - i * 38 + (i % 2) * 90) * b; tone(f, f * .86, .06, .15, 'square', i * .105, fx, .008); } },
    huh() { tone(520, 700, .07, .11, 'square'); tone(700, 930, .08, .11, 'square', .09); },
    pop() { tone(950, 260, .05, .3, 'triangle'); puff(2200, 700, .07, .5); tone(1250, 380, .04, .2, 'triangle', .05); },
    hop() { tone(300, 940, .17, .22); tone(600, 1880, .13, .06); S.say('fluff', 'hup'); },
    slam() { tone(1500, 210, .34, .13); S.say('clod', 'hup'); },
    thud() { tone(92, 34, .36, .75); puff(420, 90, .24, .6, 'lowpass'); },
    sneeze() { voice([[0, 420], [.1, 620], [.17, 700]], ['ah', 'eh'], .2); puff(820, 1250, .16, .13, 'bandpass', 5); puff(2500, 700, .42, .75, 'bandpass', .8, .17); voice([[0, 980], [.08, 700], [.24, 380]], ['oo', 'oh'], .24, .17); },
    zap() { for (let i = 0; i < 7; i++) tone(rand(300, 1900), rand(120, 700), .05, .12, 'sawtooth', i * .035); puff(5200, 2600, .3, .28, 'highpass'); S.say('zip', 'hup'); },
    scatter() { [1319, 1568, 1976, 2349, 2637].forEach((f, i) => tone(f, f, .3, .1, 'sine', i * .032)); },
    stick() { puff(700, 260, .09, .5, 'lowpass'); tone(210, 90, .1, .34, 'sine'); tone(90, 260, .12, .2, 'sine', .07); },
    yank(hard) { tone(120, 640, .3, .24, 'sawtooth'); tone(180, 900, .26, .14, 'triangle', .02); S.say('tacky', 'hup'); if (hard) { tone(500, 90, .16, .4, 'triangle', .24); puff(1200, 300, .14, .4, 'lowpass', 1, .24); } },
    bubble() { tone(420, 980, .035, .1); puff(3000, 1800, .03, .14, 'highpass'); },
    sock() { [784, 988, 1175, 1568, 1976].forEach((f, i) => { tone(f, f, .34, .12, 'triangle', i * .075); tone(f * 2, f * 2, .2, .035, 'sine', i * .075); }); },
    medal() { [659, 988, 1319].forEach((f, i) => { tone(f, f, .3, .14, 'triangle', i * .09); tone(f * 1.5, f * 1.5, .22, .05, 'sine', i * .09); }); },
    poof() { puff(1000, 200, .2, .2, 'lowpass'); },
    load(k) { tone(430, 640, .08, .1, 'triangle'); if (k) S.say(k, 'hm'); },
    clear() { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .32, .12, 'triangle', .1 + i * .07)); },
    tuft(i) { const f = [587, 740, 988][i]; tone(f, f * 1.01, .3, .2, 'triangle'); tone(f * 2, f * 2, .2, .07); puff(1400, 400, .14, .2, 'lowpass'); },
    toot() { for (const w of [0, .22]) for (const f of [622, 784, 932]) tone(f, f * .985, w ? .34 : .12, .045, 'triangle', w, fx, .02); },
    chuff() { puff(1500, 700, .08, .2, 'bandpass', 1); },
    thump() { tone(110, 40, .2, .6); puff(380, 100, .16, .5, 'lowpass'); }, rip() { for (let i = 0; i < 6; i++) puff(rand(1200, 3000), 900, .05, .3, 'bandpass', 1.4, i * .035); },
    boot() { [392, 523, 659, 784].forEach((f, i) => tone(f, f, .09, .09, 'square', i * .09)); }, roll() { puff(300, 240, .7, .2, 'lowpass'); tone(130, 150, .7, .05, 'sawtooth', 0, fx, .1); },
    purr() { for (let i = 0; i < 60; i++) { const v = Math.sin((i + 1) / 61 * Math.PI); puff(340, 260, .032, 1.1 * v, 'bandpass', 1.1, i * .045); puff(150, 110, .034, .9 * v, 'lowpass', 1, i * .045); } }, mew() { voice([[0, 520], [.12, 760], [.3, 700], [.46, 470]], ['ee', 'ah'], .16, 0, { size: .8, type: 'sawtooth', dep: .02 }); },
    page() { puff(2600, 900, .16, .16, 'bandpass', .8); },
    /* how it went: a horn section's flourish for a win, one for each campaign (c is which), and something droopy for a loss */
    win(c) { sting(WINS[c] || 'win', S.won); }, lose() { sting('lose', S.lost); },
    won() { [[0, 72], [.14, 69], [.28, 72], [.42, 74], [.6, 72], [.78, 77], [.92, 81], [1.08, 84]].forEach(([t, m]) => { tone(hz(m), hz(m), t > 1 ? .6 : .3, .17, 'triangle', t); tone(hz(m - 12), hz(m - 12), .28, .08, 'sine', t); }); [[0, 53], [.28, 57], [.6, 55], [.78, 53], [1.08, 53]].forEach(([t, m]) => tone(hz(m), hz(m), .3, .2, 'triangle', t)); },
    lost() { [[0, 72], [.2, 69], [.42, 71], [.66, 68], [.94, 65]].forEach(([t, m], i) => { tone(hz(m - 12), hz(m - 12) * (i === 4 ? .94 : .985), i === 4 ? .6 : .3, .17, 'triangle', t); }); },
    ui() { tone(520, 760, .05, .12, 'triangle'); },
    /* ---- the far side, and small surprises ---- */
    sniff() { voice([[0, 520], [.07, 780]], 'ee', .1); puff(2300, 900, .2, .4, 'bandpass', .9, .06); voice([[0, 860], [.14, 420]], ['oo', 'oh'], .13, .06); },
    float() { tone(110, 720, 1.3, .2, 'sine'); tone(166, 1080, 1.3, .08, 'triangle', .05); puff(300, 2600, 1.2, .16, 'bandpass', 1.4); tone(90, 60, .12, .5, 'square'); },
    fall() { tone(900, 70, .5, .22, 'sawtooth'); puff(1800, 200, .5, .3, 'bandpass', 1); tone(70, 34, .5, .8, 'sine', .42); },
    leak() { BREAK.glass(); puff(900, 5200, 2.3, .55, 'bandpass', .7, .05); puff(400, 260, 2.4, .5, 'lowpass', 1, .05); tone(210, 900, 2.1, .06, 'sawtooth', .1, fx, .3); },
    warp(k) { tone(240, 1500, .16, .2, 'sine'); puff(500, 2400, .16, .3, 'bandpass', 2.5); tone(1500, 380, .2, .18, 'sine', .15); puff(2200, 500, .14, .26, 'lowpass', 1, .16); if (k) S.say(k, 'eep'); },
    gulp(bad) { tone(520, 90, .24, .4, 'sine'); puff(1600, 200, .24, .4, 'lowpass'); tone(80, 120, .1, .5, 'sine', .22); if (bad) { tone(300, 120, .5, .12, 'sawtooth', .34); for (let i = 0; i < 5; i++) puff(rand(200, 700), 160, .06, .5, 'lowpass', 1, .36 + i * .08); } },
    glug(big) { tone(big ? 300 : 420, 70, .3, .38, 'sine'); puff(900, 140, .26, .36, 'lowpass'); for (let i = 0; i < (big ? 4 : 2); i++) tone(rand(160, 260), rand(70, 110), .08, .26, 'sine', .12 + i * .09); },
    plug() { tone(240, 1100, .07, .5, 'triangle'); puff(2600, 500, .09, .6); tone(110, 60, .3, .5, 'sine', .05); puff(300, 1500, 1.9, .42, 'bandpass', .8, .12); for (let i = 0; i < 9; i++) tone(rand(120, 260), rand(60, 120), .11, .24, 'sine', .3 + i * .16); },
    spit() { puff(400, 2600, .16, .7, 'bandpass', .8); tone(120, 620, .14, .4, 'triangle'); },
    pull() { tone(900, 90, 1.0, .18, 'sine'); tone(1340, 130, 1.0, .06, 'triangle'); puff(3000, 260, 1.0, .3, 'bandpass', 2); S.say('pocket', 'hup'); },
    letgo() { tone(90, 300, .14, .4, 'sine'); puff(600, 1800, .14, .3, 'bandpass', 1); },
    swing() { puff(300, 1700, .32, .42, 'bandpass', 1.2); tone(140, 420, .3, .16, 'triangle'); },
    creak() { for (let i = 0; i < 4; i++) tone(rand(300, 380) + i * 24, 340 + i * 30, .05, .07, 'sawtooth', i * .09); },
    jolt() { for (let i = 0; i < 3; i++) tone(rand(600, 1900), rand(200, 600), .04, .14, 'sawtooth', i * .03); puff(5000, 2800, .12, .2, 'highpass'); },
    clang() { const f = rand(420, 560); tone(f, f * .99, .3, .22, 'triangle'); tone(f * 2.41, f * 2.4, .2, .12); puff(2600, 1500, .03, .4); },
    strip() { for (let i = 0; i < 6; i++) { const f = rand(700, 2100); tone(f, f * .98, .16, .13, 'triangle', i * .05); } puff(2000, 700, .2, .4); },
    cheer(k) { S.say(k, 'yay'); }, secret() { [523, 622, 784, 932, 1245, 1568].forEach((f, i) => { tone(f, f, .3, .13, 'triangle', i * .07); tone(f * 2.01, f * 2, .2, .04, 'sine', i * .07 + .02); }); },
    paw() { puff(900, 2600, .12, .5, 'bandpass', 1); S.mew(); }, ding() { tone(1568, 1568, .9, .16, 'sine'); tone(3140, 3136, .5, .05, 'sine'); }, click() { puff(2600, 1800, .02, .5, 'bandpass', 4); tone(240, 160, .05, .3, 'square'); },
    fanfare() { [[0, 60], [.12, 64], [.24, 67], [.36, 72], [.6, 67], [.72, 72], [.96, 76]].forEach(([t, m]) => { tone(hz(m), hz(m), .26, .14, 'square', t); tone(hz(m + 12), hz(m + 12), .2, .06, 'triangle', t); }); },
    buy() { [784, 1047, 1319].forEach((f, i) => tone(f, f, .14, .15, 'triangle', i * .06)); puff(5200, 4200, .1, .16, 'highpass', 1, .12); }, no() { tone(220, 180, .1, .16, 'square'); tone(180, 150, .14, .16, 'square', .11); },
    snore() { voice([[0, 190], [.5, 240], [.9, 160]], ['oh', 'oo'], .1, 0, { wob: 24, dep: .08 }); voice([[0, 620], [.4, 520]], 'oo', .05, 1.0); }, twinkle() { for (let i = 0; i < 5; i++) { const f = hz(84 + [0, 4, 7, 11, 14][i]); tone(f, f, .3, .06, 'sine', i * .09); } },
    /* the rewards: he is on his way, he has landed, he has gone everywhere at once, the lights go, a star finds its place */
    pomcall() { tone(1400, 90, .62, .16, 'sine'); tone(1900, 120, .62, .05, 'triangle', .02); puff(3200, 300, .6, .2, 'bandpass', 1.6); },
    grand() { tone(74, 34, .7, .62); puff(320, 60, .5, .7, 'lowpass'); puff(900, 200, .24, .3, 'lowpass', 1, .02); [[43, 0], [50, .05], [55, .1], [59, .15], [62, .2], [67, .25]].forEach(([m, t]) => { tone(hz(m), hz(m), .95, .075, 'sawtooth', .1 + t, fx, .03); tone(hz(m + 12), hz(m + 12), .8, .05, 'triangle', .1 + t, fx, .03); }); S.say('pom', 'hm'); },
    burst() { tone(190, 38, .42, .6); puff(1400, 120, .4, .7, 'lowpass'); for (let i = 0; i < 16; i++) { const f = rand(380, 1500); tone(f, f * 1.7, .06, .07, 'sine', .05 + i * .026); puff(rand(400, 900), 260, .05, .16, 'lowpass', 1, .05 + i * .03); } [784, 988, 1175, 1568].forEach((f, i) => tone(f, f, .5, .07, 'triangle', .1 + i * .06)); },
    roll1() { puff(rand(260, 520), 180, .1, .85, 'lowpass'); tone(rand(300, 520), rand(420, 760), .07, .13, 'sine'); }, swell() { tone(80, 420, 1.5, .2, 'sawtooth', 0, fx, .8); tone(120, 640, 1.5, .1, 'triangle', 0, fx, .8); puff(200, 1800, 1.5, .3, 'bandpass', 1.4); },
    tick() { tone(rand(1700, 2300), 1500, .045, .18, 'triangle'); puff(2600, 1800, .025, .32, 'bandpass', 4); }, lights() { puff(2400, 1200, .03, .6, 'bandpass', 3); tone(190, 120, .04, .3, 'square'); tone(300, 36, .9, .2, 'triangle', .05); tone(2100, 700, .5, .05, 'sine', .05); },
    glow() { [62, 69, 74, 78, 81, 86].forEach((m, i) => { tone(hz(m), hz(m), 1.7 - i * .12, .055, 'sine', i * .11, fx, .12); tone(hz(m + 12) * 1.003, hz(m + 12), 1.2, .02, 'triangle', i * .11 + .05, fx, .1); }); }, rise() { tone(rand(620, 760), rand(1700, 2300), .4, .06, 'sine'); puff(2600, 5200, .3, .06, 'highpass'); },
    chart(i) { const m = [60, 64, 67, 71, 74, 78, 81][(i || 0) % 7]; tone(hz(m + 12), hz(m + 12), .9, .09, 'triangle'); tone(hz(m + 24), hz(m + 24), .7, .035, 'sine', .04); },
    tuning() { tone(440, 440, 1.6, .16, 'sine', 0, fx, .002); tone(1320, 1318, .7, .04, 'sine'); }
  };

  /* ---------- the soundtrack ----------
     One recording for every place, one for each campaign's map and the theme song, composed and played by tools/music and kept in js/music as a script each, because a page inside an Android app cannot read its own files any other way.
     A recording is exactly one turn of its loop, with a quarter of a second more at either end, so the seam falls in the middle of something that sounds the same on both sides.
     A tune is about three minutes long and a level is not, so a tune that comes back picks up at the bar where it was left, not at the top. Over a few levels the whole of it gets heard, the breaks and solos too. */
  const PRE = .25, RATE = 48000, ROOM = 300, shelf = new Map(), waiting = {}, long = {}, left = {}; let deck = null;
  const WINS = ['win', 'win_far', 'win_tide', 'win_tv', 'win_yard', 'win_fridge', 'win_mars'], short = k => k === 'lose' || k.startsWith('win'); { const P = window.Levels && window.Levels.WORLDS.find(w => w.key === 'skyline'); if (P) { while (WINS.length < P.camp) WINS.push('win'); WINS[P.camp] = 'win_mail'; } } if (window.Sim && window.Sim.LODGE) WINS[window.Sim.LODGE.camp] = 'win_lodge';      // the stings: three seconds each, all kept ready
  function tape(name, len, data, bar) { const w = waiting[name]; if (!w) return; delete waiting[name]; const s = atob(data), n = s.length, d = new Uint8Array(n); for (let i = 0; i < n; i++) d[i] = s.charCodeAt(i); ac.decodeAudioData(d.buffer, b => { b.turn = len / RATE; b.bar = bar || 0; w.ok(b); }, () => w.no()); }
  function load(name) {
    if (shelf.has(name)) { const p = shelf.get(name); shelf.delete(name); shelf.set(name, p); return p; }
    const p = new Promise((ok, no) => { waiting[name] = { ok, no }; const el = document.createElement('script'); el.src = `js/music/${name}.js`; el.onload = () => el.remove(); el.onerror = () => { el.remove(); delete waiting[name]; no(); }; document.head.appendChild(el); });
    shelf.set(name, p); p.then(b => { long[name] = b.duration; tidy(name); }, () => shelf.delete(name));
    return p;
  }
  /* Music that is ready to play takes a lot of memory (a three-minute tune is about 70 MB), so only ROOM seconds of it are kept: as a rule the tune of the place being played and the tune of its map.
     The one that was used longest ago goes first. Whatever is playing, wanted or just loaded stays, and so do the two short ones for winning and losing. */
  function tidy(keep) { let sum = 0; for (const k of shelf.keys()) if (!short(k)) sum += long[k] || 0; for (const k of [...shelf.keys()]) { if (sum <= ROOM) break; if (short(k) || k === keep || k === want || deck && deck.name === k) continue; sum -= long[k] || 0; shelf.delete(k); } }
  const where = () => deck ? (deck.off + Math.max(0, ac.currentTime - deck.t0)) % deck.turn : 0;      // how far into its loop the tune on the deck is, in seconds
  function stop(t = .5) { if (!deck) return; const { s, g, name } = deck, n = ac.currentTime; left[name] = where(); deck = null; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + t); try { s.stop(n + t + .05); } catch (e) { /* it had stopped */ } }
  function play(name) {
    want = name; if (!ac) return; tick(); if (!name || !on.music) { stop(); song = null; return; } if (song === name) return; song = name;
    load(name).then(b => {
      if (want !== name || song !== name || deck && deck.name === name) return; stop(.6); const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + .03;
      let off = name.startsWith('mac_') ? 0 : left[name] || 0; if (b.bar) off = Math.round(off / b.bar) * b.bar; if (!(off > 0 && off < b.turn - 1)) off = 0;                                     // back in on the nearest bar line
      s.buffer = b; s.loop = true; s.loopStart = PRE; s.loopEnd = PRE + b.turn; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (off ? .4 : .25)); s.connect(g); g.connect(mus); s.start(t, PRE + off); deck = { name, s, g, t0: t, off, turn: b.turn };
    }).catch(() => { if (song === name) song = null; });
  }
  /* how it went, in a bar and a half. Whatever is playing steps back for it.
     LOUD puts the loudest moment of a sting about 1 dB under the level the music plays at during a level, measured at the speaker by tools/loud.js (up to 7.5 it was .62, which came out 7 dB over the music).
     It follows the music volume, so the two stay matched; with the music off it stays where it is. */
  const LOUD = .25;
  function sting(name, other) { if (!shelf.has(name)) { other(); load(name).catch(() => {}); return; } let did = 0; const late = setTimeout(() => { if (!did++) other(); }, 160); load(name).then(b => { if (did++) return; clearTimeout(late); const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = LOUD * (on.music || 1); s.connect(g); g.connect(fx); s.start(); rang = name; }).catch(() => {}); }
  let rang = null;
  function tick() { if (!timer) timer = setInterval(breathe, 90); if (!shelf.has('lose')) for (const k of [...WINS, 'lose']) load(k).catch(() => {}); }

  /* ---------- the sound of each room ---------- */
  const BEDS = {}, BITS = {}; let nextBit = 0;                           // sound2.js adds the newer places
  function loop(type, f, q, v, o = {}) {                                  // endless filtered noise, or a hum when type is a wave name
    const g = ac.createGain(), nodes = [g]; let s;
    if (['sine', 'triangle', 'sawtooth'].includes(type)) { s = ac.createOscillator(); s.type = type; s.frequency.value = f; s.connect(g); } else { s = ac.createBufferSource(); s.buffer = hiss; s.loop = true; const k = ac.createBiquadFilter(); k.type = type; k.frequency.value = f; k.Q.value = q; s.connect(k); k.connect(g); if (o.sway) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.sway[0]; lg.gain.value = o.sway[1]; l.connect(lg); lg.connect(k.frequency); l.start(); nodes.push(l); } }
    if (o.pulse) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.pulse[0]; lg.gain.value = v * o.pulse[1]; l.connect(lg); lg.connect(g.gain); l.start(); nodes.push(l); }
    g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(v, ac.currentTime + 1.2); g.connect(air); s.start(); nodes.push(s); bed.push(nodes);
  }
  function ambience(name) {
    wantRoom = name; if (!ac || room === name) return; room = name; const t = ac.currentTime;
    for (const [g, ...rest] of bed) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .25); for (const n of rest) try { n.stop(t + 1.3); } catch (e) { /* already stopped */ } } bed = []; nextBit = t + 1; beat = 0;
    if (BEDS[name]) BEDS[name](loop);
    else if (name === 'couch') loop('lowpass', 380, .4, .05);
    else if (name === 'kitchen') { loop('sine', 60, 0, .1); loop('triangle', 120, 0, .06, { pulse: [.4, .3] }); loop('triangle', 240, 0, .018, { pulse: [.31, .4] }); loop('sawtooth', 360, 0, .004); loop('lowpass', 500, .5, .04); }
    else if (name === 'attic') { loop('bandpass', 460, 2.4, .42, { sway: [.13, 190], pulse: [.21, .6] }); loop('bandpass', 980, 5, .16, { sway: [.09, 340], pulse: [.17, .8] }); }
    else if (name === 'moon') { loop('sine', 58, 0, .09, { pulse: [.09, .5] }); loop('bandpass', 260, 3, .12, { sway: [.05, 120], pulse: [.07, .7] }); }
    else if (name === 'station') { loop('sawtooth', 55, 0, .02); loop('triangle', 110, 0, .05, { pulse: [.5, .25] }); loop('bandpass', 900, 1.2, .05, { sway: [.11, 220] }); }
    else if (name === 'belt') { loop('sine', 87, 0, .05, { pulse: [.13, .6] }); loop('sine', 130.8, 0, .035, { pulse: [.1, .7] }); loop('bandpass', 1900, 7, .04, { sway: [.07, 700], pulse: [.05, .9] }); }
    else if (name === 'planet') { loop('lowpass', 300, .5, .05); loop('triangle', 100, 0, .016, { pulse: [6, .4] }); }
    else if (name === 'laundry') { loop('lowpass', 130, .8, .26, { pulse: [1.62, .4] }); loop('bandpass', 700, 1, .02); }
  }
  let beat = 0;
  function breathe() {                                                    // the small things you hear now and then in each room
    if (!ac || !room || ac.state !== 'running' || !on.sfx) return; const now = ac.currentTime; if (now < nextBit) return; beat++;
    if (BITS[room]) nextBit = now + BITS[room](beat, air);
    else if (room === 'couch') {                                               // a clock on the wall, and now and then something purring
      if (!deck) { puff(beat % 2 ? 2300 : 1800, 1500, .028, .5, 'bandpass', 6, 0, air); tone(beat % 2 ? 1150 : 940, 900, .018, .05, 'triangle', 0, air); } nextBit = now + 1;          // the clock only ticks when there is no band to argue with
      if (beat % 14 === 6) for (let i = 0; i < 34; i++) puff(320, 250, .032, .85 * Math.sin((i + 1) / 35 * Math.PI), 'bandpass', 1.1, i * .044, air);
    } else if (room === 'kitchen') { tone(rand(1300, 1500), 700, .05, .09, 'sine', 0, air); tone(1900, 1100, .04, .04, 'sine', .07, air); nextBit = now + rand(5, 10); }
    else if (room === 'attic') { const f = rand(170, 240); for (let i = 0; i < 7; i++) tone(f + i * 9, f + i * 11, .035, .06, 'sawtooth', i * .06, air); nextBit = now + rand(9, 17); }
    else if (room === 'moon') { const f = hz([72, 76, 79, 84][beat % 4]); tone(f, f, 1.6, .035, 'sine', 0, air, .3); nextBit = now + rand(5, 9); }
    else if (room === 'station') { const n = 2 + beat % 3; for (let i = 0; i < n; i++) tone(rand(900, 2100), rand(900, 2100), .04, .035, 'square', i * .09, air); if (beat % 4 === 1) puff(2400, 700, .7, .1, 'bandpass', 1, 0, air); nextBit = now + rand(3, 7); }
    else if (room === 'belt') { for (let i = 0; i < 3; i++) { const f = rand(1500, 3200); tone(f, f, .5, .03, 'sine', i * .14, air); } nextBit = now + rand(3, 8); }
    else if (room === 'planet') { tone(rand(180, 230), 150, .05, .05, 'triangle', 0, air); if (beat % 3 === 1) { tone(988, 988, .09, .03, 'sine', .2, air); tone(1319, 1319, .12, .03, 'sine', .32, air); } nextBit = now + rand(3, 7); }
    else if (room === 'laundry') { if (!deck) { tone(74, 46, .12, .34, 'sine', 0, air); tone(190, 120, .07, .12, 'triangle', 0, air); puff(420, 180, .09, .34, 'lowpass', 1, 0, air); } if (beat % 5 === 2) tone(rand(1700, 2300), 1700, .05, .045, 'triangle', .2, air); nextBit = now + .617; }
  }

  const glide = (g, v) => { if (ac) { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(v, ac.currentTime, .06); } };
  window.Sound = {
    start, song: play, room: ambience, ready(name) { if (ac && on.music) load(name).catch(() => {}); },      // ready: a tune that may be wanted in a moment
    go(name, ...a) { if (ac && on.sfx && ac.state === 'running') { try { S[name](...a); } catch (e) { console.error('a sound was skipped:', name, e.message); } } },      // 8.4: a sound that cannot be made must never stop the game
    set(k, v) { on[k] = +v || 0; if (ac) { if (k === 'music') { glide(mus, on.music * MUS); if (on.music ? !song : song) { const w = want; play(w); want = w; } } else { glide(fx, on.sfx); glide(air, on.sfx * AIR); } } },
    duck(v) { if (ac && on.music) glide(mus, (v ? DUCK : MUS) * on.music); if (ac && on.sfx) glide(air, (v ? AIR * .3 : AIR) * on.sfx); },
    hush(v) { if (ac) { hall.gain.cancelScheduledValues(ac.currentTime); hall.gain.setTargetAtTime(v ? 0 : 1, ac.currentTime, .16); } },
    sleep() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    wake() { if (ac && ac.state !== 'running') ac.resume().catch(() => {}); },
    tape, get names() { return Object.keys(S); }, get playing() { return deck && deck.name; }, get at() { return where(); }, get from() { return deck ? deck.off : 0; }, get kept() { return [...shelf.keys()]; }, get rang() { return rang; },
    kit: { tone, puff, voice, hz, rand, HIT, BREAK, S, BEDS, BITS, PITCH, SIZE, get mus() { return mus; }, get fx() { return fx; }, get out() { return out; }, get ac() { return ac; } }
  };
})();
