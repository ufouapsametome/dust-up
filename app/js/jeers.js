/* Dust-Up 10.16: what stands on the losing card where a hint used to be printed. Hints are for whoever asks now (Hint, in main.js), and the owner wanted one of two things in that spot, "randomly be one or the other": a robot who is still standing and gloats, or a one-star review of what just happened.
   ANY      what any robot may say
   BY       what only this one would say, because of what he is or what is written on him
   REVIEWS  [what it says, who wrote it]
   ABOUT    reviews of the bunny who was thrown last
   {b} is her name, {n} how often this level has been lost by now. A line with {n} in it waits until the third time.
   No line gives anything away about the level, or it would be a hint nobody asked for. At most 62 letters, 34 for who wrote it: node tools/t_hints.js counts, and sees to it that every robot has at least two lines of his own.
   Nothing comes twice before everything else has been up: save.said has what is left of each pile. */
(() => {
  'use strict';
  const ANY = ['Did you finish? I couldn’t tell.', 'Was that it?', 'Take your time. I’ve got all night.', 'It happens to everybody. Mostly to you.', 'My mother throws harder, and she’s a toaster.', 'I didn’t feel a thing.', 'I’m embarrassed for both of us.', 'Should I stand closer?', 'That tickled.', 'I’ve had rougher nights with a feather duster.', 'Same time tomorrow?', 'I wasn’t even dodging.', 'Whose side were those bunnies on?', '{b} flew by. We waved.', '{b} says hi. From the floor.', 'Thanks for the breeze.', 'Let me know when you start.', 'You throw like you’re wearing oven mitts.', 'Somebody call {b} a cab.', 'We got that on video.', 'Performance issues? They make a pill for that.', 'You came, you saw, you missed.', 'Hurry up. I’ve got floors to lick.', 'You had me worried for a second. Not that one.', 'I’m a household appliance, and you lost to me.', 'Don’t cry. You’ll rust.', 'I put my good brushes on for this.', 'You pulled all the way back for that?', 'All that pulling, and nothing came of it.', 'You let go too early. Happens a lot, huh?', 'Nice release. Wrong direction.', 'I’ve seen more action in a broom closet.', 'Do it again, but sober.', 'Ooh, so close. To the wall.', 'Was {b} supposed to do something?', 'I’ll be here when you grow a pair.',
    '{n} losses. I’d count on my fingers if I had any.', 'Number {n}. You must really like me.', 'Back again? People will talk. That’s {n}.'];
  const BY = {
    mini: ['Little prick, big win.', 'I’m the easy one, you know.', 'It’s not the size. It’s the not dying.', 'Beaten by the small one. Tell your friends.', 'They call me a little prick. So who’s sore now?', 'I weigh two pounds. Explain yourself.', 'I’m basically a hat with wheels.', 'There are thousands of me. You lost to this one.', 'I cost $39, refurbished.', 'Small, but I last.', 'I’m only the warm-up act.', 'I was hiding in plain sight. I’m orange.', 'I just came along to watch.', 'I’m knee-high to a footstool, and you missed.', 'Short guys try harder. You should try harder.', 'I didn’t even have a plan.'],
    sweeper: ['Who’s the sucker now?', 'I suck for a living. What’s your excuse?', 'You missed a spot. It was me.', 'I’ve picked up worse than {b}. Not much worse.', 'I eat dust. You bit it.', 'Flat on my belly and still on top.', 'I found your dignity. It was under the fridge.', 'One setting. That’s all it took.', 'I do my best work lying down.', 'Nice try. I’ll just clean that up.', 'I bump into furniture all day, and I still won.', 'My bag’s full, and I still whipped you.', 'Somebody had to suck today. Thanks for stepping in.', 'I was charging the whole time.', 'I’m three inches tall. Work on that.', 'Mind if I finish the crumbs?'],
    max: ['I’m the size of a couch, and you missed.', 'Bring a bigger bunny.', 'Was that a bunny or a sneeze?', 'Do that again. The other side itches.', 'You scratched my paint. I’m sending a bill.', 'I’m not fat. I’m load-bearing.', 'I felt a breeze. Was that you?', 'I’ve been dented by doorknobs that worked harder.', 'Big bastard. It says so on the box.', 'You’re going to need a bigger everything.', 'I parked here in March. Nobody’s moved me yet.', 'I ate the last guy who tried that. Mostly lint.'],
    fan: ['You blew it. I should know.', 'You throw, I return. It’s called tennis.', 'I’d give you a hand, but all I’ve got is blades.'],
    hover: ['I never touch the floor. You two have met.', 'I float. You flop.', 'The view’s great up here. I can see you losing.', 'Look up. Higher. Never mind.'],
    scrap: ['I’m not a robot. You lost to a pile of trash.', 'Nobody gets into this belt. Nobody.', 'It’s tinfoil. You lost to tinfoil.', 'Half of me is a bucket. The better half.'],
    bigvac: ['In space, nobody can hear you miss.', 'I’ve swallowed moons. You were a crumb.', 'I suck on a cosmic scale. You just suck.'],
    upright: ['Still up.', 'Four hours now. Should I call somebody?', 'Nothing you threw made me go down.', 'Stiff competition, huh?'],
    wetvac: ['I’ll swallow anything. Even that.', 'Wet or dry, I’d have beaten you.', 'I guzzle. You fizzle.'],
    diver: ['I go down for hours. You were done in seconds.', 'Deep down, you knew this would happen.', 'I’ve got a slow leak, and you still couldn’t sink me.'],
    mower: ['I’ve cut through bushes tougher than {b}.', 'I only do bushes, but for you I made time.', 'Beaten by a lawn mower. Put that on your headstone.'],
    octo: ['Six hoses, and I only needed one.', 'I can take six at once. You sent them one by one.', 'That went down easy.'],
    promo: ['But wait, there’s more! You lose again!', 'Lose now, and we’ll throw in a second loss free!', 'Results not typical. Yours are.'],
    rideon: ['I shaved it close. You didn’t come close.', 'Not a hair out of place.', 'I’ve trimmed scarier things than you.'],
    icer: ['Blue balls again? That’s all I serve.', 'I like it cold. That was ice cold.', 'Chill. You’ll get it up one day.'],
    sudsy: ['Nutsack one, you nothing.', 'Busted? Not these.', 'I just hung there, and it worked.'],
    wedge: ['Is it in yet?', 'I’m all the right angles. You’re all the wrong ones.', 'I gave you a wedgie, and I don’t even have hands.'],
    scoop: ['Nobody touches the junk.', 'Hit me below the belt. I am the belt.', 'I’ve been kicked harder by accident.'],
    saucer: ['We came in peace. You left in pieces.', 'We’ve studied your kind. Mostly from behind.', 'Forty planets, and you’re the worst shot on any.'],
    claw: ['I was promised balls.', 'Come back when you’ve got something to squeeze.'],
    head7: ['You’re fired.', 'It says Kick Me, and you still missed.', 'I’m putting this in your file.'],
    plumb7: ['You saw the crack and choked.', 'That’ll be $240, plus parts.'],
    ring7: ['Worst act I ever booked.', 'Ladies and gentlemen, nothing happened!'],
    post7: ['Return to sender.', 'Insufficient postage. Insufficient everything.'],
    swarm: ['It’s a circle jerk. You’re just the jerk.', 'We saw that from every side.', 'We’re live, by the way. Say hi.'],
    plowboy: ['I’ve seen red, and I’ve seen bunnies. I’ve seen better.', 'I plowed ahead. You plowed into a wall.', 'I’d say giddyup, but you’re done.'],
    wife: ['I’ve had three husbands. They all threw better.', 'I’ve had more work done than you just did.', 'Nobody touches me, sweetie. Ask anybody.'],
    patdown: ['I searched you all over. No talent.', 'Anything to declare? Besides defeat?', 'Step aside, please. You’re holding up the line.'],
    drilldo: ['I’m still going. You’re done already?', 'I go deep. You went wide.', 'New batteries. Sorry.'],
    clench: ['I’ve held it in for years. You lasted a minute.', 'No comment. I can’t risk opening anything.'],
    matron: ['This won’t hurt a bit. Oh. Did it?', 'Turn your head and cough. Now go home.', 'I’ve seen bedpans emptied with better aim.'],
    sarge: ['That was premature, soldier.', 'Drop and give me twenty. Bunnies, not push-ups.', 'My grandmother discharged better than that.'],
    flasher: ['I showed you everything, and you still missed.', 'Most people scream. You just lost.', 'Somebody got exposed tonight, and it wasn’t me.'],
    thighs: ['I’ve crushed melons with more fight in them.', 'Two thighs, no mercy.', 'Leg day’s over, and so are you.'],
    humper: ['I’ll hump anything. Not that throw, though.', 'One of us got some tonight.', 'Don’t mind me. I’m nearly done here.'],
    skid: ['You’ve been wiped.', 'I leave a mark. You didn’t.'],
    bouncer: ['Not on the list.', 'It says Not Tonight. Which part lost you?', 'No sneakers, no bunnies, no second chances.'],
    pile: ['Deeper, it says. You hardly broke the surface.', 'I pound all day. You were done in a minute.'],
    pigeon66: ['I’m telling everybody.', 'I’ve shit on cars that put up more of a fight.', 'I saw it all, and I’m going to sing.'],
    suit66: ['Per my last email, you lose.', 'We’ve given your bonus to me.', 'Let’s circle back when you’re better.'],
    fat66: ['You can’t flush me. Better people have tried.', 'I’m all grease, and you’re the one who slipped.'],
    juggle66: ['I had your balls in the air the whole time.', 'Tough crowd. Terrible throw.'],
    loon66: ['I’m full of hot air, and I still won.', 'Pop quiz: who’s still up?'],
    balls66: ['The Great Ballsini takes a bow. You may clap.', 'Great balls. Mine, I mean.'],
    tidy66: ['I’ve put everything back the way it was.', 'I’ll need that loss in writing. In triplicate.'],
    pack66: ['Nobody handled my package tonight.', 'Do not open until you’ve practiced.'],
    neigh66: ['Keep the crying down. It’s after ten.', 'Some of us are trying to win over here.'],
    pooper66: ['I’ve scooped up tougher shit than you.', 'Somebody left a real mess here. It was you.'],
    blow66: ['Did I ever tell you about the time I beat you?', 'I could’ve done that with one lung.'],
    randy: ['Baby, you were never going to score tonight.', 'I’ve been turned down harder than that.', 'The night’s young. You’re finished.'],
    candy: ['Not tonight, sugar.', 'Oh, honey. Was that it?', 'You didn’t even buy me a drink.'],
    rod: ['Rod. As in still standing.', 'Captain’s orders: go home.'],
    fanny: ['Hands off Fanny.', 'Kiss the ring, sweetheart. You lost.'],
    blocker: ['Nope.', 'It’s on the sign.', 'Nobody’s getting anything tonight.'],
    blower: ['Suck and blow. You’ve got the first half down.', 'I’ve cleared driveways that took longer.'],
  };
  const REVIEWS = [
    ['Finished early. Nobody was satisfied.', 'A robot in the front row'], ['I faked it.', 'The robot who fell over'], ['Too much wrist.', 'The launcher'], ['All pull, no follow-through.', 'The launcher'], ['One star, for the ears.', 'Somebody who likes ears'], ['Wrong hole. Twice.', 'A concerned bystander'],
    ['The bunnies were lovely. Whoever threw them needs help.', 'Verified robot'], ['Promised destruction. Got a draft.', 'Third robot from the left'], ['Aimed at the robot. Hit the county.', 'Local news'], ['Left a stain, no damage.', 'The wall'], ['I’d give zero stars, but it won’t let me.', 'Everybody'], ['Not as pictured.', 'A disappointed robot'],
    ['Over before I got my coat off.', 'Denise from accounting'], ['Lots of moaning, no banging.', 'The neighbors upstairs'], ['Great views on the way to the floor.', '{b}'], ['Bed was comfortable. Wait, wrong app.', 'Gary'], ['Kept yelling ‘almost.’ It was not almost.', 'The roommate'], ['Short, sloppy, and some of it got in my eye.', 'Name withheld'],
    ['Couldn’t hit the broad side of me.', 'A barn'], ['Arrived cold, in pieces, and at the wrong address.', 'The mail room'], ['If that was foreplay, I want my money back.', 'Name withheld'], ['Bounced twice, rolled over, and fell asleep.', '{b}’s ex'], ['Fast service. That was the problem.', 'Table four'], ['I’d recommend it to my enemies.', 'A repeat customer'],
    ['Tastes like carpet.', '{b}'], ['No warning, no rhythm, no result.', 'The launcher'], ['I’ve had oil changes with more chemistry.', 'An older robot'], ['I laughed, I cried, I never got hit.', 'A theater critic'], ['Asked for the manager. It was the same person.', 'Verified robot'], ['Nice packaging. Inside: disappointment.', 'A repeat customer'],
    ['It got up, wobbled, and lay back down.', 'A urologist'], ['I thought that was the warm-up.', 'Verified robot'], ['Even I didn’t move.', 'The dust'], ['Very quiet. I finished my crossword.', 'A robot on his break'], ['Parking was easy. That’s all I’ve got.', 'Denise from accounting'], ['Nobody asked me if I was ready.', '{b}'],
    ['I’ve been hit harder by a coupon.', 'The mailbox'], ['Heard a thud, felt nothing. Like my second marriage.', 'Name withheld'], ['I wore my good bolts for this.', 'A disappointed robot'], ['My emotional support bunny gave none.', 'Gary'], ['The intermission was the best part.', 'A theater critic'], ['Needs practice, a nap, and another hobby.', 'A therapist'],
    ['Looked me in the eye and hit the lamp.', 'The lamp'], ['We came for the explosion. There was a soft thump.', 'Two men in lawn chairs'], ['Would not get launched by again.', '{b}'], ['Pulled on it for ten minutes. Nothing happened.', 'The launcher'], ['Before and after are the same picture.', 'Verified robot'], ['Came for the hairy balls. Left with none.', 'You, probably'],
    ['It’s not the length. It’s the aim.', 'A tape measure'], ['They told me to brace myself. For what?', 'The robot at the back'], ['They said it’d be over quickly. It was.', 'Name withheld'], ['Nothing fell on me. I feel left out.', 'The robot at the back'], ['Loved the part where {b} hit nothing.', 'A fan'], ['{b} did all the work. There was no work.', 'The union'],
    ['Held me for a second. Then I hit the floor.', '{b}'], ['I’ve cleaned up after better parties.', 'The mop'], ['Came highly recommended. Came, anyway.', 'Name withheld'], ['Two thumbs down. I had them installed for this.', 'Verified robot'],
    ['{n} tries, and nobody up here is sweating.', 'Management'], ['Seen it {n} times. Still don’t get the plot.', 'A theater critic'], ['That’s {n}. I’ve started a spreadsheet.', 'The clerk']];
  const ABOUT = {
    fluff: [['She humped the floor. I was right there.', 'A jealous robot'], ['Lots of energy. No idea where to put it.', 'Verified robot']], clod: [['Ordered the large. Got Chode.', 'A hungry robot'], ['Short, thick, and nowhere near me.', 'Name withheld']], achoo: [['He blew twice. Neither one was for me.', 'Somebody downwind']], zip: [['Shocking. Not in a good way.', 'The fuse box']],
    shimmer: [['It’s been a week, and I’m still finding glitter.', 'The carpet']], tacky: [['Clingy.', 'The wall']], pocket: [['You get out of it what you put in. I got nothing.', 'Name withheld']], squelch: [['Left a puddle and no phone number.', 'The floor']], rerun: [['Came twice. Missed twice.', 'Verified robot']], turnip: [['Got it up in the wrong place.', 'The rug']],
    polly: [['Very attractive. Not my type of metal.', 'A spoon']], quickie: [['I blinked. I’m told that was all of it.', 'Verified robot']], rebound: [['Talked about her ex the whole way.', 'The wall']], snacky: [['Ate everything and brought nothing.', 'The host']], scooter: [['Took a dump in my yard and left.', 'The neighbor']], merkin: [['Covers a lot. Not for this.', 'A bald spot']] };

  /* whoever sticks out of the picture on the card: [how big, sideways, down], in parts of the picture. Everybody else stands in the middle and fills it */
  const POSE = { mini: [.8, 0, .12], scrap: [.9, 0, .07], diver: [.78, 0, .11], mower: [.84, -.03, .1], claw: [.72, .14, 0], ring7: [.84, .1, 0], sarge: [.84, .08, .04], wife: [.94, 0, .04], pigeon66: [.92, 0, .04], randy: [.94, 0, .04], candy: [.8, 0, .13], rod: [.78, 0, .14], fanny: [.72, 0, .17] };

  const fill = (t, o) => t.replace(/\{b\}/g, o.b).replace(/\{n\}/g, o.n), fits = o => q => o.n > 2 || !/\{n\}/.test([].concat(q).join(' '));
  /* the next one from a pile that was shuffled once. When it is empty it is shuffled again, and what was up last does not come first. A pile is kept as numbers, and a number that is no longer there is thrown out */
  function next(save, name, list, o) {
    const S = save.said || (save.said = {}), ok = fits(o); let P = (S[name] || []).filter(i => i < list.length), j = P.findIndex(i => ok(list[i]));
    if (j < 0) { const last = S[name + '0'], A = list.map((_, i) => i); for (let i = A.length - 1; i > 0; i--) { const q = Math.floor(Math.random() * (i + 1)); [A[i], A[q]] = [A[q], A[i]]; } if (A.length > 1 && A[0] === last) A.push(A.shift()); P = A; j = P.findIndex(i => ok(list[i])); }
    const i = P.splice(Math.max(0, j), 1)[0]; S[name] = P; S[name + '0'] = i; return list[i];
  }
  /* o: save, up: the kinds of robots who are left, k and b: the bunny thrown last and her name, n: how often this level has been lost. Comes back with a robot and his line, or with a review. Somebody rare goes first: there is a little prick in nearly every level, and they would be all anybody ever hears */
  function say(o) {
    const q = { b: o.b || 'The bunny', n: o.n || 1 }, up = [...new Set(o.up || [])].filter(k => BY[k]), rare = up.filter(k => !['mini', 'sweeper', 'max'].includes(k)), R = Math.random;
    if (up.length && R() < .5) { const L = rare.length && R() < .7 ? rare : up, k = L[Math.floor(R() * L.length)]; return { k, t: fill(R() < .6 ? next(o.save, k, BY[k], q) : next(o.save, 'any', ANY, q), q) }; }
    const A = ABOUT[o.k], r = A && R() < .2 ? next(o.save, 'of ' + o.k, A, q) : next(o.save, 'stars', REVIEWS, q); return { t: fill(r[0], q), by: fill(r[1], q) };
  }
  window.Jeers = { ANY, BY, REVIEWS, ABOUT, POSE, say };
})();
