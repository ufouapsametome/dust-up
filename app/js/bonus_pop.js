/* Dust-Up 10.2: the pop-up that says a bonus level has opened. It is meant to be the loudest thing the game ever says to anybody: a padlock drops onto the screen, rattles, bursts open, and out come the news and a great many hairy balls.
     SPOILERS: the lines below give away what is in the bonus levels. The owner does not want to see them before the game shows them to him.

   WHEN. bonus.js opens a level (save.bon13[id] = 1: open, and nobody has been told) and calls B.fresh(). From then on tick() looks for a good moment, every frame:
     - on the winning card, once the hairy balls and the star have been counted: that is where nearly all of them are earned
     - in the middle of a level, for an Easter egg: as soon as nobody is aiming and nobody in the air could still use her power
     - on the map, for whatever was opened somewhere else (an update, a code from another phone), and in the next level if the player was too quick for us
     Never in a story, a lesson or a replay, nor while a cutaway, a pin-up girl or another card is on (busy() in main.js).
     As soon as somebody has seen it, bon13[id] is 2, and it never comes back. While it is on, frame() in main.js does nothing else, so the level stands still and goes on from the very same moment.
   WHAT. LINES has one line for each level. What was collected for it is worked out here (why), and an Easter egg says its own piece (title, in bonus.js).
   SEVERAL AT ONCE come one after the other in the same pop-up, with a way out for whoever has had enough. Play one of them, and the rest wait for the next good moment.
   The test scripts set window.BONUS_OFF. To see one without earning it: Settings, seven taps on the version number, Show me one; or B.sample(). */
