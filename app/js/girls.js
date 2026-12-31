/* Dust-Up: the pin-up breaks. Every so often one of seven paper pin-up girls stops the game and sends the player away from the phone. The game holds still until the player taps that it has been done.
 *
 * WHEN. The clock counts seconds of the game being open and on the screen, menus included. It is never saved: switching to another app and back carries it on, closing the game for good starts it over.
 *   Every wait, the first one too, is rolled anew: never under LEAST minutes, never over MOST, 20 on average (gap()). It starts when the last girl has gone.
 *   If the player is in the middle of something when the time is up (busy() in main.js: aiming, a cutaway gag, typing a name), she waits until it is over.
 * WHO. In random order, and nobody comes twice before all seven have been. Who is still to come is kept with the settings (girlbag), so that holds after the game was closed, too.
 * WHAT. Four poses, three lines on the screen and a sign. What she says out loud is ruder than what is written. The button comes with the sign.
 * SETTINGS, all in root.set: girls (0: she never comes), girlsnd (0: no voice and no song), dev (1: the developer options are unlocked), girlfast (1: one every minute, for testing), girlbag.
 * SOUND. js/girls/<name>.js holds her four lines and her song. Both hang on Sound.kit.out, past the game's own sound, which Sound.hush() silences meanwhile. The loudness is set in VOICE, BETWEEN and UNDER.
 *
 * main.js calls init once, tick every frame (true: a girl is on, do nothing else), back, rows, chose and card. Nothing in sim.js knows about any of this.
 * The test scripts set window.GIRLS_OFF. To see one: Girls.bring('lucy'). */
