/* Dust-Up: plays the cutaway gags (Macabre Moments). A gag cuts into the middle of a level, the level holds still behind it, and then goes on from the very same tick.
 *
 * HOME says which level each gag lives in and on which cue it cuts in there. Both rounds of a level share the gag.
 *   The first time somebody plays that level the gag always plays: on its cue or, if the cue never comes, when the level is over and before the card.
 *   After that it rests: for the next REST attempts at that level it does not come at all (9.6). Then it is a matter of luck again: AGAIN, every time the level is played.
 *   The saved game keeps count (gags, by level): 1 when it has just played, and one more for every attempt since. Saves from before 9.6 have a 1 for every gag seen, so those rest first, too.
 *   9.0: with the developer option gagall (always) it comes every single time.
 *   Cues: load (the next one hops up), out (a robot is knocked out), boss (a boss is hit), break (something breaks). launch (a bunny is let go) still works, but no gag uses it since 9.6:
 *   end: nothing in the level sets it off, so it always plays when the level is over, before the card. For a level where every moment counts until then (9.8: Shrinkage 15, where the player has to watch which way a hair dryer points; something breaks there while he waits for the one throw that has to be timed).
 *   launch cut in at the very moment somebody has to tap for the bunny's power. For the same reason main.js now makes every gag wait while a thrown bunny could still be told to use hers (poised).
 *
 *   A third word names who it has to be (9.4, for a robot; 10.9 for a bunny, too): gag 4 waits until the robot who says he isn't one is knocked out, and gag 15 until it is Squirt who hops up. So whoever the gag is about is on the screen when it starts.
 *   spent (10.9): the next one hops up, and the one just thrown, who has to be the one named, is lying there. That is how Blowie gets his autopsy.
 *
 *   10.9: EVERY GAG LIVES IN A LEVEL THAT HAS ITS STAR, IN BOTH ROUNDS (the owner, December 31, 2026: they "just randomly drop from the sky and then the cutaway starts"). Two are left where the star drops in, which the owner allows, because the levels could have been named for them: Cougar in OnlyFans Club (gag 10) and Wedgie in The Secret Sex Dungeon (gag 39). tools/stars.js checks it. No more of those.
 *
 * main.js calls begin when a level starts, hear for everything that happens in it, last when it is over, and tick, draw and tap while a gag is on (active).
 * The rules in sim.js know nothing about any of this, so no level plays differently because of it.
 * To try one: Macabre.play('mac_07'). The test scripts set window.GAGS_OFF.
 *
 * 8.5: a gag opens in the level itself. main.js holds the level still, pushes the camera in on whoever the gag is about and lets the thing that sets it off arrive in slow motion (the lead-in), and only then calls go().
 *   LEAD says how each gag opens. who: whom the camera pushes in on: bot (the robot the cue was about), live (one that is still standing), boss, bunny (the one in the air or on the launcher), spent (the last one thrown), guest (Barnaby).
 *   prop: what arrives (a picture from props.js or from a painted sheet; without a picture the gag still gets its push-in), how: drop (falls on them), lower (comes down gently and settles on them), slide (drives in beside them), pop (comes up beside them), fly (crosses toward them).
 *   say: how many of the gag's first panels are told right there in the level, with their captions; the cutaway then begins with the panel after them. needs: only if the prop has a picture. balloon: what is said in those panels. bang: the word at the hit. sfx: its noise.
 *   fx: split (the guest is cut in two), blood (the hit draws blood), erupt (the robot, if it is out, erupts as the camera arrives).
 *   While a lead-in is on, active is true and panel is -1.
 *
 * 9.1: the camera goes to the one the gag stars, and the level melts into the gag and the gag back into the level (dream.js).
 *   k: the star by name. A bunny is looked for in the air, on the launcher and in the line; if she is not in this level at all, she drops in for it (main.js draws her: she is only a picture, like Barnaby). A robot, or several in order of choice, is looked for among those who qualifies. A robot named alone, not in a list, drops in like a bunny if the level has none of his kind (9.2).
 *   face: what a robot who drops in looks like when he has landed (idle, eek, ouch, smug).
 *   look: a haze of another color than the one that goes with the gag's style (LOOK in dream.js). fall: how a star who drops in lies there: 'splat' on her side, 'bleed' leaning, and leaking.
 *   A gag now starts soaked: for the first second its first picture is still coming out of the haze. Its clock runs slowly then, and its noise, its flash and its words wait (soak, veil). */
