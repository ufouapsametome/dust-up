/* Dust-Up, clockwork batch 3. Plans, refined after the trial throws.
   m7 The Lint Moon 8, Scrap Yard. The crane is a claw machine. Take the load across, sweeping the day shift off the catwalk, and drop it into the crusher. An early release carries the sideways speed of the trolley. Drop at home and the load goes in the scrap bin. SIGN: DAYS SINCE LAST DENT 0.
      Round 2: the trolley starts empty. Fetch the anvil from the other side and bring it HOME. Drop on the loading dock and that was the last anvil.
   p5 Planet Sock 4, Left Foot, Right Foot. Two socks, two alleys in opposite directions. One sends a ball down to the other, the other sends it back across the floor. A handful of glints can squeeze through too. Go low first and there's nothing there to bowl with. SIGN: PAIRS ONLY.
      Round 2: there is a glass vial in the chute. Clear it from below before the load jams it.
   a5 The Attic 2, Baggage Claim. A runaway carousel. Hang the case over an empty belt and the passengers travel without their luggage. Cut, buzz, watch it catch up with them. A glancing blow can do both jobs, or you can send the belt back for the case. NO RIDING. Round 2: the case is at their destination, so the passengers must travel first, then have the luggage dropped on them. Cutting first blocks the exit.
   a3 The Attic 4, Loose Change. A big coin wedged in a slot makes a bridge for a little one. Fill the hole, send a penny over it. A hop can ring both bells in reverse order before the little coin reaches the slot. Otherwise the little one goes straight down the drain. EXACT CHANGE ONLY. Round 2: the little coin has to go down the drain first, before a big one closes it forever and a second penny crosses.
   k8 The Kitchen Floor 8, Breakfast Row. A prize on every cereal box, and a customer standing underneath. Aim at a prize and it changes places. FREE WITH EVERY BOX.
      Round 2: one customer has moved. Get his prize across before the box goes, or it drops into an empty mug.
   r8 Sponge Reef 8, The Wreck. A wreck between a cannon and its target rises with the tide. NO FIRING BELOW DECKS.
      Round 2: two gun decks. At either tide one of the guns is pointing straight at the wreck. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const { PI } = Math;
  const CLOCK = {
    /* SCRAP YARD. MOVE sends the trolley to the opposite stop. DROP cuts the current. The two minis have taken their tea break right in the path of the load.
       The secret, both rounds: one bunny can do both jobs. Fluff at 82 with a hop at 1.4 comes nearly straight down the control tower, hits MOVE and bounces onto DROP just as the load pulls up at the end. In Round 2 first send the magnet to collect the anvil. */
    m7: {
      settle: 0, q: 'fluff fluff clod', tip: 'Handle the load with care', tough: .85, star: ['shots', 2], pom: [7000, 10000],
      hints: ['One knob moves the magnet. The other drops its load.', 'Carry the load across the catwalk. Keep an eye on the pit. Aim for the hole.', 'Hit MOVE, then DROP when the anvil is over the pit. Don’t blow it early.'],
      lines: [['across, then down', 'fluff:24', 'fluff:0'], ['drop it here: does not work', 'fluff:0', 'fluff:24', 'clod:0']],
      two: { q: 'fluff fluff fluff fluff', tip: 'Some foreplay required', tough: .85, star: ['shots', 3], pom: [7000, 10000],
        hints: ['The magnet has no load to drop yet. It happens to everybody.', 'Go fetch the anvil. The magnet picks it up by itself, the slut.', 'MOVE to the far end. MOVE back. DROP over the pit.'],
        lines: [['there and back again', 'fluff:24', 'fluff:24', 'fluff:0'], ['like last time: does not work', 'fluff:24', 'fluff:0', 'fluff:24', 'fluff:0']] },
      build(b, two) {
        const L = 12.4, R = 20, P = two ? L : R, Q = two ? R : L;
        b.gantry(L, R, 6.65, two);
        b.panel(9.75, 11, 0, 5.95, { c: ['#555c78', '#232038'], lines: .32 });
        b.prop('bulkhead', 10.77, 0, .42, 6);
        for (const [key, y] of [['MOVE', 4.38], ['DROP', 1.25]]) {
          b.plunger(9.81, y, key, { w: 1.06 }); b.aim(4);
          b.placard(key, 9.81, y + .6, 1.68, .7);
        }
        b.panel(P - 1.25, P + 1.25, .06, 3, { c: ['#454155', '#201d38'], lines: .35 });
        for (const e of [-1, 1]) b.prop('bulkhead', P + e * 1.34, 0, .44, 3.2);
        b.bot('max', P, 0, { hpk: 1.35 });
        b.prop('bulkhead', Q, 0, 2.4, two ? 4.05 : 1.08);
        b.placard(['DAYS SINCE', 'LAST LOAD   0'], 16.2, .05, 3.35, 2, { b: 1.25 });
        b.prop('bulkhead', 16.2, 4.46, 3.75, .32);
        b.bot('mini', 15.05, 4.78); b.put('teacup', 16.2, 4.78); b.bot('mini', 17.35, 4.78);
      }
    },
    /* LEFT FOOT, RIGHT FOOT. The blue tunnel comes out facing left, the orange one facing right. The slot leading to the pair is narrower than any bunny.
       Blue feeds an eight ball down the chute. Orange drives it home. Round 2 puts a vial in its place, with one more robot minding the upper lane. The first throw needs to go to the other sock.
       The secret: a glint fits. In Round 1 wait until Shimmer is up and split at the mouth of the orange sock. In Round 2 split her just before the orange tunnel. The first glints shatter the glass and the rest carry on through the slot. */
    p5: {
      settle: 0, q: 'fluff clod shimmer fluff', tip: 'Pairs only, like nuts', tough: .5, star: ['shots', 2], pom: [7000, 11000],
      tunnels: [{ a: [10.3, 1.18, PI], b: [13.1, .68, 0], hue: 0 }, { a: [10.3, 5.5, PI], b: [20, 3.94, PI], hue: 1 }],
      hints: ['The two socks come out at opposite ends of the alley.', 'Look where the ball finishes when you send it left.', 'Fluffer through the top sock. Once the ball has dropped, send Chode through the bottom one.'],
      lines: [['left foot, right foot', 'fluff:31', 'clod:-3:-:1:2.4'], ['glints through the slot', 'fluff:0', 'clod:0', 'shimmer:0:.61'], ['the same without splitting: does not work', 'fluff:0', 'clod:0', 'shimmer:0', 'fluff:0']],
      two: { q: 'shimmer fluff clod fluff', tip: 'Mind the glass. Somebody’s barefoot', tough: .5, star: ['shots', 3], pom: [4500, 8500],
        hints: ['Where will the ball end up?', 'The bottle is stuck in the chute. Get it out before the ball comes down.', 'Herpes through the lower sock, Fluffer through the top, then Chode through the lower one.'],
        lines: [['make room first', 'shimmer:0', 'fluff:31', 'clod:-3:-:1:2.4'], ['split before the tunnel, then clear the upper lane', 'shimmer:-5:.45', 'fluff:31'], ['top first and a rush at the bottle: does not work', 'shimmer:31', 'fluff:0', 'clod:0', 'fluff:0']] },
      build(b, two) {
        const W = (x, y, w, h) => b.prop('wall', x, y, w, h);
        b.panel(14.5, 18.68, .05, 5.22, { c: ['#494265', '#242343'], lines: .58, stripe: '#ffffff0c', sw: .2 });
        W(11.8, 0, .5, 5.53); b.aim(7, [-1.5, -1.58]); W(22.6, 0, .5, 5.53); b.aim(6, [-12.3, 2.74]); W(17.2, 5.22, 10.8, .32);
        W(19.24, 3.1, 6.42, .38); W(13.58, 1.42, 3.26, 1.2); b.float('wall', 14.88, 3.02, 1.15, -1.14, .24); W(16.24, .83, .42, 2.27);
        b.placard(['PAIRS ONLY', 'NO SINGLE NUTS'], 19.22, 1.34, 3.3, 1.25);
        b.put('pool', 16.64, 3.48, { heavy: .8, strong: 9, with: { n: 8, aim: 3 } });
        if (two) b.bot('mini', 18.28, 3.48); else b.put('teacup', 18.28, 3.48);
        if (two) { b.put('vial', 15.62, 0, { w: .54, h: 1.4, strong: 6.1 }); }
        b.bot('mini', 16.93, 0); b.bot('mini', 17.76, 0);
        if (!two) b.sock(15.7, 6.42);
      }
    },
    /* BAGGAGE CLAIM. Two belts, one buzzer. The passengers travel on the lower belt while their case catches up one floor above them. If they arrive too early, the next buzz sends their case along after them.
       In Round 1, Fluff at 47 degrees collects the sock, cuts the rope and hops back onto the buzzer herself if you tap at 1.7 seconds. It needs a very steady hand.
       Round 2: one passenger is riding upstairs. Buzz, and he travels all the way to the far wall and falls onto the others. Now the case hangs right over them. Drop it too early and it blocks their way. A low throw right after the buzzer and a hop just before the end of the upper belt also reach the rope in time. */
    a5: {
      settle: 0, tip: 'Passengers on the bottom, baggage on top', q: 'fluff fluff fluff', tough: .8, star: ['shots', 2], pom: [4000, 8000],
      hints: ['The red buzzer starts both belts. A buzzer gets everything going.', 'The passengers get their baggage at the far end, right in the face. Get the case onto the top belt before they leave.', 'Cut the rope with a high throw. Then aim low at the red buzzer.'],
      lines: [['load before departure', 'fluff:44', 'fluff:8'], ['send the belt back for the bag', 'fluff:8', 'fluff:44', 'fluff:8'], ['leave the bag behind: does not work', 'fluff:8', 'fluff:8:-:1:2', 'fluff:44:-:1:2']],
      two: { q: 'fluff fluff fluff', tough: .8, tip: 'Somebody ignored the sign. Somebody always rides', star: ['shots', 2], pom: [5500, 9500],
        hints: ['Check where the case will land.', 'Make the passengers come to the baggage. Everybody comes eventually.', 'Hit the buzzer. Wait until the belt stops, then cut the rope.'],
        lines: [['deliver the passengers', 'fluff:8', 'fluff:43:-:1:3'], ['a hop over the belt instead of waiting', 'fluff:8', 'fluff:32:.8'], ['load first like last time: does not work', 'fluff:44', 'fluff:8', 'fluff:8:-:1:2']] },
      build(b, two) {
        const H = 4.1, F = .55, W = 18.6, X = two ? 17.15 : 11.9, A = (...p) => b.hill('attic', p, null, { });
        b.panel(10, W, .1, H - .3, { c: ['#4a6370', '#252444'], lines: .46, bits: [['slate', 13.5, 2.55, ['ARRIVALS', 'UP YOURS   08', 'PERIOD    LATE'], 3.5, 1.65], ['shade', 16.9, H - .35, .34]] });
        b.belt(14.3, F, 8.6, 3.5);
        b.belt(12.85, H, 5.7, 3.2);
        A([9.6, 0], [9.6, H], [10, H], [10, 0]); A([W, 0], [W, H + .9], [W + .45, H + .9], [W + .45, 0]);
        /* The solid rack catches any cargo that drops from the attic train. Leave the back open so Fluff has room to get out. */
        A([9.6, 9.25], [9.6, 9.55], [W + 1.2, 9.55], [W + 1.2, 9.25]);
        b.panel(W, W + .45, H + .9, 9.25, { c: ['#77598a', '#594262'] });
        b.placard('NO RIDING BAREBACK', two ? 11.87 : 15.2, H, 2.45, 2.46, { b: .7 });
        b.prop('suitcase', 8.56, 0, 2.03, 1.35);
        b.prop('suitcase', 8.8, 1.35, 1.56, .51);
        if (two) b.bot('mini', 13.45, H, { hpk: .85 });
        b.push('buzzer', 8.95, 2.5, 0, 1.15, 1.15); b.aim(3);
        b.hang('trunk', X, 5.3, 9.25, { two: false, heavy: 2.7, strong: 9 }); b.aim(3, [0, 2.05]);
        b.bot('mini', 11.9, F, { hpk: 2.6 }); b.bot('sweeper', 13.6, F, { hpk: 2.4 });
        b.sock(10.4, 8.69);
      }
    },
    /* LOOSE CHANGE. A coin return with a slot too small for the big coin. The bell brackets match the shelves. The big coin sits on the lips of the slot, just low enough for the little one to climb its edge and roll down the other side.
       Round 1: top bell, bottom bell. The secret is to ring them the other way round with one bunny and a hop (Fluff at 8 degrees, tap at .5): the big coin drops straight down and beats the little one to the slot.
       Round 2: pay the toll collector before the big coin blocks the slot. Either small coin works. The one on the far left takes longer, so give it time. */
    a3: {
      settle: 0, tip: 'The bells match the shelves. Ring them', q: 'fluff fluff fluff', tough: .8, star: ['shots', 2], pom: [3000, 7000],
      hints: ['Each bell releases the coin on the shelf of its own color.', 'The big coin won’t fit through the slot. What happens if the little one shows up after it?', 'Ring the top bell first, then the bottom one.'],
      lines: [['fill the slot first', 'fluff:30', 'fluff:2'], ['lose the little coin: does not work', 'fluff:2', 'fluff:30:-:1:2', 'fluff:2']],
      two: { q: 'fluff fluff fluff fluff', tough: .8, tip: 'There’s a toll collector now. He takes tips', star: ['shots', 3], pom: [4500, 8500],
        hints: ['Somebody is waiting under the slot with his mouth open.', 'He needs a small one first, before the big one gets there. Save the other small one for later.', 'Ring the bottom bell. Once the coin falls through, ring the top bell, then the middle one.'],
        lines: [['pay the toll, then fill the slot', 'fluff:-1', 'fluff:34:-:1:1.8', 'fluff:16'], ['the other small coin first', 'fluff:16', 'fluff:34:-:1:2.5', 'fluff:-1'], ['the big one first: does not work', 'fluff:34', 'fluff:-1', 'fluff:16', 'fluff:34']] },
      build(b, two) {
        const A = (...p) => b.hill('attic', p, null, {}), L = 10.6, R = 21.1, X = 15.7, M = 4.48, u = 1.08, v = .52;
        b.panel(L, R, 0, 8.6, { c: ['#386059', '#274036'], lines: .69, bits: [['slate', 12.65, 2.5, ['EXACT', 'CHANGE ONLY'], 3.1, 1.6], ['shade', 19.25, 8.4, .65], ['label', 19.12, 5.76, ['SPERM BANK', '& LOAN'], 2.56, 1.31], ['plate', 18.48, 1.35, 'NO REFUNDS, NO KISSING', .38, '#ffe2a8', 2.75]] });
        A([L, 0], [L, 8.7], [R, 8.7], [R, 0], [R - .3, 0], [R - .3, 8.4], [L + .3, 8.4], [L + .3, 0]);
        A([L + .3, 5.58], [X - u, M], [X - u, 2.75], [X - v, 2.75], [X - v, 2.4], [X - u - .3, 2.4], [X - u - .3, 3.9], [L + .3, 5.25]);
        A([X + v, 2.4], [X + v, 2.75], [X + u, 3.02], [X + u, 3.78], [R - .3, 2.65], [R - .3, 2.3], [X + u + .3, 3.22], [X + u + .3, 2.4]);
        b.hatch(X, 6.3, 2.12, 'A'); b.put('coin', X, 6.3, { w: 1.75, h: 1.75, heavy: 1.9, strong: 9, seed: 2 });
        const small = (x, key) => { b.hatch(x, 6.3, 1.3, key); b.put('coin', x, 6.3, { w: .75, h: .75, heavy: 2.3, strong: 9, seed: 7 }); };
        small(13.23, 'B'); if (two) small(11.78, 'C');
        const bell = (key, y) => {
          b.latch(L - .575, y + .85, 1.15, .19, key);
          b.bell(L - .82, y, key, 1.1); b.aim(5, [0, -.24]);
        };
        bell('A', two ? 5.85 : 5.18); bell('B', two ? 1.78 : 2.12); if (two) bell('C', 3.8);
        b.bot('mini', 18.4, 3.36, { a: -.274 }); b.bot('mini', 19.85, 2.96, { a: -.274 });
        if (two) b.bot('mini', X, 0);
      }
    },
    /* BREAKFAST ROW. The cardboard is thin. A low throw through three boxes drops the prizes down three chutes. Hit the first prize instead and two prizes go down the same chute.
       Round 1: Fluff over the top for the waiter, then Clod through the boxes. Or Fluff low, Clod for the waiter and Fluff to finish. A secret breakfast in reverse: Fluff at 38 gets the sock and Clod at 65 comes off the waiter, rolls back through all three boxes and serves the customers from right to left.
       Round 2: the last customer has moved to the end of the counter. The small prize fits the new chute and no bunny does. Knock it across first. Or give Fluff a short pull so she only gets the first two boxes, and use Clod for the small prize. A freak single at fluff:59:.8 hits the prize on the way back and leaves the tall box standing. */
    k8: {
      settle: 0, q: 'fluff clod fluff', tough: 1, star: ['multi', 3], pom: [10500, 14500], tip: 'A prize in every box',
      hints: ['Who is waiting underneath each prize with his tongue out?', 'Hit a prize and it might land in the next booth. Let it drop straight down.', 'Fluffer high over the boxes for the waiter on the tins. Chode through the middle of the boxes.'],
      lines: [['waiter, then breakfast', 'fluff:67', 'clod:17'], ['two booths, waiter, last booth', 'fluff:17', 'clod:62.5', 'fluff:17'], ['at the prizes: does not work', 'fluff:29', 'clod:27', 'fluff:67']],
      two: {
        q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [8000, 12000], tip: 'Somebody switched positions',
        hints: ['There is only a mug under the tall box.', 'The small prize is the only thing that fits down the far chute. Size matters.', 'Fluffer at the prize on the tall box. Then Chode through the two short boxes.'],
        lines: [['move one prize, then serve', 'fluff:36', 'clod:17'], ['short pull for two, then the small prize', 'fluff:31:-:.7', 'clod:37'], ['straight through all the boxes: does not work', 'fluff:17', 'clod:17', 'fluff:36']]
      },
      build(b, two) {
        const H = 2.65, X = [11.3, 13.85, 16.4], C = (...p) => b.hill('cream', p, null, {});
        b.panel(9.98, 17.65, .1, H - .2, { c: ['#ffe3a4', '#ffb47e'], lines: .45, stripe: 'rgba(226,86,66,.15)', sw: .18 });
        b.placard(['A PRIZE IN', 'EVERY BOX'], 8.2, 0, 2.2, 2.2, { b: 1 });
        X.forEach((x, i) => {
          const special = two && i === 2, h = special ? 3.8 : 2.1;
          C([x - 1.175, 0], [x - 1.175, H], [x - .6, H], [x - .6, H - .4], [x - 1.1, H - 1], [x - 1.1, 0]);
          C([x + 1.275, 0], [x + 1.275, H], [x + .6, H], [x + .6, H - .4], [x + 1.1, H - 1], [x + 1.1, 0]);
          b.put('cereal', x, H, { w: 1.48, h, heavy: .7, strong: .07, seed: 21 + i, with: { aim: 2 } });
          b.put('pea', x, H + h, special ? { w: .74, h: .74, heavy: 2.8, with: { aim: 3 } } : { w: 1, h: 1, heavy: 1.6 });
          if (!special) { b.bot('sweeper', x, 0); b.put('teacup', x + .83, 0); }
        });
        if (!two) {
          b.prop('cookie', 19.2, 0, 2.7, 2.15); b.prop('cookie', 19.2, 2.15, 2.55, 1.9); b.bot('sweeper', 19.2, 4.05);
          b.sock(13, 7.5);
        } else {
          b.panel(18, 21.1, 0, 4.6, { c: ['#ffba77', '#d7905a'], lines: .5, bits: [['slate', 19.55, 1.85, ['NO', 'SPITTING'], 1.9, 1.15]] });
          C([17.68, 0], [17.68, 4.65], [18.15, 4.65], [19.14, 3.45], [19.14, 2.8], [18.15, 2.8], [18.15, 0]);
          b.bot('sweeper', 19.55, 0);
          C([20.9, 0], [20.9, 2.8], [19.96, 2.8], [19.96, 3.45], [20.9, 4.65], [20.9, 8.1], [17.1, 8.1], [17.1, 8.5], [21.3, 8.5], [21.3, 0]);
          b.put('mug', 16.4, 0);
        }
      }
    },
    /* THE WRECK. The wreck is stuck fast in the channel, but floats with the tide. A cannonball fired too soon runs straight into her. The cannon reloads, so a false start is recoverable.
       Round 1: tap, then cannon. The long way round is shorter: Fluff at 80 with a hop at .8 catches the tap on the way down, takes a bounce and fires the gun herself.
       Round 2: the upper crew is in the clear at low tide only. Upper cannon, tap, lower cannon. If you started with the tap, fire the lower cannon and drain the pool again. For two throws: catch the edge of the upper platform at 12 degrees, or at 16 and hop at .62, and the same bunny comes back through the tap just before the upper gun goes off. */
    r8: {
      q: 'fluff fluff fluff', tough: .6, star: ['shots', 2], pom: [9000, 13000], tip: 'Wait till she’s wet', water: { y: .6, then: 3.2, rate: 2.15, x0: 10.95, lip: .53 },
      hints: ['Where does the cannonball finish?', 'Even a wreck can float. Look at your uncle.', 'Hit the tap. When the wreck floats, hit the cannon.'],
      lines: [['tap, then cannon', 'fluff:35', 'fluff:1'], ['a false start, then fire again', 'fluff:1', 'fluff:35', 'fluff:1'], ['fire away: does not work', 'fluff:1', 'fluff:1', 'fluff:1']],
      two: {
        q: 'fluff fluff fluff fluff', tough: .6, star: ['shots', 3], pom: [18000, 22000], tip: 'Two guns, both loaded', water: { y: .6, then: 3.2, rate: 2.15, x0: 10.95, lip: .53 },
        hints: ['One crew is always safe behind the wreck.', 'The upper gun has a clear shot only at low tide.', 'Upper cannon, then the tap, then the lower cannon.'],
        lines: [['top, tap, bottom', 'fluff:15', 'fluff:35', 'fluff:1'], ['two tides', 'fluff:35', 'fluff:1', 'fluff:35', 'fluff:15'], ['tap, bottom, top: does not work', 'fluff:35', 'fluff:1', 'fluff:15', 'fluff:15']]
      },
      build(b, two) {
        const R = (...p) => b.hill('reef', p, null, {});
        b.panel(9.05, 10.91, .05, two ? 3.95 : 2.06, { c: ['#ad7456', '#6a393a'], lines: .44 });
        b.panel(16.22, 22.2, .05, two ? 3.8 : 1.65, { c: ['#225264', '#164155'], lines: .7 });
        b.push('faucet', 8.4, 5.8, 0, 1.15, 1.15);
        /* A guard behind each gun keeps the bunny out of the path of the cannonball. */
        b.float('wire', 10.42, 1.38, 1.45, 1.571, .16); if (two) b.float('wire', 10.42, 3.4, 1.45, 1.571, .16);
        b.prop('pier', 9.8, 0, 1.9, .66); b.gun(9.8, .66, -5, { v: 25 });
        b.put('hull', 13.5, 0, { w: 4.4, h: 1.6, heavy: 3.1, strong: 15 }); b.groove(b.last(), -4, 4);
        R([16.2, 1.42], [16.2, 2.2], [22.5, 2.2], [22.5, 0], [21.95, 0], [21.95, 1.42]);
        for (const x of [17.1, 18.6, 20.1]) b.bot('diver', x, 0);
        if (two) {
          b.prop('pier', 9.8, 2.4, 1.9, .3); b.gun(9.8, 2.7, -3, { v: 25 });
          R([16.2, 3.65], [16.2, 4.1], [22.5, 4.1], [22.5, 2.2], [21.95, 2.2], [21.95, 3.65]);
          for (const x of [17.1, 18.6, 20.1]) b.bot('diver', x, 2.2);
        }
        b.placard(['NO SHOOTING', 'BELOW THE BELT'], 19, two ? 4.1 : 2.2, 3, 1.6, { b: 1.15 });
      }
    }
  };
  Levels.batch(11, CLOCK);
  return Levels;
});
