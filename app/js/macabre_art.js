/* Dust-Up 8.5: painted pictures for the cutaway gags. Until 8.4 every panel was drawn in code (macabre_stories.js). A panel that is listed here shows a painted picture in its place:
   a file in app/img/gags, filling the screen, with the camera moving slowly over it. Captions, speech balloons and bangs stay text, laid over it by the game, so the pictures themselves carry no words.
   A panel that is not listed, or whose picture has not loaded, is drawn the old way. So the art can arrive gag by gag.

     MacabrePainted.mac_01 = {
       2: { src: 'img/gags/mac_01_c.avif',              the panel's number, counted from 0, and its picture (16:9, about 1920 by 1080)
            from: [.5, .45, 1], to: [.62, .4, 1.5],      where the camera starts and ends: the middle of what it sees (0 to 1 across, 0 to 1 down the picture) and how close (1 shows as much as fits, 2 is twice as close). Without "to" it creeps in a little
            say: [['WHO’S GONNA PAY?!', .3, .2, .34, .46]],      balloons: the words, where the balloon sits, and where its tail points (the speaker's mouth), all as places in the picture
            bang: ['POW!', .7, .3, 1],                   the word in the burst, where, and how big
            rain: true, lines: true }                    the style's own rain or speed lines over it
     };
   Two panels may use the same picture with different camera moves: a wide view, then a close-up of one face.
   Phones are wider than 16:9, so a little of the top and bottom is cut off. Until 9.5 the caption's box covered the bottom fifth of the screen as well, which is why whatever matters is in the upper middle of these pictures; 9.6, below, did away with the box.

   Since 9.2 also, for a picture that moves:
     film: ['mac_40_02', 120, 24]                     a video, js/film/mac_40_02.js, of 120 drawings, 24 a second: the bike slide of gag 40. It stops on the last one, and src is that one, for a phone that can't play it (10.0; tools/slim/film.py)
     cast: { foot: 'img/gags/….avif' }, act: (t, put) => { … }      a paper theater (gag 38): src is the empty stage, cast are the cut-out pieces, and act places them twelve times a second. What put takes: theater in macabre_player.js
     hits: [[2.66, 'splat', 26], …]                   noises and jolts in the middle of a scene: when, which noise, how hard
     A balloon can have a sixth number, until when it shows, and a seventh, from when. A bang can have a fifth, when it comes, and a sixth, for how long.
     9.6: those seconds are the ones of 9.5. The panels last longer now, and the player stretches these times by as much as the panel is longer than it was (long in macabre_player.js), except in a film or a paper theater.

   9.6 also: floor. Most pictures are taller than 16:9 because a plain strip was added under the painting, for the camera to sink onto while the caption box covered it. The box is gone, so the camera now stops at the foot of the painting:
     a picture taller than 16:9 is taken to be 16:9 with such a strip, unless it says floor: 1 (painted that tall) or floor: .865 (that share of its height is painting). Four pictures say so.
     The caption of each gag is lettered and placed by macabre_type.js; no picture has to leave room for a box any more.

   All 60 gags are in. The eleven telenovelas (50 to 60, at the end of this file) came in 9.5, each complete with its pictures. Of the first 49: 14 since 9.1 (1, 2, 3, 5, 8, 9, 12, 17, 21, 22, 23, 34, 44, 49), nine since 9.2 (6, 13, 18, 24, 27, 28, 35, 38, 41) and the last 26 since 9.4. The only panels without a picture are the four that are told in the level itself (1 and 2 of gag 1, the first of 2 and of 4). The old drawings are still in macabre_stories.js, but nobody sees them any more, unless a file is broken.
   Many pictures are taller than 16:9, with a strip at the bottom that the caption's box covered until 9.5: the camera moves were set for that, and since 9.6 the camera stops short of it (floor, above). While a picture is still on its way the one before it stays on the screen. */