(function () {
  'use strict';
  const HOME = {
    mac_01: ['c5', 'load'], mac_02: ['m18', 'out', 'sweeper'], mac_03: ['k10', 'spent', 'achoo'], mac_04: ['b19', 'out', 'scrap'], mac_05: ['d5', 'out'], mac_06: ['w17', 'out', 'fan'], mac_07: ['q7', 'break'],
    mac_08: ['n10', 'boss'], mac_09: ['h9', 'out'], mac_10: ['l8', 'load'], mac_11: ['a7', 'break'], mac_12: ['v17', 'load', 'shimmer'], mac_13: ['y17', 'out'], mac_14: ['g10', 'boss'],
    mac_15: ['r9', 'load', 'squelch'], mac_16: ['q19', 'load'], mac_17: ['v13', 'out', 'scoop'], mac_18: ['a10', 'load'], mac_19: ['l10', 'boss'], mac_20: ['a19', 'load', 'shimmer'], mac_21: ['b6', 'out'],
    mac_22: ['m10', 'boss'], mac_23: ['b10', 'load', 'zip'], mac_24: ['e10', 'load', 'squelch'], mac_25: ['o4', 'break'], mac_26: ['c17', 'out'], mac_27: ['o10', 'out'], mac_28: ['n5', 'load'],
    mac_29: ['f3', 'out'], mac_30: ['k14', 'load', 'clod'], mac_31: ['u8', 'load', 'fluff'], mac_32: ['v10', 'boss'], mac_33: ['e8', 'load'], mac_34: ['t9', 'out', 'hover'], mac_35: ['l4', 'out'],
    mac_36: ['i11', 'load', 'polly'], mac_37: ['n15', 'load', 'fluff'], mac_38: ['g3', 'out'], mac_39: ['w19', 'load'], mac_40: ['p9', 'load'], mac_41: ['h20', 'boss'], mac_42: ['d20', 'boss'],
    mac_43: ['e20', 'load', 'turnip'], mac_44: ['f18', 'load', 'polly'], mac_45: ['z4', 'out', 'sudsy'], mac_46: ['x20', 'boss'], mac_47: ['g20', 'boss'], mac_48: ['t6', 'load'], mac_49: ['t20', 'boss'],
    mac_50: ['tr25', 'out'], mac_51: ['tr29', 'out'], mac_52: ['tr34', 'load'], mac_53: ['tr40', 'boss'], mac_54: ['dnc7', 'load'], mac_55: ['dss10', 'boss'],
    mac_56: ['dlp9', 'out'], mac_57: ['ddm6', 'out'], mac_58: ['sh10', 'boss'], mac_59: ['sh28', 'load'], mac_60: ['sh66', 'load']          // the telenovelas (macabre_novelas.js)
  };
  const LEAD = {
    mac_01: { who: 'guest', prop: 'cleaver', how: 'drop', fx: 'split', say: 2, balloon: ['Gee, I can’t wait to help! My kids are watching!'], bang: 'SCHLUCK!', sfx: 'cleaver' },
    mac_02: { who: 'bot', k: ['sweeper'], prop: 'helmet', how: 'lower', fx: 'erupt', say: 1 }, mac_03: { who: 'bunny', k: 'achoo', fall: 'splat', prop: 'toetag', how: 'lower' }, mac_04: { who: 'bot', k: ['scrap'], prop: 'ambulance', how: 'slide', say: 1, needs: 1, sfx: 'siren' },
    mac_05: { who: 'bunny', k: 'fluff', prop: 'fedora', how: 'lower' }, mac_06: { who: 'bot', k: 'fan', fall: 'bleed', face: 'ouch', prop: 'bell', how: 'lower', look: 'glass' }, mac_07: { who: 'live', k: ['mini'], prop: 'neon', how: 'lower', look: 'ega' }, mac_08: { who: 'boss', prop: 'gavel', how: 'drop', sfx: 'gavel', bang: 'GUILTY!' },
    mac_09: { who: 'live', k: ['sweeper'], prop: 'schoolbus', how: 'slide', say: 1, needs: 1 }, mac_10: { who: 'bunny', k: 'polly', prop: 'ringlight', how: 'pop', look: 'vhs' }, mac_11: { who: 'live', k: ['sweeper'], prop: 'chair', how: 'pop' }, mac_12: { who: 'bunny', k: 'shimmer', prop: 'whiteboard', how: 'lower' },
    mac_13: { who: 'bunny', k: 'clod', prop: 'copcar', how: 'slide', say: 1, needs: 1, sfx: 'siren', look: 'siren' }, mac_14: { who: 'live', k: 'promo', face: 'smug', prop: 'slapchop', how: 'drop', sfx: 'crash', look: 'acid' }, mac_15: { who: 'bunny', k: 'squelch', prop: 'sharkfin', how: 'slide' }, mac_16: { who: 'live', k: ['max', 'sweeper'], prop: 'vhs', how: 'drop', sfx: 'crash', look: 'ink' },
    mac_17: { who: 'bot', k: ['scoop'], prop: 'wig', how: 'lower' }, mac_18: { who: 'bunny', k: 'fluff', prop: 'syringe', how: 'slide' }, mac_19: { who: 'live', k: 'wetvac', prop: 'chandelier', how: 'lower' }, mac_20: { who: 'bunny', k: 'shimmer', prop: 'crystalball', how: 'pop' },
    mac_21: { who: 'bunny', k: 'fluff', prop: 'fist', how: 'fly', sfx: 'slash' }, mac_22: { who: 'boss', prop: 'warning', how: 'pop', sfx: 'siren', look: 'alarm' }, mac_23: { who: 'bunny', k: 'zip', prop: 'katana', how: 'drop', sfx: 'slash', look: 'dusk' }, mac_24: { who: 'bunny', k: 'squelch', prop: 'tentacle', how: 'pop', look: 'ink' },
    mac_25: { who: 'bunny', k: 'fluff', prop: 'mortar', how: 'pop', look: 'ova' }, mac_26: { who: 'live', k: ['mini'], prop: 'klieg', how: 'lower', look: 'reel' }, mac_27: { who: 'bot', k: ['mini'], prop: 'tutu', how: 'lower' }, mac_28: { who: 'live', k: 'sudsy', face: 'eek', prop: 'coupon', how: 'lower' },
    mac_29: { who: 'bunny', k: 'fluff', prop: 'tape', how: 'slide' }, mac_30: { who: 'bunny', k: 'clod', prop: 'cloche', how: 'drop', sfx: 'gavel', look: 'dusk' }, mac_31: { who: 'bunny', k: 'fluff', prop: 'coaster', how: 'slide' }, mac_32: { who: 'boss', prop: 'shades', how: 'lower', look: 'siren' },
    mac_33: { who: 'live', k: ['sweeper'], prop: 'tophat', how: 'lower' }, mac_34: { who: 'bot', k: ['hover'], prop: 'speaker', how: 'pop', fx: 'erupt', look: 'night' }, mac_35: { who: 'bunny', k: 'clod', prop: 'bagel', how: 'drop', look: 'chagall' }, mac_36: { who: 'bunny', k: 'polly', prop: 'pole', how: 'pop' },
    mac_37: { who: 'bunny', k: 'fluff', prop: 'partybus', how: 'slide' }, mac_38: { who: 'live', k: ['sweeper'], prop: 'studiocam', how: 'slide', look: 'comic' }, mac_39: { who: 'live', k: 'wedge', prop: 'ironmaiden', how: 'pop' }, mac_40: { who: 'bunny', k: 'zip', prop: 'bike', how: 'slide', look: 'alarm' },
    mac_41: { who: 'live', k: 'wetvac', face: 'ouch', prop: 'portapotty', how: 'drop', sfx: 'crash', look: 'acid' }, mac_42: { who: 'boss', prop: 'fedora', how: 'lower' }, mac_43: { who: 'bunny', k: 'turnip', prop: 'dentistlamp', how: 'lower' }, mac_44: { who: 'bunny', k: 'polly', prop: 'boombox', how: 'slide' },
    mac_45: { who: 'bot', k: 'sudsy', face: 'smug', prop: 'tureen', how: 'slide' }, mac_46: { who: 'boss', prop: 'jet', how: 'fly', look: 'dusk' }, mac_47: { who: 'live', k: 'promo', face: 'smug', prop: 'toaster', how: 'lower' }, mac_48: { who: 'live', k: ['sweeper'], prop: 'neon', how: 'lower', look: 'reel' }, mac_49: { who: 'bot', k: 'wetvac', face: 'smug', prop: 'bottle', how: 'lower' },
    /* the telenovelas. None of their props has a picture, so each gets the push-in alone */
    mac_50: { who: 'live', k: ['plowboy'], prop: 'velo', how: 'lower', look: 'dusk' }, mac_51: { who: 'live', k: ['patdown'], prop: 'maleta', how: 'slide', look: 'acid' }, mac_52: { who: 'bunny', k: 'rebound', prop: 'ramo', how: 'lower', look: 'btas' },
    mac_53: { who: 'boss', prop: 'pergamino', how: 'lower', look: 'gothic' }, mac_54: { who: 'bunny', k: 'snacky', prop: 'sobre', how: 'lower', look: 'comic' }, mac_55: { who: 'boss', prop: 'destapacanos', how: 'pop', look: 'chagall' },
    mac_56: { who: 'live', k: ['mini'], prop: 'licuadora', how: 'pop', look: 'native' }, mac_57: { who: 'live', k: ['mini'], prop: 'bigote', how: 'lower', look: 'glass' }, mac_58: { who: 'boss', prop: 'cempasuchil', how: 'lower', look: 'dusk' },
    mac_59: { who: 'bunny', k: 'merkin', prop: 'peine', how: 'lower', look: 'ova' }, mac_60: { who: 'live', k: ['skid'], prop: 'trapeador', how: 'slide', look: 'native' }
  };
  const AGAIN = .16, REST = 8, SLOW = 1.15, MOST = 9, CPS = 14.5, LOOK = 2.6, H = 540, PIC = 960, NARROW = 1080, A = window.MacabreArt, byId = Object.fromEntries(window.MacabreStories.map(s => [s.id, s])), at = Object.fromEntries(Object.keys(HOME).map(id => [HOME[id][0], id]));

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
    whistle: k => { k.tone(1900, 520, .78, .13, 'sine'); k.tone(1912, 526, .78, .05, 'triangle'); },          // something very big is on its way down (9.2)
    raspberry: k => { k.tone(104, 54, 1, .42, 'sawtooth'); k.tone(71, 44, 1.05, .3, 'square'); for (let i = 0; i < 30; i++) k.tone(150 - i * 2.6 + (i % 3) * 18, 60, .045, .4, 'sawtooth', i * .033); k.puff(520, 210, 1.05, .8, 'bandpass', 2); k.puff(1500, 600, .95, .24, 'bandpass', 3); },
    fart: k => { k.tone(95, 52, .45, .38, 'sawtooth'); k.puff(340, 200, .42, .5, 'bandpass', 2); }, orgasm: k => { k.voice([[0, 340], [.22, 480]], 'oo', .13); k.voice([[0, 420], [.28, 290]], ['ah', 'oh'], .15, .27); }
  };
  NOISE.guillotine = NOISE.cleaver; const noise = n => { const k = window.Sound.kit; if (n && NOISE[n] && k.ac && k.ac.state === 'running') NOISE[n](k); };

  /* ---------- painted panels (8.5): see macabre_art.js ----------
     A picture is asked for a panel ahead and let go when the gag has moved on, so that never more than two of them are held. */
  const ART = window.MacabrePainted || {}, pics = new Map(), listed = (s, i) => (ART[s.id] || {})[i] || null;
  const want = src => { let im = pics.get(src); if (!im) { im = new Image(); const done = () => { im.ok = true; }; im.onload = () => { if (im.decode) im.decode().then(done, done); else done(); }; im.onerror = () => { im.bad = true; }; im.src = src; pics.set(src, im); } return im; };
  /* a panel that moves: film: ['mac_40_02', 120, 24] is js/film/mac_40_02.js, a video of 120 drawings, 24 a second. It stops on the last one. (Until 9.9 the drawings were pictures of their own, five times as big. tools/slim/film.py makes the video.)
     It comes as a script, like the music, because a page inside an Android app cannot read its own files any other way. src is its last drawing: that is what a phone shows if it can't play the video. */
  const reels = new Map(), reel = name => { let r = reels.get(name); if (!r) { r = { ok: false, bad: false, sure: false, v: null, url: '', t: -1, still: 0 }; reels.set(name, r); const el = document.createElement('script'); el.src = `js/film/${name}.js`; el.onload = () => { el.remove(); if (!r.v) r.bad = true; }; el.onerror = () => { el.remove(); r.bad = true; }; document.head.appendChild(el); } return r; };
  function film(name, type, data) { const r = reels.get(name); if (!r || r.v) return; const s = atob(data), n = s.length, d = new Uint8Array(n); for (let i = 0; i < n; i++) d[i] = s.charCodeAt(i); const v = r.v = document.createElement('video');
    v.muted = v.defaultMuted = v.playsInline = v.disableRemotePlayback = true; v.preload = 'auto'; v.onloadeddata = () => { v.naturalWidth = v.videoWidth; v.naturalHeight = v.videoHeight; r.ok = v.videoWidth > 0; r.bad = !r.ok; }; v.onerror = () => { r.ok = false; r.bad = true; }; v.src = r.url = URL.createObjectURL(new Blob([d], { type })); }
  /* The gag's clock leads and the video follows: it runs while the clock runs, a little faster or slower if it is ahead or behind, and stands still when the game is held (the clock says the same thing four times in a row).
     If the phone has no picture to hand over for half a second, the last drawing takes its place. */
  const eye = document.createElement('canvas'); eye.width = 8; eye.height = 4; const pupil = eye.getContext('2d', { willReadFrequently: true }), blank = v => { pupil.clearRect(0, 0, 8, 4); pupil.drawImage(v, 0, 0, 8, 4); return pupil.getImageData(0, 0, 8, 4).data.reduce((n, x) => n + x, 0) < 8160 + 300; };          // 32 black pixels come to 8160
  const follow = (r, a) => { const v = r.v, fps = a.film[2], end = a.film[1] / fps, t = Math.min(S.t, end - .5 / fps), off = t - v.currentTime; r.still = S.t === r.t ? r.still + 1 : 0;
    if (S.t > r.t && S.t < end) { const k = Math.max(.2, Math.min(2.5, (S.soak > 0 ? .3 : 1) + (Math.abs(off) > .04 ? off * 2 : 0))); if (Math.abs(k - v.playbackRate) > .04) v.playbackRate = k; if (v.paused && !v.ended) { const p = v.play(); if (p) p.catch(() => {}); } } else if (!v.paused && (r.still > 3 || S.t < r.t || S.t >= end)) v.pause();
    if (!v.seeking && Math.abs(off) > (v.paused ? .03 : .5)) v.currentTime = t; r.t = S.t;
    if (!r.sure) { if (!v.seeking && !blank(v)) r.sure = true; else if (S.t > .5 && !v.seeking) { r.ok = false; r.bad = true; } } return v; };
  const cut = (name, r) => { if (r.v) { r.v.onloadeddata = r.v.onerror = null; r.v.pause(); r.v.removeAttribute('src'); r.v.load(); URL.revokeObjectURL(r.url); } reels.delete(name); };
  /* the files a panel needs to begin with */
  const files = a => [a.src, ...Object.values(a.cast || {})];
  const hold = (s, i) => { const need = new Set(), run = new Set();
    if (s) for (const k of [i, i + 1]) { const a = listed(s, k); if (!a) continue; if (a.film) run.add(a.film[0]); for (const src of files(a)) need.add(src); }
    for (const src of need) want(src); for (const n of run) reel(n); for (const [src, im] of pics) if (!need.has(src)) { im.onload = im.onerror = null; im.src = ''; pics.delete(src); } for (const [n, r] of reels) if (!run.has(n)) cut(n, r); };
  /* a panel that is a paper theater (gag 38): src is the empty stage and cast the pieces, { foot: 'img/gags/….avif', … }. act(t, put) lays them down in order, twelve times a second:
     put(name, x, y, { a: turn in degrees, s: size, sx, sy: stretched, px, py: which point of the piece lies on x, y (0 to 1, the middle if not said), o: how opaque, floor: nothing below this line shows }). x and y are in the stage picture's own pixels.
     hits: [[second, noise, shake], …] are the blows that come in the middle of it. */
  const TWOS = 12, theater = (g, a, t) => { g.save(); a.act(Math.floor(t * TWOS + 1e-6) / TWOS, (name, x, y, o = {}) => { const im = want(a.cast[name]); if (!im.ok || !im.naturalWidth || o.o === 0) return; const w = im.naturalWidth, h = im.naturalHeight, k = o.s || 1;
    g.save(); if (o.floor) { g.beginPath(); g.rect(-9999, -9999, 29999, 9999 + o.floor); g.clip(); } g.globalAlpha = o.o === undefined ? 1 : o.o; g.translate(x, y); g.rotate((o.a || 0) * Math.PI / 180); g.scale(k * (o.sx || 1), k * (o.sy || 1)); g.drawImage(im, -w * (o.px === undefined ? .5 : o.px), -h * (o.py === undefined ? .5 : o.py)); g.restore(); }); g.restore(); };
  const painted = (s, i) => { const a = listed(s, i); if (!a) return null;
    if (a.film) { const r = reel(a.film[0]); if (r.ok) return { ...a, im: follow(r, a) }; }
    const im = want(a.src); return im.ok && im.naturalWidth ? { ...a, im } : null; };
  /* 9.1: a picture that is listed and not there yet. For a moment the one before stays on the screen, rather than the old drawing flashing up. 9.4: every panel has its picture now, so it waits longer; the old drawing is only there in case a file is broken */
  const late = (s, i) => { const a = listed(s, i); if (!a || S.wait >= 4) return false; if (a.film) { const r = reel(a.film[0]); if (r.ok) return false; if (!r.bad) return true; } return files(a).some(src => { const im = want(src); return !im.ok && !im.bad; }); };
  /* where the camera is over a picture: sx, sy, sw, sh in the picture's own pixels.
     9.6: most pictures are taller than 16:9 because a plain strip was added along the bottom, for the camera to sink onto while the caption box covered it. That box is gone, so the camera stops at the foot of the painting itself (floor).
     A picture that is tall because it was painted tall says so with floor: 1 in macabre_art.js, or gives the share of its height that is painting. */
  const floor = a => a.floor !== undefined ? a.floor : a.im.naturalWidth / a.im.naturalHeight < 1.6 ? Math.min(1, a.im.naturalWidth * 9 / 16 / a.im.naturalHeight) : 1;
  /* how far along its way the camera is, x being how much of the panel's time is over (10.9). Whatever a move uncovers has to be there long enough to be looked at, so a camera that pulls back or wanders does most of its way early: half of it after a third of the time, 90% after 70, and it creeps to a stop.
     (Up to 10.8 it was halfway at half time, and what it was on its way to was there for the last two seconds.) One that closes in on something uncovers nothing and leaves things out, so it goes the old way, later. A paper theater keeps its own time. */
  const glide = (a, x) => A.ease(a.act || a.to && a.from && a.to[2] > a.from[2] + .02 ? x : Math.pow(x, .62));
  function view(a, u, SW) {
    const iw = a.im.naturalWidth, ih = a.im.naturalHeight * floor(a), bw = Math.min(iw, ih * SW / H), bh = bw * H / SW, F = a.from || [.5, .45, 1], T = a.to || [F[0], F[1], F[2] * 1.07], z = Math.max(1, A.lerp(F[2], T[2], u)), w = bw / z, h = bh / z, full = a.im.naturalHeight;
    return [A.clamp(A.lerp(F[0], T[0], u) * iw, w / 2, iw - w / 2) - w / 2, A.clamp(A.lerp(F[1], T[1], u) * full, h / 2, ih - h / 2) - h / 2, w, h, iw, full];
  }

  /* ---------- when ---------- */
  let ready = null, cue = '', whose = '', due = false, spot = null;                  // the gag this level is waiting to play, what it is waiting for, and where that happened
  const S = { on: null, pre: null, i: 0, t: 0, hit: 0, all: 0, shake: 0, flash: 0, end: null, o: {}, soak: 0, soak0: 0, wait: 0, due: null };
  /* 9.6: how much there is to read in each panel (its caption and whatever is said in it), and whether it is a film or a paper theater, which keep their own time */
  for (const s of window.MacabreStories) s.panels.forEach((p, i) => { const a = listed(s, i) || {}, said = (LEAD[s.id] || {}).balloon; p.read = (p.caption || '').length + (a.say || []).reduce((n, b) => n + b[0].length, 0) + (said && said[i] ? said[i].length : 0); p.staged = !!a.act; p.reel = a.film ? a.film[1] / a.film[2] : 0; });
  /* and the typeface of its caption, asked for ahead of time so that it is there when the first words are */
  const face = s => { const T = (window.MacabreType || {})[s.id]; if (!T || !document.fonts || !document.fonts.load) return; for (const f of new Set([T.font, ...Object.values(T.panels || {}).map(q => q.font)].filter(Boolean))) document.fonts.load(f, 'Aa').catch(() => {}); };
  /* how many panels are told in the level: none if that takes a prop which isn't painted yet */
  const told = id => { const L = LEAD[id] || {}; return L.say && (!L.needs || window.Art && window.Art.prop && window.Art.prop(L.prop)) ? L.say : 0; };
  /* A level starts. True if the count in the saved game has changed (9.6): an attempt has been made since the gag last played here */
  function begin(lv, seen, always) {
    ready = null; due = false; spot = null; const id = lv && at[lv.id]; if (!id || window.GAGS_OFF) return false; const n = +seen[lv.id] || 0; if (n) seen[lv.id] = n + 1;
    if (!always && n && (n - 1 < REST || Math.random() >= AGAIN)) return !!n;          // n - 1 attempts have been made since it played, not counting this one
    ready = byId[id]; cue = HOME[id][1]; whose = HOME[id][2]; window.Sound.ready(ready.music); hold(ready, told(id)); face(ready); return !!n;          // its first picture, if it has painted ones
  }
  function hear(e, sim, boss) {
    if (!ready || due) return;
    due = cue === 'launch' ? e.e === 'launch' : cue === 'load' ? e.e === 'load' && sim.shots > 0 && (!whose || e.k === whose) : cue === 'spent' ? e.e === 'load' && !!sim.last && !sim.last.dead && sim.last.k === whose : cue === 'out' ? e.e === 'out' && (!whose || e.k === whose) : cue === 'boss' ? (e.e === 'out' || e.e === 'ouch') && boss(e.k) : cue === 'break' && e.e === 'break' && e.o.area > .2;
    if (due) spot = { e: e.e, id: e.e === 'break' ? undefined : e.id, x: e.x, y: e.y };
  }
  const last = () => { if (ready) due = true; return due; };
  /* takes the waiting gag, if its moment has come */
  function take() { if (!due || !ready) return null; const s = ready; ready = null; due = false; return s; }
  const drop = () => { ready = null; due = false; spot = null; };

  /* ---------- the show ---------- */
  function play(id, o = {}) { const s = typeof id === 'string' ? byId[id] : id; if (!s) return false; face(s); S.pre = null; S.on = s; S.all = 0; S.end = o.end || null; S.o = o; window.Sound.room('hush'); window.Sound.song(s.music); S.soak = S.soak0 = o.soak || 0; S.due = null; panel(o.from || 0); return true; }
  /* the lead-in: main.js runs it and draws it. lead() only says that one is on, go() cuts away, from the panel after the ones told in the level */
  function lead(s, o = {}) { face(s); S.on = null; S.pre = s; S.end = o.end || null; S.o = o; S.i = -1; return true; }
  function go(from = 0, soak = 0) { const s = S.pre; if (!s) return false; return play(s, { ...S.o, from, soak }); }
  function panel(i) { const p = S.on.panels[i]; if (!p) { stop(true); return; } hold(S.on, i); S.i = i; S.t = 0; S.hit = 0; S.wait = 0; S.shake = S.flash = 0; if (S.soak > 0 || late(S.on, i)) S.due = p; else strike(p); }
  /* what a panel does the moment it is there: the jolt, the flash, the noise */
  const blow = (sfx, shake = 0) => { S.shake = Math.max(S.shake, S.o.calm ? 0 : shake * (S.o.shake === undefined ? 1 : S.o.shake)); noise(sfx); if (shake > 9 && S.o.buzz) S.o.buzz([Math.round(shake * 2.2)]); };
  function strike(p) { S.due = null; S.flash = p.flash && !S.o.calm ? .32 : 0; blow(p.sfx, p.shake); }
  /* how far the words are there: they come when the haze has gone */
  const veil = () => S.soak > 0 ? A.ease(A.clamp((1 - S.soak / S.soak0 - .5) / .45, 0, 1)) : 1;
  function stop(told = false) { if (!S.on && !S.pre) return; if (S.on && S.o.leave) { try { S.o.leave(); } catch (e) { console.error('no picture to melt:', e.message); } } S.on = S.pre = null; S.soak = 0; S.due = null; A.forget(); hold(null); const end = S.end; S.end = null; if (end) end(told === true); }          // leave: main.js keeps the last picture, to melt it back into the level. told: it ran to its end, nobody skipped it
  /* 9.6, a bit slower. A panel's "dur" is how long its picture stayed in 9.5 (for the first 49 gags that was mostly the time it took to read the long caption it had then; 9.6 wrote those times into the stories, to a tenth of a second).
     Now every picture stays SLOW times as long as that, 15% more (that alone never takes it past MOST seconds, but a picture never gets less than it had), and long enough to read everything written in it
     at CPS letters a second with LOOK seconds to look: its caption and, new, what is said in its balloons. A paper theater keeps its own time, and a film gets a moment after its last drawing. */
  const long = p => p.staged ? Math.max(p.dur, p.read / CPS + 2) : p.reel ? Math.max(p.reel + 1.6, p.read / CPS + 2) : Math.max(Math.min(p.dur * SLOW, Math.max(MOST, p.dur)), p.read / CPS + LOOK);
  function tick(dt) { if (!S.on) return; if (late(S.on, S.i)) { S.wait += dt; return; } if (S.soak > 0) { S.soak = Math.max(0, S.soak - dt); S.t += dt * (S.soak > 0 ? .3 : 1); S.all += dt; if (S.soak < S.soak0 * .3 && S.due) strike(S.due); return; } if (S.due) strike(S.due); S.t += dt; S.all += dt; S.shake = Math.max(0, S.shake - dt * 48); S.flash = Math.max(0, S.flash - dt); const h = ((listed(S.on, S.i) || {}).hits || [])[S.hit]; if (h && S.t >= h[0]) { S.hit++; blow(h[1], h[2]); } if (S.t >= long(S.on.panels[S.i])) panel(S.i + 1); }
  const tap = () => { if (S.pre) { if (S.o.tap) S.o.tap(); } else if (S.on && S.soak > 0) { if (S.soak0 - S.soak > .45) S.soak = Math.min(S.soak, .001); } else if (S.on && S.t > (S.i && S.i !== (S.o.from || 0) ? .18 : S.soak0 ? .3 : .6)) panel(S.i + 1); };      // not the tap that was meant for a bunny

  /* W and VH: the screen, in the units g is set to. px: how many real pixels go into one of them. pad: what to keep clear on the left and right
     o.over: called when the picture is there and before the words are: the haze goes in between (9.1). o.bare: the picture alone */
  function draw(g, W, VH, px = 1, pad = [0, 0], o = {}) {
    if (!S.on || late(S.on, S.i) && !(S.soak > 0) && !o.bare) return; const s = S.on, words = o.bare ? 0 : veil(), p = s.panels[S.i], z = Math.min(VH / H, W / NARROW), SW = Math.min(W / z, 1400), sh = () => (Math.random() - .5) * S.shake, half = (SW - PIC) / 2;
    g.save(); g.fillStyle = '#050307'; g.fillRect(0, 0, W, VH); g.translate((W - SW * z) / 2, (VH - H * z) / 2); g.scale(z, z); g.beginPath(); g.rect(0, 0, SW, H); g.clip(); g.lineJoin = 'round';
    g.save(); if (S.shake) { g.translate(SW / 2 + sh(), H / 2 + sh()); g.scale(1.035, 1.035); g.translate(-SW / 2, -H / 2); }
    const art = painted(s, S.i), taken = [];          // taken: where this panel's balloons and burst are, so that the caption can keep clear of them (9.6)
    if (art) {          // a painted picture, the camera drifting over it; balloons and bangs go on top, where the picture says its speakers are
      const u = glide(art, Math.min(1, S.t / Math.max(long(p), 1.5))), [vx, vy, vw, vh, iw, ih] = view(art, u, SW), at = (x, y) => [(x * iw - vx) / vw * SW - half, (y * ih - vy) / vh * H], k = art.act || art.film ? 1 : long(p) / p.dur; g.imageSmoothingQuality = 'high'; g.drawImage(art.im, vx, vy, vw, vh, 0, 0, SW, H);          // k: a balloon that comes or goes in the middle of a panel does so later, by as much as the panel lasts longer than it did in 9.5 (9.6)
      for (const b of art.say || []) { const [bx, by] = at(b[1], b[2]), q = A.balloonBox(g, bx, by, b[0], at(b[3], b[4])[1]); taken.push([q[0] + half, q[1], q[2], q[3]]); } if (art.bang) { const [bx, by] = at(art.bang[1], art.bang[2]), z = art.bang[3] || 1; taken.push([bx + half - 150 * z, by - 84 * z, 300 * z, 168 * z]); }
      if (art.act) { g.save(); g.scale(SW / vw, H / vh); g.translate(-vx, -vy); theater(g, art, S.t); g.restore(); }
      if (art.rain || art.lines) A.drawMoving(g, art.rain ? 'btas' : 'ova', S.t, SW, H); g.translate(half, 0); g.globalAlpha = words;
      if (words > .01) for (const b of art.say || []) { if (b[5] && S.t > b[5] * k || b[6] && S.t < b[6] * k) continue; const [bx, by] = at(b[1], b[2]), [tx, ty] = at(b[3], b[4]); A.drawBalloon(g, bx, by, b[0], tx, ty, s.style); }
      const bt = S.t - (art.bang && art.bang[4] || 0) * k; if (art.bang && bt >= 0 && bt < (art.bang[5] || 2.2) * k && words > .01) { const [bx, by] = at(art.bang[1], art.bang[2]); A.drawSfxBurst(g, bx, by, art.bang[0], '#ffe838', '#c8102e', (art.bang[3] || 1) * Math.min(1, .5 + bt * 6)); }
      g.globalAlpha = 1; g.restore(); g.textBaseline = 'alphabetic';
    } else {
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
    }
    if (S.flash > 0) { g.globalAlpha = Math.min(.85, S.flash * 2.8); g.fillStyle = p.flash; g.fillRect(0, 0, SW, H); g.globalAlpha = 1; }
    if (o.over) { g.save(); o.over(); g.restore(); } if (words <= .01) { g.restore(); return; } g.globalAlpha = words;
    const m = (W - SW * z) / 2, side = v => Math.max(22, (v - m) / z); A.drawOverlayChrome(g, s.style, s, p, S.i, s.panels.length, S.all, SW, H, [side(pad[0]), side(pad[1])], { avoid: taken, pt: S.soak0 && S.i === (S.o.from || 0) ? undefined : S.t });
    g.fillStyle = A.STYLE_META[s.style].accent; g.fillRect(0, H - 5, SW * Math.min(1, S.t / long(p)), 5); g.restore();
  }

  /* The frame, the label and the caption of panel i of a gag, laid over whatever is on the screen: during the lead-in the level itself is the picture. inside: draws on the gag's stage (960 by 540, x from the left edge of its middle part); it is told how to get there from a place on the screen */
  function chrome(g, W, VH, px, pad, s, i, caption, t, done, inside) {
    const z = Math.min(VH / H, W / NARROW), SW = Math.min(W / z, 1400), m = (W - SW * z) / 2, top = (VH - H * z) / 2, half = (SW - PIC) / 2, side = v => Math.max(22, (v - m) / z);
    g.save(); g.setTransform(px, 0, 0, px, 0, 0); g.translate(m, top); g.scale(z, z); g.beginPath(); g.rect(0, 0, SW, H); g.clip(); g.lineJoin = 'round'; g.textBaseline = 'alphabetic';
    if (inside) { g.save(); g.translate(half, 0); try { inside(g, A, (x, y) => [(x - m) / z - half, (y - top) / z]); } finally { g.restore(); } }
    A.drawOverlayChrome(g, s.style, s, { caption }, i, s.panels.length, t, SW, H, [side(pad[0]), side(pad[1])]); g.fillStyle = A.STYLE_META[s.style].accent; g.fillRect(0, H - 5, SW * Math.min(1, done), 5); g.restore();
  }
  window.Macabre = { film, reel: () => [...reels.values()][0] || null, HOME, LEAD, AGAIN, REST, SLOW, MOST, CPS, LOOK, at, told, story: id => byId[id], painted: (id, i) => !!listed(byId[id], i), begin, hear, last, take, drop, play, lead, go, stop, tick, draw, tap, chrome, noise, long, get active() { return !!(S.on || S.pre); }, get leading() { return S.pre; }, get due() { return due && !!ready; }, get spot() { return spot; }, get current() { return (S.on || S.pre || {}).id || null; }, get panel() { return S.i; }, get soak() { return S.soak > 0 ? S.soak / S.soak0 : 0; }, get style() { const s = S.on || S.pre; return s ? (LEAD[s.id] || {}).look || s.style : 'native'; }, get waiting() { return ready && ready.id; }, set panel(i) { if (S.on) { S.soak = 0; panel(i); S.due = null; S.shake = S.flash = 0; } }, set time(t) { S.t = S.all = t; } };
})();
