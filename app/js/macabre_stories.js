/* Dust-Up: the 49 cutaway gags (Macabre Moments), written by Gemini and tidied up in 8.3.
 * Each has an id, a title, a style (see macabre_styles.js), its tune in js/music, a cue, and its panels: { dur, bg, caption, sfx, shake, flash, draw(g, t, W, H, A) }.
 * The pictures are drawn on a stage of 960 by 540. Which level each one lives in, and on which cue it cuts in there, is HOME in macabre_player.js.
 */
(function () {
  'use strict';

  const STORIES = [
    /* 1. THE CLEAVER & THE WAKE (10 Panels | EC Horror Comic | extra_bunny_cleaver) */
    {
      id: 'mac_01', title: 'The Cleaver & The Wake', style: 'comic', music: 'mac_01',
      trigger: 'extra_bunny_cleaver', extraBunny: true,
      synopsis: 'An extra sacrificial dust bunny joins the level—then gets bisected out of nowhere by a falling meat cleaver, triggering a 10-panel funeral, weeping kids, inappropriate eulogy, and comfort-food wake buffet before returning straight to gameplay.',
      panels: [
        {
          dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Meet Barnaby Fluff—an extra dust bunny who was just thrilled to be invited to this level.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 320 - Math.abs(Math.sin(t * 5)) * 18, 56, { style: 'comic', color: '#e6d4be', mood: 'happy' });
            A.drawBalloon(g, 580, 170, 'Gee, I can’t wait to help! My kids are watching!', 510, 255, 'comic');
          }
        },
        {
          dur: 3.4, bg: 'default', sfx: 'cleaver', shake: 22, flash: '#c8102e',
          caption: 'OUT OF NOWHERE, a 40-pound butcher’s cleaver drops from the stratosphere and splits Barnaby straight down the taint.',
          draw(g, t, W, H, A) {
            const p = A.clamp(t * 3.8, 0, 1);
            const split = p > 0.45 ? A.ease((p - 0.45) / 0.55) : 0;
            A.drawBloodPool(g, 480, 376, 120 * split, 28 * split);
            A.drawBunny(g, 480, 326, 56, { style: 'comic', color: '#e6d4be', dead: split > 0.1, mood: 'eek', split: split * 0.9 });
            A.drawCleaver(g, 480, A.lerp(-140, 290, A.ease(Math.min(1, p * 2.1))), 1.25, 0, split > 0.1);
            if (split > 0.05) {
              A.drawBloodSpray(g, 480, 310, t - 0.12, 34, 200, 11);
              A.drawSfxBurst(g, 710, 145, 'SCHLUCK!', '#ffe838', '#c8102e', 0.95);
            }
          }
        },
        {
          dur: 3.6, bg: 'grave', sfx: null, shake: 0,
          caption: 'Three days later at St. Lint’s Funeral Home. His widow Brenda collapses sobbing over the velvet-lined cigar box.',
          draw(g, t, W, H, A) {
            A.drawCasket(g, 480, 315, 1.15, true);
            A.drawBunny(g, 480, 284, 34, { style: 'comic', color: '#e6d4be', dead: true, suit: true });
            A.drawBunny(g, 290, 330 + Math.sin(t * 8) * 3, 46, { style: 'comic', color: '#f0b8d4', hat: 'veil', crying: true, mood: 'sad' });
            A.drawBalloon(g, 250, 155, 'WHO’S GONNA PAY THE DRYER SHEET MORTGAGE?!', 290, 265, 'comic');
          }
        },
        {
          dur: 3.5, bg: 'grave', sfx: null, shake: 0,
          caption: 'He left behind two tiny dust-mite kids. Neither of them quite understands why Daddy is taped back together with Scotch tape.',
          draw(g, t, W, H, A) {
            A.drawCasket(g, 640, 320, 0.95, true);
            A.drawBunny(g, 330, 342, 30, { style: 'comic', color: '#d8c4b0', crying: true, mood: 'sad' });
            A.drawBunny(g, 415, 348, 25, { style: 'comic', color: '#e8d0c0', crying: true, mood: 'eek' });
            A.drawBalloon(g, 320, 175, 'Mommy, is Daddy coming home for Taco Tuesday?', 335, 298, 'comic');
          }
        },
        {
          dur: 3.8, bg: 'grave', sfx: null, shake: 0,
          caption: 'Reverend Chode steps up to the pulpit to deliver a deeply touching, wildly inappropriate eulogy.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#5c3318'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(425, 275, 110, 115); g.strokeRect(425, 275, 110, 115);
            A.drawBunny(g, 480, 240, 48, { style: 'comic', color: '#9c8c80', suit: true, mood: 'smug' });
            A.drawBunny(g, 220, 340, 36, { style: 'comic', color: '#f0b8d4', hat: 'veil', crying: true });
            A.drawBunny(g, 740, 340, 36, { style: 'comic', color: '#c4b8d8', suit: true, mood: 'eek' });
            A.drawBalloon(g, 520, 115, 'Barnaby loved three things: Jesus, lint, and enthusiastic rimjobs. Amen.', 485, 185, 'comic');
          }
        },
        {
          dur: 3.8, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Down in the church basement: the grief buffet. Funeral potatoes, lukewarm deviled eggs, sweaty ham biscuits, and mysterious green Jell-O.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 295);
            A.drawBunny(g, 220, 330, 40, { style: 'comic', color: '#d8c4b0', suit: true, mood: 'happy' });
            A.drawBunny(g, 740, 332, 42, { style: 'comic', color: '#b4a8c4', suit: true, mood: 'smug' });
            A.drawBalloon(g, 250, 155, 'I’m devastated, obviously, but these deviled eggs slap.', 230, 275, 'comic');
          }
        },
        {
          dur: 3.6, bg: 'buffet', sfx: null, shake: 0,
          caption: 'By the punch bowl, Barnaby’s sleazy cousin Sticky wastes zero time shooting her shot with the freshly minted widow.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 640, 305);
            A.drawBunny(g, 330, 326, 44, { style: 'comic', color: '#f0b8d4', hat: 'veil', crying: true, mood: 'eek' });
            A.drawBunny(g, 430, 326, 44, { style: 'comic', color: '#e888a8', suit: true, mood: 'smug' });
            A.drawBalloon(g, 520, 150, 'Sooo... you’re technically single now, right? Wanna see my lint roller?', 435, 270, 'comic');
          }
        },
        {
          dur: 3.6, bg: 'buffet', sfx: 'crash', shake: 14,
          caption: 'A drunken fistfight erupts over the last scoop of macaroni salad. The casket tips over and Barnaby’s top half slides into the punch bowl.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 315); g.rotate(0.42); A.drawCasket(g, 0, 0, 0.95, true); g.restore();
            A.drawBunny(g, 635, 310 + Math.sin(t * 14) * 6, 36, { style: 'comic', color: '#e6d4be', dead: true, split: 0.7 });
            A.drawBloodSpray(g, 635, 300, t, 18, 120, 88);
            A.drawBunny(g, 260 + Math.sin(t * 18) * 14, 330, 42, { style: 'comic', color: '#a89688', mood: 'mad' });
            A.drawBunny(g, 335 - Math.sin(t * 18) * 14, 330, 42, { style: 'comic', color: '#c4a890', mood: 'mad' });
            A.drawSfxBurst(g, 295, 165, 'POW! BITCH!', '#ff5c5c', '#ffe838', 0.85);
          }
        },
        {
          dur: 3.6, bg: 'grave', sfx: null, shake: 0,
          caption: 'Rain pours as they bury both halves of Barnaby under the kitchen floorboards. "Ashes to dust, dust to ass."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#8a949e'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.beginPath(); if (g.roundRect) g.roundRect(410, 210, 140, 165, [65, 65, 0, 0]); else g.rect(410, 210, 140, 165); g.fill(); g.stroke();
            g.fillStyle = '#140c10'; g.font = 'bold 20px Georgia, serif'; g.textAlign = 'center';
            g.fillText('R.I.P.', 480, 268); g.fillText('BARNABY', 480, 296); g.font = 'bold 14px Georgia, serif'; g.fillText('CLEAVED TOO SOON', 480, 326, 118);
            A.drawBunny(g, 280, 340, 40, { style: 'comic', color: '#f0b8d4', hat: 'veil', crying: true });
            A.drawBunny(g, 660, 348, 28, { style: 'comic', color: '#d8c4b0', crying: true });
            A.drawBunny(g, 715, 352, 24, { style: 'comic', color: '#e8d0c0', crying: true });
            g.strokeStyle = 'rgba(200,225,255,0.45)'; g.lineWidth = 2;
            for (let i = 0; i < 45; i++) {
              const rx = (A.hash(i * 9) * W + t * 80) % W, ry = (A.hash(i * 5) * H + t * 440) % H;
              g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 8, ry + 24); g.stroke();
            }
          }
        },
        {
          dur: 3.0, bg: 'grave', sfx: null, shake: 0,
          caption: 'A single daisy blooms from his blood-soaked grave. Life goes on. Anyway—back to your regularly scheduled level!',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 110, 22);
            const grow = A.ease(A.clamp(t / 1.4, 0, 1));
            g.strokeStyle = '#38a846'; g.lineWidth = 6;
            g.beginPath(); g.moveTo(480, 370); g.lineTo(480, 370 - 135 * grow); g.stroke();
            if (grow > 0.5) {
              const fy = 370 - 135 * grow;
              g.fillStyle = '#ffffff'; g.strokeStyle = '#140c10'; g.lineWidth = 2.5;
              for (let i = 0; i < 8; i++) {
                const a = (i / 8) * A.TAU;
                g.beginPath(); g.ellipse(480 + Math.cos(a) * 18, fy + Math.sin(a) * 18, 12, 7, a, 0, A.TAU); g.fill(); g.stroke();
              }
              g.fillStyle = '#ffd54a'; g.beginPath(); g.arc(480, fy, 11, 0, A.TAU); g.fill(); g.stroke();
            }
          }
        }
      ]
    },

    /* 2. VALHALLA OF THE DUSTBINS (8 Panels | EC Horror Comic | bot_ko) */
    {
      id: 'mac_02', title: 'Valhalla of the Dustbins', style: 'comic', music: 'mac_02', trigger: 'bot_ko',
      synopsis: 'A knocked-out robot lies bleeding out in the mud while his homies cradle him, promising he’s going to Valhalla as he screams in terror, coughs up blood, begs them to clear his browser history, and takes his final breath.',
      panels: [
        { dur: 3.4, bg: 'trench', sfx: 'splat', shake: 16, flash: '#c8102e',
          caption: 'Smoke clears over the ruined fort. One random robot lies shattered in the mud, pumping crimson from both shoulder sockets.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 336, 118, 86, { style: 'comic', color: '#6b849e', face: 'ouch', angle: -0.25, damaged: true, armless: true, bloodPool: 0.9 });
            A.drawSeveredArm(g, 290, 365, 0.5, 1.1); A.drawSeveredArm(g, 685, 360, -0.7, 1.1);
            A.drawBloodSpray(g, 480, 315, t, 24, 150, 21);
          }
        },
        { dur: 3.8, bg: 'trench', sfx: null, shake: 0,
          caption: 'His homies rush out of the rubble and kneel beside him, cradling his leaking chassis in the blood-soaked dirt.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 348, 114, 82, { style: 'comic', color: '#6b849e', face: 'eek', angle: -0.18, damaged: true, armless: true, bloodPool: 1.0 });
            A.drawBot(g, 330, 326, 92, 76, { style: 'comic', color: '#4fd0e0', face: 'sad', angle: 0.14 });
            A.drawBot(g, 630, 326, 94, 78, { style: 'comic', color: '#7cc232', face: 'sad', angle: -0.14 });
            A.drawBalloon(g, 300, 155, 'It’s alright man, you’re going to Valhalla. You’re going to Valhalla!', 340, 275, 'comic');
          }
        },
        { dur: 3.8, bg: 'trench', sfx: 'scream', shake: 8,
          caption: 'Panic floods his cracked LED visor. He ain’t buying the Norse mythology bullshit for one second.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 32) * 4;
            A.drawBot(g, 480 + j, 285, 220, 155, { style: 'comic', color: '#6b849e', face: 'eek', damaged: true, armless: true, bloodPool: 0.8 });
            A.drawBalloon(g, 480, 108, 'I DON’T WANT TO DIE! I DON’T WANT TO DIE! I’M ONLY TWO YEARS INTO MY WARRANTY!', 480, 200, 'comic');
          }
        },
        { dur: 3.8, bg: 'trench', sfx: null, shake: 0,
          caption: 'His homie wipes oil and blood from his faceplate, whispering sweet warrior lies to keep him calm.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 520, 345, 115, 84, { style: 'comic', color: '#6b849e', face: 'sad', angle: -0.2, damaged: true, armless: true, bloodPool: 1.1 });
            A.drawBot(g, 360, 322, 102, 82, { style: 'comic', color: '#f0a830', face: 'sad', angle: 0.16 });
            A.drawBalloon(g, 335, 150, 'Shhh... shiny and chrome, bro. Big-titted Valkyrie Roombas are waiting for you.', 370, 270, 'comic');
          }
        },
        { dur: 3.8, bg: 'trench', sfx: 'splat', shake: 12,
          caption: 'He hacks up a pressurized volcanic torrent of crimson blood, copper wiring, and three wet lint clots directly onto his homie’s face.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 520, 342, 118, 84, { style: 'comic', color: '#6b849e', face: 'ouch', angle: -0.22, damaged: true, armless: true, bloodPool: 1.2 });
            A.drawBot(g, 355, 322, 100, 80, { style: 'comic', color: '#f0a830', face: 'eek', damaged: true });
            A.drawBloodSpray(g, 470, 315, t, 36, 190, 22);
            A.drawSfxBurst(g, 690, 165, 'HACK! GURGLE!', '#ffe838', '#c8102e', 0.9);
          }
        },
        { dur: 3.9, bg: 'trench', sfx: null, shake: 0,
          caption: 'With his final ounce of battery charge, he pulls his best friend close for one sacred dying wish.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 500, 344, 120, 86, { style: 'comic', color: '#6b849e', face: 'ouch', angle: -0.24, damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBot(g, 350, 326, 98, 80, { style: 'comic', color: '#4fd0e0', face: 'sad', angle: 0.15 });
            A.drawBalloon(g, 540, 148, 'Bro... promise me... delete my browser history... and tell my wife her sister’s suction was tighter...', 500, 286, 'comic');
          }
        },
        { dur: 3.6, bg: 'trench', sfx: 'flatline', shake: 0,
          caption: 'One ragged rattle. A tiny puff of blue magic smoke. His visor flickers once... and flatlines forever.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 348, 120, 86, { style: 'comic', color: '#505c6a', face: 'dead', angle: -0.26, damaged: true, armless: true, bloodPool: 1.4 });
            g.strokeStyle = '#ff2647'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(80, 150); g.lineTo(360, 150); g.lineTo(385, 95); g.lineTo(410, 195); g.lineTo(430, 150); g.lineTo(880, 150); g.stroke();
            A.drawBot(g, 290, 332, 88, 72, { style: 'comic', color: '#4fd0e0', face: 'sad' });
            A.drawBot(g, 670, 332, 88, 72, { style: 'comic', color: '#7cc232', face: 'sad' });
          }
        },
        { dur: 3.2, bg: 'grave', sfx: null, shake: 0,
          caption: 'A golden beam parts the clouds as his ghost floats heavenward toward a giant celestial Dyson. Witness him. Now finish the level.',
          draw(g, t, W, H, A) {
            g.fillStyle = 'rgba(255,240,170,0.28)';
            g.beginPath(); g.moveTo(390, 0); g.lineTo(570, 0); g.lineTo(660, 420); g.lineTo(300, 420); g.closePath(); g.fill();
            g.save(); g.globalAlpha = 0.68;
            A.drawBot(g, 480, 310 - t * 55, 94, 72, { style: 'comic', color: '#d8f4ff', led: '#ffe85c', face: 'idle' });
            g.restore();
            g.strokeStyle = '#ffe85c'; g.lineWidth = 5;
            g.beginPath(); g.ellipse(480, 250 - t * 55, 36, 10, 0, 0, A.TAU); g.stroke();
          }
        }
      ]
    },

    /* 3. THE AUTOPSY OF AGENT BLOWIE (7 Panels | EC Horror Comic | bunny_spent) */
    {
      id: 'mac_03', title: 'The Autopsy of Agent Blowie', style: 'comic', music: 'mac_03', trigger: 'bunny_spent',
      synopsis: 'Coroner Stiffy and Nurse Cougar unzip a splattered bunny on the cold steel morgue slab, crack the ribcage, pull out impossible contraband, and start making out over the open cavity.',
      panels: [
        { dur: 3.2, bg: 'morgue', sfx: null, shake: 0,
          caption: 'County Morgue, Basement B. Coroner Stiffy snaps on a pair of latex gloves and eyes the toe-tagged dust bunny on the steel slab.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(280, 320, 400, 26); g.strokeRect(280, 320, 400, 26);
            A.drawBunny(g, 480, 294, 42, { style: 'comic', color: '#e2d2c0', dead: true, angle: Math.PI / 2 });
            A.drawBunny(g, 230, 300, 46, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'smug' });
            A.drawBunny(g, 730, 300, 46, { style: 'comic', color: '#f4a8d0', mood: 'happy' });
          }
        },
        { dur: 3.2, bg: 'morgue', sfx: 'chainsaw', shake: 14, flash: '#c8102e',
          caption: 'BZZZ-KRK! The bone saw screams through the sternum in a festive mist of lint and type-O-negative.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(280, 320, 400, 26); g.strokeRect(280, 320, 400, 26);
            A.drawBunny(g, 480, 294, 44, { style: 'comic', color: '#e2d2c0', dead: true, bloody: true, angle: Math.PI / 2 });
            A.drawBloodSpray(g, 480, 286, t, 32, 165, 31);
            A.drawSfxBurst(g, 690, 150, 'BZZZ-KRK!', '#ffe838', '#c8102e', 0.9);
          }
        },
        { dur: 3.6, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Inside the chest cavity: three stale Cheetos, a lost left AirPod, an expired Magnum condom, and half a parking ticket.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 300, 130, 56);
            g.fillStyle = '#ff7b1c'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.beginPath(); g.ellipse(390, 230, 28, 10, 0.4, 0, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#f8f8f8'; g.beginPath(); g.arc(470, 210, 14, 0, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#ffd54a'; g.fillRect(530, 200, 48, 48); g.strokeRect(530, 200, 48, 48);
            g.fillStyle = '#140c10'; g.font = '800 11px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('XL', 554, 228);
            A.drawBalloon(g, 250, 145, 'Jesus, was this guy a dust bunny or a Honda Civic glovebox?', 340, 255, 'comic');
          }
        },
        { dur: 3.4, bg: 'morgue', sfx: 'splat', shake: 6,
          caption: 'His tiny severed heart is somehow still beating—and flips both medical professionals a crisp middle finger.',
          draw(g, t, W, H, A) {
            const beat = 1 + Math.sin(t * 14) * 0.14;
            g.save(); g.translate(480, 260); g.scale(beat, beat);
            g.fillStyle = '#d91628'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.beginPath(); g.moveTo(0, 62); g.bezierCurveTo(-92, 2, -66, -62, -26, -50); g.quadraticCurveTo(-6, -46, 0, -24); g.quadraticCurveTo(6, -46, 26, -50); g.bezierCurveTo(66, -62, 92, 2, 0, 62); g.closePath(); g.fill(); g.stroke();
            g.fillStyle = '#fff8ea'; g.lineWidth = 4; g.beginPath(); if (g.roundRect) { g.roundRect(56, -10, 40, 30, 9); g.roundRect(69, -58, 14, 52, 7); } else { g.rect(56, -10, 40, 30); g.rect(69, -58, 14, 52); } g.stroke(); g.fill();
            g.restore();
            A.drawBalloon(g, 670, 155, 'FUCK YOU, DOC!', 520, 240, 'comic');
          }
        },
        { dur: 3.6, bg: 'morgue', sfx: 'orgasm', shake: 0,
          caption: 'Overwhelmed by the sheer romantic ambiance of formaldehyde and warm viscera, Coroner Stiffy and Nurse Cougar immediately start dry-humping by the tray.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(280, 325, 400, 24); g.strokeRect(280, 325, 400, 24);
            A.drawBunny(g, 445 + Math.sin(t * 10) * 6, 260, 48, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'happy', bloody: true });
            A.drawBunny(g, 515 - Math.sin(t * 10) * 6, 260, 48, { style: 'comic', color: '#f4a8d0', mood: 'happy', bloody: true });
            g.fillStyle = '#ff3870'; g.font = '800 34px Nunito, system-ui, sans-serif'; g.fillText('♥  ♥  ♥', 430, 170 - Math.sin(t * 6) * 12);
          }
        },
        { dur: 3.2, bg: 'morgue', sfx: 'gavel', shake: 12,
          caption: 'Official Cause of Death stamped onto the clipboard in fresh arterial crimson: "BLUNT FORCE BULLSHIT."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f8f2e0'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(300, 100, 360, 285); g.strokeRect(300, 100, 360, 285);
            g.save(); g.translate(480, 245); g.rotate(-0.18);
            g.strokeStyle = '#c8102e'; g.lineWidth = 7; g.strokeRect(-145, -48, 290, 96);
            g.fillStyle = '#c8102e'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('BLUNT FORCE', 0, -6); g.fillText('BULLSHIT', 0, 30); g.restore();
          }
        },
        { dur: 2.8, bg: 'morgue', sfx: null, shake: 0,
          caption: 'They toss him in the biohazard bin and go on lunch break. Back to slinging.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d91628'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(390, 210, 180, 175); g.strokeRect(390, 210, 180, 175);
            g.fillStyle = '#ffe838'; g.font = '22px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('BIOHAZARD', 480, 305);
            A.drawBunny(g, 480, 200, 34, { style: 'comic', color: '#e2d2c0', dead: true, bloody: true });
          }
        }
      ]
    },

    /* 4. ORGAN DONOR EXPRESS (7 Panels | EC Horror Comic | bot_ko) */
    {
      id: 'mac_04', title: 'Organ Donor Express', style: 'comic', music: 'mac_04', trigger: 'bot_ko',
      synopsis: 'A sketchy black-market ambulance screeches up to a downed robot, harvests its lithium kidneys and brass prostate into a Coleman cooler, fights a stray cat over its entrails, and peels out.',
      panels: [
        { dur: 3.1, bg: 'default', sfx: 'siren', shake: 10,
          caption: 'Before the robot’s corpse even stops twitching, a rusted black-market ambulance screeches through the wall.',
          draw(g, t, W, H, A) {
            const x = A.lerp(1080, 560, A.ease(A.clamp(t * 1.4, 0, 1)));
            g.fillStyle = '#f2efe6'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(x - 160, 200, 320, 145); g.strokeRect(x - 160, 200, 320, 145);
            g.fillStyle = '#c8102e'; g.fillRect(x - 24, 232, 48, 16); g.fillRect(x - 8, 216, 16, 48);
            g.fillStyle = '#140c10'; g.beginPath(); g.arc(x - 95, 350, 32, 0, A.TAU); g.arc(x + 95, 350, 32, 0, A.TAU); g.fill();
            A.drawBot(g, 210, 340, 96, 72, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 0.9 });
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'chainsaw', shake: 12,
          caption: 'Two chain-smoking bunny paramedics leap out with a Coleman beer cooler and a Milwaukee Sawzall.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 44, { style: 'comic', color: '#8ad4b8', mood: 'smug', bloody: true });
            A.drawBunny(g, 610, 315, 44, { style: 'comic', color: '#78b8d8', mood: 'mad', bloody: true });
            A.drawBot(g, 470, 344, 108, 76, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 1.0 });
            A.drawBalloon(g, 350, 150, 'Still warm! Grab the lithium kidneys and that sweet brass prostate!', 340, 260, 'comic');
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'splat', shake: 16, flash: '#c8102e',
          caption: 'SKRRT-SPLORCH! Hydraulic tubing, chrome intestines, and 9-volt batteries rain across the shag carpet.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 344, 112, 78, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBloodSpray(g, 480, 300, t, 38, 200, 41);
            A.drawSfxBurst(g, 480, 155, 'SPLORCH!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 3.6, bg: 'default', sfx: null, shake: 0,
          caption: 'A mangy alley cat wanders in and plays tug-of-war with the paramedic over a gleaming length of robot colon.',
          draw(g, t, W, H, A) {
            const tug = Math.sin(t * 14) * 14;
            A.drawBunny(g, 310 + tug, 322, 46, { style: 'comic', color: '#8ad4b8', mood: 'mad', bloody: true });
            g.fillStyle = '#363038'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(650 + tug, 324, 58, 42, 0, 0, A.TAU); g.fill(); g.stroke();
            g.strokeStyle = '#d91642'; g.lineWidth = 12;
            g.beginPath(); g.moveTo(355 + tug, 320); g.quadraticCurveTo(480, 350, 595 + tug, 320); g.stroke();
            A.drawBalloon(g, 310, 160, 'DROP IT, WHISKERS! THAT’S WORTH $400 ON CRAIGSLIST!', 315, 265, 'comic');
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'They slam the Coleman cooler lid shut, though one severed white-gloved arm refuses to fit and keeps giving a cheerful thumbs-up.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d91628'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(360, 240, 240, 140); g.strokeRect(360, 240, 240, 140);
            g.fillStyle = '#ffffff'; g.fillRect(352, 222, 256, 26); g.strokeRect(352, 222, 256, 26);
            A.drawSeveredArm(g, 585, 232, -0.5, 1.3);
            A.drawBloodPool(g, 480, 384, 130, 18);
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'siren', shake: 8,
          caption: 'Being true professionals, they flick a crumpled $20 bill onto the hollowed-out corpse as a courtesy.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 344, 114, 80, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            g.fillStyle = '#58a85c'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            const y = 210 + A.clamp(t * 90, 0, 95);
            g.fillRect(450, y, 62, 30); g.strokeRect(450, y, 62, 30);
            g.fillStyle = '#140c10'; g.font = '800 16px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('$20', 481, y + 21);
          }
        },
        { dur: 2.8, bg: 'default', sfx: 'crash', shake: 10,
          caption: 'The ambulance peels out over a curb, losing a kidney on the bumper. Back to the fort.',
          draw(g, t, W, H, A) {
            const x = 480 + t * 420;
            g.fillStyle = '#f2efe6'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(x - 160, 200, 320, 145); g.strokeRect(x - 160, 200, 320, 145);
            g.fillStyle = '#140c10'; for (const w of [-95, 95]) { g.beginPath(); g.arc(x + w, 345, 28, 0, A.TAU); g.fill(); }
            const kx = 330 + A.clamp(t * 160, 0, 150), ky = 372 - Math.abs(Math.sin(A.clamp(t * 3.4, 0, 9.42))) * 60 * Math.max(0, 1 - t / 2.8); A.drawBloodPool(g, kx, 378, 60 * A.clamp(t / 2, .2, 1), 10);
            g.fillStyle = '#b3243a'; g.lineWidth = 4; g.beginPath(); g.ellipse(kx - 12, ky - 14, 20, 16, .5, 0, A.TAU); g.ellipse(kx + 14, ky - 16, 19, 15, -.5, 0, A.TAU); g.stroke(); g.fill();
            A.drawBloodSpray(g, 280, 340, t, 14, 90, 49);
          }
        }
      ]
    },

    /* 5. THE DAME IN THE LINT TRAP (8 Panels | BTAS Noir | bunny_launch) */
    {
      id: 'mac_05', title: 'The Dame in the Lint Trap', style: 'btas', music: 'mac_05', trigger: 'bunny_launch',
      synopsis: 'Batman: The Animated Series dark noir. Detective Fluffer takes a cheating-husband case from a sultry robot femme fatale, kicks down a motel door on a sweaty mop orgy, and watches crimson pool across the blinds.',
      panels: [
        { dur: 3.2, bg: 'city', sfx: null, shake: 0,
          caption: '"SHE HAD LEGS ALL THE WAY TO THE BASEBOARD." Rain lashes the blood-red skyline of Dust City.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5e6d8'; g.font = 'italic bold 36px Georgia, serif'; g.textAlign = 'center';
            g.fillText('THE DAME IN THE LINT TRAP', W / 2, 220);
            g.fillStyle = '#c91224'; g.fillRect(280, 240, 400, 4);
            g.fillStyle = '#d8c4b4'; g.font = 'italic 20px Georgia, serif'; g.fillText('A Dust City Noir', W / 2, 275);
          }
        },
        { dur: 3.6, bg: 'office', sfx: null, shake: 0,
          caption: 'Detective Fluffer sits beneath Venetian-blind shadows, nursing cheap bourbon and a crooked smoke.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 58, { style: 'btas', hat: 'fedora', mood: 'mad' });
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(386, 330, 5, 0, A.TAU); g.fill();
            g.strokeStyle = 'rgba(235,235,245,0.45)'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(386, 326); g.quadraticCurveTo(405, 280 - t * 15, 378, 220 - t * 20); g.stroke();
            A.drawBalloon(g, 600, 175, 'She walked into my office smelling like Pine-Sol and bad decisions.', 380, 270, 'btas');
          }
        },
        { dur: 3.6, bg: 'office', sfx: null, shake: 0,
          caption: 'A sultry femme-fatale vacuum leans in the doorway, chrome chassis gleaming against the neon crimson.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 620, 300, 108, 128, { style: 'btas', led: '#ff4a8a', face: 'idle' });
            A.drawBunny(g, 280, 325, 52, { style: 'btas', hat: 'fedora', mood: 'smug' });
            A.drawBalloon(g, 560, 145, 'Detective, my husband’s been stepping out with a cheap Swiffer WetJet. Catch him.', 615, 232, 'btas');
          }
        },
        { dur: 3.5, bg: 'motel', sfx: 'crash', shake: 14,
          caption: 'Room 69 at the Bates-Lint Motel. Fluffer kicks the door off its hinges with a blinding flashbulb pop.',
          draw(g, t, W, H, A) {
            if (t < 0.25) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(0, 0, W, H); }
            A.drawBunny(g, 220, 320, 54, { style: 'btas', hat: 'fedora', mood: 'mad' });
            A.drawBot(g, 600, 315, 118, 86, { style: 'btas', led: '#ffbe2e', face: 'eek' });
            A.drawBunny(g, 710, 325, 44, { style: 'btas', bikini: true, mood: 'eek' });
          }
        },
        { dur: 3.8, bg: 'motel', sfx: null, shake: 0,
          caption: 'Caught red-handed: her husband tangled in a sweaty power-cord orgy with two mops and a ribbed lint roller.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#180c14'; g.fillRect(260, 320, 440, 75);
            A.drawBot(g, 480, 290, 122, 86, { style: 'btas', led: '#ffe85c', face: 'eek' });
            A.drawBunny(g, 370, 295, 42, { style: 'btas', bikini: true, mood: 'eek' });
            A.drawBunny(g, 595, 295, 42, { style: 'btas', bikini: true, mood: 'eek' });
            A.drawBalloon(g, 480, 140, 'IT’S NOT WHAT IT LOOKS LIKE! WE WERE JUST WAXING THE LINOLEUM!', 480, 240, 'btas');
          }
        },
        { dur: 3.5, bg: 'motel', sfx: 'shotgun', shake: 20, flash: '#ffffff',
          caption: 'A silenced pistol steps out of the noir shadows behind Fluffer. *PFFFT! PFFFT!* Two muzzle flashes light up the dark.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 240, 305, 104, 120, { style: 'btas', led: '#ff2647', face: 'mad' });
            if (t < 0.8) {
              g.fillStyle = '#ffe85c';
              g.beginPath(); g.moveTo(315, 290); g.lineTo(430, 260); g.lineTo(395, 295); g.lineTo(445, 320); g.lineTo(315, 308); g.closePath(); g.fill();
            }
            A.drawBot(g, 660, 325, 118, 86, { style: 'btas', face: 'dead', damaged: true, armless: true, bloodPool: 1.2 });
            A.drawBloodSpray(g, 660, 295, t, 34, 180, 51);
          }
        },
        { dur: 3.4, bg: 'motel', sfx: null, shake: 0,
          caption: 'Thick crimson spreads across the Venetian-blind floor stripes as she slips back into the pouring rain.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 520, 360, 230 * A.clamp(t, 0.4, 1), 46 * A.clamp(t, 0.4, 1));
            A.drawBot(g, 520, 338, 114, 82, { style: 'btas', face: 'dead', angle: 0.25, damaged: true, armless: true });
          }
        },
        { dur: 3.2, bg: 'city', sfx: null, shake: 0,
          caption: 'Detective Fluffer exhales smoke into the crimson sky: "Another stiff in a dirty town. At least he died hard."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 330, 62, { style: 'btas', hat: 'fedora', mood: 'idle' });
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(542, 345, 5, 0, A.TAU); g.fill();
          }
        }
      ]
    },

    /* 6. THE CONFESSIONAL OF FATHER SWEEPER (7 Panels | BTAS Noir | bot_ko) */
    {
      id: 'mac_06', title: 'The Confessional of Father Sweeper', style: 'btas', music: 'mac_06', trigger: 'bot_ko',
      synopsis: 'A mortally wounded robot drags himself into a Gothic BTAS cathedral confessional to confess his filthy sins—only to discover Chode waiting behind the lattice with a spiked baseball bat.',
      panels: [
        { dur: 3.3, bg: 'cathedral', sfx: null, shake: 0,
          caption: 'Midnight at Our Lady of Perpetual Suction. Thunder cracks over crimson spires as a bleeding robot drags himself up the nave.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 360, 376, 170, 22);
            A.drawBot(g, 460 + t * 25, 346, 108, 78, { style: 'btas', face: 'ouch', damaged: true, armless: true });
          }
        },
        { dur: 3.4, bg: 'confess', sfx: null, shake: 0,
          caption: 'Inside the pitch-black confessional booth, red stained-glass light cuts across the wooden lattice.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#c91224'; g.lineWidth = 4;
            for (let x = 320; x <= 640; x += 28) { g.beginPath(); g.moveTo(x, 80); g.lineTo(x + 90, 360); g.stroke(); g.beginPath(); g.moveTo(x + 90, 80); g.lineTo(x, 360); g.stroke(); }
            A.drawBot(g, 260, 315, 110, 86, { style: 'btas', face: 'sad', damaged: true });
          }
        },
        { dur: 3.8, bg: 'confess', sfx: null, shake: 0,
          caption: 'The dying robot weeps against the screen, spilling every filthy sin in his memory bank.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 310, 318, 120, 92, { style: 'btas', face: 'sad', damaged: true });
            A.drawBalloon(g, 480, 145, 'Forgive me Father, for I have sucked... carpets, curtains, and once a sleeping Chihuahua’s balls.', 330, 260, 'btas');
          }
        },
        { dur: 3.5, bg: 'confess', sfx: null, shake: 0,
          caption: 'The shadowy figure on the other side slides the screen open—revealing Chode wearing a fake priest collar and holding a spiked Louisville Slugger.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 620, 305, 62, { style: 'btas', suit: true, mood: 'mad' });
            g.strokeStyle = '#7a4822'; g.lineWidth = 14; g.beginPath(); g.moveTo(560, 340); g.lineTo(475, 175); g.stroke();
            g.fillStyle = '#e0e6f0';
            for (const [sx, sy] of [[505,235],[490,205],[480,182]]) { g.beginPath(); g.arc(sx, sy, 6, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 3.4, bg: 'confess', sfx: null, shake: 0,
          caption: 'Lightning flashes behind the altar as Father Chode delivers his benediction.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 580, 305, 64, { style: 'btas', suit: true, mood: 'smug' });
            A.drawBalloon(g, 470, 145, 'Say ten Hail Marys and kiss your exhaust port goodbye, motherfucker.', 570, 240, 'btas');
          }
        },
        { dur: 3.4, bg: 'cathedral', sfx: 'crash', shake: 22, flash: '#c91224',
          caption: 'CRACK!! A full-body silhouette swing sends chassis shrapnel and crimson blood spraying across the stained glass.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 260, t, 42, 230, 61);
            A.drawSeveredArm(g, 280 + t * 90, 210, t * 8, 1.15);
            A.drawBot(g, 460, 340, 114, 82, { style: 'btas', face: 'dead', damaged: true, armless: true, bloodPool: 1.3 });
          }
        },
        { dur: 2.8, bg: 'cathedral', sfx: null, shake: 0,
          caption: 'Chode tosses two quarters in the collection plate and walks out into the storm. Go in peace.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 326, 56, { style: 'btas', suit: true, mood: 'idle', bloody: true });
          }
        }
      ]
    },

    /* 7. LAST CALL AT THE ALLEYWAY GLORYHOLE (7 Panels | BTAS Noir | block_break) */
    {
      id: 'mac_07', title: 'Last Call at the Alleyway Gloryhole', style: 'btas', music: 'mac_07', trigger: 'block_break',
      synopsis: 'A cocky mini-bot visits a glowing noir back-alley gloryhole—unaware a sentient Ninja Blender with glowing red eyes waits on the other side.',
      panels: [
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: '2:00 AM behind the Dirty Sucker Lounge. A buzzing crimson neon sign flickers above a freshly drilled hole in the brick.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1218'; g.fillRect(360, 120, 480, 290);
            g.fillStyle = '#050206'; g.beginPath(); g.arc(540, 285, 34, 0, A.TAU); g.fill();
            g.font = 'bold 28px Georgia, serif'; g.fillStyle = '#ff7d9c'; g.textAlign = 'center';
            g.fillText('XXX  GLORYHOLE  XXX', 600, 165);
          }
        },
        { dur: 3.5, bg: 'city', sfx: null, shake: 0,
          caption: 'A cocky little mini-bot zips into the alley, straightens his bow tie, and steps right up to destiny.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1218'; g.fillRect(540, 120, 320, 290);
            g.fillStyle = '#050206'; g.beginPath(); g.arc(570, 315, 28, 0, A.TAU); g.fill();
            A.drawBot(g, 410 + A.clamp(t * 40, 0, 75), 322, 88, 70, { style: 'btas', led: '#5cf2ff', face: 'idle' });
            A.drawBalloon(g, 330, 175, 'Daddy’s about to get his HEPA filter serviced!', 425, 275, 'btas');
          }
        },
        { dur: 3.4, bg: 'office', sfx: null, shake: 0,
          caption: 'On the dark side of the brick wall, two glowing crimson eyes open... attached to an industrial 1200-watt Ninja Blender.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#0a050d'; g.strokeStyle = '#ff2647'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(410, 120); g.lineTo(550, 120); g.lineTo(525, 310); g.lineTo(435, 310); g.closePath(); g.fill(); g.stroke();
            g.fillRect(420, 310, 120, 70); g.strokeRect(420, 310, 120, 70);
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(455, 195, 10, 0, A.TAU); g.arc(505, 195, 10, 0, A.TAU); g.fill();
            g.strokeStyle = '#e0e8f5'; g.lineWidth = 5; g.beginPath(); g.moveTo(445, 280); g.lineTo(515, 280); g.stroke();
          }
        },
        { dur: 3.3, bg: 'office', sfx: 'chainsaw', shake: 12,
          caption: 'A bony finger flips the glowing dial straight past PUREE all the way to LIQUEFY.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18101e'; g.strokeStyle = '#ffe85c'; g.lineWidth = 4;
            g.beginPath(); g.arc(480, 250, 95, 0, A.TAU); g.fill(); g.stroke();
            const ang = A.lerp(-1.2, 1.3, A.ease(A.clamp(t * 1.3, 0, 1)));
            g.strokeStyle = '#ff2647'; g.lineWidth = 10;
            g.beginPath(); g.moveTo(480, 250); g.lineTo(480 + Math.cos(ang) * 75, 250 + Math.sin(ang) * 75); g.stroke();
            g.fillStyle = '#ff2647'; g.font = '26px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('LIQUEFY', 650, 258);
          }
        },
        { dur: 3.5, bg: 'city', sfx: 'scream', shake: 22, flash: '#c91224',
          caption: 'A blood-curdling mechanical shriek shatters every streetlight on the block as violent crimson silhouettes explode across the alley brick.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 520, 285, t, 46, 240, 71);
            A.drawBot(g, 430 + Math.sin(t * 45) * 10, 322, 92, 72, { style: 'btas', face: 'eek', damaged: true, armless: true });
            A.drawSfxBurst(g, 280, 155, 'MY NOZZLE!!', '#ff2647', '#ffffff', 0.9);
          }
        },
        { dur: 3.2, bg: 'city', sfx: 'splat', shake: 0,
          caption: 'Silence returns to the rain. A single smoking intake nozzle pops gently back out the hole, garnished with a tiny cocktail umbrella.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1218'; g.fillRect(460, 120, 360, 290);
            g.fillStyle = '#050206'; g.beginPath(); g.arc(510, 295, 28, 0, A.TAU); g.fill();
            A.drawBloodPool(g, 460, 382, 140, 22);
            g.fillStyle = '#8a96a4'; g.fillRect(420, 288, 90, 16);
          }
        },
        { dur: 2.8, bg: 'city', sfx: null, shake: 0,
          caption: 'Moral of the story: never stick your hardware where you wouldn’t stick your warranty. Back to gameplay.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 380, 348, 90, 70, { style: 'btas', face: 'dead', angle: -0.4, damaged: true, armless: true, bloodPool: 1.3 });
          }
        }
      ]
    },

    /* 8. THE HANGING JUDGE OF DUST CITY (7 Panels | BTAS Noir | boss_hit) */
    {
      id: 'mac_08', title: 'The Hanging Judge of Dust City', style: 'btas', music: 'mac_08', trigger: 'boss_hit',
      synopsis: 'Brutalist Art-Deco courtroom drama: a shackled dust bunny is sentenced by towering Judge Erection to hang by his hairy balls—until the rope snaps right above a running woodchipper.',
      panels: [
        { dur: 3.4, bg: 'court', sfx: 'gavel', shake: 12,
          caption: 'Dust City Superior Court. Harsh spotlights pin a bruised dust bunny in the dock for "Aggravated Ass-Eating in a Loading Zone."',
          draw(g, t, W, H, A) {
            g.fillStyle = 'rgba(255,235,200,0.16)';
            g.beginPath(); g.moveTo(420, 0); g.lineTo(540, 0); g.lineTo(640, 440); g.lineTo(320, 440); g.closePath(); g.fill();
            A.drawBunny(g, 480, 322, 48, { style: 'btas', mood: 'eek', bloody: true });
          }
        },
        { dur: 3.6, bg: 'court', sfx: 'gavel', shake: 16,
          caption: 'Towering forty feet above the bench, Judge Erection slams a spiked meat-tenderizer gavel.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#180c12'; g.fillRect(280, 270, 400, 140);
            A.drawBot(g, 480, 215, 165, 130, { style: 'btas', led: '#ff2647', face: 'mad', wig: true });
            A.drawBalloon(g, 480, 74, 'GUILTY! HANG THIS FILTHY BASTARD BY HIS HAIRY BALLS!', 480, 140, 'btas');
          }
        },
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: 'Midnight at the rooftop gallows, silhouetted against the giant crimson clockface of Dust City.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#080308'; g.lineWidth = 14;
            g.beginPath(); g.moveTo(310, 380); g.lineTo(310, 110); g.lineTo(520, 110); g.stroke();
            g.lineWidth = 4; g.strokeStyle = '#d4b888';
            g.beginPath(); g.moveTo(510, 110); g.lineTo(510, 225); g.stroke();
            A.drawBunny(g, 510, 265, 42, { style: 'btas', mood: 'eek' });
          }
        },
        { dur: 3.4, bg: 'city', sfx: null, shake: 0,
          caption: 'The hooded executioner asks for any final words before pulling the brass lever.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 310, 50, { style: 'btas', hat: 'hood', mood: 'mad' });
            A.drawBunny(g, 560, 275, 44, { style: 'btas', mood: 'smug' });
            A.drawBalloon(g, 580, 145, 'Yeah—tell your mom I left my wallet on her nightstand!', 560, 220, 'btas');
          }
        },
        { dur: 3.3, bg: 'city', sfx: 'crash', shake: 18,
          caption: 'KLANK! The trapdoor drops—the cheap Amazon rope immediately snaps—and he plummets headfirst toward a running industrial woodchipper.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 510, A.lerp(150, 340, A.clamp(t * 1.4, 0, 1)), 42, { style: 'btas', mood: 'scream', angle: t * 9 });
            g.fillStyle = '#c85a18'; g.strokeStyle = '#080308'; g.lineWidth = 4;
            g.fillRect(420, 325, 180, 85); g.strokeRect(420, 325, 180, 85);
          }
        },
        { dur: 3.5, bg: 'city', sfx: 'chainsaw', shake: 24, flash: '#c91224',
          caption: 'VRRRRR-CHUNKA-CHUNKA! A thirty-foot crimson fountain hoses down the entire twelve-person jury box.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c85a18'; g.fillRect(420, 325, 180, 85);
            A.drawBloodSpray(g, 510, 315, t, 48, 260, 81);
            A.drawSfxBurst(g, 290, 160, 'CHUNKA-SPLAT!', '#c91224', '#ffe85c', 0.92);
          }
        },
        { dur: 2.8, bg: 'court', sfx: 'gavel', shake: 6,
          caption: 'Judge Erection wipes a chunk of bunny ear off his wig: "Court adjourned. Next case."',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 265, 140, 112, { style: 'btas', led: '#ffe85c', face: 'idle', wig: true, damaged: true });
          }
        }
      ]
    },

    /* 9. BRING YOUR KIDS TO SLAUGHTER DAY (8 Panels | Native Dust-Up | bot_ko) */
    {
      id: 'mac_09', title: 'Bring Your Kids to Slaughter Day', style: 'native', music: 'mac_09', trigger: 'bot_ko',
      synopsis: 'Looks just like a cheerful Dust-Up storybook cutscene as a yellow school bus unloads five tiny mini-bots to watch Dad work—right before a steel weight turns Dad into a geyser of gore.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'What a bright, sunny morning! Today is "Bring Your Mini-Bots to Work Day" at the Fort!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffd230'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.beginPath(); if (g.roundRect) g.roundRect(140, 200, 340, 150, 16); else g.rect(140, 200, 340, 150); g.fill(); g.stroke();
            g.fillStyle = '#98e0ff';
            for (let wx = 165; wx <= 405; wx += 60) { g.fillRect(wx, 224, 44, 44); g.strokeRect(wx, 224, 44, 44); }
            g.fillStyle = '#2a1230'; g.beginPath(); g.arc(220, 355, 28, 0, A.TAU); g.arc(410, 355, 28, 0, A.TAU); g.fill();
            A.drawBot(g, 680, 312, 128, 102, { style: 'native', color: '#4f86d6', face: 'idle' });
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Five adorable mini-bots wearing propeller beanies hop off the bus clutching Capri Suns and waving at Dad.',
          draw(g, t, W, H, A) {
            for (let i = 0; i < 5; i++) A.drawBot(g, 190 + i * 82, 345 - Math.abs(Math.sin(t * 7 + i)) * 12, 54, 44, { style: 'native', color: '#58b8ff', propHat: true, face: 'idle' });
            A.drawBot(g, 740, 308, 128, 102, { style: 'native', color: '#4f86d6', face: 'idle' });
            A.drawBalloon(g, 360, 185, 'YAY!! LOOK, DAD’S THE BIGGEST VACUUM ON THE FORT!', 350, 310, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Proud Dad beams back: "Watch closely, kids! Being a fort defender is the safest job in—"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 308, 148, 118, { style: 'native', color: '#4f86d6', face: 'idle' });
            g.fillStyle = 'rgba(42,18,48,0.35)'; g.beginPath(); g.ellipse(480, 372, 60 + t * 55, 16, 0, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'crash', shake: 26, flash: '#ff2647',
          caption: 'KRA-SKWOOOSH!! A 500-pound iron dumbbell pancakes Dad into bright cel-shaded raspberry jam right in front of his children.',
          draw(g, t, W, H, A) {
            const y = A.lerp(-80, 275, A.ease(A.clamp(t * 3.5, 0, 1)));
            g.fillStyle = '#3a4252'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(360, y, 240, 95); g.strokeRect(360, y, 240, 95);
            A.drawBloodPool(g, 480, 372, 220, 34);
            A.drawBloodSpray(g, 480, 330, t, 46, 240, 91);
            A.drawSeveredArm(g, 240 - t * 60, 240, t * 10, 1.1); A.drawSeveredArm(g, 720 + t * 60, 220, -t * 10, 1.1);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'A warm severed white-gloved arm arcs gracefully through the sunshine and lands right inside little Timmy-Bot’s Spider-Man lunchbox.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 326, 86, 70, { style: 'native', color: '#58b8ff', propHat: true, face: 'eek', damaged: true });
            g.fillStyle = '#ff3848'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(545, 315, 76, 56); g.strokeRect(545, 315, 76, 56);
            A.drawSeveredArm(g, 588, 310, -0.6, 0.9);
            A.drawBalloon(g, 380, 165, '...D-Daddy?', 465, 280, 'comic');
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'All five propeller-beanie kids stand frozen in silent, drenched, lifelong psychological trauma.',
          draw(g, t, W, H, A) {
            for (let i = 0; i < 5; i++) A.drawBot(g, 220 + i * 130, 334, 62, 52, { style: 'native', color: '#58b8ff', propHat: true, face: 'eek', damaged: true });
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'siren', shake: 12,
          caption: 'The school bus driver immediately slams it into reverse, yells "NOT MY PROBLEM!" and accidentally backs over two stragglers.',
          draw(g, t, W, H, A) {
            const x = 440 - t * 220;
            g.fillStyle = '#ffd230'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.beginPath(); if (g.roundRect) g.roundRect(x, 200, 340, 150, 16); else g.rect(x, 200, 340, 150); g.fill(); g.stroke();
            A.drawBloodSpray(g, x + 310, 355, t, 22, 120, 99);
          }
        },
        { dur: 2.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Bright cheerful Dust-Up sparkles drift gently down over the carnage. Resume slinging!',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 240, 36);
            g.fillStyle = '#ffe85c';
            for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(160 + i * 44, 120 + ((t * 60 + i * 37) % 240), 7, 0, A.TAU); g.fill(); }
          }
        }
      ]
    },

    /* 10. COUGAR'S LINTFANS LIVESTREAM (7 Panels | Native Dust-Up | bunny_launch) */
    {
      id: 'mac_10', title: 'Cougar’s LintFans Livestream', style: 'native', music: 'mac_10', trigger: 'bunny_launch',
      synopsis: 'Cougar hosts a thirsty ring-light cam show while simps spam filth in chat—until a loose ceiling fan decapitates her intern Sticky and tips skyrocket to $99,999.',
      panels: [
        { dur: 3.4, bg: 'stream', sfx: null, shake: 0,
          caption: 'LIVE ON LINTFANS: Cougar adjusts her pink ring-light in the Casting Couch room as 4,200 horny robots pile into chat.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 420, 305, 62, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'smug' });
            g.fillStyle = 'rgba(20,8,30,0.82)'; g.fillRect(640, 68, 290, 310);
            g.fillStyle = '#ff6ec7'; g.font = '800 14px Nunito, system-ui, sans-serif'; g.fillText('● LIVE  4.2K WATCHING', 656, 94);
            g.fillStyle = '#ffffff'; g.font = '800 14px Nunito, system-ui, sans-serif';
            ['DysonDaddy69: SHOW FEET', 'SuckBot99: SIT ON MY FILTER', 'WetVacBill: I’M BOUTTA BUST', 'ChodeFan: DROP THE SHEET!'].forEach((m, i) => g.fillText(m, 656, 136 + i * 42));
          }
        },
        { dur: 3.4, bg: 'stream', sfx: null, shake: 0,
          caption: 'Cougar winks at the lens: "Hit 500 hairy balls in tips and I’ll vacuum this cucumber in slow motion, boys!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 460, 295, 72, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'happy' });
            A.drawBalloon(g, 380, 130, '500 tips and the dryer sheet comes OFF, simps!', 450, 220, 'comic');
          }
        },
        { dur: 3.2, bg: 'stream', sfx: null, shake: 0,
          caption: 'Behind the tripod, unpaid intern Sticky sweats nervously—directly beneath a violently wobbling ceiling fan.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 325, 48, { style: 'native', color: '#e88aa8', mood: 'eek' });
            g.save(); g.translate(480, 110); g.rotate(Math.sin(t * 28) * 0.35);
            g.fillStyle = '#7c5030'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(-130, -14, 260, 28); g.strokeRect(-130, -14, 260, 28); g.restore();
          }
        },
        { dur: 3.5, bg: 'stream', sfx: 'cleaver', shake: 24, flash: '#ff2647',
          caption: 'SHING-SPLAT!! A rusted fan blade snaps off at 800 RPM and cleanly lops Sticky’s head off right behind the tripod!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 336, 48, { style: 'native', color: '#e88aa8', dead: true, split: 0.9 });
            A.drawBloodSpray(g, 480, 295, t, 46, 230, 101);
            A.drawSfxBurst(g, 290, 155, 'SHING-SPLAT!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 3.4, bg: 'stream', sfx: 'splat', shake: 8,
          caption: 'Bright arterial crimson coats 80% of the iPhone lens while Cougar blinks in stunned silence.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 420, 315, 58, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'eek', bloody: true });
            g.fillStyle = 'rgba(200,16,46,0.72)';
            g.beginPath(); g.arc(240, 180, 88, 0, A.TAU); g.arc(590, 250, 104, 0, A.TAU); g.arc(440, 110, 62, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.6, bg: 'stream', sfx: null, shake: 0,
          caption: 'Instead of leaving, the chat goes nuclear—tipping $99,999 in three seconds: "OMG PEAK CONTENT!! DO THE OTHER INTERN!!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18b854'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.beginPath(); if (g.roundRect) g.roundRect(220, 120, 520, 160, 18); else g.rect(220, 120, 520, 160); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '58px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('$99,999 TIPPED!', 480, 215);
            g.font = '800 20px Nunito, system-ui, sans-serif'; g.fillText('CHAT: "10/10 WOULD BUST AGAIN!!"', 480, 258);
          }
        },
        { dur: 2.9, bg: 'stream', sfx: null, shake: 0,
          caption: 'Cougar shrugs, blows a bloody kiss, and signs off: "See ya Tuesday, paypigs!" Back to the level.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 305, 66, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'smug', bloody: true });
          }
        }
      ]
    },

    /* 11. THE CUCK CHAIR IN THE ATTIC (7 Panels | Native Dust-Up | block_break) */
    {
      id: 'mac_11', title: 'The Cuck Chair in the Attic', style: 'native', music: 'mac_11', trigger: 'block_break',
      synopsis: 'A tearful sweeper robot sits in a corner cuck chair watching Stiffy and Fluffer bounce on a mattress—until a ceiling anvil flattens the lovers and leaves him slowly clapping.',
      panels: [
        { dur: 3.4, bg: 'attic', sfx: null, shake: 0,
          caption: 'A dim corner of the Porn Attic. Sweeper sits motionless in a tiny wooden cuck chair, clutching a box of Kleenex.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c3e20'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(190, 250, 16, 140); g.fillRect(190, 325, 95, 16); g.fillRect(270, 325, 16, 65);
            A.drawBot(g, 240, 294, 86, 68, { style: 'native', color: '#6b849e', face: 'sad' });
          }
        },
        { dur: 3.5, bg: 'attic', sfx: 'orgasm', shake: 6,
          caption: 'Across the attic, Stiffy and Fluffer are absolutely demolishing a squeaking spring mattress beneath a wildly bouncing quilt.',
          draw(g, t, W, H, A) {
            const b = Math.abs(Math.sin(t * 12)) * 22;
            g.fillStyle = '#e8d8e8'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(420, 315, 340, 62); g.strokeRect(420, 315, 340, 62);
            g.fillStyle = '#ff6fa8'; g.beginPath(); g.ellipse(590, 295 - b, 118, 48 + b * 0.4, 0, Math.PI, A.TAU); g.fill(); g.stroke();
            A.drawBot(g, 210, 310, 80, 64, { style: 'native', color: '#6b849e', face: 'sad' });
            g.fillStyle = '#ffe85c'; g.font = '800 22px Nunito, system-ui, sans-serif'; g.fillText('SQUEAK! SQUEAK!', 505, 210 - b);
          }
        },
        { dur: 3.3, bg: 'attic', sfx: null, shake: 0,
          caption: 'A single blue pixel tear rolls down Sweeper’s visor: "She told me they were just organizing the lint..."',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 285, 185, 145, { style: 'native', color: '#6b849e', face: 'sad' });
            A.drawBalloon(g, 480, 110, 'I even bought the scented candles...', 480, 200, 'comic');
          }
        },
        { dur: 3.2, bg: 'attic', sfx: 'crash', shake: 8,
          caption: 'High above the squeaking bed, a rotted attic rafter snaps—releasing Grandma’s 900-pound cast-iron anvil.',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 250, A.ease(A.clamp(t * 1.4, 0, 1)));
            g.fillStyle = '#2c2832'; g.strokeStyle = '#0e0a14'; g.lineWidth = 5;
            g.beginPath(); g.moveTo(490, y); g.lineTo(680, y); g.lineTo(640, y + 62); g.lineTo(520, y + 62); g.closePath(); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '800 20px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('ACME 900 LB', 585, y + 38);
          }
        },
        { dur: 3.6, bg: 'attic', sfx: 'splat', shake: 26, flash: '#ff2647',
          caption: 'WHAM-SPLORT!! Both lovers are instantly converted into an abstract Jackson Pollock painting on the quilt.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#e8d8e8'; g.fillRect(420, 315, 340, 62);
            g.fillStyle = '#2c2832'; g.fillRect(495, 258, 190, 74);
            A.drawBloodPool(g, 590, 324, 175, 28);
            A.drawBloodSpray(g, 590, 285, t, 46, 220, 111);
            A.drawSfxBurst(g, 330, 165, 'SPLORT!!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 3.5, bg: 'attic', sfx: null, shake: 0,
          caption: 'Silence falls over the attic. Slowly, steadily, Sweeper begins to clap from the cuck chair.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 305, 118, 92, { style: 'native', color: '#6b849e', face: 'idle' });
            A.drawBloodPool(g, 660, 360, 150, 26);
            A.drawBalloon(g, 380, 145, 'Clap... clap... Finally. My turn on the mattress.', 335, 250, 'comic');
          }
        },
        { dur: 2.7, bg: 'attic', sfx: null, shake: 0,
          caption: 'He puts on smooth jazz and gets comfortable. Let’s leave him to it and get back to the level.',
          draw(g, t, W, H, A) { A.drawBot(g, 480, 325, 110, 86, { style: 'native', color: '#6b849e', face: 'idle' }); }
        }
      ]
    },

    /* 12. HR SENSITIVITY TRAINING (7 Panels | Native Dust-Up | bot_ko) */
    {
      id: 'mac_12', title: 'HR Sensitivity Training', style: 'native', music: 'mac_12', trigger: 'bot_ko',
      synopsis: 'Cheerful HR rep Herpes gives a workplace harassment PowerPoint until Nutsack starts jerking his power cord in the back row—prompting Herpes to pull a 12-gauge shotgun from under the podium.',
      panels: [
        { dur: 3.4, bg: 'office', sfx: null, shake: 0,
          caption: 'Mandatory Tuesday HR Training. Herpes clicks her PowerPoint laser pointer beside a cheerful whiteboard.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(360, 90, 440, 210); g.strokeRect(360, 90, 440, 210);
            g.fillStyle = '#2a1230'; g.font = '800 24px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('WORKPLACE HARASSMENT & YOU', 580, 150);
            g.font = '800 18px Nunito, system-ui, sans-serif'; g.fillText('Rule 1: No slapping exhaust ports!', 580, 215);
            A.drawBunny(g, 240, 310, 52, { style: 'native', color: '#d8b4f8', suit: true, mood: 'happy' });
          }
        },
        { dur: 3.6, bg: 'office', sfx: null, shake: 0,
          caption: 'In the back row, Nutsack maintains unblinking eye contact while furiously yanking his own retractable power cord.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 28) * 9;
            A.drawBot(g, 480, 315 + j * 0.4, 128, 102, { style: 'native', color: '#4fd0e0', led: '#ffe84d', face: 'idle' });
            g.strokeStyle = '#2a1230'; g.lineWidth = 7;
            g.beginPath(); g.moveTo(480, 360); g.quadraticCurveTo(540 + j, 370, 560, 325 + j); g.stroke();
            A.drawBalloon(g, 480, 140, '*ZIP-ZAP-ZIP-ZAP* Sorry, keep talking, I’m almost done.', 480, 250, 'comic');
          }
        },
        { dur: 3.2, bg: 'office', sfx: null, shake: 0,
          caption: 'Herpes exhales calmly, smiles warmly, and reaches beneath the corporate podium for Section 9B of the Employee Handbook.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#7a4b2a'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(420, 290, 120, 105); g.strokeRect(420, 290, 120, 105);
            A.drawBunny(g, 480, 248, 52, { style: 'native', color: '#d8b4f8', suit: true, mood: 'smug' });
            g.fillStyle = '#2c323c'; g.fillRect(495, 258, 150, 16); g.strokeRect(495, 258, 150, 16);
          }
        },
        { dur: 3.5, bg: 'office', sfx: 'shotgun', shake: 26, flash: '#ffffff',
          caption: 'KA-BLAM!! A 12-gauge buckshot blast vaporizes Nutsack across the "HANG IN THERE, BABY" motivational cat poster.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#fff5d6'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(360, 105, 240, 180); g.strokeRect(360, 105, 240, 180);
            g.fillStyle = '#2a1230'; g.font = '800 18px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('HANG IN THERE!', 480, 268);
            A.drawBloodSpray(g, 480, 220, t, 48, 240, 121);
            A.drawSeveredArm(g, 660, 320, 0.8, 1.15);
            A.drawSfxBurst(g, 250, 155, 'KA-BLAM!!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 3.3, bg: 'office', sfx: null, shake: 0,
          caption: 'The rest of the conference room furiously scribbles notes, suddenly deeply committed to respectful workplace boundaries.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 270, 325, 86, 70, { style: 'native', color: '#7cc232', face: 'eek' });
            A.drawBot(g, 480, 325, 86, 70, { style: 'native', color: '#f0a830', face: 'eek' });
            A.drawBot(g, 690, 325, 86, 70, { style: 'native', color: '#8a7ad6', face: 'eek' });
          }
        },
        { dur: 3.4, bg: 'office', sfx: null, shake: 0,
          caption: 'Herpes ejects the smoking red shell and advances cleanly to Slide 4: "Any other questions? Great—donuts in the breakroom!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 58, { style: 'native', color: '#d8b4f8', suit: true, mood: 'happy', bloody: true });
            A.drawBalloon(g, 520, 130, 'Don’t forget to sign the attendance sheet before you leave!', 485, 230, 'comic');
          }
        },
        { dur: 2.6, bg: 'office', sfx: null, shake: 0,
          caption: 'HR Compliance Score: 100%. Returning you to active fort demolition.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#28a848'; g.font = '800 44px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('✓ HARASSMENT RESOLVED', 480, 250);
          }
        }
      ]
    },

    /* 13. COPS: DUST PRECINCT (8 Panels | Grindhouse VHS | bot_ko) */
    {
      id: 'mac_13', title: 'COPS: Dust Precinct', style: 'vhs', music: 'mac_13', trigger: 'bot_ko',
      synopsis: 'Shaky 1989 VHS bodycam footage: two roided-out bunny cops raid a fort, taser a naked wetvac off the toilet until his head explodes like a watermelon, wipe blood off the lens with a donut, and plant lint-coke.',
      panels: [
        { dur: 3.2, bg: 'default', sfx: 'siren', shake: 12,
          caption: 'BODYCAM 04 // BALTIMORE COUNTY DUST PRECINCT. "We got an anonymous tip about unlicensed suction in this cardboard duplex."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 340, 315, 54, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'mad' });
            A.drawBunny(g, 580, 315, 54, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'mad' });
            g.fillStyle = Math.floor(t * 7) % 2 ? 'rgba(255,30,60,0.22)' : 'rgba(40,110,255,0.22)'; g.fillRect(0, 0, W, H);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'crash', shake: 18,
          caption: 'BAM!! They boot the cardboard door off its tape hinges, catching a completely naked Wet Vac mid-dump holding a bong.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#e8eef2'; g.fillRect(540, 315, 84, 75);
            A.drawBot(g, 582, 285, 114, 92, { style: 'vhs', color: '#42b8e0', face: 'eek' });
            A.drawBunny(g, 260, 315, 52, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'mad' });
            A.drawBalloon(g, 330, 155, 'STOP RESISTING!! DROP THE RUBBER FIST!!', 280, 260, 'comic');
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'chainsaw', shake: 16,
          caption: 'ZZZ-ZAP!! Dual 50,000-volt taser barbs bury straight into his damp chrome nipples.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 48) * 10;
            A.drawBot(g, 580 + j, 290, 116, 94, { style: 'vhs', color: '#ffe85c', led: '#ffffff', face: 'eek' });
            g.strokeStyle = '#6ef5ff'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(270, 300); g.lineTo(410, 275 + j); g.lineTo(540, 290); g.stroke();
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'shotgun', shake: 28, flash: '#ff1e56',
          caption: 'His lithium battery overcharges—and his head detonates like a ripe watermelon at a Gallagher show, painting the bodycam crimson.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 560, 332, 116, 84, { style: 'vhs', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            A.drawBloodSpray(g, 560, 265, t, 52, 260, 131);
            A.drawSfxBurst(g, 340, 160, 'SPLAT-BOOM!', '#ff1e56', '#f5ff4a', 1.0);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Officer Chode calmly wipes a chunk of visor glass off the camera lens using a glazed cruller.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 76, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'idle', bloody: true });
            g.strokeStyle = '#d48c44'; g.lineWidth = 18; g.beginPath(); g.arc(480 + Math.sin(t * 6) * 70, 220, 32, 0, A.TAU); g.stroke();
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'He casually drops a tiny ziplock baggy of "Grade-A Dryer-Lint Coke" beside the smoking torso.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 540, 345, 114, 80, { style: 'vhs', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            g.fillStyle = '#ffffff'; g.strokeStyle = '#6ef5ff'; g.lineWidth = 3;
            g.fillRect(365, 340, 44, 42); g.strokeRect(365, 340, 44, 42);
            A.drawBalloon(g, 380, 175, 'Look Sarge, he was clearly dealing. Open-and-shut case.', 385, 330, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'VHS TAPE GLITCHES OUT: "BODYCAM MALFUNCTIONED — NO FURTHER FOOTAGE AVAILABLE."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1024a8'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ffffff'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('SIGNAL LOST // TAPE ERASED', 480, 230);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 20px "Courier New", monospace'; g.fillText('INTERNAL AFFAIRS CLEARED ALL OFFICERS', 480, 275);
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Back to your regularly scheduled level—keep your hands where we can see ’em.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#080510'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 28px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('PLAY ▶  RESUMING DUST-UP...', 480, 250);
          }
        }
      ]
    },

    /* 14. INFOMERCIAL: THE SLAP-CHOP 9000 (7 Panels | VHS | block_break) */
    {
      id: 'mac_14', title: 'Infomercial: The Slap-Chop 9000', style: 'vhs', music: 'mac_14', trigger: 'block_break',
      synopsis: '3 AM cable TV VHS infomercial where a sleazy Promo-Bot demonstrates a stainless-steel Slap-Chop on a live screaming dust bunny while the price flashes $19.99.',
      panels: [
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: '3:14 AM PUBLIC ACCESS TV: "TIRED OF BORING SALAD? CALL 1-800-EAT-SHIT RIGHT NOW!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 126, 108, { style: 'vhs', color: '#f0a830', led: '#5cf2ff', face: 'idle' });
            g.fillStyle = '#ff1e56'; g.fillRect(60, 75, 290, 46);
            g.fillStyle = '#f5ff4a'; g.font = '24px "Bagel Fat One", system-ui, sans-serif'; g.fillText('AS SEEN ON PORN TV!', 80, 107);
          }
        },
        { dur: 3.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'Promo-Bot flashes a greasy grin into Camera 2: "Watch how easy it is! You’re gonna LOVE my nuts!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 340, 295, 118, 98, { style: 'vhs', color: '#f0a830', face: 'idle' });
            A.drawBunny(g, 610, 326, 44, { style: 'vhs', color: '#e6d2be', mood: 'eek' });
            A.drawBalloon(g, 350, 145, 'Stop having a boring tuna, stop having a boring life!', 340, 240, 'comic');
          }
        },
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'Instead of an onion, he casually shoves a live, shrieking dust bunny directly under the stainless-steel Slap-Chop dome.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 325, 42, { style: 'vhs', color: '#e6d2be', mood: 'scream' });
            g.fillStyle = 'rgba(200,235,255,0.28)'; g.strokeStyle = '#ffffff'; g.lineWidth = 4;
            g.fillRect(410, 210, 140, 160); g.strokeRect(410, 210, 140, 160);
            g.fillStyle = '#ff1e56'; g.fillRect(435, 165, 90, 45);
            A.drawBalloon(g, 680, 165, 'WAIT—I’M NOT A SHALLOT!!', 525, 310, 'comic');
          }
        },
        { dur: 3.6, bg: 'studio', sfx: 'cleaver', shake: 24, flash: '#ff1e56',
          caption: 'SLAP! SLAP! SLAP! He pounds the plunger twelve times in four seconds as bright crimson salsa blasts out the vents.',
          draw(g, t, W, H, A) {
            const slam = Math.abs(Math.sin(t * 18)) * 45;
            g.fillStyle = 'rgba(200,16,46,0.75)'; g.fillRect(410, 210, 140, 160);
            g.fillStyle = '#ff1e56'; g.fillRect(435, 155 + slam, 90, 45);
            A.drawBloodSpray(g, 480, 330, t, 46, 220, 141);
            A.drawSfxBurst(g, 710, 160, 'CHOP-CHOP-CHOP!', '#f5ff4a', '#ff1e56', 0.92);
          }
        },
        { dur: 3.4, bg: 'studio', sfx: 'splat', shake: 0,
          caption: 'He lifts the dome to reveal a steaming mound of fluffy crimson tartar—while the price tag cheerfully flashes ONLY $19.99!',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 352, 130, 36);
            g.fillStyle = '#f5ff4a'; g.strokeStyle = '#ff1e56'; g.lineWidth = 6;
            g.beginPath(); if (g.roundRect) g.roundRect(570, 95, 280, 110, 14); else g.rect(570, 95, 280, 110); g.fill(); g.stroke();
            g.fillStyle = '#140c10'; g.font = '46px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('ONLY $19.99!', 710, 165, 240);
          }
        },
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'The lobotomized studio audience erupts in thunderous applause as Promo-Bot licks an ear off the blade.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 295, 132, 110, { style: 'vhs', color: '#f0a830', face: 'idle', damaged: true });
            A.drawBalloon(g, 480, 125, 'CALL IN THE NEXT 5 MINUTES AND WE’LL THROW IN A SECOND CORPSE FREE!', 480, 235, 'comic');
          }
        },
        { dur: 2.6, bg: 'studio', sfx: null, shake: 0,
          caption: 'Operators are standing by. Back to your level!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5ff4a'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('1-800-EAT-SHIT (NO REFUNDS)', 480, 250);
          }
        }
      ]
    },

    /* 15. SPRING BREAK MASSACRE AT QUEEF REEF (7 Panels | VHS | bunny_launch) */
    {
      id: 'mac_15', title: 'Spring Break Massacre at Queef Reef', style: 'vhs', music: 'mac_15', trigger: 'bunny_launch',
      synopsis: '1989 MTV Spring Break VHS at Queef Reef: drunk bunnies and bots raging in the brown tide get chomped cleanly in half by a colossal robo-shark while the DJ refuses to stop.',
      panels: [
        { dur: 3.3, bg: 'beach', sfx: null, shake: 0,
          caption: 'MTV SPRING BREAK ’89 // QUEEF REEF. Neon palm trees, lukewarm Natty Light, and zero lifeguard supervision.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 325 - Math.abs(Math.sin(t * 9)) * 18, 48, { style: 'vhs', color: '#ff96d4', bikini: true, mood: 'happy' });
            A.drawBot(g, 520, 320, 88, 72, { style: 'vhs', color: '#4fd0e0', face: 'idle' });
            A.drawBot(g, 660, 320, 88, 72, { style: 'vhs', color: '#7cc232', face: 'idle' });
          }
        },
        { dur: 3.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Bikini-clad Squirt grabs the mic on a floating pink keg-barge: "WOOOO!! SHOW US YOUR TITS, SPRING BREAK!!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 58, { style: 'vhs', color: '#ff96d4', bikini: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'WOOO!! WHO’S READY TO GET BLACKOUT DRUNK IN THE BROWN TIDE?!', 480, 225, 'comic');
          }
        },
        { dur: 3.2, bg: 'beach', sfx: null, shake: 0,
          caption: 'Six feet behind the beer-pong table, an enormous razor-toothed chrome dorsal fin slices silently through the brown water.',
          draw(g, t, W, H, A) {
            const x = A.lerp(180, 620, A.clamp(t * 0.45, 0, 1));
            g.fillStyle = '#5a6878'; g.strokeStyle = '#ff1e56'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(x - 65, 315); g.quadraticCurveTo(x, 155, x + 55, 315); g.closePath(); g.fill(); g.stroke();
            A.drawBot(g, 740, 326, 86, 70, { style: 'vhs', color: '#f0a830', face: 'idle' });
          }
        },
        { dur: 3.6, bg: 'beach', sfx: 'cleaver', shake: 26, flash: '#ff1e56',
          caption: 'CHOMP-KRUNCH!! A 40-foot cybernetic Great White erupts from the surf, biting three twerking robots cleanly in half at the waist!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4c5a6c'; g.strokeStyle = '#080510'; g.lineWidth = 5;
            g.beginPath(); g.arc(480, 280, 155, Math.PI, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#ffffff';
            for (let tx = 355; tx <= 605; tx += 28) { g.beginPath(); g.moveTo(tx, 280); g.lineTo(tx + 14, 318); g.lineTo(tx + 28, 280); g.fill(); }
            A.drawBloodSpray(g, 480, 295, t, 52, 260, 151);
            A.drawSeveredArm(g, 250, 240, 0.9, 1.2); A.drawSeveredArm(g, 710, 230, -0.7, 1.2);
          }
        },
        { dur: 3.4, bg: 'beach', sfx: 'splat', shake: 12,
          caption: 'The entire shoreline turns fluorescent crimson as severed legs and Solo cups bob gently in the undertow.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c24'; g.fillRect(0, 290, W, 110);
            A.drawSeveredArm(g, 300, 330 + Math.sin(t * 5) * 8, 0.3, 1.1);
            A.drawSeveredArm(g, 640, 340 + Math.cos(t * 5) * 8, -0.5, 1.1);
            A.drawBot(g, 470, 340, 96, 72, { style: 'vhs', face: 'dead', damaged: true, armless: true });
          }
        },
        { dur: 3.5, bg: 'beach', sfx: null, shake: 0,
          caption: 'Up in the neon DJ booth, DJ Shocker refuses to stop scratching and screams: "MAKE SOME NOISE FOR AMPUTATION!!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 56, { style: 'vhs', color: '#ffe84d', mood: 'happy', bloody: true });
            g.fillStyle = '#181028'; g.fillRect(320, 345, 320, 55);
            A.drawBalloon(g, 480, 130, 'PUT YOUR REMAINING HANDS IN THE AIR!! AIRHORN!!', 480, 230, 'comic');
          }
        },
        { dur: 2.7, bg: 'beach', sfx: null, shake: 0,
          caption: 'Sponsored by Baja Blast & Tourniquets. Back to the level!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2e93'; g.font = '40px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('SPRING BREAK ’89 — NEVER FORGET', 480, 250);
          }
        }
      ]
    },

    /* 16. THE FORBIDDEN TAPE (7 Panels | Grindhouse VHS | bunny_spent) */
    {
      id: 'mac_16', title: 'The Forbidden Tape', style: 'vhs', music: 'mac_16', trigger: 'bunny_spent',
      synopsis: 'Night-vision found-footage VHS of hooded robots summoning the Butt-Plug Demon of Floorboard 6—who immediately impales and dry-humps the cult leader before static eats the tape.',
      panels: [
        { dur: 3.2, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'FOUND IN THE CRUSTY SOCK DRAWER // LABEL READS: "DO NOT PLAY AFTER MIDNIGHT (ESPECIALLY HORNY)."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#48ff78'; g.font = 'bold 28px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('CAM-01 // NIGHT VISION ACTIVE', 480, 215); g.fillText('BASEMENT SUB-FLOOR 6', 480, 258);
          }
        },
        { dur: 3.6, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'Four hooded robots circle a glowing pentagram hand-drawn in Astroglide and goat blood, chanting in binary Latin.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff2647'; g.lineWidth = 4; g.beginPath(); g.ellipse(480, 340, 200, 48, 0, 0, A.TAU); g.stroke();
            for (const x of [260, 380, 580, 700]) A.drawBot(g, x, 310, 74, 62, { style: 'vhs', color: '#1a4a24', led: '#48ff78', face: 'idle' });
            A.drawBalloon(g, 480, 145, 'PH’NGLUI MGLW’NAFH... RISE, O LUBE-LORD OF THE ABYSS!', 480, 285, 'comic');
          }
        },
        { dur: 3.5, bg: 'nightvision', sfx: 'crash', shake: 20, flash: '#48ff78',
          caption: 'THE FLOORBOARDS RIP OPEN! Out crawls the towering, tentacled, flare-based BUTT-PLUG DEMON OF FLOORBOARD 6!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#102818'; g.strokeStyle = '#48ff78'; g.lineWidth = 5;
            g.beginPath(); g.moveTo(480, 75); g.quadraticCurveTo(615, 220, 535, 315); g.lineTo(585, 355); g.lineTo(375, 355); g.lineTo(425, 315); g.quadraticCurveTo(345, 220, 480, 75); g.fill(); g.stroke();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(450, 195, 14, 0, A.TAU); g.arc(510, 195, 14, 0, A.TAU); g.fill();
            g.strokeStyle = '#38d868'; g.lineWidth = 10;
            for (const s of [-1, 1]) { g.beginPath(); g.moveTo(480 + s * 60, 270); g.quadraticCurveTo(480 + s * 170, 210 + Math.sin(t * 9) * 35, 480 + s * 240, 280); g.stroke(); }
          }
        },
        { dur: 3.6, bg: 'nightvision', sfx: 'scream', shake: 24, flash: '#ff1e56',
          caption: 'Without even saying hello, the demon skewers the cult leader straight through the chest and aggressively dry-humps his dying torso.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 20) * 10;
            A.drawBot(g, 480 + j, 315, 110, 86, { style: 'vhs', face: 'eek', damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBloodSpray(g, 480, 290, t, 42, 210, 161);
            A.drawBalloon(g, 480, 130, 'WAIT—WE DIDN’T AGREE ON A SAFE WORD!!', 480, 260, 'comic');
          }
        },
        { dur: 3.2, bg: 'nightvision', sfx: 'splat', shake: 18,
          caption: 'The cameraman drops the camcorder and bolts for the stairs as wet demonic slapping echoes in the dark.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 270); g.rotate(0.45);
            A.drawBloodPool(g, 0, 80, 260, 60); A.drawSeveredArm(g, -60, 40, 0.4, 1.3); g.restore();
          }
        },
        { dur: 3.1, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'Static eats the magnetic tape. A blue VCR screen blinks politely into the void: "BE KIND, REWIND."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#0e28b8'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ffffff'; g.font = 'bold 44px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('BE KIND, REWIND', 480, 240);
            g.font = 'bold 20px "Courier New", monospace'; g.fillText('STOP ■  00:00:00', 480, 290);
          }
        },
        { dur: 2.5, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'Ejecting cursed VHS... returning you safely to Dust-Up.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#072210'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#48ff78'; g.font = 'bold 26px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('TAPE EJECTED', 480, 250);
          }
        }
      ]
    },

    /* 17. THE GUILLOTINE OF LORD CODPIECE (8 Panels | Gothic Woodcut | bot_ko) */
    {
      id: 'mac_17', title: 'The Guillotine of Lord Codpiece', style: 'gothic', music: 'mac_17', trigger: 'bot_ko',
      synopsis: 'Victorian woodcut penny dreadful: powdered-wig aristocrat Lord Codpiece tells starving dust-bunny peasants "Let them eat ass!" before the guillotine drops—and his severed head compliments a peasant’s rack from the basket.',
      panels: [
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: '"ACT IV — THE ARISTOCRAT’S LAST NUT. PARIS, 1793."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.fillRect(80, 70, 800, 320);
            g.strokeStyle = '#e5d4b3'; g.lineWidth = 4; g.strokeRect(98, 88, 764, 284);
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 34px Georgia, serif'; g.textAlign = 'center'; g.fillText('THE GUILLOTINE OF LORD CODPIECE', 480, 215);
            g.fillStyle = '#ff6f7d'; g.font = 'italic 22px Georgia, serif'; g.fillText('A Penny Dreadful in Eight Engravings', 480, 265);
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Powdered-wig robot aristocrat Lord Codpiece is marched up the scaffold before a bloodthirsty mob of starving peasants.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 118, 96, { style: 'gothic', wig: true, face: 'mad' });
            for (const x of [170, 260, 700, 790]) A.drawBunny(g, x, 345, 36, { style: 'gothic', mood: 'mad' });
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Defiant to the bitter end, Lord Codpiece spits upon the rabble: "If they have no bread—LET THEM EAT ASS!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 285, 148, 120, { style: 'gothic', wig: true, face: 'mad' });
            A.drawBalloon(g, 480, 115, 'Let them eat ASS, you filthy lint-ridden serfs!', 480, 200, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'They lock his chrome neck into the wooden lunette beneath the gleaming, angled blade of Madame Guillotine.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a2414'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(390, 55, 22, 330); g.fillRect(548, 55, 22, 330); g.fillRect(380, 55, 200, 24);
            g.fillStyle = '#e8e4dc'; g.beginPath(); g.moveTo(412, 84); g.lineTo(548, 84); g.lineTo(548, 138); g.lineTo(412, 112); g.closePath(); g.fill(); g.stroke();
            A.drawBot(g, 480, 326, 108, 76, { style: 'gothic', wig: true, face: 'eek' });
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'guillotine', shake: 26, flash: '#a80c1c',
          caption: 'SHING-THUNK!! The blade plummets like royal judgment—and a vivid woodcut geyser of crimson spot-color erupts twelve feet skyward!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a2414'; g.fillRect(390, 55, 22, 330); g.fillRect(548, 55, 22, 330);
            const by = A.lerp(84, 305, A.ease(A.clamp(t * 4.2, 0, 1)));
            g.fillStyle = '#e8e4dc'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(412, by); g.lineTo(548, by); g.lineTo(548, by + 54); g.lineTo(412, by + 28); g.closePath(); g.fill(); g.stroke();
            A.drawBloodSpray(g, 480, 315, t, 50, 250, 171);
          }
        },
        { dur: 3.6, bg: 'default', sfx: null, shake: 0,
          caption: 'His severed wigged head rolls cleanly into the wicker basket—eyes still alive for ten glorious seconds.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#9c7848'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(380, 275, 200, 110); g.strokeRect(380, 275, 200, 110);
            A.drawBot(g, 480, 275, 102, 74, { style: 'gothic', wig: true, face: 'idle', damaged: true });
            A.drawBloodPool(g, 480, 385, 130, 18);
          }
        },
        { dur: 3.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Locking eyes with a busty dust-bunny peasant in the front row, the severed head whispers its final aristocratic critique.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 330, 96, 70, { style: 'gothic', wig: true, face: 'idle', damaged: true });
            A.drawBunny(g, 640, 310, 56, { style: 'gothic', bikini: true, mood: 'eek' });
            A.drawBalloon(g, 340, 170, 'Mmm... magnificent rack, mademoiselle... *bleh*', 330, 285, 'comic');
          }
        },
        { dur: 2.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Vive la Révolution! The mob cheers and returns you to your slingshot.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c1c'; g.font = 'italic bold 42px Georgia, serif'; g.textAlign = 'center'; g.fillText('FINIS — VIVE LA RÉVOLUTION', 480, 250);
          }
        }
      ]
    },

    /* 18. THE PLAGUE DOCTOR'S ENEMA (7 Panels | Gothic | bunny_spent) */
    {
      id: 'mac_18', title: 'The Plague Doctor’s Enema', style: 'gothic', music: 'mac_18', trigger: 'bunny_spent',
      synopsis: 'London, 1666. Beaked Plague Doctor Gloryhole administers a six-foot brass bellows enema of leeches and hot sauce to a coughing dust bunny until he inflates and explodes in an engraved crimson cloud.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'LONDON, 1666. A mildly wheezing dust bunny lies upon a straw cot, regretting ever mentioning a sore throat.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b49258'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(300, 325, 360, 55); g.strokeRect(300, 325, 360, 55);
            A.drawBunny(g, 480, 296, 46, { style: 'gothic', mood: 'sad' });
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Enter Beaked Plague Doctor Gloryhole, wheeling in a six-foot brass bellows syringe marked "LEECHES & CAROLINA REAPER."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 305, 58, { style: 'gothic', hat: 'plague', suit: true });
            g.fillStyle = '#c89e48'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(420, 285, 220, 44); g.strokeRect(420, 285, 220, 44);
            g.fillRect(640, 300, 90, 14); g.strokeRect(640, 300, 90, 14);
            A.drawBalloon(g, 420, 130, 'Ah! Clearly your humors are imbalanced, good sir! Bend over!', 340, 230, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'scream', shake: 10,
          caption: 'SHOVE!! The patient’s eyes bulge to the size of shillings as the unlubricated brass nozzle achieves deep Restoration-era penetration.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 600, 305, 52, { style: 'gothic', mood: 'scream' });
            A.drawBunny(g, 320, 305, 54, { style: 'gothic', hat: 'plague', suit: true });
            g.fillStyle = '#c89e48'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(390, 300, 175, 26); g.strokeRect(390, 300, 175, 26);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'fart', shake: 12,
          caption: 'PUMP! PUMP! PUMP! With manic medical zeal, the Doctor inflates the poor bastard like a medieval Hindenburg.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 560, 280, 52 + A.clamp(t * 36, 0, 78), { style: 'gothic', mood: 'eek' });
            A.drawBunny(g, 250, 315, 50, { style: 'gothic', hat: 'plague', suit: true });
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'shotgun', shake: 26, flash: '#a80c1c',
          caption: 'KA-SPLORCH!! The patient detonates into an intricately crosshatched crimson explosion of leeches, chili seeds, and bowel tissue!',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 520, 260, t, 52, 260, 181);
            A.drawBunny(g, 240, 315, 52, { style: 'gothic', hat: 'plague', suit: true, bloody: true });
            A.drawSfxBurst(g, 520, 170, 'HUMORS PURGED!', '#a80c1c', '#f2e4c4', 0.92);
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'The Plague Doctor calmly pries two gold sovereigns out of a smoking kidney and tips his wide-brimmed hat: "Cured."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'gothic', hat: 'plague', suit: true, bloody: true });
            A.drawBloodPool(g, 480, 382, 220, 26);
            A.drawBalloon(g, 480, 125, 'Another triumph for 17th-century medicine. That’ll be £400.', 480, 215, 'comic');
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Remember to drink your mercury tonic! Returning to gameplay.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.font = 'italic bold 36px Georgia, serif'; g.textAlign = 'center'; g.fillText('“PATIENT EXPIRED IN EXCELLENT HEALTH.”', 480, 250);
          }
        }
      ]
    },

    /* 19. THE OPERA PHANTOM'S CHANDELIER (7 Panels | Gothic | block_break) */
    {
      id: 'mac_19', title: 'The Opera Phantom’s Chandelier', style: 'gothic', music: 'mac_19', trigger: 'block_break',
      synopsis: 'Grand Victorian Opera: while a diva robot hits high C, masked phantom Sloppy Seconds simultaneously cranks his shaft and saws through the chandelier rope, impaling her onstage to polite aristocratic applause.',
      panels: [
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'THE ROYAL DUST OPERA HOUSE. Soprano Diva Wet-Vac belts a glass-shattering high C beneath a two-ton crystal chandelier.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4b464'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(480, 40); g.lineTo(390, 130); g.lineTo(570, 130); g.closePath(); g.fill(); g.stroke();
            A.drawBot(g, 480, 315, 118, 98, { style: 'gothic', wig: true, face: 'eek' });
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'orgasm', shake: 6,
          caption: 'Up in the catwalk, the Masked Phantom (Sloppy Seconds) displays remarkable multitasking: sawing the chandelier rope while furiously cranking his hog.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 22) * 8;
            A.drawBunny(g, 440 + j * 0.5, 275, 56, { style: 'gothic', hat: 'hood', mood: 'happy' });
            g.strokeStyle = '#6c4824'; g.lineWidth = 8; g.beginPath(); g.moveTo(520, 60); g.lineTo(520, 380); g.stroke();
            A.drawBalloon(g, 520, 125, 'BRAVO!! I’M ABOUT TO REACH MY CRESCENDO!!', 455, 220, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: 'cleaver', shake: 12,
          caption: 'SNAP!! Both the rope and the Phantom give way at the exact same dramatic bar of Verdi.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#6c4824'; g.lineWidth = 8;
            g.beginPath(); g.moveTo(480, 40); g.lineTo(480, 150); g.moveTo(480, 210); g.lineTo(480, 360); g.stroke();
            A.drawSfxBurst(g, 480, 180, 'SNAP!!', '#a80c1c', '#f2e4c4', 0.9);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'crash', shake: 28, flash: '#a80c1c',
          caption: 'KRA-SHATTER!! Fourteen brass candle spikes impale the diva straight into the orchestra pit in a symphony of crimson spot-color!',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 260, A.ease(A.clamp(t * 3.5, 0, 1)));
            g.fillStyle = '#d4b464'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(480, y); g.lineTo(360, y + 105); g.lineTo(600, y + 105); g.closePath(); g.fill(); g.stroke();
            A.drawBloodSpray(g, 480, 315, t, 52, 260, 191);
            A.drawBloodPool(g, 480, 376, 220, 28);
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Up in the Royal Box, aristocratic bunnies raise their opera glasses through the arterial mist and murmur: "Exquisite staging."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 360, 305, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'smug' });
            A.drawBunny(g, 580, 305, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'Simply sublime! So bold! So visceral! Encore!', 390, 240, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'A single red rose—and a damp Kleenex—flutter down from the catwalk onto the skewered diva.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 230, 30);
            A.drawBot(g, 480, 342, 114, 78, { style: 'gothic', wig: true, face: 'dead', damaged: true, armless: true });
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The velvet curtain drops. Back to your fort, darling.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c1c'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 42px Georgia, serif'; g.textAlign = 'center'; g.fillText('ENCORE!  BRAVISSIMO!', 480, 250);
          }
        }
      ]
    },

    /* 20. THE SÉANCE OF MADAME HERPES (7 Panels | Gothic | bunny_launch) */
    {
      id: 'mac_20', title: 'The Séance of Madame Herpes', style: 'gothic', music: 'mac_20', trigger: 'bunny_launch',
      synopsis: 'Candlelit Victorian séance: Madame Herpes summons a ghost who grabs gullible robot Wedgie firmly by the crotch, unscrews his chassis 720 degrees off his pelvis, and spells L-M-A-O on the Ouija board.',
      panels: [
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'A Victorian parlor lit by three dripping skulls. Medium Madame Herpes joins hands with three gullible robots around a Ouija board.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#5c3820'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(480, 345, 250, 56, 0, 0, A.TAU); g.fill(); g.stroke();
            A.drawBunny(g, 480, 275, 52, { style: 'gothic', hat: 'veil', mood: 'smug' });
            A.drawBot(g, 260, 305, 82, 68, { style: 'gothic', face: 'eek' });
            A.drawBot(g, 700, 305, 82, 68, { style: 'gothic', face: 'eek' });
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Her eyes roll white: "O restless spirits of the Dust-Realm, cross the veil and TOUCH US!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 280, 66, { style: 'gothic', hat: 'veil', mood: 'eek' });
            A.drawBalloon(g, 480, 120, 'GIVE US A SIGN FROM BEYOND THE GRAVE!', 480, 210, 'comic');
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'scream', shake: 12,
          caption: 'A translucent ectoplasmic hand erupts right through the tabletop—and immediately seizes Wedgie firmly by the undercarriage.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 118, 92, { style: 'gothic', face: 'eek' });
            g.fillStyle = 'rgba(180,255,220,0.72)'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
            g.beginPath(); g.arc(480, 355, 36, 0, A.TAU); g.fill(); g.stroke();
            A.drawBalloon(g, 660, 150, 'OH GOD—IT’S GOT MY BALL BEARINGS!!', 530, 265, 'comic');
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'chainsaw', shake: 22, flash: '#a80c1c',
          caption: 'CRANK-TWIST-POP!! The poltergeist executes the legendary 720-Degree Dick-Twist, unscrewing Wedgie’s entire upper torso off his pelvis!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 260 - t * 65, 112, 86, { style: 'gothic', face: 'scream', angle: t * 18, damaged: true, armless: true });
            A.drawBloodSpray(g, 480, 320, t, 46, 220, 201);
            A.drawSfxBurst(g, 280, 165, 'TWIST-POP!!', '#a80c1c', '#f2e4c4', 0.92);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'splat', shake: 10,
          caption: 'Crimson rains softly down across the parlor carpet while Wedgie’s torso lodges upside-down in the ceiling molding.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 220, 30);
            A.drawBot(g, 480, 115, 108, 82, { style: 'gothic', face: 'dead', angle: Math.PI, damaged: true, armless: true });
          }
        },
        { dur: 3.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Slowly, ominously, the wooden Ouija planchette glides through the fresh blood to spell out a chilling message from the beyond: L - M - A - O.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4b482'; g.strokeStyle = '#1a110a'; g.lineWidth = 5;
            g.fillRect(210, 130, 540, 230); g.strokeRect(210, 130, 540, 230);
            g.fillStyle = '#a80c1c'; g.font = 'bold 68px Georgia, serif'; g.textAlign = 'center'; g.fillText('L  -  M  -  A  -  O', 480, 268);
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Madame Herpes pockets the séance fee: "No refunds on spectral castration." Back to gameplay.',
          draw(g, t, W, H, A) { A.drawBunny(g, 480, 305, 58, { style: 'gothic', hat: 'veil', mood: 'smug', bloody: true }); }
        }
      ]
    },

    /* 21. FIST OF THE LINT STAR (8 Panels | 80s Anime OVA | bot_ko) */
    {
      id: 'mac_21', title: 'Fist of the Lint Star', style: 'ova', music: 'mac_21', trigger: 'bot_ko',
      synopsis: '1980s Fist-of-the-North-Star ultra-violence anime OVA: Fluffer unleashes a 100-fist pressure-point barrage, walks away announcing "Your balls are already dead," and the robot volcanically erupts.',
      panels: [
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Dramatic anime close-up. Fluffer’s eyes gleam crimson beneath her shadowed headband: "Omae wa mou... FUCKED."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 315, 84, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'mad' });
            g.fillStyle = '#ff1744'; g.font = 'italic 34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('お前はもうファックされている', 480, 100);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'chainsaw', shake: 18,
          caption: 'ATATATATATATATA!! One hundred glowing pink fists strike the stunned robot’s sacred prostate pressure points in 0.4 seconds!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 310, 300, 62, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'mad' });
            A.drawBot(g, 620 + Math.sin(t * 50) * 12, 300, 124, 100, { style: 'ova', color: '#5e768f', face: 'ouch', damaged: true });
            g.strokeStyle = '#ff6ec7'; g.lineWidth = 4;
            for (let i = 0; i < 12; i++) {
              g.beginPath(); g.arc(480 + A.hash(i * 17 + Math.floor(t * 15)) * 160, 240 + A.hash(i * 23 + Math.floor(t * 15)) * 110, 18, 0, A.TAU); g.stroke();
            }
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'Silence. The robot dusts off his chassis and laughs arrogantly: "Heh... pathetic! Didn’t even scratch my chrome, bitch!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 295, 134, 108, { style: 'ova', color: '#5e768f', led: '#ffe85c', face: 'idle' });
            A.drawBalloon(g, 480, 125, 'IS THAT ALL YOU GOT, FLUFFBALL?! HAHAHAHA!', 480, 225, 'comic');
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Fluffer turns her back, trenchcoat billowing in crimson anime wind: "Three seconds. Your balls are already dead."',
          draw(g, t, W, H, A) { A.drawBunny(g, 480, 305, 68, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'smug' }); }
        },
        { dur: 3.2, bg: 'default', sfx: 'scream', shake: 12,
          caption: 'NANI?! Blinding pink laser cracks split the robot’s torso from crotch to visor as his chassis swells to triple size!',
          draw(g, t, W, H, A) {
            const sc = 1 + t * 0.25;
            A.drawBot(g, 480, 295, 134 * sc, 108 * sc, { style: 'ova', color: '#ff3868', led: '#ffffff', face: 'eek', damaged: true });
            A.drawBalloon(g, 480, 110, 'NANI?!?! MY BALL BEARINGS!!', 480, 210, 'comic');
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'HIDEEEBUUUUU!! He detonates in an apocalyptic 1986 OVA arterial geyser of crimson gore, shattered gears, and four spinning white gloves!',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 285, t, 60, 290, 211);
            A.drawSeveredArm(g, 220 - t * 80, 220, t * 14, 1.3); A.drawSeveredArm(g, 740 + t * 80, 200, -t * 14, 1.3);
            A.drawSfxBurst(g, 480, 165, 'HIDEEEBUUU!!', '#ff1744', '#ffffff', 1.1);
          }
        },
        { dur: 3.0, bg: 'default', sfx: null, shake: 0,
          caption: 'Crimson rain falls softly across the wasteland as Fluffer adjusts her headband without looking back.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 310, 66, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'idle', bloody: true });
            A.drawBloodPool(g, 480, 385, 260, 26);
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'TO BE CONTINUED... right back in this level!',
          draw(g, t, W, H, A) { g.fillStyle = '#ff1744'; g.font = 'italic 46px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('TO BE CONTINUED ➔', 480, 250); }
        }
      ]
    },

    /* 22. MECHA-PILOT BREAKDOWN (7 Panels | 80s Anime OVA | boss_hit) */
    {
      id: 'mac_22', title: 'Mecha-Pilot Breakdown', style: 'ova', music: 'mac_22', trigger: 'boss_hit',
      synopsis: 'Claustrophobic cockpit panic inside a boss robot: a washed-up middle-aged pilot, flashing ERECTILE FAILURE warnings, divorce, and a giant bunny lance piercing straight through the glass.',
      panels: [
        { dur: 3.3, bg: 'cockpit', sfx: 'siren', shake: 12,
          caption: 'INSIDE THE BOSS ROBOT’S ENTRY PLUG. Red LCL fluid bubbles violently as HUD alarms shriek: "WARNING: ERECTILE FAILURE."',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff1744'; g.lineWidth = 5; g.strokeRect(120, 75, 720, 310);
            g.fillStyle = Math.floor(t * 6) % 2 ? '#ff1744' : '#ffe85c';
            g.font = '42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('⚠ WARNING: ERECTILE FAILURE ⚠', 480, 160);
            A.drawBot(g, 480, 305, 92, 74, { style: 'ova', color: '#ff8a3d', face: 'eek' });
          }
        },
        { dur: 3.6, bg: 'cockpit', sfx: 'scream', shake: 14,
          caption: 'The mecha pilot, Gary, 53, twice divorced, slams both joysticks and weeps uncontrollably in existential midlife anime angst.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 36) * 8;
            A.drawBot(g, 480 + j, 295, 130, 102, { style: 'ova', color: '#ff8a3d', face: 'sad' });
            A.drawBalloon(g, 480, 118, 'MY WIFE GOT THE HOUSE! MY LAWYER GOT MY WIFE! IT NEVER USED TO DO THIS!', 480, 225, 'comic');
          }
        },
        { dur: 3.3, bg: 'cockpit', sfx: null, shake: 8,
          caption: 'Through the cracked panoramic monitor, a colossal glowing pink dust-bunny lance descends straight from low Earth orbit.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff4a9c'; g.lineWidth = 22; g.beginPath(); g.moveTo(760, 40); g.lineTo(480, 260); g.stroke();
            g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.beginPath(); g.moveTo(760, 40); g.lineTo(480, 260); g.stroke();
          }
        },
        { dur: 3.5, bg: 'cockpit', sfx: 'cleaver', shake: 28, flash: '#ffffff',
          caption: 'SHING-KRAK!! The lance punches effortlessly through the reinforced canopy and skewers the pilot’s seat straight through the spine!',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff1744'; g.lineWidth = 26; g.beginPath(); g.moveTo(780, 30); g.lineTo(260, 390); g.stroke();
            A.drawBot(g, 480, 270, 116, 92, { style: 'ova', face: 'dead', damaged: true, armless: true });
            A.drawBloodSpray(g, 480, 265, t, 52, 260, 221);
          }
        },
        { dur: 3.3, bg: 'cockpit', sfx: 'flatline', shake: 0,
          caption: 'The entire cockpit floods opaque scarlet. The glowing HUD calmly updates: "SYNC RATE: 0.0% — PILOT IS SOUP."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#8f0a1e'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ffffff'; g.font = '44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('SYNC RATE: 0.0%', 480, 210);
            g.fillStyle = '#ffe85c'; g.font = 'bold 28px monospace'; g.fillText('STATUS: PILOT IS SOUP', 480, 265);
          }
        },
        { dur: 3.1, bg: 'cockpit', sfx: null, shake: 0,
          caption: 'Back at NERV-Lint HQ, Commander Chode pushes up his reflective glasses: "Pathetic. Send in the next divorcé."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 68, { style: 'ova', color: '#9c8c80', suit: true, mood: 'smug' });
            g.fillStyle = '#ffffff'; g.fillRect(438, 270, 36, 16); g.fillRect(486, 270, 36, 16);
          }
        },
        { dur: 2.5, bg: 'cockpit', sfx: null, shake: 0,
          caption: 'Get back in the slingshot, Gary. Resuming gameplay.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffffff'; g.font = 'italic 34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('YOU CAN (NOT) UN-SUCK', 480, 250); }
        }
      ]
    },

    /* 23. SAMURAI CIRCUMCISION AT DUSK (7 Panels | 80s Anime OVA | bunny_launch) */
    {
      id: 'mac_23', title: 'Samurai Circumcision at Dusk', style: 'ova', music: 'mac_23', trigger: 'bunny_launch',
      synopsis: 'Blazing scarlet sunset samurai duel between Ronin Shocker and Cyber-Shogun Upright. One blinding katana flash: "Hah, you missed my heart!" "I wasn’t aiming for your heart."',
      panels: [
        { dur: 3.4, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Crimson dusk over the bamboo reeds. Ronin Shocker and Cyber-Shogun Upright lock eyes in dead silence.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 250, 325, 56, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'mad' });
            A.drawBot(g, 710, 315, 118, 102, { style: 'ova', color: '#4c5870', led: '#ff1744', face: 'mad' });
          }
        },
        { dur: 3.1, bg: 'dusk', sfx: null, shake: 0,
          caption: 'A single cherry blossom drifts between them on the evening breeze. Neither warrior blinks.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffb8d8'; g.beginPath(); g.ellipse(480 + Math.sin(t * 4) * 35, 160 + t * 55, 16, 8, t * 2, 0, A.TAU); g.fill();
            A.drawBunny(g, 230, 325, 52, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'mad' });
            A.drawBot(g, 730, 315, 114, 98, { style: 'ova', color: '#4c5870', face: 'mad' });
          }
        },
        { dur: 3.2, bg: 'dusk', sfx: 'slash', shake: 24, flash: '#ffffff',
          caption: 'ZING!! A single blinding white ink-slash cuts the screen diagonally in half as both warriors blur past each other!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#08020a'; g.fillRect(0, 0, W, H);
            g.strokeStyle = '#ffffff'; g.lineWidth = 18; g.beginPath(); g.moveTo(60, 400); g.lineTo(900, 95); g.stroke();
            g.strokeStyle = '#ff1744'; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 412); g.lineTo(900, 107); g.stroke();
          }
        },
        { dur: 3.4, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Back to back. Cyber-Shogun laughs triumphantly: "Fool! Your blade didn’t even touch my heart!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 280, 315, 118, 100, { style: 'ova', color: '#4c5870', led: '#ffe85c', face: 'idle' });
            A.drawBunny(g, 690, 325, 56, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'smug' });
            A.drawBalloon(g, 310, 150, 'HAHAHA! YOU MISSED MY HEART, PEASANT!', 285, 255, 'comic');
          }
        },
        { dur: 3.5, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Ronin Shocker clicks his katana cleanly back into its scabbard: "I wasn’t aiming for your heart, Shogun."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 660, 320, 62, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'smug' });
            A.drawBalloon(g, 560, 145, 'Check your crotchplate, asshole. *CLICK*', 655, 250, 'comic');
          }
        },
        { dur: 3.6, bg: 'dusk', sfx: 'splat', shake: 26, flash: '#ff1744',
          caption: 'A cleanly severed chrome attachment with a tiny red ribbon drops softly into the mud—followed by a thirty-foot arterial geyser!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 310, 325, 118, 98, { style: 'ova', color: '#4c5870', face: 'scream', damaged: true });
            A.drawBloodSpray(g, 310, 345, t, 56, 280, 231);
            g.fillStyle = '#c8d2de'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.beginPath(); if (g.roundRect) g.roundRect(475, 355, 58, 22, 11); else g.rect(475, 355, 58, 22); g.fill(); g.stroke();
          }
        },
        { dur: 3.0, bg: 'dusk', sfx: null, shake: 0,
          caption: 'HAIKU: "Autumn breeze blows red / No more Tinder for Shogun / Now throw your next shot."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.font = 'italic bold 28px Georgia, serif'; g.textAlign = 'center';
            g.fillText('Autumn breeze blows red', 480, 185); g.fillText('No more Tinder for Shogun', 480, 230); g.fillText('Now throw your next shot', 480, 275);
          }
        }
      ]
    },

    /* 24. TENTACLE LAUNDROMAT OF DOOM (8 Panels | 80s Anime OVA | bunny_spent) */
    {
      id: 'mac_24', title: 'Tentacle Laundromat of Doom', style: 'ova', music: 'mac_24', trigger: 'bunny_spent',
      synopsis: 'Steamy neon anime laundromat: Squirt leans into an industrial dryer yelling "Oh no, step-robot, I’m stuck!"—an eldritch tentacle monster attacks, only for her to whip out twin chainsaws and turn it into glowing sushi.',
      panels: [
        { dur: 3.3, bg: 'laundry', sfx: null, shake: 0,
          caption: '24-HOUR SPIN CYCLE XXX LAUNDROMAT. Neon steam fogs the glass at 3:00 AM.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#38304c'; g.strokeStyle = '#ff2e93'; g.lineWidth = 5;
            g.fillRect(460, 120, 270, 265); g.strokeRect(460, 120, 270, 265);
            g.fillStyle = '#120820'; g.beginPath(); g.arc(595, 255, 88, 0, A.TAU); g.fill(); g.stroke();
            A.drawBunny(g, 360, 320, 52, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'happy' });
          }
        },
        { dur: 3.5, bg: 'laundry', sfx: null, shake: 0,
          caption: 'Squirt leans suspiciously halfway into Dryer #6: "Oh NOOO! Step-robot, I’m completely stuck in the dryer! Whatever shall I do?!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#38304c'; g.fillRect(460, 120, 270, 265);
            g.fillStyle = '#120820'; g.beginPath(); g.arc(595, 255, 88, 0, A.TAU); g.fill();
            A.drawBunny(g, 515, 270, 52, { style: 'ova', color: '#ff9ad0', bikini: true, angle: 0.45, mood: 'smug' });
            A.drawBalloon(g, 330, 150, 'Help me step-robot! My fluffy ass is totally stuck!', 490, 255, 'comic');
          }
        },
        { dur: 3.4, bg: 'laundry', sfx: 'scream', shake: 16,
          caption: 'PLOT TWIST! No step-robot answers—instead, six slimy chrome hentai-tentacles erupt from the lint trap with glowing red eyes!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#120820'; g.beginPath(); g.arc(595, 255, 92, 0, A.TAU); g.fill();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(565, 240, 14, 0, A.TAU); g.arc(625, 240, 14, 0, A.TAU); g.fill();
            g.strokeStyle = '#a832ff'; g.lineWidth = 14;
            for (let i = 0; i < 5; i++) {
              g.beginPath(); g.moveTo(585, 260); g.quadraticCurveTo(440, 180 + i * 35 + Math.sin(t * 12 + i) * 20, 310, 210 + i * 30); g.stroke();
            }
            A.drawBunny(g, 360, 290, 48, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'eek' });
          }
        },
        { dur: 3.3, bg: 'laundry', sfx: 'chainsaw', shake: 12,
          caption: 'DOUBLE PLOT TWIST!! Squirt grins like a psychopath and whips twin gas-powered STIHL chainsaws out from under her skirt!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 66, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'mad' });
            g.fillStyle = '#ff6a18'; g.strokeStyle = '#0b0514'; g.lineWidth = 4;
            g.fillRect(290, 270, 120, 26); g.strokeRect(290, 270, 120, 26);
            g.fillRect(550, 270, 120, 26); g.strokeRect(550, 270, 120, 26);
            A.drawBalloon(g, 480, 120, 'WRONG DRYER, TENTACLE PERVERT!! *VROOOOM!*', 480, 215, 'comic');
          }
        },
        { dur: 3.6, bg: 'laundry', sfx: 'chainsaw', shake: 28, flash: '#ff1744',
          caption: 'BRRRR-SHRED-SPLAT!! She goes full Chainsaw-Man inside Dryer #6, turning the eldritch monster into glowing purple-and-crimson sushi chunks!',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 265, t, 58, 280, 241);
            g.fillStyle = '#b438ff'; g.strokeStyle = '#0b0514'; g.lineWidth = 3;
            for (let i = 0; i < 10; i++) {
              g.beginPath(); g.ellipse(220 + i * 58, 160 + ((t * 140 + i * 47) % 210), 22, 12, t * 6 + i, 0, A.TAU); g.fill(); g.stroke();
            }
            A.drawSfxBurst(g, 480, 165, 'CALAMARI TIME!!', '#ff1744', '#ffe85c', 1.0);
          }
        },
        { dur: 3.4, bg: 'laundry', sfx: 'splat', shake: 0,
          caption: 'The dryer dings gently. *DING!* Squirt steps out drenched head-to-toe in alien gore and lights a Marlboro Red.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 66, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'smug', bloody: true });
            A.drawBloodPool(g, 480, 376, 240, 28);
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(544, 316, 5, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.0, bg: 'laundry', sfx: null, shake: 0,
          caption: 'She tosses two quarters into the change machine: "Still cheaper than therapy."',
          draw(g, t, W, H, A) { A.drawBunny(g, 480, 305, 62, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'idle', bloody: true }); }
        },
        { dur: 2.5, bg: 'laundry', sfx: null, shake: 0,
          caption: 'Spin cycle complete. Returning you to the level!',
          draw(g, t, W, H, A) { g.fillStyle = '#ff2e93'; g.font = 'italic 42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('DRYER #6: OUT OF ORDER', 480, 250); }
        }
      ]
    }