window.MacabrePainted = {};
window.MacabrePainted.mac_01 = {
  2: { src: 'img/gags/mac_01_03.avif', from: [.5, .45, 1], to: [.56, .43, 1.1], say: [['WHO’S GONNA PAY THE DRYER SHEET MORTGAGE?!', .43, .2, .615, .47]] },
  3: { src: 'img/gags/mac_01_04.avif', from: [.5, .44, 1], to: [.48, .5, 1.12], say: [['Mommy, is Daddy coming home for Taco Tuesday?', .72, .19, .52, .5]] },
  4: { src: 'img/gags/mac_01_05.avif', from: [.5, .52, 1], to: [.46, .4, 1.1], say: [['Barnaby loved three things: Jesus, lint, and enthusiastic rimjobs. Amen.', .7, .25, .47, .43]] },
  5: { src: 'img/gags/mac_01_06.avif', from: [.5, .42, 1], to: [.5, .57, 1], say: [['I’m devastated, obviously, but these deviled eggs slap.', .77, .28, .5, .63]] },
  6: { src: 'img/gags/mac_01_07.avif', from: [.5, .41, 1], to: [.55, .43, 1.08], say: [['Sooo... you’re technically single now, right? Wanna see my lint roller?', .885, .165, .755, .53]] },
  7: { src: 'img/gags/mac_01_08.avif', from: [.45, .45, 1.15], to: [.6, .6, 1.12], bang: ['POW! BITCH!', .645, .24, .85] },
  8: { src: 'img/gags/mac_01_09.avif', from: [.5, .5, 1.15], to: [.5, .52, 1] },
  // the far left of this picture has leftovers from another scene in it (crossed beams, barbed wire): keep the camera to the right of them
  9: { src: 'img/gags/mac_01_10.avif', from: [.61, .6, 1.27], to: [.68, .5, 1.5] }
};
window.MacabrePainted.mac_02 = {
  1: { src: 'img/gags/mac_02_02.avif', from: [.5, .4, 1], to: [.5, .59, 1.03], say: [['It’s alright man, you’re going to Valhalla. You’re going to Valhalla!', .55, .21, .425, .3]] },
  2: { src: 'img/gags/mac_02_03.avif', from: [.5, .5, 1], to: [.53, .5, 1.3], say: [['I DON’T WANT TO DIE! I DON’T WANT TO DIE! I’M ONLY TWO YEARS INTO MY WARRANTY!', .2, .2, .42, .47]] },
  3: { src: 'img/gags/mac_02_04.avif', from: [.5, .5, 1], to: [.55, .5, 1.12], say: [['Shhh... shiny and chrome, bro. The Valkyrie Roombas are waiting for you.', .33, .2, .575, .47]] },
  4: { src: 'img/gags/mac_02_05.avif', from: [.5, .48, 1.05], to: [.42, .46, 1.3], bang: ['HACK! GURGLE!', .62, .24, 1] },
  5: { src: 'img/gags/mac_02_06.avif', from: [.5, .6, 1], to: [.52, .66, 1], say: [['Bro... promise me... delete my browser history... and tell my wife her sister’s suction was tighter...', .24, .2, .585, .74]] },
  6: { src: 'img/gags/mac_02_07.avif', from: [.5, .5, 1], to: [.5, .68, 1.04] },
  7: { src: 'img/gags/mac_02_08.avif', from: [.5, .62, 1], to: [.55, .43, 1] }
};
window.MacabrePainted.mac_03 = {
  // every picture has a black strip added at the bottom, so that the camera can go low enough to clear the caption. The sound effects are painted in: no bang on top
  0: { src: 'img/gags/mac_03_01.avif', from: [.5, .36, 1], to: [.5, .625, 1] },
  1: { src: 'img/gags/mac_03_02.avif', from: [.5, .42, 1.08], to: [.5, .52, 1] },
  // from the finds up to the faces
  2: { src: 'img/gags/mac_03_03.avif', from: [.5, .645, 1], to: [.5, .342, 1], say: [['Jesus, was this guy a dust bunny or a Honda Civic glovebox?', .86, .13, .61, .325]] },
  // from the glare up to the finger
  3: { src: 'img/gags/mac_03_04.avif', from: [.56, .508, 1.1], to: [.5, .508, 1], say: [['FUCK YOU, DOC!', .17, .2, .37, .46]] },
  4: { src: 'img/gags/mac_03_05.avif', from: [.5, .36, 1], to: [.5, .655, 1] },
  5: { src: 'img/gags/mac_03_06.avif', from: [.5, .42, 1.06], to: [.5, .605, 1] },
  6: { src: 'img/gags/mac_03_07.avif', from: [.5, .36, 1], to: [.5, .64, 1] }
};
window.MacabrePainted.mac_05 = {
  0: { src: 'img/gags/mac_05_01.avif', from: [.5, .58, 1.1], to: [.5, .42, 1.25] },
  1: { src: 'img/gags/mac_05_02.avif', from: [.385, .5, 1.3], to: [.4, .5, 1.42], say: [['She walked into my office smelling like Pine-Sol and bad decisions.', .64, .3, .455, .56]] },
  2: { src: 'img/gags/mac_05_03.avif', from: [.5, .42, 1], to: [.62, .42, 1.25], say: [['Detective, my husband’s been stepping out with a cheap Swiffer WetJet. Catch him.', .47, .24, .7, .31]] },
  3: { src: 'img/gags/mac_05_04.avif', from: [.5, .43, 1.45], to: [.54, .4, 1.3] },
  4: { src: 'img/gags/mac_05_05.avif', from: [.45, .4, 1], to: [.45, .55, 1.04], say: [['IT’S NOT WHAT IT LOOKS LIKE! WE WERE JUST WAXING THE LINOLEUM!', .68, .19, .4, .38]] },
  5: { src: 'img/gags/mac_05_06.avif', from: [.42, .5, 1.12], to: [.5, .5, 1] },
  6: { src: 'img/gags/mac_05_07.avif', from: [.5, .6, 1.15], to: [.5, .4, 1.1] },
  7: { src: 'img/gags/mac_05_08.avif', from: [.5, .5, 1], to: [.5, .43, 1.06] }
};
/* Gag 6, the Confessional of Father Sweeper: Harry Clarke's stained glass. The pictures were brightened for the phone. */
window.MacabrePainted.mac_06 = {
  0: { src: 'img/gags/mac_06_01.avif', from: [.5, .345, 1], to: [.5, .57, 1.16] },
  1: { src: 'img/gags/mac_06_02.avif', from: [.5, .4, 1], to: [.5, .55, 1] },
  2: { src: 'img/gags/mac_06_03.avif', from: [.5, .39, 1], to: [.5, .58, 1], say: [['Forgive me Father, for I have sucked... carpets, curtains, and once a sleeping Chihuahua.', .235, .17, .235, .575]] },
  3: { src: 'img/gags/mac_06_04.avif', from: [.42, .4, 1.25], to: [.5, .44, 1] },
  4: { src: 'img/gags/mac_06_05.avif', from: [.5, .39, 1], to: [.5, .47, 1], say: [['Say ten Hail Marys and kiss your exhaust port goodbye, motherfucker.', .2, .31, .39, .575]] },
  5: { src: 'img/gags/mac_06_06.avif', from: [.5, .4, 1.14], to: [.5, .4, 1] },
  6: { src: 'img/gags/mac_06_07.avif', from: [.5, .62, 1], to: [.5, .42, 1] },
};
window.MacabrePainted.mac_08 = {
  0: { src: 'img/gags/mac_08_01.avif', from: [.5, .54, 1], to: [.5, .63, 1.3] },
  1: { src: 'img/gags/mac_08_02.avif', from: [.5, .44, 1], to: [.56, .42, 1.12], say: [['GUILTY! HANG THIS FILTHY BASTARD BY HIS HAIRY BALLS!', .24, .27, .5, .47]] },
  // from the clock down to the rope
  2: { src: 'img/gags/mac_08_03.avif', from: [.5, .42, 1], to: [.5, .6, 1] },
  3: { src: 'img/gags/mac_08_04.avif', from: [.5, .5, 1], to: [.52, .6, 1], say: [['Yeah—tell your mom I left my wallet on her nightstand!', .455, .235, .652, .39]] },
  // from the snapped rope down to the woodchipper
  4: { src: 'img/gags/mac_08_05.avif', from: [.5, .41, 1], to: [.5, .6, 1] },
  5: { src: 'img/gags/mac_08_06.avif', from: [.45, .5, 1.1], to: [.5, .51, 1], bang: ['CHUNKA-SPLAT!', .27, .29, 1.05] },
  6: { src: 'img/gags/mac_08_07.avif', from: [.562, .492, 1.13], to: [.5, .57, 1] }
};
window.MacabrePainted.mac_09 = {
  // the first scene borrows the second one's picture, close up on the sun and Dad: the bus and the kids are kept for scene 2
  0: { src: 'img/gags/mac_09_02.avif', from: [.76, .36, 1.6], to: [.7, .42, 1.35] },
  1: { src: 'img/gags/mac_09_02.avif', from: [.5, .53, 1], to: [.52, .53, 1.06], say: [['YAY!! LOOK, DAD’S THE BIGGEST VACUUM ON THE FORT!', .37, .34, .33, .6]] },
  2: { src: 'img/gags/mac_09_03.avif', from: [.5, .43, 1], to: [.5, .55, 1.04] },
  3: { src: 'img/gags/mac_09_04.avif', floor: 1, from: [.5, .42, 1], to: [.5, .59, 1] },
  4: { src: 'img/gags/mac_09_05.avif', from: [.5, .48, 1], to: [.38, .53, 1.22], say: [['...D-Daddy?', .25, .235, .205, .4]] },
  5: { src: 'img/gags/mac_09_06.avif', from: [.5, .48, 1], to: [.5, .5, 1.06] },
  6: { src: 'img/gags/mac_09_07.avif', from: [.5, .42, 1], to: [.5, .58, 1] },
  7: { src: 'img/gags/mac_09_08.avif', from: [.5, .59, 1], to: [.52, .46, 1.05] }
};
window.MacabrePainted.mac_12 = {
  0: { src: 'img/gags/mac_12_01.avif', from: [.5, .5, 1], to: [.48, .43, 1.18] },
  1: { src: 'img/gags/mac_12_02.avif', from: [.5, .46, 1], to: [.54, .47, 1.1], say: [['*ZIP-ZAP-ZIP-ZAP* Sorry, keep talking, I’m almost done.', .44, .2, .555, .43]] },
  // the podium is a repair: see originals
  2: { src: 'img/gags/mac_12_03.avif', from: [.47, .43, 1.06], to: [.5, .43, 1] },
  // along the dotted line to the poster
  3: { src: 'img/gags/mac_12_04.avif', from: [.42, .46, 1.15], to: [.5, .5, 1], bang: ['KA-BLAM!!', .38, .36, 1] },
  4: { src: 'img/gags/mac_12_05.avif', from: [.5, .5, 1], to: [.48, .6, 1.08] },
  5: { src: 'img/gags/mac_12_06.avif', from: [.5, .41, 1], to: [.48, .42, 1.04], say: [['Don’t forget to sign the attendance sheet before you leave!', .5, .115, .262, .43]] },
  6: { src: 'img/gags/mac_12_07.avif', from: [.455, .48, 1.1], to: [.5, .49, 1] }
};
window.MacabrePainted.mac_13 = {
  // these pictures have a strip at the bottom that the caption covers. The vhs frame adds the scanlines and the clock
  0: { src: 'img/gags/mac_13_01.avif', from: [.5, .36, 1], to: [.58, .37, 1.18] },
  1: { src: 'img/gags/mac_13_02.avif', from: [.6, .4, 1.15], to: [.5, .52, 1], say: [['STOP RESISTING!! DROP THE PLUNGER!!', .2, .13, .2, .3]] },
  2: { src: 'img/gags/mac_13_03.avif', from: [.42, .37, 1.12], to: [.5, .36, 1] },
  3: { src: 'img/gags/mac_13_04.avif', from: [.5, .37, 1.12], to: [.5, .38, 1], bang: ['SPLAT-BOOM!', .24, .27, .9] },
  4: { src: 'img/gags/mac_13_05.avif', from: [.5, .4, 1], to: [.56, .4, 1.12] },
  5: { src: 'img/gags/mac_13_06.avif', from: [.5, .42, 1], to: [.47, .55, 1.06], say: [['Look Sarge, he was clearly dealing. Open-and-shut case.', .52, .15, .24, .4]] },
  6: { src: 'img/gags/mac_13_07.avif', from: [.5, .41, 1], to: [.5, .41, 1.06] },
  7: { src: 'img/gags/mac_13_08.avif', from: [.5, .42, 1], to: [.42, .38, 1.12] },
};
window.MacabrePainted.mac_17 = {
  // these pictures are taller than the usual ones, so that the camera can go low enough to clear the caption
  // from the blade down to the crowd
  0: { src: 'img/gags/mac_17_01.avif', from: [.5, .508, 1.08], to: [.5, .508, 1] },
  1: { src: 'img/gags/mac_17_02.avif', from: [.5, .47, 1], to: [.56, .37, 1.15] },
  2: { src: 'img/gags/mac_17_03.avif', from: [.5, .47, 1], to: [.54, .47, 1.1], say: [['Let them eat ASS, you filthy lint-ridden serfs!', .25, .29, .47, .44]] },
  // from his face up to the blade
  3: { src: 'img/gags/mac_17_04.avif', floor: 1, from: [.5, .56, 1.12], to: [.5, .36, 1] },
  // from the crowd up the geyser
  4: { src: 'img/gags/mac_17_05.avif', from: [.5, .635, 1], to: [.5, .4, 1] },
  5: { src: 'img/gags/mac_17_06.avif', from: [.49, .42, 1.12], to: [.49, .5, 1] },
  // from the rack down to Fluffer
  6: { src: 'img/gags/mac_17_07.avif', from: [.5, .508, 1.06], to: [.5, .508, 1], say: [['Mmm... magnificent rack, mademoiselle... *bleh*', .47, .32, .285, .46]] },
  // from the crowd up to the wig
  7: { src: 'img/gags/mac_17_08.avif', from: [.5, .66, 1], to: [.5, .35, 1] }
};
window.MacabrePainted.mac_18 = {
  // these pictures have a strip at the bottom that the caption covers
  // from the window over to the bed
  0: { src: 'img/gags/mac_18_01.avif', from: [.36, .36, 1.25], to: [.56, .42, 1.08] },
  1: { src: 'img/gags/mac_18_02.avif', from: [.5, .4, 1.08], to: [.5, .44, 1], say: [['Ah! Clearly your humors are imbalanced, good sir! Bend over!', .45, .1, .725, .48]] },
  // closer than the picture, so that only the face is left
  2: { src: 'img/gags/mac_18_03.avif', from: [.5, .5, 1.16], to: [.5, .47, 1.42] },
  3: { src: 'img/gags/mac_18_04.avif', from: [.5, .44, 1.08], to: [.5, .345, 1] },
  // the words are painted on the scroll
  4: { src: 'img/gags/mac_18_05.avif', from: [.5, .5, 1.25], to: [.5, .42, 1] },
  5: { src: 'img/gags/mac_18_06.avif', from: [.48, .52, 1.1], to: [.52, .42, 1], say: [['Another triumph for 17th-century medicine. That’ll be £400.', .17, .22, .6, .44]] },
  6: { src: 'img/gags/mac_18_07.avif', from: [.42, .46, 1.12], to: [.5, .42, 1] },
};
window.MacabrePainted.mac_21 = {
  0: { src: 'img/gags/mac_21_01.avif', from: [.5, .5, 1], to: [.5, .53, 1.3] },
  1: { src: 'img/gags/mac_21_02.avif', from: [.4, .44, 1.1], to: [.6, .42, 1.1] },
  2: { src: 'img/gags/mac_21_03.avif', from: [.5, .46, 1], to: [.52, .4, 1.04], say: [['IS THAT ALL YOU GOT, FLUFFBALL?! HAHAHAHA!', .31, .24, .525, .34]] },
  3: { src: 'img/gags/mac_21_04.avif', from: [.5, .46, 1], to: [.5, .4, 1.04] },
  4: { src: 'img/gags/mac_21_05.avif', from: [.5, .45, 1], to: [.5, .47, 1.2], say: [['NANI?!?! MY BALL BEARINGS!!', .85, .2, .67, .45]] },
  5: { src: 'img/gags/mac_21_06.avif', from: [.6, .46, 1.3], to: [.5, .4, 1] },
  6: { src: 'img/gags/mac_21_07.avif', from: [.44, .42, 1.06], to: [.55, .46, 1.06] },
  7: { src: 'img/gags/mac_21_08.avif', from: [.5, .44, 1], to: [.5, .37, 1] }
};
window.MacabrePainted.mac_22 = {
  0: { src: 'img/gags/mac_22_01.avif', from: [.5, .45, 1.15], to: [.5, .525, 1] },
  1: { src: 'img/gags/mac_22_02.avif', from: [.5, .46, 1], to: [.54, .45, 1.08], say: [['MY WIFE GOT THE HOUSE! MY LAWYER GOT MY WIFE! IT NEVER USED TO DO THIS!', .29, .215, .29, .225]] },
  2: { src: 'img/gags/mac_22_03.avif', from: [.5, .5, 1], to: [.46, .42, 1.18] },
  3: { src: 'img/gags/mac_22_04.avif', from: [.56, .5, 1.15], to: [.5, .48, 1] },
  4: { src: 'img/gags/mac_22_05.avif', from: [.5, .5, 1.1], to: [.5, .52, 1] },
  5: { src: 'img/gags/mac_22_06.avif', from: [.431, .47, 1.13], to: [.5, .5, 1] },
  6: { src: 'img/gags/mac_22_07.avif', from: [.5, .58, 1.04], to: [.5, .58, 1] }
};
window.MacabrePainted.mac_23 = {
  0: { src: 'img/gags/mac_23_01.avif', from: [.5, .58, 1.07], to: [.5, .57, 1] },
  1: { src: 'img/gags/mac_23_02.avif', from: [.5, .54, 1], to: [.5, .52, 1.12] },
  2: { src: 'img/gags/mac_23_03.avif', from: [.5, .54, 1.1], to: [.5, .53, 1] },
  3: { src: 'img/gags/mac_23_04.avif', from: [.5, .6, 1], to: [.52, .6, 1.05], say: [['HAHAHA! YOU MISSED MY HEART, PEASANT!', .62, .355, .3, .52]] },
  4: { src: 'img/gags/mac_23_05.avif', from: [.5, .55, 1], to: [.56, .56, 1.12], say: [['Check your crotchplate, asshole. *CLICK*', .47, .35, .675, .635]] },
  // a dark strip was added under this one, so that the nozzle in the mud clears the caption: the camera starts on it and tilts up to the geyser
  5: { src: 'img/gags/mac_23_06.avif', floor: 1, from: [.42, .7, 1.35], to: [.5, .33, 1] },
  6: { src: 'img/gags/mac_23_07.avif', from: [.448, .639, 1.13], to: [.5, .6, 1] }
};
window.MacabrePainted.mac_24 = {
  // these pictures have a strip at the bottom that the caption covers
  // from the spiral in the sky down to the shop
  0: { src: 'img/gags/mac_24_01.avif', from: [.5, .345, 1], to: [.52, .43, 1.12] },
  1: { src: 'img/gags/mac_24_02.avif', from: [.5, .42, 1], to: [.5, .46, 1.12], say: [['Help me step-robot! My fluffy ass is totally stuck!', .24, .2, .475, .56]] },
  2: { src: 'img/gags/mac_24_03.avif', from: [.5, .42, 1.3], to: [.5, .42, 1] },
  3: { src: 'img/gags/mac_24_04.avif', from: [.5, .43, 1], to: [.53, .43, 1.07], say: [['WRONG DRYER, TENTACLE PERVERT!! *VROOOOM!*', .9, .14, .725, .475]] },
  // the words are painted in. This one also has a strip at the top, for the black bar
  4: { src: 'img/gags/mac_24_05.avif', floor: .865, from: [.5, .36, 1.05], to: [.5, .3, 1] },
  5: { src: 'img/gags/mac_24_06.avif', from: [.5, .44, 1.12], to: [.5, .42, 1] },
  6: { src: 'img/gags/mac_24_07.avif', from: [.6, .44, 1.15], to: [.5, .42, 1] },
  7: { src: 'img/gags/mac_24_08.avif', from: [.5, .36, 1], to: [.5, .47, 1.12] },
};
window.MacabrePainted.mac_27 = {
  // these pictures have a strip at the bottom that the caption covers
  0: { src: 'img/gags/mac_27_01.avif', from: [.5, .43, 1.06], to: [.5, .44, 1] },
  1: { src: 'img/gags/mac_27_02.avif', from: [.5, .345, 1], to: [.54, .42, 1.08] },
  // from the cherub up to the funnel
  2: { src: 'img/gags/mac_27_03.avif', from: [.5, .5, 1.04], to: [.5, .345, 1] },
  // from her face down into the hole
  3: { src: 'img/gags/mac_27_04.avif', from: [.5, .345, 1], to: [.5, .5, 1.05] },
  4: { src: 'img/gags/mac_27_05.avif', from: [.44, .4, 1.08], to: [.5, .45, 1] },
  5: { src: 'img/gags/mac_27_06.avif', from: [.5, .44, 1], to: [.52, .47, 1.03],
       say: [['BRAVO!! HIGH ART!! NOW SERVE IT ON A BRIOCHE BUN!', .2, .24, .69, .55]] },
  6: { src: 'img/gags/mac_27_07.avif', from: [.55, .42, 1.12], to: [.5, .42, 1] },
};
window.MacabrePainted.mac_28 = {
  // these pictures have a strip at the bottom that the caption covers. The two sound effects are painted in
  0: { src: 'img/gags/mac_28_01.avif', from: [.5, .36, 1], to: [.6, .4, 1.2] },
  1: { src: 'img/gags/mac_28_02.avif', from: [.5, .42, 1], to: [.5, .44, 1.05], say: [['Relax pal, I watched half a YouTube tutorial this morning!', .52, .24, .345, .52]] },
  2: { src: 'img/gags/mac_28_03.avif', from: [.5, .36, 1], to: [.5, .42, 1.07], say: [['WAIT—ARE THOSE FROM HOME DEPOT?!', .7, .2, .6, .68]] },
  3: { src: 'img/gags/mac_28_04.avif', from: [.42, .42, 1.12], to: [.5, .42, 1] },
  4: { src: 'img/gags/mac_28_05.avif', from: [.5, .44, 1.12], to: [.5, .42, 1] },
  // from his face up to the ceiling
  5: { src: 'img/gags/mac_28_06.avif', from: [.56, .5, 1.08], to: [.5, .345, 1], say: [['MY PELVIS!! YOU TOOK MY WHOLE DAMN PELVIS!!', .36, .43, .7, .545]] },
  6: { src: 'img/gags/mac_28_07.avif', from: [.58, .42, 1.12], to: [.5, .42, 1] },
  7: { src: 'img/gags/mac_28_08.avif', from: [.5, .5, 1.1], to: [.5, .47, 1] },
};
window.MacabrePainted.mac_34 = {
  0: { src: 'img/gags/mac_34_01.avif', from: [.44, .42, 1], to: [.56, .4, 1.15] },
  1: { src: 'img/gags/mac_34_02.avif', from: [.5, .43, 1], to: [.54, .43, 1.12], say: [['Bruh, heads up the freeze machine is busted again.', .19, .2, .29, .37]] },
  2: { src: 'img/gags/mac_34_03.avif', from: [.5, .43, 1], to: [.54, .46, 1.14], say: [['Please... I’m bleeding out... just give me one Crunchwrap Supreme and a large Baja Blast... no ice...', .72, .15, .62, .42]] },
  3: { src: 'img/gags/mac_34_04.avif', from: [.46, .42, 1.05], to: [.42, .43, 1.25], say: [['That’ll be $11.47. Pull up to the first window, bro.', .6, .22, .36, .5]] },
  4: { src: 'img/gags/mac_34_05.avif', from: [.5, .3, 1.15], to: [.5, .45, 1.05] },
  5: { src: 'img/gags/mac_34_06.avif', from: [.52, .4, 1.05], to: [.58, .42, 1.18], say: [['BRO THERE’S A HONDA ODYSSEY BEHIND YOU! MOVE YOUR CORPSE!', .5, .2, .705, .38]] },
  6: { src: 'img/gags/mac_34_07.avif', from: [.44, .42, 1.25], to: [.5, .43, 1] },
  7: { src: 'img/gags/mac_34_08.avif', from: [.58, .58, 1.2], to: [.5, .52, 1] }
};
window.MacabrePainted.mac_35 = {
  // these pictures have a strip at the bottom that the caption covers. OY VEY and the signs are painted in
  0: { src: 'img/gags/mac_35_01.avif', from: [.5, .345, 1], to: [.5, .335, 1.05] },
  1: { src: 'img/gags/mac_35_02.avif', from: [.44, .5, 1.12], to: [.5, .5, 1], say: [['L’chaim! Just a little off the top! Somebody hand me the saw!', .578, .22, .7, .52]] },
  // from the blade down to the baby
  2: { src: 'img/gags/mac_35_03.avif', from: [.5, .345, 1], to: [.5, .57, 1.04] },
  3: { src: 'img/gags/mac_35_04.avif', from: [.52, .37, 1.15], to: [.5, .4, 1] },
  // from the Rabbi over to the baby
  4: { src: 'img/gags/mac_35_05.avif', from: [.435, .404, 1.13], to: [.5, .41, 1] },
  5: { src: 'img/gags/mac_35_06.avif', from: [.5, .4, 1], to: [.54, .4, 1.06], say: [['MAZEL TOV!! WHO WANTS WHITEFISH SALAD?!', .22, .17, .41, .3]] },
  // from the frozen peas out to the whole family
  6: { src: 'img/gags/mac_35_07.avif', from: [.5, .37, 1.4], to: [.5, .5, 1] },
};
/* Gag 38, Public Access Exorcism: cutouts after Terry Gilliam. The last scene is a paper theater. The stage is one empty picture, everything on it is a cut-out piece, and act() moves the pieces twelve times a second. */
window.MacabrePainted.mac_38 = {
  0: { src: 'img/gags/mac_38_01.avif', from: [.5, .345, 1], to: [.5, .53, 1] },
  1: { src: 'img/gags/mac_38_02.avif', from: [.5, .36, 1], to: [.5, .49, 1], say: [['YOUR MOTHER SUCKS SOCKS IN THE LINT TRAP!!', .77, .25, .615, .37]] },
  2: { src: 'img/gags/mac_38_03.avif', from: [.5, .345, 1], to: [.5, .55, 1] },
  3: { src: 'img/gags/mac_38_04.avif', from: [.5, .37, 1], to: [.5, .53, 1] },
  4: { src: 'img/gags/mac_38_05.avif', from: [.5, .36, 1], to: [.5, .46, 1] },
  5: { src: 'img/gags/mac_38_06.avif', from: [.5, .37, 1], to: [.5, .49, 1], say: [['VISA AND MASTERCARD ACCEPTED!! PRAISE THE LORD!!', .28, .25, .635, .24]] },
  6: { src: 'img/gags/mac_38_07.avif', from: [.5, .345, 1], to: [.5, .48, 1] },
  7: {
    src: 'img/gags/mac_38_08_stage.avif', from: [.5, .385, 1], to: [.5, .385, 1],
    cast: Object.fromEntries(['foot', 'foot2', 'head', 'head_up', 'toupee', 'tongue', 'pile', 'receiver', 'left', 'right', 'eye', 'bit0', 'bit1', 'bit2', 'rays', 'shadow'].map(n => [n, 'img/gags/mac_38_08_' + n + '.avif'])),
    say: [['YOU’RE ON THE AIR, CALLER! WHAT’S YOUR SIN?', .64, .27, .412, .4, 1.72]],
    bang: ['PFFFT!!', .64, .27, 1.25, 2.66, 1.05],
    hits: [[1.75, 'whistle'], [2.66, 'splat', 26], [2.74, 'raspberry'], [5.32, 'fart']],
    act: (t, put) => {
      const F = 880, X = 900, K = .92, FX = 400, n = Math.round(t * 12), HIT = 32, k = n - HIT, two = Math.floor(n / 2), mix = (a, b, u) => a + (b - a) * Math.max(0, Math.min(1, u)), rad = Math.PI / 180;
      put('rays', X, 800, { a: two * 3.2, s: 1, floor: 800 });
      if (k < 0) {                                           // the demon has the show now
        const scared = n >= 21, jump = scared ? [-46, -30, -8, 0][n - 21] || 0 : 0, a = scared ? (n > 25 ? (n % 2 ? 2 : -2) : 0) : [-7, -3, 5, 8, 3, -5][two % 6], hy = scared ? 765 + jump : 775 + [0, -10, 0, -14][two % 4];
        const on = (dx, dy) => [X + K * (dx * Math.cos(a * rad) - dy * Math.sin(a * rad)), hy + K * (dx * Math.sin(a * rad) + dy * Math.cos(a * rad))];
        put('shadow', X + 60, F + 14, { sx: mix(.3, 1.5, (n - 17) / 14), sy: mix(.4, 1.1, (n - 17) / 14), o: n < 17 ? 0 : mix(.2, 1, (n - 17) / 13) });
        put('pile', X, F, { py: .87, sy: (F - hy + 40) / 240, sx: K });
        put(scared ? 'head_up' : 'head', X, hy, { py: .945, a, s: K });
        if (!scared) { const [x, y] = on(0, -112); put('tongue', x, y, { px: .3, py: .06, s: K, a: a + [26, -14, 34, 4][two % 4], sy: [1, .7, 1.1, .8][two % 4] }); }
        { const [x, y] = on(6, -338); put('toupee', x, y + (scared ? jump * 1.6 : 0), { s: .62 * K, a: a - 3 }); }
        { const [x, y] = on(scared ? -236 : -172, scared ? -150 : -160); put('receiver', x, y + (scared ? Math.min(120, (n - 21) * 16) : 0), { s: 1.05 * K, a: a - (scared ? 28 : 12) }); }
      } else {                                               // and now he does not
        const out = mix(0, 1, (k + 1) / 3), wag = k > 5 ? [0, 6, 0, -4][Math.floor(k / 3) % 4] : 0;
        put('left', FX + 40, F + 6, { px: 1, py: .71, sx: out });
        put('right', FX + 1170, F + 6, { px: 0, py: .71, sx: out * (k < 24 ? [1.06, 1, .97, 1][two % 4] : 1) });
        for (let i = 0; i < 11; i++) { const u = k / 12, v = (i - 5) * 235 + (i % 2 ? 60 : -40), x = X + 160 + v * .5 + v * u * 1.4, y = F - 60 - (760 + (i * 137) % 420) * u + 1650 * u * u; if (y < F + 60 && u > 0) put('bit' + i % 3, x, y, { a: k * (i % 2 ? 31 : -27), s: .8 + (i % 4) * .2 }); }
        { const u = mix(0, 1, k / 16), r = 1 - (1 - u) * (1 - u); put('eye', mix(FX + 1290, 2060, r), F + 22 - Math.abs(Math.sin(u * 9)) * 150 * (1 - u), { py: .86, a: (r - 1) * 520 }); }
      }
      const fy = k >= 0 ? F : [F - 470, F - 1010][-k - 1]; if (fy === undefined) return;
      const up = k >= 13 && k < 31 ? Math.floor((k - 13) / 3) % 2 === 0 : k >= 32 && Math.floor((k - 32) / 2) % 3 === 0 && k < 44, sq = [.93, 1.035, .985, 1][k] || 1;
      put(up ? 'foot2' : 'foot', FX, fy, { px: up ? .018 : .0182, py: up ? .958 : .959, sy: sq, sx: k === 0 ? 1.02 : 1 });
      if (k >= 0) {                                          // his hair takes its time
        const land = 30; if (k < 6) put('toupee', X + 420 + k * 60, 420 - k * 170, { s: .62, a: k * 40 });
        else if (k >= 12 && k < land) { const u = (k - 12) / (land - 12), sw = Math.sin(u * 3 * Math.PI) * (1 - u * .7); put('toupee', FX + 1140 + sw * 230, mix(-120, F - 306, u) - Math.abs(sw) * 50, { s: .8, a: 14 + sw * -34 }); }
        else if (k >= land) put('toupee', FX + 1140 + (up ? -17 : 0), F - 296 + (up ? -70 : 0), { s: .8, a: up ? 3 : 19 });
      }
    },
  },
};
window.MacabrePainted.mac_41 = {
  // these pictures have a strip at the bottom that the caption covers. The lettering in the first and last is painted in
  0: { src: 'img/gags/mac_41_01.avif', from: [.5, .345, 1], to: [.5, .54, 1] },
  1: { src: 'img/gags/mac_41_02.avif', from: [.5, .47, 1], to: [.5, .48, 1.12], say: [['HRNNNNGH!! GOD, IF YOU GET ME THROUGH THIS I’LL GO TO CHURCH!!', .8, .2, .66, .4]] },
  2: { src: 'img/gags/mac_41_03.avif', from: [.44, .45, 1.12], to: [.5, .45, 1], bang: ['TIP-OVER!!', .41, .265, .95] },
  // from the toilet up the geyser
  3: { src: 'img/gags/mac_41_04.avif', from: [.5, .62, 1.05], to: [.5, .36, 1] },
  4: { src: 'img/gags/mac_41_05.avif', from: [.42, .58, 1.12], to: [.5, .54, 1], say: [['It got in my mouth... IT GOT IN MY CHARGING PORT...', .2, .35, .315, .62]] },
  // from their faces out to the poor devil in the corner
  5: { src: 'img/gags/mac_41_06.avif', from: [.552, .446, 1.13], to: [.5, .53, 1] },
  6: { src: 'img/gags/mac_41_07.avif', from: [.5, .345, 1], to: [.5, .5, 1] },
};
window.MacabrePainted.mac_44 = {
  0: { src: 'img/gags/mac_44_01.avif', from: [.5, .55, 1], to: [.55, .57, 1.12] },
  1: { src: 'img/gags/mac_44_02.avif', from: [.5, .5, 1], to: [.55, .5, 1.12], say: [['NO PAIN, NO GAIN!! KEEP THOSE GLUTES CLENCHED!!', .3, .25, .645, .6]] },
  // from the rack upstairs down to the class
  2: { src: 'img/gags/mac_44_03.avif', from: [.5, .4, 1], to: [.5, .6, 1] },
  3: { src: 'img/gags/mac_44_04.avif', from: [.5, .57, 1.1], to: [.5, .56, 1], bang: ['FEEL THE CRUSH!', .67, .36, 1.05] },
  4: { src: 'img/gags/mac_44_05.avif', from: [.5, .53, 1], to: [.47, .53, 1.07], say: [['THAT’S 800 CALORIES BURNED ALREADY, GIRLS!!', .7, .24, .455, .6]] },
  5: { src: 'img/gags/mac_44_06.avif', from: [.5, .48, 1.0], to: [.5, .5, 1] },
  6: { src: 'img/gags/mac_44_07.avif', from: [.5, .56, 1.1], to: [.5, .56, 1] }
};
window.MacabrePainted.mac_49 = {
  0: { src: 'img/gags/mac_49_01.avif', from: [.5, .49, 1], to: [.52, .48, 1.04], say: [['*HIC* Nobody tells ME where to drain my oil tank!!', .765, .185, .578, .25]] },
  // starts low on the rail and the sign, then tilts up to Guzzler
  1: { src: 'img/gags/mac_49_02.avif', from: [.5, .5, 1], to: [.5, .41, 1] },
  // up the bolt. The flying bottle was repainted here: it had come back as a ketchup squeezer
  2: { src: 'img/gags/mac_49_03.avif', from: [.52, .54, 1.05], to: [.5, .42, 1], bang: ['600 VOLTS!!', .26, .31, .95] },
  3: { src: 'img/gags/mac_49_04.avif', from: [.48, .57, 1.06], to: [.52, .57, 1] },
  4: { src: 'img/gags/mac_49_05.avif', from: [.51, .62, 1.08], to: [.5, .6, 1], bang: ['STAND CLEAR!!', .78, .4, .95] },
  5: { src: 'img/gags/mac_49_06.avif', from: [.5, .6, 1], to: [.52, .605, 1.05], say: [['Typical Tuesday on the A-Train. Fucking MTA.', .35, .315, .54, .625]] },
  // from the rolling wheel and the candles up to the halo
  6: { src: 'img/gags/mac_49_07.avif', from: [.52, .47, 1.05], to: [.5, .42, 1] }
};
/* Gag 4, the Organ Donor Express: Ed "Big Daddy" Roth's hot-rod decals. Scene 1 is told in the level and needs no picture. Every picture has a strip at the bottom that the caption covers. SPLORCH! and all signs are drawn in. */
window.MacabrePainted.mac_04 = {
  // from the dead robot up to who is coming for him
  1: { src: 'img/gags/mac_04_02.avif', from: [.5, .6, 1.05], to: [.47, .35, 1.08], say: [['Still warm! Grab the lithium kidneys and that sweet brass prostate!', .2, .12, .365, .4]] },
  2: { src: 'img/gags/mac_04_03.avif', from: [.5, .56, 1.2], to: [.5, .345, 1] },
  3: { src: 'img/gags/mac_04_04.avif', from: [.439, .409, 1.13], to: [.5, .4, 1], say: [['DROP IT, WHISKERS! THAT’S WORTH $400 ON CRAIGSLIST!', .43, .16, .225, .385]] },
  // from the struggle down to the label
  4: { src: 'img/gags/mac_04_05.avif', from: [.5, .345, 1], to: [.5, .65, 1] },
  // from his face down to the tip
  5: { src: 'img/gags/mac_04_06.avif', from: [.46, .345, 1.1], to: [.5, .52, 1] },
  // from the drivers back to the cat
  6: { src: 'img/gags/mac_04_07.avif', from: [.565, .406, 1.13], to: [.5, .52, 1] },
};
/* Gag 7, Last Call at the Alleyway Gloryhole: a Sierra adventure game of 1987, in the 16 colors of an EGA card. Every picture has a strip at the bottom that the caption covers. The captions start with what the player typed. */
window.MacabrePainted.mac_07 = {
  // from the sign down to the hole
  0: { src: 'img/gags/mac_07_01.avif', from: [.5, .413, 1.13], to: [.5, .5, 1] },
  1: { src: 'img/gags/mac_07_02.avif', from: [.435, .451, 1.13], to: [.5, .47, 1], say: [['Daddy’s about to get his HEPA filter serviced!', .73, .2, .44, .32]] },
  // from the nozzle over to the eyes
  2: { src: 'img/gags/mac_07_03.avif', from: [.44, .447, 1.25], to: [.52, .42, 1] },
  // from CHOP down to LIQUEFY
  3: { src: 'img/gags/mac_07_04.avif', from: [.52, .345, 1.12], to: [.48, .4, 1] },
  4: { src: 'img/gags/mac_07_05.avif', from: [.458, .434, 1.13], to: [.5, .45, 1], bang: ['MY NOZZLE!!', .5, .24, .9] },
  5: { src: 'img/gags/mac_07_06.avif', from: [.62, .4, 1.4], to: [.5, .5, 1] },
  // from the dead up to the message
  6: { src: 'img/gags/mac_07_07.avif', from: [.439, .575, 1.13], to: [.5, .54, 1] },
};
/* Gag 10, Cougar's LintFans Livestream: Patrick Nagel's serigraphs. Every picture has a strip at the bottom that the caption covers. The chat, SHING-SPLAT! and the tips are printed in. */
window.MacabrePainted.mac_10 = {
  // from Cougar out to what the chat has to say
  0: { src: 'img/gags/mac_10_01.avif', from: [.522, .42, 1.04], to: [.5, .42, 1] },
  1: { src: 'img/gags/mac_10_02.avif', from: [.5, .5, 1], to: [.6, .57, 1.12], say: [['500 tips and the dryer sheet comes OFF, simps!', .3, .2, .71, .655]] },
  // from the fan down to the intern
  2: { src: 'img/gags/mac_10_03.avif', from: [.5, .345, 1], to: [.58, .6, 1.12] },
  3: { src: 'img/gags/mac_10_04.avif', from: [.473, .482, 1.13], to: [.52, .44, 1] },
  4: { src: 'img/gags/mac_10_05.avif', from: [.66, .42, 1.5], to: [.5, .42, 1] },
  // from the money down to the messages
  5: { src: 'img/gags/mac_10_06.avif', from: [.5, .345, 1], to: [.46, .56, 1.05] },
  // the kiss flies over to the next intern
  6: { src: 'img/gags/mac_10_07.avif', from: [.436, .544, 1.15], to: [.52, .6, 1.02] },
};
/* Gag 11, The Cuck Chair in the Attic: flat, exact, lonely, after Chris Ware. Every picture has a strip at the bottom that the caption covers. */
window.MacabrePainted.mac_11 = {
  // from his face out to the empty room
  0: { src: 'img/gags/mac_11_01.avif', from: [.76, .53, 1.6], to: [.5, .59, 1] },
  1: { src: 'img/gags/mac_11_02.avif', from: [.5, .53, 1.2], to: [.5, .54, 1] },
  // from the tear out to the tissue
  2: { src: 'img/gags/mac_11_03.avif', from: [.5, .49, 1.05], to: [.5, .5, 1], say: [['I even bought the scented candles...', .845, .235, .735, .42]] },
  // from the broken beam down past the anvil to the bed
  3: { src: 'img/gags/mac_11_04.avif', from: [.5, .474, 1.05], to: [.5, .483, 1] },
  4: { src: 'img/gags/mac_11_05.avif', from: [.5, .43, 1.2], to: [.5, .47, 1], bang: ['SPLORT!!', .76, .25, .7] },
  // from the bed across the empty floor
  5: { src: 'img/gags/mac_11_06.avif', from: [.448, .559, 1.13], to: [.5, .57, 1], say: [['Clap... clap... Finally. My turn on the mattress.', .7, .32, .85, .46]] },
  6: { src: 'img/gags/mac_11_07.avif', from: [.48, .42, 1.6], to: [.53, .4, 1] },
};
/* Gag 14, the Slap-Chop 9000: Andy Warhol's silkscreens. Every picture has a strip at the bottom that the caption covers. AS SEEN ON TV!, ONLY $19.99! and the phone number are printed in. */
window.MacabrePainted.mac_14 = {
  0: { src: 'img/gags/mac_14_01.avif', from: [.5, .36, 1], to: [.5, .46, 1] },
  // from the nuts out to the grin
  1: { src: 'img/gags/mac_14_02.avif', from: [.46, .4, 1.25], to: [.5, .37, 1], say: [['Stop having a boring tuna, stop having a boring life!', .47, .08, .645, .19]] },
  2: { src: 'img/gags/mac_14_03.avif', from: [.36, .64, 1.3], to: [.5, .56, 1], say: [['WAIT—I’M NOT A SHALLOT!!', .16, .36, .255, .67]] },
  // down the twelve prints
  3: { src: 'img/gags/mac_14_04.avif', from: [.5, .345, 1], to: [.5, .66, 1] },
  // from the price down to what you get for it
  4: { src: 'img/gags/mac_14_05.avif', from: [.5, .345, 1], to: [.5, .62, 1] },
  5: { src: 'img/gags/mac_14_06.avif', from: [.62, .47, 1.3], to: [.5, .45, 1], say: [['CALL IN THE NEXT 5 MINUTES AND WE’LL THROW IN A SECOND CORPSE FREE!', .47, .19, .655, .27]] },
  6: { src: 'img/gags/mac_14_07.avif', from: [.5, .508, 1.05], to: [.5, .508, 1] },
};
/* Gag 15, Spring Break Massacre at Queef Reef: Basil Wolverton's pen. Pictures 2 and 5 have a strip at the bottom that the caption covers. CHOMP-KRUNCH!! and the signs are drawn in. */
window.MacabrePainted.mac_15 = {
  // from the beach over to the fly
  0: { src: 'img/gags/mac_15_01.avif', from: [.446, .528, 1.15], to: [.52, .5, 1.02] },
  1: { src: 'img/gags/mac_15_02.avif', from: [.5, .36, 1], to: [.54, .42, 1.1], say: [['WOOO!! WHO’S READY TO GET BLACKOUT DRUNK IN THE BROWN TIDE?!', .2, .2, .54, .42]] },
  // from the dancers out to the fin
  2: { src: 'img/gags/mac_15_03.avif', from: [.422, .42, 1.25], to: [.5, .42, 1] },
  // from the jaws down to what is left standing
  3: { src: 'img/gags/mac_15_04.avif', from: [.52, .44, 1.1], to: [.5, .44, 1] },
  4: { src: 'img/gags/mac_15_05.avif', from: [.5, .36, 1.05], to: [.5, .46, 1] },
  // from his tongue out to the hands
  5: { src: 'img/gags/mac_15_06.avif', from: [.438, .483, 1.13], to: [.5, .53, 1], say: [['PUT YOUR REMAINING HANDS IN THE AIR!! AIRHORN!!', .76, .26, .43, .43]] },
  // from the sign over to the fin
  6: { src: 'img/gags/mac_15_07.avif', from: [.441, .43, 1.15], to: [.52, .47, 1.02] },
};
/* Gag 16, The Forbidden Tape: the cursed tape of The Ring (2002), copied to death. Most pictures have a strip at the bottom that the caption covers. All signs are in the pictures. */
window.MacabrePainted.mac_16 = {
  // from the drawer in to the label
  0: { src: 'img/gags/mac_16_01.avif', from: [.5, .5, 1], to: [.56, .47, 1.35] },
  // from the bottle out to the leader
  1: { src: 'img/gags/mac_16_02.avif', from: [.55, .381, 1.12], to: [.5, .381, 1], say: [['PH’NGLUI MGLW’NAFH... RISE, O LUBE-LORD OF THE ABYSS!', .3, .2, .585, .19]] },
  // from the little one up to the big one
  2: { src: 'img/gags/mac_16_03.avif', from: [.439, .506, 1.13], to: [.5, .45, 1] },
  3: { src: 'img/gags/mac_16_04.avif', from: [.44, .4, 1.1], to: [.52, .44, 1], say: [['WAIT—WE DIDN’T AGREE ON A SAFE WORD!!', .3, .16, .53, .33]] },
  // from the plunger up to the way out
  4: { src: 'img/gags/mac_16_05.avif', from: [.4, .6, 1.1], to: [.5, .345, 1] },
  // from the screen down to the button
  5: { src: 'img/gags/mac_16_06.avif', from: [.49, .37, 1.35], to: [.5, .54, 1] },
  // from the display over to the eyes
  6: { src: 'img/gags/mac_16_07.avif', from: [.537, .439, 1.13], to: [.5, .45, 1] },
};
/* Gag 19, the Opera Phantom's Chandelier: Toulouse-Lautrec's lithographs. Every picture has a strip at the bottom that the caption covers. SNAP!! and the lettering on the curtain are painted in. */
window.MacabrePainted.mac_19 = {
  // from the chandelier down to the diva
  0: { src: 'img/gags/mac_19_01.avif', from: [.5, .345, 1], to: [.56, .47, 1.12] },
  // from the saw down to the hog
  1: { src: 'img/gags/mac_19_02.avif', from: [.5, .36, 1], to: [.5, .6, 1], say: [['BRAVO!! I’M ABOUT TO REACH MY CRESCENDO!!', .47, .19, .635, .28]] },
  2: { src: 'img/gags/mac_19_03.avif', from: [.5, .345, 1], to: [.5, .59, 1] },
  // from the wreck out to the flying violins
  3: { src: 'img/gags/mac_19_04.avif', from: [.56, .635, 1.22], to: [.5, .55, 1] },
  4: { src: 'img/gags/mac_19_05.avif', from: [.64, .46, 1.22], to: [.5, .46, 1], say: [['Simply sublime! So bold! So visceral! Encore!', .24, .27, .42, .45]] },
  // the rose and the tissue fall, and we fall with them
  5: { src: 'img/gags/mac_19_06.avif', from: [.5, .345, 1], to: [.5, .62, 1.4] },
  // from the lettering down to the glove
  6: { src: 'img/gags/mac_19_07.avif', from: [.5, .345, 1], to: [.5, .62, 1.05] },
};
/* Gag 20, the Séance of Madame Herpes: Edward Gorey's pen and ink. Every picture has a strip at the bottom that the caption covers. TWIST-POP!! and LMAO are drawn in. */
window.MacabrePainted.mac_20 = {
  // from the whole parlor in to the medium
  0: { src: 'img/gags/mac_20_01.avif', from: [.5, .5, 1], to: [.52, .42, 1.3] },
  1: { src: 'img/gags/mac_20_02.avif', from: [.5, .52, 1.2], to: [.5, .44, 1], say: [['GIVE US A SIGN FROM BEYOND THE GRAVE!', .17, .29, .42, .5]] },
  // from the splinters up to the poor devil
  2: { src: 'img/gags/mac_20_03.avif', from: [.5, .48, 1.06], to: [.5, .39, 1], say: [['OH GOD—IT’S GOT MY BALL BEARINGS!!', .2, .2, .445, .27]] },
  3: { src: 'img/gags/mac_20_04.avif', from: [.5, .381, 1.08], to: [.5, .356, 1] },
  // from the ceiling down through the rain to the umbrella
  4: { src: 'img/gags/mac_20_05.avif', from: [.5, .345, 1], to: [.5, .65, 1] },
  5: { src: 'img/gags/mac_20_06.avif', from: [.457, .459, 1.13], to: [.5, .47, 1] },
  // from the coins out to what is left of Wedgie
  6: { src: 'img/gags/mac_20_07.avif', from: [.516, .518, 1.13], to: [.55, .56, 1] },
};
/* Gag 25, The Gender Reveal Party: decorated sheet cakes after the Wilton yearbooks. No strips, the pictures fill the frame. */
window.MacabrePainted.mac_25 = {
  0: { src: 'img/gags/mac_25_01.avif', from: [.47, .44, 1.12], to: [.5, .46, 1], say: [['BOY OR GIRL?! LIGHT THE 80 POUNDS OF TANNERITE, HONEY!', .625, .135, .6, .36]] },
  // closer and closer to the fuse
  1: { src: 'img/gags/mac_25_02.avif', from: [.5, .5, 1], to: [.5, .5, 1.08] },
  2: { src: 'img/gags/mac_25_03.avif', from: [.5, .51, 1.5], to: [.5, .57, 1], bang: ['KA-BOOM!!', .73, .33, .85] },
  // from one burning bear out over the neighborhood
  3: { src: 'img/gags/mac_25_04.avif', from: [.429, .464, 1.25], to: [.5, .5, 1] },
  4: { src: 'img/gags/mac_25_05.avif', from: [.5, .46, 1.6], to: [.5, .45, 1] },
  // along the banner, the word comes last
  5: { src: 'img/gags/mac_25_06.avif', from: [.436, .474, 1.25], to: [.5, .48, 1] },
  6: { src: 'img/gags/mac_25_07.avif', from: [.5, .48, 1.2], to: [.5, .53, 1] },
};
/* Gag 26, The Casting Couch Audition: a black and white rubber hose cartoon, after Fleischer, 1931. No strips. */
window.MacabrePainted.mac_26 = {
  0: { src: 'img/gags/mac_26_01.avif', from: [.506, .511, 1.13], to: [.5, .53, 1] },
  1: { src: 'img/gags/mac_26_02.avif', from: [.5, .52, 1.06], to: [.5, .52, 1], say: [['There is no actual job, pal—now show us that intake hose!', .78, .19, .425, .645]] },
  // the lamp comes closer
  2: { src: 'img/gags/mac_26_03.avif', from: [.5, .53, 1], to: [.5, .6, 1.5] },
  3: { src: 'img/gags/mac_26_04.avif', from: [.5, .47, 1.25], to: [.5, .5, 1], bang: ['40,000 VOLTS!', .5, .235, .8] },
  // from one skeleton over to the other
  4: { src: 'img/gags/mac_26_05.avif', from: [.457, .515, 1.13], to: [.5, .53, 1] },
  // the intern zooms in, and so do we
  5: { src: 'img/gags/mac_26_06.avif', from: [.42, .48, 1.15], to: [.76, .49, 1.95] },
  6: { src: 'img/gags/mac_26_07.avif', from: [.5, .52, 1.45], to: [.5, .52, 1] },
};
/* Gag 29, Detective Fluffer & The Serial Sucker: a cheap puppet film of 1949, after The Third Man. Every picture has a strip at the bottom that the caption covers. The tape and CASE CLOSED are in the pictures. */
window.MacabrePainted.mac_29 = {
  // from the shadow down to the tape
  0: { src: 'img/gags/mac_29_01.avif', from: [.5, .491, 1.05], to: [.5, .508, 1] },
  1: { src: 'img/gags/mac_29_02.avif', from: [.5, .5, 1.2], to: [.5, .44, 1], say: [['Third victim this week. Sucked the chrome clean off his pelvis.', .5, .14, .73, .4]] },
  // from the coat over to the rookie
  2: { src: 'img/gags/mac_29_03.avif', from: [.5, .38, 1], to: [.58, .52, 1.15] },
  // from her face over to what is behind her
  3: { src: 'img/gags/mac_29_04.avif', from: [.32, .42, 1.35], to: [.56, .44, 1.08] },
  4: { src: 'img/gags/mac_29_05.avif', from: [.46, .47, 1.12], to: [.5, .4, 1], say: [['TIME TO GET SUCKED DRY, DETECTIVE!!', .2, .13, .545, .32]] },
  // from the three holes in her pocket over to the three holes in his head
  5: { src: 'img/gags/mac_29_06.avif', from: [.43, .525, 1.18], to: [.56, .46, 1.05] },
  // from the hose up to the cigarette
  6: { src: 'img/gags/mac_29_07.avif', from: [.42, .6, 1.1], to: [.56, .4, 1] },
  // from what is left of the Sucker up to the avenue, where she walks off
  7: { src: 'img/gags/mac_29_08.avif', from: [.413, .478, 1.13], to: [.5, .4, 1] },
};
/* Gag 30, Cooking with Hannibal Chode: the filthy puppets of Meet the Feebles (1989). Pictures 2, 3 and 5 have a strip at the bottom that the caption covers. All signs are in the pictures. */
window.MacabrePainted.mac_30 = {
  // from the title over to the chef
  0: { src: 'img/gags/mac_30_01.avif', from: [.468, .454, 1.13], to: [.52, .47, 1] },
  // from the roast up to the cook
  1: { src: 'img/gags/mac_30_02.avif', from: [.46, .56, 1.25], to: [.52, .42, 1], say: [['I THOUGHT I WAS A GUEST JUDGE!! UNTIE ME!!', .3, .2, .48, .46]] },
  // out from the slices to his eyes
  2: { src: 'img/gags/mac_30_03.avif', from: [.43, .52, 1.15], to: [.5, .53, 1], bang: ['JULIENNED!', .27, .36, .8] },
  3: { src: 'img/gags/mac_30_04.avif', from: [.5, .5, 1.3], to: [.52, .43, 1] },
  // from the nut out to the bliss
  4: { src: 'img/gags/mac_30_05.avif', from: [.56, .54, 1.45], to: [.52, .44, 1], say: [['If you don’t have fresh robot balls, store-bought is fine!', .17, .22, .44, .42]] },
  5: { src: 'img/gags/mac_30_06.avif', from: [.47, .45, 1.35], to: [.52, .47, 1] },
  // from the guest over to the cook behind him
  6: { src: 'img/gags/mac_30_07.avif', from: [.494, .522, 1.13], to: [.52, .485, 1] },
};
/* Gag 31, the Rollercoaster Decapitation: Keith Haring's murals. Every picture has a strip at the bottom that the caption covers. STRIKE!! and all signs are painted in. */
window.MacabrePainted.mac_31 = {
  // from the sign down to the four of them
  0: { src: 'img/gags/mac_31_01.avif', from: [.5, .345, 1], to: [.5, .46, 1.05] },
  // from the train over to the beam
  1: { src: 'img/gags/mac_31_02.avif', from: [.486, .413, 1.13], to: [.56, .42, 1] },
  // from the friends up to Fluffer and what is coming
  2: { src: 'img/gags/mac_31_03.avif', from: [.5, .5, 1.12], to: [.5, .345, 1] },
  // from the seats up to the skittles
  3: { src: 'img/gags/mac_31_04.avif', from: [.5, .52, 1], to: [.5, .345, 1] },
  // from the drenched rows down to the four who did it
  4: { src: 'img/gags/mac_31_05.avif', from: [.5, .345, 1], to: [.5, .6, 1.05] },
  // from the photo down to the price
  5: { src: 'img/gags/mac_31_06.avif', from: [.5, .491, 1.06], to: [.5, .508, 1] },
  6: { src: 'img/gags/mac_31_07.avif', from: [.427, .43, 1.13], to: [.5, .42, 1] },
};
/* Gag 32, Cyber-Yakuza Debt Collection: Cowboy Bebop, 1998. Every picture has a strip at the bottom that the caption covers. OOPS!! and DEBT PAID IN FULL are in the pictures. The frame draws a black bar over the top tenth. */
window.MacabrePainted.mac_32 = {
  // from the poor turnip up to the Boss
  0: { src: 'img/gags/mac_32_01.avif', from: [.52, .398, 1.08], to: [.5, .373, 1], say: [['You owe the syndicate 500,000 yen, lint-boy. You know the traditional apology.', .27, .24, .628, .315]] },
  // down the blade to the smallest leaf
  1: { src: 'img/gags/mac_32_02.avif', from: [.45, .44, 1], to: [.48, .69, 1.1] },
  // from the sneeze over to what it did
  2: { src: 'img/gags/mac_32_03.avif', from: [.45, .36, 1], to: [.58, .53, 1.15] },
  3: { src: 'img/gags/mac_32_04.avif', from: [.436, .452, 1.13], to: [.54, .4, 1] },
  // up the geyser
  4: { src: 'img/gags/mac_32_05.avif', from: [.45, .6, 1.2], to: [.5, .335, 1] },
  5: { src: 'img/gags/mac_32_06.avif', from: [.64, .5, 1.25], to: [.5, .42, 1], say: [['Jesus Christ man, I just wanted the tip! Keep the money!', .24, .26, .562, .455]] },
  // from the bow down to the plate
  6: { src: 'img/gags/mac_32_07.avif', from: [.5, .474, 1.04], to: [.5, .508, 1] },
};
/* Gag 33, Haunted Gloryhole of Whitechapel: scissor cuts after Lotte Reiniger. All pictures but the fourth have a strip at the bottom that the caption covers. The signs are cut into the paper. */
window.MacabrePainted.mac_33 = {
  0: { src: 'img/gags/mac_33_01.avif', from: [.4, .42, 1], to: [.68, .44, 1.25] },
  // from the hat down to the knob
  1: { src: 'img/gags/mac_33_02.avif', from: [.58, .36, 1.05], to: [.56, .56, 1], say: [['Tally-ho! Mind the brass polish, darling!', .82, .25, .77, .39]] },
  // from the knob out to Jack
  2: { src: 'img/gags/mac_33_03.avif', from: [.49, .48, 1.25], to: [.56, .46, 1] },
  3: { src: 'img/gags/mac_33_04.avif', from: [.36, .4, 1.15], to: [.5, .43, 1], bang: ['GOOD HEAVENS!!', .53, .2, .9] },
  4: { src: 'img/gags/mac_33_05.avif', from: [.5, .62, 1.45], to: [.5, .57, 1] },
  5: { src: 'img/gags/mac_33_06.avif', from: [.5, .43, 1.35], to: [.5, .5, 1] },
  // from the queue over to the shears
  6: { src: 'img/gags/mac_33_07.avif', from: [.491, .471, 1.13], to: [.56, .388, 1] },
};
/* Gag 36, Midnight at the Velvet Lint: living groceries in the manner of Sausage Party (2016). No strips, the pictures fill the frame. */
window.MacabrePainted.mac_36 = {
  // from the sign out to the store
  0: { src: 'img/gags/mac_36_01.avif', from: [.5, .43, 1.6], to: [.5, .58, 1] },
  // from Cougar along Pervert Row
  1: { src: 'img/gags/mac_36_02.avif', from: [.45, .544, 1.13], to: [.5, .57, 1] },
  2: { src: 'img/gags/mac_36_03.avif', from: [.5, .44, 1.5], to: [.5, .48, 1], bang: ['PING-SNAP!', .71, .255, .7] },
  3: { src: 'img/gags/mac_36_04.avif', from: [.58, .5, 1.2], to: [.5, .53, 1] },
  // closer and closer to her smile
  4: { src: 'img/gags/mac_36_05.avif', from: [.5, .58, 1], to: [.48, .56, 1.45] },
  5: { src: 'img/gags/mac_36_06.avif', from: [.431, .534, 1.13], to: [.5, .53, 1], say: [['Best lap dance in Dust City. Worth every buck.', .5, .24, .725, .655]] },
  6: { src: 'img/gags/mac_36_07.avif', from: [.461, .587, 1.13], to: [.52, .58, 1] },
  7: { src: 'img/gags/mac_36_08.avif', from: [.5, .5, 1.1], to: [.5, .56, 1] },
};
/* Gag 37, the Bachelorette Party Bus: a Baltimore album quilt of about 1850. Every picture has a strip at the bottom that the caption covers. BRIDE TRIBE!!, LOW BRIDGE, WOOO-SPLAT! and WEDDING OFF are sewn into the pictures. */
window.MacabrePainted.mac_37 = {
  // from the balloons down to the banner and the eagle
  0: { src: 'img/gags/mac_37_01.avif', from: [.5, .345, 1], to: [.52, .56, 1] },
  1: { src: 'img/gags/mac_37_02.avif', from: [.554, .345, 1.12], to: [.57, .41, 1.17], say: [['WOOOOOO!! NASHVILLE HERE WE COME, BITCHES!!', .86, .43, .65, .5]] },
  // from the bride over to what is coming
  2: { src: 'img/gags/mac_37_03.avif', from: [.413, .466, 1.13], to: [.5, .47, 1] },
  // from the words down to the stripe
  3: { src: 'img/gags/mac_37_04.avif', from: [.58, .345, 1.05], to: [.5, .53, 1] },
  // from the bar up to the windows
  4: { src: 'img/gags/mac_37_05.avif', from: [.5, .6, 1.2], to: [.5, .46, 1], say: [['OMG WHERE DID FLUFFER GO?! MORE SHOTS!!', .42, .18, .245, .43]] },
  // from the driver up to the veil and the bus
  5: { src: 'img/gags/mac_37_06.avif', from: [.52, .47, 1.35], to: [.5, .36, 1] },
  // from the wreath down to the dance
  6: { src: 'img/gags/mac_37_07.avif', from: [.5, .441, 1.03], to: [.5, .508, 1] },
};
/* Gag 39, the Victorian Iron Maiden Orgy: Aubrey Beardsley's pen and ink. Every picture has a strip at the bottom that the caption covers. KLANG!!, PFFN-APPLFF!! and PINEAPPLE. are drawn in. */
window.MacabrePainted.mac_39 = {
  // from the company over to the casket
  0: { src: 'img/gags/mac_39_01.avif', from: [.451, .46, 1.13], to: [.52, .46, 1] },
  1: { src: 'img/gags/mac_39_02.avif', from: [.5, .36, 1], to: [.55, .47, 1.05], say: [['A little tighter, Lady Cougar! Wait—not THAT tight—', .18, .2, .5, .48]] },
  // along the laces to the door
  2: { src: 'img/gags/mac_39_03.avif', from: [.441, .423, 1.13], to: [.55, .34, 1] },
  // from the serene head down to the poor devil
  3: { src: 'img/gags/mac_39_04.avif', from: [.47, .356, 1.04], to: [.5, .424, 1] },
  // down the river
  4: { src: 'img/gags/mac_39_05.avif', from: [.5, .345, 1], to: [.5, .56, 1] },
  5: { src: 'img/gags/mac_39_06.avif', from: [.403, .483, 1.13], to: [.52, .6, 1], say: [['Well, at least he came before he went. Butler, fetch the mop!', .72, .2, .45, .55]] },
  // from the pineapple down to the contract
  6: { src: 'img/gags/mac_39_07.avif', from: [.54, .441, 1.04], to: [.55, .525, 1.05] },
};
/* Gag 40, the Akira Bike Slide. Scene 2 is a real animated film, made in Gemini: 120 drawings, 24 a second, 5 seconds. The caption is short so that the scene is over when the film is. */
window.MacabrePainted.mac_40 = {
  0: { src: 'img/gags/mac_40_01.avif', from: [.5, .5, 1], to: [.5, .48, 1.12] },
  1: { src: 'img/gags/mac_40_02.avif', film: ['mac_40_02', 120, 24], from: [.485, .42, 1.22], to: [.55, .4, 1], hits: [[1.05, 'slash', 6], [1.18, 'crash', 9]] },
  2: { src: 'img/gags/mac_40_03.avif', from: [.5, .5, 1], to: [.5, .5, 1.15], bang: ['LEGO!!', .2, .36, .8] },
  3: { src: 'img/gags/mac_40_04.avif', from: [.5, .5, 1], to: [.42, .5, 1.2] },
  4: { src: 'img/gags/mac_40_05.avif', from: [.5, .3, 1.35], to: [.5, .28, 1.15] },
  5: { src: 'img/gags/mac_40_06.avif', from: [.5, .5, 1], to: [.5, .62, 1.12] },
  6: { src: 'img/gags/mac_40_07.avif', from: [.5, .6, 1], to: [.46, .62, 1.15] }
};
/* Gag 42, Cement Shoes at Floater Harbor: wire figures after Alexander Calder. Only the power cord is red. Every picture has a strip at the bottom that the caption covers. */
window.MacabrePainted.mac_42 = {
  // along the cord to the bucket
  0: { src: 'img/gags/mac_42_01.avif', from: [.34, .46, 1.3], to: [.6, .375, 1] },
  // from the Don down to the bucket
  1: { src: 'img/gags/mac_42_02.avif', from: [.62, .345, 1.05], to: [.48, .47, 1], say: [['Nothing personal, kid. Just business. Say hi to Hoffa.', .42, .22, .69, .2]] },
  2: { src: 'img/gags/mac_42_03.avif', from: [.477, .465, 1.13], to: [.56, .47, 1] },
  // from the victim down to the block
  3: { src: 'img/gags/mac_42_04.avif', from: [.431, .388, 1.13], to: [.5, .41, 1], say: [['WAIT—MY CORD!! OH MOTHERFUUUUCK!!', .5, .15, .347, .33]] },
  4: { src: 'img/gags/mac_42_05.avif', from: [.46, .5, 1.35], to: [.5, .43, 1] },
  5: { src: 'img/gags/mac_42_06.avif', from: [.453, .413, 1.13], to: [.52, .42, 1] },
  6: { src: 'img/gags/mac_42_07.avif', from: [.429, .385, 1.13], to: [.52, .43, 1], say: [['Grab the cannoli, let’s get the hell outta here.', .58, .17, .665, .43]] },
  7: { src: 'img/gags/mac_42_08.avif', from: [.66, .42, 1.35], to: [.56, .5, 1] },
};
/* Gag 43, the Discount Dental Cleaning: Hergé's clear line. Every picture has a strip at the bottom that the caption covers. VROOOOM!!, ZRRRR-GUSH! and all signs are drawn in. */
window.MacabrePainted.mac_43 = {
  // from the sign down to the patient
  0: { src: 'img/gags/mac_43_01.avif', from: [.5, .424, 1], to: [.5, .474, 1] },
  1: { src: 'img/gags/mac_43_02.avif', from: [.46, .48, 1.16], to: [.455, .43, 1.1], say: [['You’re just gonna feel a tiny pinch—and massive arterial loss.', .2, .22, .39, .425]] },
  // from the ears up to the noise
  2: { src: 'img/gags/mac_43_03.avif', from: [.5, .56, 1.05], to: [.5, .345, 1] },
  3: { src: 'img/gags/mac_43_04.avif', from: [.5, .391, 1.13], to: [.5, .36, 1] },
  // from the chair out to the dentist and the goldfish
  4: { src: 'img/gags/mac_43_05.avif', from: [.5, .38, 1], to: [.5, .56, 1], say: [['Tsk, tsk. Your gums are only bleeding because you don’t floss enough.', .605, .3, .4, .46]] },
  // from the toothbrush to the bill
  5: { src: 'img/gags/mac_43_06.avif', from: [.53, .448, 1.21], to: [.55, .43, 1.08] },
  // from the next patients over to the door
  6: { src: 'img/gags/mac_43_07.avif', from: [.456, .482, 1.18], to: [.56, .55, 1.05] },
};
/* Gag 45, The Aristocrat's Banquet: a homemade costume drama in a basement, after Be Kind Rewind (2008). No strips. */
window.MacabrePainted.mac_45 = {
  // from the noble faces out to the water heater and the ping-pong table
  0: { src: 'img/gags/mac_45_01.avif', from: [.5, .549, 1.13], to: [.5, .56, 1] },
  1: { src: 'img/gags/mac_45_02.avif', from: [.5, .56, 1.1], to: [.5, .58, 1], say: [['A toast to raw, unprotected aristocratic passion!', .2, .36, .44, .645]] },
  2: { src: 'img/gags/mac_45_03.avif', from: [.44, .44, 1.45], to: [.5, .54, 1] },
  3: { src: 'img/gags/mac_45_04.avif', from: [.5, .515, 1.13], to: [.5, .53, 1] },
  // from the straight faces down to the one in the soup
  4: { src: 'img/gags/mac_45_05.avif', from: [.5, .53, 1.1], to: [.5, .575, 1], say: [['Mmm, delightfully robust broth tonight! Pass the Gruyère!', .05, .27, .32, .385]] },
  5: { src: 'img/gags/mac_45_06.avif', from: [.5, .43, 1.5], to: [.5, .51, 1] },
  // from the dessert out to the bow
  6: { src: 'img/gags/mac_45_07.avif', from: [.504, .599, 1.13], to: [.5, .58, 1] },
};
/* Gag 46, the Kaiju Proctology Exam: Destroy All Monsters, 1968. Every picture has a strip at the bottom that the caption covers. MAXIMUM CLENCH!, DO NOT BOOP and TOKYO SAVED are in the pictures. */
window.MacabrePainted.mac_46 = {
  // from the crushed trams up to his face
  0: { src: 'img/gags/mac_46_01.avif', from: [.52, .381, 1.06], to: [.5, .339, 1], bang: ['KAIJU ASS!!', .3, .41, 1] },
  1: { src: 'img/gags/mac_46_02.avif', from: [.56, .37, 1.3], to: [.5, .44, 1], say: [['TELL MY WIFE I’M GOING IN DRY—WAIT, NO, FULL LUBE!', .17, .2, .47, .4]] },
  // from the sign down to the jet, and in we go
  2: { src: 'img/gags/mac_46_03.avif', from: [.5, .335, 1], to: [.5, .56, 1.2] },
  // from the warning to the nose
  3: { src: 'img/gags/mac_46_04.avif', from: [.5, .508, 1], to: [.56, .525, 1.1] },
  // from the blast up to the jet
  4: { src: 'img/gags/mac_46_05.avif', from: [.5, .373, 1.06], to: [.5, .335, 1], bang: ['PROSTATE CLEAR!!', .8, .39, .95] },
  5: { src: 'img/gags/mac_46_06.avif', from: [.5, .441, 1.06], to: [.5, .335, 1] },
  6: { src: 'img/gags/mac_46_07.avif', from: [.5, .4, 1.12], to: [.5, .46, 1] },
};
/* Gag 47, the Hot Tub Time-Share Pitch: John Hinde's holiday-camp postcards. Every picture has a strip at the bottom that the caption covers. */
window.MacabrePainted.mac_47 = {
  // from the host down to the padlock
  0: { src: 'img/gags/mac_47_01.avif', from: [.5, .381, 1], to: [.5, .483, 1] },
  1: { src: 'img/gags/mac_47_02.avif', from: [.385, .38, 1.3], to: [.41, .41, 1.2], say: [['You’re basically LOSING money if you don’t sign in blood!', .14, .14, .27, .26]] },
  // from the reflection out to the toaster on the edge
  2: { src: 'img/gags/mac_47_03.avif', from: [.36, .42, 1.45], to: [.5, .47, 1] },
  // from the toaster up to the four of them
  3: { src: 'img/gags/mac_47_04.avif', from: [.5, .39, 1.06], to: [.5, .36, 1], bang: ['220 VOLTS!!', .5, .56, .95] },
  4: { src: 'img/gags/mac_47_05.avif', from: [.5, .36, 1.5], to: [.5, .5, 1] },
  5: { src: 'img/gags/mac_47_06.avif', from: [.52, .4, 1.1], to: [.5, .4, 1], bang: ['NO REFUNDS!', .38, .215, .85] },
  6: { src: 'img/gags/mac_47_07.avif', from: [.5, .345, 1], to: [.5, .43, 1] },
};
/* Gag 48, Midnight at Spank's Emporium: op art after Vasarely and Riley. All pictures but the fifth have a strip at the bottom that the caption covers. The signs are painted in. */
window.MacabrePainted.mac_48 = {
  // from the goods out to the whole shop
  0: { src: 'img/gags/mac_48_01.avif', from: [.481, .419, 1.13], to: [.5, .4, 1] },
  // from the clerk over to the door
  1: { src: 'img/gags/mac_48_02.avif', from: [.457, .55, 1.13], to: [.54, .56, 1], say: [['Hello? Who left the Turbo-Sybian plugged into the 440V breaker?!', .24, .3, .33, .435]] },
  2: { src: 'img/gags/mac_48_03.avif', from: [.5, .44, 1.45], to: [.5, .46, 1] },
  // from the dial up to the victim
  3: { src: 'img/gags/mac_48_04.avif', from: [.439, .5, 1.13], to: [.5, .47, 1], bang: ['MAXIMUM RPM!!', .2, .42, .85] },
  4: { src: 'img/gags/mac_48_05.avif', from: [.5, .5, 1.6], to: [.5, .48, 1] },
  // from the glove over to the machine
  5: { src: 'img/gags/mac_48_06.avif', from: [.5, .398, 1.06], to: [.55, .388, 1] },
  6: { src: 'img/gags/mac_48_07.avif', from: [.5, .44, 1.3], to: [.5, .47, 1] },
};
/* The telenovelas: their pictures, cameras, balloons and bursts. Scenes are counted from 0 here and from 1 in the names of the files. */