(function () {
  'use strict';
  const MIN = 60, LEAST = 10, MOST = 40, FAST = 1;                                   // minutes
  /* How loud. The recordings are all level (each line as loud as every other line, each song as every other song), so three numbers do for all seven girls. The owner's rule: the music must never drown out the dialogue, and none of it may be too loud.
     Measured at Sound.kit.out, in stereo: her voice -16 LUFS, the song -34 while she talks and -26 in the pauses. The music of a level is at about -23, so her song is quieter than that at any time. */
  const VOICE = .7, BETWEEN = .55, UNDER = .22;
  const GIRLS = [
    { id: 'goldie', name: 'Goldie', sign: ['GO DRINK', 'A BEER'], did: 'I drank a beer', says: ['Well, hello there. It’s time for a break from your phone.', 'I’ve got something for you.', 'Put the phone down, mister.'] },
    { id: 'betty', name: 'Betty', sign: ['GO CRANK', 'YOUR', 'JOHNSON'], did: 'I cranked my johnson', says: ['Hi there, trouble. Time to give that phone a rest.', 'See this handle? There’s a trick to it.', 'Shh. I won’t tell a soul.'] },
    { id: 'peaches', name: 'Peaches', sign: ['GO EAT', 'SOME PIE'], did: 'I ate some pie', says: ['Oh! Hi, neighbor. You’re due for a phone break.', 'Look what I just pulled out of the oven.', 'Don’t you give me those puppy eyes.'] },
    { id: 'ginger', name: 'Ginger', sign: ['GO LOOK', 'OUT THE', 'WINDOW AT', 'THE PRETTY', 'BIRDIES'], did: 'I looked at the birdies', says: ['Good morning, sleepyhead. Take a break from your phone.', 'You want your shirt back?', 'A little birdie told me something.'] },
    { id: 'maria', name: 'Maria', sign: ['STEP OUTSIDE AND', 'THANK THE UNIVERSE', 'FOR BIRTHING YOU'], did: 'I thanked the universe', says: ['There you are, my love. It’s time to leave that phone.', 'I’d give you the moon, darling.', 'Out. Right now.'] },
    { id: 'lucy', name: 'Lucy', sign: ['GO', 'POOP'], did: 'I pooped', says: ['I’ve been watching you. Your phone break starts now.', 'I brought you something special.', 'We can do this the easy way…'] },
    { id: 'cheri', name: 'Cheri', sign: ['GO EAT', 'A BEIGNET'], did: 'I ate a beignet', says: ['This one goes out to you, baby. It’s break time.', 'Want a bite?', 'What? I only had one.'] }
  ];
  /* The pictures, app/img/girls/<name>-<1 to 4>.avif. w, h: size. face: where the middle of her face is. head: how tall her head is. sign: middle, width, height, tilt in degrees. All but the tilt are shares of the picture. */
  const PICS = {
    goldie: [{ w: 792, h: 1352, face: [0.378, 0.159], head: 0.244 }, { w: 915, h: 1352, face: [0.6, 0.169], head: 0.252 }, { w: 781, h: 1352, face: [0.364, 0.161], head: 0.247 }, { w: 788, h: 1352, face: [0.475, 0.162], head: 0.247, sign: [0.496, 0.606, 0.787, 0.289, 3.87] }],
    betty: [{ w: 803, h: 1352, face: [0.396, 0.155], head: 0.235 }, { w: 716, h: 1352, face: [0.566, 0.157], head: 0.234 }, { w: 799, h: 1352, face: [0.375, 0.156], head: 0.23 }, { w: 777, h: 1352, face: [0.475, 0.158], head: 0.234, sign: [0.498, 0.598, 0.783, 0.295, 3.15] }],
    peaches: [{ w: 730, h: 1352, face: [0.574, 0.173], head: 0.266 }, { w: 901, h: 1352, face: [0.39, 0.161], head: 0.249 }, { w: 751, h: 1352, face: [0.482, 0.173], head: 0.267 }, { w: 853, h: 1352, face: [0.533, 0.146], head: 0.219, sign: [0.51, 0.757, 0.791, 0.303, -4.42] }],
    ginger: [{ w: 731, h: 1352, face: [0.503, 0.184], head: 0.211 }, { w: 765, h: 1352, face: [0.493, 0.171], head: 0.236 }, { w: 787, h: 1352, face: [0.544, 0.16], head: 0.241 }, { w: 782, h: 1352, face: [0.469, 0.157], head: 0.239, sign: [0.493, 0.638, 0.595, 0.262, -0.88] }],
    maria: [{ w: 844, h: 1352, face: [0.486, 0.157], head: 0.24 }, { w: 753, h: 1352, face: [0.525, 0.204], head: 0.204 }, { w: 1087, h: 1352, face: [0.481, 0.158], head: 0.237 }, { w: 928, h: 1352, face: [0.497, 0.151], head: 0.227, sign: [0.501, 0.584, 0.834, 0.235, 2.31] }],
    lucy: [{ w: 612, h: 1352, face: [0.48, 0.16], head: 0.249 }, { w: 863, h: 1352, face: [0.473, 0.173], head: 0.274 }, { w: 887, h: 1352, face: [0.478, 0.169], head: 0.262 }, { w: 827, h: 1352, face: [0.477, 0.137], head: 0.198, sign: [0.499, 0.727, 0.762, 0.271, -0.46] }],
    cheri: [{ w: 624, h: 1352, face: [0.547, 0.16], head: 0.246 }, { w: 704, h: 1352, face: [0.621, 0.162], head: 0.252 }, { w: 787, h: 1352, face: [0.541, 0.16], head: 0.246 }, { w: 797, h: 1352, face: [0.548, 0.161], head: 0.248, sign: [0.499, 0.675, 0.806, 0.328, -1.88] }]
  };
  const by = Object.fromEntries(GIRLS.map(q => [q.id, q])), wait = s => new Promise(r => setTimeout(r, s * 1000));
  let host = null, el = null, img = [], left = LEAST * MIN, due = null, ready = null, on = null, turn = 0;

  /* ---------------- when, and who ---------------- */
  const gap = () => (MOST - (MOST - LEAST) * Math.sqrt(1 - Math.random())) * MIN;      // mostly soon after LEAST, seldom near MOST: 20 minutes on average
  const opt = () => host.opt();
  function again() { left = opt().girlfast ? FAST * MIN : gap(); }
  function next() {                                                                   // the top of the bag. An empty one is filled with all seven, shuffled, and never starts with whoever was here last
    let bag = String(opt().girlbag || '').split(' ').filter(id => by[id]);
    if (!bag.length) { bag = GIRLS.map(q => q.id); for (let i = bag.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; } if (bag[0] === opt().girllast) bag.push(bag.shift()); opt().girlbag = bag.join(' '); host.keep(); }
    return bag[0];
  }
  function been(id) { const bag = String(opt().girlbag || '').split(' ').filter(k => by[k]); if (bag[0] === id) bag.shift(); opt().girlbag = bag.join(' '); opt().girllast = id; host.keep(); }

  function tick(dt) {
    if (!host) return false; if (on) { step(dt); return true; }
    if (window.GIRLS_OFF || !opt().girls || document.hidden) return false;
    left -= dt; if (left < 20 && !due) { due = next(); prepare(due); }
    if (left <= 0 && due && ready === due && !host.busy()) { const id = due; been(id); show(id); return true; }
    return false;
  }

  /* ---------------- getting her things ready ---------------- */
  const tapes = {}, asked = {}; let sound = null;
  function tape(id, t) { tapes[id] = t; if (asked[id]) asked[id](); }
  const fetchTape = id => tapes[id] ? Promise.resolve() : new Promise(ok => { asked[id] = ok; const s = document.createElement('script'); s.src = `js/girls/${id}.js`; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); ok(); }; document.head.appendChild(s); });      // a page inside an Android app cannot read its own files any other way
  const bytes = b => { const s = atob(b), n = s.length, d = new Uint8Array(n); for (let i = 0; i < n; i++) d[i] = s.charCodeAt(i); return d.buffer; };
  const pic = (id, n) => host.pic ? host.pic(id, n) : `img/girls/${id}-${n}.avif`;
  function prepare(id) {
    const mine = ++turn; ready = null; const want = [1, 2, 3, 4].map(n => { const q = new Image(); q.alt = ''; q.draggable = false; q.src = pic(id, n); return q; }), ac = host.sound && host.sound.kit.ac;
    const pics = Promise.all(want.map(q => q.decode().then(() => 1, () => 0)));
    const audio = !ac || !opt().girlsnd ? Promise.resolve(null) : fetchTape(id).then(() => { const t = tapes[id]; delete tapes[id]; if (!t) return null; const dec = b => new Promise((ok, no) => ac.decodeAudioData(bytes(b), ok, no)); return Promise.all([...t.v, t.s].map(dec)).then(b => ({ v: b.slice(0, 4), s: b[4], a: t.a, b: t.b })); }).catch(() => null);
    return Promise.all([pics, Promise.race([audio, wait(8).then(() => null)])]).then(([p, a]) => {
      if (mine !== turn || on) return false;                                           // somebody else was called for in the meantime
      if (p.includes(0)) { console.error('a pin-up girl was skipped, her pictures are missing:', id); if (due === id) { due = null; left = MIN; } return false; }
      img = want; sound = a; ready = id; return true;
    });
  }

  /* ---------------- on the stage ---------------- */
  function build() {
    el = document.createElement('section'); el.id = 'girl'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Time for a break');
    el.innerHTML = '<div class="g-light"></div><div class="g-doll"><div class="g-pics"></div><div class="g-sign"></div></div><div class="g-side"><h2>Time for a break</h2><p class="g-says" aria-live="polite"><span></span></p><div class="g-done"><button type="button" class="btn"></button><small></small></div></div>';
    host.stage.appendChild(el);
    for (const t of ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'wheel', 'touchstart', 'touchmove', 'click']) el.addEventListener(t, e => { e.stopPropagation(); if (t === 'touchmove' && e.cancelable) e.preventDefault(); if (t === 'click') tapped(e); }, { passive: t !== 'touchmove' });      // nothing she is touched with reaches the game
    addEventListener('keydown', e => { if (!on || e.key === 'Tab') return; e.stopImmediatePropagation(); e.preventDefault(); if (e.repeat || e.key !== 'Enter' && e.key !== ' ') return; if (el.querySelector('.g-done').classList.contains('up')) leave(); else hurry(); }, true);
    addEventListener('resize', () => { if (on) { place(); snug(); } });
  }
  /* Her head stays about the same size and in the same spot from pose to pose. With the sign she steps closer: as large as she can be with all of the sign on the screen. */
  function place() {
    const W = el.offsetWidth, H = el.offsetHeight, box = el.querySelector('.g-pics'), sg = el.querySelector('.g-sign'), mid = Math.min(W * .27, H * .62);
    img.forEach((q, i) => {
      const p = PICS[on.id][i]; let top = -.012 * H, h; if (p.sign) { const [, y, w, t, a] = p.sign, foot = y + t / 2 + Math.abs(Math.sin(a * Math.PI / 180)) * w / 2 * p.w / p.h; h = Math.min(1.34 * H, (.955 * H - top) / foot); } else h = Math.min(Math.max(1.03, Math.min(1.13, .252 / p.head)) * H, .5 * W * p.h / p.w);      // never so wide that she covers her own words
      const w = h * p.w / p.h, x = Math.max(-.03 * W, mid - w * (p.sign ? p.sign[0] : (p.face[0] + .5) / 2)); Object.assign(q.style, { width: w + 'px', height: h + 'px', left: x + 'px', top: top + 'px' });
      if (p.sign) { const [sx, sy, sw, st, a] = p.sign; Object.assign(sg.style, { left: x + sx * w + 'px', top: top + sy * h + 'px', width: sw * w * .84 + 'px', height: st * h * .84 + 'px', rotate: a + 'deg' }); lettering(sg, sw * w * .8, st * h * .82); }
      if (q.parentNode !== box) box.appendChild(q);
    });
  }
  /* the words on the sign, as large as it can hold */
  function lettering(sg, w, h) {
    if (sg.dataset.of !== on.id) { sg.dataset.of = on.id; sg.innerHTML = by[on.id].sign.map(l => `<b>${l}</b>`).join(''); }
    sg.style.fontSize = '100px'; const wide = Math.max(...[...sg.children].map(b => b.offsetWidth)), n = sg.children.length; sg.style.fontSize = Math.min(100 * w / wide, h / (n * 1.04)) + 'px';
  }
  function show(id) {
    const q = by[id]; if (host.freeze) host.freeze(); on = { id, q, i: -1, t: 0, talk: null, over: 0, len: 0, stage: 'in' }; due = null; ready = null;
    const ac = host.sound && host.sound.kit.ac, loud = sound && ac && ac.state === 'running' && opt().girlsnd; if (!loud) sound = null;
    el.querySelector('.g-pics').textContent = ''; el.querySelector('.g-sign').classList.remove('up'); el.querySelector('.g-done').classList.remove('up'); el.querySelector('.btn').textContent = q.did; el.querySelector('.btn').disabled = false; el.querySelector('small').textContent = `${q.name} will wait.`; el.querySelector('.g-says').classList.remove('up');
    el.dataset.girl = id; el.classList.toggle('calm', !!host.calm); el.classList.remove('off'); el.hidden = false; place(); void el.offsetWidth; el.classList.add('on'); if (host.buzz) host.buzz([20, 50, 20]);
    if (sound) { host.sound.hush(true); sing(ac); }
    pose(0);
  }
  /* pose i, with its line: the picture turns over like a card, the words pop up, and she says her piece */
  function pose(i) {
    on.i = i; on.t = 0; on.over = 0; img.forEach((q, k) => q.classList.toggle('now', k === i)); const line = on.q.says[i], say = el.querySelector('.g-says');
    say.classList.remove('up'); if (line) { say.firstChild.textContent = line; say.classList.add('up'); snug(); } else { el.querySelector('.g-sign').classList.add('up'); }
    on.len = 1.7 + (line || on.q.sign.join(' ')).length * .055; speak(i);
  }
  /* the bubble as wide as its longest line, not as wide as it may be */
  function snug() { const say = el.querySelector('.g-says'); if (!say.classList.contains('up')) return; say.style.width = ''; say.style.width = `calc(${say.firstChild.offsetWidth + 2}px + 2.6em)`; }
  function step(dt) {
    if (on.stage !== 'in') return; on.t += dt;
    if (on.i === 3) { const d = el.querySelector('.g-done'); if (on.t > .7) d.classList.add('up'); return; }
    const done = on.talk ? on.over || on.t > on.len + 14 : on.t > on.len; if (!done) return; on.over += dt; if (on.over > .35) pose(on.i + 1);
  }
  function hurry() { if (!on || on.stage !== 'in') return; if (on.i < 3) { if (on.t > .8) pose(on.i + 1); } else if (on.t > .7) { const b = el.querySelector('.btn'); b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); } }
  function tapped(e) { if (!on) return; if (e.target.closest('.btn')) { if (el.querySelector('.g-done').classList.contains('up')) leave(); } else hurry(); }
  function leave() {
    if (on.stage !== 'in') return; on.stage = 'out'; el.querySelector('.btn').disabled = true; if (host.buzz) host.buzz(30); el.classList.add('off'); el.classList.remove('on'); hushAll();
    const me = on; setTimeout(() => { if (on !== me) return; el.hidden = true; el.classList.remove('off'); el.querySelector('.g-pics').textContent = ''; img = []; sound = null; on = null; if (host.sound && host.sound.hush) host.sound.hush(false); again(); if (host.resume) host.resume(); }, host.calm ? 60 : 480);
  }

  /* ---------------- her voice and her song ---------------- */
  let song = null, level = null, voice = null;
  const share = () => { const o = opt(), s = +o.sfx || 0, m = +o.music || 0; return { v: s, m: s ? Math.min(m, s) : m }; };      // both follow the volumes in Settings, and the song never outgrows her
  function sing(ac) {
    const t = ac.currentTime, b = sound; song = ac.createBufferSource(); level = ac.createGain(); song.buffer = b.s; song.loop = true; song.loopStart = b.a; song.loopEnd = Math.min(b.b, b.s.duration);
    level.gain.setValueAtTime(0, t); level.gain.linearRampToValueAtTime(BETWEEN * share().m, t + .5); song.connect(level); level.connect(host.sound.kit.out); song.start(t);
  }
  const under = (v, soft) => { if (!level) return; const ac = host.sound.kit.ac, t = ac.currentTime; level.gain.cancelScheduledValues(t); level.gain.setTargetAtTime(v * share().m, t, soft); };
  function speak(i) {
    if (voice) { const old = voice; voice = null; const t = host.sound.kit.ac.currentTime; old.g.gain.setTargetAtTime(0, t, .03); try { old.s.stop(t + .15); } catch (e) { /* she had finished */ } }
    on.talk = null; if (!sound || !share().v) return; const ac = host.sound.kit.ac, s = ac.createBufferSource(), g = ac.createGain(), me = on; s.buffer = sound.v[i]; g.gain.value = VOICE * share().v; s.connect(g); g.connect(host.sound.kit.out); under(UNDER, .07);
    const at = ac.currentTime + (i ? .18 : .5); s.start(at); on.len = s.buffer.duration; const v = voice = { s, g }; on.talk = v; s.onended = () => { if (on !== me || voice !== v) return; voice = null; me.over = Math.max(me.over, .001); under(BETWEEN, .3); };
  }
  function hushAll() { if (!host.sound || !host.sound.kit.ac) return; const t = host.sound.kit.ac.currentTime; if (voice) { voice.g.gain.setTargetAtTime(0, t, .05); try { voice.s.stop(t + .3); } catch (e) { /* done already */ } voice = null; } if (song) { level.gain.cancelScheduledValues(t); level.gain.setTargetAtTime(0, t, .12); try { song.stop(t + .7); } catch (e) { /* done already */ } song = level = null; } }

  /* ---------------- settings and developer options ---------------- */
  const rows = seg => { const o = opt(); return `<div class="opt g-opt"><span>Pin-ups</span>${seg('girls', ['Off', 'On'], o.girls ? 1 : 0)}<span>Audio</span>${seg('girlsnd', ['Off', 'On'], o.girlsnd ? 1 : 0)}</div>`; };      // two switches on one line, so that Settings still fits a phone without scrolling
  const link = () => opt().dev ? ' &nbsp; <button class="link" data-go="dev">Developer options</button>' : '';
  /* something was chosen in Settings. True: the developer options are on the screen and have been drawn again, so Settings must not be */
  function chose(k) { if (k === 'girls' || k === 'girlfast' || k === 'girlsnd') { due = ready = null; turn++; } if (k === 'girls' || k === 'girlfast') again(); if (k !== 'girlfast') return false; card(); return true; }
  const clock = s => s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : 'any moment';
  function card() {
    const o = opt(), bag = String(o.girlbag || '').split(' ').filter(id => by[id]);
    host.ask(`${host.top('Developer options')}<div class="cols g-dev"><div>${host.more ? host.more() : ''}<button class="link" data-go="undev">Hide developer options</button></div><div><h3>Pin-ups</h3><div class="opt"><span>One every minute</span>${host.seg('girlfast', ['Off', 'On'], o.girlfast ? 1 : 0)}</div><div class="opt"><span>Next one in</span><b id="gLeft">${o.girls ? clock(left) : 'Pin-up breaks are off'}</b></div><div class="opt"><span>Not seen yet this round</span><b>${bag.length || 7} of 7</b></div>
      <h3>Bring one on now</h3><div class="g-pick">${GIRLS.map(q => `<button class="btn soft" data-go="bring" data-k="${q.id}">${q.name}</button>`).join('')}</div></div></div>`, 'wide'); clearInterval(card.t); card.t = setInterval(() => { const b = document.getElementById('gLeft'); if (!b) clearInterval(card.t); else if (opt().girls) b.textContent = clock(left); }, 500);
  }
  let taps = 0, lastTap = 0;
  function seven(e) { if (!e.target.closest || !e.target.closest('[data-seven]')) return; const t = performance.now(); taps = t - lastTap < 1500 ? taps + 1 : 1; lastTap = t; if (taps < 7) return; taps = 0; opt().dev = 1; host.keep(); card(); }
  function bring(id) { if (on || !by[id]) return Promise.resolve(false); due = null; return prepare(id).then(ok => { if (ok) show(id); return ok; }); }      // on top of whatever is open, and it is still open afterwards. She doesn't count as seen

  window.Girls = {
    init(h) { host = h; build(); again(); host.stage.addEventListener('click', seven); }, tick, tape, bring, rows, link, chose, card, back: () => !!on, undev() { const o = opt(); o.dev = 0; if (o.girlfast) { o.girlfast = 0; due = ready = null; turn++; again(); } host.keep(); },
    get active() { return !!on; }, get now() { return on && { id: on.id, pose: on.i, talking: !!voice, singing: !!song }; }, get song() { return level ? level.gain.value : 0; }, get left() { return left; }, set left(v) { left = v; }, get due() { return due; }, gap, leave, hurry, next, been, GIRLS, PICS, LIMITS: { LEAST, MOST, FAST }
  };
})();