(function () {
  'use strict';
  const B = window.Bonus13, Levels = window.Levels, Art = window.Art, Sound = window.Sound, ALL = Levels.bonus13.ALL, byId = Object.fromEntries(ALL.map(d => [d.id, d]));

  const LINES = {
    bx1: 'You’ve got great balls, and a lot of them. We found a machine to put them in.',
    bx2: 'Three moves and it’s all over. Nobody’s judging.',
    bx3: 'You poked something you shouldn’t have, and for once it paid off.',
    bx4: 'Dinner’s on us. The lights are off, so watch where you put your mouth.',
    bx5: 'Your prize is a chin. You’ll want to wash your hands afterward.',
    bx6: 'You’ve racked up enough balls to open a pool hall. So we opened one.',
    bx7: 'You finally found somebody who’ll go down for as long as you like.',
    bx8: 'Congratulations. We’re so sorry.',
    bx9: 'Something’s moving in those pants. It’s hungry, and it answers to you now.',
    bx10: 'We unlocked it, and then we lost it. Let us know if it turns up.',
    bx11: 'Go take a good, long look at your reflection. She’s been talking about you.',
    bx12: 'You’ve earned a little something to take the edge off. Avoid eye contact.',
    bx13: 'Excuse you. That one opened a door. Now somebody should open a window.',
    bx14: 'You took every hairy ball on the reef. Let’s see how they look without the hair.',
    bx15: 'Dinner is served. Let somebody else go first.',
    bx16: 'Nobody has balls like that without cheating. We’ll need to see some proof.',
    bx17: 'You deserve a nice cream pie. Relax, it’s only dessert.',
    bx18: 'One more D than you’re used to, and it’s coming right at your face.',
    bx19: 'Good things come to those who hold it. This one’s still coming.',
    bx20: 'You sat through all that smut with your pants on. Stay for the credits.',
    bx21: 'The spirits knew you’d get this one. They didn’t want to spoil it for you.',
    bx22: 'You’ve been serviced for a whole campaign. It’s time to leave a tip.',
    bx23: 'You’re rolling in stars, and she noticed. She’s only here for the money.',
    bx24: 'There’s something very big that we’ve all been avoiding. No, not that.',
    bx25: 'Congratulations, you’ve unlocked tomorrow! It’s today again.',
    bx26: 'You cleaned out the whole heap, and you’re still single. We made you a profile.',
    bx27: 'You’ve reached all the way to the back of the fridge. Part them gently.',
    bx28: 'A dark, narrow opening lies before you. It says ENTER.',
    bx29: 'Wrong direction, right idea. Somebody’s pitching a tent over it.',
    bx30: 'Your number’s up. It’s the good one.',
    bx31: 'No dinner, no breakfast, no phone calls. Just how you like it.',
    bx32: 'They’re four inches away, and they’d love to meet you. Hide your credit card.',
    bx33: 'Top or bottom? You’ve earned a little of both.',
    bx34: 'By tapping either button you agree to everything. You should really read these.',
    bx35: 'You looked in the box. Curiosity killed it, and also didn’t.',
    bx36: 'You’re on top now! Tell five friends. And don’t call it a pyramid.',
    bx37: 'At last, somebody who’ll do whatever you do. This is going to be a mess.',
    bx38: 'Your package has arrived. It’s big, it’s heavy, and somebody put it in wrong.',
    bx39: 'You have one new message. It’s from an eggplant. He seems nice.',
    bx40: 'You closed an ad and got a game. That has never happened to anybody before.',
    bx41: 'You cleaned out The Lower Intestine, so the market’s moving. Buy low, blow high.',
    bx42: 'Hooray! (Not so loud. She’s got a book, and she’s not afraid to use it.)',
    bx43: 'Every ball in the lodge is yours. Throw your keys in the bowl and see who bites.',
    bx44: 'It’s not a stain, it’s an exhibit. And you may touch it.',
    bx45: 'Somewhere a robot said “ouch” and doesn’t know why. Let’s do it again.',
    bx46: 'We found you a room. There’s already somebody in it, but there always is.',
    bx47: 'It works almost every time, if you’re quick. Good luck.',
    bx48: 'You drank the bar dry, and now you’re drawing on the napkins. They’re pretty good!'
  };
  /* what stands in front of the light, by campaign: [bright, dark] */
  const RAYS = [['#e8483a', '#7a1420'], ['#7a5ad0', '#2c1a60'], ['#2f9a94', '#0f4450'], ['#a050d0', '#401468'], ['#5fa03a', '#234a18'], ['#e08030', '#7a3014'], ['#e04a78', '#701434'], ['#b8804a', '#54301a'], ['#b85cc0', '#4c1c5c']];
  const SAMPLE = { sample: 1, c: 0, name: 'The Test Hole', why: 'You found the button for this', line: 'This isn’t a real one. The real ones have better jokes.', where: 'It isn’t anywhere. Go and earn one.' };

  const place = d => Levels.WORLDS[d.world].name, low = s => s.replace(/^The /, 'the ');
  /* what it was opened with. n: how many there are of them */
  const why = d => { const [what, w] = d.by; if (what === 'egg') { const E = Object.values(B.EGGS).find(e => e.opens === w); return E ? E.title : 'You found something'; } const n = B.count(d, host.world())[1], at = w === undefined ? host.camps[d.c].name : Levels.WORLDS[w].name; return what === 'pom' ? `You got all ${n} hairy balls in ${low(at)}` : `You got all ${n} stars in ${low(at)}`; };
  const page = d => d.sample ? d : { id: d.id, c: d.c, name: d.name, why: why(d), line: LINES[d.id], where: `It’s in ${place(d) === 'Crusty Sock Drawer' ? 'the ' : ''}${low(place(d))}, at the very end of ${low(host.camps[d.c].name)}.` };

  /* ---------------- the pictures: a padlock with feelings, and whoever has come to cheer ---------------- */
  const INK = '#2a1230', LOCK = `<svg viewBox="-20 -20 340 420" aria-hidden="true"><g class="sh"><path d="M66 190V112a84 84 0 0 1 168 0V272" fill="none" stroke="${INK}" stroke-width="62"/><path d="M66 190V112a84 84 0 0 1 168 0V272" fill="none" stroke="#aebfd0" stroke-width="40"/><path d="M58 186V112a92 92 0 0 1 60 -84" fill="none" stroke="#eef6ff" stroke-width="11" stroke-linecap="round"/><path d="M243 262V120" fill="none" stroke="#7d90a8" stroke-width="13"/></g>
    <rect x="8" y="164" width="284" height="222" rx="42" fill="${INK}"/><rect x="19" y="175" width="262" height="200" rx="33" fill="#f2b22c"/><path d="M281 208V342a33 33 0 0 1 -33 33H52a33 33 0 0 1 -31 -22c60 12 170 14 220 -26c22 -18 30 -60 28 -130z" fill="#c97a1a"/><path d="M36 246v-32a22 22 0 0 1 22 -22h72" fill="none" stroke="#ffe79a" stroke-width="13" stroke-linecap="round"/>
    ${[[42, 352], [258, 352], [258, 198]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#8a4a12" stroke="${INK}" stroke-width="5"/>`).join('')}
    <g class="shut"><path d="M78 222l52 20M222 222l-52 20" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><ellipse cx="106" cy="256" rx="17" ry="15" fill="${INK}"/><ellipse cx="194" cy="256" rx="17" ry="15" fill="${INK}"/><circle cx="111" cy="251" r="5" fill="#fff"/><circle cx="199" cy="251" r="5" fill="#fff"/><path d="M150 280a20 20 0 0 1 12 36l8 34h-40l8 -34a20 20 0 0 1 12 -36z" fill="${INK}"/></g>
    <g class="open"><ellipse cx="66" cy="292" rx="24" ry="15" fill="#ff7a6a" opacity=".75"/><ellipse cx="234" cy="292" rx="24" ry="15" fill="#ff7a6a" opacity=".75"/><path d="M76 252q28 -44 56 0M168 252q28 -44 56 0" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M92 276H208c4 62 -26 90 -58 90s-62 -28 -58 -90z" fill="${INK}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><path d="M104 282h92v13h-92z" fill="#fff"/><path d="M118 340c8 -26 56 -26 64 0c-6 14 -18 20 -32 20s-26 -6 -32 -20z" fill="#ff5a7a"/><path d="M150 330v22" stroke="#c2304e" stroke-width="6" stroke-linecap="round"/></g></svg>`;
  /* the edge of the burst: two rounds of points, no two of them alike. The same every time */
  const burst = (() => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, ring = (rx, ry, d) => { let p = ''; const n = 30; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, k = i % 2 ? 1 - d - r() * .02 : 1 + r() * .05; p += `${i ? 'L' : 'M'}${(500 + Math.cos(a) * rx * k).toFixed(1)},${(320 + Math.sin(a) * ry * k).toFixed(1)}`; } return p + 'Z'; }; const a = ring(462, 290, .115); return `<svg viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true"><path d="${a}" fill="#781912" transform="translate(9 13)"/><path d="${a}" fill="#f8cf49" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="500" cy="320" rx="414" ry="257" fill="#c82e20" stroke="${INK}" stroke-width="7"/><ellipse cx="500" cy="320" rx="398" ry="241" fill="#fff0c9"/><ellipse cx="500" cy="320" rx="382" ry="226" fill="none" stroke="#c82e20" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/></svg>`; })();
  const STAR = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#f8cf49" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>`);
  const cheer = (c, k) => { const q = c.getContext('2d'), z = c.width = c.height = 220, r = window.Sim.BUNNY[k].r, s = z / 1.95, at = (sp, x, y, a) => { q.save(); q.translate(z / 2 + x * s, z * .7 + y * s); q.rotate(a); q.drawImage(sp.c, -sp.w / 2 * s, -sp.h / 2 * s, sp.w * s, sp.h * s); q.restore(); }, ears = f => { for (const [ex, ey, er, e, front] of Art.EARS[k]) if (!!front === f) at(Art.ear(k, e), ex, ey, er); }; ears(false); at(Art.body(k, r), 0, 0, 0); at(Art.face(k, r, 'happy'), 0, 0, 0); ears(true); };

  /* ---------------- what it sounds like: a drum roll, a bang, the band, the jackpot, and one of them could not hold it ---------------- */
  { const { S, tone, puff, rand } = Sound.kit, brass = (F, at, len, v = .06) => F.forEach(f => { tone(f, f, len, v, 'sawtooth', at); tone(f * 1.004, f * 1.004, len, v * .5, 'square', at); tone(f / 2, f / 2, len, v * .7, 'triangle', at); });
    Object.assign(S, {
      drumroll13() { for (let i = 0; i < 20; i++) puff(rand(240, 420), 160, .05, .5 + i * .06, 'bandpass', 1.4, i * .036); tone(120, 210, .72, .2, 'triangle'); },
      jackpot13() {
        puff(2400, 300, .22, .7, 'bandpass', .8); puff(140, 50, .5, .7, 'lowpass'); tone(200, 46, .3, .38, 'sine');
        brass([392, 494, 587], .06, .13); brass([392, 494, 587], .24, .1); brass([392, 494, 587], .36, .1); brass([523, 659, 784], .48, .3); brass([440, 587, 698], .82, .16); brass([523, 659, 784, 1046], 1, .8, .068); puff(5200, 7800, .7, .3, 'highpass', 1, 1);
        for (let i = 0; i < 26; i++) { const f = [1568, 1760, 2093, 2637][i % 4] * rand(.985, 1.015); tone(f, f, .07, .07, 'square', .5 + i * .062 + rand(0, .02)); }
      },
      encore13() { puff(2400, 300, .14, .9, 'bandpass', .8); tone(200, 60, .2, .32, 'sine'); brass([523, 659, 784], .04, .1); brass([659, 784, 1046], .16, .42); for (let i = 0; i < 9; i++) tone(2093, 2093, .06, .06, 'square', .2 + i * .06); }
    }); }

  /* ---------------- on the stage ---------------- */
  let host = null, el = null, on = null, news = false, calmFor = 0;
  const q = s => el.querySelector(s);
  B.init = h => { host = h; news = true; build(); };
  B.fresh = () => { news = true; };
  function build() {
    el = document.createElement('section'); el.id = 'pop13'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Bonus level unlocked');
    el.innerHTML = `<div class="p-veil"></div><div class="p-rays"><i></i></div><div class="p-rain"></div><div class="p-set"><div class="p-burst">${burst}</div><div class="p-text"><small class="p-why"></small><strong class="p-name"></strong><p class="p-line" aria-live="polite"></p><p class="p-where"></p><div class="p-acts"><button type="button" class="btn soft" data-p="later"></button><button type="button" class="btn main" data-p="play">Play it now</button></div></div><h2><b>Bonus level</b> <b>unlocked!</b></h2><div class="p-crowd"></div><div class="p-lock">${LOCK}</div><button type="button" class="p-skip" data-p="enough"></button></div><div class="p-rain near"></div>`;
    host.stage.appendChild(el);
    for (const t of ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'wheel', 'touchstart', 'touchmove', 'click']) el.addEventListener(t, e => { e.stopPropagation(); if (t === 'touchmove' && e.cancelable) e.preventDefault(); if (t === 'click') tapped(e); }, { passive: t !== 'touchmove' });          // the game never feels any of it
    addEventListener('keydown', e => { if (!on || e.key === 'Tab') return; e.stopImmediatePropagation(); e.preventDefault(); if (e.repeat) return; if (e.key === 'Escape') B.back(); else if (e.key === 'Enter' || e.key === ' ') { const b = document.activeElement; if (ready()) act(b && b.dataset && b.dataset.p && el.contains(b) ? b.dataset.p : 'play'); else hurry(); } }, true);
    addEventListener('resize', () => { if (on) fit(); });
  }
  /* the name as large as its two lines can hold, and no larger than looks good */
  function fit() { const n = q('.p-name'), t = q('.p-text'); for (let z = 3; z >= 1.5; z -= .1) { n.style.fontSize = z + 'em'; if (n.scrollWidth <= n.clientWidth + 1 && n.offsetHeight <= parseFloat(getComputedStyle(t).fontSize) * 3.3) break; } }
  const ROLL = .82;          // seconds from the padlock's landing to the bang
  function show(list, o = {}) {
    if (host.freeze) host.freeze(); on = { list, i: -1, t: 0, open: false, sample: !!o.sample, mid: !!o.mid, stage: 'in' };
    const crowd = q('.p-crowd'); crowd.textContent = ''; for (const k of host.crowd()) { const c = document.createElement('canvas'); try { cheer(c, k); crowd.appendChild(c); } catch (e) { /* one fan fewer */ } }
    el.classList.remove('off', 'open', 'ready', 'next'); el.classList.toggle('calm', !!host.calm); turn(0); el.hidden = false; void el.offsetWidth; el.classList.add('on'); fit();
    Sound.duck(true); if (host.calm) { bang(); return; } Sound.go('drumroll13'); host.buzz([12, 40, 12, 40, 12, 40, 12, 40, 12]);
  }
  function turn(i) {
    on.i = i; on.t = 0; const d = on.list[i], p = page(d), n = on.list.length, [a, b] = RAYS[p.c] || RAYS[0]; el.style.setProperty('--ray', a); el.style.setProperty('--dark', b);
    if (!d.sample) { host.save().bon13[d.id] = 2; host.keep(); }
    q('.p-why').textContent = p.why; q('.p-name').textContent = p.name; q('.p-line').textContent = p.line; q('.p-where').textContent = p.where;
    const more = i < n - 1; q('[data-p=later]').textContent = more ? `Next (${i + 2} of ${n})` : on.sample ? 'Seen enough' : on.mid ? 'Let me finish first' : 'Not now, I have a headache'; q('[data-p=play]').hidden = on.sample; const s = q('.p-skip'); s.hidden = !more; s.textContent = `That’ll do. I’ll find the other ${n - i - 1 > 1 ? n - i - 1 + ' ' : ''}myself`;
  }
  function bang() { on.open = true; on.t = 0; el.classList.add('open'); host.buzz([90, 40, 30, 30, 30, 30, 60]); Sound.go('jackpot13'); if (!host.calm) rain(38); const me = on; setTimeout(() => { if (on === me && me.stage === 'in') Sound.go('fart13', .25); }, 2150); }
  const ready = () => !!on && on.stage === 'in' && on.open && on.t > (host.calm ? .5 : on.i ? .5 : .95);          // so that a tap meant for the game does not land on a button
  /* most of it flies up behind the burst, so that the words can be read. Six of them go off right in front, and are gone before the words are there */
  function rain(n) {
    const [far, near] = el.querySelectorAll('.p-rain'); far.textContent = near.textContent = ''; const r = (a, b) => a + Math.random() * (b - a), ball = host.pic('pom'); for (let i = 0; i < n; i++) { const e = document.createElement(i % 3 === 2 ? 'i' : 'img'), a = r(-2.9, -.24), v = r(9, 27); if (i % 3 !== 2) { e.src = i % 3 ? STAR : ball; e.alt = ''; e.draggable = false; } else e.style.background = ['#c82e20', '#f8cf49', '#2f9a94', '#fff8e7', '#e04a78'][i % 5];
      for (const [k, w] of [['x', Math.cos(a) * v + 'em'], ['y', Math.sin(a) * v * .62 + 'em'], ['r', r(-540, 540) + 'deg'], ['z', r(.8, 1.7)], ['d', i < 6 ? r(.7, .95) + 's' : r(1.6, 3.4) + 's'], ['w', r(0, .16) + 's']]) e.style.setProperty('--' + k, w); (i < 6 ? near : far).appendChild(e); }
  }
  function step(dt) { on.t += dt; if (!on.open) { if (on.t > ROLL + .3) bang(); return; } if (ready() && !el.classList.contains('ready')) { el.classList.add('ready'); const b = q('[data-p=play]'); (b.hidden ? q('[data-p=later]') : b).focus({ preventScroll: true }); } }
  function hurry() { if (on && !on.open && on.t > .35) bang(); }
  function tapped(e) { if (!on || on.stage !== 'in') return; const b = e.target.closest('button'); if (!on.open) { hurry(); return; } if (b && ready()) { Sound.go('ui'); act(b.dataset.p); } }
  function act(what) {
    const d = on.list[on.i]; if (what === 'later' && on.i < on.list.length - 1) { turn(on.i + 1); el.classList.remove('next', 'ready'); void el.offsetWidth; el.classList.add('next'); fit(); Sound.go('encore13'); host.buzz([40, 30, 40]); if (!host.calm) rain(16); return; }
    if (what === 'enough') { for (const o of on.list) if (!o.sample) host.save().bon13[o.id] = 2; host.keep(); }
    leave(what === 'play' && !d.sample ? d : null);
  }
  function leave(go) {
    on.stage = 'out'; const me = on; el.classList.add('off'); el.classList.remove('on'); host.buzz(20);
    setTimeout(() => { if (on !== me) return; el.hidden = true; el.classList.remove('off', 'open', 'ready', 'next'); for (const e of el.querySelectorAll('.p-rain,.p-crowd')) e.textContent = ''; on = null; calmFor = 0; if (go) host.play(Levels.index(go.id)); host.resume(!!go); }, host.calm ? 40 : 260);
  }
  /* once a frame. True: it is on, so do nothing else */
  B.tick = dt => {
    if (!host) return false; if (on) { if (on.stage === 'in') step(dt); return true; }
    if (!news || window.BONUS_OFF || document.hidden) return false; if (host.busy()) { calmFor = 0; return false; } calmFor += dt; if (calmFor < host.wait()) return false;
    const S = host.save().bon13 || {}, L = ALL.filter(d => S[d.id] === 1); news = false; calmFor = 0; if (!L.length) return false; show(L, { mid: host.mid() }); return true;
  };
  B.back = () => { if (!on) return false; if (!on.open) hurry(); else if (ready()) act('later'); return true; };
  B.sample = () => { if (!host || on) return false; show([SAMPLE], { sample: 1 }); return true; };
  B.LINES = LINES;
  Object.defineProperty(B, 'up', { get: () => !!on }); Object.defineProperty(B, 'now', { get: () => on && { id: on.list[on.i].id, i: on.i, of: on.list.length, open: on.open, ready: ready(), mid: on.mid } });
})();