/* 50, Las Dos Trofeos: Frida Kahlo, oil on tin. */
window.MacabrePainted.mac_50 = {
  // 1. The title: from his face back to both of them and the ribbon
  0: { src: 'img/gags/mac_50_01.avif', from: [.511, .437, 1.13], to: [.5, .4, 1] },
  // 2. The living room: from the hands up to the happy couple
  1: { src: 'img/gags/mac_50_02.avif', from: [.5, .64, 1.5], to: [.5, .41, 1] },
  // 3. The kitchen: exactly the same move, with the other one
  2: { src: 'img/gags/mac_50_03.avif', from: [.5, .62, 1.5], to: [.5, .41, 1] },
  // 4. The door: in between them, to the one who is leaving
  3: { src: 'img/gags/mac_50_04.avif', from: [.5, .44, 1], to: [.5, .5, 1.3], say: [['¿¡TÚ!?', .46, .24, .405, .46], ['¿¡TÚ!?', .545, .33, .6, .47, 9, 1.1]] },
  // 5. The excuse: from the monkey, who cannot look, to him
  4: { src: 'img/gags/mac_50_05.avif', from: [.537, .403, 1.13], to: [.5, .42, 1], say: [['Puedo explicarlo: estaban al dos por uno.', .5, .13, .44, .345, 9, 1.8]] },
  // 6. The limeade
  5: { src: 'img/gags/mac_50_06.avif', from: [.5, .42, 1.13], to: [.5, .45, 1], bang: ['¡SPLASH!', .5, .15, .9] },
  // 7. To be continued: from him back to the two who leave
  6: { src: 'img/gags/mac_50_07.avif', from: [.46, .455, 1.13], to: [.5, .47, 1] }
};