,
    /* 25. THE GENDER REVEAL PARTY (7 Panels | Native Dust-Up | block_break) */
    {
      id: 'mac_25', title: 'The Gender Reveal Party', style: 'native', music: 'mac_25', trigger: 'block_break',
      synopsis: 'Expectant bunny-and-bot parents fire a backyard Tannerite gender-reveal cannon that vaporizes the neighborhood, rains flaming teddy bears and baby teeth, and drops a charred banner reading "IT’S A MISCARRIAGE!"',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'A wholesome backyard BBQ! Expectant parents Fluffer and Sweeper gather twenty cheering relatives around a suspiciously large steel mortar.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 50, { style: 'native', color: '#f4b4d8', mood: 'happy' });
            A.drawBot(g, 610, 310, 108, 86, { style: 'native', color: '#4fd0e0', face: 'idle' });
            g.fillStyle = '#363c48'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(450, 240, 60, 130); g.strokeRect(450, 240, 60, 130);
            A.drawBalloon(g, 480, 120, 'BOY OR GIRL?! LIGHT THE 80 POUNDS OF TANNERITE, HONEY!', 350, 250, 'comic');
          }
        },
        { dur: 3.1, bg: 'default', sfx: null, shake: 6,
          caption: 'Uncle Chode squints at the fuse with a lit Newport 100: "Pretty sure the guy at Bass Pro said use the whole bucket..."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 390, 320, 48, { style: 'native', color: '#9c8c80', mood: 'smug' });
            g.fillStyle = '#363c48'; g.fillRect(465, 240, 60, 130);
            g.fillStyle = '#ffbe24'; g.beginPath(); g.arc(495, 225, 10 + Math.sin(t * 28) * 5, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'KA-BOOOOOOOM!! A thermonuclear magenta-and-blue mushroom cloud vaporizes the deck, the fence, and three neighboring cul-de-sacs!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(480, 220, 165, 0, A.TAU); g.fill();
            g.fillStyle = '#58c4ff'; g.beginPath(); g.arc(480, 235, 118, 0, A.TAU); g.fill();
            g.fillStyle = '#ffe85c'; g.fillRect(435, 260, 90, 160);
            A.drawSfxBurst(g, 480, 190, 'KA-BOOM!!', '#ffe838', '#c8102e', 1.15);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'splat', shake: 16, flash: '#ff2647',
          caption: 'Flaming plush teddy bears, smoking diaper cakes, and severed party-hatted limbs rain gently down across four zip codes.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 160, t, 46, 260, 251);
            A.drawSeveredArm(g, 250, 160 + t * 80, t * 9, 1.1);
            A.drawSeveredArm(g, 700, 130 + t * 90, -t * 11, 1.1);
            A.drawBloodPool(g, 480, 376, 250, 30);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Inside the glowing radioactive crater, the singed parents blink slowly through the ash.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 380, 326, 48, { style: 'native', color: '#4a4044', mood: 'eek', bloody: true });
            A.drawBot(g, 580, 322, 102, 82, { style: 'native', color: '#3c4048', face: 'eek', damaged: true });
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'crash', shake: 6,
          caption: 'A single smoldering party banner flutters silently down from the clouds: "CONGRATS — IT’S A MISCARRIAGE!"',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 195, A.ease(A.clamp(t * 0.9, 0, 1)));
            g.fillStyle = '#f5e2c4'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(190, y, 580, 96); g.strokeRect(190, y, 580, 96);
            g.fillStyle = '#c8102e'; g.font = '34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('IT’S A MISCARRIAGE!', 480, y + 60);
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The fire department bills them $1.4 million. Back to your fort!',
          draw(g, t, W, H, A) { A.drawBloodPool(g, 480, 368, 220, 26); }
        }
      ]
    },

    /* 26. THE CASTING COUCH AUDITION (7 Panels | Grindhouse VHS | bunny_launch) */
    {
      id: 'mac_26', title: 'The Casting Couch Audition', style: 'vhs', music: 'mac_26', trigger: 'bunny_launch',
      synopsis: 'Gritty black-leather casting-couch VHS: sleazy producer Chode interviews a desperate rookie robot until a loose studio klieg light drops and electrocutes them both into smoking skeletons while the cameraman zooms in.',
      panels: [
        { dur: 3.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'BACKROOM CASTING VHS #412. A nervous rookie robot perches on a suspiciously sticky black leather sofa.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18141c'; g.strokeStyle = '#5a4e68'; g.lineWidth = 4;
            g.fillRect(220, 260, 520, 125); g.strokeRect(220, 260, 520, 125);
            A.drawBot(g, 480, 295, 114, 90, { style: 'vhs', color: '#68b8e0', face: 'eek' });
          }
        },
        { dur: 3.5, bg: 'studio', sfx: null, shake: 0,
          caption: 'Off-camera Producer Chode adjusts the camcorder zoom: "So tell the camera—what’ll you do for a starring role in Dust-Up 9?"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 280, 310, 54, { style: 'vhs', color: '#9c8c80', mood: 'smug' });
            A.drawBot(g, 620, 305, 108, 86, { style: 'vhs', color: '#68b8e0', face: 'sad' });
            A.drawBalloon(g, 330, 145, 'There is no actual job, pal—now show us that intake hose!', 295, 250, 'comic');
          }
        },
        { dur: 3.2, bg: 'studio', sfx: null, shake: 6,
          caption: 'Right above the leather sofa, a duct-taped 5,000-watt studio klieg light begins sparking violently.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#404856'; g.fillRect(420, 60 + Math.sin(t * 32) * 5, 120, 75);
            g.fillStyle = '#ffe85c'; g.beginPath(); g.arc(480, 140, 24, 0, A.TAU); g.fill();
            g.strokeStyle = '#6ef5ff'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(450, 130); g.lineTo(410, 185); g.lineTo(520, 175); g.stroke();
          }
        },
        { dur: 3.6, bg: 'studio', sfx: 'chainsaw', shake: 26, flash: '#6ef5ff',
          caption: 'KRA-ZZZZZAP!! The 5,000-watt rig plummets straight onto the couch, pumping 40,000 volts through leather, lint, and lube!',
          draw(g, t, W, H, A) {
            const flash = Math.floor(t * 16) % 2;
            g.fillStyle = flash ? '#ffffff' : '#18141c'; g.fillRect(220, 260, 520, 125);
            A.drawBunny(g, 390, 295, 50, { style: 'vhs', color: flash ? '#ffffff' : '#141016', mood: 'scream' });
            A.drawBot(g, 560, 295, 110, 86, { style: 'vhs', color: flash ? '#ffffff' : '#141016', face: 'scream' });
            A.drawSfxBurst(g, 480, 145, '40,000 VOLTS!', '#6ef5ff', '#ff1e56', 1.0);
          }
        },
        { dur: 3.4, bg: 'studio', sfx: 'splat', shake: 10,
          caption: 'Both producer and rookie pop like overcooked ballpark franks, leaving two steaming, crispy, blood-sizzling skeletons.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18141c'; g.fillRect(220, 260, 520, 125);
            A.drawBloodPool(g, 480, 376, 220, 26);
            A.drawBunny(g, 390, 315, 44, { style: 'vhs', color: '#2c282e', dead: true, bloody: true });
            A.drawBot(g, 560, 315, 104, 80, { style: 'vhs', color: '#2c282e', face: 'dead', damaged: true, armless: true });
          }
        },
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'Instead of calling 911, the unpaid camera intern calmly zooms in 400%: "Oh yeah... PornHub Premium is gonna LOVE this."',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#f5ff4a'; g.lineWidth = 4; g.strokeRect(240, 110, 480, 260);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 28px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('ZOOM  4.0x  [AUTO-UPLOAD]', 480, 240);
          }
        },
        { dur: 2.5, bg: 'studio', sfx: null, shake: 0,
          caption: 'We’ll call you. Back to your level!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff1e56'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('NEXT AUDITION PLEASE', 480, 250);
          }
        }
      ]
    },

    /* 27. THE MEAT GRINDER BALLET (7 Panels | Victorian Woodcut | bot_ko) */
    {
      id: 'mac_27', title: 'The Meat Grinder Ballet', style: 'gothic', music: 'mac_27', trigger: 'bot_ko',
      synopsis: 'Victorian Swan Lake ballet starring tutu-wearing robot ballerinas pirouetting gracefully straight into an ornate brass sausage grinder as aristocrats weep tears of joy.',
      panels: [
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: '"SWAN LAKE OF SLAUGHTER — BOLSHOI DUST THEATRE, 1884."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.fillRect(80, 70, 800, 320);
            g.strokeStyle = '#e5d4b3'; g.lineWidth = 4; g.strokeRect(98, 88, 764, 284);
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('THE MEAT GRINDER BALLET', 480, 215);
            g.fillStyle = '#ff6f7d'; g.font = 'italic 22px Georgia, serif'; g.fillText('A Graceful Tragedy in Seven Engravings', 480, 265);
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Three delicate robot ballerinas in frilly tutus glide en pointe across the candlelit stage.',
          draw(g, t, W, H, A) {
            for (let i = 0; i < 3; i++) {
              const bx = 260 + i * 220, by = 295 - Math.abs(Math.sin(t * 4 + i)) * 26;
              g.fillStyle = '#f5eedc'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
              g.beginPath(); g.ellipse(bx, by + 34, 62, 16, 0, 0, A.TAU); g.fill(); g.stroke();
              A.drawBot(g, bx, by, 84, 68, { style: 'gothic', face: 'idle' });
            }
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Center stage sits the centerpiece prop: a gleaming twelve-foot antique brass sausage grinder cranked by a grinning cherub.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b48a42'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(390, 120); g.lineTo(570, 120); g.lineTo(535, 250); g.lineTo(425, 250); g.closePath(); g.fill(); g.stroke();
            g.fillRect(410, 250, 140, 125); g.strokeRect(410, 250, 140, 125);
            g.fillRect(550, 285, 85, 42); g.strokeRect(550, 285, 85, 42);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'chainsaw', shake: 22, flash: '#a80c1c',
          caption: 'With breathtaking poise, the prima ballerina executes a triple pirouette directly into the whirring brass hopper!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b48a42'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(410, 240, 140, 135); g.strokeRect(410, 240, 140, 135);
            A.drawBot(g, 480, 195 + t * 25, 82, 66, { style: 'gothic', angle: t * 14, face: 'eek', damaged: true });
            A.drawBloodSpray(g, 480, 220, t, 46, 230, 271);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'splat', shake: 12,
          caption: 'SPLORCH!! An exquisite coiled crimson ribbon of artisanal robot bratwurst extrudes rhythmically out the spout!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b48a42'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(280, 240, 140, 135); g.strokeRect(280, 240, 140, 135);
            g.strokeStyle = '#a80c1c'; g.lineWidth = 22; g.lineCap = 'round';
            g.beginPath(); g.moveTo(420, 305); g.bezierCurveTo(540, 240, 600, 370, 740, 305); g.stroke();
            A.drawBloodPool(g, 600, 372, 160, 24);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'In the Royal Box, powdered dust-bunny aristocrats weep openly: "Magnificent! So tender! Pass the Dijon mustard!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 370, 305, 52, { style: 'gothic', hat: 'wig', suit: true, crying: true, mood: 'happy' });
            A.drawBunny(g, 580, 305, 52, { style: 'gothic', hat: 'wig', suit: true, crying: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'BRAVO!! HIGH ART!! NOW SERVE IT ON A BRIOCHE BUN!', 400, 240, 'comic');
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The sausages spell "FIN" across the floorboards. Returning to your slingshot.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c1c'; g.font = 'italic bold 48px Georgia, serif'; g.textAlign = 'center'; g.fillText('BRAVO!  FINIS!', 480, 250);
          }
        }
      ]
    },

    /* 28. MIDNIGHT AT THE STRIP-MALL VASECTOMY CLINIC (8 Panels | EC Comic | bunny_spent) */
    {
      id: 'mac_28', title: 'Strip-Mall Vasectomy Clinic', style: 'comic', music: 'mac_28', trigger: 'bunny_spent',
      synopsis: 'A coupon-clipping robot visits "Dr. Blowie’s $19.99 Express Snip-N-Dip" next to a Little Caesars—where the doctor sneezes mid-snip with hedge trimmers and offers free Crazy Bread as compensation.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: '11:45 PM at the Baltimore Strip Mall. Sandwiched between a vape shop and Little Caesars sits "EXPRESS SNIP-N-DIP ($19.99 WITH COUPON)."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#e8d8b8'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(190, 120, 580, 250); g.strokeRect(190, 120, 580, 250);
            g.fillStyle = '#d91628'; g.fillRect(210, 138, 540, 56);
            g.fillStyle = '#ffe85c'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('DR. BLOWIE’S $19.99 EXPRESS VASECTOMY', 480, 176, 500);
            A.drawBot(g, 480, 326, 98, 76, { style: 'comic', color: '#4fd0e0', face: 'idle' });
          }
        },
        { dur: 3.5, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Exam Room 1. The robot lies nervously in paper stirrups while Dr. Blowie strolls in smelling strongly of Fireball cinnamon whiskey.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.fillRect(320, 320, 340, 26);
            A.drawBot(g, 520, 294, 108, 78, { style: 'comic', color: '#4fd0e0', face: 'eek' });
            A.drawBunny(g, 260, 300, 52, { style: 'comic', color: '#e6d4be', suit: true, mood: 'smug' });
            A.drawBalloon(g, 330, 145, 'Relax pal, I watched half a YouTube tutorial this morning!', 275, 240, 'comic');
          }
        },
        { dur: 3.3, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Instead of surgical scissors, Dr. Blowie hefts a pair of rusted two-foot Ryobi garden hedge trimmers.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 360, 305, 54, { style: 'comic', color: '#e6d4be', suit: true, mood: 'happy' });
            // Giant shears
            g.strokeStyle = '#606878'; g.lineWidth = 14;
            g.beginPath(); g.moveTo(410, 300); g.lineTo(640, 240); g.moveTo(410, 280); g.lineTo(640, 340); g.stroke();
            A.drawBalloon(g, 600, 145, 'WAIT—ARE THOSE FROM HOME DEPOT?!', 550, 260, 'comic');
          }
        },
        { dur: 3.1, bg: 'morgue', sfx: 'scream', shake: 8,
          caption: 'Just as the blades line up, a stray dust mote tickles Dr. Blowie’s nose: "AH... AH... AAAH-CHOOOOO!!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480 + Math.sin(t * 36) * 8, 285, 76, { style: 'comic', color: '#e6d4be', suit: true, mood: 'eek' });
            A.drawSfxBurst(g, 480, 130, 'AH-CHOOO!!', '#ffe838', '#c8102e', 0.95);
          }
        },
        { dur: 3.6, bg: 'morgue', sfx: 'cleaver', shake: 28, flash: '#c8102e',
          caption: 'KA-SNIP-SCHLUCK!! He misses the vas deferens by six inches and cleanly amputates everything from the bellybutton down!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 520, 315, 114, 82, { style: 'comic', color: '#4fd0e0', face: 'scream', damaged: true, armless: true, bloodPool: 1.4 });
            A.drawBloodSpray(g, 480, 295, t, 52, 260, 281);
            A.drawSfxBurst(g, 290, 155, 'SNIP-SPLAT!!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 3.4, bg: 'morgue', sfx: 'splat', shake: 0,
          caption: 'Pressurized crimson shoots cleanly across the acoustic ceiling tiles as the robot stares down at his missing lower half.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 240, 32);
            A.drawBot(g, 480, 332, 114, 78, { style: 'comic', color: '#4fd0e0', face: 'eek', damaged: true, armless: true });
            A.drawBalloon(g, 480, 145, 'MY PELVIS!! YOU TOOK MY WHOLE DAMN PELVIS!!', 480, 275, 'comic');
          }
        },
        { dur: 3.5, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Dr. Blowie wipes the hedge trimmers on his smock: "Look, technically you can’t get anyone pregnant now. Here’s a voucher for free Crazy Bread."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 62, { style: 'comic', color: '#e6d4be', suit: true, mood: 'smug', bloody: true });
            g.fillStyle = '#ff7b1c'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.fillRect(555, 280, 115, 52); g.strokeRect(555, 280, 115, 52);
            g.fillStyle = '#ffffff'; g.font = '800 13px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('FREE CRAZY', 612, 302); g.fillText('BREAD!', 612, 320);
          }
        },
        { dur: 2.6, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Leave us 5 stars on Yelp! Returning to gameplay.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe85c'; g.font = '44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('★★★★★  NO MORE KIDS!', 480, 250);
          }
        }
      ]
    },

    /* 29. DETECTIVE FLUFFER & THE SERIAL SUCKER (8 Panels | BTAS Noir | bot_ko) */
    {
      id: 'mac_29', title: 'Detective Fluffer & The Serial Sucker', style: 'btas', music: 'mac_29', trigger: 'bot_ko',
      synopsis: 'BTAS crime-scene noir: Detective Fluffer inspects a chalk outline of an inside-out robot in a pouring alley, hears heavy breathing in the dark behind her, and blasts the Serial Sucker through her trenchcoat pocket.',
      panels: [
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: '"THE SERIAL SUCKER STRIKES AGAIN." Yellow police tape whips across a rain-drenched alley.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.fillRect(0, 240, W, 32);
            g.fillStyle = '#090308'; g.font = '20px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('CRIME SCENE DO NOT CROSS  •  CRIME SCENE DO NOT CROSS  •  CRIME SCENE', 480, 263);
          }
        },
        { dur: 3.5, bg: 'city', sfx: null, shake: 0,
          caption: 'Detective Fluffer crouches beside a chalk outline filled with an inexplicably inside-out robot vacuum.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 560, 365, 165, 30);
            A.drawBot(g, 560, 342, 110, 78, { style: 'btas', face: 'dead', damaged: true, armless: true });
            A.drawBunny(g, 310, 322, 54, { style: 'btas', hat: 'fedora', mood: 'mad' });
            A.drawBalloon(g, 360, 155, 'Third victim this week. Sucked the chrome clean off his pelvis.', 320, 265, 'btas');
          }
        },
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: 'The rookie cop pukes into a storm drain: "Jesus, Detective—what kind of sick bastard does this?!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 640, 330, 48, { style: 'btas', hat: 'cop', mood: 'eek' });
            g.fillStyle = '#78d848'; g.beginPath(); g.ellipse(585, 368, 42, 14, 0, 0, A.TAU); g.fill();
            A.drawBunny(g, 320, 320, 54, { style: 'btas', hat: 'fedora', mood: 'idle' });
          }
        },
        { dur: 3.4, bg: 'city', sfx: null, shake: 0,
          caption: 'Suddenly, the alley lights die. Behind a dumpster, a low rhythmic vacuum hum begins to rev in the pitch dark...',
          draw(g, t, W, H, A) {
            g.fillStyle = '#040206'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ff1744';
            g.beginPath(); g.arc(640, 235, 12, 0, A.TAU); g.arc(700, 235, 12, 0, A.TAU); g.fill();
            A.drawBunny(g, 270, 320, 56, { style: 'btas', hat: 'fedora', mood: 'mad' });
          }
        },
        { dur: 3.4, bg: 'city', sfx: 'scream', shake: 12,
          caption: 'A towering trenchcoat silhouette lunges from the shadows, six industrial suction hoses hissing like vipers!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 620, 285, 148, 128, { style: 'btas', led: '#ff1744', face: 'mad' });
            A.drawBalloon(g, 560, 118, 'TIME TO GET SUCKED DRY, DETECTIVE!!', 610, 210, 'btas');
            A.drawBunny(g, 260, 320, 54, { style: 'btas', hat: 'fedora', mood: 'smug' });
          }
        },
        { dur: 3.5, bg: 'city', sfx: 'shotgun', shake: 26, flash: '#ffffff',
          caption: 'Fluffer doesn’t even pull her hand from her trenchcoat pocket. BLAM!! BLAM!! BLAM!! Three .44 Magnum slugs punch straight through the killer’s visor!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 250, 320, 54, { style: 'btas', hat: 'fedora', mood: 'smug' });
            g.fillStyle = '#ffe85c'; g.beginPath(); g.moveTo(310, 315); g.lineTo(445, 285); g.lineTo(410, 322); g.lineTo(455, 345); g.closePath(); g.fill();
            A.drawBot(g, 650, 320, 142, 114, { style: 'btas', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            A.drawBloodSpray(g, 650, 280, t, 52, 250, 291);
          }
        },
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: 'Crimson mixes with rainwater down the sewer grate. Fluffer lights a fresh cigarette off the smoking barrel.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 560, 372, 230, 34);
            A.drawBunny(g, 360, 320, 58, { style: 'btas', hat: 'fedora', mood: 'idle' });
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(420, 336, 5, 0, A.TAU); g.fill();
          }
        },
        { dur: 2.8, bg: 'city', sfx: null, shake: 0,
          caption: '"Case closed. That’s what happens when you blow without asking." Back to the fort.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5e6d8'; g.font = 'italic bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('CASE CLOSED.', 480, 250);
          }
        }
      ]
    },

    /* 30. COOKING WITH HANNIBAL CHODE (7 Panels | Grindhouse VHS | block_break) */
    {
      id: 'mac_30', title: 'Cooking with Hannibal Chode', style: 'vhs', music: 'mac_30', trigger: 'block_break',
      synopsis: '1980s PBS VHS cooking show where Chef Chode wears a blood-soaked chef toque and prepares "Pan-Seared Mini-Bot Testicles in Lint-Blood Jus" live on air while the screaming ingredient is strapped to the cutting board.',
      panels: [
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'PBS CHANNEL 42 // 2:30 AM: "BON APPÉTIT, MOTHERFUCKERS! WELCOME TO COOKING WITH HANNIBAL CHODE!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 62, { style: 'vhs', color: '#e6d4be', suit: true, mood: 'happy', bloody: true });
            // Tall white chef hat
            g.fillStyle = '#ffffff'; g.strokeStyle = '#080510'; g.lineWidth = 4;
            g.fillRect(435, 165, 90, 62); g.strokeRect(435, 165, 90, 62);
            g.beginPath(); g.arc(452, 162, 26, 0, A.TAU); g.arc(480, 152, 30, 0, A.TAU); g.arc(508, 162, 26, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.5, bg: 'studio', sfx: null, shake: 0,
          caption: 'Today’s rustic French entrée: "Pan-Seared Mini-Bot Nuts in a Velvet Arterial Reduction." Freshness is key!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c49058'; g.fillRect(280, 325, 400, 45);
            A.drawBot(g, 480, 300, 96, 72, { style: 'vhs', color: '#4fd0e0', face: 'scream' });
            A.drawBalloon(g, 630, 150, 'I THOUGHT I WAS A GUEST JUDGE!! UNTIE ME!!', 510, 260, 'comic');
          }
        },
        { dur: 3.5, bg: 'studio', sfx: 'cleaver', shake: 24, flash: '#ff1e56',
          caption: 'CHOP-CHOP-CHOP!! Chef Chode juliennes the screaming mini-bot with Michelin-star knife discipline!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c49058'; g.fillRect(280, 325, 400, 45);
            A.drawCleaver(g, 480, 240 + Math.sin(t * 28) * 35, 1.1, 0.15, true);
            A.drawBloodSpray(g, 480, 310, t, 48, 220, 301);
            A.drawSfxBurst(g, 280, 160, 'JULIENNED!', '#f5ff4a', '#ff1e56', 0.95);
          }
        },
        { dur: 3.4, bg: 'studio', sfx: 'splat', shake: 8,
          caption: 'Toss into a screaming hot cast-iron skillet with butter, shallots, and a generous splash of Chianti! *SIZZLE!*',
          draw(g, t, W, H, A) {
            g.fillStyle = '#222026'; g.strokeStyle = '#ffffff'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(480, 320, 165, 48, 0, 0, A.TAU); g.fill(); g.stroke();
            A.drawBloodPool(g, 480, 315, 130, 32);
            g.fillStyle = '#ff6a18';
            for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(380 + i * 26, 260 - Math.abs(Math.sin(t * 9 + i)) * 55, 14, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 3.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'Chef Chode takes a dainty forkful, closes his eyes, and moans sensually: "Mmm... pairs wonderfully with a dry Riesling and human tears."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 66, { style: 'vhs', color: '#e6d4be', suit: true, mood: 'happy', bloody: true });
            A.drawBalloon(g, 480, 125, 'If you don’t have fresh robot balls, store-bought is fine!', 480, 225, 'comic');
          }
        },
        { dur: 3.2, bg: 'studio', sfx: null, shake: 0,
          caption: 'A scrolling VHS recipe card pops up: "SERVES 4 — PREP TIME: 1 SCREAM."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#102870'; g.fillRect(140, 105, 680, 265);
            g.strokeStyle = '#f5ff4a'; g.lineWidth = 5; g.strokeRect(140, 105, 680, 265);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('RECIPE: PAN-SEARED BOT NUTS', 480, 185);
            g.fillStyle = '#ffffff'; g.font = 'bold 22px "Courier New", monospace';
            g.fillText('1 LIVE ROBOT • 2 TBSP BUTTER • ZERO REMORSE', 480, 250);
          }
        },
        { dur: 2.5, bg: 'studio', sfx: null, shake: 0,
          caption: 'Funded by viewers like you. Back to your level!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5ff4a'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('BON APPÉTIT, SICKO!', 480, 250);
          }
        }
      ]
    },

    /* 31. THE ROLLERCOASTER DECAPITATION (7 Panels | Native Dust-Up | bunny_launch) */
    {
      id: 'mac_31', title: 'The Rollercoaster Decapitation', style: 'native', music: 'mac_31', trigger: 'bunny_launch',
      synopsis: 'Sunny Dust-Up theme park! Five ecstatic bunnies ride the "Anal Intruder Coaster" with hands raised—ignoring "KEEP HEADS INSIDE" right before a low girder shears the front row off while the ride camera flashes "$24.99!"',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'FUN-LAND AMUSEMENT PARK! Four thrilled dust bunnies strap into the front cars of the towering "ANAL INTRUDER COASTER!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff3858'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(180, 290, 600, 75); g.strokeRect(180, 290, 600, 75);
            for (let i = 0; i < 4; i++) A.drawBunny(g, 260 + i * 145, 275, 42, { style: 'native', color: ['#e6d4be','#ff9ad0','#98e0ff','#ffe878'][i], mood: 'happy' });
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'As they scream down the 90-degree drop at 85 MPH, they completely ignore a flashing neon safety sign: "LOW STEEL BEAM — DUCK, DUMBASS!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(210, 120, 540, 170); g.strokeRect(210, 120, 540, 170);
            g.fillStyle = '#c8102e'; g.font = '42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('⚠ LOW STEEL BEAM ⚠', 480, 192);
            g.fillStyle = '#2a1230'; g.font = '800 28px Nunito, system-ui, sans-serif'; g.fillText('KEEP HEADS INSIDE CAR!', 480, 248);
          }
        },
        { dur: 3.1, bg: 'default', sfx: null, shake: 6,
          caption: 'Front-row bunny Fluffer stands completely upright on the seat: "WOOOO!! LOOK MA, NO SEATBELT!!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 260, 58, { style: 'native', color: '#e6d4be', mood: 'happy' });
            // Approaching horizontal steel I-beam
            g.fillStyle = '#485262'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(0, 175, W, 38); g.strokeRect(0, 175, W, 38);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'cleaver', shake: 28, flash: '#ff2647',
          caption: 'CLANG-SHING-SPLAT!! The low girder shears all four front-row heads cleanly off like ninepins in a dazzling rainbow of cel-shaded gore!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#485262'; g.fillRect(0, 175, W, 38);
            A.drawBloodSpray(g, 320, 210, t, 32, 200, 311);
            A.drawBloodSpray(g, 640, 210, t, 32, 200, 312);
            A.drawSfxBurst(g, 480, 130, 'STRIKE!!', '#ffe838', '#ff2647', 1.05);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'splat', shake: 8,
          caption: 'Four headless bunny torsos continue cheerfully throwing their hands up through the corkscrew loop, spraying everyone in rows 2 through 8.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff3858'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(180, 290, 600, 75); g.strokeRect(180, 290, 600, 75);
            for (let i = 0; i < 4; i++) { const x = 262 + i * 145, up = Math.sin(t * 9 + i) * 8; g.fillStyle = ['#e6d4be', '#ff9ac8', '#8fd8ff', '#ffe27a'][i]; g.beginPath(); g.ellipse(x, 282, 30, 26, 0, Math.PI, A.TAU); g.fill(); g.stroke(); for (const s of [-1, 1]) { g.lineWidth = 9; g.beginPath(); g.moveTo(x + s * 24, 274); g.lineTo(x + s * 38, 226 + up * s); g.stroke(); g.lineWidth = 4; g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(x + s * 38, 222 + up * s, 10, 0, A.TAU); g.fill(); g.stroke(); } g.fillStyle = '#c8102e'; g.beginPath(); g.ellipse(x, 257, 15, 6, 0, 0, A.TAU); g.fill(); g.stroke(); }
            g.fillStyle = '#ff3858'; g.fillRect(180, 290, 600, 75); g.strokeRect(180, 290, 600, 75); for (let i = 0; i < 4; i++) A.drawBloodSpray(g, 260 + i * 145, 255, t % 1.1, 14, 110, 315 + i);
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'FLASH!! At the gift shop exit, the automated ride-photo monitor proudly displays the exact moment of impact: "BUY YOUR SOUVENIR PHOTO — $24.99!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(220, 95, 520, 290); g.strokeRect(220, 95, 520, 290);
            A.drawBloodPool(g, 480, 235, 190, 80);
            g.fillStyle = '#ff2647'; g.fillRect(240, 318, 480, 52);
            g.fillStyle = '#ffe85c'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('BUY YOUR RIDE PHOTO — ONLY $24.99!', 480, 353, 440);
          }
        },
        { dur: 2.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Thank you for riding Fun-Land! Please collect your loose limbs at the exit.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1230'; g.font = '800 38px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('NEXT TRAIN BOARDING!', 480, 250);
          }
        }
      ]
    },

    /* 32. CYBER-YAKUZA DEBT COLLECTION (7 Panels | 80s Anime OVA | boss_hit) */
    {
      id: 'mac_32', title: 'Cyber-Yakuza Debt Collection', style: 'ova', music: 'mac_32', trigger: 'boss_hit',
      synopsis: 'Neon Tokyo rain: Yakuza Boss Upright demands late gambling vigorish from Stiffy, and goes to take a pinky as an apology. He sneezes, takes both arms, and sets off an anime blood-volcano.',
      panels: [
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'NEO-SHINJUKU ROOFTOP, 1988. Cyber-Yakuza Boss Upright towers over trembling gambler Stiffy in pouring neon rain.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 640, 285, 148, 128, { style: 'ova', color: '#383048', led: '#ff1744', face: 'mad' });
            A.drawBunny(g, 290, 330, 48, { style: 'ova', color: '#e6d4be', mood: 'eek', crying: true });
            A.drawBalloon(g, 560, 115, 'You owe the syndicate 500,000 yen, lint-boy. You know the traditional apology.', 615, 210, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'Sweating bullets, Stiffy puts his tiny left paw on the mahogany block. Boss Upright raises a gleaming blade. "Just the pinky tip, right?!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#5c3318'; g.fillRect(360, 330, 240, 55);
            A.drawBunny(g, 330, 305, 52, { style: 'ova', color: '#e6d4be', mood: 'eek' });
            A.drawBot(g, 700, 290, 138, 118, { style: 'ova', color: '#383048', led: '#ff1744', face: 'mad' });
            A.drawCleaver(g, 565, 235 + Math.sin(t * 5) * 5, 0.8, 0.3, false);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'slash', shake: 24, flash: '#ff1744',
          caption: 'SHING-KRAK!! The Boss sneezes mid-swing and lops off Stiffy’s ENTIRE left arm, right at the collarbone!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 360, 315, 54, { style: 'ova', color: '#e6d4be', mood: 'scream', bloody: true });
            A.drawSeveredArm(g, 620, 260, 0.8, 1.25);
            A.drawBloodSpray(g, 410, 300, t, 46, 240, 321);
            A.drawSfxBurst(g, 620, 145, 'OOPS!!', '#ffe85c', '#ff1744', 0.95);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'cleaver', shake: 26, flash: '#ffffff',
          caption: 'Mortified, the Boss lunges to catch the falling arm, knife first, and cleanly shears off the right one AND both ears!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 325, 54, { style: 'ova', color: '#e6d4be', mood: 'scream', bloody: true, split: 0.45 });
            A.drawBloodSpray(g, 480, 285, t, 56, 280, 322);
            A.drawSeveredArm(g, 240, 230, -0.9, 1.25); A.drawSeveredArm(g, 720, 220, 0.9, 1.25);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'splat', shake: 12,
          caption: 'A thirty-foot crimson anime geyser blasts straight into the Neo-Tokyo skyline as Stiffy wobbles like a garden sprinkler.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 330, t, 64, 300, 323);
            A.drawBloodPool(g, 480, 376, 260, 30);
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Yakuza Boss Upright wipes blood off his sunglasses, visibly uncomfortable: "Whoa—okay bro, that one’s on me. Debt forgiven. Please call an ambulance."',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 138, 114, { style: 'ova', color: '#383048', led: '#ffe85c', face: 'eek', damaged: true });
            A.drawBalloon(g, 480, 120, 'Jesus Christ man, I just wanted a fingertip! Keep the money!', 480, 220, 'comic');
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'HONOR RESTORED (MOSTLY). Back to your level!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff1744'; g.font = 'italic 40px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('DEBT PAID IN FULL', 480, 250);
          }
        }
      ]
    },

    /* 33. THE HAUNTED GLORYHOLE OF VICTORIAN LONDON (7 Panels | Gothic | bunny_spent) */
    {
      id: 'mac_33', title: 'Haunted Gloryhole of Whitechapel', style: 'gothic', music: 'mac_33', trigger: 'bunny_spent',
      synopsis: 'Foggy 1888 Whitechapel: a monocled gentleman robot steps up to "YE OLDE GLORYE HOOLE" only for Jack the Ripper’s spectral shears to snip off his brass undercarriage and mount it in a museum shadowbox.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'WHITECHAPEL FOG, 1888. Beneath a flickering gas lamp, an ornate mahogany alley panel bears a brass plaque: "YE OLDE GLORYE HOOLE."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4e2c18'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(360, 100, 440, 285); g.strokeRect(360, 100, 440, 285);
            g.fillStyle = '#1a110a'; g.beginPath(); g.arc(540, 270, 34, 0, A.TAU); g.fill();
            g.fillStyle = '#d4b464'; g.fillRect(420, 130, 260, 42); g.strokeRect(420, 130, 260, 42);
            g.fillStyle = '#1a110a'; g.font = 'italic bold 19px Georgia, serif'; g.textAlign = 'center'; g.fillText('YE OLDE GLORYE HOOLE', 550, 157);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Sir Reginald Sweeper adjusts his monocle and approaches with aristocratic enthusiasm: "Splendid! A spot of anonymous Victorian relief!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 380, 315, 104, 84, { style: 'gothic', wig: true, face: 'idle' });
            g.fillStyle = '#4e2c18'; g.fillRect(540, 100, 300, 285);
            g.fillStyle = '#1a110a'; g.beginPath(); g.arc(570, 300, 28, 0, A.TAU); g.fill();
            A.drawBalloon(g, 330, 155, 'Tally-ho! Mind the brass polish, darling!', 380, 260, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'On the dark side of the mahogany partition, the glowing crimson eyes of Jack the Dust-Ripper gleam above sharpened tailor’s shears.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 62, { style: 'gothic', hat: 'plague', suit: true });
            g.strokeStyle = '#e8e4dc'; g.lineWidth = 10;
            g.beginPath(); g.moveTo(390, 220); g.lineTo(590, 330); g.moveTo(390, 330); g.lineTo(590, 220); g.stroke();
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'guillotine', shake: 26, flash: '#a80c1c',
          caption: 'SNICK-SNACK!! A single aristocratic shriek echoes across the Thames as vivid crimson spot-color floods the cobblestones!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 360 + Math.sin(t * 42) * 10, 325, 104, 84, { style: 'gothic', wig: true, face: 'scream', damaged: true, armless: true });
            A.drawBloodSpray(g, 520, 295, t, 52, 250, 331);
            A.drawSfxBurst(g, 540, 155, 'GOOD HEAVENS!!', '#a80c1c', '#f2e4c4', 0.95);
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'Sir Reginald collapses elegantly onto the cobbles, gasping his final polite protest: "Rude... terribly, terribly rude..."',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 220, 30);
            A.drawBot(g, 480, 338, 106, 78, { style: 'gothic', wig: true, face: 'dead', angle: -0.35, damaged: true, armless: true });
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Today, his neatly snipped brass attachment sits proudly in the British Museum behind velvet rope: "EXHIBIT 1888-B."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c101c'; g.strokeStyle = '#d4b464'; g.lineWidth = 8;
            g.fillRect(280, 115, 400, 235); g.strokeRect(280, 115, 400, 235);
            g.fillStyle = '#d4b464'; g.beginPath(); g.roundRect(435, 200, 90, 34, 15); g.fill();
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 18px Georgia, serif'; g.textAlign = 'center';
            g.fillText('EXHIBIT 1888-B: SIR REGINALD’S KNOB', 480, 315);
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Cheerio, governor. Back to the level.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.font = 'italic bold 36px Georgia, serif'; g.textAlign = 'center'; g.fillText('GOD SAVE THE QUEEN', 480, 250);
          }
        }
      ]
    },

    /* 34. LAST RITES AT THE TACO BELL DRIVE-THRU (8 Panels | EC Comic | bot_ko) */
    {
      id: 'mac_34', title: 'Last Rites at the Taco Bell Drive-Thru', style: 'comic', music: 'mac_34', trigger: 'bot_ko',
      synopsis: 'A gut-shot, dying robot pulls up to a 2 AM Taco Bell speaker clutching his spilling intestines, begging the stoned teenage bunny cashier for one final Baja Blast before expiring over the horn.',
      panels: [
        { dur: 3.4, bg: 'grave', sfx: 'siren', shake: 8,
          caption: '2:47 AM. Trailing a 40-foot ribbon of crimson oil and copper intestines, a mortally wounded robot coasts up to the Taco Bell drive-thru speaker.',
          draw(g, t, W, H, A) {
            // Taco Bell speaker box
            g.fillStyle = '#6c2488'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(640, 145, 175, 235); g.strokeRect(640, 145, 175, 235);
            g.fillStyle = '#ffe85c'; g.font = '22px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('TACO HELL', 728, 185);
            A.drawBot(g, 330, 326, 118, 86, { style: 'comic', color: '#6b849e', face: 'ouch', damaged: true, armless: true, bloodPool: 1.2 });
          }
        },
        { dur: 3.5, bg: 'grave', sfx: null, shake: 0,
          caption: 'The speaker crackles to life with the dead-eyed voice of a thoroughly baked teenage dust bunny: "Yo, welcome to Taco Hell, whatchu want?"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 66, { style: 'comic', color: '#c8b8a8', mood: 'smug' });
            A.drawBalloon(g, 480, 125, 'Bruh, heads up the freeze machine is busted again.', 480, 215, 'comic');
          }
        },
        { dur: 3.7, bg: 'grave', sfx: 'splat', shake: 10,
          caption: 'Coughing blood onto the steering wheel, the dying robot whispers his final earthly craving into the mic.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 315, 140, 102, { style: 'comic', color: '#6b849e', face: 'sad', damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBloodSpray(g, 520, 295, t, 22, 130, 341);
            A.drawBalloon(g, 480, 125, 'Please... I’m bleeding out... just give me one Crunchwrap Supreme and a large Baja Blast... no ice...', 480, 250, 'comic');
          }
        },
        { dur: 3.4, bg: 'grave', sfx: null, shake: 0,
          caption: 'Pause. The stoned cashier hits his vape pen loudly over the intercom: "Want Diablo sauce with that, chief?"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 64, { style: 'comic', color: '#c8b8a8', mood: 'happy' });
            g.fillStyle = 'rgba(235,245,255,0.55)'; g.beginPath(); g.arc(570, 255, 42, 0, A.TAU); g.arc(620, 225, 36, 0, A.TAU); g.fill();
            A.drawBalloon(g, 430, 130, 'That’ll be $11.47. Pull up to the first window, bro.', 475, 225, 'comic');
          }
        },
        { dur: 3.5, bg: 'grave', sfx: 'flatline', shake: 0,
          caption: 'His lifeless visor slumps onto the steering wheel. *HOOOOOOOOONK!* He dies six feet short of the Nacho Fries.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 336, 136, 96, { style: 'comic', color: '#4d5866', face: 'dead', angle: 0.25, damaged: true, armless: true, bloodPool: 1.5 });
            A.drawSfxBurst(g, 480, 155, 'HOOOOOONK!!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 3.4, bg: 'grave', sfx: null, shake: 0,
          caption: 'The cashier leans out the window tossing a packet of Mild Sauce onto the corpse: "YO SIR, YOU CAN’T DIE HERE! YOU’RE HOLDING UP THE LINE!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 670, 260, 50, { style: 'comic', color: '#c8b8a8', mood: 'mad' });
            A.drawBot(g, 330, 342, 114, 82, { style: 'comic', color: '#4d5866', face: 'dead', damaged: true, armless: true, bloodPool: 1.5 });
            A.drawBalloon(g, 520, 125, 'BRO THERE’S A HONDA ODYSSEY BEHIND YOU! MOVE YOUR CORPSE!', 645, 215, 'comic');
          }
        },
        { dur: 3.2, bg: 'grave', sfx: null, shake: 0,
          caption: 'A single stray raccoon climbs into the driver seat, grabs the Baja Blast, and drives the corpse away into the Baltimore night.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#38343c'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(480 + t * 90, 320, 52, 36, 0, 0, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#40e8d0'; g.fillRect(510 + t * 90, 285, 22, 36);
          }
        },
        { dur: 2.5, bg: 'grave', sfx: null, shake: 0,
          caption: 'Live Más. Die Harder. Back to your level!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe85c'; g.font = '42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('LIVE MÁS. DIE HARDER.', 480, 250);
          }
        }
      ]
    }

