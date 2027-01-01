/* Dust-Up: Total Rectall, everything main.js wants to know about the seventh campaign. Its row on the campaign screen, its words, its lessons, its secrets, and what each of its events looks and sounds like.
   main.js asks for these in a handful of places (HOOKS.md lists them). The rules are in rectall_rules.js, the forts in rectall_levels.js, the pictures in rectall_art.js, the sounds in rectall_sound.js, the story in rectall_story.js. */
(function () {
  'use strict';
  const { sin, cos, PI, min, max, abs } = Math, TAU = PI * 2, C = 6, R0 = 24, W0 = Levels.WORLDS.findIndex(w => w.key === 'rectall'), IDS = Array.from({ length: 20 }, (_, i) => 'tr' + (i + 1)), any = a => a[Math.random() * a.length | 0];
  const END = 50, TALE = 51;                                                    // scene numbers: 48 and 49 are the two campaign prizes, 50 the ending, 51 to 54 the four arrivals, 196 to 211 the shows

  /* ---------------- words ---------------- */
  const TEACH = {
    quickie: ['Meet Quickie', 'Tap and he comes and goes at once. He shoots ahead, and a double of him stays behind. Robots fall for the double.'],
    rebound: ['Meet Rebound', 'Walls don’t slow her down. Tap and she turns around in midair and flies back the way she came, to her ex.'],
    plowboy: ['Meet Plowboy', 'He charges at the first thing he sees, over anybody in between. His front is armor. His ass is not.'],
    pills: ['Read the label', 'Fly into a pill to swallow it. Blue makes you hard: big, heavy, straight through plaster. Red gives you the runs: fast and dead straight.'],
    recall: ['Press Recall', 'Hit the button, and everything with a pink sticker flies back to where it came from. Flat, if you’re standing in the way.'],
    cab: ['Take the Handy Cab', 'Land in the back seat. He drives to the end of the road, over anybody, and throws you out. No tip.'],
    wife: ['Meet Trophy Wife', 'She slides away from any bunny, real or not, and she’s had so much work done that you bounce right off. Drop something on her.'],
    xgate: ['Mind the X-ray', 'Fly through the scanner and you’re nothing but bones for a second. Bones slip right through bars.'],
    patdown: ['Meet Officer Pat Down', 'He flies over to frisk any double he sees. Whoever is under his scanner is all bones. Robots too.'],
    head: ['Two inches', 'Touch the head and it talks. Small robots have to come and look. Then it goes off.'],
    dome: ['Mars sucks', 'Break the glass and Mars sucks for two seconds. Plowboy can hold on, unless he’s chasing something.'],
    gas: ['Pass the gas', 'The vents share one pipe. Sit on one and the others blow harder. Heavy bunnies make the best plugs.'],
    peep: ['Insert a quarter', 'Hit the slot and the shutters go up. Leave a double outside, and they lean out to look. Then the shutters drop.'],
    fupa: ['Rub Fupa', 'Brush against Fupa after you’ve tapped, and you can tap once more. He loves it. His sister rolls her eyes.'],
    drilldo: ['Meet Drilldo', 'He bores through the soft rock to any double he sees. Whatever was sitting on that rock comes down.'],
    cradle: ['Cradle the ball', 'Get the glowing ball into the cradle and the whole planet lets one rip. Everybody goes up.'],
    console: ['Two up, one off to the side', 'Only Shocker can work this panel. Tap near it and gravity goes light, so everybody flies farther. Zapping the robots does nothing. They wear rubbers.'],
    clench: ['Governor Clenchhagen', 'He’s been holding it in for years. Leave a double on a vent and he swallows it, gas and all. Fill him up.']
  };
  const item = f => lv => lv.items.some(f), bot = k => lv => lv.bots.some(o => o.k === k), style = s => item(o => o.style === s), kind = k => item(o => o.k === k);
  const NEEDS = { plowboy: bot('plowboy'), pills: kind('pill'), recall: style('recall'), cab: kind('cab'), wife: bot('wife'), xgate: style('xgate'), patdown: bot('patdown'), head: kind('head'), dome: kind('domepane'), gas: lv => style('gasvent')(lv) && !bot('clench')(lv), peep: style('coinslot'), fupa: style('fupa'), drilldo: bot('drilldo'), cradle: style('cradle'), console: style('console'), clench: bot('clench') };
  const SECRETS = {
    delay: ['Flight risk', 'The departures board at Rectall never changes. Give it a slap.'],
    moons: ['Full moon', 'There are two moons over Mars customs. One of them is not a moon.'],
    cage: ['Kept in a cage', 'There’s a cage hanging in Venereal Heights. Somebody paid extra for it.'],
    finger: ['Pull my finger', 'There’s a sign in The Shaft about a finger. You were told not to.']
  };

  /* ---------------- what each event looks and sounds like. K is a small box of tools that main.js hands over ---------------- */
  const GAS = ['#d8ff8a', '#a8e05a', '#f0ffc0'], LIGHT = '#8ff4ff', PINK = '#ff6ab8', GOLD = '#ffe28a';
  const puffs = (K, x, y, n, v, r, C, up = 0) => { for (let i = 0; i < n; i++) { const a = K.rand(0, TAU), q = v * Math.sqrt(Math.random()); K.add({ k: 'puff', x, y, vx: cos(a) * q, vy: sin(a) * q + up, r: r * K.rand(.6, 1.3), gr: r * 1.6, t: 0, life: K.rand(.4, 1), c: C[i % C.length], drag: 3 }); } };
  const ring = (K, x, y, c, gr = 1.6, life = .35, r = .3, late = 0) => K.add({ k: 'ring', x, y, r, gr, t: -late, life, c }), sparks = (K, x, y, n, v, c) => { for (let i = 0; i < n; i++) { const a = K.rand(0, TAU), q = v * K.rand(.4, 1); K.add({ k: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q, t: 0, life: K.rand(.2, .5), c, drag: 3 }); } };
  const face = (K, id, m, s) => K.faces.set(id, [m, K.clock + s]), shake = (K, v) => { K.cam.shake = max(K.cam.shake, v); }, all = (K, m, s) => { for (const o of K.sim.bots) if (!o.out) face(K, o.id, m, s); };
  const EV = {
    ghost(K, e) { K.go('ghost9'); K.buzz([10, 24, 10]); ring(K, e.x, e.y, LIGHT, 1.5); sparks(K, e.x, e.y, 10, 5, LIGHT); if (K.once('gh', 1.2)) K.say(e.x, e.y + 1.1, any(['Coming!', 'Going!', 'Be right there', 'Miss me?']), .6, LIGHT); },
    fade(K, e) { K.go('fade9'); sparks(K, e.x, e.y, 8, 3, LIGHT); ring(K, e.x, e.y, LIGHT, -.4, .2, .8); },
    kick(K, e) { K.go('kick9'); K.buzz(20); ring(K, e.x, e.y, PINK, 1.2); K.dust(e.x, e.y - .3, 5, 2.4, .2, '#ffd6ea'); },
    bank(K, e) { K.go('bank9', e.n); K.buzz(12); ring(K, e.x, e.y, '#ffffff', .8, .22); if (e.n > 1) K.say(e.x, e.y + .7, e.n + ' exes', .5, '#ffd6ea'); },
    spot(K, e) { K.go('spot9'); face(K, e.id, 'mad', 1.2); K.say(e.x, e.y + .9, '!', 1, '#ffe14a'); },
    turn(K, e) { K.go('beep9'); },
    huh(K, e) { face(K, e.id, 'look', 1.6); if (e.x !== undefined) { K.go('huh'); K.say(e.x, e.y + .9, any(['?', 'Huh?', 'Where’d he go?']), .7, '#fff6e2'); } },
    bonk(K, e) { K.go('bonk9'); K.buzz(24); shake(K, .16); face(K, e.id, 'ouch', .7); K.dust(e.x, e.y, 5, 2.4, .2); K.say(e.x, e.y + .8, 'Bonk', .6, '#fff6e2'); },
    clang(K, e) { if (!K.loud()) return; K.go(e.glass ? 'glass9' : 'clang'); sparks(K, e.x, e.y, 6, 5, '#fff3b0'); face(K, e.id, 'smug', .8); },
    clash(K, e) { K.go('clash9'); K.buzz(50); shake(K, .34); sparks(K, e.x, e.y, 16, 8, '#fff3b0'); K.say(e.x, e.y + 1.1, any(['Sword fight!', 'Head to head!']), .7, GOLD); },
    thunk(K, e) { K.go('thunk9'); K.dust(e.x, e.y, 4, 1.6, .16, '#f4eee2'); if (K.once('th', 2)) K.say(e.x, e.y + .8, any(['Not hard enough', 'Too soft', 'Happens to everybody']), .56, '#fff6e2'); },
    bones(K, e) { if (K.once('bo' + e.id, .5)) { K.go('xray9'); ring(K, e.x, e.y, LIGHT, 1.1, .3); if (e.bunny) { K.buzz(16); K.say(e.x, e.y + .9, any(['Boned!', 'All bone!', 'See-through!']), .6, LIGHT); } } },
    pill(K, e) { const b = e.hue === 'blue'; K.go('gulp9', b); K.buzz([12, 30, 30]); ring(K, e.x, e.y, b ? '#7ac0ff' : '#ff8a80', 1.6); sparks(K, e.x, e.y, 10, 5, b ? '#9adcff' : '#ffb0a0'); K.say(e.x, e.y + 1.1, b ? any(e.bunny ? ['Rock hard!', 'Is that for me?', 'Call a doctor!'] : ['Oh no', 'It’s growing!']) : any(e.bunny ? ['Got the runs!', 'Can’t hold it!'] : ['Gurgle...', 'Uh-oh', 'Which way’s the john?']), .8, b ? '#bfe4ff' : '#ffc9c0'); if (!e.bunny) face(K, e.id, 'eek', 2); },
    nurse(K, e) { K.go('nurse9'); K.buzz(20); K.say(e.x, e.y + 1, any(['Nurse!', 'Open wide', 'This one goes in back']), .7, '#ffffff'); },
    burst(K, e) { K.go('bang'); K.buzz([60, 20, 40]); shake(K, .5); puffs(K, e.x, e.y, 22, 9, .4, ['#bfe4ff', '#ffffff', '#7ac0ff']); ring(K, e.x, e.y, '#ffffff', 5, .32, .4); K.say(e.x, e.y + 1.2, 'POP!', 1.2, '#bfe4ff'); },
    recall(K, e) { K.go('rewind9', e.none); K.buzz([20, 20, 20, 20, 40]); K.say(e.x, e.y + 1.1, e.none ? any(['Nothing to forget', 'Forget what?']) : any(['Rewind!', 'Take it back!', 'Oh, that. Right']), .8, PINK); if (!e.none) shake(K, .12); },
    back(K) { K.go('back9'); K.buzz(30); shake(K, .18); },
    fare(K, e) { K.go('cabdoor9'); K.buzz(14); K.say(e.x, e.y + 1.7, any(['Where to?', 'Exact change only', 'No funny business', 'Hands and feet inside']), .56, '#ffe98a'); },
    drive(K, e) { K.go('cab9'); K.buzz([20, 10, 20]); puffs(K, e.x - 1.4, e.y - .4, 6, 2, .24, ['#efe2cf', '#cfc3e6']); },
    brake(K, e) { K.go('brake9'); K.buzz(30); shake(K, .2); K.dust(e.x, e.y + .1, 9, 3.4, .28); },
    eject(K, e) { K.say(e.x, e.y + 1.6, any(['No tip?!', 'Get out!', 'Five stars, please!', 'This is you!']), .7, '#ffe98a'); },
    home(K) { K.go('honk9'); },
    talk(K, e) { K.go('head9', 0); K.buzz(20); },
    word(K, e) { K.go('head9', e.n); K.say(e.x, e.y + 1.05, ['TWO...', '...INCHES', 'TWO...', 'INCHES!!'][e.n % 4], .6 + e.n * .1, e.n > 2 ? '#ff8a7a' : '#ffe9c8'); },
    nosy(K, e) { face(K, e.id, 'look', 4); },
    boom(K, e) { K.go('bang'); K.buzz([70, 20, 40]); shake(K, .55); puffs(K, e.x, e.y, 26, 10, .42, ['#ffe28a', '#ff8a3c', '#e8413c', '#ffd2ae']); sparks(K, e.x, e.y, 14, 12, '#fff3b0'); ring(K, e.x, e.y, GOLD, 5, .3, .4); K.say(e.x, e.y + 1.2, any(['BOOM!', 'And a half!']), 1.1, GOLD); },
    leak(K, e) { K.go('leak'); K.buzz([60, 40, 60, 40, 60]); shake(K, .5); all(K, 'eek', 2.4); K.say(e.x, e.y - 1.2, any(['Who opened that?', 'Mars sucks!', 'Hold on to something!']), .8, '#dff4ff'); },
    lid(K, e) { K.go('lid9'); K.buzz(40); shake(K, .28); K.dust(e.x, e.y, 10, 4, .2); },
    plug(K, e) { K.go('plug9', 1); K.buzz(20); if (K.once('pl', 1)) K.say(e.x, e.y + 1.3, any(['Pffft', 'Plugged', 'Seat’s taken']), .6, GAS[0]); },
    unplug(K, e) { K.go('plug9', 0); puffs(K, e.x, e.y + .3, 6, 3, .22, GAS, 2); },
    coin(K, e) { K.go('coin9'); K.buzz([14, 30, 14]); ring(K, e.x, e.y, '#ffd35c', 1.2); K.say(e.x, e.y + .9, any(['Ka-ching!', 'Show time!', 'Three minutes, pal']), .7, '#ffd35c'); },
    peep(K, e) { if (K.once('pe', .3)) K.go('peep9'); },
    lean(K, e) { face(K, e.id, 'up', 4); if (K.once('le', .8)) K.say(e.x, e.y + .8, any(['Ooh', 'Is that him?', 'Hello, sailor']), .5, '#ffd6ea'); },
    chop(K, e) { if (K.once('ch', .1)) K.go('chop9'); K.dust(e.x, e.y - .8, 4, 2, .16); if (e.n) { K.buzz(50); shake(K, .3); K.say(e.x, e.y + .9, any(['Show’s over!', 'Mind your head!', 'Snip!']), .8, PINK); } },
    dig(K, e) { K.go('dig9'); K.buzz(10); shake(K, .07); K.chips({ mat: 'rock9', w: min(1.2, e.w), h: min(1, e.h), a: e.a }, e.x, e.y, 0, 0, 7); puffs(K, e.x, e.y, 3, 2, .22, ['#d8986a', '#b87040']); },
    dugout(K, e) { K.go('huh'); face(K, e.id, 'look', 1.4); },
    sore(K, e) { K.go('bonk9'); K.buzz(40); shake(K, .3); sparks(K, e.x, e.y, 14, 7, '#fff3b0'); K.say(e.x, e.y + 1, any(['My back!', 'Rock bottom!']), .7, GOLD); },
    rub(K, e) { K.go('rub9'); K.buzz([20, 20, 20, 20, 30]); ring(K, e.x, e.y, '#ffd98a', 1.6); for (let i = 0; i < 8; i++) K.add({ k: 'star', x: e.x, y: e.y, vx: K.rand(-3, 3), vy: K.rand(0, 4), r: K.rand(.1, .2), t: 0, life: .7, c: i % 2 ? '#ffd98a' : '#ffffff', drag: 2 }); K.say(e.x, e.y + 1.3, any(['Ooh, lower!', 'Again!', 'Open your behind!', 'Wake my sister!']), .7, '#ffd98a'); },
    reactor(K, e) { K.go('reactor9'); K.buzz([60, 40, 120]); shake(K, .7); ring(K, e.x, e.y, LIGHT, 7, .6, .5); ring(K, e.x, e.y, '#ffffff', 5, .5, .5, .12); sparks(K, e.x, e.y, 26, 11, LIGHT); all(K, 'eek', 4); K.say(e.x, e.y + 2, any(['Thar she blows!', 'Better out than in!']), 1.1, LIGHT); },
    light(K, e) { K.go('light9', e.on); K.buzz([20, 30, 20]); ring(K, e.x, e.y, LIGHT, 3, .5); shake(K, .2); K.say(e.x, e.y + 1.3, e.on ? any(['Light as a fart!', 'Feeling floaty']) : any(['Heavy again', 'Back to normal']), .8, LIGHT); if (e.on) all(K, 'eek', 1.6); },
    main(K, e) { K.go('main9', e.on); K.buzz([30, 30, 60]); shake(K, .3); ring(K, e.x, e.y, GAS[0], 3, .5); K.say(e.x, e.y + 1.3, e.on ? any(['Gas is on!', 'Something stirred']) : 'Gas is off', .8, GAS[0]); },
    gulp(K, e) { K.go('slurp9', e.gas); K.buzz(30); face(K, e.id, e.gas ? 'ouch' : 'smug', 1.4); K.say(e.x, e.y + 2.4, e.gas ? any(['Mmmf!', 'Glub!']) : any(['Just air', 'Burp']), .7, GAS[0]); },
    gauge(K, e) { K.go('gauge9', e.q); face(K, e.id, e.q > .6 ? 'eek' : 'mad', 2); K.say(e.x, e.y + 2.6, e.q > .8 ? 'He can’t hold it!' : e.q > .45 ? any(['Hold it... hold it...', 'Not now!']) : 'Rumble...', .7, GAS[0]); shake(K, .1 + e.q * .2); },
    letgo(K, e) { K.go('bigone9'); K.buzz([120, 30, 160, 30, 200]); shake(K, 1); puffs(K, e.x, e.y, 60, 15, .8, [...GAS, '#c8a03a']); for (let i = 0; i < 4; i++) ring(K, e.x, e.y, i % 2 ? '#ffffff' : GAS[0], 9 - i, .6, .6, i * .07); K.say(e.x, e.y + 2, 'PRRRRRRRT!', 1.7, GAS[0]); all(K, 'eek', 3); },
    dunk(K, e) { K.go('gurgle'); puffs(K, e.x, e.y, 8, 4, .2, ['#b8ff5a', '#5cc83a'], 3); K.say(e.x, e.y + .9, any(['Glub', 'Don’t drink that', 'Gargle']), .6, '#d8ff9a'); },
    shred(K, e) { K.go('shred9'); K.buzz(60); shake(K, .3); sparks(K, e.x, e.y, 18, 9, '#fff3b0'); K.say(e.x, e.y + 1, 'Shredded!', .8, GOLD); },
    dodge(K, e) { K.go('dodge9'); K.dust(e.x, e.y - .3, 4, 2, .16, '#ffffff'); face(K, e.id, 'smug', 1.2); if (K.once('do', 2.2)) K.say(e.x, e.y + .9, any(['Don’t touch the hair', 'Not my type', 'I have a headache', 'As if']), .52, '#ffd6ea'); },
    panic(K, e) { K.go('huh'); face(K, e.id, 'eek', 1.4); K.say(e.x, e.y + .9, any(['!!', 'One at a time!']), .7, '#ffd6ea'); },
    buff(K, e) { K.go('boing9'); K.buzz(20); ring(K, e.x, e.y, '#ffd6ea', 1); face(K, e.id, 'smug', 1.2); if (K.once('bu', 1.4)) K.say(e.x, e.y + .8, any(['Silicone!', 'All fake!', 'Boing!']), .6, '#ffd6ea'); }
  };
  EV.rubber = (K, e) => { if (K.once('rub' + e.id, 1.2)) face(K, e.id, 'smug', 1.4); if (K.once('rubbed', .5)) { K.go('boing9'); K.say(e.x, e.y + .9, any(['Rubbered up!', 'Safety first!', 'No glove, no love!']), .75, '#ffe27a'); } };
  EV.word.quiet = 1;

  /* ---------------- a finger on the scenery ---------------- */
  const SPOTS = K => [
    [R0, 1.6, 11.6, 3.6, () => { K.fx.delay = K.clock; K.go('board9'); K.say(1.6, 7.7, any(['DELAYED', 'STILL DELAYED', 'JUST LIKE YOUR DAD']), .8, '#ffd23f'); K.secret('delay'); }],
    [R0 + 1, 2.4, 13.6, 1.8, () => { K.fx.moon = K.clock; K.go('moon9'); K.say(7.2, 13, any(['Moon’s out!', 'Crack of dawn!']), .8, '#fff1d0'); K.secret('moons'); }],
    [R0 + 2, 22.65, 8.2, 1.9, () => { K.fx.cage = K.clock; K.go('cage9'); K.say(22.65, 9.6, any(['Harder!', 'I’ve been bad', 'I have him till nine']), .7, '#ffb0d8'); K.secret('cage'); }],
    [R0 + 3, 2.4, 10.8, 3, () => { K.fx.fing = (K.fx.fing || 0) + 1; K.go('hit', 'metal', 5); if (K.fx.fing >= 3) { K.fx.fing = 0; K.go('toot9'); K.cam.shake = max(K.cam.shake, .6); K.buzz([60, 30, 120]); for (let i = 0; i < 24; i++) K.add({ k: 'puff', x: K.rand(-6, 28), y: .2, vx: K.rand(-1, 1), vy: K.rand(1.5, 4), r: K.rand(.3, .7), gr: 1, t: -K.rand(0, .5), life: K.rand(.8, 1.6), c: GAS[i % 3], drag: 1 }); K.say(6, 7.6, 'Excuse the planet', .9, GAS[0]); K.secret('finger'); } }]
  ];

  /* ---------------- something in the background ---------------- */
  function odd(r, t, K) {
    const g = K.g, c = K.clock, F = K.fx, Art = window.Art; if (K.screen === 'scene') return;
    if (r === R0) { if (t >= 0) { const x = 36 - t * 3.2; if (x > -13) { g.globalAlpha = .72; K.stamp(Art.item({ k: 'cab', w: 2.8, h: 1.15, spec: { back: 1 }, mood9: 1 }), x, 3.32 + abs(sin(c * 13)) * .02, 0, .4); g.globalAlpha = 1; } }/* a long way off, on the other platform */ if (F.delay && c - F.delay < 2.4) { K.flat(); g.fillStyle = '#12303a'; g.fillRect(-2.2, -12.9, 7.6, 2.7); for (let i = 0; i < 3; i++) Art.txt(g, Math.floor(c * 14 + i) % 3 || c - F.delay > 1 ? ['DELAYED', 'DELAYED', 'GET BENT'][i] : ['#%&!', 'BUTTS', '?*$!'][i], 1.6, -12.4 + i * .85, .62, i > 1 ? '#ff9a8a' : '#8ff4ff', { max: 7 }); } }
    if (r === R0 + 1) { if (t >= 0) { const x = 36 - t * 3.1, y = 12.6 + sin(t * 1.3) * .3; K.flat(); g.save(); g.translate(x, -y); g.fillStyle = '#fff6e4'; g.strokeStyle = '#8a3428'; g.lineWidth = .08; g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(-.3, -.42, .8, -.3); g.lineTo(.8, .3); g.quadraticCurveTo(-.3, .42, -1, 0); g.fill(); g.stroke(); g.fillStyle = '#e8503c'; g.fillRect(.5, -.52, .4, 1.04); g.fillStyle = 'rgba(255,170,90,.9)'; g.beginPath(); g.moveTo(.9, -.2); g.lineTo(1.7 + sin(c * 30) * .2, 0); g.lineTo(.9, .2); g.fill(); g.beginPath(); g.moveTo(1.6, 0); g.lineTo(2.4, 0); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); for (let i = 0; i <= 10; i++) g.lineTo(2.4 + i * .62, -.5 + sin(c * 4 - i * .7) * .1); for (let i = 10; i >= 0; i--) g.lineTo(2.4 + i * .62, .5 + sin(c * 4 - i * .7) * .1); g.fill(); g.stroke(); Art.txt(g, 'MARS: IT’S ALL CRACK', 5.5, 0, .5, '#c8323c', { max: 5.8 }); g.restore(); } if (F.moon && c - F.moon < 2.6) { const q = c - F.moon, u = min(1, q / .3, (2.6 - q) / .3), w = sin(q * 9) * .06 * (q < 1.8 ? 1 : 0); K.flat(); g.save(); g.translate(2.3, -13.6); g.rotate(w); g.globalAlpha = u; g.fillStyle = '#f3d9b8'; g.strokeStyle = '#8a4a3a'; g.lineWidth = .09; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * .62, .12, .84, .98, 0, 0, TAU); g.fill(); g.stroke(); } g.fillRect(-.3, -.6, .6, 1.2); g.beginPath(); g.moveTo(0, -.7); g.quadraticCurveTo(.08, .1, 0, .95); g.stroke(); g.globalAlpha = 1; g.restore(); } }
    if (r === R0 + 2) { K.flat(); for (const [x, y, q] of [[-2, .9, 0], [9.4, 1, 1], [26.4, .9, 2]]) for (let i = 0; i < 5; i++) { const p = (c * .22 + i / 5 + q * .31) % 1; g.globalAlpha = sin(p * PI) * .24; K.stamp(Art.puff('#ffd9ec'), x + sin(p * 4 + q + i) * .7, y + p * 5.4, 0, 1.4 + p * 3.4); } g.globalAlpha = 1; if (F.cage && c - F.cage < 2.4) { const q = c - F.cage; K.bunny('polly', 22.65 + sin(q * 24) * .08, 7.6 + abs(sin(q * 12)) * .12, sin(q * 18) * .16, 'fly', { size: 1.1, bare: 1 });/* Cougar, on her night off */ K.flat(); g.strokeStyle = 'rgba(38,16,38,.92)'; g.lineWidth = .07; for (let i = -3; i < 4; i++) { g.beginPath(); g.moveTo(22.65 + i * .27, -9.05); g.lineTo(22.65 + i * .27, -6.95); g.stroke(); } } }
    if (r === R0 + 3) { K.flat(); for (let i = 0; i < 16; i++) { const a = max(0, sin(c * 1.6 + i * 2.4)); if (a < .1) continue; g.globalAlpha = a * .8; K.stamp(Art.puff('#8ff4ff'), 13.6 + sin(i * 5.1) * 3.4, 6.2 + cos(i * 3.7) * 3.6 + (c * .3 + i * .37) % 1.4, 0, .5); } g.globalAlpha = 1; if (t >= 0) { const x = -12 + t * 1.7, y = 7.95 - max(0, x + 2) * .12; if (x < 6.4) { g.globalAlpha = .8; K.stamp(Art.relative(), x, y + .44, sin(c * 8) * .1, .5); K.stamp(Art.item({ k: 'trunkcase', w: 1.7, h: .8, seed: 2, hp: 1, max: 1 }), x, y + .16, -.05, .42); g.globalAlpha = 1; } }/* somebody riding the little railway on the far side */ }
  }

  /* ---------------- the progress code: from its next version on it knows about Mars. An older code still reads as it always did ---------------- */
  let CODE = 11; const MET = ['quickie', 'rebound', ...Object.keys(NEEDS)], TALES = [48, 49, END, TALE, TALE + 1, TALE + 2, TALE + 3, ...Array.from({ length: 16 }, (_, i) => 100 + R0 * 4 + i)], OWN = ['tinfoil', 'tweezers'];
  const coded = (v, [list, met, tales, look, told, own]) => v >= CODE ? [[...list, ...IDS], [...met, ...MET], [...tales, ...TALES], look, told, [...own, ...OWN]] : [list, met, tales, look.filter(k => k !== 'xray'), told.filter(k => !(k in SECRETS)), own];

  /* ---------------- how it looks on the map and among the posters. Written here and not in a stylesheet, because a place's colors go by its number, and that depends on how many places came before it ---------------- */
  if (typeof document !== 'undefined' && document.head) { const P = [['#35b4c0', '#22525f', '#4cc6d0', '#24606e', '#e9feff'], ['#e07a58', '#8f3c3a', '#ee8a66', '#a34640', '#fff3e4'], ['#d0488c', '#4a2260', '#e060a4', '#5e2a78', '#fff0f8'], ['#7a68b4', '#2e2146', '#9280cc', '#3c2c5a', '#f2ecff']], q = document.createElement('style'); q.id = 'rectall-look';
    q.textContent = P.map(([a, b, c, d, t], i) => `#worlds .w${W0 + i}{background:linear-gradient(120deg,${a},${b})}#levels.w${W0 + i}{--c:${c};--d:${d};--t:${t}}`).join('');          // 9.3: how nine posters and sixteen bunnies fit on the screen is in css/diorama.css
    document.head.appendChild(q); }

  window.Rectall = {
    C, R0, W0, IDS, get CODE() { return CODE; }, code: last => CODE = last + 1/* one more than the last kind of progress code the game had without this campaign */, coded, TEACH, NEEDS, SECRETS, EV, odd,
    CAMPS: [{ name: 'Total Rectall', thing: 'booger', one: 'A tracking booger', got: 'Tracking booger picked', many: 'boogers', last: 'tr20', end: END, won: 'Mars belongs to the bunnies', where: 'on Mars', face: 'quickie', room: R0 }],
    LOOK: ['xray'], SAVE: { xray: 1 }, SONG: ['rectall', 'customs', 'heights', 'shaft'], MENU: ['m_mars'], POSTERS: ['total-rectall'], THINGS: ['booger'], NIGHT: [[182, 112, 48]],
    tale: w => w >= W0 && w < W0 + 4 ? TALE + w - W0 : 0,
    lack: (lv, S) => Object.keys(NEEDS).find(k => !S[k] && NEEDS[k](lv)) || null,
    opens: (lv, one) => one && lv.boss && lv.world >= W0 && lv.world < W0 + 4,          // Round 2 of a place opens with its fifth level here, not with its tenth
    hear(e, K) { if (!e.e || !e.e.startsWith('tr-')) return false; const f = EV[e.e.slice(3)]; if (f) f(K, e); return true; },
    WON: ['Call him once per level on Mars. Everybody he misses gets the runs.', 'You can see what everybody’s got up there now. The switch is on the trophy shelf.'],
    OFF: ['Look away'], ON: ['Keep looking'],
    NAME: { quickie: 'Quickie', rebound: 'Rebound' }, HATS: { tinfoil: ['Tinfoil protection', 0, C] }, FORKS: { tweezers: ['Nose pickers', 0, C] },          // 9.3: main.js puts these in where they belong, before those of the campaigns that came later
    join(T) {
      Object.assign(T.TEACH, TEACH); Object.assign(T.ACT, { quickie: 'come and go', rebound: 'go back to her ex' });  Object.assign(T.GOOD, { quickie: 'Fools anything with eyes', rebound: 'Bounces off walls and exes' });
      Object.assign(T.WHO, { plowboy: 'Plowboy', wife: 'Trophy Wife', patdown: 'cavity inspector', drilldo: 'big driller', clench: 'constipated Governor' });
      T.GIFTS[C] = ['tinfoil', 'tweezers', 'A tinfoil hat and a new launcher are in the toy box. Now nobody can track you.', 'Pick them all and nobody can track you.'];
      T.TROPHY[C * 2] = ['Hairy Ball on Mars', 'Customs asked if he had anything to declare.', 'Something very large goes through customs.']; T.TROPHY[C * 2 + 1] = ['X-ray vision', 'See what everybody has up there.', 'Somebody leaves the scanner on.'];
      Object.assign(T.CHIP, { pill: ['#ffffff', '#2f8cf0', '#f0383c'], orb: ['#ffd98a', '#ff7a22', '#fffbe0'], face: ['#ffd2ae', '#b8502c', '#fffdf4'], cast: ['#fffaf0', '#d8cfc4', '#f4eee2'], cabby: ['#ffcf2e', '#2a1a10', '#c9d3e0'], rock9: ['#e8a86a', '#b87040', '#f8d0a0'] });
      const K = T.K, at = {}; K.once = (k, s) => { if (K.clock >= (at[k] || -9) && K.clock - (at[k] || -9) < s) return false; at[k] = K.clock; return true; }; T.SPOTS.push(...SPOTS(K));
    }
  };
})();