/* 51, La Suegra: Alebrijes (carved, painted wooden figures from Oaxaca). */
window.MacabrePainted.mac_51 = {
  // 1. The title: from the sign up to her
  0: { src: 'img/gags/mac_51_01.avif', from: [.5, .518, 1.13], to: [.5, .47, 1] },
  // 2. Fourteen suitcases: from her face back to the tower and the two who are looking
  1: { src: 'img/gags/mac_51_02.avif', from: [.45, .33, 1.5], to: [.5, .4, 1] },
  // 3. The white glove: from the finger back to the daughter-in-law
  2: { src: 'img/gags/mac_51_03.avif', from: [.513, .522, 1.13], to: [.5, .5, 1] },
  // 4. The verdict: from her down to the daughter-in-law
  3: { src: 'img/gags/mac_51_04.avif', from: [.44, .43, 1.12], to: [.5, .585, 1], say: [['¡Ni una mota de polvo! ¿Y tú te dices pelusa?', .66, .2, .46, .44]] },
  // 5. The son
  4: { src: 'img/gags/mac_51_05.avif', from: [.52, .56, 1.12], to: [.5, .53, 1], say: [['Mamá, por favor…', .67, .3, .605, .69, 1.9], ['A mi hijo lo eduqué entre el polvo, como Dios manda.', .6, .24, .43, .46, 9, 2]] },
  // 6. The master bedroom: from the queen back to the shoebox
  5: { src: 'img/gags/mac_51_06.avif', from: [.487, .386, 1.13], to: [.5, .41, 1] },
  // 7. To be continued
  6: { src: 'img/gags/mac_51_07.avif', from: [.5, .451, 1.13], to: [.5, .47, 1] }
};

