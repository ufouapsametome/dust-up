/* Dust-Up: Nice Package, the parcel campaign: forty forts in four places, ten to a place, and a second round of each.
   Every fort is one idea that can be seen from the launcher (nothing is hidden, a player only has to work out what it means). The first four of a place show what is new in it: Muncher and the tubes over the city, Deuce and the pipes under it, the Ball Crusher and the rides at the fair, the stamp, the light switch and the springs at Returns.
   Five to eight each bring one more machine of their own, nine puts several of them together, and ten is the boss.
   Above each fort is what it is about in both rounds. lines are ways to do it (tools/lab.js plays them: kind:angle:when to tap), the first one being the way it was meant; hints get plainer one by one. Round 2 is always the same machine with the obvious way taken out of it.
   The rules for all this are in parcel_rules.js and parcel_more.js. The four worlds and the campaign number come from how many there are already, so nothing in here minds where in the game it ends up. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { cos, sin, PI, min, max } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const W = Levels.WORLDS.length, C = max(...Levels.WORLDS.map(w => w.camp || 0)) + 1;          // the first of its four worlds, and the number of the campaign: whatever comes next
  Levels.WORLDS.push(
    { key: 'skyline', name: 'Air Male', camp: C },
    { key: 'sewer', name: 'The Lower Intestine', camp: C },
    { key: 'fair', name: 'Tilt-a-Hurl', camp: C },
    { key: 'returns', name: 'The Dead Letter Orifice', camp: C });
  const box = (b, look, x0, y0, x1, y1, o) => b.land(look, [[x0, y0], [x0, y1], [x1, y1], [x1, y0]], o);

  const FORTS = [
    /* ---------------- Air Male ---------------- */
    /* Muncher is what he eats. Round 1: the ball makes him heavy enough for a brick wall, the date floats him over a tower no throw clears; which one first is up to the player. Round 2: the ball hangs down in the alley, so the date comes first and the ball is dessert (up, tap over the alley, land on it: one throw, two courses). For the crates he needs neither: with nothing in his belly a tap bites. */
    { id: 'dnc1', world: W, name: 'Box Lunch', settle: 0, q: 'snacky snacky snacky', tough: 1, star: ['shots', 2], pom: [8500, 12500], tip: 'One box makes him heavy. One gets him high',
      hints: ['Muncher eats whatever box he hits first, and then he’s what was in it.', 'The ball makes him heavy enough for a brick wall. The date floats, right over a skyscraper.', 'Eat the ball on the way to the bricks. Then eat the date, and tap when he’s over the alley.'],
      lines: [['ball for the bricks, date for the alley', 'snacky:21', 'snacky:32:x20.6'], ['the date first, over the top of the ball', 'snacky:72:x20.6', 'snacky:21']],
      two: { q: 'snacky snacky', tough: 1, star: ['neat', 3], pom: [5500, 9500], hints: ['Two boxes on the menu, and one of them hangs in the alley.', 'Nobody says he has to stop at one box. After the air is out of him he can eat again.', 'Eat the date, tap over the alley, and let him fall onto the ball. The crates he can simply bite.'], lines: [['two courses, then the crates', 'snacky:32:x20.6', 'snacky:4:x7.5'], ['the crates first', 'snacky:4:x7.5', 'snacky:32:x20.6'], ['for the star: leave the crates alone and come in through the roof', 'snacky:32:x20.6', 'snacky:80:-:1:1']] },
      build(b, two) {
        if (!two) b.sock(15.9, 3.1);
        const A = 19.4, B = 20.1, C = two ? 21.86 : 21.6, H = 8.9;
        box(b, 'tin', A, 0, B, H); box(b, 'tin', C, 0, C + 1.5, 6.4); b.hung('date', 15.9, 5.8, 9.4, { aim: 2 });
        if (!two) {
          b.hung('ball', 8.4, 3.7, 8.6, { aim: 2 });
          box(b, 'tin', 10.7, 0, 15.2, 2.9); for (const x of [11.4, 14.5]) b.stack('brick', x, 2.9, 2, { w: 1.1 }); b.put('slab', 12.95, 4.14, { w: 4.2 }); b.bot('max', 12.95, 2.9); b.bot('mini', 12.95, 4.46); b.bot('sweeper', 20.85, 0);
        } else {
          b.hung('ball', 20.98, 4.4, 9.4); b.bot('max', 20.98, 0);
          box(b, 'tin', 9.4, 0, 16, 1); for (const x of [10, 11.15, 12.3]) b.stack('crate', x, 1, 2, { strong: 3 }); box(b, 'tin', 15.7, 1, 16, 3.2); b.put('slab', 12.7, 3.2, { w: 6.6 }); b.bot('sweeper', 13.6, 1); b.bot('mini', 14.9, 1);
        }
      } },
    /* Tubes. Round 1: three holes, three ways out, and the top one, the one anybody tries first, comes straight back. The pipes cross, so they have to be followed with a finger. Round 2: six of them. One leads to a button that turns the fan round, and then the two over the robots suck. One throw is enough for whoever looks before she leaps. */
    { id: 'dnc2', world: W, name: 'Any Hole’s a Goal', settle: 0, q: 'fluff clod fluff clod', tough: 1, star: ['shots', 2], pom: [11000, 15000], tip: 'It sucks at one end and blows at the other',
      hints: ['Each hole comes out somewhere. Follow the pipe with your finger.', 'One of them only sends her right back to you.', 'The bottom hole is for Fluffer. Chode wants the middle one.'],
      lines: [['bottom hole, then the middle one', 'fluff:6', 'clod:29'], ['the top one first: right back at you', 'fluff:45', 'clod:29', 'fluff:6']],
      two: { q: 'fluff fluff', tough: 1, star: ['shots', 1], pom: [5500, 9500], hints: ['Forget the robots for a minute. Look for the button.', 'What sucks can blow, and what blows can suck. There’s a button for that.', 'The third hole from the bottom leads to the button. Then stand back.'], lines: [['the one that leads to the fan', 'fluff:26'], ['straight at the robots first', 'fluff:12', 'fluff:26']] },
      build(b, two) {
        const M = 9.2, room = (x0, y0, x1, y1, t = 0.35) => b.land('tin', [[x0 - t, y0 - t], [x0 - t, y1 + t], [x1 + t, y1 + t], [x1 + t, y0 - t]], { holes: [[[x0, y0], [x0, y1], [x1, y1], [x1, y0]]] });
        if (!two) {
          room(18.4, 4.3, 21.6, 7.2); b.bot('max', 20, 4.3); room(18.4, 0.35, 22.6, 2.5); b.bot('mini', 19.9, 0.35); b.bot('mini', 21.2, 0.35);
          b.tube([[M, 7.7], [12.4, 7.7], [12.4, 3.4], [15.8, 3.4], [15.8, 0.95], [10.9, 0.95]]);
          b.tube([[M, 5.1], [14, 5.1], [14, 8.7], [20, 8.7], [20, 7.1]]);
          b.tube([[M, 2.5], [10.7, 2.5], [10.7, 6.5], [17, 6.5], [17, 0.95], [18.4, 0.95]]);
        } else {
          room(18.4, 4.7, 21.8, 7.4); b.bot('sweeper', 20.1, 4.7); room(18.4, 0.35, 22.5, 2.6); b.bot('mini', 19.6, 0.35); b.bot('mini', 20.7, 0.35); room(12.7, 0.35, 15.3, 1.7);
          const T = { turn: 'FAN', reach: 3 }, U = { turn: 'FAN' };
          b.tube([[M, 9.4], [11.5, 9.4], [11.5, 10.9], [7.2, 10.9]], U); b.tube([[M, 7.8], [15.3, 7.8], [15.3, 4.2], [17, 4.2], [17, 1.3], [18.4, 1.3]], T);
          b.tube([[M, 6.2], [12.8, 6.2], [12.8, 9.7], [23.5, 9.7], [23.5, 3.4]], U); b.tube([[M, 4.6], [11.5, 4.6], [11.5, 6.9], [14, 6.9], [14, 1.8]], U);
          b.tube([[M, 3], [10.4, 3], [10.4, 5.5], [16.5, 5.5], [16.5, 8.7], [20.1, 8.7], [20.1, 7.3]], T); b.tube([[M, 1.4], [11.5, 1.4], [11.5, 3.3], [17.7, 3.3]], U);
          b.plunger(14, 0.85, 'FAN'); b.aim(1);
        }
      } },
    /* Lifts: take the load off and they go up, put it on and they go down. One pair of robots stands on a lift with a load on it, the other pair stands under a lift without one, so the anvil has to change places. Round 1: blow it across, or shove it. Round 2: the other way round, so whoever does it has to get behind it, and a shove from the front throws the load away for good. */
    { id: 'dnc3', world: W, name: 'Blow Your Load', settle: 0, q: 'achoo fluff', tough: 1, star: ['plain'], pom: [6000, 10000], tip: 'One man’s load is another man’s lunch',
      hints: ['Take the load off a lift and up it goes. Put it on one and down it goes.', 'That anvil is on the wrong lift. Somebody has to move it over.', 'Blowie, straight at the anvil. Tap when she gets there and she blows it across.'],
      lines: [['blow it across', 'achoo:35:x11'], ['no sneezing, just a shove', 'achoo:5', 'fluff:43']],
      two: { q: 'achoo fluff achoo fluff', tough: 1, star: ['shots', 1], pom: [14000, 18000], hints: ['Same load, other way around. A shove from the front sends it over the edge.', 'It has to come back toward you, so she has to get behind it.', 'Lob Blowie over the anvil and tap once she’s past it. A good sneeze goes every which way.'], lines: [['from behind', 'achoo:49:x18.4'], ['up and over', 'achoo:65:x17.8']] },
      build(b, two) {
        const w = 1.5, T = 0.3, shaft = (x, R) => { box(b, 'tin', x - w - T, 0, x - w, R + T); box(b, 'tin', x + w, 0, x + w + T, R + T); box(b, 'tin', x - w, R, x - 0.2, R + T); box(b, 'tin', x + 0.2, R, x + w, R + T); };
        /* up: they stand on the pad, and it is the load that keeps it down. down: they stand under it, and a load would bring it down on them */
        const up = (x, plate) => { shaft(x, 3.9); b.pad(x, 0.2, 2.8, { sag: 0.9, up: 4, down: 0.1, pole: plate - 0.56 }, (t, p) => { b.bot('mini', x - 0.85, t); b.bot('mini', x + 0.85, t); b.put('anvil', x, p); }); };
        const down = (x, plate, stop) => { shaft(x, 3.2); b.pad(x, 2.6, 2.8, { sag: 0.9, up: 0.2, down: 2.6, pole: plate - 2.96, plate: 2.4, stop }); b.bot('mini', x - 0.75, 0); b.bot('mini', x + 0.75, 0); };
        if (two) { down(12.4, 5.7, -0.7); up(16.4, 7); } else { up(12.4, 7); down(16.2, 5.7, 0.7); }
      } },
    /* Drones stay up as long as they can see their leader. Glass does not help, a paper bag does, and so does a very large man. Round 1: one leader in a glass booth, a bag over his head, a date under his nose. Round 2: everybody looks at somebody, and two of them look at nobody. Two throws at the followers are two throws wasted. */
    { id: 'dnc4', world: W, name: 'Circle Jerk', settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['dropped7', 5], pom: [19500, 23500], tip: 'They only stay up while they can see him',
      hints: ['The one in the glass booth is the leader. Lose sight of him, and they lose the will to live.', 'Glass is no good to hide behind. A paper bag is. So is a very large man.', 'Cut the bag loose, so that it drops over the booth. The box below him takes care of the other two.'],
      lines: [['a bag over his head, a date under his nose', 'fluff:49', 'fluff:12'], ['the date first', 'fluff:12', 'fluff:49']],
      two: { q: 'fluff fluff', tough: 1, star: ['dropped7', 8], pom: [24000, 28000], hints: ['Everybody up there is looking at somebody. Follow the looks.', 'Follow them all the way up, and there are two of them who look at nobody.', 'One sits in the booth without a roof: drop in on him. The other one is all the way at the back.'], lines: [['the two who look at nobody', 'fluff:71', 'fluff:62:-:1:3'], ['one knocks the other one into the booth', 'fluff:42', 'fluff:62:-:1:3'], ['for the star: the one at the back first, and nobody else touched', 'fluff:52.7:1.11', 'fluff:63:-:0.87:1.5']] },
      build(b, two) {
        if (!two) b.sock(23.4, 3.4);
        if (!two) {
          const X = 16, Y = 5; b.booth(X, Y); b.bot('swarm', X, Y - 0.48); b.leads();
          for (const [a, r] of [[172, 3.1], [142, 3], [38, 3], [8, 3.1], [238, 2.9], [-58, 2.9]]) { b.bot('swarm', X + cos(a * PI / 180) * r, Y + sin(a * PI / 180) * r - 0.48); b.heeds(); }
          b.hang('bag7', X, Y + 1.3, 11, { two: false }); b.hung('date', X, Y - 2.65, Y - 0.9, { w: 0.9, h: 0.9 });
        } else {
          const at = (x, y, lead, heed) => { b.bot('swarm', x, y - 0.48); if (lead) b.leads(lead); if (heed) b.heeds(heed); };
          b.booth(17, 3.5, 2.2, 2.6, 1); at(17, 3, 'G'); at(14.2, 3.4, 'A', 'G'); at(14.2, 6.3, 'B', 'G'); at(11.5, 5, 0, 'A'); at(11.9, 1.3, 0, 'A'); at(12.4, 8.2, 0, 'B');
          at(22, 4.6, 'H'); at(19.6, 6.9, 'C', 'H'); at(22.4, 8.4, 0, 'C'); at(20.6, 1.5, 0, 'H');
        }
      } },
    /* Beans: in with them, and he takes off in a straight line, whichever way he is heading at that moment. Round 1: they float in a row, level with the top of his arc, so let go at the top. Round 2: they float on a slope, so let go while he is still climbing. Later is too flat. */
    { id: 'dnc5', world: W, name: 'Tail Wind', settle: 0, q: 'snacky snacky', tough: 1, star: ['shots', 1], pom: [10000, 14000], tip: 'Beans go in. You know the rest',
      hints: ['Muncher hasn’t had beans before. They leave him faster than they went in.', 'With beans in him he takes off in a straight line, whichever way he’s heading at that moment.', 'Eat the beans on the way up, and let go at the very top, when he’s heading straight for all three.'],
      lines: [['let go at the top', 'snacky:35:x14.2']],
      two: { q: 'snacky snacky snacky', tough: 1, star: ['multi', 5], pom: [16500, 20500], hints: ['They have taken the stairs. At the top of his arc he would go straight past underneath them.', 'He goes wherever he is heading. On the way up that is up.', 'Eat the beans, and let go right away, while he’s still climbing as steeply as they are.'], lines: [['let go on the way up', 'snacky:32:x8']] },
      build(b, two) {
        const drone = (x, y) => b.bot('swarm', x, y - 0.48);
        if (!two) {
          b.notice(18.9, 8.72, 3.4, 1.2, ['QUIET ZONE', '(we can hear you)']); b.hung('beans', 10, 5.55, 10, { aim: 2 }); for (const x of [16.6, 19, 21.4]) drone(x, 6.55); b.glass(15.2, 7.8, 22.9, 7.96); b.glass(22.74, 5.2, 22.9, 7.8);
          box(b, 'tin', 11.7, 0, 12.9, 4.9); b.bot('mini', 12.3, 4.9);
        } else {
          const A = 18 * PI / 180, at = d => [7.96 + d * cos(A), 5.11 + d * sin(A)]; b.notice(17.6, 3.2, 3.2, 1.2, ['QUIET ZONE', '(we can smell you)'], { feet: 2.6 }); b.hung('beans', 6, 3.8, 8.6, { aim: 2 }); for (const d of [4.4, 7.3, 10.2, 13.1]) drone(...at(d)); const u = at(3.4), v = at(14.4), k = 1.3; b.pane(u[0] - k * sin(A), u[1] + k * cos(A), v[0] - k * sin(A), v[1] + k * cos(A));
          box(b, 'tin', 7.2, 0, 8.4, 2.5); b.bot('mini', 7.8, 2.5);
        }
      } },
    /* The fan turns round, and the room is emptied through the chimney. Round 1: the button is inside, and the only way in is the chimney, once the bell has taken the lid off. Round 2: a big one gets sucked into the hole first and sticks. Turn the fan again and he comes out like a cork, lands on the button himself, and the rest of them go up the chimney after all. */
    { id: 'dnc6', world: W, name: 'Sucks to Be You', settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['posted7', 4], pom: [6000, 10000], tip: 'It blows in here. It could also suck',
      hints: ['There’s a switch in there that turns the fan around. Then it sucks where it blew.', 'Nobody gets in there but down the chimney, and the chimney has a lid on it.', 'Ring the bell, and drop one down the chimney. She comes out flying right at the switch.'],
      lines: [['ring first, then down the chimney', 'fluff:4', 'fluff:79']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['posted7', 3], pom: [8500, 12500], hints: ['That’s a big one. He’ll never fit down that hole.', 'So he gets stuck in it, and nobody else gets out. Unless somebody turns the fan around again.', 'Hit the switch: he plugs the hole like a cork. Hit it once more, and he comes out like one.'], lines: [['down the chimney, then the other switch', 'fluff:79', 'fluff:62:-:1:3'], ['the other switch twice', 'fluff:62', 'fluff:62:-:1:4']] },
      build(b, two) {
        const L = 15.4, R = two ? 20.9 : 21.4, H = 3.7;
        box(b, 'tin', L - 0.62, 0, L - 0.32, H); box(b, 'tin', L - 0.62, H, R + 0.3, H + 0.3); box(b, 'tin', R, 0, R + 0.3, H);
        if (!two) {
          b.tube([[11, 5.6], [11, 2.5], [15.2, 2.5]], { turn: 'F', shut: 'L', reach: 1.9, r: 1.2, pull: 6.4 }); for (const x of [16.4, 17.5, 18.6, 19.7]) b.bot('mini', x, 0);
          b.plunger(R - 0.32, 1.5, 'F', { a: PI / 2 }); b.bell(8.6, 1, 'L');
        } else {
          b.tube([[11, 5.6], [11, 2.5], [15.2, 2.5]], { turn: 'F', reach: 1.9, r: 1.2, pull: 6.4 }); b.bot('max', 16.7, 0); for (const x of [18.4, 19.3, 20.2]) b.bot('mini', x, 0);
          b.plunger(R - 0.32, 1.7, 'F', { a: PI / 2 }); box(b, 'tin', 22.75, 0, 23.65, 1.5); b.plunger(23.2, 1.95, 'F');
        }
      } },
    /* A lift that goes down as far as you weigh, with a lean to it, so everybody gets off at the floor he has come to. Round 1: one Muncher with a ball for the ground floor, one without for upstairs. Round 2: three floors, and only two sorts of weight. He spits the ball out before he has left the lift, is light again, and rides back up. */
    { id: 'dnc7', world: W, name: 'This Is Where I Get Off', settle: 0, q: 'snacky snacky', tough: 1, star: ['shots', 1], pom: [7500, 11500], tip: 'The heavier he is, the lower it goes',
      hints: ['It’s a lift. How far down it takes him depends on what he weighs.', 'As he is, he gets off upstairs. With a ball inside him he goes all the way down.', 'Have him eat the ball on the way in, and when he’s out on the ground floor, tap: he bowls it.'],
      lines: [['ball first', 'snacky:42:x15', 'snacky:42:-:1:6'], ['light first', 'snacky:77', 'snacky:42:x15:1:9'], ['both floors in one go', 'snacky:42:y1.3']],
      two: { q: 'snacky clod clod', tough: 1, star: ['multi', 4], pom: [9000, 13000], hints: ['Three floors and two of you. Somebody has to do two of them.', 'He weighs what’s in him. Once it’s out again, the lift goes back up.', 'Down with the ball, and spit it out before he has left the lift. Then he gets off at the top.'], lines: [['two floors in one go', 'snacky:54:y1.4', 'clod:56:-:1:10']] },
      build(b, two) {
        const L = 11, R = 13.4, E = 22.6, F1 = 0.45, sag = two ? 1.38 : 0.9, top = two ? 6.75 : 5.1, up = two ? 7.29 : 5.03, floor = (y, d, door) => b.land('tin', [[R + 0.35, door], [R, door + 0.35], [R, y], [20, y - d], [E, y - d], [E, y - d - 0.3], [20, y - d - 0.3], [R + 0.7, y - d * 0.1 - 0.3], [R + 0.7, door]]);
        box(b, 'tin', L - 0.3, 0, L, up + 0.4); b.land('tin', [[L - 0.9, up + 0.75], [L - 0.9, up + 1], [L, up + 0.65], [L, up + 0.4]]); const h = up + (two ? 4.8 : 4); b.land('tin', [[R, top], [R, up + 0.5], [R - 0.7, h], [R - 0.4, h], [R + 0.3, up + 0.5], [R + 0.3, top]]); box(b, 'tin', R + 0.3, top, E + 0.3, top + 0.3); box(b, 'tin', E, 0, E + 0.3, top); box(b, 'tin', R, 0, E, F1);
        b.pad(12.2, up - 0.36, 2.34, { a: -0.1, sag, damp: 7, up: 0.1, down: up - 0.71 });
        for (const [x, y] of two ? [[0, 0], [0, 0.57]] : [[-0.43, 0], [0.43, 0], [0, 0.57]]) b.bot('mini', (two ? 18 : 17.6) + x, F1 + y);
        if (!two) {
          floor(3.6, 1.4, 2); b.bot('mini', 21.1, 2.2); b.bot('mini', 22, 2.2); b.hung('ball', 8.2, 5.7, 11, { aim: 2 });
        } else {
          floor(5.2, 1.4, 4.4); floor(3, 1, 2.25); b.bot('mini', 21.1, 2); b.bot('mini', 22, 2); b.bot('mini', 21.1, 3.8); b.bot('mini', 22, 3.8); b.hung('ball', 8.2, 7.4, 12.5, { aim: 2 });
        }
      } },
    /* A formation keeps its shape. The bell sends the leader to his next stop, and everybody moves just as far as he does, boxes and all. Round 1: every box hangs in the wrong place, and all by the same distance. Round 2: one of them hangs in the right place now, and will not after the bell, so that one first. */
    { id: 'dnc8', world: W, name: 'Drop Shipping', settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [19000, 23000], tip: 'They go where he goes. So do the boxes',
      hints: ['Every box is hanging in the wrong place. They fly in formation, so all of them are wrong by the same amount.', 'Ring the bell, and he flies on to his next stop. Everybody else moves along with him.', 'Now every box hangs over a hole, and he’s out from behind the glass. Knock him down.'],
      lines: [['ring, then the leader', 'fluff:4', 'fluff:52:-:1:3']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['dropped7', 3], pom: [15000, 19000], hints: ['Look straight down from every box. Two of them are in the wrong place.', 'The third one is right where it should be. Once they fly on, it no longer is.', 'So drop that one first, from above, and leave the others alone. Then the bell, then him.'], lines: [['the one that is right already, the bell, the leader', 'fluff:78', 'fluff:4', 'fluff:52:-:1:3'], ['the same with a flat throw', 'fluff:18', 'fluff:4', 'fluff:52:-:1:3']] },
      build(b, two) {
        if (!two) b.sock(15.8, 9);
        const X = two ? [12.4, 17.4, 21.4] : [13.4, 17.4, 21.4], D = -2.4, U = 1.5, Y = 5.7, H = 8.2, lx = 17.4;
        for (const x of X) { box(b, 'tin', x - 1.2, 0, x - 0.95, 2.4); box(b, 'tin', x + 0.95, 0, x + 1.2, 2.4); b.bot('sweeper', x, 0, { hpk: 0.65 }); }
        b.bot('swarm', lx + D, H - 0.48); b.leads('A', { route: [[lx + D, H], [lx, H + U]], by: 'A' }); X.forEach((x, i) => { b.bot('swarm', two && !i ? x : x + D, Y - 0.48); b.heeds('A'); b.hauls('ball', 1, { w: 0.95, h: 0.95 }); });
        const g = lx + D; b.glass(g - 0.9, H + 0.7, g + 0.75, H + 0.86); b.glass(g - 0.9, H - 0.7, g - 0.74, H + 0.7); b.glass(g - 0.9, H - 0.86, g + 0.75, H - 0.7); b.bell(8.2, 1, 'A');
      } },
    /* The grand tour: in at the front, across three rooms and through whoever is in them. Every button throws two sets of points. Round 1: two are wrong, and both buttons also throw the one that is right. Round 2: only one is wrong, and there is no button for just that one: all three, and then two of them back. A steep throw at B bounces on to C. */
    { id: 'dnc9', world: W, name: 'Same-Day Delivery', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [7500, 11500], tip: 'Every button throws two sets of points',
      hints: ['Follow the pipe. At every fork, the red bar is in the way she won’t go.', 'Every button throws the points with its letter on them, and that’s always two at once.', 'Press A, and one is right and one is wrong. Then press B. Now somebody can take the grand tour.'],
      lines: [['A, B, and in', 'fluff:65', 'fluff:57', 'fluff:-6:-:1:1'], ['B first', 'fluff:57', 'fluff:65', 'fluff:-6:-:1:1']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [7500, 11500], hints: ['Only one of them is wrong, and there’s no button for just that one.', 'One button throws all three. Another one throws two of them back.', 'C, and then B. The two that were right are right again, and so is the first one.'], lines: [['C, B, and in', 'fluff:57', 'fluff:66', 'fluff:-6:-:1:1'], ['B first', 'fluff:66', 'fluff:57', 'fluff:-6:-:1:1'], ['both with one bounce', 'fluff:68.6', 'fluff:-6:-:1:2']] },
      build(b, two) {
        const L = 15.6, R = 20, Y = [1.25, 4.25, 7.25], room = y => b.land('tin', [[L - 0.35, y - 1.25], [L - 0.35, y + 1.25], [R + 0.35, y + 1.25], [R + 0.35, y - 1.25]], { holes: [[[L, y - 0.9], [L, y + 0.9], [R, y + 0.9], [R, y - 0.9]]] }), o = { reach: 3.6 };
        for (const y of Y) room(y); b.bot('hover', 17.8, 0.94); b.bot('hover', 17.8, 3.94); b.bot('hover', 17.8, 6.94);
        const back = [[8.6, 1.25], [11.6, 1.25], [11.6, 3.05], [8.6, 3.05]], on = [[8.6, 1.25], [L, 1.25]], up = [[R - 0.3, 1.25], [22.3, 1.25], [22.3, 4.25], [R, 4.25]], out = [[R - 0.3, 1.25], [24.4, 1.25]], front = [[L + 0.3, 4.25], [10.6, 4.25]], top = [[L + 0.3, 4.25], [13.3, 4.25], [13.3, 7.25], [L, 7.25]];
        b.tube(back, { alt: on, by: two ? ['A', 'C'] : ['A'], tag: [0.5, -1.05] }); b.tube(up, { alt: out, by: two ? ['A', 'B', 'C'] : ['A', 'B'], ...o, tag: [0.9, -1.05] }); if (two) b.tube(top, { alt: front, by: ['B', 'C'], ...o, tag: [-0.6, -1.05] }); else b.tube(front, { alt: top, by: ['B'], ...o, tag: [-0.6, -1.05] });
        const roof = 8.5, keys = two ? [['A', 13.3], ['B', 16.35], ['C', 19.3]] : [['A', 16.4], ['B', 19.4]]; for (const [k, x] of keys) b.plunger(x, roof + 0.45, k); for (const x of two ? [11.95, 14.75, 17.75] : [15.25, 17.9]) box(b, 'tin', x, roof, x + 0.2, roof + (x === 14.75 ? 1.1 : 0.8)); if (two) box(b, 'tin', 11.95, roof - 0.35, L - 0.35, roof);
      } },
    /* Boss. Head Office holds his desk between him and whoever has hit him last. Round 1: from behind through the tube; now he has turned round, so straight at his back; and the lift underneath him does not care which way he looks. Round 2: two of them, back to back. Whoever gets in between hits both. */
    { id: 'dnc10', world: W, name: 'Head Office', settle: 0, q: 'fluff fluff clod fluff', tough: 1, star: ['shots', 3], pom: [20000, 24000], tip: 'He looks at whoever hit him last', boss: true,
      hints: ['His desk is as good as a wall. Hit him where he isn’t looking.', 'The tube comes out behind him. Then he turns around, and his back is to you.', 'Tube, then straight at his back, then knock the anvil off the lift under him.'],
      lines: [['from behind, in his back, from below', 'fluff:44', 'fluff:29:-:1:2.6', 'clod:24:-:1:2'], ['the lift first', 'fluff:22', 'fluff:44', 'clod:28:-:1:2.6']],
      two: { q: 'fluff fluff clod fluff fluff', tough: 1, star: ['multi', 2], pom: [44000, 48000], hints: ['They’ve got each other’s backs. Get in between.', 'Right over the first one’s head, into the back of the second one.', 'Then up the tube. She gets him from behind, and she doesn’t stop there.'], lines: [['over his head into the other one’s back', 'fluff:40', 'fluff:44:-:1:2', 'clod:27:-:1:3'], ['the lift under the first one', 'fluff:40', 'fluff:44:-:1:2', 'clod:22:-:1:3', 'fluff:27:-:1:2'], ['for the star: soften up both, then up the tube', 'fluff:40', 'fluff:20:-:1:3', 'clod:44:-:1:3', 'fluff:44:-:1:3']] },
      build(b, two) {
        const lift = x => b.pad(x, 0.3, 2.8, { sag: 0.9, up: 3, down: 0.2, pole: 2.5 }, (t, p) => b.put('anvil', x, p));
        if (!two) { b.bot('head7', 16.2, 4.9); b.tube([[8.8, 7.6], [10.6, 7.6], [10.6, 9.4], [22, 9.4], [22, 6], [20.4, 6]], { reach: 2.8 }); lift(16.2); }
        else { b.bot('head7', 14.4, 4.5, { hpk: 0.58 }); b.bot('head7', 18.7, 6, { hpk: 0.58 }); b.facing(1); b.tube([[8.8, 7.6], [10.6, 7.6], [10.6, 10.2], [24.6, 10.2], [24.6, 7.1], [22.8, 7.1]], { reach: 2.8 }); lift(14.4); }
      } },
    /* ---------------- The Lower Intestine ---------------- */
    /* Deuce drops his load straight down and hops on. The load goes through a lid, he does not. Round 1: four wells, two of them with a lid, and the hop is as long as two wells and a gap: every drop pays twice. Round 2: six wells, and now the hop has to be long once and short twice. Steep throws make short hops. */
    { id: 'dss1', world: W + 1, name: 'Number Two', settle: 0, q: 'scooter scooter scooter', tough: 1, star: ['shots', 2], pom: [6000, 10000], tip: 'Two birds, one turd',
      hints: ['Tap, and Deuce drops his load straight down and hops on. The lids are no match for it.', 'He always lands about as far on as two wells and a gap. So drop it where the hop pays off too.', 'Drop it on the first lid, and he lands in the third well. The second lid sends him into the fourth.'],
      lines: [['two and two', 'scooter:36:x10', 'scooter:38:x13']],
      two: { q: 'scooter scooter scooter scooter', tough: 1, star: ['neat', 1], pom: [9000, 13000], hints: ['The faster he flies, the further he hops. A high lob makes for a short hop.', 'The first lid and the last lid each have a well close by. Those are for a lob.', 'Lob for the first lid, flat for the second, and a lob again for the third.'], lines: [['steep, flat, steep', 'scooter:68:x9.4', 'scooter:36:x11.9', 'scooter:64:x17.2'], ['for the star: at the edge of a lid, so that it tips over in one piece', 'scooter:67:x9.9', 'scooter:32:x10.9', 'scooter:64:x17.2:1:2']] },
      build(b, two) {
        if (!two) b.sock(23.8, 2);
        /* wells: [x, how high the rim is, is there a lid on it] */
        const Q = two ? [[9.4, 3.2, 1], [11.9, 2.6, 1], [14.4, 2.2], [17.2, 3.4, 1], [20.2, 2.8], [22.7, 2.2]] : [[10, 3.2, 1], [13, 3.2, 1], [18.2, 3.2], [21.4, 3.2]], B = 0.3, m = two ? 1.12 : 1.25, P = [[Q[0][0] - 1.6, 0], [Q[0][0] - 1.6, Q[0][1]]];
        Q.forEach(([x, F]) => P.push([x - m, F], [x - 0.74, F - 0.7], [x - 0.74, B], [x + 0.74, B], [x + 0.74, F - 0.7], [x + m, F])); const z = Q[Q.length - 1]; P.push([z[0] + 1.7, z[1]], [z[0] + 1.7, 0]); b.land('sewer7', P);
        for (const [x, F, lid] of Q) { b.bot('mini', x, B); if (lid) b.put('plank', x, F, { w: m * 2 + 0.1, strong: 0.8 }); }
      } },
    /* A blocked pipe: one in, one out, in the order they went in. Round 1: the duck comes out first, then whoever went in first. So Chode goes in first, somebody opens the hatch, and one more sends him down on it. Round 2: duck, ball, duck, and points that send them left or right. The duck is right for the bell and useless for the robot, and the ball the other way round. */
    { id: 'dss2', world: W + 1, name: 'Backed Up', settle: 0, q: 'clod fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [4000, 8000], tip: 'What goes in must come out',
      hints: ['The pipe is blocked. Put one in, and whatever is at the far end pops out.', 'The first one out is only a rubber duck. The next one out is whoever you put in first.', 'Chode into the pipe, somebody at the bell, and then one more to push him out.'],
      lines: [['save him for later', 'clod:27', 'fluff:11', 'fluff:24']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['unpiped7'], pom: [4000, 8000], hints: ['Look what’s in there, and in what order it will come out.', 'The duck is what you want on the bell. The bowling ball isn’t.', 'One up the pipe for the duck, one at the points, and one more up the pipe for the ball.'], lines: [['duck, points, ball', 'fluff:22', 'fluff:2', 'fluff:22'], ['for the star: ring it by hand, then drop in on him', 'fluff:73.8', 'fluff:66:-:1:3', 'fluff:65.8:-:1:3', 'fluff:65.9:-:1:3']] },
      build(b, two) {
        if (!two) {
          b.tube([[9.4, 5], [11, 5], [11, 7.6], [18.6, 7.6], [18.6, 6.2]], { load: [['duck', { w: 0.9, h: 0.8 }]] });
          box(b, 'brick7', 16.6, 0, 17, 4.6); box(b, 'brick7', 20.2, 0, 20.6, 4.6); box(b, 'brick7', 17, 4.3, 17.7, 4.6); box(b, 'brick7', 19.5, 4.3, 20.2, 4.6); b.hatch(18.6, 4.6, 1.8, 'A'); b.bot('max', 18.6, 0, { hpk: 3.6 });
          b.bell(14.2, 2.6, 'A');
        } else {
          const D = ['duck', { w: 0.9, h: 0.8 }]; b.tube([[9, 4.9], [10.4, 4.9], [10.4, 9], [14.9, 9], [14.9, 5.6]], { alt: [[9, 4.9], [10.4, 4.9], [10.4, 9], [19.6, 9], [19.6, 6]], by: 'Y', slot: 7.4, load: [D, ['ball7', {}], D] });
          for (const x of [14, 15.8]) b.land('brick7', [[x - 0.12, 2], [x - 0.12, 5.2], [x + 0.12, 5.2], [x + 0.12, 2]]); box(b, 'brick7', 13.7, 1.7, 16.1, 2); b.bell(14.9, 2.5, 'A');
          box(b, 'brick7', 17.4, 0, 17.8, 4.6); box(b, 'brick7', 21.4, 0, 21.8, 4.6); box(b, 'brick7', 17.8, 4.3, 18.7, 4.6); box(b, 'brick7', 20.5, 4.3, 21.4, 4.6); b.hatch(19.6, 4.6, 1.8, 'A'); b.bot('max', 19.6, 0, { hpk: 2.4 });
          b.plunger(11.4, 0.7, 'Y');
        }
      } },
    /* The wheel in the creek lifts whatever floats up to it. Round 1: over the chimney, into the creek, up to the bell. Too far and she only gets wet. Round 2: up on the right there is a button that turns the creek, and the wheel with it; the same throw again then goes up on the left. */
    { id: 'dss3', world: W + 1, name: 'Up Shit Creek', settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 1], pom: [9500, 13500], tip: 'For once, there’s a paddle', sludge: 1, water: { y: 1.5, flow: 2.4, x0: 7.6, x1: 23.4 },
      hints: ['Nobody can throw up to that bell. But somebody gives lifts.', 'Whatever floats up to the wheel gets a free ride, and is thrown off at the top.', 'Lob her over the chimney, into the creek by the wheel. She rides up to the bell, and the bell opens the gate.'],
      lines: [['hitch a ride', 'fluff:74'], ['the first one goes too far', 'fluff:66', 'fluff:74']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [5500, 9500], hints: ['The first ride goes to the right. See what’s up there for her to land on.', 'It turns the creek around, and the wheel with it. Now the rides go to the left.', 'The same lob twice. The first one turns the creek, the second one gets carried to the bell.'], lines: [['up one side, up the other', 'fluff:72', 'fluff:72:-:1:5']] },
      build(b, two) {
        const X = two ? 15.55 : 15.8; b.noria(X, 3.4, 2.4, { w: 1.5, way: 1, off: 48, v: 8 });
        /* the ledge the wheel throws things onto, with a roof over it, and room for a raft under it */
        const ledge = (x, s, by, kind, e) => { const slab = (u, v, y0, y1) => box(b, 'brick7', min(x + s * u, x + s * v), y0, max(x + s * u, x + s * v), y1); slab(0, e, 3.2, 3.6); slab(-0.9, e, 7, 7.35); slab(e - 0.35, e, 0, 3.2); slab(e - 0.35, e, 3.6, 7); b[kind](x + s * 1.7, 4.05, by); };
        if (!two) {
          ledge(18.8, 1, 'A', 'bell', 4.8); box(b, 'brick7', 7.2, 0, 7.6, 3.3); box(b, 'brick7', 7.6, 2.95, 12, 3.3); box(b, 'brick7', 12, 2.95, 12.4, 7.4); b.slider(12.2, 0, 0.34, 2.95, 'A');
          const y = b.raft(9.9, 3.8); b.bot('mini', 8.7, y); b.bot('sweeper', 9.9, y); b.bot('mini', 11.1, y);
        } else {
          ledge(18.7, 1, 'FLOW', 'plunger', 4.8); ledge(12.4, -1, 'A', 'bell', 4.8); b.slider(18.9, 0, 0.34, 3.2, 'A');
          const y = b.raft(21.1, 3.6); b.bot('mini', 20, y); b.bot('sweeper', 21.1, y); b.bot('mini', 22.2, y);
        }
      } },
    /* One main, several holes: what one loses the others get, and what Deuce drops plugs a hole. Round 1: plug two, and the robots go up to the ceiling. Round 2: two of them have windows. One plug lifts them just into the windows, a second one lifts them past. So: one plug, Chode through both windows, and only then the other plug. */
    { id: 'dss4', world: W + 1, name: 'When One Hole Closes', settle: 0, q: 'scooter scooter scooter', tough: 1, star: ['dumped7', 2], pom: [3000, 7000], tip: 'When one hole closes, another one opens wider',
      hints: ['One main, four holes. What one hole loses, the others get.', 'Something heavy in a hole plugs it. Deuce is carrying just the thing.', 'Drop one into each of the two open holes. The robots go up, and there’s a ceiling up there.'],
      lines: [['plug the first two', 'scooter:30:x9.6', 'scooter:36:x12.8'], ['the other way round', 'scooter:36:x12.8', 'scooter:30:x9.6']],
      two: { q: 'scooter clod scooter fluff', tough: 1, star: ['shots', 3], pom: [4500, 8500], hints: ['Two of them have a window this time, but they’re standing too low to be seen in it.', 'One plug lifts them just high enough. Two plugs, and they’re gone again.', 'Plug one hole, send Chode through the windows, and only then plug the other one.'], lines: [['one up, through the window, one more', 'scooter:30:x9.6', 'clod:32:-:1:2', 'scooter:36:x12.4']] },
      build(b, two) {
        if (!two) b.sock(23, 3.4);
        const F = 1.4, X = two ? [9.6, 12.4, 15.8, 18.6, 21.6] : [9.6, 12.8, 16.8, 20.2], P = [[8.2, 0], [8.2, F]], n = X.length, z = X[n - 1] + 1.6; X.forEach((x, i) => { const m = i < 2 ? 1 : 0.8; P.push([x - m, F], [x - 0.5, 0.35], [x + 0.5, 0.35], [x + m, F]); }); P.push([z, F], [z, 0]); b.land('sewer7', P);
        const wall = (x, y0, y1) => box(b, 'brick7', x - 0.15, y0, x + 0.15, y1);
        b.jets(0.35, X.map((x, i) => [x, i < 2 ? '-' : 'mini']), { high: two ? 4 : 2.3 });
        if (!two) for (const x of [X[2], X[3]]) { wall(x - 0.95, F, 5.1); wall(x + 0.95, F, 5.1); box(b, 'brick7', x - 0.8, 4.75, x + 0.8, 5.1); }
        else {
          for (const x of [X[2] - 0.95, X[2] + 0.95, X[3] - 0.95, X[3] + 0.95]) { wall(x, F, 4.7); wall(x, 6.6, 8.3); } for (const x of [X[2], X[3]]) box(b, 'brick7', x - 0.8, 7.95, x + 0.8, 8.3);
          for (const e of [-0.95, 0.95]) wall(X[4] + e, F, 6.7); box(b, 'brick7', X[4] - 0.8, 6.35, X[4] + 0.8, 6.7);
        }
      } },
    /* A bath, a toaster, and a tap that is always running. Round 1: bring the toaster to the water, but there is none until somebody plugs the plughole, and the way there is low, under the cord. Whoever comes in high cuts it too soon. Round 2: it is screwed on, so bring the water to the toaster: three plugholes, two loads, and a bowling ball on a shelf. Taking the far one first, his hop knocks that ball down as well. */
    { id: 'dss5', world: W + 1, name: 'Bath Bomb', settle: 0, q: 'scooter fluff fluff', tough: 1, star: ['zapped7', 3], pom: [12000, 16000], tip: 'He knows how to spoil a bath', sludge: 1, water: { x0: 10.4, x1: 21.6, y: 0.36, rate: 0.8 },
      hints: ['That toaster is plugged in, and they’re all sitting in the bath. The bath is empty, though.', 'The faucet is running, but everything goes straight down the drain. Somebody could put something on it.', 'Send Deuce in low, under the toaster, and tap over the drain. When the bath is full, cut the cord.'],
      lines: [['plug it, then cut the cord', 'scooter:16:x16.8', 'fluff:52:-:1:3']],
      two: { q: 'scooter scooter fluff', tough: 1, star: ['shots', 2], pom: [5500, 9500], hints: ['It’s screwed on this time. If the toaster won’t come to the bath, the bath has to come to the toaster.', 'Three drains to plug, and only two loads to do it with. What else is heavy?', 'The bowling ball on the shelf. It only needs a push, and there’s a drain right below the edge.'], lines: [['two loads and a ball', 'scooter:33:x11.8', 'scooter:36:x15.6', 'fluff:27:-:1:3'], ['the hop does the third one', 'scooter:33:x15.6', 'scooter:34:x11.2']] },
      build(b, two) {
        /* the bath: a floor with a dip round every plughole, so that whatever lands near it ends up on it */
        const F = 1, H = two ? 4.4 : 2.9, D = two ? [12, 16, 20] : [17.4], P = [[9.8, 0], [9.8, H], [10.4, H], [10.4, F]]; for (const x of D) P.push([x - 1.15, F], [x - 0.5, 0.35], [x + 0.5, 0.35], [x + 1.15, F]); P.push([21.6, F], [21.6, H], [22.2, H], [22.2, 0]); b.land('door', P);
        b.tap(21.5, H + 0.9, F, -1); for (const x of D) b.drain(x, 0.35, two ? 1.1 : 1.6); for (const [k, x] of two ? [['sweeper', 14], ['mini', 17.6], ['mini', 18.4]] : [['max', 11.7], ['max', 14.6], ['max', 20.4]]) { b.bot(k, x, F); b.soaks(); }
        if (!two) b.toaster(13.2, 4.8, 11);
        else { box(b, 'brick7', 13.3, 3.05, 14.7, 3.3); b.toaster(14, 3.3); box(b, 'brick7', 18.5, 2.6, 20.1, 2.9); b.put('ball7', 19.3, 2.9); }
      } },
    /* What falls into the muck comes back up as gas, creeps along under the ceiling and goes off at a flame. Round 1: the first bubble ends up in a hollow, the second one gets past it. The open pit is no use, everything gets out again. Round 2: another flame on the way, where it goes off for nothing. Blow it out, or let one load do it. */
    { id: 'dss6', world: W + 1, name: 'Gaslighting', settle: 0, q: 'scooter scooter scooter', tough: 1, star: ['shots', 2], pom: [7000, 11000], tip: 'What goes down there comes back up as gas',
      hints: ['Something heavy in the muck, and a bubble of gas comes up. Gas and a naked flame don’t mix.', 'Gas wants up. It creeps along under the ceiling, and it doesn’t come back out through a manhole.', 'Two down the manhole. The first bubble ends up in the hollow in the ceiling, and the next one gets past it.'],
      lines: [['down the manhole, twice', 'scooter:33:x13', 'scooter:33:x13:1:6']],
      two: { q: 'achoo scooter scooter scooter', tough: 1, star: ['shots', 3], pom: [7000, 11000], hints: ['There’s a flame on the way now. It goes off right there, and nobody is hurt.', 'A flame can be blown out. The right one, please: the other one is still needed.', 'Blowie first. Tap when she’s over the flame in the chimney. After that, the same as before.'], lines: [['blow it out, then twice down the manhole', 'achoo:35:x15.4', 'scooter:33:x13', 'scooter:33:x13:1:6'], ['one load to blow it out, two to get there', 'achoo:5', 'scooter:33:x13', 'scooter:33:x13:1:8', 'scooter:33:x13:1:6']] },
      build(b, two) {
        const T = 0.35, M = 0.95, land = P => b.land('brick7', P);
        /* an open pit, and a covered one with a chimney that leads up to the room */
        box(b, 'brick7', 7.9, 0, 8.25, 1.6); box(b, 'brick7', 11, 0, 11.35, 1.6); b.muck(8.25, 11, M);
        box(b, 'brick7', 11.7, 0, 12.05, 2.35); box(b, 'brick7', 16.6, 0, 16.95, 2.55); b.muck(12.05, 16.6, M); b.manhole(13.55, 2.72, 1.62, 0.2); land([[11.7, 2.35], [11.7, 2.62], [12.72, 2.62], [12.72, 2.35]]);
        land([[14.38, 2.82], [14.38, 3.14], [16.95, 4.3], [16.95, 7], [19.1, 7.36], [19.1, 8.45], [20.86, 8.45], [20.86, 7.75], [23, 8.12], [23, 4], [18.9, 4], [18.9, 3.55], [16.95, 2.55], [16.6, 2.55], [18.55, 3.6], [18.55, 4.35], [22.65, 4.35], [22.65, 7.68], [20.46, 7.3], [20.46, 8.12], [19.5, 7.88], [19.5, 7.02], [17.3, 6.65], [17.3, 4.06]]);
        b.flame(22.2, 6.95, { R: 4.6, dmg: 17 }); for (const x of [19.4, 20.4, 21.5]) b.bot('mini', x, 4.35); b.bot('sweeper', 20.9, 4.95);
        if (two) b.flame(15.9, 2.9, { R: 2.3, dmg: 6 });
      } },
    /* A jet lifts her if it is strong enough, and it is stronger the fewer holes are open. Round 1: plug two, ride the third. Round 2: the low bell needs one plug and the high one needs two, and the second plug goes into the hole she rode on: so ride first, plug afterwards. */
    { id: 'dss7', world: W + 1, name: 'Good Bidet, Mate', settle: 0, q: 'scooter scooter fluff fluff', tough: 1, star: ['shots', 3], pom: [7500, 11500], tip: 'A little jet does nothing for her. A big one does',
      hints: ['Nobody can throw up into that chimney. But there’s a jet of water right below it.', 'It is too weak like this. Plug the other two holes, and it gets all the pressure.', 'A load in the first hole, a load in the second, and then Fluffer in low, onto the third.'],
      lines: [['two plugs and a lift', 'scooter:30:x9.4', 'scooter:36:x12.6', 'fluff:10:-:1:2']],
      two: { q: 'scooter fluff scooter fluff fluff', tough: 1, star: ['shots', 4], pom: [5000, 9000], hints: ['One bell hangs low and one hangs high, and one jet won’t do for both.', 'With one hole plugged, the first chimney has just enough. With two plugged there is only one jet left.', 'Plug the one in the middle and take the first lift. Then plug that one too, and take the second.'], lines: [['plug, ride, plug, ride', 'scooter:13:x12.6', 'fluff:0.5:-:1:2', 'scooter:6:x9.4:1:3', 'fluff:13:-:1:2']] },
      build(b, two) {
        const F = 1.2, X = [9.8, 13, 16.8], Z = X[2], H = two ? 9.2 : 8, P = [[8.2, 0], [8.2, F]]; for (const x of X) P.push([x - 1.05, F], [x - 0.5, 0.35], [x + 0.5, 0.35], [x + 1.05, F]); P.push([18.4, F], [18.4, 0]); b.land('sewer7', P); b.jets(0.35, X.map(x => [x, '-']), { high: two ? 2.7 : 2.2 });
        /* a chimney with a bell in it, and nothing to get up there with but the jet under it */
        box(b, 'brick7', Z - 1.05, two ? 3.9 : 3.1, Z - 0.8, H); box(b, 'brick7', Z + 0.8, F, Z + 1.05, H); box(b, 'brick7', Z - 1.05, H, Z + 1.05, H + 0.25); b.bell(Z, two ? 7.2 : 6.4, 'A');
        const drop = (x0, x1, by, xs) => { box(b, 'brick7', x0 - 0.25, 0, x0, 4.4); box(b, 'brick7', x1, 0, x1 + 0.25, 4.4); b.hatch((x0 + x1) / 2, 3.9, x1 - x0 - 0.04, by); for (const x of xs) { b.put('ball7', x, 4.1); b.bot('sweeper', x, 0); } };
        if (!two) for (const x of [20, 21.85, 23.7]) drop(x - 0.8, x + 0.8, 'A', [x]);
        else {
          const x = X[0]; box(b, 'brick7', x - 1.05, 3.9, x - 0.8, 5.6); box(b, 'brick7', x + 0.8, 3.9, x + 1.05, 5.6); box(b, 'brick7', x - 1.05, 5.6, x + 1.05, 12); box(b, 'brick7', x + 0.85, F, x + 1.05, 2.45); b.bell(x, 4.5, 'B');
          drop(19.2, 21, 'A', [20.1]); drop(21.25, 23.05, 'B', [22.15]);
        }
      } },
    /* A ball of dung picks up every load it rolls over, and the lift at the bottom goes down as far as the ball is heavy. Round 1: two loads on the hill, then push. Round 2: something is lying there already, and the ball fits through the tunnel with that, but not with more: the rest has to lie behind it. In both of them the second Deuce can graze the ball on his way. */
    { id: 'dss8', world: W + 1, name: 'Shit Rolls Downhill', settle: 0, q: 'scooter scooter fluff fluff', tough: 1, star: ['shots', 2], pom: [10000, 14000], tip: 'It isn’t big enough yet. Give it time',
      hints: ['That ball will roll all right, but it’s much too small for the big ones.', 'It picks up whatever is lying in its way. So put something in its way.', 'Two loads on the slope, and then give the ball a push.'],
      lines: [['two loads, then a push', 'scooter:38:x12', 'scooter:38:x14.6', 'fluff:28:-:1:2'], ['the second one pushes it himself', 'scooter:38:x12.6', 'scooter:34.3:x15']],
      two: { q: 'scooter scooter fluff fluff', tough: 1, star: ['rolled7', 3], pom: [10000, 14000], hints: ['Something is lying there already, and the lift has gotten stronger. Two more loads, then.', 'But a ball that size doesn’t fit through the tunnel. Up to there it’d better stay small.', 'Drop both of them behind the tunnel. It gets big enough on the other side.'], lines: [['both of them behind the tunnel', 'scooter:40:x14', 'scooter:42:x15.4', 'fluff:28:-:1:2'], ['the second one pushes it himself', 'scooter:40:x14.8', 'scooter:34.3:x15.6']] },
      build(b, two) {
        if (!two) b.sock(17.8, 10.9);
        /* the hill, and at the bottom of it a lift that goes down as far as the ball is heavy. They are standing under it */
        const E = 17.4, G = 3.15; b.land('sewer7', [[9, 0], [9, 4.6], [10, 4.6], [10.15, 4.64], [10.35, 4.6], [E, G], [E, 0]]); b.dungball(9.2, 4.6);
        b.pad(20, 2.74, 4.9, { sag: two ? 0.22 : 0.28, damp: two ? 40 : 24, up: 0.1, down: 2.7 }); box(b, 'brick7', 22.55, 0, 22.85, 5.2); box(b, 'brick7', 17.7, 5.2, 22.85, 5.5); for (const [k, x] of [['mini', 18.3], ['mini', 19.4], ['mini', 20.5], ['mini', 21.6]]) b.bot(k, x, 0);
        if (two) { box(b, 'brick7', 12.6, 5.52, 13.9, 5.9); b.chains(12.6, 13.9, 5.9); b.lay('deuce', 11.7, 4.6, -0.2); }
      } },
    /* A bath below, a party above, and every load does two things: it plugs a hole for the bath and sends up a bubble for the party. Round 1: one down every manhole. Round 2: a candle in the chimney to blow out first, only two loads, and a bowling ball for the third hole. */
    { id: 'dss9', world: W + 1, name: 'The Whole Shit Show', settle: 0, sludge: 1, water: { x0: 9.4, x1: 21.8, y: 0.36, rate: 0.8 }, q: 'scooter scooter scooter scooter', tough: 1, star: ['zapped7', 2], pom: [7500, 11500], tip: 'Downstairs a bath, upstairs a party',
      hints: ['Downstairs they’re waiting for the water, upstairs for the gas. One and the same thing brings both.', 'Every load that ends up on a drain lets the water come up, and a bubble goes up to the party.', 'One down every manhole. The third one fills the bath, and the third bubble gets past the hollow.'],
      lines: [['one down every manhole', 'scooter:34:x10.8', 'scooter:38:x14:1:2', 'scooter:42:x17.2:1:2'], ['for the star: a little later, so that nobody in the bath gets hit', 'scooter:34:x11', 'scooter:38:x14.3:1:2', 'scooter:42:x17.2:1:2']],
      two: { q: 'achoo scooter scooter fluff fluff', tough: 1, star: ['shots', 4], pom: [7500, 11500], hints: ['Somebody has left a candle burning in the chimney. That has to go before any gas comes along.', 'Then a load down each of the two manholes on the left. That makes two drains, and two bubbles.', 'The third drain gets the bowling ball. It’s right next to its manhole, and only needs a push.'], lines: [['the candle, two loads, the ball', 'achoo:38:x18', 'scooter:34:x10.8', 'scooter:38:x14:1:2', 'fluff:35:-:1:2']] },
      build(b, two) {
        /* the bath, with a dip round every plughole, and muck in every dip */
        const F = 1, D = [11.3, 14.5, 17.7], P = [[9, 0], [9, 4.1], [9.4, 4.1], [9.4, F]]; for (const x of D) P.push([x - 1.15, F], [x - 0.5, 0.35], [x + 0.5, 0.35], [x + 1.15, F]); P[P.length - 1] = [19.45, F + 0.6]; P.push([21.8, F + 0.9], [21.8, 6.4], [22.2, 6.4], [22.2, 0]); b.land('door', P);
        for (const x of D) { b.drain(x, 0.35, 1.05); b.muck(x - 1.05, x + 1.05, 0.8); }
        /* the roof over it: it goes up to the right, and so does the gas */
        const roof = x => 4.1 + (x - 9) * 0.2, slab = (x0, x1) => b.land('brick7', [[x0, roof(x0)], [x0, roof(x0) + 0.3], [x1, roof(x1) + 0.3], [x1, roof(x1)]]), m = 0.8; let u = 9; for (const x of D) { slab(u, x - m); b.manhole(x, roof(x) + 0.24, 1.62, 0.197); u = x + m; } slab(u, 19.3);
        /* the chimney, and the party at the top of it */
        b.land('brick7', [[19.3, roof(19.3)], [19, roof(19)], [19, 9.2], [21.2, 9.5], [21.2, 10.65], [22.95, 10.65], [22.95, 9.92], [24.4, 10.14], [24.4, 6.4], [20.6, 6.4], [20.6, 6.75], [24.05, 6.75], [24.05, 9.74], [22.55, 9.48], [22.55, 10.3], [21.6, 10.06], [21.6, 9.2], [19.3, 8.85]]);
        b.flame(23.65, 8.98, { R: 4.4, dmg: 17 }); for (const x of [21.4, 22.3, 23.2]) b.bot('mini', x, 6.75);
        b.toaster(20.9, 3.45); box(b, 'brick7', 20.3, 3.2, 21.8, 3.45); for (const x of [12.9, 16.1]) { b.bot('mini', x, F, { hpk: 5 }); b.soaks(); }
        if (two) { b.flame(19.95, 6.25, { R: 1.6, dmg: 6 }); b.land('brick7', [[15.35, roof(15.35) + 0.25], [15.35, roof(15.35) + 0.62], [15.52, roof(15.52) + 0.62], [15.52, roof(15.52) + 0.25]]); b.put('ball7', 16.02, roof(16.02) + 0.31); }
      } },
    /* Boss. The Plumber is iron all over except in one place, which is on show. Every hit sends him to his next job, and every job has its own way in: a load from above, the pipe, and a hole he sits on while the other holes get plugged. Round 2: the pipe is blocked (the duck is as good as anybody), and it takes two plugs to get at him from below. */
    { id: 'dss10', world: W + 1, name: 'Crack Shot', settle: 0, q: 'scooter fluff scooter fluff', tough: 1, star: ['unpiped7'], pom: [20000, 24000], tip: 'He has one soft spot, and it isn’t covered', boss: true,
      hints: ['He’s iron all over, except where his pants end. Something has to drop in there.', 'Every time he’s hit he goes on to his next job. A new place, and a new way in.', 'Drop one on him. Send one down the pipe. And when he sits on the hole, plug the other one.'],
      lines: [['three jobs, three ways in', 'scooter:34:x11.1', 'fluff:44:-:1:2.6', 'scooter:33:x15.2:1:3'], ['for the star: a plain shove instead of the pipe', 'scooter:34:x11.1', 'fluff:25.6:-:1:2.6', 'scooter:33:x15.2:1:3']],
      two: { q: 'fluff scooter scooter clod fluff', tough: 1, star: ['shots', 4], pom: [20000, 24000], hints: ['The pipe over his head is backed up again. That’s good news.', 'When he sits on a hole, both of the others have to be shut. Two dumps will do it.', 'Duck first, then a load into each hole, and then Chode straight down on him.'], lines: [['the duck, two plugs, and one from above', 'fluff:44', 'scooter:30:x9.6:1:2', 'scooter:34:x14:1:2', 'clod:38:x11.4:1:3']] },
      build(b, two) {
        const H = two ? [9.6, 14] : [15.2], S = 21.6, F = 0.9, L = H[0] - 1.8, P = [[L, 0], [L, F]]; for (const h of [...H, S]) P.push([h - 1.1, F], [h - 0.5, 0.2], [h + 0.5, 0.2], [h + 1.1, F]); P.push([23.4, F], [23.4, 0]); b.land('sewer7', P);
        b.jets(0.2, [...H, S].map(h => [h, '-']), { high: two ? 1.7 : 1.5 }); const T = two ? 17.7 : 18.4;
        b.tube([[8.6, 7.4], [10.2, 7.4], [10.2, 9.2], [T, 9.2], [T, 5.6]], { reach: 2.6, load: two ? [['duck', { w: 0.9, h: 0.8 }]] : null }); box(b, 'brick7', T - 1.5, 5.1, T - 0.6, 5.5); box(b, 'brick7', T + 0.6, 5.1, 24, 5.5); box(b, 'brick7', 23.6, 0, 24, 5.1);
        b.plumber(two ? [[T, 1.2], [S, 0.9, 3], [11.8, 1]] : [[11.2, 0.5], [T, 1.2], [S, 0.9, 2]], two ? { hpk: 0.8 } : {});
      } },
    /* ---------------- Tilt-a-Hurl ---------------- */
    /* The Ball Crusher takes whatever comes within reach. A ball breaks his claw; a date swells up in it, and up he goes, and then down through whatever is under him. Round 1: he is on the roof, everybody else is below. The ball only costs him his claw and leaves the house standing. Round 2: he lives downstairs, everybody else is above him, and the ball is in the way of the date. */
    { id: 'dlp1', world: W + 2, name: 'Ball Crusher', settle: 0, q: 'fluff fluff', tough: 1, star: ['jammed7', 1], pom: [10500, 14500], tip: 'He grabs the first thing he can reach',
      hints: ['Whatever comes within reach of that claw gets crushed. So don’t come within reach of it.', 'He takes anything that falls in front of him. One of those boxes is bad for him, the other is bad for the whole house.', 'The date. Cut the string, let him squeeze it, and up they go. Then it’s a long way down.'],
      lines: [['feed him the date', 'fluff:46'], ['over the top', 'fluff:43'], ['for the star: the ball first, and then the date', 'fluff:32', 'fluff:43:-:1:2']],
      two: { q: 'tacky fluff fluff', tough: 1, star: ['shots', 2], pom: [10500, 14500], hints: ['He lives downstairs this time. So the only way for him to go is up.', 'The ball is in the way. Shove it, and he grabs it, and that’s the end of nobody but him.', 'Let Sticky pull the ball out first. Then cut the date’s string.'], lines: [['pull out the ball, then drop in the date', 'tacky:4:s.2', 'fluff:42:-:1:2']] },
      build(b, two) {
        if (!two) b.sock(21.4, 0.9);
        if (!two) {
          const X = 17, w = 2.2, n = 3, h = 1.34, top = n * h; for (const e of [-1, 1]) { box(b, 'plank7', X + e * w - (e < 0 ? 0.35 : 0), 0, X + e * w + (e < 0 ? 0 : 0.35), top - 0.24); rep(n, i => box(b, 'plank7', X + e * (w - 0.15) - 0.15, (i + 1) * h - 0.44, X + e * (w - 0.15) + 0.15, (i + 1) * h - 0.24)); }
          rep(n, i => { b.bot(i === 1 ? 'sweeper' : 'mini', X, i * h); b.put('plank', X, (i + 1) * h - 0.24, { w: i === n - 1 ? w * 2 + 0.5 : w * 2 - 0.06, strong: i === n - 1 ? 0.8 : 0.35 }); });
          const y = top; b.claw(X + 0.4, y); b.hung('date', 15.7, y + 2.2, y + 5.4); b.hung('ball', 14.1, y + 1.2, y + 3.2);
        } else {
          /* this time he lives downstairs, and everybody else upstairs */
          const L = 14.1, R = 18.9, F = [1.9, 3.2, 4.5], T = 6; box(b, 'plank7', L, 1.75, L + 0.25, T); box(b, 'plank7', R - 0.25, 0, R, T); box(b, 'plank7', L - 0.2, T, R + 0.2, T + 0.35);
          F.forEach((y, i) => { box(b, 'plank7', L + 0.25, y - 0.2, L + 0.5, y); box(b, 'plank7', R - 0.5, y - 0.2, R - 0.25, y); const t = b.put('plank', (L + R) / 2, y, { w: R - L - 0.56, strong: 0.5 }); b.bot(i === 1 ? 'sweeper' : 'mini', i === 1 ? 16.9 : 16.2, t); });
          b.claw(16.1, 0); box(b, 'plank7', 13.74, 0, 13.88, 0.34); b.parcel('ball', 13.12, 0, { strong: 5 }); b.hung('date', 13.5, 4.2, 9.6);
        }
      } },
    /* A cart at the bottom of a hill, and a loop. A shove does not get it round; it has to go back up the hill first, and Sticky can pull. Round 2: somebody sits inside the loop. Now it should not get round: a shove that is not quite enough drops it on him. */
    { id: 'dlp2', world: W + 2, name: 'The Withdrawal Method', settle: 0, q: 'fluff tacky fluff', tough: 1, star: ['shots', 2], pom: [4500, 8500], tip: 'Some things only work if you pull out',
      hints: ['A shove gets that cart nowhere near around the loop. It needs a running start.', 'The hill is on the left. So it has to go back before it can go forward.', 'Sticky, straight at the cart. Tap once she sticks, and she yanks it up the hill.'],
      lines: [['pull it back up the hill', 'fluff:50', 'tacky:-1:s.3'], ['a shove first, to see what it does', 'fluff:5', 'tacky:-1:s.3:1:2']],
      two: { q: 'fluff clod tacky fluff', tough: 1, star: ['multi', 2], pom: [10500, 14500], hints: ['Everybody wants to go all the way around. This time that’s the wrong thing to want.', 'One of them sits in the middle of the loop. A cart that is too slow drops off at the top.', 'Chode shoves just hard enough to get it halfway. The big one only needs a lob.'], lines: [['a lob, and a shove that is not enough', 'fluff:68', 'clod:3:-:1:2'], ['the shove first, then Sticky', 'fluff:50', 'clod:3:-:1:2', 'tacky:68']] },
      build(b, two) {
        const r = two ? 2.15 : 1.75, X = two ? 15.6 : 14.6, Y = 0.95 + r, ring = Array.from({ length: 9 }, (_, i) => { const a = (-90 + 45 * i) * PI / 180; return [X + (i / 8 - 0.5) * 1.1 + cos(a) * r, Y + sin(a) * r]; });
        b.coaster([[6.6, 7.6], [7.6, 5.6], [9.4, 2], [11.5, 0.72], ...ring, [X + 2.7, 0.7], [X + 5, 0.7], [X + 6.6, 1], [X + 8, 2]], { at: 3, mass: two ? 2.5 : 2.4, end: 'fly', mu: 0.03, solid: [4.35, 11.65] });
        if (two) { b.prop('nail', X - 0.1, Y - 0.75, 1.3, 0.2); b.bot('sweeper', X - 0.1, Y - 0.55); box(b, 'plank7', X + 3.2, 0, X + 6, 0.62); b.bot('max', X + 4.4, 0.62, { hpk: 0.45 }); }
        else { const L = X + 2.8, F = 0.62; box(b, 'plank7', L, 0, L + 4, F); b.stack('brick', L + 0.5, F, 3, { w: 0.6 }); b.stack('brick', L + 3.6, F, 3, { w: 0.6 }); b.put('slab', L + 2.05, 2.48, { w: 4.2 }); for (const q of [1.3, 2.1, 2.9]) b.bot('mini', L + q, F); }
      } },
    /* Strength testers. Round 1: three sizes, and each of the bunnies is right for one of them. Whoever wastes Chode on the small one cannot ring the large one. Round 2: the first one drops a ball on the second, that one an anvil on the third. Only there is a tray in the way. Take that off first, then one good hit from high up does the lot. */
    { id: 'dlp3', world: W + 2, name: 'Hit It Harder', settle: 0, q: 'clod fluff scooter clod', tough: 1, star: ['shots', 3], pom: [4500, 8500], tip: 'The higher you drop it, the harder it hits',
      hints: ['Ring the bell and the floor drops out from under him. It takes a real hit, from above.', 'Small, medium, large. Nobody but Chode can ring the large one, so don’t waste him.', 'Chode slams the large one, Fluffer drops in on the medium one from way up, and Deuce dumps on the small one.'],
      lines: [['everybody to his own', 'clod:40:x18.6', 'fluff:76.4', 'scooter:44:x9'], ['the other two swapped', 'clod:40:x18.6', 'fluff:82.8', 'scooter:46:x13.9']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['neat', 0], pom: [5500, 9500], hints: ['One hit can set off the whole row. The ball rings the second one, the anvil rings the third.', 'It would, that is. Look at what’s lying over the second pad.', 'Knock the tray off its pegs first. Then drop in on the small one from way up, and stand back.'], lines: [['off with the lid, and start at the small one', 'fluff:7', 'fluff:82.5'], ['for the star: so gently that the tray stays in one piece', 'fluff:4.5', 'fluff:82.5:-:1:3']] },
      build(b, two) {
        const shaft = (x, w, y0, y1) => { for (const e of [-1, 1]) box(b, 'plank7', x + e * (w / 2 + 0.08) - 0.08, y0, x + e * (w / 2 + 0.08) + 0.08, y1); };
        if (!two) {
          /* each tester: a pad to hit, a puck, a bell, and somebody under glass on a trapdoor over a deep hole */
          for (const [x, h, need, by] of [[9, 3.2, 60, 'S'], [13.9, 4.8, 100, 'M'], [19, 6.8, 420, 'L']]) { b.hammer(x, 0, h, need, by, { off: 1.3, w: 1.4 }); const X = x + 2.55, y = h - 0.9; shaft(X, 1.5, 0, y); b.hatch(X, y, 1.5, by); b.bot('mini', X, y); b.booth(X, y + 0.5, 1.5, 1, 2); }
        } else {
          b.hammer(9.2, 0, 3.6, 60, 'S', { off: 1.25, w: 1.4 });
          b.hammer(13.6, 0, 3.6, 60, 'M', { off: 1.35, w: 1.4, size: 1 }); shaft(13.6, 1.1, 4.6, 6.6); b.hatch(13.6, 5.2, 1.1, 'S'); b.put('ball7', 13.6, 5.2);
          for (const x of [12.75, 14.45]) b.prop('nail', x, 1.7, 0.14, 0.14); b.put('tray', 13.6, 1.77, { w: 2.1 });
          b.hammer(18, 0, 3.6, 200, 'L', { off: 1.35, w: 1.5 }); shaft(18, 1.6, 4.6, 7.4); b.hatch(18, 5.2, 1.6, 'M'); b.put('anvil', 18, 5.2);
          box(b, 'plank7', 20.2, 0, 20.4, 5.2); box(b, 'plank7', 23.8, 0, 24, 5.2); b.hatch(22.1, 5.2, 3.4, 'L'); b.bot('mini', 21, 5.2); b.bot('sweeper', 22.1, 5.2); b.bot('mini', 23.2, 5.2); b.booth(22.1, 5.75, 3.6, 1.1, 2);
        }
      } },
    /* A big wheel with curtains, and a mirror that has seen who is behind them. Round 1: it is a mirror, so left is right (the sign in it says so to whoever tries to read it). Round 2: a mirror in a mirror, and the sign reads fine. Dates are behind the other curtains, and they get in the way. */
    { id: 'dlp4', world: W + 2, name: 'Smaller Than It Looks', settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['multi', 2], pom: [6000, 10000], tip: 'Things in the mirror aren’t where they appear',
      hints: ['There’s a robot behind three of those curtains. The mirror has seen which three.', 'It’s a mirror. Try reading the sign in it.', 'Left is right, and right is left. Whoever is at the top left in there is at the top right out here.'],
      lines: [['the other way round', 'fluff:47', 'fluff:59', 'fluff:20.5'], ['two for one', 'fluff:48.5', 'fluff:20.5']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['sealed7', 0], pom: [8000, 12000], hints: ['Two mirrors this time. One of them is looking into the other one.', 'Before you turn everything around again, read the sign.', 'Turn it around twice, and it’s the right way around. This time they sit exactly where you see them.'], lines: [['the right way round', 'fluff:66', 'fluff:41', 'fluff:25.5', 'fluff:56.5'], ['for the star: both of the boxes stay shut', 'fluff:25.2', 'fluff:56.2:0.66:1:1.5', 'fluff:56.4:1.18:1:1.5']] },
      build(b, two) {
        if (!two) b.sock(22.2, 9);
        const who = two ? ['date', 'mini', 0, 'sweeper', 'mini', 0, 'mini', 'date'] : ['mini', 'sweeper', 'date', 'mini', 0, 'date']; b.bigwheel(two ? 17.8 : 17.4, two ? 6.2 : 5.5, two ? 4.1 : 3.6, who); b.mirror(8.3, 8.45, 5.8, 5.1, { who, flips: two ? 2 : 1, t: 'NO REFUNDS' });
      } },
    /* A big wheel off its axle, and nothing holds it but two bits of wood. Round 1: it leans on the one behind it, so that is the one to knock away, and she has to come down nearly straight from above. Round 2: it leans the other way, and a spring sends it back; by then the second bit of wood had better be gone. */
    { id: 'dlp5', world: W + 2, name: 'Wheel Meet Again', settle: 0, q: 'fluff fluff', tough: 1, star: ['rolledover7', 4], pom: [12000, 16000], tip: 'It stops for nobody',
      hints: ['There’s nothing holding that wheel but two bits of wood.', 'It leans to the right. So it’s the one on the right that keeps it from going.', 'That one is behind the wheel. Send somebody nearly straight up, so that she comes down right behind it.'],
      lines: [['the one it leans on', 'fluff:73']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['rolledover7', 6], pom: [15000, 19000], hints: ['This time it leans the other way. Off to the left with it, and then what?', 'There’s a spring on the left, and it sends it straight back. It’d better not find anything in its way then.', 'First the bit of wood on the right, from above. And then the one on the left.'], lines: [['right, then left', 'fluff:73', 'fluff:-1.5'], ['left, then right', 'fluff:-1.5', 'fluff:73:-:1:4']] },
      build(b, two) {
        const X = 12.6, land = P => b.land('plank7', P), row = [['max', 19.4], ['sweeper', 20.9], ['max', 22.2], ['mini', 23.5]];
        if (!two) { land([[8, 0], [8, 1.95], [10.8, 1.95], [17.2, 1.4], [17.3, 0.5], [24.4, 0.5], [24.4, 0]]); b.bigone(X + 0.33, 1.785); b.chock(X - 3.07, 1.95, -1); b.chock(X + 3.14, 1.52, 1); }
        else { land([[4.9, 0], [4.9, 1.9], [5.3, 1.9], [5.3, 0.5], [8.7, 0.5], [9, 1.2], [17.2, 1.98], [17.3, 0.5], [24.4, 0.5], [24.4, 0]]); b.coil(6.3, 1.25); b.bigone(X - 0.32, 1.532); b.chock(X - 3.1, 1.24, -1); b.chock(X + 3.08, 1.84, 1); for (const x of [7.7, 8.5]) b.bot('mini', x, 0.5); }
        for (const [k, x] of row) b.bot(k, x, 0.5);
      } },
    /* A tower: ring and up they go, ring again and down they come, onto a mattress. While they are up there nobody is sitting on it, so that is when it can be taken away. Round 2: one bell for two towers. The second one goes up like a shot, and there it is the beam at the top that has to go, before the first ring. */
    { id: 'dlp6', world: W + 2, name: 'Drop Dead', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [4500, 8500], tip: 'What goes up must come down',
      hints: ['Ring, and up they go. Ring again, and down they come. It’s a lovely ride.', 'It’s only lovely because of the mattress. While they’re up there, nobody is sitting on it.', 'Ring, knock the mattress away, and ring again.'],
      lines: [['up, mattress, down', 'fluff:34', 'fluff:12.5:-:1:3', 'fluff:34:-:1:2'], ['for the star: ring it gently, and she takes the mattress along on her way down', 'fluff:47:-:0.71', 'fluff:36.7:-:1:1.5']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [6000, 10000], hints: ['One bell for two towers. The one at the back goes up like a shot, and a beam at the top stops it.', 'That beam is only lying there. The mattress under the front one is, too. All in good time.', 'Beam, bell, mattress, bell.'], lines: [['beam, bell, mattress, bell', 'fluff:50', 'fluff:34', 'fluff:12.5:-:1:3', 'fluff:34:-:1:2']] },
      build(b, two) {
        const car = (x, n) => t => { for (let i = 0; i < n; i++) b.bot('mini', x + (i - (n - 1) / 2) * 0.88, t); };
        b.bell(9, 5.6, 'A'); { const x = two ? 13 : 15.4; box(b, 'plank7', x - 0.3, 0, x, 0.95); } if (!two) b.freefall(17.6, 0.94, 6.6, {}, car(17.6, 3)); else { b.freefall(14.8, 0.94, 5.6, { w: 2.6 }, car(14.8, 2)); b.freefall(20.8, 0.94, 6.2, { w: 2.6, shot: 1 }, car(20.8, 2)); }
      } },
    /* Robots pop up out of holes, and a card over the cabinet says who is next. Round 1: it moves on with every throw, and one of them only ever shows up once. Round 2: it moves on with every hit, and whoever is still up then ducks. So over the first one to the one behind him, and she rolls on into whoever comes up ahead of her. */
    { id: 'dlp7', world: W + 2, name: 'Whack Off', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [7500, 11500], tip: 'It’s all in the wrist',
      hints: ['The card over the cabinet says who’s up next. It moves down a row with every throw.', 'Somebody shows his face only once. Whoever doesn’t go for him now will never see him again.', 'First the last one on the right, then the fourth. After that three of them stand side by side, and that takes one good sweep.'],
      lines: [['who comes only once goes first', 'fluff:27', 'fluff:25', 'fluff:8.5']],
      two: { q: 'clod clod fluff', tough: 1, star: ['multi', 3], pom: [7500, 11500], hints: ['This time the card moves on with every hit. Whoever is still up then ducks.', 'Two of them are up. One will be back, the other one won’t.', 'So go over the one in front and take the one behind him. She rolls on, and whoever pops up ahead of her is hers as well.'], lines: [['over the first one, then low', 'clod:16.5', 'clod:11']] },
      build(b, two) {
        const xs = [11.4, 13.7, 16, 18.3, 20.6];
        if (!two) b.moles(xs, [1.7, 1.7, 1.7, 3.2, 3.2], ['xx..x', '...x.', 'xxx..', 'xxxx.']);
        else b.moles(xs, 1.7, ['x.x..', '.x..x', 'x..x.', '.x...', '...x.'], { hit: 1 });
      } },
    /* The gun of the human cannonball, weighed down by sandbags. It goes off at the slightest touch. Round 1: hands off until it is all the way up. A roll along the floor bursts both bags at once. Round 2: two balls for two floors, and it never comes down again, so the lower floor comes first. */
    { id: 'dlp8', world: W + 2, name: 'Premature Ejection', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [11000, 15000], tip: 'It happens to everybody',
      hints: ['It goes off at the slightest touch. And it isn’t nearly up yet.', 'The sandbags weigh it down. One touch, and they burst.', 'Low, under the barrel, once for each of the bags. Only when it’s all the way up may anybody touch it.'],
      lines: [['take your time', 'fluff:2', 'fluff:7', 'fluff:20'], ['both bags at once', 'fluff:-8', 'fluff:20']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [11000, 15000], hints: ['It can go twice this time. And there are people on two floors.', 'It only ever goes up, and never down again. So who’s first?', 'One bag, and then touch it. The other bag, and then touch it again.'], lines: [['twice', 'fluff:2', 'fluff:14', 'fluff:7', 'fluff:20']] },
      build(b, two) {
        if (!two) b.sock(13, 5.4);
        const land = P => b.land('plank7', P), slab = (y, h = 0.45) => land([[17.4, y], [17.4, y + h], [24.9, y + h], [24.9, y]]), back = (y0, y1) => land([[24.5, y0], [24.5, y1], [24.9, y1], [24.9, y0]]), seat = (y, row) => { for (const [k, x] of row) b.bot(k, x, y); };
        if (!two) { b.lodge(17.6, 5.6, 24.6, 7.8); land([[17.4, 0], [17.4, 5.6], [24.9, 5.6], [24.9, 0]]); back(5.6, 7.7); slab(7.7); b.crash(17.7, 5.6, 7.7); seat(5.6, [['mini', 19.2], ['sweeper', 20.7], ['mini', 22.1], ['mini', 23.3]]); }
        else { b.lodge(17.6, 2.2, 24.6, 4.7); b.lodge(17.6, 5.05, 24.6, 7.2); land([[17.4, 0], [17.4, 2.2], [24.9, 2.2], [24.9, 0]]); back(2.2, 7.1); slab(4.6); slab(7.1); b.crash(17.7, 2.2, 4.6); b.crash(17.7, 5.05, 7.1); seat(2.2, [['mini', 19.2], ['sweeper', 20.7], ['mini', 22.1]]); seat(5.05, [['mini', 19.4], ['mini', 20.7], ['sweeper', 22.2]]); }
        if (!two) b.notice(21.15, 2.8, 6.5, 2, ['HUMAN CANNONBALL', 'front row, behind bunny-proof glass']); else b.notice(21.15, 1.1, 5.2, 1, ['NOW ON TWO FLOORS']);
        b.bigshot(9.5, 3.8, { bags: [[2.2, 0.25], [3.05, 0.6]], aims: two ? [-28, -3, 16] : [-28, -4, 20], balls: two ? 2 : 1 });
      } },
    /* The tower, the wheel and the gun in one long chain, and three throws set the lot going. Round 1: the wheel has to get through under the tower, so up with that first. Round 2: the tower is up already and had better stay there, and the wheel goes off the other way and comes back. */
    { id: 'dlp9', world: W + 2, name: 'Fun for the Whole Family', settle: 0, q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['rolledover7', 3], pom: [19500, 23500], tip: 'Ask about our family ticket',
      hints: ['Everything here hangs together. It’s only a question of what comes first.', 'The wheel has to get through under the tower. Those two had better be up when it comes.', 'The bell, the sandbag, and then touch the gun. After that, sit back and watch.'],
      lines: [['ring, bag, bang', 'fluff:-22', 'fluff:25', 'fluff:48']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['crashed7', 2], pom: [21000, 25000], hints: ['Those two are up there already. Whoever rings for them now is doing them a favor.', 'This time the wheel leans to the right. A spring sends it back, and then nothing had better be in its way.', 'First the bit of wood on the left, under the tower. Then the sandbag, and then touch the gun.'], lines: [['wood, bag, bang', 'fluff:13.5', 'fluff:25', 'fluff:48']] },
      build(b, two) {
        const land = P => b.land('plank7', P), slab = (x0, y0, x1, y1) => land([[x0, y0], [x0, y1], [x1, y1], [x1, y0]]);
        slab(5.5, 0, 6.5, 0.8); slab(6.5, 0, 6.8, 2.2); slab(5.2, 2.2, 7.3, 2.45); b.bell(6, 1.25, 'A'); b.plunger(7.2, 1.7, 'A', { w: 0.7 }); for (const x of [9.6, 10.6, 11.6]) b.bot('mini', x, 0);
        b.freefall(14.6, 0.95, 3.95, { w: 3, cab: 1.05, up: two ? 1 : 0 }, t => { b.bot('max', 14.2, t); b.bot('mini', 15.5, t); });
        const R = two ? 25.8 : 24.6; if (!two) { land([[16.9, 0], [16.9, 0.25], [R, 1.4], [R, 0]]); b.bigone(21.05, 0.9, 1.7); b.chock(18.5, 0.5, -1, 'B'); }
        else { land([[16.9, 0], [16.9, 0.45], [R, 0.05], [R, 0]]); b.coil(24.2, 1.65, 6.5, -1); b.bigone(20.67, 0.293, 1.7); b.chock(17.72, 0.42, -1); b.chock(22.86, 0.2, 1, 'B', 1.5); }
        slab(R, 0, R + 0.4, 7.6); slab(17.3, 4.8, R, 5.2); slab(17.3, 7.2, R, 7.6); b.lodge(17.5, 5.2, R, 7.2); b.crash(17.6, 5.2, 7.2); b.chains(17.3, R, 7.6); for (const [k, x] of [['mini', 19.2], ['sweeper', 20.7], ['mini', 22.2], ...(two ? [['mini', 23.4]] : [])]) b.bot(k, x, 5.2); b.plunger(R - 0.45, 5.75, 'B'); b.anybody();
        b.bigshot(8.6, 7.05, { bags: [[3.05, 0.3]], aims: [-28, 0], v: 15 });
      } },
    /* Boss. Nothing hurts the Ringmaster but what he picks up, and a train. Round 1: ball, beans, a date from the tester, and the train pulled into his back: any three will do. One string at a time, he only has the one hand. Round 2: everything in here has been turned round, he has too, and the train comes from the front row. */
    { id: 'dlp10', world: W + 2, name: 'The Ringmaster', settle: 0, q: 'fluff fluff clod tacky fluff', tough: 1, star: ['ride7', 1], pom: [24000, 28000], tip: 'Only what he picks up can hurt him. Or a train', boss: true,
      hints: ['Nothing you throw at him does a thing. What he picks up himself is another matter.', 'He only has the one hand. So cut one string at a time, and wait until he’s done.', 'Chode rings the bell for the date. Sticky lobs over his head and pulls the train into his back.'],
      lines: [['ball, beans, and the bell', 'fluff:33', 'fluff:50:-:1:4', 'clod:40:x8.8:1:4'], ['ball, bell, and the train', 'fluff:33', 'fluff:4', 'clod:40:x8.8:1:4', 'tacky:65:s.2:1:5']],
      two: { q: 'fluff fluff clod fluff', tough: 1, star: ['shots', 3], pom: [20000, 24000], hints: ['He has turned around, and so has everything else. What hangs behind him hangs in front of him.', 'The strings are over his head this time. The lower one first, and never two at once.', 'Fluffer cuts the ball, and then the beans. And Chode gives the train a shove, right into his back.'], lines: [['two strings and a train', 'fluff:33', 'fluff:58:-:1:4', 'clod:0:-:1:4']] },
      build(b, two) {
        const X = two ? 14 : 17.6, m = two ? -1 : 1, G = X - m * 2.5; b.bot('ring7', X, 0); if (two) b.facing(1);
        b.hung('ball', G - m * 0.9, 3.8, 6.8); b.hung('beans', G - m * 1.7, 7.2, 11); for (const e of [-0.75, 0.75]) box(b, 'plank7', G + m * 0.6 + e - 0.08, 7.1, G + m * 0.6 + e + 0.08, 8.5); b.hatch(G + m * 0.6, 7.4, 1.34, 'H'); b.parcel('date', G + m * 0.6, 7.4);
        b.hammer(two ? 22.6 : 8.8, 0, 6.6, 420, 'H', { off: 1.3, w: 1.4 });
        if (two) b.coaster([[5.6, 3.4], [6.6, 1.5], [7.8, 0.76], [9.2, 1.3], [10.2, 2.3], [11.2, 1.3], [12, 0.86], [12.5, 0.86]], { at: 2, mass: 2.4, end: 'stop', mu: 0.05 }); else b.coaster([[19.2, 0.86], [21.9, 0.72], [23.4, 1], [24.6, 2.3], [25.4, 4.6]], { at: 1, mass: 2.4, end: 'stop', mu: 0.05 });
      } },
    /* ---------------- The Dead Letter Orifice ---------------- */
    /* The stamp comes down when something breaks the beam, and they are all too short to break it. So Deuce gives them hats, and his hop takes him to the button that starts the belt. Round 2: one hat for three. The belt first, so that they bunch up at the gate; one tall one is enough to bring the stamp down on all of them, and the hop opens the gate. */
    { id: 'ddm1', world: W + 3, name: 'You Must Be This Tall', settle: 0, q: 'scooter scooter fluff', tough: 1, star: ['stamped7', 2], pom: [5000, 9000], tip: 'Too short to be rejected',
      hints: ['The stamp only comes down when something breaks the beam. They’re both too short for that.', 'Make them taller, then. Deuce has something for them to wear.', 'Hat on the first one first. When he does the second one, he hops on to the buzzer all by himself.'],
      lines: [['a hat for him, a hat for him, and the buzzer', 'scooter:40:x11', 'scooter:36:x13.6']],
      two: { q: 'fluff scooter fluff', tough: 1, star: ['shots', 2], pom: [7500, 11500], hints: ['Only one hat to go around this time. So they’d better stand close together.', 'Start the belt, and they all bunch up at the gate. Look who’s standing under the funnel then.', 'The buzzer first. Wait. Then the hat, and Deuce hops on and opens the gate by himself.'], lines: [['bunch them up, one hat, open the gate', 'fluff:4', 'scooter:36:x12.8:1:3']] },
      build(b, two) {
        if (!two) b.sock(24.2, 2.7);
        const Y = 2, R = Y + 1.9, T = 0.16, G = 14.7, H = two ? [G - 1.65] : [11.3, 14], m = 0.66, S = two ? 16.9 : 17; box(b, 'dark', 9.4, 0, 20, Y - 0.4); b.belt(14.5, Y, 10.6, two ? 2.6 : 3); b.glass(9.2, Y - 0.4, 9.2 + T, R);
        let x = 9.2; for (const h of [...H, 0]) { b.glass(x, R, h ? h - m : two ? G + 0.2 : 16, R + T); x = h + m; } for (const u of two ? [9.95, 11.2, 12.45] : H) b.bot('sweeper', u, Y, { hpk: 9 });
        for (const h of H) for (const e of [-1, 1]) { const q = [[1.1, 0.95], [1, 0.95], [0.47, 0], [0.47, -0.5], [0.59, -0.5], [0.59, 0]].map(([u, v]) => [h + e * u, R + v]); b.land('dark', e < 0 ? q.reverse() : q); }
        b.stamper(S, 4.2, Y, 'NO', { w: two ? 3.4 : 1.7 }); b.eye(two ? 17.25 : 16.55, Y + 0.85, S + 1.5, Y + 0.85, 'NO');
        if (two) { b.slider(G + 0.1, Y, 0.2, R - Y, 'G'); b.push('buzzer', 8.5, 1.6); box(b, 'dark', 8.1, 0, 8.9, 1.25); }
        /* where he comes down after the last hat */
        const B = two ? 21.4 : 22.1; b.land('dark', [[B - 1.9, 0], [B - 1.9, 4.6], [B - 1.6, 4.6], [B - 1.6, 3], [B - 0.55, 2.2], [B + 0.55, 2.2], [B + 1.7, 3], [B + 1.7, 0]]); if (two) b.bell(B, 2.65, 'G'); else b.push('buzzer', B, 2.65);
      } },
    /* Dark matter falls up when the lights are off. Round 1: off, let it roll along the slanting ceiling until it is over his head, and on again. Whoever is in a hurry drops it too soon. Round 2: the ceiling is flat, so somebody has to roll it along up there. */
    { id: 'ddm2', world: W + 3, name: 'Turn Me On', settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [4000, 8000], tip: 'Some things only get up in the dark',
      hints: ['That’s dark matter. With the lights off, it falls up.', 'It has to come down somewhere. Preferably on somebody.', 'Have you tried turning it off and on again? But give it time to get there.'],
      lines: [['off, and on again', 'fluff:12', 'fluff:12:-:1:4']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [4000, 8000], hints: ['The ceiling is flat this time. So it goes up there, and there it stays.', 'In the dark the ceiling is its floor. So it can be rolled along it.', 'Lights off, a shove from the left, wait until it’s right above him, and lights on.'], lines: [['off, along the ceiling, and on again', 'fluff:12', 'fluff:28.5:-:1:2', 'fluff:12:-:1:3']] },
      build(b, two) {
        const C = 12.8, D = 20; b.lights(9.4, 3); box(b, 'dark', 10.05, 0, 10.35, 4.3); b.land('dark', [[C - 1, 0], [C - 1, 2.3], [C - 0.55, 1.9], [C + 0.55, 1.9], [C + 1, 2.3], [C + 1, 0]]); b.ore(C, 1.9);
        if (!two) b.land('dark', [[11.4, 5.9], [11.4, 8.8], [D + 1, 8.8], [D + 1, 6.4], [D + 0.75, 6.4], [D + 0.75, 7.6], [D - 0.6, 7.6], [D - 0.75, 7.2]]);
        else b.land('dark', [[11.5, 6.15], [11.5, 8.4], [D + 1, 8.4], [D + 1, 6], [D + 0.75, 6], [D + 0.75, 7], [D - 0.75, 7], [D - 0.75, 6.4], [13.3, 6.4], [13.2, 6.46], [12.4, 6.46], [12.3, 6.4], [11.8, 6.4], [11.8, 6.15]]);
        b.glass(D - 0.95, 0, D - 0.79, 5.4); b.glass(D + 0.79, 0, D + 0.95, 5.4); b.bot('mini', D, 0);
        b.glass(15.1, 0, 15.26, 3.4); b.glass(17.94, 0, 18.1, 3.4); b.glass(15.1, 3.4, 18.1, 3.56); b.slab(16.6, 0, 2.2, 0.5); b.bot('sweeper', 16.6, 0.5);
      } },
    /* The robots have their backs to the player, and the only way in is from behind: over the tower and onto a spring. Every spring throws the same way every time, and one can see which way it leans. Round 2: the springs have changed places, and one of them throws at another one on the wall. Three robots and three bunnies, so nobody may miss, unless a lucky bounce takes two at once. */
    { id: 'ddm3', world: W + 3, name: 'Return to Sender', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [4500, 8500], tip: 'It’s what’s behind you that counts',
      hints: ['They’re sitting with their backs to you. The only way in is from behind.', 'A spring always sends her off the same way, however she lands on it. Look which way they lean.', 'Lob her over the tower. The far spring is for downstairs, the next one for the middle, the one after that for the top.'],
      lines: [['from behind, from behind and from behind', 'fluff:69', 'fluff:65.5', 'fluff:62.3'], ['for the star: straight up and down the back, two at once', 'fluff:76.2', 'fluff:62.4:-:1:3']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['boings7', 8], pom: [500, 4500], hints: ['Somebody has moved the springs. Don’t trust the old addresses.', 'The nearest one behind the tower throws her to the right. Look what’s hanging on the wall there.', 'Off the wall is the middle shelf. The next spring goes to the top, and the last one downstairs.'], lines: [['off the wall, to the top, downstairs', 'fluff:69', 'fluff:66', 'fluff:62.5'], ['for the star: higher, and they keep bouncing', 'fluff:75.9', 'fluff:75.9:-:1:1.5', 'fluff:62.6:-:1:1.5']] },
      build(b, two) {
        const A = 12.2, B = 15.6; b.land('dark', [[A, 0], [A, 7.05], [B, 7.05], [B, 6.75], [A + 0.4, 6.75], [A + 0.4, 4.7], [B, 4.7], [B, 4.4], [A + 0.4, 4.4], [A + 0.4, 2.5], [B, 2.5], [B, 2.2], [A + 0.4, 2.2], [A + 0.4, 0.3], [B, 0.3], [B, 0]]);
        b.bot('mini', 14.7, 4.7); b.bot('mini', 14.6, 2.5); b.bot('mini', 14.5, 0.3);
        if (!two) { b.boing(18.1, 0.3, 112, 16, { w: 1.4 }); b.boing(19.9, 0.3, 109, 12.4); b.boing(21.6, 0.3, 125, 11); b.boing(23.3, 0.3, 149, 10.5); }
        else { b.boing(18.1, 0.3, 112, 16, { w: 1.4 }); b.boing(19.9, 0.3, 60, 11); b.boing(21.6, 0.3, 117, 12.6); b.boing(23.3, 0.3, 149, 10.5); b.boing(24.6, 4.2, 170, 13.9, { w: 2 }); }
      } },
    /* One long chain, and it is broken in two places. Start at the end and work back: the hatch, the tester, the gate, the belt, the bell, the pipe. Round 2: the lights are off, the wires are crossed, and one of the buttons now does two things. One press fixes everything, a second one breaks it again. */
    { id: 'ddm4', world: W + 3, name: 'The Sorting Office', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [8500, 12500], tip: 'It would all work, if it worked',
      hints: ['The whole place is one long chain. Start at the end, with the robots, and work your way back.', 'It’s broken in two places. The pipe sends everybody home, and there’s a gate in front of the ball.', 'The low plunger for the pipe, the high one for the gate. And then somebody goes up the pipe.'],
      lines: [['the points, the gate, and up the pipe', 'fluff:-3', 'fluff:14', 'fluff:36:-:1:1'], ['the gate first', 'fluff:14', 'fluff:-3', 'fluff:36:-:1:1']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['multi', 4], pom: [10000, 14000], hints: ['The night shift has been at the wiring. Watch what each of the plungers does now.', 'One of them moves the points and the gate, both at once. So leave the other one alone.', 'Lights on, the low plunger once, and then somebody goes up the pipe. That’s all.'], lines: [['lights, one plunger, and up the pipe', 'fluff:14', 'fluff:-3', 'fluff:36:-:1:1']] },
      build(b, two) {
        if (!two) b.sock(10.7, 0.8);
        const F = 5.4, L = 11.2, E = 17, N = 19.04; /* upstairs: a belt, a bowling ball, a gate, and a long way down onto a strength tester */
        box(b, 'dark', L, F - 0.75, E + 0.16, F - 0.4); b.belt((L + 0.16 + E) / 2, F, E - L - 0.16, 3.2); b.glass(L, F - 0.4, L + 0.16, F + 1.8); b.glass(L, F + 1.8, N + 0.16, F + 1.96); b.glass(N, 0, N + 0.16, F + 1.8); b.glass(E, 0.4, E + 0.16, F - 0.75); b.put('ball7', L + 0.9, F); b.slider(14.4, F, 0.24, 1.8, 'G'); if (two) b.also('Y');
        b.hammer(18.1, 0, 3.8, 45, 'A', { off: 1.75, w: 1.7 });
        /* downstairs: they are standing on a trapdoor */
        b.glass(L + 0.3, 0, L + 0.46, F - 0.75); b.hatch((L + 0.46 + E) / 2, 2.6, E - L - 0.46, 'A'); b.bot('mini', 12.7, 2.6); b.bot('sweeper', 14.3, 2.6); b.bot('mini', 15.9, 2.6);
        /* and a second ball over the light switch. In Round 2 the switch has moved to the front, and somebody else is waiting up there */
        for (const x of [21.2, 22.6]) b.glass(x - 0.08, 0, x + 0.08, 5.9); b.hatch(21.9, 4.6, 1.24, 'A'); if (two) b.bot('mini', 21.9, 4.6); else { b.put('ball7', 21.9, 4.6); b.lights(21.9, 0.5); }
        /* the canteen */
        box(b, 'dark', 20.2, 6.3, 24.2, 6.65); box(b, 'dark', 20.2, 9.3, 24.2, 9.65); b.glass(20.2, 6.65, 20.36, 9.3); b.glass(24.04, 6.65, 24.2, 9.3); b.slab(22.2, two ? 8.8 : 6.65, 3, 0.5); for (const x of [21.5, 22.9]) b.bot('mini', x, two ? 6.65 : 7.15);
        /* the pipe, and the red button it leads to. Or does not */
        b.tube([[8.6, 6.6], [10.1, 6.6], [10.1, 9.2], [7.7, 9.2]], { alt: [[8.6, 6.6], [10.1, 6.6], [10.1, 10.8], [17.6, 10.8], [17.6, 9.2]], by: 'Y', reach: 2.6 }); b.bell(17.6, F + 2.41, 'B'); for (const x of [16.7, 18.5]) b.glass(x - 0.08, F + 1.96, x + 0.08, F + 4.5); b.glass(16.62, F + 4.5, 18.58, F + 4.66);
        b.plunger(9.2, 1.3, 'Y'); box(b, 'dark', 8.5, 2.2, 9.95, 2.4); box(b, 'dark', 9.75, 0, 9.95, 2.2); if (two) { b.lights(9.9, 4.1, 0.9, 1); b.plunger(12.6, F + 2.42, 'G'); } else b.plunger(9.9, 4.1, 'G');
      } },
    /* A door stays open for as long as somebody stands in the beam with its letter. Round 1: every one of them holds the door for somebody else, so whoever is easiest to hit has to go last. Round 2: they hold each other's doors in a circle, and somebody has to stand in for one of them. The beam on the roof does not mind who, and Deuce has just the thing. */
    { id: 'ddm5', world: W + 3, name: 'Hold the Door', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [6000, 10000], tip: 'He has one job',
      hints: ['A door stays open for as long as somebody stands in the beam with its letter.', 'So every one of them is holding the door for somebody else. Whoever goes first shuts it.', 'From the top down. The one on the ground floor goes last.'],
      lines: [['from the top down', 'fluff:35', 'fluff:23', 'fluff:9']],
      two: { q: 'scooter fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [4500, 8500], hints: ['Now they’re holding each other’s doors in a circle. Whoever goes first, somebody is locked in.', 'Unless somebody else stands in for him. The beam on the roof doesn’t mind who it is.', 'Deuce leaves something on the roof, right in the beam. After that, from the top down.'], lines: [['a stand-in, then from the top down', 'scooter:55:x17.4', 'fluff:36', 'fluff:23', 'fluff:9']] },
      build(b, two) {
        const land = P => b.land('dark', P), slab = (x0, y0, x1, y1) => land([[x0, y0], [x0, y1], [x1, y1], [x1, y0]]), F = [0.3, 3, 5.7], X = 17.5;
        for (const y of F) slab(14.5, y - 0.3, 20.8, y); slab(20.5, 0.3, 20.8, 8.4); if (!two) { slab(14.5, 8.1, 20.5, 8.4); b.notice(17.6, 9.5, 5, 1.3, ['PLEASE HOLD', 'your door is important to us'], { feet: 0.55 }); } else land([[14.5, 8.1], [14.5, 8.6], [16.9, 8.6], [17.2, 8.35], [17.8, 8.35], [18.1, 8.6], [20.5, 8.6], [20.5, 8.1]]);
        b.keeps(X, F[0] + 0.1, X, 2.6, 'A', [[X, 2.85], [14.7, 2.85], [14.7, 3.05]]); b.keeps(X, F[1] + 0.1, X, 5.3, 'B', [[X, 5.55], [14.7, 5.55], [14.7, 5.75]]); if (two) b.keeps(X, F[2] + 0.1, X, 9.7, 'C', [[X, 8.2], [20.65, 8.2], [20.65, 0.15], [14.7, 0.15], [14.7, 0.35]]);
        b.autodoor(14.7, F[1], 2.4, 'A'); b.autodoor(14.7, F[2], 2.4, 'B'); if (two) b.autodoor(14.7, F[0], 2.4, 'C');
        b.bot('mini', X, F[0]); b.doorman(); b.bot('mini', X, F[1]); b.doorman(); if (two) { b.bot('mini', X, F[2]); b.doorman(); } else for (const x of [17.1, 17.95]) b.bot('mini', x, F[2]);
      } },
    /* A copier. One kick, and whatever lies on the glass comes out on the other side as well, and right now that is a robot. Round 1: a ball on the glass first, and then one kick for every hole. Round 2: it makes them bigger or smaller. A small one still gets through at the bottom of the hole, a big one fills it, and the next one rolls right over that. */
    { id: 'ddm6', world: W + 3, name: 'Photocopulation', settle: 0, q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [8500, 12500], tip: 'It just needs a good kick',
      hints: ['One kick, and whatever is lying on the glass comes out on the other side. No matter what it is.', 'One of him is more than enough. Put something else on the glass first.', 'Cut the rope. After that, one kick for every hole.'],
      lines: [['rope, kick, kick', 'fluff:44', 'fluff:4', 'fluff:4:-:1:2']],
      two: { q: 'fluff fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 5], pom: [7000, 11000], hints: ['It makes them bigger now, or smaller. The dial is downstairs.', 'A small one still gets through down there. A big one fills the hole. That isn’t always a bad thing.', 'Make it smaller, and one kick. Make it bigger, one kick to fill the hole, and one more to roll over it.'], lines: [['small one, big one, big one', 'fluff:-8', 'fluff:15', 'fluff:-8:-:1:2', 'fluff:15', 'fluff:15:-:1:2']] },
      build(b, two) {
        const land = P => b.land('dark', P), F = 1.7;
        if (!two) {
          box(b, 'dark', 9.7, 0, 12.2, F); b.copier(9.4, 12.4, F, 1.35, { v: 4 }); b.bot('mini', 10.9, F + 1.35); b.hang('ball7', 10.9, 5.1, 9.6, { two: false }); for (const x of [10.27, 11.45]) b.glass(x, 4.6, x + 0.08, 6.4);
          const y = x => F - 0.065 * (x - 12.4); land([[12.4, 0], [12.4, F], [14.2, y(14.2)], [14.2, y(15.3) - 0.94], [15.3, y(15.3) - 0.94], [15.3, y(15.3)], [17, y(17)], [17, y(18.1) - 0.94], [18.1, y(18.1) - 0.94], [18.1, y(18.1)], [19.2, y(19.2)], [19.2, 0]]); b.glass(12.5, 2.95, 19.36, 3.11); b.glass(19.2, 0, 19.36, 2.95); b.bot('mini', 14.75, y(15.3) - 0.94); b.bot('mini', 17.55, y(18.1) - 0.94); b.frame(16, 5.6);
        } else {
          const F = 2.75, y = x => F - 0.065 * (x - 11.8), P = 15.35, d = y(P) - 1.32; box(b, 'dark', 9.1, 0, 11.6, F); box(b, 'dark', 8.2, 1.95, 9.1, 2.15); b.plunger(8.72, 1.35, 'ZOOM', { w: 0.76 }); b.copier(8.8, 11.8, F, 1.6, { zoom: [141, 71], v: 4 }); b.put('ball7', 10.3, F + 1.6);
          land([[11.8, 0], [11.8, F], [13.9, y(13.9)], [13.9, d], [15.85, d - 0.03], [15.85, 0.2], [17.9, 0.2], [17.9, d + 0.67], [P, d + 0.87], [P, y(P)], [18.3, y(18.3) - 0.05], [18.3, 0.2], [21.4, 0.2], [21.4, 0]]); b.glass(11.9, 4.35, 21.56, 4.51); b.glass(21.4, 0, 21.56, 4.35); b.bot('mini', 16.95, 0.2); b.bot('max', 19.55, 0.2); b.bot('mini', 20.9, 0.2);
        }
      } },
    /* They let nobody in, but they love getting mail. Round 1: somebody in the box, and out of it again at the button that opens the gate from inside. Round 2: now they look into the box for bunnies, and for nothing else, so what goes in is something Deuce made himself. */
    { id: 'ddm7', world: W + 3, name: 'Trojan', settle: 0, q: 'fluff clod clod', tough: 1, star: ['multi', 4], pom: [6000, 10000], tip: 'Always read the package',
      hints: ['They let nobody in. But they do love getting mail.', 'Somebody has to be in that box, and jump out of it in the right place.', 'Fluff goes in the box. Tap as it passes the button up there. After that the gate is open for Chode.'],
      lines: [['in the box, and in by the gate', 'fluff:21:x17.6', 'clod:-1']],
      two: { q: 'scooter clod clod', tough: 1, star: ['shots', 2], pom: [4500, 8500], hints: ['They have learned from that. Now they check every box for bunnies.', 'For bunnies, and for nothing else. What else is there that one can put in a box?', 'Deuce flies over it, and drops something in.'], lines: [['a little something from Deuce', 'scooter:40:x10.2', 'clod:2:-:1:4']] },
      build(b, two) {
        if (!two) b.sock(15, 7.4);
        const land = P => b.land('dark', P), slab = (x0, y0, x1, y1) => land([[x0, y0], [x0, y1], [x1, y1], [x1, y0]]), X = 14, Y = 3.2;
        slab(9.2, Y - 0.25, X, Y); slab(X, 2.6, X + 0.3, Y); slab(X, 4.9, X + 0.3, 6.5); slab(X, 6.5, 24.4, 6.8); slab(24.1, 0, 24.4, 6.5);
        b.mailhatch(X + 0.15, Y, 1.7); b.slider(X + 0.15, 0, 0.26, 2.6, 'G');
        b.notice(19.3, 7.75, 5.8, 1.35, two ? ['STILL NO BUNNIES', 'and now we look inside'] : ['PARCELS ONLY', 'no bunnies, no exceptions'], { feet: 0.3 });
        if (!two) { slab(X + 0.3, 2.7, 24.1, Y); b.plunger(18, 5.7, 'G'); slab(16.1, 4.95, 17.2, 5.1); b.bot('mini', 16.65, 5.1); b.trojan(10.4, Y + 0.8, { route: [[22.4, Y + 0.8]], shred: 1 }); }
        else { land([[X + 0.3, 2.7], [X + 0.3, Y], [19.9, Y], [19.9, 2.95], [21.1, 2.95], [21.1, Y], [24.1, Y], [24.1, 2.7]]); b.plunger(20.5, 3.25, 'G', { w: 0.6 }); b.scanner(16.6, Y); b.trojan(10.4, Y + 0.8, { up: 1, route: [[20.5, Y + 0.8]], scan: 6.2 }); }
        b.put('ball7', 15.8, 0); for (const x of [16.7, 17.54, 18.38]) b.bot('mini', x, 0);
      } },
    /* Balls out of a hole, bats that send them round the corner, and two cups with a stamp on each. Round 1: a bunny turns a bat, and the far cup first saves a throw. Round 2: one ball to a throw, and the balls turn the bats too, so one that is lost has still done something. */
    { id: 'ddm8', world: W + 3, name: 'Ping-Pong Show', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [4000, 8000], tip: 'The first two rows will get wet',
      hints: ['The balls come out of that hole one after the other. Look where they end up.', 'Hit a bat, and it turns. Two cups, and there’s a stamp waiting on each of them.', 'The far cup first: the lower left bat, then the one on the right at the top. After that the lower right one.'],
      lines: [['the far cup first', 'fluff:14', 'fluff:32.5', 'fluff:24.5:-:1:4']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [4000, 8000], hints: ['Now there’s only one ball to a throw. And it turns every bat it touches, too.', 'So a ball that gets lost isn’t wasted: it has turned the first bat back again.', 'The lower left bat, and the near cup is done. The same one again, and let that ball go. Then the one at the top on the right.'], lines: [['let one go', 'fluff:14', 'fluff:14', 'fluff:32.5']] },
      build(b, two) {
        const S = [[20.4, 'A'], [23, 'B']]; b.orifice(8.4, 7.6, { turns: two ? 1 : 0 }); b.bat(12, 7.6, 0); b.bat(12, 3, 1); b.bat(17, 3, two ? 0 : 1); b.bat(17, 6, 0); b.cup(17, 0.7, 'A'); b.cup(23.8, 6, 'B', 'left');
        for (const [x, by] of S) { b.stamper(x, 2.4, 0, by, { w: 1.7 }); b.bot(by === 'A' ? 'sweeper' : 'mini', x, 0); }
        b.notice(8.7, 9, 4.2, 1.15, two ? ['PING-PONG SHOW', 'now with audience participation'] : ['PING-PONG SHOW', 'two drinks minimum'], { up: 0.8 }); b.glass(19, 0, 19.16, 4.3); b.glass(19, 4.3, 24.4, 4.46); b.glass(24.24, 0, 24.4, 4.3);
      } },
    /* The whole building in one go: copier, mail, beam, gate and stamp. Round 1: a copy of the ball goes up with the mail and stays in the beam, and the next one rolls through the gate. Round 2: it is a slope up there, and balls roll away. Somebody who stays where he is put sits on the copier. */
    { id: 'ddm9', world: W + 3, name: 'Going Postal', settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [9500, 13500], tip: 'Please allow six to eight weeks for delivery',
      hints: ['The gate is only open as long as something stands in the beam upstairs. And who takes things upstairs? The mail.', 'Something that stays where it falls. It’ll have to go through the copier first.', 'Cut the rope, and kick. When the gate is open, kick once more.'],
      lines: [['rope, kick, kick', 'fluff:54', 'fluff:8', 'fluff:8:-:1:7']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [11000, 15000], hints: ['It’s a slope up there now. A ball just rolls away.', 'So it takes somebody who stays where he is put. You know one like that. And you have a copier.', 'Kick right away. Then the rope, and kick again. The one upstairs comes last.'], lines: [['copy him, rope, kick, and him last', 'fluff:8', 'fluff:54:-:1:1', 'fluff:8:-:1:5', 'fluff:30.3:-:1:3']] },
      build(b, two) {
        const land = P => b.land('dark', P), slab = (x0, y0, x1, y1) => land([[x0, y0], [x0, y1], [x1, y1], [x1, y0]]), F = 2.2, C = 9.2, U = 4.7, X = 19, B = 13, R = 24.2;
        box(b, 'dark', C - 1.2, 0, C + 1.2, F); b.copier(C - 1.4, C + 1.4, F, 1.35, { v: 6 }); b.bot('mini', C, F + 1.35); b.hang('ball7', C, 6.2, 10.7, { two: false }); for (const e of [-1, 1]) b.glass(C + e * 0.59 - 0.04, 6, C + e * 0.59 + 0.04, 7.5);
        land([[C + 1.2, 0], [C + 1.2, F], [13.95, F - 0.05], [17.4, 0]]); b.trojan(B, F + 0.7, { route: [[B, U + 0.8], [X, U + 0.8]], v: 2.6 });
        slab(15, 3.1, 15.3, U); b.autodoor(15.15, 1.3, 1.8, 'A'); if (!two) land([[15.3, U - 0.4], [15.3, U], [X - 0.9, U], [X - 0.5, U - 0.22], [X + 0.5, U - 0.22], [X + 0.9, U], [R, U], [R, U - 0.4]]); else land([[15.3, U - 0.4], [15.3, U], [X - 0.6, U], [R, U - 0.5], [R, U - 0.8], [X, U - 0.4]]);
        slab(R, 0, R + 0.3, 7.3); slab(15, 7, R, 7.3); slab(15, 6.5, 15.3, 7); b.keeps(X, U - 0.3, X, 6.8, 'A', [[X, 7.15], [14.85, 7.15], [14.85, 3.2]]);
        b.notice(20.2, 8.15, 5.6, 1.25, two ? ['WATCH YOUR STEP', 'the floor is not level up here'] : ['PRIORITY MAIL', 'goes straight to the top'], { feet: 0.25 });
        b.plunger(18.25, 0.55, 'B', { w: 0.6 }); b.glass(18.5, 0, 18.66, U - 0.4); b.stamper(21.4, 2.1, 0, 'B', { w: 4.2 }); for (const [k, x] of [['mini', 19.9], ['max', 21.3], ['sweeper', 22.8]]) b.bot(k, x, 0);
      } },
    /* Boss. The Postmaster General sends everything back, faster than it came. Between him and the player stands a rack with four flaps, and whatever comes back through one of them sets something off: an anvil, a ball, the gas in his chair, or a kick that sends her right back at him while his arm is still swinging. Round 1: any three. Round 2: his chair goes down a notch with every hit, and what he cannot reach he cannot send back, so start at the top. */
    { id: 'ddm10', world: W + 3, name: 'The Postmaster General', settle: 0, q: 'fluff fluff clod fluff', tough: 1, star: ['shots', 3], pom: [30000, 34000], tip: 'Everything goes back to the sender', boss: true,
      hints: ['He sends everything straight back. But while his arm is still swinging, he can’t send back a thing.', 'Look at the rack in the middle. Whatever comes back at that height hits that flap.', 'Every flap has something in store for him, and each of them works once. Three will do.'],
      lines: [['top, second, bottom', 'fluff:30', 'fluff:23:-:1:3', 'clod:16.5:-:1:3'], ['on Hard he needs one more: low and flat', 'fluff:30', 'fluff:23:-:1:3', 'clod:16.5:-:1:3', 'fluff:4:-:1:3']],
      two: { q: 'fluff fluff clod fluff fluff', tough: 1, star: ['shots', 3], pom: [30000, 34000], hints: ['His chair goes down a notch every time. What he could reach before is soon over his head.', 'So start where only he can reach: right at the top.', 'All four of them this time, one by one, from the top down.'], lines: [['from the top down', 'fluff:43', 'fluff:33.5:-:1:3', 'clod:26:-:1:3', 'fluff:14.5:-:1:3'], ['for the star: over the top, and then a tap right in front of him', 'fluff:69.5', 'fluff:35:1.5:1:2', 'clod:27.1:1.09:1:1.5']] },
      build(b, two) {
        const X = 17.4, Y = two ? 3.4 : 0.4, T = two ? 10.8 : 8, M = 9.4, H = two ? [8.3, 6.3, 4.3, 2.3] : [5.6, 4.1, 2.6, 1.1], h = 1; b.postmaster(X, Y, { sink: two ? 1.5 : 0, hpk: two ? 1.035 : 1 });
        b.outlet(M, H[0], h, { by: 'Q' }); b.outlet(M, H[1], h, { by: 'P' }); b.outlet(M, H[2], h, { chair: 1 }); b.outlet(M, H[3], h, { kick: 16 });
        for (const [x, by, k] of [[16.5, 'P', 'ball7'], [18.4, 'Q', 'anvil']]) { b.hatch(x, T, 1.5, by); b.put(k, x, T); for (const e of [-0.8, 0.8]) box(b, 'dark', x + e - 0.05, T - 0.3, x + e + 0.05, T + 1.1); }
      } }
  ];
  /* The building tools of this campaign (parcel_rules.js, parcel_more.js) are handed out to its own levels and lessons and to nobody else. So they cannot get in the way of a tool with the same name somewhere else, and none can get in theirs. */
  const ours = f => (b, two) => { for (const T of b.mail7) Object.assign(b, T); return f(b, two); };
  for (const f of FORTS) f.build = ours(f.build);
  Levels.defs.push(...FORTS);
  const D = Levels.DATA, put = (k, id, v) => { if (v) (D[k] = D[k] || {})[id] = v; };
  for (const f of FORTS) { put('CHAL', f.id, f.star); put('GOALS', f.id, f.pom); put('CHAL2', f.id, f.two.star); put('GOALS2', f.id, f.two.pom); }

  /* ---------------- what has to be explained once: a little scene for everybody and everything that is new here ---------------- */
  const shot = (a, k = 1) => [-Math.cos(a * PI / 180) * 2.299 * k, -Math.sin(a * PI / 180) * 2.299 * k], DM = (w, q, a, o, build) => ({ id: 'demo', world: W + w, name: '', q, shot: shot(a), ...o, build: ours(build) });
  Object.assign(Levels.DEMOS, {
    /* he eats the ball, and spits it at them */
    snacky: DM(0, 'snacky', 13, { tap: 0.8 }, b => { b.hung('ball', 8.6, 3.2, 7.6); b.stack('brick', 14.6, 0, 3, { w: 1.1 }); b.bot('sweeper', 16.4, 0); b.bot('mini', 18, 0); }),
    tube7: DM(0, 'fluff', 12, {}, b => { b.tube([[9.6, 3.2], [11.4, 3.2], [11.4, 7], [16.4, 7], [16.4, 4.2]], { reach: 2.6 }); box(b, 'tin', 14.6, 0, 14.9, 3); box(b, 'tin', 17.9, 0, 18.2, 3); b.bot('sweeper', 16.4, 0); }),
    lift7: DM(0, 'achoo', 30, { tap: 0.85 }, b => { const x = 14.6; for (const e of [-1, 1]) { box(b, 'tin', min(x + e * 1.5, x + e * 1.8), 0, max(x + e * 1.5, x + e * 1.8), 3.7); box(b, 'tin', min(x + e * 0.2, x + e * 1.5), 3.4, max(x + e * 0.2, x + e * 1.5), 3.7); } b.pad(x, 0.2, 2.8, { sag: 0.9, up: 4, down: 0.1, pole: 4.4 }, (t, p) => { b.bot('mini', x - 0.8, t); b.bot('mini', x + 0.8, t); b.put('anvil', x, p); }); }),
    swarm: DM(0, 'fluff', 20, {}, b => { b.bot('swarm', 14.4, 3.6); b.leads(); for (const [x, y] of [[12.4, 6], [16.8, 5.6], [17.2, 2.6], [12.6, 1.4]]) { b.bot('swarm', x, y); b.heeds(); } }),
    scooter: DM(1, 'scooter', 42, { tap: 0.7 }, b => { const P = [[9.4, 0], [9.4, 2.4], [10.4, 2.4], [10.4, 0.3], [12, 0.3], [12, 2.4], [16.9, 2.4], [16.9, 0.3], [19.7, 0.3], [19.7, 2.4], [20.6, 2.4], [20.6, 0]]; b.land('sewer7', P); b.put('plank', 11.2, 2.4, { w: 2.3, strong: 0.8 }); b.bot('mini', 11.2, 0.3); b.bot('sweeper', 18.3, 0.3); }),
    wheel7: DM(1, 'fluff', 76, { sludge: 1, water: { y: 1.5, flow: 2.4, x0: 8.4, x1: 20.6 } }, b => { b.noria(13.4, 3.2, 2.3, { w: 1.5, way: 1, off: 48, v: 7 }); box(b, 'brick7', 16.6, 3.2, 20.8, 3.6); box(b, 'brick7', 20.4, 0, 20.8, 3.2); box(b, 'brick7', 20.4, 3.6, 20.8, 6.6); b.bot('mini', 17.4, 3.6); }),
    jets7: DM(1, 'scooter', 32, { tap: 0.65 }, b => { const F = 1.2, X = [11, 14.4, 17.6], P = [[9.6, 0], [9.6, F]]; for (const x of X) P.push([x - 0.8, F], [x - 0.5, 0.35], [x + 0.5, 0.35], [x + 0.8, F]); P.push([19.2, F], [19.2, 0]); b.land('sewer7', P); b.jets(0.35, [[11, '-'], [14.4, 'mini'], [17.6, 'mini']], { high: 2.4 }); for (const x of [14.4, 17.6]) { for (const e of [-0.95, 0.95]) box(b, 'brick7', x + e - 0.15, F, x + e + 0.15, 4.1); box(b, 'brick7', x - 0.8, 3.8, x + 0.8, 4.1); } }),
    claw: DM(2, 'fluff', 30, {}, b => { b.claw(16.2, 0); b.hung('ball', 14.4, 2.2, 6.2); b.prop('mags', 11, 0, 1.4, 1.6); }),
    coaster7: DM(2, 'tacky', 4, { tap: 0.9, len: 6 }, b => { b.coaster([[7, 5], [8, 3.2], [9.4, 1.3], [11, 0.72], [12.8, 1.5], [14.2, 2.4], [15.8, 1.4], [17.4, 0.76], [20.8, 0.72], [22.4, 1.6]], { at: 3, mass: 2, end: 'stop', mu: 0.04 }); b.bot('mini', 18, 0.8); b.bot('mini', 19.2, 0.8); }),
    hammer7: DM(2, 'clod', 46, { tap: 0.95 }, b => { b.hammer(12.4, 0, 4.4, 300, 'A', { off: 1.3, w: 1.5 }); for (const e of [-1, 1]) box(b, 'plank7', 16.4 + e * 0.95 - 0.1, 0, 16.4 + e * 0.95 + 0.1, 4.2); b.hatch(16.4, 4.2, 1.7, 'A'); b.bot('sweeper', 16.4, 4.2); b.booth(16.4, 4.7, 1.7, 1, 2); }),
    stamp7: DM(3, 'fluff', -3, {}, b => { const Y = 1.2; box(b, 'dark', 11, 0, 19.4, Y - 0.4); b.belt(15.2, Y, 8.4, 2.8); b.push('buzzer', 9.4, 1.9); b.bot('sweeper', 12.6, Y); b.put('crate', 12.6, Y + 0.6, { w: 0.9, h: 0.9 }); b.stamper(16.6, 4, Y, 'NO', { w: 1.9 }); b.eye(15.4, Y + 1.1, 17.9, Y + 1.1, 'NO'); }),
    dark7: DM(3, 'fluff', 14, {}, b => { b.lights(9.6, 3.2); const x = 15; box(b, 'dark', x - 2.2, 4.2, x + 2.2, 4.6); for (const e of [-2.05, 2.05]) b.glass(x + e - 0.08, 0, x + e + 0.08, 4.2); b.slab(x, 0, 3.2, 0.5); b.bot('mini', x - 0.8, 0.5); b.bot('mini', x + 0.8, 0.5); }),
    boing7: DM(3, 'fluff', 71, {}, b => { b.land('dark', [[11.4, 0], [11.4, 3.4], [15, 3.4], [15, 3.1], [11.8, 3.1], [11.8, 0.3], [15, 0.3], [15, 0]]); b.bot('mini', 13.8, 0.3); b.bot('mini', 12.7, 0.3); b.boing(18.4, 0.3, 158, 13, { w: 1.7 }); }),
    /* ---- the machines of five to nine ---- */
    suck8: DM(0, 'fluff', -11, {}, b => { b.tube([[8.6, 5.6], [8.6, 2.5], [12.4, 2.5]], { turn: 'F', reach: 1.9, r: 1.2, pull: 6.4 }); b.plunger(6.4, 1.2, 'F'); box(b, 'tin', 11.98, 0, 12.28, 3.7); box(b, 'tin', 11.98, 3.7, 16.4, 4); box(b, 'tin', 16.1, 0, 16.4, 3.7); for (const x of [13.5, 14.6]) b.bot('mini', x, 0); }),
    bath8: DM(1, 'scooter', 30, { tap: 0.75, sludge: 1, water: { x0: 10.4, x1: 17.6, y: 0.36, rate: 1.1 } }, b => { const D = 13.4; b.land('door', [[9.8, 0], [9.8, 2.8], [10.4, 2.8], [10.4, 1], [D - 1.15, 1], [D - 0.5, 0.35], [D + 0.5, 0.35], [D + 1.15, 1], [17.6, 1], [17.6, 2.8], [18.2, 2.8], [18.2, 0]]); b.tap(17.5, 3.7, 1, -1); b.drain(D, 0.35, 1.7); box(b, 'brick7', 15.9, 1.4, 17.6, 1.6); b.toaster(16.8, 1.6); for (const x of [11.2, 15.1]) { b.bot('mini', x, 1); b.soaks(); } }),
    gas8: DM(1, 'scooter', 15, { tap: 0.72, sludge: 1 }, b => { box(b, 'brick7', 11, 0, 11.35, 1.5); box(b, 'brick7', 14.4, 0, 14.75, 1.5); b.muck(11.35, 14.4, 0.95); b.land('brick7', [[11, 4.5], [11, 4.85], [15, 5.6], [15, 5.25]]); b.flame(14.4, 4.5, { R: 4, dmg: 17 }); box(b, 'brick7', 15.6, 2.8, 18, 3.1); b.chains(15.6, 18, 3.1); b.bot('mini', 16.2, 3.1); b.bot('sweeper', 17.3, 3.1); }),
    heap8: DM(1, 'fluff', 24, { sludge: 1 }, b => { b.land('sewer7', [[9.6, 0], [9.6, 3.4], [10.8, 3.4], [10.95, 3.44], [11.1, 3.36], [16.4, 0]]); b.dungball(10.1, 3.4); b.lay('deuce', 13.3, 2.03, -0.565); for (const x of [17.6, 18.7]) b.bot('mini', x, 0); }),
    tower8: DM(2, 'fluff fluff', 34, { gap: 3, shot2: shot(34) }, b => { b.bell(9, 5.6, 'A'); b.freefall(16.4, 0.94, 5, { bare: 1 }, t => { for (const x of [15.6, 16.4, 17.2]) b.bot('mini', x, t); }); }),
    gun8: DM(2, 'fluff fluff', 0, { gap: 2.6, shot2: shot(14) }, b => { b.land('plank7', [[17.4, 0], [17.4, 2.6], [23, 2.6], [23, 0]]); b.crash(17.7, 2.6, 4.8); box(b, 'plank7', 17.4, 4.8, 23, 5.2); box(b, 'plank7', 22.6, 2.6, 23, 4.8); b.lodge(17.6, 2.6, 22.6, 4.8); for (const [k, x] of [['mini', 19], ['sweeper', 20.3], ['mini', 21.5]]) b.bot(k, x, 2.6); b.bigshot(9.5, 3.4, { bags: [[2.6, 0.5]], aims: [-24, 3] }); }),
    whack8: DM(2, 'fluff fluff', 13, { gap: 2.2, shot2: shot(14), len: 4 }, b => { b.moles([12.6, 16.4], 1.7, ['x.', '.x']); }),
    door8: DM(3, 'fluff', 9, {}, b => { box(b, 'dark', 13.6, 3, 19.6, 3.3); box(b, 'dark', 19.3, 0, 19.6, 3); b.keeps(16.6, 0.1, 16.6, 2.9, 'A', [[16.6, 3.15], [13.8, 3.15], [13.8, 2.9]]); b.autodoor(13.8, 0, 3, 'A'); b.bot('mini', 16.6, 0); b.doorman(); }),
    copy8: DM(3, 'fluff', 3, {}, b => { const F = 1.6; box(b, 'dark', 9.7, 0, 12.2, F); b.copier(9.4, 12.4, F, 1.35, { v: 4 }); b.put('ball7', 10.9, F + 1.35); b.land('dark', [[12.4, 0], [12.4, F], [14.6, F - 0.12], [14.6, 0.5], [15.8, 0.5], [15.8, 1.5], [16.2, 1.5], [16.2, 0]]); b.bot('mini', 15.2, 0.5); }),
    box8: DM(3, 'fluff', 9.5, { tap: 3.4 }, b => { const Y = 1.8; box(b, 'dark', 9.2, Y - 0.3, 20, Y); box(b, 'dark', 13, Y + 1.7, 13.3, Y + 3.4); box(b, 'dark', 13, Y + 3.4, 20, Y + 3.7); box(b, 'dark', 19.7, Y, 20, Y + 3.4); b.mailhatch(13.15, Y, 1.7); for (const x of [15, 16.4]) { box(b, 'dark', x - 0.55, Y + 1.85, x + 0.55, Y + 2); b.bot('mini', x, Y + 2); } b.trojan(10.4, Y + 0.8, { route: [[19, Y + 0.8]] }); }),
    pong8: DM(3, 'fluff', 33, {}, b => { b.orifice(8.4, 6, { every: 2.2 }); b.bat(13, 6, 1); b.cup(13, 0.7, 'A'); b.stamper(17.4, 2.4, 0, 'A', { w: 2.8 }); b.bot('mini', 16.8, 0); b.bot('sweeper', 18, 0); })
  });
});
