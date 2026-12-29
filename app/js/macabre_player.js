/* Dust-Up: plays the cutaway gags (Macabre Moments). A gag cuts into the middle of a level, the level holds still behind it, and then goes on from the very same tick.
 *
 * HOME says which level each gag lives in and on which cue it cuts in there. Both rounds of a level share the gag.
 *   The first time somebody plays that level the gag always plays: on its cue or, if the cue never comes, when the level is over and before the card.
 *   After that it is a matter of luck: AGAIN, every time the level is played. Which ones have been seen is kept in the saved game (gags, by level).
 *   Cues: launch (a bunny is let go), load (the next one hops up), out (a robot is knocked out), boss (a boss is hit), break (something breaks).
 *
 * main.js calls begin when a level starts, hear for everything that happens in it, last when it is over, and tick, draw and tap while a gag is on (active).
 * The rules in sim.js know nothing about any of this, so no level plays differently because of it.
 * To try one: Macabre.play('mac_07'). The test scripts set window.GAGS_OFF. */
(function () {
  'use strict';
  const HOME = {
    mac_01: ['c5', 'load'], mac_02: ['m18', 'out'], mac_03: ['t16', 'load'], mac_04: ['b19', 'out'], mac_05: ['d5', 'launch'], mac_06: ['r17', 'out'], mac_07: ['q7', 'break'],
    mac_08: ['n10', 'boss'], mac_09: ['h9', 'out'], mac_10: ['l8', 'launch'], mac_11: ['a7', 'break'], mac_12: ['v17', 'out'], mac_13: ['y17', 'out'], mac_14: ['g16', 'break'],
    mac_15: ['r7', 'launch'], mac_16: ['q19', 'load'], mac_17: ['k17', 'out'], mac_18: ['a10', 'load'], mac_19: ['u15', 'break'], mac_20: ['y5', 'launch'], mac_21: ['b6', 'out'],
    mac_22: ['m10', 'boss'], mac_23: ['v9', 'launch'], mac_24: ['l18', 'load'], mac_25: ['o4', 'break'], mac_26: ['c17', 'launch'], mac_27: ['o10', 'out'], mac_28: ['i7', 'load'],
    mac_29: ['f3', 'out'], mac_30: ['k7', 'out'], mac_31: ['u8', 'launch'], mac_32: ['w10', 'boss'], mac_33: ['e8', 'load'], mac_34: ['z13', 'out'], mac_35: ['l4', 'out'],
    mac_36: ['i3', 'launch'], mac_37: ['n8', 'break'], mac_38: ['g3', 'out'], mac_39: ['w19', 'load'], mac_40: ['p9', 'launch'], mac_41: ['h18', 'break'], mac_42: ['d20', 'boss'],
    mac_43: ['e2', 'load'], mac_44: ['p15', 'launch'], mac_45: ['z5', 'out'], mac_46: ['x20', 'boss'], mac_47: ['f15', 'break'], mac_48: ['t6', 'load'], mac_49: ['x14', 'out']
  };
  const AGAIN = .16, CPS = 16, H = 540, PIC = 960, A = window.MacabreArt, byId = Object.fromEntries(window.MacabreStories.map(s => [s.id, s])), at = Object.fromEntries(Object.keys(HOME).map(id => [HOME[id][0], id]));

  /* ---------- the noises ---------- */
  const NOISE = {
    cleaver: k => { k.tone(2200, 480, .16, .25, 'triangle'); k.tone(140, 38, .24, .55, 'sine', .09); k.puff(720, 300, .28, .5, 'lowpass', .9, .09); k.puff(1600, 900, .32, .34, 'bandpass', 2.2, .14); },
    splat: k => { k.tone(240, 55, .22, .28, 'sawtooth'); k.puff(880, 400, .3, .55, 'bandpass', 1.5, .02); k.puff(420, 160, .22, .5, 'lowpass', 1.2, .08); },
    shotgun: k => { k.tone(150, 32, .34, .65); k.puff(1900, 300, .45, .7, 'lowpass', .6); },
    crash: k => { k.tone(110, 28, .38, .42, 'sawtooth'); k.puff(1200, 260, .48, .6, 'lowpass', .7); },
    chainsaw: k => { for (let i = 0; i < 9; i++) k.tone(92 + i % 2 * 28, 118, .1, .2, 'sawtooth', i * .08); k.puff(2200, 1700, .75, .3, 'bandpass', 1.8); },
    scream: k => { k.voice([[0, 680], [.18, 1480], [.3, 1400], [.55, 520]], ['ah', 'ee'], .26, 0, { wob: 17, dep: .06 }); },
    flatline: k => { k.tone(1046, 1046, 1.1, .16); }, siren: k => { for (let i = 0; i < 2; i++) { k.tone(620, 1120, .35, .16, 'triangle', i * .7); k.tone(1120, 620, .35, .16, 'triangle', .35 + i * .7); } },
    gavel: k => { for (const w of [0, .22]) { k.tone(260, 75, .12, .5, 'triangle', w); k.puff(900, 500, .1, .45, 'bandpass', 1, w); } }, slash: k => { k.tone(3400, 600, .2, .22); k.puff(4200, 2000, .24, .4, 'bandpass', 2.5); },
    fart: k => { k.tone(95, 52, .45, .38, 'sawtooth'); k.puff(340, 200, .42, .5, 'bandpass', 2); }, orgasm: k => { k.voice([[0, 340], [.22, 480]], 'oo', .13); k.voice([[0, 420], [.28, 290]], ['ah', 'oh'], .15, .27); }
  };
  NOISE.guillotine = NOISE.cleaver; const noise = n => { const k = window.Sound.kit; if (n && NOISE[n] && k.ac && k.ac.state === 'running') NOISE[n](k); };

  /* ---------- when ---------- */
  let ready = null, cue = '', due = false;                               // the gag this level is waiting to play, and what it is waiting for
  const S = { on: null, i: 0, t: 0, all: 0, shake: 0, flash: 0, end: null, o: {} };
  function begin(lv, seen) {
    ready = null; due = false; const id = lv && at[lv.id]; if (!id || window.GAGS_OFF || seen[lv.id] && Math.random() >= AGAIN) return;
    ready = byId[id]; cue = HOME[id][1]; window.Sound.ready(ready.music);
  }
  function hear(e, sim, boss) {
    if (!ready || due) return;
    due = cue === 'launch' ? e.e === 'launch' : cue === 'load' ? e.e === 'load' && sim.shots > 0 : cue === 'out' ? e.e === 'out' : cue === 'boss' ? (e.e === 'out' || e.e === 'ouch') && boss(e.k) : cue === 'break' && e.e === 'break' && e.o.area > .2;
  }
  const last = () => { if (ready) due = true; return due; };
  /* takes the waiting gag, if its moment has come */
  function take() { if (!due || !ready) return null; const s = ready; ready = null; due = false; return s; }
  const drop = () => { ready = null; due = false; };

  /* ---------- the show ---------- */
  function play(id, o = {}) { const s = typeof id === 'string' ? byId[id] : id; if (!s) return false; S.on = s; S.all = 0; S.end = o.end || null; S.o = o; window.Sound.room('hush'); window.Sound.song(s.music); panel(0); return true; }
  function panel(i) { const p = S.on.panels[i]; if (!p) { stop(); return; } S.i = i; S.t = 0; S.shake = S.o.calm ? 0 : p.shake * (S.o.shake === undefined ? 1 : S.o.shake); S.flash = p.flash && !S.o.calm ? .32 : 0; noise(p.sfx); if (p.shake > 9 && S.o.buzz) S.o.buzz([Math.round(p.shake * 2.2)]); }
  function stop() { if (!S.on) return; S.on = null; A.forget(); const end = S.end; S.end = null; if (end) end(); }
  const long = p => Math.max(p.dur, p.caption ? p.caption.length / CPS + .8 : 2);
  function tick(dt) { if (!S.on) return; S.t += dt; S.all += dt; S.shake = Math.max(0, S.shake - dt * 48); S.flash = Math.max(0, S.flash - dt); if (S.t >= long(S.on.panels[S.i])) panel(S.i + 1); }
  const tap = () => { if (S.on && S.t > (S.i ? .18 : .6)) panel(S.i + 1); };      // not the tap that was meant for a bunny

  /* W and VH: the screen, in the units g is set to. px: how many real pixels go into one of them. pad: what to keep clear on the left and right */
  function draw(g, W, VH, px = 1, pad = [0, 0]) {
    if (!S.on) return; const s = S.on, p = s.panels[S.i], z = Math.min(VH / H, W / PIC), SW = Math.min(W / z, 1400), sh = () => (Math.random() - .5) * S.shake, half = (SW - PIC) / 2;
    g.save(); g.fillStyle = '#050307'; g.fillRect(0, 0, W, VH); g.translate((W - SW * z) / 2, (VH - H * z) / 2); g.scale(z, z); g.beginPath(); g.rect(0, 0, SW, H); g.clip(); g.lineJoin = 'round';
    g.save(); if (S.shake) { g.translate(SW / 2 + sh(), H / 2 + sh()); g.scale(1.035, 1.035); g.translate(-SW / 2, -H / 2); }
    A.drawBackdrop(g, s.style, p.bg || 'default', S.t, SW, H, z * px); g.translate(half, 0);
    /* a picture that fills its stage from side to side fills the screen, and words that would run off the stage are made to fit */
    const own = { fillRect: g.fillRect, strokeRect: g.strokeRect, fillText: g.fillText, strokeText: g.strokeText, arc: g.arc }, base = g.getTransform(), flat = m => Math.abs(m.e - base.e) < .5 && Math.abs(m.f - base.f) < .5 && Math.abs(m.a - base.a) < .001, wide = f => (x, y, w, h) => { let l = x, r = x + w; if (!flat(g.getTransform())) { f.call(g, x, y, w, h); return; } if (x <= 0 && r > 400) l -= half + 9; if (r >= PIC && x < PIC - 400) r += half + 9; f.call(g, l, y, r - l, h); };
    const inside = (f, line) => (t, x, y, most) => { const m = g.getTransform(), k = Math.hypot(m.a, m.b) / base.a, sx = (m.a * x + m.c * y + m.e - base.e) / base.a, c = g.textAlign === 'center', room = Math.min((c ? 2 * Math.min(sx, PIC - sx) - 30 : PIC - sx - 20) / k, most || 9999), was = g.font; if (room > 40) A.fit(g, t, room);
      if (!line) inked = t; else if (inked !== t && +(/([\d.]+)px/.exec(g.font) || [0, 0])[1] > 25 && bright(g.fillStyle)) { g.save(); g.lineJoin = 'round'; g.strokeStyle = '#140c10'; g.lineWidth = 7; own.strokeText.call(g, t, x, y); g.restore(); }      // big light letters get an outline, or they drown in the sky
      f.call(g, t, x, y); g.font = was; };
    let inked = ''; const bright = c => { const m = /^#(..)(..)(..)$/.exec(c); return !!m && s.style !== 'gothic' && .3 * parseInt(m[1], 16) + .59 * parseInt(m[2], 16) + .11 * parseInt(m[3], 16) > 88; };
    g.fillRect = wide(own.fillRect); g.strokeRect = wide(own.strokeRect); g.fillText = inside(own.fillText, true); g.strokeText = inside(own.strokeText);
    g.arc = (x, y, r, a, b, c) => { if (Math.abs(b - a) > 6.28) g.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); own.arc.call(g, x, y, r, a, b, c); };          // two rings in one path must not be joined by a line
    try { p.draw(g, S.t, PIC, H, A); } finally { for (const k in own) delete g[k]; }
    g.restore(); g.textBaseline = 'alphabetic';
    if (S.flash > 0) { g.globalAlpha = Math.min(.85, S.flash * 2.8); g.fillStyle = p.flash; g.fillRect(0, 0, SW, H); g.globalAlpha = 1; }
    const m = (W - SW * z) / 2, side = v => Math.max(22, (v - m) / z); A.drawOverlayChrome(g, s.style, s, p, S.i, s.panels.length, S.all, SW, H, [side(pad[0]), side(pad[1])]);
    g.fillStyle = A.STYLE_META[s.style].accent; g.fillRect(0, H - 5, SW * Math.min(1, S.t / long(p)), 5); g.restore();
  }

  window.Macabre = { HOME, AGAIN, at, begin, hear, last, take, drop, play, stop, tick, draw, tap, get active() { return !!S.on; }, get current() { return S.on && S.on.id; }, get panel() { return S.i; }, get waiting() { return ready && ready.id; }, set panel(i) { if (S.on) { panel(i); S.shake = S.flash = 0; } }, set time(t) { S.t = S.all = t; } };
})();