/* 52, Lágrimas de Terciopelo: old velvet marionettes on a toy stage. */
window.MacabrePainted.mac_52 = {
  // 1. The title: from the bride back to the banner
  0: { src: 'img/gags/mac_52_01.avif', from: [.457, .423, 1.13], to: [.5, .42, 1] },
  // 2. The altar: from the priest back to everybody
  1: { src: 'img/gags/mac_52_02.avif', from: [.509, .474, 1.13], to: [.5, .5, 1] },
  // 3. I object: in on the one who objects
  2: { src: 'img/gags/mac_52_03.avif', from: [.5, .43, 1], to: [.6, .42, 1.25], say: [['¡YO ME OPONGO!', .62, .15, .67, .32]] },
  // 4. The photograph: from the photograph back to him
  3: { src: 'img/gags/mac_52_04.avif', from: [.529, .4, 1.13], to: [.5, .42, 1], say: [['¡No pueden casarse! ¡Son hermanos!', .16, .22, .32, .34, 9, 1.6]] },
  // 5. Half: in on the two faces; the second line comes from outside the picture
  4: { src: 'img/gags/mac_52_05.avif', from: [.5, .45, 1], to: [.53, .46, 1.3], say: [['¿Una pelusa y una aspiradora?', .15, .24, .34, .42, 2.5], ['Medios hermanos.', .8, .22, .9, .34, 9, 2.7]] },
  // 6. The priest: from him over to the altar boy
  5: { src: 'img/gags/mac_52_06.avif', from: [.457, .422, 1.13], to: [.5, .43, 1], say: [['Yo… también soy su hermano.', .5, .17, .385, .33, 9], ['Y yo.', .69, .27, .745, .43, 9, 2.4]] },
  // 7. Everybody: from the two in the middle back to the whole stage
  6: { src: 'img/gags/mac_52_07.avif', from: [.493, .453, 1.13], to: [.5, .44, 1], bang: ['¡Y YO!', .36, .16, .85, 1.7, 2.4] },
  // 8. To be continued: from the button eyes back to the vase
  7: { src: 'img/gags/mac_52_08.avif', from: [.489, .478, 1.13], to: [.5, .5, 1] }
};