,
    /* 35. THE CIRCUMCISION OF ROBO-RABBI (7 Panels | EC Comic | bot_ko) */
    {
      id: 'mac_35', title: 'The Bris of Baby Sweeper', style: 'comic', music: 'mac_35', trigger: 'bot_ko',
      synopsis: 'A joyous laundry-room bris where Rabbi Chode downs four Manischewitz shots, slips with a Black & Decker reciprocating saw, hoses the bagels and lox in crimson, and Grandma shrieks "Mazel Tov!"',
      panels: [
        { dur: 3.3, bg: 'buffet', sfx: null, shake: 0,
          caption: 'A joyous Sunday morning bris in the Skidmark Room! Bagels, lox, shmear, and thirty beaming relatives.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 300);
            A.drawBot(g, 480, 255, 76, 58, { style: 'comic', color: '#84d8ff', propHat: true, face: 'idle' });
            A.drawBunny(g, 240, 325, 44, { style: 'comic', color: '#e6d4be', suit: true, mood: 'happy' });
            A.drawBunny(g, 720, 325, 44, { style: 'comic', color: '#f0b8d4', mood: 'happy' });
          }
        },
        { dur: 3.4, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Rabbi Chode slams his fourth Dixie cup of Manischewitz wine and mutters: "Steady hands, Chode... steady hands..."',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 36) * 7;
            A.drawBunny(g, 480 + j, 290, 62, { style: 'comic', color: '#9c8c80', suit: true, mood: 'smug' });
            A.drawBalloon(g, 480, 120, 'L’chaim! Somebody hand me the ceremonial Sawzall!', 480, 220, 'comic');
          }
        },
        { dur: 3.3, bg: 'buffet', sfx: 'chainsaw', shake: 12,
          caption: 'VROOOOM!! The crowd gasps as Rabbi Chode revs a corded Black & Decker reciprocating saw over the tiny satin pillow.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 305, 52, { style: 'comic', color: '#9c8c80', suit: true, mood: 'happy' });
            g.fillStyle = '#ff6a18'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(380, 285, 165, 32); g.strokeRect(380, 285, 165, 32);
            A.drawBot(g, 610, 325, 82, 62, { style: 'comic', color: '#84d8ff', propHat: true, face: 'eek' });
          }
        },
        { dur: 3.6, bg: 'buffet', sfx: 'cleaver', shake: 28, flash: '#c8102e',
          caption: 'BZZZZ-SPLAT!! His elbow clips the chafing dish—turning the whole bris into an arterial splash-zone across the nova lox!',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 305);
            A.drawBloodSpray(g, 480, 275, t, 56, 260, 351);
            A.drawSfxBurst(g, 480, 145, 'OY VEY!!', '#ffe838', '#c8102e', 1.05);
          }
        },
        { dur: 3.4, bg: 'buffet', sfx: 'splat', shake: 0,
          caption: 'Drenched head-to-toe in crimson oil, Rabbi Chode blinks awkwardly: "...Uh. Took a little extra off the top. Half price?"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 62, { style: 'comic', color: '#9c8c80', suit: true, mood: 'eek', bloody: true });
            A.drawBloodPool(g, 480, 376, 240, 28);
          }
        },
        { dur: 3.3, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Deaf Grandma Esther wipes a chrome lugnut off her bagel, smiles warmly, and bellows: "MAZEL TOV!!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'comic', color: '#e6d4be', hat: 'wig', mood: 'happy', bloody: true });
            A.drawBalloon(g, 480, 125, 'MAZEL TOV!! WHO WANTS WHITEFISH SALAD?!', 480, 225, 'comic');
          }
        },
        { dur: 2.5, bg: 'buffet', sfx: null, shake: 0,
          caption: 'L’chaim! Back to your regularly scheduled fort.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = '44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('MAZEL TOV!', 480, 250); }
        }
      ]
    },

    /* 36. NOIR STRIP CLUB MASSACRE (8 Panels | BTAS Noir | bunny_launch) */
    {
      id: 'mac_36', title: 'Midnight at the Velvet Lint', style: 'btas', music: 'mac_36', trigger: 'bunny_launch',
      synopsis: 'BTAS strip-club noir: a rusted chrome dancer pole snaps mid-spin and skewers three horny robots at Pervert Row like a shish kebab while Detective Fluffer still tosses singles on the corpses.',
      panels: [
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: 'THE VELVET LINT GENTLEMEN’S CLUB. Crimson neon hums through the midnight rain.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff7d9c'; g.font = 'bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('THE VELVET LINT  •  ALL NUDE BUNNIES', 480, 220);
            g.fillStyle = '#f5e6d8'; g.font = 'italic 20px Georgia, serif'; g.fillText('2-Drink Minimum • No Flash Photography', 480, 265);
          }
        },
        { dur: 3.5, bg: 'office', sfx: null, shake: 0,
          caption: 'Center stage, Cougar spins furiously around a 20-foot chrome stripper pole while three sweating robots wave singles at Pervert Row.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.fillRect(472, 40, 16, 350);
            A.drawBunny(g, 480 + Math.sin(t * 7) * 32, 230, 48, { style: 'btas', bikini: true, mood: 'smug' });
            for (const x of [260, 660, 770]) A.drawBot(g, x, 336, 86, 68, { style: 'btas', led: '#ff4a8a', face: 'idle' });
          }
        },
        { dur: 3.2, bg: 'office', sfx: 'crash', shake: 10,
          caption: 'High in the shadowed rafters, four rusted ceiling bolts shear off with a loud metallic *PING!*',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.save(); g.translate(480, 220); g.rotate(0.28); g.fillRect(-10, -200, 20, 400); g.restore();
            A.drawSfxBurst(g, 480, 115, 'PING-SNAP!', '#c91224', '#ffe85c', 0.85);
          }
        },
        { dur: 3.6, bg: 'office', sfx: 'cleaver', shake: 28, flash: '#c91224',
          caption: 'SHK-SHK-SHK!! The jagged chrome spear rockets horizontally across Pervert Row—skewering all three horny robots cleanly through their visors!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.fillRect(140, 305, 680, 16);
            for (const x of [310, 490, 670]) {
              A.drawBot(g, x, 314, 96, 74, { style: 'btas', face: 'dead', damaged: true, armless: true });
              A.drawBloodSpray(g, x, 305, t, 20, 140, 360 + x);
            }
          }
        },
        { dur: 3.4, bg: 'office', sfx: 'splat', shake: 8,
          caption: 'The DJ accidentally cues smooth Barry White sax as crimson pools down the champagne runway.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 290, 34);
            A.drawSeveredArm(g, 330, 355, 0.4, 1.1); A.drawSeveredArm(g, 640, 350, -0.6, 1.1);
          }
        },
        { dur: 3.5, bg: 'office', sfx: null, shake: 0,
          caption: 'From the shadows of Booth 4, Detective Fluffer flicks three crumpled dollar bills gently onto the kebab.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 280, 315, 56, { style: 'btas', hat: 'fedora', mood: 'idle' });
            for (let i = 0; i < 3; i++) {
              g.fillStyle = '#58a85c'; g.fillRect(460 + i * 75, 210 + A.clamp(t * 70, 0, 110), 46, 22);
            }
            A.drawBalloon(g, 360, 145, 'Best lap dance in Dust City. Worth every buck.', 295, 255, 'btas');
          }
        },
        { dur: 3.1, bg: 'office', sfx: null, shake: 0,
          caption: 'The club bouncer drags the whole pole out the back door like a giant meat skewer.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.fillRect(240 + t * 180, 310, 480, 16);
            A.drawBloodPool(g, 320, 376, 180, 22);
          }
        },
        { dur: 2.5, bg: 'city', sfx: null, shake: 0,
          caption: 'VIP room’s closed for mopping. Back to gameplay.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5e6d8'; g.font = 'italic bold 32px Georgia, serif'; g.textAlign = 'center'; g.fillText('NEXT UP ON THE MAIN STAGE...', 480, 250); }
        }
      ]
    },

    /* 37. BACHELORETTE PARTY BUS TRAGEDY (7 Panels | Native Dust-Up | block_break) */
    {
      id: 'mac_37', title: 'Bachelorette Party Bus', style: 'native', music: 'mac_37', trigger: 'block_break',
      synopsis: 'Hot-pink Dust-Up party bus blasting club music with inflatable dicks out the sunroof; bride-to-be Fluffer climbs through the roof hatch screaming "WOOO!" straight into a low Baltimore highway overpass.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'A blazing hot-pink Dust-Up Party Bus rockets down I-95 blasting Euro-pop at 95 MPH!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff4aa8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.beginPath(); if (g.roundRect) g.roundRect(180, 210, 480, 145, 18); else g.rect(180, 210, 480, 145); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '26px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('BRIDE TRIBE!! HONK FOR TITS!!', 420, 290);
            g.fillStyle = '#2a1230'; g.beginPath(); g.arc(275, 360, 28, 0, A.TAU); g.arc(565, 360, 28, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Bride-to-be Fluffer pops waist-high through the sunroof clutching two White Claws and an inflatable pink wand.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff4aa8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(160, 295, 640, 100); g.strokeRect(160, 295, 640, 100);
            A.drawBunny(g, 480, 250, 56, { style: 'native', color: '#f4b4d8', hat: 'veil', mood: 'happy' });
            A.drawBalloon(g, 480, 110, 'WOOOOOO!! NASHVILLE HERE WE COME, BITCHES!!', 480, 190, 'comic');
          }
        },
        { dur: 3.1, bg: 'default', sfx: 'siren', shake: 8,
          caption: 'Fifty yards ahead looms the concrete Baltimore Beltway Overpass marked "CLEARANCE: 10 FT 2 IN."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c7480'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(0, 130, W, 85); g.strokeRect(0, 130, W, 85);
            g.fillStyle = '#ffe838'; g.fillRect(340, 148, 280, 50); g.strokeRect(340, 148, 280, 50);
            g.fillStyle = '#2a1230'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('LOW BRIDGE 10’ 2”', 480, 183);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'crash', shake: 30, flash: '#ff2647',
          caption: 'KRA-SPLORCH!! The concrete overpass turns her into a 60-foot cel-shaded crimson racing stripe down the side of the party bus!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c7480'; g.fillRect(0, 130, W, 85);
            g.fillStyle = '#ff4aa8'; g.fillRect(160, 240, 640, 130);
            A.drawBloodSpray(g, 480, 215, t, 58, 280, 371);
            A.drawSfxBurst(g, 480, 155, 'WOOO-SPLAT!', '#ffe838', '#ff2647', 1.05);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'Inside the bus, the drunk bridesmaids are too busy doing tequila body shots off a stripper to notice the bride is now exterior paint.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315 - Math.abs(Math.sin(t * 10)) * 16, 48, { style: 'native', color: '#ffe878', bikini: true, mood: 'happy' });
            A.drawBunny(g, 620, 315 - Math.abs(Math.cos(t * 10)) * 16, 48, { style: 'native', color: '#98e0ff', bikini: true, mood: 'happy' });
            A.drawBalloon(g, 480, 135, 'OMG WHERE DID FLUFFER GO?! MORE SHOTS!!', 340, 255, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Her blood-soaked bridal veil floats gently down onto the windshield of a stunned Honda Odyssey.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 270, 180, 95);
            g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(480, 260, 68, Math.PI, A.TAU); g.fill();
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Deposit on the party bus was non-refundable anyway. Back to your level!',
          draw(g, t, W, H, A) { g.fillStyle = '#ff4aa8'; g.font = '38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('WEDDING OFF — OPEN BAR STILL ON!', 480, 250); }
        }
      ]
    },

    /* 38. PUBLIC ACCESS EXORCISM (8 Panels | Grindhouse VHS | bot_ko) */
    {
      id: 'mac_38', title: 'Public Access Exorcism', style: 'vhs', music: 'mac_38', trigger: 'bot_ko',
      synopsis: '1987 grainy VHS religious broadcast: Televangelist Sweeper tries to cast a horny demon out of a bunny strapped to a foldout cot—whose head spins 360° and projectile-blasts holy blood straight through the cameraman.',
      panels: [
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'CHANNEL 66 PUBLIC ACCESS // 1987: "THE POWER OF SUCTION COMPELS YOU! CALL IN YOUR LOVE OFFERINGS NOW!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 300, 118, 98, { style: 'vhs', color: '#f0a830', wig: true, face: 'mad' });
            g.fillStyle = '#ffffff'; g.fillRect(420, 315, 310, 55);
            A.drawBunny(g, 575, 290, 48, { style: 'vhs', color: '#78d858', mood: 'mad' });
          }
        },
        { dur: 3.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'Televangelist Sweeper slaps a greasy palm onto the levitating bunny’s forehead: "BEGONE, FOUL SPIRIT OF HORNY LINT!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 320, 305, 114, 94, { style: 'vhs', color: '#f0a830', wig: true, face: 'mad' });
            A.drawBunny(g, 580, 210 + Math.sin(t * 7) * 14, 52, { style: 'vhs', color: '#78d858', mood: 'scream' });
            A.drawBalloon(g, 580, 105, 'YOUR MOTHER SUCKS COCKS IN THE LINT TRAP!!', 580, 165, 'comic');
          }
        },
        { dur: 3.4, bg: 'studio', sfx: 'chainsaw', shake: 12,
          caption: 'KRRRK-KRRRK!! The possessed bunny’s head spins a crisp 360 degrees while green pea-soup bile fires across the studio backdrop.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 260, 62, { style: 'vhs', color: '#78d858', angle: t * 14, mood: 'scream' });
            g.fillStyle = '#58e838';
            for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(480 + Math.cos(i) * (60 + t * 140), 260 + Math.sin(i) * (40 + t * 90), 14, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 3.6, bg: 'studio', sfx: 'shotgun', shake: 26, flash: '#ff1e56',
          caption: 'SPLORCH!! The demon erupts out of the bunny’s chest like a fleshy rocket—punching a clean tunnel straight through the Studio B cameraman!',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 265, t, 56, 270, 381);
            A.drawSeveredArm(g, 240, 220, 0.9, 1.2); A.drawSeveredArm(g, 710, 230, -0.7, 1.2);
            A.drawSfxBurst(g, 480, 155, 'COMPELLED!!', '#ff1e56', '#f5ff4a', 1.0);
          }
        },
        { dur: 3.4, bg: 'studio', sfx: 'splat', shake: 8,
          caption: 'The camcorder crashes sideways to the blood-flooded floor as the demon grabs the donation phone bank.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 270); g.rotate(0.5);
            A.drawBloodPool(g, 0, 75, 260, 45);
            A.drawBot(g, -110, 30, 108, 86, { style: 'vhs', color: '#f0a830', wig: true, face: 'eek', damaged: true });
            g.restore();
          }
        },
        { dur: 3.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'Without missing a beat, Sweeper wipes a spleen off his toupee and points straight at the lens: "ONLY $29.95 STOPS SATAN!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 295, 126, 104, { style: 'vhs', color: '#f0a830', wig: true, face: 'idle', damaged: true });
            A.drawBalloon(g, 480, 125, 'VISA AND MASTERCARD ACCEPTED!! PRAISE THE LORD!!', 480, 235, 'comic');
          }
        },
        { dur: 3.0, bg: 'studio', sfx: null, shake: 0,
          caption: 'TECHNICAL DIFFICULTIES CARD: "OUR CAMERAMAN HAS GONE TO MEET JESUS."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1024a8'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('PLEASE STAND BY — MOPPING STUDIO B', 480, 250);
          }
        },
        { dur: 2.5, bg: 'studio', sfx: null, shake: 0,
          caption: 'Returning you to Dust-Up. Go sin some more.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffffff'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('1-800-PAY-PRAY', 480, 250); }
        }
      ]
    },

    /* 39. THE VICTORIAN IRON MAIDEN ORGY (7 Panels | Gothic | bunny_spent) */
    {
      id: 'mac_39', title: 'The Victorian Iron Maiden Orgy', style: 'gothic', music: 'mac_39', trigger: 'bunny_spent',
      synopsis: '1840s aristocratic dungeon sex club: Lord Wedgie insists on stepping inside the antique spiked Iron Maiden for "extra spice" before his safeword ("PINEAPPLE") gets muffled by the slamming iron door.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'MAYFAIR, 1848. Inside a candlelit aristocratic kink dungeon, powdered nobles gather around an antique spiked Iron Maiden.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a3430'; g.strokeStyle = '#1a110a'; g.lineWidth = 5;
            g.beginPath(); g.roundRect(410, 90, 140, 285, [60, 60, 10, 10]); g.fill(); g.stroke();
            A.drawBot(g, 280, 315, 98, 78, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBunny(g, 680, 315, 50, { style: 'gothic', hat: 'wig', bikini: true, mood: 'smug' });
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Lord Wedgie steps boldly inside the hinged steel casket: "Remember, darling—the safeword is PINEAPPLE! Now give it a naughty tap!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a3430'; g.fillRect(410, 90, 140, 285);
            A.drawBot(g, 480, 255, 102, 80, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBalloon(g, 480, 105, 'A little tighter, Lady Cougar! Wait—not THAT tight—', 480, 200, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: 'crash', shake: 20,
          caption: 'KLANG!! Lady Cougar trips on her corset laces and accidentally body-slams the 800-pound spiked lid completely shut!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#26201c'; g.strokeStyle = '#1a110a'; g.lineWidth = 6;
            g.beginPath(); g.roundRect(405, 85, 150, 290, [65, 65, 10, 10]); g.fill(); g.stroke();
            A.drawSfxBurst(g, 660, 165, 'KLANG!!', '#a80c1c', '#f2e4c4', 0.95);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'splat', shake: 26, flash: '#a80c1c',
          caption: 'SHK-SQUELCH!! Forty-two rusted iron spikes turn Lord Wedgie into an engraved Victorian colander—muffled screams of "PFFN-APPLFF!!" bubbling out the eyeholes!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#26201c'; g.beginPath(); g.roundRect(405, 85, 150, 290, [65, 65, 10, 10]); g.fill();
            A.drawBloodSpray(g, 480, 230, t, 52, 240, 391);
            A.drawBloodPool(g, 480, 378, 220, 30);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'A bright crimson river seeps politely out the bottom hinge as the aristocrats awkwardly sip champagne.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#26201c'; g.fillRect(410, 100, 140, 275);
            A.drawBloodPool(g, 480, 376, 260, 36);
            A.drawBunny(g, 250, 310, 48, { style: 'gothic', hat: 'wig', mood: 'eek' });
            A.drawBunny(g, 710, 310, 48, { style: 'gothic', hat: 'wig', mood: 'eek' });
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Lady Cougar leans close to the blood-gurgling visor slit: "Did you say pineapple or kumquat, sweetie? Oh dear..."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'gothic', hat: 'wig', bikini: true, mood: 'smug', bloody: true });
            A.drawBalloon(g, 480, 125, 'Well, at least he came before he went. Butler, fetch the mop!', 480, 225, 'comic');
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Always confirm your safeword in writing. Back to gameplay.',
          draw(g, t, W, H, A) { g.fillStyle = '#a80c1c'; g.font = 'italic bold 40px Georgia, serif'; g.textAlign = 'center'; g.fillText('“PINEAPPLE.”', 480, 250); }
        }
      ]
    },

    /* 40. AKIRA BIKE SLIDE TO HELL (7 Panels | 80s Anime OVA | bunny_launch) */
    {
      id: 'mac_40', title: 'Akira Bike Slide to Hell', style: 'ova', music: 'mac_40', trigger: 'bunny_launch',
      synopsis: 'Shocker attempts the iconic 1988 Akira motorcycle power-slide across Neo-Dust-City, hits a single stray Lego brick, tumbles 400 yards turning into a meat crayon, and detonates in a psychic pink shockwave.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: 'chainsaw', shake: 12,
          caption: 'NEO-DUST-CITY, 2019. Shocker rockets down the neon highway at 180 MPH on a blazing crimson cyber-cycle!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff1744'; g.strokeStyle = '#ffffff'; g.lineWidth = 4;
            g.beginPath(); g.roundRect(300, 260, 290, 95, 32); g.fill(); g.stroke();
            A.drawBunny(g, 445, 250, 48, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'mad' });
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'crash', shake: 16,
          caption: 'SCREEEEECH!! He leans sideways into the legendary 1988 Akira power-slide—sparks showering fifty feet into the night!',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 300); g.rotate(-0.22);
            g.fillStyle = '#ff1744'; g.fillRect(-150, -35, 300, 75);
            A.drawBunny(g, -20, -48, 46, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'smug' });
            g.restore();
            g.fillStyle = '#ffe85c';
            for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(280 + i * 28, 345 - Math.abs(Math.sin(t * 20 + i)) * 60, 6, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 3.1, bg: 'default', sfx: null, shake: 0,
          caption: 'DRAMATIC ANIME ZOOM-IN: Sitting directly in his rear tire’s path... one solitary yellow 2x4 Lego brick.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.strokeStyle = '#0b0514'; g.lineWidth = 5;
            g.fillRect(390, 250, 180, 95); g.strokeRect(390, 250, 180, 95);
            for (const x of [420, 465, 510, 545]) { g.fillRect(x - 14, 226, 28, 24); g.strokeRect(x - 14, 226, 28, 24); }
            A.drawSfxBurst(g, 480, 130, 'LEGO!!', '#ff1744', '#ffffff', 0.9);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'splat', shake: 28, flash: '#ff1744',
          caption: 'KRA-SKRRRT!! The rear wheel launches Shocker headfirst across 400 yards of fresh asphalt, grinding him into a glorious fluorescent meat crayon!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c8102e'; g.fillRect(40, 330, A.clamp(t * 420, 100, 880), 42);
            A.drawBunny(g, A.clamp(120 + t * 380, 120, 840), 325, 44, { style: 'ova', color: '#ffe84d', angle: t * 24, dead: true, bloody: true });
            A.drawBloodSpray(g, 480, 320, t, 48, 240, 401);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'TETSUOOOO!! His shattered bike slams into a fuel tanker, triggering an apocalyptic psychic crimson dome across the whole district!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(480, 340, 90 + t * 220, Math.PI, A.TAU); g.fill();
            g.fillStyle = '#ffffff'; g.beginPath(); g.arc(480, 340, 50 + t * 140, Math.PI, A.TAU); g.fill();
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Out of the smoking crater rolls one intact Lego brick—completely unscratched.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 250, 28);
            g.fillStyle = '#ffe838'; g.strokeStyle = '#0b0514'; g.lineWidth = 4;
            g.fillRect(435, 325, 90, 48); g.strokeRect(435, 325, 90, 48);
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Wear a helmet, dumbass. Back to the fort!',
          draw(g, t, W, H, A) { g.fillStyle = '#ff1744'; g.font = 'italic 44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('KANEDAAAA!!', 480, 250); }
        }
      ]
    },

    /* 41. THE PORTA-POTTY TIP-OVER (7 Panels | Native Dust-Up | block_break) */
    {
      id: 'mac_41', title: 'The Porta-Potty Tip-Over', style: 'native', music: 'mac_41', trigger: 'block_break',
      synopsis: 'Music festival porta-potty in Brown Tide: a sweating constipated robot sits inside until a rogue forklift spears it, flips it upside-down, and unleashes a pressurized geyser of blue sanitizer, blood, and floating corn.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'COACHELLA OF FILTH // BROWN TIDE FESTIVAL. A sun-baked 114°F blue plastic porta-potty trembles in the dust.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2888d8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(380, 110, 200, 270); g.strokeRect(380, 110, 200, 270);
            g.fillStyle = '#ffffff'; g.fillRect(374, 92, 212, 26); g.strokeRect(374, 92, 212, 26);
            g.fillStyle = '#ff2647'; g.fillRect(435, 195, 90, 26);
            g.fillStyle = '#ffffff'; g.font = '800 14px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('OCCUPIED', 480, 213);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'fart', shake: 8,
          caption: 'Inside, a deeply constipated Wet Vac grips the plastic walls with both gloves, fighting for his life after three festival burritos.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 26) * 5;
            A.drawBot(g, 480 + j, 305, 134, 108, { style: 'native', color: '#42b8e0', face: 'ouch' });
            A.drawBalloon(g, 480, 120, 'HRNNNNGH!! GOD, IF YOU GET ME THROUGH THIS I’LL GO TO CHURCH!!', 480, 235, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'crash', shake: 20,
          caption: 'BAM!! Outside, a blackout-drunk forklift operator yells "HOLD MY BEER!" and rams both steel forks straight through the stall!',
          draw(g, t, W, H, A) {
            g.save(); g.translate(520, 260); g.rotate(0.55);
            g.fillStyle = '#2888d8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(-100, -135, 200, 270); g.strokeRect(-100, -135, 200, 270);
            g.restore();
            A.drawSfxBurst(g, 270, 165, 'TIP-OVER!!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'splat', shake: 26, flash: '#6e4520',
          caption: 'SPLOOOORCH!! The porta-potty slams face-down, erupting a 40-foot pressurized volcano of neon-blue sanitizer, crimson blood, and spicy festival corn!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2888d8'; g.fillRect(280, 250, 280, 130);
            A.drawBloodSpray(g, 560, 310, t, 36, 220, 411);
            // Blue chemical + brown muck splash
            g.fillStyle = '#18b4ff';
            for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(460 + i * 26, 290 - Math.abs(Math.sin(t * 7 + i)) * 130, 14, 0, A.TAU); g.fill(); }
            g.fillStyle = '#7a4a1e'; g.beginPath(); g.ellipse(620, 372, 220, 32, 0, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'The robot crawls out the smashed door dripping Smurf-blue chemicals and unmentionable solids, permanently broken as a sentient being.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18a4e8'; g.beginPath(); g.ellipse(480, 372, 260, 34, 0, 0, A.TAU); g.fill();
            A.drawBot(g, 480, 322, 118, 90, { style: 'native', color: '#2478b8', face: 'sad', damaged: true, armless: true });
            A.drawBalloon(g, 480, 140, 'It got in my mouth... IT GOT IN MY CHARGING PORT...', 480, 260, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Two festival influencers immediately take selfies beside him with peace signs: "#VIBES #BLESSED!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 48, { style: 'native', color: '#ff9ad0', bikini: true, mood: 'happy' });
            A.drawBunny(g, 630, 315, 48, { style: 'native', color: '#ffe878', bikini: true, mood: 'happy' });
            A.drawBot(g, 480, 336, 98, 74, { style: 'native', color: '#2478b8', face: 'dead', damaged: true });
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'VIP Wristband totally worth $900. Back to your level!',
          draw(g, t, W, H, A) { g.fillStyle = '#18b4ff'; g.font = '40px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('NEEDS MORE HAND SANITIZER', 480, 250); }
        }
      ]
    },

    /* 42. MAFIA CEMENT SHOES AT FLOATER HARBOR (8 Panels | BTAS Noir | boss_hit) */
    {
      id: 'mac_42', title: 'Cement Shoes at Floater Harbor', style: 'btas', music: 'mac_42', trigger: 'boss_hit',
      synopsis: 'Midnight BTAS mafia pier: Don Erection pours concrete around a snitching bunny’s feet—forgets his own power cord is tangled in the same bucket—and gets dragged screaming into the brown harbor right beside him.',
      panels: [
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: '3:00 AM AT FLOATER HARBOR. Fog rolls over the rotting wooden pier beneath a blood-red crescent moon.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1c1412'; g.fillRect(0, 320, 620, 65);
            A.drawBot(g, 300, 265, 134, 114, { style: 'btas', led: '#ffe85c', face: 'mad' });
            A.drawBunny(g, 520, 285, 44, { style: 'btas', mood: 'eek', crying: true });
            g.fillStyle = '#6c7480'; g.fillRect(485, 315, 70, 52);
          }
        },
        { dur: 3.5, bg: 'city', sfx: null, shake: 0,
          caption: 'Don Erection puffs a fat Cuban cigar: "You ratted to the Feds about our lint-laundering ring. Time to sleep with the floaters."',
          draw(g, t, W, H, A) {
            A.drawBot(g, 360, 275, 148, 124, { style: 'btas', led: '#ff2647', face: 'mad' });
            A.drawBalloon(g, 480, 115, 'Nothing personal, kid. Just business. Say hi to Hoffa.', 370, 200, 'btas');
          }
        },
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: 'The wiseguys shove the concrete-footed bunny off the dock edge—completely missing one tiny OSHA detail...',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1c1412'; g.fillRect(0, 320, 520, 65);
            A.drawBunny(g, 585, 290, 44, { style: 'btas', mood: 'scream' });
            // Power cord knotted right into the bucket!
            g.strokeStyle = '#ff2647'; g.lineWidth = 6;
            g.beginPath(); g.moveTo(310, 295); g.quadraticCurveTo(460, 345, 585, 340); g.stroke();
            A.drawBot(g, 300, 265, 128, 108, { style: 'btas', led: '#ffe85c', face: 'eek' });
          }
        },
        { dur: 3.3, bg: 'city', sfx: 'scream', shake: 16,
          caption: 'YOINK!! Don Erection’s own 12-foot heavy-duty power cord was knotted directly into the wet concrete!',
          draw(g, t, W, H, A) {
            const x = A.lerp(310, 620, A.ease(A.clamp(t * 1.4, 0, 1)));
            A.drawBot(g, x, 265 + t * 50, 128, 108, { style: 'btas', face: 'scream', angle: t * 5 });
            A.drawBalloon(g, 480, 120, 'WAIT—MY CORD!! OH MOTHERFUUUUCK!!', x, 220, 'btas');
          }
        },
        { dur: 3.6, bg: 'city', sfx: 'crash', shake: 26, flash: '#6e4520',
          caption: 'KA-SPLOOSH!! Both mob boss and snitch plunge headfirst into the boiling brown harbor water—creating a 10,000-volt aquatic short-circuit!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4e3218'; g.fillRect(0, 270, W, 170);
            g.strokeStyle = '#6ef5ff'; g.lineWidth = 5;
            for (let i = 0; i < 8; i++) {
              g.beginPath(); g.moveTo(320 + i * 45, 270); g.lineTo(340 + i * 45, 175 + Math.sin(t * 30 + i) * 35); g.stroke();
            }
            A.drawBloodSpray(g, 480, 285, t, 42, 230, 421);
          }
        },
        { dur: 3.4, bg: 'city', sfx: 'splat', shake: 0,
          caption: 'A dozen fried catfish, two severed chrome arms, and one glowing cigar bob slowly up through the crimson-brown foam.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4e3218'; g.fillRect(0, 290, W, 150);
            A.drawBloodPool(g, 480, 325, 240, 28);
            A.drawSeveredArm(g, 350, 315 + Math.sin(t * 5) * 6, 0.3, 1.1);
            A.drawSeveredArm(g, 610, 320 + Math.cos(t * 5) * 6, -0.4, 1.1);
          }
        },
        { dur: 3.2, bg: 'city', sfx: null, shake: 0,
          caption: 'Up on the pier, the two surviving goons look at each other: "So... I guess I’m the Don now?"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 360, 315, 96, 78, { style: 'btas', led: '#5cf2ff', face: 'idle' });
            A.drawBot(g, 580, 315, 96, 78, { style: 'btas', led: '#5cf2ff', face: 'idle' });
            A.drawBalloon(g, 480, 145, 'Grab the cannoli, let’s get the hell outta here.', 370, 260, 'btas');
          }
        },
        { dur: 2.5, bg: 'city', sfx: null, shake: 0,
          caption: 'Leave the gun. Take the slingshot.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5e6d8'; g.font = 'italic bold 32px Georgia, serif'; g.textAlign = 'center'; g.fillText('SLEEPING WITH THE FLOATERS', 480, 250); }
        }
      ]
    },

    /* 43. CHAINSAW DENTAL CLEANING (7 Panels | EC Comic | bunny_spent) */
    {
      id: 'mac_43', title: 'Discount Dental Cleaning', style: 'comic', music: 'mac_43', trigger: 'bunny_spent',
      synopsis: 'No-insurance discount dentist Dr. Stiffy spots a tiny cavity, fires up a gas-powered Makita concrete saw, turns the whole exam room into crimson mist, and calmly asks "Have you been flossing?"',
      panels: [
        { dur: 3.3, bg: 'morgue', sfx: null, shake: 0,
          caption: 'DR. STIFFY’S DISCOUNT DENTISTRY ("NO INSURANCE? NO ANESTHESIA! NO PROBLEM!").',
          draw(g, t, W, H, A) {
            g.fillStyle = '#78a8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(300, 295, 360, 65); g.strokeRect(300, 295, 360, 65);
            A.drawBunny(g, 480, 265, 48, { style: 'comic', color: '#e6d4be', mood: 'eek' });
          }
        },
        { dur: 3.4, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Dr. Stiffy pokes a tiny molar with a rusty screwdriver and frowns: "Ooh, tiny bit of plaque right here. Open wide!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 320, 295, 56, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'smug' });
            A.drawBunny(g, 600, 305, 50, { style: 'comic', color: '#e6d4be', mood: 'eek' });
            A.drawBalloon(g, 350, 140, 'You’re just gonna feel a tiny pinch—and massive arterial loss.', 330, 235, 'comic');
          }
        },
        { dur: 3.3, bg: 'morgue', sfx: 'chainsaw', shake: 14,
          caption: 'Instead of a dental drill, he pull-starts a roaring 80cc gas-powered Makita diamond-blade concrete saw!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 350, 300, 56, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'happy' });
            g.fillStyle = '#18a8b8'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(410, 265, 130, 52); g.strokeRect(410, 265, 130, 52);
            g.fillStyle = '#d4dce6'; g.beginPath(); g.arc(575, 290, 54, 0, A.TAU); g.fill(); g.stroke();
            A.drawSfxBurst(g, 620, 145, 'VROOOOM!!', '#ffe838', '#c8102e', 0.9);
          }
        },
        { dur: 3.6, bg: 'morgue', sfx: 'cleaver', shake: 28, flash: '#c8102e',
          caption: 'ZRRRRR-SPLAT!! Enamel, molars, jawbone, and three gallons of Type-B-Positive blast straight through the fish tank!',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 280, t, 58, 270, 431);
            A.drawBunny(g, 480, 320, 50, { style: 'comic', color: '#e6d4be', dead: true, split: 0.75 });
            A.drawSfxBurst(g, 290, 150, 'ZRRRR-GUSH!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 3.5, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Standing ankle-deep in gore, Dr. Stiffy clicks off the saw and delivers the timeless dental guilt trip:',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 64, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'smug', bloody: true });
            A.drawBloodPool(g, 480, 376, 250, 30);
            A.drawBalloon(g, 480, 120, 'Tsk, tsk. Your gums are only bleeding because you don’t floss enough.', 480, 225, 'comic');
          }
        },
        { dur: 3.2, bg: 'morgue', sfx: null, shake: 0,
          caption: 'He hands the lifeless torso a complimentary travel toothbrush and a $4,800 invoice.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(300, 115, 360, 240); g.strokeRect(300, 115, 360, 240);
            g.fillStyle = '#c8102e'; g.font = '38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('BALANCE DUE: $4,800', 480, 225, 320);
            g.fillStyle = '#140c10'; g.font = '800 18px Nunito, system-ui, sans-serif'; g.fillText('(OUT OF NETWORK)', 480, 270);
          }
        },
        { dur: 2.5, bg: 'morgue', sfx: null, shake: 0,
          caption: 'See you in six months! Back to slinging.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = '40px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('SPIT AND RINSE!', 480, 250); }
        }
      ]
    },

    /* 44. 1989 AEROBICS VIDEO BLOODBATH (7 Panels | Grindhouse VHS | bunny_launch) */
    {
      id: 'mac_44', title: '1989 Aerobics Bloodbath', style: 'vhs', music: 'mac_44', trigger: 'bunny_launch',
      synopsis: 'Neon-spandex 1989 VHS workout tape hosted by Cougar: mid-aerobics ("FEEL THE BURN, LADIES!"), an overloaded barbell rack crashes through the ceiling turning the front row into neon guacamole while she never breaks rhythm.',
      panels: [
        { dur: 3.3, bg: 'beach', sfx: null, shake: 0,
          caption: 'SWEATIN’ TO THE SLUTTIES (1989 VHS). Neon leg-warmers, big hair, and pure Colombian pre-workout.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290 - Math.abs(Math.sin(t * 10)) * 22, 56, { style: 'vhs', color: '#ff7ad8', bikini: true, hat: 'headband', mood: 'happy' });
            A.drawBot(g, 250, 320 - Math.abs(Math.sin(t * 10)) * 16, 86, 70, { style: 'vhs', color: '#4fd0e0', face: 'idle' });
            A.drawBot(g, 710, 320 - Math.abs(Math.sin(t * 10)) * 16, 86, 70, { style: 'vhs', color: '#ffe84d', face: 'idle' });
          }
        },
        { dur: 3.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Cougar thrusts her hips furiously at the camera: "AND ONE! AND TWO! SQUEEZE THAT TAINT, LADIES! FEEL THE BURN!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 285 - Math.abs(Math.sin(t * 12)) * 24, 68, { style: 'vhs', color: '#ff7ad8', bikini: true, hat: 'headband', mood: 'happy' });
            A.drawBalloon(g, 480, 115, 'NO PAIN, NO GAIN!! KEEP THOSE GLUTES CLENCHED!!', 480, 200, 'comic');
          }
        },
        { dur: 3.1, bg: 'beach', sfx: 'crash', shake: 12,
          caption: 'Up on the second floor of Gold’s Gym, a rotted joist snaps directly under a 2,400-pound squat-rack!',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 230, A.ease(A.clamp(t * 1.6, 0, 1)));
            g.fillStyle = '#22202a'; g.strokeStyle = '#ff1e56'; g.lineWidth = 4;
            g.fillRect(190, y, 580, 22);
            g.beginPath(); g.arc(240, y + 11, 52, 0, A.TAU); g.arc(720, y + 11, 52, 0, A.TAU); g.fill(); g.stroke();
          }
        },
        { dur: 3.6, bg: 'beach', sfx: 'splat', shake: 28, flash: '#ff1e56',
          caption: 'KRA-SKWOOOSH!! Two tons of iron plates pancake the entire front row of spandex-clad robots into vibrant neon guacamole!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#22202a'; g.fillRect(190, 290, 580, 26);
            A.drawBloodSpray(g, 320, 310, t, 34, 210, 441);
            A.drawBloodSpray(g, 640, 310, t, 34, 210, 442);
            A.drawBloodPool(g, 480, 376, 290, 32);
            A.drawSfxBurst(g, 480, 150, 'FEEL THE CRUSH!', '#f5ff4a', '#ff1e56', 1.0);
          }
        },
        { dur: 3.5, bg: 'beach', sfx: null, shake: 0,
          caption: 'Splattered head-to-toe in crimson and spandex shreds, Cougar refuses to drop a single beat: "AND FIVE! AND SIX! DON’T STOP MOVING!"',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295 - Math.abs(Math.sin(t * 12)) * 22, 62, { style: 'vhs', color: '#ff7ad8', bikini: true, hat: 'headband', mood: 'happy', bloody: true });
            A.drawSeveredArm(g, 240, 350, 0.4, 1.1); A.drawSeveredArm(g, 710, 345, -0.5, 1.1);
            A.drawBalloon(g, 480, 120, 'THAT’S 800 CALORIES BURNED ALREADY, GIRLS!!', 480, 220, 'comic');
          }
        },
        { dur: 3.1, bg: 'beach', sfx: null, shake: 0,
          caption: 'VHS tracking glitches into the closing home-video order screen: "COOL DOWN WITH STRETCHING & NEXT OF KIN!"',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2e93'; g.font = '34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('ORDER VOL. 2: ABS OF AUTOPSY', 480, 235);
          }
        },
        { dur: 2.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Hydrate and get back to your level!',
          draw(g, t, W, H, A) { g.fillStyle = '#f5ff4a'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('PLAY ▶ RESUME WORKOUT', 480, 250); }
        }
      ]
    },

    /* 45. THE ARISTOCRAT'S SYPHILIS BANQUET (7 Panels | Gothic | bot_ko) */
    {
      id: 'mac_45', title: 'The Aristocrat’s Banquet', style: 'gothic', music: 'mac_45', trigger: 'bot_ko',
      synopsis: '1780s candlelit Versailles banquet: Duke Nutsack boasts about his glorious night at the brothel right before his nose, jaw, and both arms detach gracefully into the French onion soup while guests keep eating politely.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'VERSAILLES, 1782. Powdered aristocrats dine by candlelight around a towering crystal tureen of French onion soup.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 310);
            A.drawBot(g, 480, 260, 108, 86, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBunny(g, 240, 290, 44, { style: 'gothic', hat: 'wig', suit: true });
            A.drawBunny(g, 720, 290, 44, { style: 'gothic', hat: 'wig', suit: true });
          }
        },
        { dur: 3.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Duke Nutsack raises his goblet proudly: "I spent three glorious nights at Madame Fifi’s brothel and haven’t felt healthier in years!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 275, 132, 106, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBalloon(g, 480, 115, 'A toast to raw, unprotected aristocratic passion!', 480, 200, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'splat', shake: 12,
          caption: '*PLOP!* Mid-sip, his entire lower jaw and nose cleanly detach from his faceplate and sink straight into the soup bowl!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 280, 128, 102, { style: 'gothic', wig: true, face: 'eek', damaged: true });
            A.drawBloodSpray(g, 480, 310, t, 28, 140, 451);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'cleaver', shake: 18, flash: '#a80c1c',
          caption: '*SQUELCH-THUMP!* Both arms immediately pop out of their sockets and land neatly beside the breadsticks in a spray of crimson!',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 285, 126, 98, { style: 'gothic', wig: true, face: 'ouch', damaged: true, armless: true, bloodPool: 1.2 });
            A.drawSeveredArm(g, 295, 345, 0.3, 1.1); A.drawSeveredArm(g, 665, 345, -0.3, 1.1);
            A.drawBloodSpray(g, 480, 290, t, 46, 220, 452);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Ever committed to noble etiquette, the surrounding aristocrats don’t blink—calmly ladling blood-tinted soup around the floating eyeballs.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 300, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'smug' });
            A.drawBunny(g, 630, 300, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'Mmm, delightfully robust broth tonight! Pass the Gruyère!', 350, 240, 'comic');
          }
        },
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: 'Duke Nutsack’s collapsed torso emits one tiny noble burp and dies right in the mashed turnips.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 230, 32);
            A.drawBot(g, 480, 338, 114, 78, { style: 'gothic', wig: true, face: 'dead', angle: 0.3, damaged: true, armless: true });
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Bon appétit, Your Grace. Returning to Dust-Up.',
          draw(g, t, W, H, A) { g.fillStyle = '#a80c1c'; g.font = 'italic bold 38px Georgia, serif'; g.textAlign = 'center'; g.fillText('“DESSERT IS SERVED.”', 480, 250); }
        }
      ]
    },

    /* 46. KAIJU PROCTOLOGY EXAM (7 Panels | 80s Anime OVA | boss_hit) */
    {
      id: 'mac_46', title: 'Kaiju Proctology Exam', style: 'ova', music: 'mac_46', trigger: 'boss_hit',
      synopsis: 'A 300-foot Kaiju Boss Robot drops its armor trousers over Tokyo; tiny bunny proctologist Dr. Blowie pilots a jet-powered speculum straight inside, accidentally hits the self-destruct prostate switch, and rockets out in a nuclear brown-and-red blast.',
      panels: [
        { dur: 3.3, bg: 'dusk', sfx: 'siren', shake: 14,
          caption: 'EMERGENCY BROADCAST TOKYO! A 300-foot Kaiju Boss Vacuum drops its steel trousers over Shibuya Crossing: "I’M OVER 40—CHECK MY PROSTATE!!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 240, 290, 240, { style: 'ova', color: '#4a566e', led: '#ff1744', face: 'mad' });
            A.drawSfxBurst(g, 740, 125, 'KAIJU ASS!!', '#ff1744', '#ffe85c', 0.9);
          }
        },
        { dur: 3.4, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Earth’s only hope: Ace Proctologist Dr. Blowie, strapping into his supersonic F-15 Jet-Speculum with a 50-gallon drum of Astroglide!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 300, 54, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'mad' });
            g.fillStyle = '#d4dce6'; g.beginPath(); g.moveTo(420, 285); g.lineTo(680, 260); g.lineTo(680, 315); g.closePath(); g.fill();
            A.drawBalloon(g, 440, 125, 'TELL MY WIFE I’M GOING IN DRY—WAIT, NO, FULL LUBE!', 345, 235, 'comic');
          }
        },
        { dur: 3.3, bg: 'cockpit', sfx: 'chainsaw', shake: 18,
          caption: 'MACH 3 ENTRY!! Red warning alarms scream as the jet-speculum dives straight into the glowing dark thermal exhaust tunnel!',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff1744'; g.lineWidth = 8;
            for (let r = 60; r <= 280; r += 55) { g.beginPath(); g.arc(480, 250, r + (t * 90) % 55, 0, A.TAU); g.stroke(); }
            g.fillStyle = '#ffe85c'; g.font = '32px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('DEPTH: 140 METERS // MAXIMUM CLENCH!', 480, 260);
          }
        },
        { dur: 3.3, bg: 'cockpit', sfx: null, shake: 8,
          caption: 'Deep inside the Kaiju’s colon glows a giant pulsing red button labeled: "PROSTATE / NUCLEAR SELF-DESTRUCT (DO NOT BOOP)."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff1744'; g.strokeStyle = '#ffffff'; g.lineWidth = 6;
            g.beginPath(); g.arc(480, 240, 95, 0, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('DO NOT BOOP', 480, 248);
          }
        },
        { dur: 3.6, bg: 'dusk', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: '*BOOP!!* KA-BLOOOOOEY!! The Kaiju’s eyes shoot out like lasers as a thermonuclear crimson-and-brown blast rockets Dr. Blowie clean into orbit!',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2a48'; g.beginPath(); g.arc(480, 280, 175, 0, A.TAU); g.fill();
            g.fillStyle = '#7a4a1e'; g.beginPath(); g.arc(480, 295, 118, 0, A.TAU); g.fill();
            A.drawBloodSpray(g, 480, 260, t, 56, 280, 461);
            A.drawSfxBurst(g, 480, 155, 'PROSTATE CLEAR!!', '#ffe85c', '#ff1744', 1.05);
          }
        },
        { dur: 3.2, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Tokyo cheers in tears of gratitude beneath a gentle brown sunset drizzle. No polyps detected!',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'smug', bloody: true });
          }
        },
        { dur: 2.5, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Schedule your screening today! Back to gameplay.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = 'italic 38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('TOKYO SAVED (MOSTLY)', 480, 250); }
        }
      ]
    },

    /* 47. THE HOT TUB TIME-SHARE PITCH (7 Panels | EC Comic | block_break) */
    {
      id: 'mac_47', title: 'The Hot Tub Time-Share Pitch', style: 'comic', music: 'mac_47', trigger: 'block_break',
      synopsis: 'Sleazy salesman Promo-Bot traps three naked bunnies in a steaming Jacuzzi for a 4-hour Boca Raton time-share presentation—until a chrome toaster slips off the bar cart and boils all four into lobster-red lint chowder.',
      panels: [
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'HOUR FOUR of a mandatory Boca Raton Time-Share Presentation. Promo-Bot has locked three naked bunnies inside a 104°F Jacuzzi.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#48c8f0'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(190, 275, 580, 110); g.strokeRect(190, 275, 580, 110);
            for (const x of [300, 430, 560]) A.drawBunny(g, x, 270, 42, { style: 'comic', color: '#f4b4d8', mood: 'sad' });
            A.drawBot(g, 710, 260, 108, 92, { style: 'comic', color: '#f0a830', face: 'idle' });
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Promo-Bot taps his whiteboard with a Mai Tai umbrella: "Two weeks in July for ONLY 29% APR! Sign now and get free SeaWorld tickets!"',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 134, 108, { style: 'comic', color: '#f0a830', face: 'idle' });
            A.drawBalloon(g, 480, 120, 'You’re basically LOSING money if you don’t sign in blood!', 480, 225, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 6,
          caption: 'Right on the slippery cedar rim of the Jacuzzi sits a plugged-in four-slice Sunbeam chrome toaster for "continental breakfast."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(410, 195 + A.clamp(t * 95, 0, 95), 140, 88); g.strokeRect(410, 195 + A.clamp(t * 95, 0, 95), 140, 88);
            g.fillStyle = '#48c8f0'; g.fillRect(160, 315, 640, 80);
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'chainsaw', shake: 28, flash: '#6ef5ff',
          caption: '*PLOP!* BZZZZZZ-KRAKOOM!! 220 volts of pure Boca Raton hospitality flash-boils all four occupants into lobster-red lint chowder!',
          draw(g, t, W, H, A) {
            const fl = Math.floor(t * 18) % 2;
            g.fillStyle = fl ? '#ffffff' : '#c8102e'; g.fillRect(190, 275, 580, 110);
            for (const x of [300, 440, 580]) A.drawBunny(g, x, 270, 42, { style: 'comic', color: fl ? '#ffffff' : '#ff3838', mood: 'scream' });
            A.drawSfxBurst(g, 480, 145, '220 VOLTS!!', '#6ef5ff', '#c8102e', 1.05);
          }
        },
        { dur: 3.4, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'Steam rises peacefully off the crimson-bubbling Jacuzzi as two nicely browned slices of sourdough pop right out the top. *DING!*',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c1c'; g.fillRect(190, 275, 580, 110);
            g.fillStyle = '#c88844'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.fillRect(430, 195, 42, 48); g.strokeRect(430, 195, 42, 48);
            g.fillRect(488, 195, 42, 48); g.strokeRect(488, 195, 42, 48);
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'The resort manager peeks out, grabs the clipboard off Promo-Bot’s floating torso, and stamps "SOLD!" anyway.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 360, 240, 34);
            A.drawSfxBurst(g, 480, 210, 'NO REFUNDS!', '#ffe838', '#c8102e', 0.95);
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Still a better deal than a real time-share. Back to your fort!',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = '38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('ENJOY BOCA RATON!', 480, 250); }
        }
      ]
    },

    /* 48. THE HAUNTED SEX SHOP INVENTORY (7 Panels | BTAS Noir | bunny_spent) */
    {
      id: 'mac_48', title: 'Midnight at Spank’s Emporium', style: 'btas', music: 'mac_48', trigger: 'bunny_spent',
      synopsis: 'Rainy BTAS midnight shift at "Spank’s Adult Emporium": a possessed industrial Sybian machine breaks loose from the stockroom, hunts down a terrified night-clerk robot, and vibrates him into loose bolts and crimson mist.',
      panels: [
        { dur: 3.3, bg: 'city', sfx: null, shake: 0,
          caption: '2:15 AM AT SPANK’S ADULT EMPORIUM. Lightning illuminates aisles of ribbed novelties and dusty VHS booths.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff7d9c'; g.font = 'bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('SPANK’S ADULT EMPORIUM — OPEN 24 HRS', 480, 220);
          }
        },
        { dur: 3.4, bg: 'office', sfx: null, shake: 0,
          caption: 'Bored night-clerk Sweeper hears a deep, terrifying 900-horsepower hum vibrating straight through the stockroom door...',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 315, 108, 86, { style: 'btas', led: '#5cf2ff', face: 'eek' });
            A.drawBalloon(g, 460, 145, 'Hello? Who left the Turbo-Sybian plugged into the 440V breaker?!', 345, 260, 'btas');
          }
        },
        { dur: 3.4, bg: 'office', sfx: 'crash', shake: 18,
          caption: 'KRA-BOOM!! The stockroom door splinters—revealing a glowing red-eyed, sentient, chrome-saddle TURBO-SYBIAN 9000!',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 50) * 6;
            g.fillStyle = '#18101c'; g.strokeStyle = '#ff2647'; g.lineWidth = 5;
            g.beginPath(); g.roundRect(400 + j, 220, 170, 145, 24); g.fill(); g.stroke();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(455 + j, 265, 12, 0, A.TAU); g.arc(515 + j, 265, 12, 0, A.TAU); g.fill();
            g.fillStyle = '#ff4aa8'; g.beginPath(); g.roundRect(470 + j, 130, 30, 95, 15); g.fill();
          }
        },
        { dur: 3.5, bg: 'office', sfx: 'chainsaw', shake: 26, flash: '#c91224',
          caption: 'BZZZZZZZZZZT!! It corners Sweeper behind the lube counter and cranks directly to Setting 11 ("LIQUEFY PELVIS")!',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 65) * 14;
            A.drawBot(g, 480 + j, 290, 122, 94, { style: 'btas', face: 'scream', damaged: true, armless: true });
            A.drawBloodSpray(g, 480, 290, t, 48, 240, 481);
            A.drawSfxBurst(g, 280, 150, 'MAXIMUM RPM!!', '#c91224', '#ffe85c', 0.95);
          }
        },
        { dur: 3.4, bg: 'office', sfx: 'splat', shake: 12,
          caption: 'Sweeper’s rivets vibrate completely loose—exploding him into 400 screaming hex-nuts, two spinning white gloves, and a wall of noir crimson!',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 260, 36);
            A.drawSeveredArm(g, 260, 340, 0.7, 1.15); A.drawSeveredArm(g, 700, 330, -0.8, 1.15);
          }
        },
        { dur: 3.3, bg: 'office', sfx: null, shake: 0,
          caption: 'The possessed machine hums victoriously in the dark and rolls softly back into the "CLEARANCE — AS IS" aisle.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18101c'; g.strokeStyle = '#ff2647'; g.lineWidth = 4;
            g.beginPath(); g.roundRect(410, 245, 150, 125, 22); g.fill(); g.stroke();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(460, 290, 10, 0, A.TAU); g.arc(510, 290, 10, 0, A.TAU); g.fill();
          }
        },
        { dur: 2.5, bg: 'city', sfx: null, shake: 0,
          caption: 'All adult novelty sales are final. Back to your level.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5e6d8'; g.font = 'italic bold 32px Georgia, serif'; g.textAlign = 'center'; g.fillText('CLEANUP IN AISLE 69', 480, 250); }
        }
      ]
    },

    /* 49. SUBWAY THIRD-RAIL PISS (7 Panels | Grindhouse VHS | bot_ko) */
    {
      id: 'mac_49', title: 'Subway Third-Rail Piss', style: 'vhs', music: 'mac_49', trigger: 'bot_ko',
      synopsis: '1984 NYC Subway camcorder VHS: a blackout-drunk robot staggers to the platform edge to pee onto the glowing 600-volt third rail—vaporizing into a screaming plasma skeleton right as the Express A-Train finishes the job.',
      panels: [
        { dur: 3.3, bg: 'default', sfx: null, shake: 0,
          caption: '42ND STREET SUBWAY // 1984 VHS. A thoroughly hammered robot staggers to the yellow platform line clutching a 40oz Colt 45.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.fillRect(0, 330, 560, 18);
            g.fillStyle = '#282230'; g.fillRect(0, 348, 560, 55);
            A.drawBot(g, 480 + Math.sin(t * 4) * 14, 285, 108, 86, { style: 'vhs', color: '#7cc232', angle: Math.sin(t * 4) * 0.16, face: 'idle' });
            A.drawBalloon(g, 350, 130, '*HIC* Nobody tells ME where to drain my oil tank!!', 465, 235, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Directly below him gleams the humming 600-volt electrified third rail—clearly labeled "DANGER: INSTANT DICK-VAPORIZATION."',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff6a18'; g.fillRect(140, 310, 680, 28);
            g.fillStyle = '#ffe85c'; g.font = '30px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('⚡ 600 VOLTS — DO NOT PEE HERE ⚡', 480, 215);
          }
        },
        { dur: 3.5, bg: 'default', sfx: 'chainsaw', shake: 26, flash: '#6ef5ff',
          caption: 'ZZZ-KRAKOOM!! The golden arc makes contact—shooting 600 volts straight UP the stream and lighting him up like a Chernobyl Christmas tree!',
          draw(g, t, W, H, A) {
            const fl = Math.floor(t * 20) % 2;
            A.drawBot(g, 440, 280, 114, 92, { style: 'vhs', color: fl ? '#ffffff' : '#6ef5ff', face: 'scream' });
            g.strokeStyle = '#ffe85c'; g.lineWidth = 8;
            g.beginPath(); g.moveTo(485, 310); g.quadraticCurveTo(580, 280, 640, 375); g.stroke();
            A.drawSfxBurst(g, 690, 150, '600 VOLTS!!', '#6ef5ff', '#ff1e56', 1.0);
          }
        },
        { dur: 3.3, bg: 'default', sfx: 'siren', shake: 18,
          caption: 'His smoking, still-twitching pelvis topples straight onto the tracks—just as twin headlights of the Express A-Train roar out of the tunnel!',
          draw(g, t, W, H, A) {
            const sc = 0.4 + A.clamp(t * 0.45, 0, 1.1);
            g.fillStyle = '#485060'; g.fillRect(480 - 150 * sc, 240 - 110 * sc, 300 * sc, 220 * sc);
            g.fillStyle = '#ffe85c';
            g.beginPath(); g.arc(480 - 80 * sc, 280, 26 * sc, 0, A.TAU); g.arc(480 + 80 * sc, 280, 26 * sc, 0, A.TAU); g.fill();
          }
        },
        { dur: 3.6, bg: 'default', sfx: 'crash', shake: 30, flash: '#ff1e56',
          caption: 'HONK-SPLAT!! The Express A-Train vaporizes what’s left at 55 MPH—hosing twelve completely unfazed New York commuters in warm crimson!',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 280, t, 60, 290, 491);
            A.drawSeveredArm(g, 240, 220, 0.9, 1.2); A.drawSeveredArm(g, 710, 210, -0.8, 1.2);
            A.drawSfxBurst(g, 480, 150, 'STAND CLEAR!!', '#ff1e56', '#f5ff4a', 1.05);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Dripping blood onto his newspaper, a commuter bunny doesn’t even look up: "Great. Now I’m gonna be late to Midtown."',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 305, 58, { style: 'vhs', color: '#c8b8a8', suit: true, mood: 'idle', bloody: true });
            A.drawBalloon(g, 480, 130, 'Typical Tuesday on the A-Train. Fucking MTA.', 480, 235, 'comic');
          }
        },
        { dur: 2.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Mind the gap. Returning you to Dust-Up.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5ff4a'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('NEXT TRAIN IN 4 MINUTES', 480, 250); }
        }
      ]
    }

  ];

  window.MacabreStories = STORIES;
})();
