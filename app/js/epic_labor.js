/* Dust-Up, an epic: THE FIFTH LABOR (The Laundry Room 14). Heracles has one day to muck out the stables of King Augeas, who hasn't done it in thirty years. It is painted round a Greek pot, and the pot turns to the next picture.
   THE GAME: dig with a finger. The ground is clay, black rock stays, water runs downhill and never up.
     I   Water moves shit. One river, one stable: open the way out before the way in, or the cows swim.
     II  Shit stops water. A bottomless pit lies in the way. Old shit, thirty years dry, does not wash off, but it falls: stop up the pit with it, and lead the river over the top.
     III Both. The king won't pay. Stop up the drains of his hall, fill it, and he floats out of the window on his throne.
   ROUND 2 asks for more at every step: two stables on one river; a pit whose plug stands to one side, so that it has to slide; three drains and two heaps.
   THE RULES are a field of 192 by 108 cells, five units each (CELL). Water: down, then slantwise, then along to the nearest place where it can go down. Fresh shit (DUNG) goes with water that moves. Old shit (OLD) only falls and slides.
   Numbers to turn: LIMITS (what the cards ask for), the sizes of the lakes in MAPS, WASH (how fast it washes off), CLEAN (how much may be left). */
(function (root) {
  'use strict';
  const Epics = root.Epics, CELL = 5, GW = 192, GH = 108, AIR = 0, EARTH = 1, ROCK = 2, WATER = 3, DUNG = 4, MUCK = 5, DRAIN = 6, OLD = 7, GRATE = 8, WASH = .16, CLEAN = .1, DIG = 14, PI = Math.PI;
  const INK = '#1d1410', CLAY = '#dd8149', PALE = '#f3dcb4', SLIP = '#a9522b', PLUM = '#5b2325', WINE = '#7a1f2b', OCHRE = '#a8702f';
  const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], oval = (x, y, a, b, n = 28) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 2 * PI) * a, y + Math.sin(i / n * 2 * PI) * b]);

  /* ---------------- the six pictures ----------------
     m.rock / m.hole / m.fill put shapes into the field. lake: water. dung, old: what it says. sea: where things leave for good.
     cows: [x, y, w, h], no fluid may get in there. wine: the same, for the king's wine. stable: where the dung is counted. */
  const MAPS = {
    one: [m => {
      m.ground([[0, 152], [34, 152], [60, 146], [250, 148], [300, 140], [470, 140], [640, 146], [960, 150]]);
      m.hole([[44, 146], [236, 146], [226, 206], [180, 236], [100, 236], [54, 206]]); m.lake(box(40, 156, 200, 90));
      m.rock([[330, 128], [352, 128], [356, 300], [342, 312], [328, 300]]);
      m.hole(box(118, 352, 176, 84)); m.rock(box(106, 436, 200, 12)); m.wine = [118, 356, 176, 80];
      m.hole(box(470, 306, 290, 124)); m.rock(box(462, 430, 300, 13)); m.rock(box(462, 292, 306, 14)); m.rock(box(606, 366, 154, 8)); m.stable = [470, 306, 290, 124]; m.cows = [614, 330, 140, 34];
      m.dung([[474, 430], [480, 396], [520, 380], [566, 376], [600, 384], [680, 390], [740, 400], [756, 430]]);
      m.hole(box(858, 404, 200, 110)); m.sea(box(858, 462, 200, 60));
      m.hero = [412, 140, 1]; m.say = [[150, 198, 'ALPHEUS', 1], [205, 466, 'THE KING’S WINE'], [614, 285, 'THE STABLES', 1], [908, 438, 'THE SEA']]; m.herd = [[646, 366, .74, 1], [716, 366, .74, -1]];
    }, m => {
      m.ground([[0, 150], [330, 146], [470, 140], [620, 140], [700, 148], [920, 148], [960, 152]]);
      m.hole([[716, 144], [916, 144], [906, 206], [860, 238], [770, 238], [726, 206]]); m.lake(box(700, 154, 240, 90));
      m.hole([[470, 180], [604, 180], [598, 244], [476, 244]]); m.old(box(466, 184, 150, 62)); m.rock([[456, 166], [618, 166], [618, 178], [456, 178]]);
      m.hole(box(508, 312, 58, 200)); m.rock([[488, 306], [508, 306], [508, 540], [488, 540]]); m.rock([[566, 306], [586, 306], [586, 540], [566, 540]]); m.grate(box(508, 424, 58, 80)); m.pit = [508, 312, 58, 112];
      m.hole(box(150, 318, 270, 112)); m.rock(box(146, 430, 280, 13)); m.rock(box(142, 304, 286, 14)); m.stable = [150, 318, 270, 112]; m.rock(box(150, 372, 116, 8)); m.cows = [156, 338, 104, 32];
      m.dung([[154, 430], [160, 404], [230, 392], [300, 384], [360, 380], [404, 392], [416, 430]]);
      m.hole(box(-90, 404, 182, 110)); m.sea(box(-90, 462, 182, 60));
      m.hero = [372, 144, 1]; m.say = [[816, 200, 'PENEUS', 1], [537, 158, 'VINTAGE, 460 B.C.', 1], [284, 297, 'THE OTHER STABLES', 1], [42, 438, 'THE SEA'], [640, 470, 'BOTTOMLESS PIT'], [640, 492, 'NO REFUNDS']]; m.herd = [[190, 372, .7, 1], [238, 372, .66, 1]];
    }, m => {
      m.ground([[0, 148], [30, 148], [270, 148], [330, 138], [720, 138], [800, 150], [960, 150]]);
      m.hole([[34, 142], [268, 142], [262, 280], [220, 316], [84, 316], [40, 280]]); m.lake(box(20, 152, 260, 180));
      m.hole([[352, 160], [470, 160], [466, 204], [356, 204]]); m.old(box(346, 163, 130, 42)); m.hole([[560, 160], [678, 160], [674, 204], [564, 204]]); m.old(box(554, 163, 130, 42));
      m.hole(box(330, 262, 370, 168)); m.rock([[320, 250], [396, 250], [396, 262], [320, 262]]); m.rock([[436, 250], [588, 250], [588, 262], [436, 262]]); m.rock([[628, 250], [712, 250], [712, 262], [628, 262]]);
      m.rock(box(320, 430, 76, 14)); m.rock(box(436, 430, 152, 14)); m.rock(box(628, 430, 84, 14));
      for (const x of [396, 588]) { m.hole(box(x, 430, 40, 74)); m.rock(box(x - 12, 444, 12, 60)); m.rock(box(x + 40, 444, 12, 60)); m.grate(box(x, 466, 40, 40)); }
      m.rock(box(700, 378, 12, 66)); m.hole(box(700, 262, 40, 116)); m.hole([[712, 262], [770, 262], [800, 330], [930, 350], [930, 500], [760, 500], [748, 396], [712, 378]]); m.rock([[712, 378], [724, 378], [746, 396], [752, 506], [740, 506], [734, 402], [712, 390]]); m.rock(box(742, 500, 200, 12)); m.cess(box(752, 440, 186, 62));
      m.hall = [330, 262, 370, 168]; m.sill = 378; m.throne = 512; m.hero = [770, 148, -1];
      m.say = [[146, 236, 'BOTH RIVERS', 1], [411, 152, 'VINTAGE', 1], [619, 152, 'VINTAGE', 1], [515, 243, 'KING AUGEAS, AT HOME', 1], [842, 420, 'CESSPIT', 1]];
    }],
    two: [m => {
      m.ground([[0, 150], [660, 142], [720, 148], [920, 148], [960, 150]]);
      m.hole([[726, 144], [912, 144], [904, 196], [866, 222], [776, 222], [734, 196]]); m.lake(box(710, 152, 220, 90));
      m.hole(box(360, 190, 250, 96)); m.rock(box(352, 176, 266, 14)); m.rock([[352, 286], [470, 286], [470, 298], [352, 298]]); m.rock([[520, 286], [618, 286], [618, 298], [520, 298]]); m.rock(box(360, 234, 92, 8)); m.cows = [364, 204, 84, 28];
      m.dung([[364, 286], [370, 268], [420, 262], [500, 252], [560, 250], [600, 262], [607, 286]]);
      m.hole(box(112, 350, 268, 106)); m.rock(box(104, 456, 284, 13)); m.rock(box(104, 336, 284, 14)); m.rock(box(112, 390, 104, 8)); m.cows2 = [116, 358, 96, 28];
      m.dung([[116, 456], [122, 436], [190, 426], [280, 426], [360, 438], [377, 456]]);
      m.hole(box(520, 372, 210, 78)); m.rock(box(508, 450, 234, 12)); m.wine = [520, 376, 210, 74];
      m.stable = [112, 190, 498, 266]; m.hole(box(-90, 420, 162, 90)); m.sea(box(-90, 470, 162, 50));
      m.hero = [664, 142, -1]; m.say = [[820, 192, 'ALPHEUS', 1], [485, 169, 'UPSTAIRS', 1], [246, 329, 'DOWNSTAIRS', 1], [625, 480, 'THE KING’S WINE'], [34, 444, 'SEA']]; m.herd = [[398, 234, .62, 1], [164, 390, .7, 1]];
    }, m => {
      m.ground([[0, 148], [40, 148], [250, 148], [330, 140], [960, 150]]);
      m.hole([[46, 142], [244, 142], [234, 200], [190, 226], [100, 226], [56, 200]]); m.lake(box(40, 152, 220, 90));
      m.hole([[540, 168], [680, 168], [674, 226], [546, 226]]); m.old(box(536, 172, 150, 58)); m.rock(box(528, 154, 164, 12)); m.rock([[540, 236], [626, 236], [626, 248], [540, 248]]);
      m.hole(box(400, 326, 56, 180)); m.rock(box(380, 320, 20, 220)); m.rock(box(456, 320, 20, 220)); m.grate(box(400, 416, 56, 90)); m.pit = [400, 326, 56, 90];
      m.hole(box(560, 340, 250, 96)); m.rock(box(552, 436, 266, 13)); m.rock(box(552, 326, 266, 14)); m.stable = [560, 340, 250, 96]; m.rock(box(690, 388, 120, 8)); m.cows = [696, 356, 110, 30];
      m.dung([[564, 436], [570, 410], [640, 398], [720, 404], [790, 414], [806, 436]]);
      m.hole(box(880, 410, 180, 100)); m.sea(box(880, 466, 180, 60));
      m.hero = [330, 140, 1]; m.say = [[146, 192, 'PENEUS', 1], [610, 147, 'VINTAGE', 1], [684, 319, 'THE OTHER STABLES', 1], [920, 442, 'THE SEA'], [290, 470, 'BOTTOMLESS PIT'], [290, 492, 'STILL NO REFUNDS']]; m.herd = [[726, 388, .68, 1], [776, 388, .64, -1]];
    }, m => {
      m.ground([[0, 148], [200, 138], [640, 138], [700, 148], [930, 148], [960, 148]]);
      m.hole([[696, 142], [930, 142], [924, 268], [884, 300], [744, 300], [702, 268]]); m.lake(box(690, 152, 250, 160));
      m.hole([[300, 158], [396, 158], [392, 206], [304, 206]]); m.old(box(296, 161, 104, 46)); m.hole([[484, 158], [602, 158], [598, 210], [488, 210]]); m.old(box(478, 161, 128, 50));
      m.hole(box(258, 268, 382, 162)); for (const [x, w] of [[248, 42], [330, 102], [472, 78], [590, 60]]) m.rock(box(x, 256, w, 12));
      for (const [x, w] of [[248, 42], [330, 102], [472, 78], [590, 60]]) m.rock(box(x, 430, w, 14));
      for (const x of [290, 432, 550]) { m.hole(box(x, 430, 40, 74)); m.rock(box(x - 12, 444, 12, 60)); m.rock(box(x + 40, 444, 12, 60)); m.grate(box(x, 466, 40, 44)); }
      m.rock(box(246, 378, 12, 66)); m.hole(box(210, 268, 48, 110)); m.hole([[246, 268], [190, 268], [160, 330], [26, 350], [26, 500], [200, 500], [210, 396], [246, 378]]); m.rock([[246, 378], [234, 378], [212, 396], [206, 506], [218, 506], [224, 402], [246, 390]]); m.rock(box(16, 500, 202, 12)); m.cess(box(20, 440, 188, 62));
      m.hall = [258, 268, 382, 162]; m.sill = 378; m.throne = 382; m.left = 1; m.hero = [180, 140, 1];
      m.say = [[814, 224, 'BOTH RIVERS', 1], [348, 150, 'VINTAGE', 1], [542, 150, 'VINTAGE', 1], [452, 249, 'KING AUGEAS, STILL AT HOME', 1], [116, 420, 'CESSPIT', 1]];
    }]
  };
  const HASTE = { one: 4, two: 3 };          // seconds from wet feet to the window, for the star
  const LIMITS = { one: [48, 54, 34], two: [44, 70, 46] };          // baskets of clay for the hairy ball of each chapter

  function field(k, two) {
    const c = new Uint8Array(GW * GH), m = { c, rocks: [], holes: [], ground0: null, say: [], herd: [], dung0: 0 };
    const paint = (P, v, when) => { const ys = P.map(p => p[1]), y0 = Math.max(0, Math.floor(Math.min(...ys) / CELL)), y1 = Math.min(GH - 1, Math.ceil(Math.max(...ys) / CELL)); for (let y = y0; y <= y1; y++) { const Y = (y + .5) * CELL, X = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if (a[1] <= Y !== b[1] <= Y) X.push(a[0] + (Y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) for (let x = Math.max(0, Math.round(X[i] / CELL)); x < Math.min(GW, Math.round(X[i + 1] / CELL)); x++) if (when === undefined || c[y * GW + x] === when) c[y * GW + x] = v; } };
    Object.assign(m, { ground(T) { m.ground0 = T; paint([...T, [960, 540], [0, 540]], EARTH); }, hole(P) { m.holes.push(P); paint(P, AIR); }, rock(P) { m.rocks.push(P); paint(P, ROCK); }, lake(P) { paint(P, WATER, AIR); }, cess(P) { paint(P, MUCK, AIR); m.cess0 = P; }, dung(P) { paint(P, DUNG, AIR); }, old(P) { paint(P, OLD, AIR); }, sea(P) { paint(P, DRAIN, AIR); m.seas = [...(m.seas || []), P]; }, grate(P) { paint(P, GRATE, AIR); m.grates = [...(m.grates || []), P]; } });
    MAPS[two ? 'two' : 'one'][k](m); for (let i = 0; i < c.length; i++) if (c[i] === DUNG) m.dung0++; return m;
  }

  function make(api, two) {
    const { clamp, lerp, smooth, rng } = api, L = LIMITS[two ? 'two' : 'one']; let tex = null;
    const sfx = { dig: () => { api.puff(900 + Math.random() * 900, 400, .07, .32, 'bandpass', 1.6); api.puff(260, 140, .06, .3, 'lowpass'); }, moo: f => api.voice([[0, 130 * f], [.25, 175 * f], [.9, 150 * f], [1.25, 105 * f]], ['oo', 'ah'], .2, 0, { size: .62, wob: 6 }), rush: v => api.puff(700 + Math.random() * 500, 380, .16, v, 'bandpass', .8), plop: () => { api.tone(210, 70, .14, .3); api.puff(420, 160, .1, .35, 'lowpass'); }, lyre: L => api.chime(L, .085, .13, 'triangle', .6), grunt: () => api.voice([[0, 120], [.08, 150], [.18, 95]], ['oh', 'oo'], .16, 0, { size: .6 }), king: () => api.voice([[0, 210], [.1, 260], [.22, 230], [.34, 280], [.5, 180]], ['ah', 'eh'], .17, 0, { size: .8 }), thud: () => { api.tone(92, 34, .36, .7); api.puff(420, 90, .24, .6, 'lowpass'); } };

    /* ================ one picture ================ */
    function scene(k) {
      const m = field(k, two), c = m.c, dir = new Int8Array(GW * GH), mark = new Uint8Array(GW * GH), dice = rng(77 + k * 13 + (two ? 5 : 0)), S = { state: 'play', t: 0, dug: 0, after: 2.6, sad: 1.6, k, m, c, flow: 0, rage: 0 }, fx = api.specks();
      let par = 0, still = 0, carved = [], finger = null, lastDig = 0, swing = 0, moos = 0, layers = null, soundT = 0, king = m.throne ? { x: m.throne, y: 430, vy: 0, vx: 0, a: 0, line: 0, out: 0 } : null, left0 = m.dung0;
      const at = (x, y) => x < 0 || y < 0 || x >= GW || y >= GH ? ROCK : c[y * GW + x], wet = v => v === WATER || v === MUCK;
      const count = ([x, y, w, h], f) => { let n = 0; for (let j = Math.floor(y / CELL); j < (y + h) / CELL; j++) for (let i = Math.floor(x / CELL); i < (x + w) / CELL; i++) if (f(at(i, j))) n++; return n; };
      /* one step of everything that runs, falls or slides */
      function run() {
        mark.fill(0); par ^= 1; let moved = 0;
        for (let y = GH - 1; y >= 0; y--) for (let q = 0; q < GW; q++) {
          const x = par ? q : GW - 1 - q, i = y * GW + x, v = c[i]; if (v === AIR || v === EARTH || v === ROCK || v === DRAIN || v === GRATE || mark[i]) continue; if (y === GH - 1) { c[i] = AIR; continue; }
          const b = c[i + GW];
          if (v === DUNG || v === OLD) {
            if (b === AIR) { c[i + GW] = v; c[i] = AIR; mark[i + GW] = 1; moved++; } else if (b === DRAIN || b === GRATE && v === DUNG) { c[i] = AIR; S.gone = (S.gone || 0) + 1; moved++; }
            else if (wet(b)) { if (dice() < .4) { c[i + GW] = v; c[i] = b; mark[i + GW] = mark[i] = 1; } }
            else { const s = dice() < .5 ? 1 : -1; for (const d of [s, -s]) { const X = x + d; if (X < 0 || X >= GW) continue; const a = c[i + d], e = c[i + GW + d]; if ((a === AIR || wet(a)) && (e === AIR || wet(e) && dice() < .4)) { if (v === DUNG && dice() < .6) break; c[i + GW + d] = v; c[i] = e; mark[i + GW + d] = 1; moved++; break; } } }
            continue;
          }
          let to = -1, go = false;
          if (b === AIR) { to = i + GW; go = true; if (y + 2 < GH && c[i + 2 * GW] === AIR) to = i + 2 * GW; } else if (b === DRAIN || b === GRATE) { c[i] = AIR; S.out = (S.out || 0) + 1; moved++; continue; }
          else {
            const s = dir[i] || (dice() < .5 ? 1 : -1);
            for (const d of [s, -s]) { const X = x + d; if (X < 0 || X >= GW) continue; if (c[i + d] === DRAIN) { c[i] = AIR; S.out = (S.out || 0) + 1; to = -2; break; } if (c[i + d] === AIR && (c[i + GW + d] === AIR || c[i + GW + d] === DRAIN)) { to = c[i + GW + d] === AIR ? i + GW + d : i + d; go = true; dir[to] = d; break; } }
            if (to === -2) { moved++; continue; }
            if (to < 0) { let best = 99; for (const d of [s, -s]) for (let n = 1; n < 30 && n < best; n++) { const X = x + d * n; if (X < 0 || X >= GW || c[i + d * n] !== AIR) break; const e = c[i + GW + d * n]; if (e === AIR || e === DRAIN) { best = n; to = i + d * Math.min(n, 5); dir[to] = d; go = true; break; } } }
            if (to < 0 && y > 0 && wet(c[i - GW])) for (const d of [s, -s]) { let n = 0; while (n < 4 && x + d * (n + 1) >= 0 && x + d * (n + 1) < GW && c[i + d * (n + 1)] === AIR) n++; if (n) { to = i + d * n; dir[to] = d; go = true; break; } }
          }
          let w = v; if (go || v === MUCK && dice() < .2) for (const d of [1, -1, GW, -GW]) { const j = i + d; if (j >= 0 && j < c.length && c[j] === DUNG && dice() < WASH) { c[j] = MUCK; w = MUCK; S.washed = (S.washed || 0) + 1; break; } }
          if (to >= 0) { c[i] = AIR; c[to] = w; mark[to] = 1; moved++; } else { c[i] = w; dir[i] = -dir[i]; }
        }
        return moved;
      }
      function carve(x, y, q = 0) {
        let n = 0; const r = DIG; for (let j = Math.floor((y - r) / CELL); j <= (y + r) / CELL; j++) for (let i = Math.floor((x - r) / CELL); i <= (x + r) / CELL; i++) { if (i < 0 || j < 0 || i >= GW || j >= GH) continue; if (Math.hypot((i + .5) * CELL - x, (j + .5) * CELL - y) < r && c[j * GW + i] === EARTH) { c[j * GW + i] = AIR; n++; } }
        if (!n) return 0; S.dug += n; carved.push([x, y]); if (layers) scrape(x, y); if (!q) { swing = 1; if (S.t - lastDig > .07) { lastDig = S.t; sfx.dig(); for (let i = 0; i < 3; i++) fx.add({ k: 'clod', x, y, vx: (Math.random() - .5) * 190, vy: -60 - Math.random() * 130, gy: 620, r: 2 + Math.random() * 3.4, life: .6, va: 9 }); } } return n;
      }
      const lose = (why, head) => { if (S.state !== 'play') return; S.state = 'lose'; S.why = why; S.head = head; };
      S.step = h => {
        S.t += h; swing = Math.max(0, swing - h * 4); fx.step(h); let mv = 0; for (let i = 0; i < 3; i++) mv += run(); S.flow = lerp(S.flow, mv, .1); soundT -= h; if (S.flow > 26 && soundT < 0) { soundT = .07; sfx.rush(clamp(S.flow / 900, .02, .2)); }
        S.sec = (S.sec || 0) + h; if (S.sec < .1) { if (king) float(h); return; } S.sec = 0;
        if (S.state === 'play') {
          if (m.stable) { left0 = count(m.stable, v => v === DUNG) + .35 * count(m.stable, v => v === MUCK); S.left = left0; if (left0 <= m.dung0 * CLEAN && S.washed > 30) { S.state = 'win'; sfx.lyre([57, 61, 64, 69, 73, 76]); setTimeout2(() => sfx.moo(1), .5); } }
          if (m.pit && !S.sold && at(Math.floor((m.pit[0] + m.pit[2] / 2) / CELL), Math.floor((m.pit[1] + 16) / CELL)) === OLD) { S.sold = 1; sfx.thud(); api.shake(.4); } for (const q of [m.cows, m.cows2]) if (q && count(q, wet) > 14) { lose('The water came up and the cows are swimming. Cows can’t swim. Neither can your deposit.', 'Moo. Glub'); sfx.moo(1.3); }
          if (m.wine && count(m.wine, wet) > 16) { lose('That was the king’s wine cellar. It is now the king’s swimming pool, and it has floaters.', 'An impudent little vintage'); sfx.king(); }
          if (wet0() < 26 && S.flow < 8 && S.dug > 20) { still += .1; if (still > 1.6) lose(king ? 'The rivers have run dry, and the king is still sitting there, dry as his jokes.' : S.lostOld > 120 && m.pit && S.out < 10 ? 'The river’s gone down the hole.' : 'The river has run dry, and there is still shit on the floor. Every drop has to go through the stable.', 'Dry as a nun’s birthday'); } else still = 0;
          if (king) { const f = level(); S.fill = f; if (f > 14 && !S.feet) S.feet = S.t; const say = king.line, L2 = two ? [[14, 'Is it raining?'], [46, 'My feet! These are suede!'], [80, 'All right. Half! I’ll pay half!'], [104, 'YOU’LL NEVER WORK IN ELIS AGAIN']] : [[14, 'What is that smell?'], [46, 'The invoice says ONE day. You took a lunch.'], [80, 'Fine! Two cows! THREE COWS!'], [104, 'I KNOW YOUR FATHER']]; if (say < L2.length && f > L2[say][0]) { api.say('Augeas: “' + L2[say][1] + '”', 3.4); king.line++; sfx.king(); } }
        }
        if (king) float(h);
      };
      const sweep = () => { if (S.state !== 'win' || !m.stable) return; for (let i = 0; i < 26; i++) { const [x, y, w, h] = m.stable, X = Math.floor((x + dice() * w) / CELL), Y = Math.floor((y + dice() * h) / CELL), v = at(X, Y); if (v === DUNG || v === MUCK) { c[Y * GW + X] = AIR; if (i % 3 === 0) fx.add({ k: 'spark', x: X * CELL, y: Y * CELL, life: .4, r: 9 }); } } }; const later = []; const setTimeout2 = (f, s) => later.push([S.t + s, f]); const step0 = S.step; S.step = h => { step0(h); sweep(); for (let i = later.length - 1; i >= 0; i--) if (S.t >= later[i][0]) later.splice(i, 1)[0][1](); };
      const wet0 = () => { let n = 0; const q = m.cess0; for (let i = 0; i < c.length; i++) if (wet(c[i])) n++; return n - (q ? count([q[0][0], q[0][1] - 20, q[1][0] - q[0][0], 90], wet) : 0); };
      /* how deep the hall is flooded, and the throne on top of it */
      function level() { const [x, y, w, h] = m.hall; let n = 0, N = 0; for (let i = Math.floor((x + 8) / CELL); i < (x + w - 8) / CELL; i += 3) { let d = 0; for (let j = Math.floor((y + h) / CELL) - 1; j > y / CELL; j--) { const v = at(i, j); if (wet(v)) d = Math.floor((y + h) / CELL) - j; } n += d * CELL; N++; } return n / N; }
      function float(h) {
        const q = king, s = m.left ? -1 : 1; if (!q.out) { const f = S.fill || 0, goal = 430 - Math.max(0, f - 12); q.y = Math.min(430, q.y + clamp(goal - q.y, -60 * h, 50 * h)); q.a = f > 16 ? Math.sin(S.t * 2.1) * .05 : q.a * .96; if (f > 20) q.x += Math.sin(S.t * .9) * 5 * h; if (q.y < m.sill + 4 && S.state === 'play') { q.out = 1; S.quick = S.t - S.feet; S.state = 'win'; S.after = 3.6; sfx.lyre([57, 60, 64, 69, 72, 76, 81]); api.say('Augeas: “You’ll hear from my OOOOOH—”', 3); } }
        else { const edge = m.left ? 250 : 706; if ((edge - q.x) * s > 0 && q.out === 1) { q.vx = lerp(q.vx, 190 * s, .06); q.x += q.vx * h; q.y = Math.min(q.y, m.sill + 1); q.a = lerp(q.a, .12 * s, .05); } else { q.out = 2; q.vy += 620 * h; q.x += q.vx * h; q.y += q.vy * h; q.a += 2.1 * s * h * (q.sunk ? 0 : 1); if (q.y > 462) { if (!q.sunk) { q.sunk = 1; sfx.thud(); sfx.plop(); api.shake(.8); api.buzz([30, 30, 90]); for (let i = 0; i < 46; i++) fx.add({ k: 'muck', x: q.x, y: 446, vx: (Math.random() - .5) * 420, vy: -160 - Math.random() * 330, gy: 760, r: 2 + Math.random() * 6, life: 1.4 }); } q.y = 462; q.vy = 0; q.vx *= .9; q.a *= .9; } } }
      }
      S.down = (x, y) => { finger = [x, y]; const n = carve(x, y); if (!n && at(Math.floor(x / CELL), Math.floor(y / CELL)) === ROCK) { api.tone(900, 700, .04, .1, 'triangle'); fx.add({ k: 'spark', x, y, life: .25, r: 7 }); } };
      S.move = (x, y) => { if (!finger) return; const d = Math.hypot(x - finger[0], y - finger[1]), n = Math.max(1, Math.ceil(d / 6)); for (let i = 1; i <= n; i++) carve(lerp(finger[0], x, i / n), lerp(finger[1], y, i / n), i % 3); finger = [x, y]; };
      S.up = () => { finger = null; }; const baskets = () => Math.ceil(S.dug / 10);
      S.ball = () => baskets() <= L[k]; S.star = () => k === 2 && S.quick <= HASTE[two ? 'two' : 'one']; S.points = () => 2200 + Math.max(0, L[k] * 1.6 - baskets()) * 46; S.stat = () => ({ n: baskets(), gone: baskets() > L[k] }); S.field = { at, count, carve, level };

      /* ================ what it looks like ================ */
      function textures() {
        if (tex) return; tex = {}; const mk = (w, h, f) => { const q = api.canvas(w, h); f(q.getContext('2d'), w, h); return q; }, r = rng(5);
        tex.earth = mk(240, 240, (g, w, h) => { g.fillStyle = SLIP; g.fillRect(0, 0, w, h); g.lineCap = 'round'; for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) { const x = i * 12 + (j % 2) * 6 + r() * 3, y = j * 12 + r() * 3; g.strokeStyle = r() < .5 ? 'rgba(60,20,10,.34)' : 'rgba(240,150,90,.22)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y + (r() - .5) * 2.4); g.stroke(); } });
        tex.dung = mk(48, 48, (g, w, h) => { g.fillStyle = PLUM; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(243,220,180,.75)'; g.lineWidth = 1.5; for (const [x, y, s] of [[12, 12, 1], [36, 36, -1]]) { g.beginPath(); for (let a = 0; a < 10; a += .3) g.lineTo(x + Math.cos(a * s) * a * .78, y + Math.sin(a * s) * a * .78); g.stroke(); } g.fillStyle = 'rgba(243,220,180,.6)'; for (const [x, y] of [[36, 10], [12, 36]]) { g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill(); } });
        tex.old = mk(40, 40, (g, w, h) => { g.fillStyle = '#3a2a1c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(243,220,180,.6)'; g.lineWidth = 1.3; for (let i = 0; i < 4; i++) { const y = i * 10 + 5; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let j = 0; j < 3; j++) { const x = j * 14 + (i % 2) * 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 10); g.stroke(); } } });
      }
      function scrape(x, y) { for (const [l, r] of [[layers.dark, DIG - 1], [layers.earth, DIG + 2]]) { l.q.globalCompositeOperation = 'destination-out'; l.q.beginPath(); l.q.arc(x, y, r, 0, 7); l.q.fill(); } }
      function build(v) {
        textures(); const z = v.px, mk = () => { const q = api.canvas(1052 * z, 560 * z), g = q.getContext('2d'); g.scale(z, z); g.translate(46, 0); return { c: q, q: g }; }; layers = { z, dark: mk(), earth: mk(), rock: mk() };
        const gr = g => { g.beginPath(); g.moveTo(-60, m.ground0[0][1]); for (const p of m.ground0) g.lineTo(p[0], p[1]); g.lineTo(1020, m.ground0[m.ground0.length - 1][1]); g.lineTo(1020, 560); g.lineTo(-60, 560); g.closePath(); }, poly = (g, P) => { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); };
        gr(layers.dark.q); layers.dark.q.fillStyle = INK; layers.dark.q.fill(); { const g = layers.earth.q; gr(g); g.save(); g.clip(); g.translate(0, 3); g.fillStyle = g.createPattern(tex.earth, 'repeat'); gr(g); g.fill(); g.restore(); }
        for (const P of m.holes) { for (const [l, grow] of [[layers.dark, 0], [layers.earth, 6]]) { const g = l.q; g.globalCompositeOperation = 'destination-out'; poly(g, P); g.fill(); if (grow) { g.lineWidth = grow; g.lineJoin = 'round'; g.stroke(); } } } for (const [x, y] of carved) scrape(x, y);
        const g = layers.rock.q; for (const P of m.rocks) { poly(g, P); g.fillStyle = INK; g.fill(); const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0, h = y1 - y0; g.save(); g.clip(); g.strokeStyle = CLAY; g.lineWidth = 1.5; if (w > h * 2) { if (h > 10) { g.beginPath(); g.moveTo(x0, y0 + 3.2); g.lineTo(x1, y0 + 3.2); g.moveTo(x0, y1 - 3.2); g.lineTo(x1, y1 - 3.2); g.stroke(); g.beginPath(); for (let x = x0 + 4; x < x1; x += 9) { g.moveTo(x, y1 - 4); g.lineTo(x + 4.5, y0 + 4); g.lineTo(x + 9, y1 - 4); } g.stroke(); } else { g.beginPath(); g.moveTo(x0, (y0 + y1) / 2); g.lineTo(x1, (y0 + y1) / 2); g.stroke(); } } else { g.beginPath(); for (let i = 1; i < 4; i++) { const x = x0 + w * i / 4; g.moveTo(x, y0 + 8); g.lineTo(x, y1); } g.stroke(); g.beginPath(); g.moveTo(x0, y0 + 6); g.lineTo(x1, y0 + 6); g.stroke(); } g.restore(); }
      }
      /* the outline of one kind of cell, smoothed: for every corner of the field how much of it is around there, and a line where that crosses one half */
      const D = new Float32Array((GW + 1) * (GH + 1));
      function outline(g, is, line) {
        D.fill(0); let any = false; const Wd = GW + 1; for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (is(c[y * GW + x])) { any = true; const i = y * Wd + x; D[i] += .25; D[i + 1] += .25; D[i + Wd] += .25; D[i + Wd + 1] += .25; } if (!any) return false;
        g.beginPath(); const T = .34, top = line ? [] : null, mix = (a, b) => (T - a) / (b - a || 1e-6);
        for (let y = 0; y < GH; y++) { let run0 = -1; for (let x = 0; x <= GW; x++) {
          const i = y * Wd + x, a = x < GW ? D[i] : 0, b = x < GW ? D[i + 1] : 0, e = x < GW ? D[i + Wd + 1] : 0, d = x < GW ? D[i + Wd] : 0, full = x < GW && a >= T && b >= T && e >= T && d >= T; if (full) { if (run0 < 0) run0 = x; continue; } if (run0 >= 0) { g.rect(run0 * CELL - .3, y * CELL - .3, (x - run0) * CELL + .6, CELL + .6); run0 = -1; }
          const n = (a >= T) + (b >= T) + (e >= T) + (d >= T); if (!n) continue; const X = x * CELL, Y = y * CELL, P = [], C4 = [[a, X, Y], [b, X + CELL, Y], [e, X + CELL, Y + CELL], [d, X, Y + CELL]], cut = []; for (let q = 0; q < 4; q++) { const s = C4[q], t = C4[(q + 1) % 4]; if (s[0] >= T) P.push([s[1], s[2]]); if (s[0] >= T !== t[0] >= T) { const u = mix(s[0], t[0]), p = [s[1] + (t[1] - s[1]) * u, s[2] + (t[2] - s[2]) * u]; P.push(p); cut.push(p); } }
          P.forEach((p, q) => g[q ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); if (top && cut.length >= 2) top.push(cut);
        } }
        g.fill(); if (top) { g.beginPath(); for (const q of top) { g.moveTo(q[0][0], q[0][1]); g.lineTo(q[1][0], q[1][1]); } g.stroke(); } return true;
      }
      function waves(g, t) {                                                       // the white lines a painter scratches into water
        g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); for (let y = 4; y < GH; y += 4) for (let x = 2 + y % 3; x < GW - 2; x += 5) { const i = y * GW + x; if (c[i] === WATER && c[i - GW] === WATER && c[i + 1] === WATER && c[i - 1] === WATER) { const X = x * CELL + Math.sin(t * 1.4 + y) * 2.5, Y = y * CELL + Math.sin(t * 2 + x * .6) * 1.4; g.moveTo(X - 6, Y); g.quadraticCurveTo(X - 3, Y - 4, X, Y); g.quadraticCurveTo(X + 3, Y + 4, X + 6, Y); } } g.stroke();
      }
      S.draw = (g, v, t) => {
        if (!layers || layers.z !== v.px) build(v); const label = (x, y, s, dark, size = 15) => { g.font = `${size}px "Caesar Dressing"`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = dark ? PALE : INK; g.fillText(s, x, y); };
        /* behind everything: the panel, its columns and what stands in the rooms */
        for (const q of [m.stable, m.hall, m.cows2 && [112, 350, 268, 106]]) if (q && !(two && k === 0 && q === m.stable)) columns(g, q);  if (two && k === 0) columns(g, [360, 190, 250, 96]);
        if (m.wine) amphorae(g, m.wine, count(m.wine, wet) > 4, t); for (const P of m.seas || []) sea(g, P, t); for (const P of m.grates || []) sea(g, P, t, true);
        if (king && king.out === 2) throne(g, king, t);
        g.fillStyle = PALE; g.strokeStyle = INK; g.lineWidth = 1.7; g.lineCap = 'round'; outline(g, wet, true); waves(g, t); g.fillStyle = OCHRE; outline(g, v => v === MUCK); g.strokeStyle = INK;
        g.fillStyle = g.createPattern(tex.dung, 'repeat'); outline(g, v => v === DUNG, true); g.fillStyle = g.createPattern(tex.old, 'repeat'); outline(g, v => v === OLD, true);
        for (const [x, y, z, f] of m.herd) cow(g, x, y, z, f, t, S.state === 'lose' && (S.head || '')[0] === 'M', S.state === 'win'); if (king && king.out < 2) throne(g, king, t);
        for (const q of ['dark', 'earth', 'rock']) g.drawImage(layers[q].c, -46, 0, 1052, 560);
        for (const [x, y, s, dark] of m.say) label(x, y, s === 'NO REFUNDS' && S.sold ? 'SOLD OUT' : s, dark && !wet(at(Math.floor(x / CELL), Math.floor((y - 5) / CELL))));
        scenery(g, t); heracles(g, m.hero[0], m.hero[1], m.hero[2], t, swing, S.state);
        if (S.state !== 'win' && m.stable && S.left !== undefined && S.washed > 30) { const u = clamp(1 - (S.left - m.dung0 * CLEAN) / m.dung0, 0, 1); S.show = lerp(S.show || 0, u, .08); }
        fx.draw(g, (q, p, u) => { q.globalAlpha = 1 - u * u; if (p.k === 'clod') { q.fillStyle = INK; q.beginPath(); q.ellipse(p.x, p.y, p.r, p.r * .7, p.a || 0, 0, 7); q.fill(); } else if (p.k === 'muck') { q.fillStyle = OCHRE; q.beginPath(); q.arc(p.x, p.y, p.r, 0, 7); q.fill(); } else { q.strokeStyle = PALE; q.lineWidth = 2; q.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.26; q.moveTo(p.x + Math.cos(a) * 3, p.y + Math.sin(a) * 3); q.lineTo(p.x + Math.cos(a) * p.r, p.y + Math.sin(a) * p.r); } q.stroke(); } q.globalAlpha = 1; });
        if (S.state === 'win' && k < 2) { const u = smooth(clamp((S.t - (S.won0 || (S.won0 = S.t))) / .5, 0, 1)); g.save(); g.translate(480, 96); g.scale(1 + (1 - u) * .8, 1 + (1 - u) * .8); g.globalAlpha = u; label(0, 12, ['CLEAN ENOUGH TO EAT OFF. DON’T.', 'SPOTLESS'][k], 0, 34); g.restore(); g.globalAlpha = 1; }
      };
      function scenery(g, t) { const G = x => { const T = m.ground0; for (let i = 0; i < T.length - 1; i++) if (x >= T[i][0] && x <= T[i + 1][0]) return lerp(T[i][1], T[i + 1][1], (x - T[i][0]) / (T[i + 1][0] - T[i][0] || 1)); return 150; }; for (const x of [[884, 90, 300], [120, 760, 660]][two ? 1 : 0].slice(k, k + 1)) olive(g, x, G(x), t); }
      return S;
    }

    /* ---------------- the painter's figures: black, with the lines scratched in ---------------- */
    const shape = (g, P) => { g.beginPath(); api.spline(g, P); g.fill(); }, limbs = (g, L) => { g.beginPath(); for (const q of L) api.limb(g, ...q); g.fill(); }, cut = (g, w, ...lines) => { g.strokeStyle = CLAY; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); for (const P of lines) api.spline(g, P, false); g.stroke(); };
    function cow(g, x, y, z, f, t, swim, glad) {
      g.save(); g.translate(x, y + (swim ? Math.sin(t * 6) * 3 - 10 : 0)); g.scale(z * f, z); g.fillStyle = INK; const n = Math.sin(t * 1.3 + x) * 3 + (glad ? Math.sin(t * 9) * 3 : 0), w = Math.sin(t * 2 + x) * 6;
      limbs(g, [[-26, -24, 7, -28, -11, 4], [-28, -11, 3.6, -26, 0, 3.4], [-17, -24, 6, -16, -11, 4], [-16, -11, 3.4, -17, 0, 3.4], [18, -24, 7, 20, -11, 4], [20, -11, 3.4, 18, 0, 3.4], [27, -24, 6, 30, -12, 4], [30, -12, 3.2, 29, 0, 3.4]]);
      shape(g, [[-33, -38], [-28, -48], [-8, -46], [12, -49], [26, -53], [34, -46], [36, -32], [28, -20], [8, -16], [-16, -17], [-30, -22]]);
      shape(g, [[26, -50], [36, -58 + n], [48, -60 + n], [56, -52 + n], [65, -44 + n], [62, -37 + n], [50, -38 + n], [40, -36], [30, -30]]);
      g.strokeStyle = INK; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(47, -58 + n); g.quadraticCurveTo(56, -66 + n, 50, -76 + n); g.moveTo(43, -58 + n); g.quadraticCurveTo(36, -68 + n, 42, -76 + n); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.moveTo(-32, -44); g.quadraticCurveTo(-42, -36, -37 + w * .3, -18); g.stroke(); shape(g, [[-37 + w * .3, -20], [-33 + w * .4, -10], [-38 + w * .4, -6], [-42 + w * .3, -12]]);
      cut(g, 1.5, [[24, -50], [18, -38], [22, -24]], [[-8, -44], [-12, -32], [-8, -20]], [[2, -45], [-2, -32], [2, -19]], [[-20, -45], [-24, -34], [-20, -22]], [[32, -50], [36, -42], [34, -32]], [[57, -41 + n], [62, -41 + n]]); g.fillStyle = CLAY; g.beginPath(); g.arc(50, -52 + n, 2.4, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(50, -52 + n, 1.1, 0, 7); g.fill(); g.restore();
    }
    function heracles(g, x, y, f, t, swing, mood) {
      g.save(); g.translate(x, y); g.scale(f * .84, .84); g.fillStyle = INK; const br = Math.sin(t * 2) * 1, hop = mood === 'win' ? Math.abs(Math.sin(t * 7)) * 7 : 0; g.translate(0, -hop);
      limbs(g, [[-5, -36, 9, -14, -18, 6], [-14, -18, 6, -11, -2, 3.6], [-11, -2, 3.4, -4, -1, 2.6], [6, -36, 9, 13, -20, 6], [13, -20, 6, 9, -2, 3.6], [9, -2, 3.4, 17, -1, 2.6]]);
      shape(g, [[-10, -44], [-16, -64 - br], [-15, -74 - br], [0, -78 - br], [15, -74 - br], [16, -64 - br], [10, -44], [13, -30], [0, -26], [-13, -30]]);
      /* the lion's skin: its head over his, its paws knotted on his chest, its tail behind */
      shape(g, [[-9, -84 - br], [-10, -98 - br], [-2, -106 - br], [10, -104 - br], [17, -97 - br], [13, -92 - br], [8, -84 - br], [2, -78 - br]]); shape(g, [[-12, -74 - br], [-20, -60], [-24, -38], [-18, -30], [-12, -42], [-8, -60]]); g.strokeStyle = INK; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-20, -34); g.quadraticCurveTo(-34, -28, -30, -14 + Math.sin(t * 3) * 3); g.stroke();
      const a = -1.15 + (swing > 0 ? (1 - swing) * swing * 6 : Math.sin(t * 1.5) * .05) - (mood === 'win' ? .5 : 0), sx = 13, sy = -72 - br, ex = sx + Math.cos(a + .9) * 15, ey = sy + Math.sin(a + .9) * 15, hx = ex + Math.cos(a) * 15, hy = ey + Math.sin(a) * 15; limbs(g, [[sx, sy, 6, ex, ey, 5], [ex, ey, 5, hx, hy, 3.6], [-13, -70 - br, 6, -24, -56, 4.6], [-24, -56, 4.6, -13, -46, 3.6]]); { const cx = hx + Math.cos(a + .5) * 40, cy = hy + Math.sin(a + .5) * 40; limbs(g, [[hx - Math.cos(a + .5) * 6, hy - Math.sin(a + .5) * 6, 2.6, cx, cy, 8]]); g.fillStyle = CLAY; for (const [u, w] of [[.5, -2], [.66, 3], [.82, -3], [.92, 2]]) { g.beginPath(); g.arc(lerp(hx, cx, u) - Math.sin(a) * w, lerp(hy, cy, u) + Math.cos(a) * w, 1.2, 0, 7); g.fill(); } }
      cut(g, 1.4, [[-9, -70 - br], [0, -65 - br], [9, -70 - br]], [[0, -65 - br], [0, -48]], [[-7, -58], [0, -56], [7, -58]], [[-11, -40], [0, -37], [11, -40]], [[-9, -33], [-7, -26]], [[-2, -33], [-1, -25]], [[6, -33], [6, -26]], [[-13, -22], [-10, -15]], [[13, -24], [11, -16]], [[-5, -98 - br], [0, -101 - br], [5, -99 - br]], [[3, -92 - br], [6, -84 - br], [0, -80 - br]], [[-17, -58], [-20, -42]]); g.fillStyle = PALE; g.beginPath(); g.moveTo(13, -95 - br); g.lineTo(15, -91 - br); g.lineTo(11, -93 - br); g.fill(); g.beginPath(); g.arc(6, -93 - br, 2, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(6.5, -93 - br, .9, 0, 7); g.fill();
      if (f < 0) g.scale(-1, 1); g.font = '15px "Caesar Dressing"'; g.textAlign = 'center'; 'HERACLES'.split('').forEach((q, i) => g.fillText(q, f * -40, -104 + i * 13)); g.restore();
    }
    function throne(g, q, t) {
      g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.fillStyle = INK; const fl = q.out ? Math.sin(t * 24) * .5 : 0;
      g.fillRect(-27, -8, 50, 8); g.fillRect(-25, -34, 5, 30); g.fillRect(14, -34, 5, 30); g.fillRect(-28, -38, 50, 7); g.fillRect(-29, -88, 6, 54); shape(g, [[-34, -88], [-26, -102], [-18, -88], [-26, -82]]); g.fillRect(-1, -8, 34, 5);
      limbs(g, [[-10, -44, 9, 12, -42, 7], [12, -42, 6.4, 14, -14, 4], [14, -12, 3.4, 23, -10, 2.6]]); shape(g, [[-18, -40], [-21, -66], [-12, -76], [1, -74], [6, -60], [4, -40]]); limbs(g, [[1, -68, 5, 13, -58 - fl * 20, 4], [13, -58 - fl * 20, 4, 22, -68 - fl * 34, 3], [-14, -70, 5, -2, -56, 4.4], [-2, -56, 4, 8, -50, 3]]);
      shape(g, [[-13, -80], [-12, -93], [-2, -96], [5, -90], [9, -86], [6, -82], [8, -72], [1, -70], [-5, -74]]); g.beginPath(); g.moveTo(-13, -92); for (const [x, y] of [[-15, -104], [-9, -97], [-5, -107], [-1, -98], [5, -104], [4, -92]]) g.lineTo(x, y); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); g.moveTo(22, -40 - fl * 34); g.lineTo(22, -110 - fl * 34); g.stroke(); g.beginPath(); g.arc(22, -112 - fl * 34, 4, 0, 7); g.fill();
      cut(g, 1.4, [[-12, -70], [-8, -56], [-12, -42]], [[-5, -72], [-1, -58], [-4, -42]], [[-2, -46], [12, -45]], [[10, -34], [12, -20]], [[3, -81], [6, -81]], [[0, -76], [4, -73]], [[-9, -90], [4, -90]]); g.strokeStyle = CLAY; g.beginPath(); for (let x = -24; x < 20; x += 8) { g.moveTo(x, -35.5); g.lineTo(x + 4, -33); } g.stroke(); g.fillStyle = PALE; g.beginPath(); g.arc(1, -86, 2.1, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(1.6, -86, 1, 0, 7); g.fill(); g.restore();
    }
    function olive(g, x, y, t) { g.fillStyle = INK; limbs(g, [[x, y + 4, 7, x + 4, y - 26, 4], [x + 4, y - 26, 3.4, x - 14, y - 50, 1.6], [x + 4, y - 26, 3.4, x + 24, y - 52, 1.6], [x + 4, y - 26, 3, x + 6, y - 62, 1.4]]); for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 8 + (i * 37 % 30), X = x + 5 + Math.cos(a) * r * 1.15, Y = y - 56 + Math.sin(a) * r * .62 + Math.sin(t * 1.5 + i) * .8; g.beginPath(); g.ellipse(X, Y, 6, 2.5, a * 1.7, 0, 7); g.fill(); } }
    function columns(g, [x, y, w, h]) { g.save(); g.globalAlpha = .3; g.fillStyle = INK; for (let i = 0; i < 3; i++) { const X = x + w * (i + .5) / 3; g.fillRect(X - 8, y + 9, 16, h - 14); g.fillRect(X - 13, y, 26, 9); g.fillRect(X - 12, y + h - 6, 24, 6); } g.globalAlpha = .55; g.strokeStyle = CLAY; g.lineWidth = 1.4; g.beginPath(); for (let i = 0; i < 3; i++) { const X = x + w * (i + .5) / 3; for (const d of [-4, 0, 4]) { g.moveTo(X + d, y + 12); g.lineTo(X + d, y + h - 8); } } g.stroke(); g.restore(); }
    function amphorae(g, [x, y, w, h], hit, t) { const n = Math.floor(w / 42); for (let i = 0; i < n; i++) { const X = x + (i + .5) * w / n, B = y + h, j = hit ? Math.sin(t * 20 + i) * 2 : 0; g.save(); g.translate(X + j, B); g.fillStyle = INK; shape(g, [[-3, 0], [-13, -22], [-14, -38], [-6, -50], [-5, -60], [5, -60], [6, -50], [14, -38], [13, -22], [3, 0]]); g.fillRect(-8, -64, 16, 5); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-6, -58); g.quadraticCurveTo(-18, -58, -13, -40); g.moveTo(6, -58); g.quadraticCurveTo(18, -58, 13, -40); g.stroke(); cut(g, 1.4, [[-13, -36], [0, -34], [13, -36]], [[-13, -28], [0, -26], [13, -28]]); g.fillStyle = CLAY; g.font = '9px "Caesar Dressing"'; g.textAlign = 'center'; g.fillText(['XXX', 'RED', 'RED', 'RED'][i % 4], 0, -16); g.restore(); } }
    function sea(g, P, t, hole) { const x0 = Math.max(P[0][0], -44), x1 = Math.min(P[1][0], 1004), y0 = P[0][1], y1 = P[2][1]; if (hole) { const q = g.createLinearGradient(0, y0 - 50, 0, y1); q.addColorStop(0, 'rgba(29,20,16,0)'); q.addColorStop(.5, INK); g.fillStyle = q; g.fillRect(x0, y0 - 50, x1 - x0, y1 - y0 + 50); return; } g.save(); g.beginPath(); g.rect(x0, y0 - 14, x1 - x0, y1 - y0 + 20); g.clip(); for (let j = 0; j < 4; j++) { g.fillStyle = j % 2 ? CLAY : INK; g.beginPath(); g.moveTo(x0 - 30, y1 + 20); const o = (t * (14 - j * 3) + j * 13) % 34; for (let x = x0 - 40; x < x1 + 40; x += 34) { const X = x + o, Y = y0 + j * 13; g.lineTo(X, Y + 9); g.quadraticCurveTo(X + 8, Y - 9, X + 20, Y - 4); g.quadraticCurveTo(X + 27, Y + 1, X + 20, Y + 4); g.quadraticCurveTo(X + 24, Y + 9, X + 34, Y + 9); } g.lineTo(x1 + 60, y1 + 20); g.fill(); } g.restore(); }

    /* ---------------- the pot itself ---------------- */
    const key = (g, x0, x1, y, h, off) => { const w = h * 1.24, n0 = Math.floor((x0 + off) / w) - 1; g.strokeStyle = INK; g.lineWidth = h * .135; g.lineJoin = 'miter'; g.beginPath(); for (let n = n0; n * w - off < x1 + w; n++) { const x = n * w - off, a = h * .135; g.moveTo(x, y + h - a / 2); g.lineTo(x, y + a / 2); g.lineTo(x + w - 2 * a, y + a / 2); g.lineTo(x + w - 2 * a, y + h - 2.6 * a); g.lineTo(x + 2.1 * a, y + h - 2.6 * a); g.lineTo(x + 2.1 * a, y + 2.8 * a); g.lineTo(x + w - 4.2 * a, y + 2.8 * a); g.moveTo(x, y + h - a / 2); g.lineTo(x + w, y + h - a / 2); } g.stroke(); };
    const rays = (g, x0, x1, y, h, off) => { const w = 22; g.fillStyle = INK; g.beginPath(); for (let n = Math.floor((x0 + off) / w) - 1; n * w - off < x1 + w; n++) { const x = n * w - off; g.moveTo(x, y + h); g.lineTo(x + w / 2, y); g.lineTo(x + w, y + h); } g.fill(); };
    function palmette(g, x, y, z) { g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = INK; for (let i = -4; i <= 4; i++) { g.save(); g.rotate(i * .36); g.beginPath(); g.ellipse(0, -42 + Math.abs(i) * 2, 6.4, 24 - Math.abs(i), 0, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.arc(0, -10, 12, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4.5; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 6); g.bezierCurveTo(s * 16, 30, s * 50, 22, s * 44, 0); g.bezierCurveTo(s * 40, -14, s * 24, -8, s * 28, 2); g.stroke(); } g.fillStyle = CLAY; g.beginPath(); g.arc(0, -10, 5, 0, 7); g.fill(); g.restore(); }
    let pot = null, crack = null;
    const W0 = {
      opening: 3, scene,
      size() { pot = null; },
      back(g, v, cam) {
        if (!pot) { pot = g.createLinearGradient(v.x, 0, v.x + v.w, 0); pot.addColorStop(0, '#8a4220'); pot.addColorStop(.16, '#cd6f3b'); pot.addColorStop(.42, '#e68f57'); pot.addColorStop(.6, '#df8149'); pot.addColorStop(.86, '#c0632f'); pot.addColorStop(1, '#70321a'); } g.fillStyle = pot; g.fillRect(v.x - 20, v.y - 20, v.w + 40, v.h + 40);
        for (let k = -1; k < 3; k++) { const x = k * 1500 + 1230 - cam[0]; if (x < v.x - 320 || x > v.x + v.w + 320) continue; for (const s of [-1, 1]) { g.fillStyle = INK; g.fillRect(x + s * 226 - 4, 40, 8, 462); g.fillRect(x + s * 212 - 2, 40, 4, 462); } for (const [y, z] of [[160, 1.35], [330, 1.35], [478, 1.1]]) { palmette(g, x, y, z); if (z > 1.2) { palmette(g, x - 110, y + 78, .95); palmette(g, x + 110, y + 78, .95); } } }
      },
      front(g, v, cam, t, phase, pt) {
        const x0 = v.x - 20, x1 = v.x + v.w + 20; g.fillStyle = INK; g.fillRect(x0, v.y - 20, x1 - x0, 20 - v.y + 2); g.fillStyle = CLAY; g.fillRect(x0, 2, x1 - x0, 34); key(g, x0, x1, 5, 28, cam[0]); g.fillStyle = INK; g.fillRect(x0, 36, x1 - x0, 4); g.fillRect(x0, 502, x1 - x0, 4); g.fillStyle = CLAY; g.fillRect(x0, 506, x1 - x0, 40 - v.y); rays(g, x0, x1, 510, 30 - v.y * .5, cam[0]); g.fillStyle = INK; g.fillRect(x0, 540 - v.y * .5, x1 - x0, 30 - v.y);
        /* light on a round pot, which does not turn with it, and the cracks, which do */
        const q = g.createLinearGradient(v.x, 0, v.x + v.w, 0); q.addColorStop(0, 'rgba(30,8,4,.62)'); q.addColorStop(.1, 'rgba(30,8,4,.24)'); q.addColorStop(.24, 'rgba(30,8,4,0)'); q.addColorStop(.3, 'rgba(255,236,205,.10)'); q.addColorStop(.36, 'rgba(255,236,205,.16)'); q.addColorStop(.43, 'rgba(255,236,205,.04)'); q.addColorStop(.8, 'rgba(30,8,4,.05)'); q.addColorStop(.92, 'rgba(30,8,4,.34)'); q.addColorStop(1, 'rgba(30,8,4,.72)'); g.fillStyle = q; g.fillRect(x0, v.y - 20, x1 - x0, v.h + 40);
        if (!crack) { const r = rng(9); crack = Array.from({ length: 26 }, () => { let x = r() * 4200 - 300, y = r() * 540, a = r() * 7; return Array.from({ length: 9 }, () => { a += (r() - .5) * 1.5; x += Math.cos(a) * 22; y += Math.sin(a) * 22; return [x, y]; }); }); } g.strokeStyle = 'rgba(40,14,6,.4)'; g.lineWidth = 1; g.beginPath(); for (const P of crack) { if (P[0][0] - cam[0] < x0 - 200 || P[0][0] - cam[0] > x1 + 200) continue; P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0] - cam[0], p[1])); } g.stroke();
        if (phase === 'open') { const u = clamp(pt / .9, 0, 1), o = clamp((pt - 2.4) / .6, 0, 1); g.globalAlpha = (1 - o) * smooth(u); g.fillStyle = 'rgba(29,16,10,.82)'; g.fillRect(x0, 180, x1 - x0, 176); g.fillStyle = PALE; g.textAlign = 'center'; g.font = '66px "Caesar Dressing"'; g.fillText('THE FIFTH LABOR', 480, 268); g.font = '24px "Caesar Dressing"'; g.fillText(two ? 'HE WENT BACK FOR HIS SANDALS' : 'A TRUE STORY. THIRTY YEARS. THREE THOUSAND COWS. NO SHOVEL.', 480, 318); g.globalAlpha = 1; }
        if (phase === 'end') { const s = smooth(clamp(pt / .28, 0, 1)), z = 1 + (1 - s) * 2.4; g.save(); g.translate(480, 262); g.rotate(-.12); g.scale(z, z); g.globalAlpha = s; g.strokeStyle = WINE; g.fillStyle = WINE; g.lineWidth = 9; g.strokeRect(-190, -66, 380, 128); g.lineWidth = 3; g.strokeRect(-177, -53, 354, 102); g.font = '92px "Caesar Dressing"'; g.textAlign = 'center'; g.fillText('PAID', 0, 34); g.restore(); if (pt > 1.2) { g.globalAlpha = smooth((pt - 1.2) / .5); g.fillStyle = 'rgba(29,16,10,.86)'; g.fillRect(x0, 396, x1 - x0, 66); g.fillStyle = PALE; g.font = '24px "Caesar Dressing"'; g.textAlign = 'center'; g.fillText(two ? 'AND THAT IS WHY THE GREEKS INVENTED THE CONTRACT' : 'AND THAT, CITIZENS, IS WHERE THE WORD “AUGEAN” COMES FROM', 480, 437); g.globalAlpha = 1; } }
      },
      ends() { sfx.thud(); api.shake(.7); api.buzz(60); }, ending: (dt, t) => t > 5.4,
      pans() { api.puff(240, 160, 1.9, .26, 'lowpass'); for (let i = 0; i < 5; i++) api.tone(190 + i * 14, 176 + i * 12, .22, .05, 'sawtooth', .2 + i * .3); }
    };
    return W0;
  }

  const one = { star: { need: 4, say: 'Flush the king within four seconds of wetting his feet' }, end: 'Flushed with success', chapters: [
    { name: 'Thirty Years of Shit', goal: 'King Augeas has three thousand cows and has never once picked up a fork. Heracles has till sundown, and no fork either.', how: 'Dig with your finger. Lead the river through the stable and out to the sea.', ball: '48 baskets of clay or fewer', hints: ['The water needs a way out before it gets a way in, or the cows go swimming.', 'Dig from the stable’s right wall to the sea first. Then from the bottom of the river, under the black pillar, into the stable.', 'Right wall at floor level, straight to the sea. Then start under the river, slip beneath the tip of the pillar, and go in through the left wall, well above the wine cellar.'] },
    { name: 'The Good Stuff', goal: 'There’s a second stable, a second river, and a bottomless pit in between. There’s also a heap of shit so old that it doesn’t wash off anymore.', how: 'Old shit falls, and it piles up. It doesn’t dissolve.', ball: '54 baskets of clay or fewer', hints: ['The pit swallows the river. So give it something it can’t swallow.', 'Open the floor of the vintage heap, and it drops into the pit and fills it to the brim. Then water can cross.', 'Dig straight down from the heap into the pit. Then the stable’s way out to the sea, then from the pit to the stable, and the river last.'] },
    { name: 'The Invoice', goal: 'The stables are spotless and the king won’t pay. He’s sitting on his throne, in his hall, with the window open.', how: 'Stop up both drains, fill the hall, and see what floats.', ball: '34 baskets of clay or fewer', hints: ['It’s a big toilet, if you think about it. It only needs to be blocked.', 'Each vintage heap is right above a drain. Dig straight down and let it drop. Then let the rivers in.', 'Two short shafts straight down from the heaps, through the gaps in the black ceiling. When both drains are stopped up, dig from the lake into the hall’s left wall, near the floor.'] }] };
  const twoR = { star: { need: 4, say: 'Flush the king within three seconds of wetting his feet' }, end: 'A royal flush', chapters: [
    { name: 'Upstairs, Downstairs', goal: 'They moved half the cows in downstairs to save on rent. One river has to do both floors, and the sea is at the far end.', how: 'Everything that’s washed out upstairs comes down on whoever lives downstairs.', ball: '44 baskets of clay or fewer', hints: ['Start at the sea and work backward: the last door first, the river last of all.', 'Downstairs to the sea, then upstairs to downstairs through the gap in the black floor, then the river to upstairs.', 'Left wall downstairs, at the floor, out to the sea. From the gap upstairs, slanting left, into downstairs. The river comes in through the upstairs right wall, high above the wine.'] },
    { name: 'Roll Out the Barrel', goal: 'Another pit, and this time the vintage isn’t over it. It’s well off to the right, and lazy.', how: 'Old shit slides, but only down a slope that’s steep enough.', ball: '70 baskets of clay or fewer', hints: ['It won’t fall sideways. It will slide, if you dig it a chute.', 'A chute of 45 degrees or steeper, from the left end of the heap down to the mouth of the pit.', 'Go out through the heap’s left wall, above the black shelf, and dig down and to the left at a good slant, right into the pit. Then the rest as before: sea, stable, river.'] },
    { name: 'Second Notice', goal: 'The king has had a third drain put in, and bought no more shit than he had. He thinks he’s clever.', how: 'Three drains, two heaps. One of them is bigger.', ball: '46 baskets of clay or fewer', hints: ['One heap has enough in it for two drains.', 'The big heap sits between two gaps in the ceiling. A chute to either side.', 'Small heap, straight down. Big heap, one slanting chute out of its bottom left corner and one out of the bottom right, each to the nearest gap. Then the river, through the right wall.'] }] };

  Epics.add({ id: 'labor', name: 'The Fifth Labor', song: 'ep_labor', fonts: ['20px "Caesar Dressing"', '20px "IM Fell English"'], step: [1500, 0], pan: 3, begin: 'To work', retry: 'Dig again', part: k => `Labor the Fifth, ${['Part One', 'Part Two', 'Part Three'][k]}`, one, two: twoR, make,
    /* the ways it is known to work, for tools/epic_ways.js: [when, then the points of each stroke] */
    stars: { one: [2, [[.2, [416, 200], [416, 252]], [.8, [608, 200], [608, 252]], [3.5, [336, 330], [290, 318], [262, 300]], [3.9, [336, 352], [290, 340], [254, 312]], [4.3, [336, 372], [290, 360], [240, 318]]]], two: [2, [[.2, [310, 204], [310, 256]], [.8, [490, 206], [456, 250], [452, 262]], [1.4, [594, 206], [572, 256], [570, 262]], [5, [640, 330], [700, 300], [744, 280]], [5.4, [640, 350], [700, 320], [750, 296]], [5.8, [640, 368], [700, 340], [760, 306]]]] },
    ways: { one: [[[.2, [750, 418], [800, 420], [864, 430]], [1.2, [200, 226], [262, 274], [338, 322], [400, 322], [474, 322]]], [[.2, [538, 250], [538, 300]], [3, [160, 420], [88, 430]], [3.6, [512, 296], [460, 304], [412, 330]], [4.6, [776, 226], [700, 262], [610, 290], [560, 296]]], [[.2, [416, 200], [416, 252]], [.8, [608, 200], [608, 252]], [3.5, [220, 306], [290, 350], [336, 356]]]],
      two: [[[.2, [122, 446], [66, 446]], [.8, [495, 290], [440, 316], [396, 336], [372, 362]], [2, [780, 214], [700, 236], [604, 240]]], [[.2, [548, 212], [510, 250], [446, 322]], [5, [800, 424], [886, 432]], [5.6, [452, 308], [500, 318], [566, 356]], [6.6, [190, 216], [290, 270], [390, 306], [440, 306]]], [[.2, [310, 204], [310, 256]], [.8, [490, 206], [456, 250], [452, 262]], [1.4, [594, 206], [572, 256], [570, 262]], [5, [750, 292], [690, 330], [634, 350]]]] } });
})(typeof window !== 'undefined' ? window : globalThis);