/* 53, El Testamento: an Aztec and Mixtec painted codex. */
window.MacabrePainted.mac_53 = {
  // 1. The title: from the patriarch over to the family and the title
  0: { src: 'img/gags/mac_53_01.avif', from: [.483, .454, 1.05], to: [.5, .455, 1] },
  // 2. The family gathers: along the row, to the notary
  1: { src: 'img/gags/mac_53_02.avif', from: [.456, .535, 1.28], to: [.56, .53, 1.15] },
  // 3. He came too: from him back to the three who fall over
  2: { src: 'img/gags/mac_53_03.avif', from: [.544, .469, 1.13], to: [.5, .49, 1], say: [['No estoy muerto. Solo quería verles las caras.', .26, .2, .47, .43, 9, 1.4]] },
  // 4. The list: along the gifts, in the order of the caption
  3: { src: 'img/gags/mac_53_04.avif', from: [.45, .58, 1.14], to: [.55, .58, 1.14] },
  // 5. The last line: from the notary to the three who hear it
  4: { src: 'img/gags/mac_53_05.avif', from: [.458, .374, 1.13], to: [.5, .4, 1], say: [['«Y todo lo demás… a la pelusa que vive debajo del sofá.»', .4, .1, .235, .27, 3]], bang: ['¿¡QUÉ!?', .73, .15, 1, 3.1, 2] },
  // 6. Chucho: from the sofa, along his footprints, to him and his riches
  5: { src: 'img/gags/mac_53_06.avif', from: [.481, .557, 1.06], to: [.5, .55, 1] },
  // 7. To be continued: from the two who ride back to the three who carry
  6: { src: 'img/gags/mac_53_07.avif', from: [.56, .36, 1.5], to: [.5, .44, 1] }
};

/* 54, La Carta: Lotería cards. The names on the cards are half the joke: every camera ends where they clear the caption. */
window.MacabrePainted.mac_54 = {
  // 1. The title: from the soldier back to all three
  0: { src: 'img/gags/mac_54_01.avif', from: [.454, .503, 1.13], to: [.5, .52, 1] },
  // 2. It arrives
  1: { src: 'img/gags/mac_54_02.avif', from: [.454, .503, 1.13], to: [.5, .52, 1] },
  // 3. No glasses: her line goes away in time for the third card
  2: { src: 'img/gags/mac_54_03.avif', from: [.441, .496, 1.13], to: [.5, .52, 1], say: [['¡Es su letra! Léamela, joven, que no traigo mis lentes.', .5, .2, .315, .4, 3.3]] },
  // 4. No breakfast: along the cards
  3: { src: 'img/gags/mac_54_04.avif', from: [.446, .535, 1.12], to: [.554, .535, 1.12] },
  // 5. Three seconds: all three, then in on the last one
  4: { src: 'img/gags/mac_54_05.avif', from: [.5, .52, 1], to: [.554, .53, 1.12], bang: ['¡GLUP!', .505, .245, .85] },
  // 6. What did it say
  5: { src: 'img/gags/mac_54_06.avif', from: [.42, .47, 1.18], to: [.5, .48, 1], say: [['¿Qué decía?', .31, .2, .315, .42, 1.8], ['Sabía a arrepentimiento. Y a pegamento.', .69, .2, .58, .45, 9, 1.9]] },
  // 7. To be continued: along the cards
  6: { src: 'img/gags/mac_54_07.avif', from: [.446, .53, 1.12], to: [.554, .53, 1.12] }
};

/* 55, El Hijo del Plomero: Talavera tile mural. */
window.MacabrePainted.mac_55 = {
  // 1. The title
  0: { src: 'img/gags/mac_55_01.avif', from: [.5, .39, 1.15], to: [.5, .415, 1] },
  // 2. Lunch: from the casserole over to the son
  1: { src: 'img/gags/mac_55_02.avif', from: [.452, .451, 1.13], to: [.5, .47, 1], say: [['Mamá… quiero ser plomero.', .6, .22, .715, .57, 9, 1.3]] },
  // 3. The casserole: from the pieces up to her
  2: { src: 'img/gags/mac_55_03.avif', from: [.5, .6, 1.15], to: [.47, .5, 1.08], say: [['¡Plomero NO! ¡Cualquier cosa menos plomero!', .7, .26, .475, .47, 9, 1.4]], bang: ['¡CRASH!', .68, .47, 1] },
  // 4. Sacrifices: from the storm to the diploma
  3: { src: 'img/gags/mac_55_04.avif', from: [.45, .478, 1.13], to: [.5, .5, 1], say: [['¡Te di estudios! ¡Te di gafas!', .68, .2, .59, .48]] },
  // 5. A knock at the door: from the plumber's best side back to all of him
  4: { src: 'img/gags/mac_55_05.avif', from: [.45, .4, 1.7], to: [.5, .47, 1] },
  // 6. The goggles: from the plumber back to the family resemblance
  5: { src: 'img/gags/mac_55_06.avif', from: [.546, .517, 1.13], to: [.5, .52, 1], say: [['Señora… ese muchacho tiene mis gafas.', .54, .17, .625, .47, 2.7], ['¿¡Papá!?', .47, .24, .367, .6, 9, 2.9]] },
  // 7. To be continued: from the two who leave to the one who stays
  6: { src: 'img/gags/mac_55_07.avif', from: [.546, .484, 1.13], to: [.5, .5, 1], say: [['¿Y yo de quién soy?', .4, .28, .455, .5, 9, 1.8]] }
};

/* 56, No Quiero Ser Aspiradora: Claymation. */
window.MacabrePainted.mac_56 = {
  // 1. The title: from the title down to the four generations (the picture has a soft strip above it, so that the title clears the chip in the corner)
  0: { src: 'img/gags/mac_56_01.avif', from: [.5, .358, 1.18], to: [.5, .475, 1] },
  // 2. Sunday: in on Minito, who has something to say
  1: { src: 'img/gags/mac_56_02.avif', from: [.5, .42, 1], to: [.4, .42, 1.22] },
  // 3. He says it
  2: { src: 'img/gags/mac_56_03.avif', from: [.5, .5, 1], to: [.46, .5, 1.1], say: [['Papá, mamá… no quiero ser aspiradora.', .52, .2, .37, .64]] },
  // 4. The spoon: from her ladle to his soul
  3: { src: 'img/gags/mac_56_04.avif', from: [.38, .45, 1.25], to: [.62, .47, 1.15], bang: ['¡NO!', .56, .23, .85] },
  // 5. Four generations: up from the top of the son's head to the father and the portrait
  4: { src: 'img/gags/mac_56_05.avif', from: [.52, .59, 1.02], to: [.5, .4, 1.02], say: [['¡En esta familia hemos aspirado cuatro generaciones!', .47, .13, .42, .45, 9, 1.8]] },
  // 6. The unforgivable
  5: { src: 'img/gags/mac_56_06.avif', from: [.5, .4, 1], to: [.5, .36, 1.17], say: [['Quiero ser… ¡licuadora!', .29, .3, .43, .5]] },
  // 7. To be continued: from the son in the rain back to the father
  6: { src: 'img/gags/mac_56_07.avif', from: [.548, .429, 1.13], to: [.5, .42, 1], say: [['Para mí, tú ya no eres mi electrodoméstico.', .56, .12, .56, .46, 9, 1.8]] }
};

/* 57, El Gemelo Malvado: Picasso, the cubist portraits. */
window.MacabrePainted.mac_57 = {
  // 1. The title: from the face out to the letters (the wall above them was added, so that the title clears the chip in the corner)
  0: { src: 'img/gags/mac_57_01.avif', from: [.5, .42, 1.06], to: [.5, .37, 1] },
  // 2. Home: from her over to the door
  1: { src: 'img/gags/mac_57_02.avif', from: [.455, .457, 1.13], to: [.5, .47, 1], say: [['¡Ya llegué, mi amor!', .52, .15, .625, .41, 9, 1.2]] },
  // 3. Home again
  2: { src: 'img/gags/mac_57_03.avif', from: [.452, .48, 1.13], to: [.5, .48, 1], say: [['¡Ya llegué, mi amor!', .61, .15, .735, .36, 9, 1.4]] },
  // 4. Which one
  3: { src: 'img/gags/mac_57_04.avif', from: [.5, .43, 1.2], to: [.5, .45, 1], say: [['¡Él es el gemelo malvado!', .24, .15, .2, .4], ['¡No, él!', .735, .2, .78, .42, 9, 1.8]] },
  // 5. The question
  4: { src: 'img/gags/mac_57_05.avif', from: [.448, .461, 1.13], to: [.5, .47, 1], say: [['¿Cuál es mi color favorito?', .47, .17, .3, .48, 2.5], ['El gris.', .67, .17, .655, .42, 9, 2.7]] },
  // 6. A third time: from the three heads to the door
  5: { src: 'img/gags/mac_57_06.avif', from: [.42, .492, 1.23], to: [.55, .44, 1.1], say: [['¡Ya llegué, mi amor!', .55, .12, .685, .34, 9, 1.4]] },
  // 7. To be continued: from her out over all of them
  6: { src: 'img/gags/mac_57_07.avif', from: [.47, .42, 1.8], to: [.5, .44, 1] }
};

/* 58, El Difunto: Día de los Muertos. */
window.MacabrePainted.mac_58 = {
  // 1. The title: from the flags down to his photograph (the picture has a soft strip above it, so that the title clears the chip in the corner)
  0: { src: 'img/gags/mac_58_01.avif', from: [.5, .37, 1.04], to: [.5, .46, 1.35] },
  // 2. The altar: from the match back to everybody
  1: { src: 'img/gags/mac_58_02.avif', from: [.526, .493, 1.13], to: [.5, .48, 1] },
  // 3. He is back
  2: { src: 'img/gags/mac_58_03.avif', from: [.4, .49, 1.3], to: [.5, .5, 1], say: [['¿Otra vez el mismo pan?', .52, .2, .375, .39]] },
  // 4. Nothing pleases him: from him over to her patience
  3: { src: 'img/gags/mac_58_04.avif', from: [.458, .458, 1.13], to: [.5, .5, 1], say: [['¿Y mi tequila? Esto es agua de jamaica.', .62, .2, .355, .4, 2.6], ['En mis tiempos, las aspiradoras teníamos bolsa.', .62, .2, .355, .4, 9, 2.7]] },
  // 5. One chair too many: from the chair back to the ghost
  4: { src: 'img/gags/mac_58_05.avif', from: [.552, .425, 1.13], to: [.5, .43, 1], say: [['¿Y este quién es?', .37, .13, .235, .33, 9, 1.3], ['Es… el compadre. Me ayuda con las alfombras.', .7, .18, .65, .42, 9, 2.6]] },
  // 6. Since eighty-two: from his fury down to her
  5: { src: 'img/gags/mac_58_06.avif', from: [.46, .53, 1.1], to: [.5, .56, 1], say: [['¡Ni un año me esperaste!', .66, .13, .47, .31, 2.4], ['Tú llevabas descompuesto desde el ochenta y dos.', .8, .4, .71, .62, 9, 2.6]] },
  // 7. To be continued: from him, leaving, to the two who dance
  6: { src: 'img/gags/mac_58_07.avif', from: [.455, .454, 1.13], to: [.5, .47, 1] }
};

/* 59, El Peluquín: hyper-realistic. No camera shows the whole width: the prints have worn white edges, and they stay out of sight. */
window.MacabrePainted.mac_59 = {
  // 1. The title: from the hair back to the title
  0: { src: 'img/gags/mac_59_01.avif', from: [.491, .433, 1.09], to: [.51, .44, 1.04] },
  // 2. Not one gray hair: from the hair back to the dinner table
  1: { src: 'img/gags/mac_59_02.avif', from: [.545, .429, 1.17], to: [.5, .46, 1.04], say: [['Veinte años de casados y ni una cana.', .35, .22, .42, .5, 9, 1.6]] },
  // 3. The window: from the hair, flying, back to what it left behind
  2: { src: 'img/gags/mac_59_03.avif', from: [.523, .412, 1.17], to: [.5, .44, 1.04], bang: ['¡FFFUUUM!', .8, .2, 1] },
  // 4. The truth shines: from the bald head back to his wife
  3: { src: 'img/gags/mac_59_04.avif', from: [.482, .4, 1.17], to: [.51, .42, 1.04], say: [['¡Humberto! ¡Eres calvo!', .57, .14, .7, .31, 9, 1.4]] },
  // 5. The toupee speaks
  4: { src: 'img/gags/mac_59_05.avif', from: [.49, .5, 1.7], to: [.5, .45, 1.04], say: [['Ya no puedo callar. Humberto y yo llevamos veinte años juntos.', .6, .16, .5, .34, 9, 1.5]] },
  // 6. In our bed: from her back to him, sliding off his chair
  5: { src: 'img/gags/mac_59_06.avif', from: [.535, .442, 1.17], to: [.49, .45, 1.04], say: [['¿¡Dormías con ella puesta!? ¡En NUESTRA cama!', .47, .15, .6, .42, 9, .9]] },
  // 7. To be continued: from the one who leaves to the one with the hat
  6: { src: 'img/gags/mac_59_07.avif', from: [.547, .437, 1.17], to: [.5, .44, 1.04] }
};

/* 60, ¡Acabo de Trapear!: Otomí embroidery. */
window.MacabrePainted.mac_60 = {
  // 1. The title
  0: { src: 'img/gags/mac_60_01.avif', from: [.5, .463, 1.13], to: [.5, .5, 1] },
  // 2. Three hours: from her out over the clean floor
  1: { src: 'img/gags/mac_60_02.avif', from: [.37, .52, 1.4], to: [.5, .52, 1] },
  // 3. Six o'clock: from her glove over to the door
  2: { src: 'img/gags/mac_60_03.avif', from: [.45, .573, 1.13], to: [.5, .59, 1], say: [['¡No pases! ¡Está mojado!', .43, .3, .34, .47]] },
  // 4. The stripe: along it, from the door to the refrigerator
  3: { src: 'img/gags/mac_60_04.avif', from: [.615, .56, 1.3], to: [.385, .54, 1.3], bang: ['¡NOOO!', .53, .35, 1] },
  // 5. I am a tire
  4: { src: 'img/gags/mac_60_05.avif', from: [.5, .55, 1.04], to: [.5, .54, 1], say: [['¡Veinte años trapeando detrás de ti!', .33, .2, .35, .42], ['Es mi naturaleza, Pura. Soy… una llanta.', .625, .2, .725, .36, 9, 2.3]] },
  // 6. The judge: from her down the stripe
  5: { src: 'img/gags/mac_60_06.avif', from: [.5, .413, 1.13], to: [.5, .48, 1] },
  // 7. To be continued: from the clean half back to both
  6: { src: 'img/gags/mac_60_07.avif', from: [.45, .5, 1.13], to: [.5, .5, 1] }
};
