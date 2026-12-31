/* Dust-Up: the 49 cutaway gags (Macabre Moments), written by Gemini and tidied up in 8.3.
 * 9.6: every caption was written again. It no longer says what the picture shows, or repeats what is painted in it or said in a balloon: it tells the story, in a line, with a joke of its own.
 *      '' is a panel that needs none. \n breaks a line. The old ones are in Reference/Captions in 9.6.md, beside the new.
 *      dur is how long the panel stayed in 9.5, in seconds: what was written here then, or longer where its caption of that time took longer to read. The player gives every picture a little more than that (long in macabre_player.js).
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
          dur: 6.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Meet Barnaby. New guy. First day.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 320 - Math.abs(Math.sin(t * 5)) * 18, 56, { style: 'comic', color: '#e6d4be', mood: 'happy' });
            A.drawBalloon(g, 580, 170, 'Gee, I can’t wait to help! My kids are watching!', 510, 255, 'comic');
          }
        },
        {
          dur: 8.1, bg: 'default', sfx: 'cleaver', shake: 22, flash: '#c8102e',
          caption: 'Last day.',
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
          dur: 7.8, bg: 'grave', sfx: null, shake: 0,
          caption: 'Three days later. Open casket. Bold choice.',
          draw(g, t, W, H, A) {
            A.drawCasket(g, 480, 315, 1.15, true);
            A.drawBunny(g, 480, 284, 34, { style: 'comic', color: '#e6d4be', dead: true, suit: true });
            A.drawBunny(g, 290, 330 + Math.sin(t * 8) * 3, 46, { style: 'comic', color: '#f0b8d4', hat: 'veil', crying: true, mood: 'sad' });
            A.drawBalloon(g, 250, 155, 'WHO’S GONNA PAY THE DRYER SHEET MORTGAGE?!', 290, 265, 'comic');
          }
        },
        {
          dur: 8.6, bg: 'grave', sfx: null, shake: 0,
          caption: 'The mortician did what he could with a roll of Scotch tape.',
          draw(g, t, W, H, A) {
            A.drawCasket(g, 640, 320, 0.95, true);
            A.drawBunny(g, 330, 342, 30, { style: 'comic', color: '#d8c4b0', crying: true, mood: 'sad' });
            A.drawBunny(g, 415, 348, 25, { style: 'comic', color: '#e8d0c0', crying: true, mood: 'eek' });
            A.drawBalloon(g, 320, 175, 'Mommy, is Daddy coming home for Taco Tuesday?', 335, 298, 'comic');
          }
        },
        {
          dur: 6.8, bg: 'grave', sfx: null, shake: 0,
          caption: 'Reverend Chode had prepared a few words. Nobody proofread them.',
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
          dur: 9.4, bg: 'buffet', sfx: null, shake: 0,
          caption: 'The fourth stage of grief is deviled eggs.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 295);
            A.drawBunny(g, 220, 330, 40, { style: 'comic', color: '#d8c4b0', suit: true, mood: 'happy' });
            A.drawBunny(g, 740, 332, 42, { style: 'comic', color: '#b4a8c4', suit: true, mood: 'smug' });
            A.drawBalloon(g, 250, 155, 'I’m devastated, obviously, but these deviled eggs slap.', 230, 275, 'comic');
          }
        },
        {
          dur: 8, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Cousin Sticky gave the widow a respectful eleven minutes.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 640, 305);
            A.drawBunny(g, 330, 326, 44, { style: 'comic', color: '#f0b8d4', hat: 'veil', crying: true, mood: 'eek' });
            A.drawBunny(g, 430, 326, 44, { style: 'comic', color: '#e888a8', suit: true, mood: 'smug' });
            A.drawBalloon(g, 520, 150, 'Sooo... you’re technically single now, right? Wanna see my lint roller?', 435, 270, 'comic');
          }
        },
        {
          dur: 9.6, bg: 'buffet', sfx: 'crash', shake: 14,
          caption: 'Then somebody took the last of the macaroni salad. Barnaby landed in the punch. Both of him.',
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
          dur: 7.5, bg: 'grave', sfx: null, shake: 0,
          caption: 'Ashes to ashes. Dust to… well. Dust.',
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
          dur: 7.7, bg: 'grave', sfx: null, shake: 0,
          caption: 'Life goes on. Yours, anyway. Finish the level.',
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
        { dur: 8.4, bg: 'trench', sfx: 'splat', shake: 16, flash: '#c8102e',
          caption: 'Nice shot. His name was Dale.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 336, 118, 86, { style: 'comic', color: '#6b849e', face: 'ouch', angle: -0.25, damaged: true, armless: true, bloodPool: 0.9 });
            A.drawSeveredArm(g, 290, 365, 0.5, 1.1); A.drawSeveredArm(g, 685, 360, -0.7, 1.1);
            A.drawBloodSpray(g, 480, 315, t, 24, 150, 21);
          }
        },
        { dur: 7.7, bg: 'trench', sfx: null, shake: 0,
          caption: 'Kevin didn’t know first aid. Kevin knew Norse mythology.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 348, 114, 82, { style: 'comic', color: '#6b849e', face: 'eek', angle: -0.18, damaged: true, armless: true, bloodPool: 1.0 });
            A.drawBot(g, 330, 326, 92, 76, { style: 'comic', color: '#4fd0e0', face: 'sad', angle: 0.14 });
            A.drawBot(g, 630, 326, 94, 78, { style: 'comic', color: '#7cc232', face: 'sad', angle: -0.14 });
            A.drawBalloon(g, 300, 155, 'It’s alright man, you’re going to Valhalla. You’re going to Valhalla!', 340, 275, 'comic');
          }
        },
        { dur: 6.8, bg: 'trench', sfx: 'scream', shake: 8,
          caption: 'Dale was not a religious appliance.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 32) * 4;
            A.drawBot(g, 480 + j, 285, 220, 155, { style: 'comic', color: '#6b849e', face: 'eek', damaged: true, armless: true, bloodPool: 0.8 });
            A.drawBalloon(g, 480, 108, 'I DON’T WANT TO DIE! I DON’T WANT TO DIE! I’M ONLY TWO YEARS INTO MY WARRANTY!', 480, 200, 'comic');
          }
        },
        { dur: 6.9, bg: 'trench', sfx: null, shake: 0,
          caption: 'Kevin lied beautifully.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 520, 345, 115, 84, { style: 'comic', color: '#6b849e', face: 'sad', angle: -0.2, damaged: true, armless: true, bloodPool: 1.1 });
            A.drawBot(g, 360, 322, 102, 82, { style: 'comic', color: '#f0a830', face: 'sad', angle: 0.16 });
            A.drawBalloon(g, 335, 150, 'Shhh... shiny and chrome, bro. The Valkyrie Roombas are waiting for you.', 370, 270, 'comic');
          }
        },
        { dur: 9.1, bg: 'trench', sfx: 'splat', shake: 12,
          caption: 'Dale had more fluids in him than the manual lets on.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 520, 342, 118, 84, { style: 'comic', color: '#6b849e', face: 'ouch', angle: -0.22, damaged: true, armless: true, bloodPool: 1.2 });
            A.drawBot(g, 355, 322, 100, 80, { style: 'comic', color: '#f0a830', face: 'eek', damaged: true });
            A.drawBloodSpray(g, 470, 315, t, 36, 190, 22);
            A.drawSfxBurst(g, 690, 165, 'HACK! GURGLE!', '#ffe838', '#c8102e', 0.9);
          }
        },
        { dur: 6.9, bg: 'trench', sfx: null, shake: 0,
          caption: 'Every dying robot gets one last request. Dale used his poorly.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 500, 344, 120, 86, { style: 'comic', color: '#6b849e', face: 'ouch', angle: -0.24, damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBot(g, 350, 326, 98, 80, { style: 'comic', color: '#4fd0e0', face: 'sad', angle: 0.15 });
            A.drawBalloon(g, 540, 148, 'Bro... promise me... delete my browser history... and tell my wife her sister’s suction was tighter...', 500, 286, 'comic');
          }
        },
        { dur: 7.1, bg: 'trench', sfx: 'flatline', shake: 0,
          caption: 'Battery: 0%.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 348, 120, 86, { style: 'comic', color: '#505c6a', face: 'dead', angle: -0.26, damaged: true, armless: true, bloodPool: 1.4 });
            g.strokeStyle = '#ff2647'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(80, 150); g.lineTo(360, 150); g.lineTo(385, 95); g.lineTo(410, 195); g.lineTo(430, 150); g.lineTo(880, 150); g.stroke();
            A.drawBot(g, 290, 332, 88, 72, { style: 'comic', color: '#4fd0e0', face: 'sad' });
            A.drawBot(g, 670, 332, 88, 72, { style: 'comic', color: '#7cc232', face: 'sad' });
          }
        },
        { dur: 8.8, bg: 'grave', sfx: null, shake: 0,
          caption: 'He rides eternal, shiny and chrome. You have a level to finish, murderer.',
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
        { dur: 8.7, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Agent Blowie is dead. Coroner Stiffy could not be happier.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(280, 320, 400, 26); g.strokeRect(280, 320, 400, 26);
            A.drawBunny(g, 480, 294, 42, { style: 'comic', color: '#e2d2c0', dead: true, angle: Math.PI / 2 });
            A.drawBunny(g, 230, 300, 46, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'smug' });
            A.drawBunny(g, 730, 300, 46, { style: 'comic', color: '#f4a8d0', mood: 'happy' });
          }
        },
        { dur: 6.9, bg: 'morgue', sfx: 'chainsaw', shake: 14, flash: '#c8102e',
          caption: 'He skipped the chapter on gentle incisions.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(280, 320, 400, 26); g.strokeRect(280, 320, 400, 26);
            A.drawBunny(g, 480, 294, 44, { style: 'comic', color: '#e2d2c0', dead: true, bloody: true, angle: Math.PI / 2 });
            A.drawBloodSpray(g, 480, 286, t, 32, 165, 31);
            A.drawSfxBurst(g, 690, 150, 'BZZZ-KRK!', '#ffe838', '#c8102e', 0.9);
          }
        },
        { dur: 8.2, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Stomach contents: one entire Friday night.',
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
        { dur: 7.5, bg: 'morgue', sfx: 'splat', shake: 6,
          caption: 'They took out the heart. The heart had notes.',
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
        { dur: 10.3, bg: 'morgue', sfx: 'orgasm', shake: 0,
          caption: 'Nothing sets the mood like an open chest cavity.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(280, 325, 400, 24); g.strokeRect(280, 325, 400, 24);
            A.drawBunny(g, 445 + Math.sin(t * 10) * 6, 260, 48, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'happy', bloody: true });
            A.drawBunny(g, 515 - Math.sin(t * 10) * 6, 260, 48, { style: 'comic', color: '#f4a8d0', mood: 'happy', bloody: true });
            g.fillStyle = '#ff3870'; g.font = '800 34px Nunito, system-ui, sans-serif'; g.fillText('♥  ♥  ♥', 430, 170 - Math.sin(t * 6) * 12);
          }
        },
        { dur: 7.1, bg: 'morgue', sfx: 'gavel', shake: 12,
          caption: 'Official cause of death:',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f8f2e0'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(300, 100, 360, 285); g.strokeRect(300, 100, 360, 285);
            g.save(); g.translate(480, 245); g.rotate(-0.18);
            g.strokeStyle = '#c8102e'; g.lineWidth = 7; g.strokeRect(-145, -48, 290, 96);
            g.fillStyle = '#c8102e'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('BLUNT FORCE', 0, -6); g.fillText('BULLSHIT', 0, 30); g.restore();
          }
        },
        { dur: 5.5, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Laid to rest with full honors. Lunch was at noon.',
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
        { dur: 7.5, bg: 'default', sfx: 'siren', shake: 10,
          caption: 'Somebody called an ambulance. Nobody called this ambulance.',
          draw(g, t, W, H, A) {
            const x = A.lerp(1080, 560, A.ease(A.clamp(t * 1.4, 0, 1)));
            g.fillStyle = '#f2efe6'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(x - 160, 200, 320, 145); g.strokeRect(x - 160, 200, 320, 145);
            g.fillStyle = '#c8102e'; g.fillRect(x - 24, 232, 48, 16); g.fillRect(x - 8, 216, 16, 48);
            g.fillStyle = '#140c10'; g.beginPath(); g.arc(x - 95, 350, 32, 0, A.TAU); g.arc(x + 95, 350, 32, 0, A.TAU); g.fill();
            A.drawBot(g, 210, 340, 96, 72, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 0.9 });
          }
        },
        { dur: 6.7, bg: 'default', sfx: 'chainsaw', shake: 12,
          caption: 'Response time: nine seconds. Medical training: also nine seconds.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 44, { style: 'comic', color: '#8ad4b8', mood: 'smug', bloody: true });
            A.drawBunny(g, 610, 315, 44, { style: 'comic', color: '#78b8d8', mood: 'mad', bloody: true });
            A.drawBot(g, 470, 344, 108, 76, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 1.0 });
            A.drawBalloon(g, 350, 150, 'Still warm! Grab the lithium kidneys and that sweet brass prostate!', 340, 260, 'comic');
          }
        },
        { dur: 7.1, bg: 'default', sfx: 'splat', shake: 16, flash: '#c8102e',
          caption: 'He wasn’t an organ donor. He is now.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 344, 112, 78, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBloodSpray(g, 480, 300, t, 38, 200, 41);
            A.drawSfxBurst(g, 480, 155, 'SPLORCH!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 7.5, bg: 'default', sfx: null, shake: 0,
          caption: 'A rival buyer made an offer.',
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
        { dur: 8.8, bg: 'default', sfx: null, shake: 0,
          caption: 'It all fit in the cooler. Almost all.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d91628'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(360, 240, 240, 140); g.strokeRect(360, 240, 240, 140);
            g.fillStyle = '#ffffff'; g.fillRect(352, 222, 256, 26); g.strokeRect(352, 222, 256, 26);
            A.drawSeveredArm(g, 585, 232, -0.5, 1.3);
            A.drawBloodPool(g, 480, 384, 130, 18);
          }
        },
        { dur: 7.1, bg: 'default', sfx: 'siren', shake: 8,
          caption: 'They left a twenty. They’re not animals.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 344, 114, 80, { style: 'comic', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            g.fillStyle = '#58a85c'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            const y = 210 + A.clamp(t * 90, 0, 95);
            g.fillRect(450, y, 62, 30); g.strokeRect(450, y, 62, 30);
            g.fillStyle = '#140c10'; g.font = '800 16px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('$20', 481, y + 21);
          }
        },
        { dur: 6.1, bg: 'default', sfx: 'crash', shake: 10,
          caption: 'Another life saved. Not his. Somebody’s.',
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
        { dur: 6.6, bg: 'city', sfx: null, shake: 0,
          caption: 'She had legs all the way to the baseboard.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5e6d8'; g.font = 'italic bold 36px Georgia, serif'; g.textAlign = 'center';
            g.fillText('THE DAME IN THE LINT TRAP', W / 2, 220);
            g.fillStyle = '#c91224'; g.fillRect(280, 240, 400, 4);
            g.fillStyle = '#d8c4b4'; g.font = 'italic 20px Georgia, serif'; g.fillText('A Dust City Noir', W / 2, 275);
          }
        },
        { dur: 6.9, bg: 'office', sfx: null, shake: 0,
          caption: 'I was three bourbons into a slow Tuesday.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 58, { style: 'btas', hat: 'fedora', mood: 'mad' });
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(386, 330, 5, 0, A.TAU); g.fill();
            g.strokeStyle = 'rgba(235,235,245,0.45)'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(386, 326); g.quadraticCurveTo(405, 280 - t * 15, 378, 220 - t * 20); g.stroke();
            A.drawBalloon(g, 600, 175, 'She walked into my office smelling like Pine-Sol and bad decisions.', 380, 270, 'btas');
          }
        },
        { dur: 7.1, bg: 'office', sfx: null, shake: 0,
          caption: 'I don’t do marital. I do rent. Rent was due.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 620, 300, 108, 128, { style: 'btas', led: '#ff4a8a', face: 'idle' });
            A.drawBunny(g, 280, 325, 52, { style: 'btas', hat: 'fedora', mood: 'smug' });
            A.drawBalloon(g, 560, 145, 'Detective, my husband’s been stepping out with a cheap Swiffer WetJet. Catch him.', 615, 232, 'btas');
          }
        },
        { dur: 7.1, bg: 'motel', sfx: 'crash', shake: 14,
          caption: 'Room 69, the Bates-Lint Motel. I knocked with my foot.',
          draw(g, t, W, H, A) {
            if (t < 0.25) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(0, 0, W, H); }
            A.drawBunny(g, 220, 320, 54, { style: 'btas', hat: 'fedora', mood: 'mad' });
            A.drawBot(g, 600, 315, 118, 86, { style: 'btas', led: '#ffbe2e', face: 'eek' });
            A.drawBunny(g, 710, 325, 44, { style: 'btas', bikini: true, mood: 'eek' });
          }
        },
        { dur: 7.4, bg: 'motel', sfx: null, shake: 0,
          caption: 'Two mops and a lint roller. I’ve seen worse. I’ve paid for worse.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#180c14'; g.fillRect(260, 320, 440, 75);
            A.drawBot(g, 480, 290, 122, 86, { style: 'btas', led: '#ffe85c', face: 'eek' });
            A.drawBunny(g, 370, 295, 42, { style: 'btas', bikini: true, mood: 'eek' });
            A.drawBunny(g, 595, 295, 42, { style: 'btas', bikini: true, mood: 'eek' });
            A.drawBalloon(g, 480, 140, 'IT’S NOT WHAT IT LOOKS LIKE! WE WERE JUST WAXING THE LINOLEUM!', 480, 240, 'btas');
          }
        },
        { dur: 8.1, bg: 'motel', sfx: 'shotgun', shake: 20, flash: '#ffffff',
          caption: 'Turns out she didn’t want pictures.',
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
        { dur: 7.2, bg: 'motel', sfx: null, shake: 0,
          caption: 'She paid cash and left in heels. He stayed.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 520, 360, 230 * A.clamp(t, 0.4, 1), 46 * A.clamp(t, 0.4, 1));
            A.drawBot(g, 520, 338, 114, 82, { style: 'btas', face: 'dead', angle: 0.25, damaged: true, armless: true });
          }
        },
        { dur: 7.6, bg: 'city', sfx: null, shake: 0,
          caption: 'Another stiff in a dirty town. At least he died hard.',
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
        { dur: 8.6, bg: 'cathedral', sfx: null, shake: 0,
          caption: 'Our Lady of Perpetual Suction. Open late for sinners.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 360, 376, 170, 22);
            A.drawBot(g, 460 + t * 25, 346, 108, 78, { style: 'btas', face: 'ouch', damaged: true, armless: true });
          }
        },
        { dur: 6.9, bg: 'confess', sfx: null, shake: 0,
          caption: 'He had a lot on his hard drive.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#c91224'; g.lineWidth = 4;
            for (let x = 320; x <= 640; x += 28) { g.beginPath(); g.moveTo(x, 80); g.lineTo(x + 90, 360); g.stroke(); g.beginPath(); g.moveTo(x + 90, 80); g.lineTo(x, 360); g.stroke(); }
            A.drawBot(g, 260, 315, 110, 86, { style: 'btas', face: 'sad', damaged: true });
          }
        },
        { dur: 6.2, bg: 'confess', sfx: null, shake: 0,
          caption: 'The Chihuahua was fine. Eventually.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 310, 318, 120, 92, { style: 'btas', face: 'sad', damaged: true });
            A.drawBalloon(g, 480, 145, 'Forgive me Father, for I have sucked... carpets, curtains, and once a sleeping Chihuahua.', 330, 260, 'btas');
          }
        },
        { dur: 9.5, bg: 'confess', sfx: null, shake: 0,
          caption: 'The real Father Sweeper was tied up at the moment.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 620, 305, 62, { style: 'btas', suit: true, mood: 'mad' });
            g.strokeStyle = '#7a4822'; g.lineWidth = 14; g.beginPath(); g.moveTo(560, 340); g.lineTo(475, 175); g.stroke();
            g.fillStyle = '#e0e6f0';
            for (const [sx, sy] of [[505,235],[490,205],[480,182]]) { g.beginPath(); g.arc(sx, sy, 6, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 5.6, bg: 'confess', sfx: null, shake: 0,
          caption: 'Penance at this parish is not a metaphor.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 580, 305, 64, { style: 'btas', suit: true, mood: 'smug' });
            A.drawBalloon(g, 470, 145, 'Say ten Hail Marys and kiss your exhaust port goodbye, motherfucker.', 570, 240, 'btas');
          }
        },
        { dur: 7.8, bg: 'cathedral', sfx: 'crash', shake: 22, flash: '#c91224',
          caption: 'Absolved.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 260, t, 42, 230, 61);
            A.drawSeveredArm(g, 280 + t * 90, 210, t * 8, 1.15);
            A.drawBot(g, 460, 340, 114, 82, { style: 'btas', face: 'dead', damaged: true, armless: true, bloodPool: 1.3 });
          }
        },
        { dur: 6.6, bg: 'cathedral', sfx: null, shake: 0,
          caption: 'Go in peace. Or, in your case, pieces.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 326, 56, { style: 'btas', suit: true, mood: 'idle', bloody: true });
          }
        }
      ]
    },

    /* 7. LAST CALL AT THE ALLEYWAY GLORYHOLE (7 Panels | BTAS Noir | block_break) */
    {
      id: 'mac_07', title: 'Last Call at the Alleyway Gloryhole', style: 'native', music: 'mac_07', trigger: 'block_break',
      synopsis: 'A cocky mini-bot visits a glowing noir back-alley gloryhole—unaware a sentient Ninja Blender with glowing red eyes waits on the other side.',
      panels: [
        { dur: 7, bg: 'city', sfx: null, shake: 0,
          caption: '> LOOK\nAn alley. 2 AM. There is a HOLE here.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1218'; g.fillRect(360, 120, 480, 290);
            g.fillStyle = '#050206'; g.beginPath(); g.arc(540, 285, 34, 0, A.TAU); g.fill();
            g.font = 'bold 28px Georgia, serif'; g.fillStyle = '#ff7d9c'; g.textAlign = 'center';
            g.fillText('XXX  GLORYHOLE  XXX', 600, 165);
          }
        },
        { dur: 5.1, bg: 'city', sfx: null, shake: 0,
          caption: '> EXAMINE HOLE\nYou don’t examine it nearly enough.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1218'; g.fillRect(540, 120, 320, 290);
            g.fillStyle = '#050206'; g.beginPath(); g.arc(570, 315, 28, 0, A.TAU); g.fill();
            A.drawBot(g, 410 + A.clamp(t * 40, 0, 75), 322, 88, 70, { style: 'btas', led: '#5cf2ff', face: 'idle' });
            A.drawBalloon(g, 330, 175, 'Daddy’s about to get his HEPA filter serviced!', 425, 275, 'btas');
          }
        },
        { dur: 7.9, bg: 'office', sfx: null, shake: 0,
          caption: '> LOOK IN HOLE\nIt is dark. You are likely to be eaten by a blender.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#0a050d'; g.strokeStyle = '#ff2647'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(410, 120); g.lineTo(550, 120); g.lineTo(525, 310); g.lineTo(435, 310); g.closePath(); g.fill(); g.stroke();
            g.fillRect(420, 310, 120, 70); g.strokeRect(420, 310, 120, 70);
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(455, 195, 10, 0, A.TAU); g.arc(505, 195, 10, 0, A.TAU); g.fill();
            g.strokeStyle = '#e0e8f5'; g.lineWidth = 5; g.beginPath(); g.moveTo(445, 280); g.lineTo(515, 280); g.stroke();
          }
        },
        { dur: 7.1, bg: 'office', sfx: 'chainsaw', shake: 12,
          caption: '> INSERT NOZZLE\nOK. Somebody turns a dial. It isn’t you.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18101e'; g.strokeStyle = '#ffe85c'; g.lineWidth = 4;
            g.beginPath(); g.arc(480, 250, 95, 0, A.TAU); g.fill(); g.stroke();
            const ang = A.lerp(-1.2, 1.3, A.ease(A.clamp(t * 1.3, 0, 1)));
            g.strokeStyle = '#ff2647'; g.lineWidth = 10;
            g.beginPath(); g.moveTo(480, 250); g.lineTo(480 + Math.cos(ang) * 75, 250 + Math.sin(ang) * 75); g.stroke();
            g.fillStyle = '#ff2647'; g.font = '26px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('LIQUEFY', 650, 258);
          }
        },
        { dur: 8.1, bg: 'city', sfx: 'scream', shake: 22, flash: '#c91224',
          caption: '> UNDO\nYou can’t do that here.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 520, 285, t, 46, 240, 71);
            A.drawBot(g, 430 + Math.sin(t * 45) * 10, 322, 92, 72, { style: 'btas', face: 'eek', damaged: true, armless: true });
            A.drawSfxBurst(g, 280, 155, 'MY NOZZLE!!', '#ff2647', '#ffffff', 0.9);
          }
        },
        { dur: 8.7, bg: 'city', sfx: 'splat', shake: 0,
          caption: '> TAKE NOZZLE\nTaken. It comes with a little umbrella.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2a1218'; g.fillRect(460, 120, 360, 290);
            g.fillStyle = '#050206'; g.beginPath(); g.arc(510, 295, 28, 0, A.TAU); g.fill();
            A.drawBloodPool(g, 460, 382, 140, 22);
            g.fillStyle = '#8a96a4'; g.fillRect(420, 288, 90, 16);
          }
        },
        { dur: 7.9, bg: 'city', sfx: null, shake: 0,
          caption: '> RESTORE\nYour score is 0 of a possible 69.',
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
        { dur: 8.7, bg: 'court', sfx: 'gavel', shake: 12,
          caption: 'Dust City Superior Court. The charge: aggravated ass-eating in a loading zone.',
          draw(g, t, W, H, A) {
            g.fillStyle = 'rgba(255,235,200,0.16)';
            g.beginPath(); g.moveTo(420, 0); g.lineTo(540, 0); g.lineTo(640, 440); g.lineTo(320, 440); g.closePath(); g.fill();
            A.drawBunny(g, 480, 322, 48, { style: 'btas', mood: 'eek', bloody: true });
          }
        },
        { dur: 6.4, bg: 'court', sfx: 'gavel', shake: 16,
          caption: 'Judge Erection deliberated for as long as it takes to lift a gavel.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#180c12'; g.fillRect(280, 270, 400, 140);
            A.drawBot(g, 480, 215, 165, 130, { style: 'btas', led: '#ff2647', face: 'mad', wig: true });
            A.drawBalloon(g, 480, 74, 'GUILTY! HANG THIS FILTHY BASTARD BY HIS HAIRY BALLS!', 480, 140, 'btas');
          }
        },
        { dur: 6.7, bg: 'city', sfx: null, shake: 0,
          caption: 'Midnight. Dust City likes its justice punctual.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#080308'; g.lineWidth = 14;
            g.beginPath(); g.moveTo(310, 380); g.lineTo(310, 110); g.lineTo(520, 110); g.stroke();
            g.lineWidth = 4; g.strokeStyle = '#d4b888';
            g.beginPath(); g.moveTo(510, 110); g.lineTo(510, 225); g.stroke();
            A.drawBunny(g, 510, 265, 42, { style: 'btas', mood: 'eek' });
          }
        },
        { dur: 5.7, bg: 'city', sfx: null, shake: 0,
          caption: 'He was offered last words. He went with those.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 310, 50, { style: 'btas', hat: 'hood', mood: 'mad' });
            A.drawBunny(g, 560, 275, 44, { style: 'btas', mood: 'smug' });
            A.drawBalloon(g, 580, 145, 'Yeah—tell your mom I left my wallet on her nightstand!', 560, 220, 'btas');
          }
        },
        { dur: 9.1, bg: 'city', sfx: 'crash', shake: 18,
          caption: 'The city buys its rope online. On the woodchipper, they splurged.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 510, A.lerp(150, 340, A.clamp(t * 1.4, 0, 1)), 42, { style: 'btas', mood: 'scream', angle: t * 9 });
            g.fillStyle = '#c85a18'; g.strokeStyle = '#080308'; g.lineWidth = 4;
            g.fillRect(420, 325, 180, 85); g.strokeRect(420, 325, 180, 85);
          }
        },
        { dur: 6.9, bg: 'city', sfx: 'chainsaw', shake: 24, flash: '#c91224',
          caption: 'The jury was not sequestered. The jury wishes it had been.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c85a18'; g.fillRect(420, 325, 180, 85);
            A.drawBloodSpray(g, 510, 315, t, 48, 260, 81);
            A.drawSfxBurst(g, 290, 160, 'CHUNKA-SPLAT!', '#c91224', '#ffe85c', 0.92);
          }
        },
        { dur: 6.1, bg: 'court', sfx: 'gavel', shake: 6,
          caption: 'Court is adjourned. The wig is a write-off.',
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
        { dur: 6.2, bg: 'default', sfx: null, shake: 0,
          caption: 'My Dad, by Timmy, age 6.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffd230'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.beginPath(); if (g.roundRect) g.roundRect(140, 200, 340, 150, 16); else g.rect(140, 200, 340, 150); g.fill(); g.stroke();
            g.fillStyle = '#98e0ff';
            for (let wx = 165; wx <= 405; wx += 60) { g.fillRect(wx, 224, 44, 44); g.strokeRect(wx, 224, 44, 44); }
            g.fillStyle = '#2a1230'; g.beginPath(); g.arc(220, 355, 28, 0, A.TAU); g.arc(410, 355, 28, 0, A.TAU); g.fill();
            A.drawBot(g, 680, 312, 128, 102, { style: 'native', color: '#4f86d6', face: 'idle' });
          }
        },
        { dur: 7.4, bg: 'default', sfx: null, shake: 0,
          caption: 'My dad has the safest job in the whole world.',
          draw(g, t, W, H, A) {
            for (let i = 0; i < 5; i++) A.drawBot(g, 190 + i * 82, 345 - Math.abs(Math.sin(t * 7 + i)) * 12, 54, 44, { style: 'native', color: '#58b8ff', propHat: true, face: 'idle' });
            A.drawBot(g, 740, 308, 128, 102, { style: 'native', color: '#4f86d6', face: 'idle' });
            A.drawBalloon(g, 360, 185, 'YAY!! LOOK, DAD’S THE BIGGEST VACUUM ON THE FORT!', 350, 310, 'comic');
          }
        },
        { dur: 6.3, bg: 'default', sfx: null, shake: 0,
          caption: 'He says nothing ever falls on him.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 308, 148, 118, { style: 'native', color: '#4f86d6', face: 'idle' });
            g.fillStyle = 'rgba(42,18,48,0.35)'; g.beginPath(); g.ellipse(480, 372, 60 + t * 55, 16, 0, 0, A.TAU); g.fill();
          }
        },
        { dur: 8, bg: 'default', sfx: 'crash', shake: 26, flash: '#ff2647',
          caption: 'Then a thing fell on him.',
          draw(g, t, W, H, A) {
            const y = A.lerp(-80, 275, A.ease(A.clamp(t * 3.5, 0, 1)));
            g.fillStyle = '#3a4252'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(360, y, 240, 95); g.strokeRect(360, y, 240, 95);
            A.drawBloodPool(g, 480, 372, 220, 34);
            A.drawBloodSpray(g, 480, 330, t, 46, 240, 91);
            A.drawSeveredArm(g, 240 - t * 60, 240, t * 10, 1.1); A.drawSeveredArm(g, 720 + t * 60, 220, -t * 10, 1.1);
          }
        },
        { dur: 9, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'I got to keep some of him.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 326, 86, 70, { style: 'native', color: '#58b8ff', propHat: true, face: 'eek', damaged: true });
            g.fillStyle = '#ff3848'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(545, 315, 76, 56); g.strokeRect(545, 315, 76, 56);
            A.drawSeveredArm(g, 588, 310, -0.6, 0.9);
            A.drawBalloon(g, 380, 165, '...D-Daddy?', 465, 280, 'comic');
          }
        },
        { dur: 6.7, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'We all learned a lot.',
          draw(g, t, W, H, A) {
            for (let i = 0; i < 5; i++) A.drawBot(g, 220 + i * 130, 334, 62, 52, { style: 'native', color: '#58b8ff', propHat: true, face: 'eek', damaged: true });
          }
        },
        { dur: 8.6, bg: 'default', sfx: 'siren', shake: 12,
          caption: 'The bus left in a hurry. It did not look behind it.',
          draw(g, t, W, H, A) {
            const x = 440 - t * 220;
            g.fillStyle = '#ffd230'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.beginPath(); if (g.roundRect) g.roundRect(x, 200, 340, 150, 16); else g.rect(x, 200, 340, 150); g.fill(); g.stroke();
            A.drawBloodSpray(g, x + 310, 355, t, 22, 120, 99);
          }
        },
        { dur: 6.1, bg: 'default', sfx: null, shake: 0,
          caption: 'In conclusion, when I grow up I want to be a dumbbell.',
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
        { dur: 8.1, bg: 'stream', sfx: null, shake: 0,
          caption: 'Tuesday night. Two thousand robots told their wives they were charging.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 420, 305, 62, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'smug' });
            g.fillStyle = 'rgba(20,8,30,0.82)'; g.fillRect(640, 68, 290, 310);
            g.fillStyle = '#ff6ec7'; g.font = '800 14px Nunito, system-ui, sans-serif'; g.fillText('● LIVE  4.2K WATCHING', 656, 94);
            g.fillStyle = '#ffffff'; g.font = '800 14px Nunito, system-ui, sans-serif';
            ['DysonDaddy69: SHOW FEET', 'SuckBot99: SIT ON MY FILTER', 'WetVacBill: I’M BOUTTA BUST', 'ChodeFan: DROP THE SHEET!'].forEach((m, i) => g.fillText(m, 656, 136 + i * 42));
          }
        },
        { dur: 7.5, bg: 'stream', sfx: null, shake: 0,
          caption: 'The cucumber is a professional. It has an agent.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 460, 295, 72, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'happy' });
            A.drawBalloon(g, 380, 130, '500 tips and the dryer sheet comes OFF, simps!', 450, 220, 'comic');
          }
        },
        { dur: 7.5, bg: 'stream', sfx: null, shake: 0,
          caption: 'Meet the intern. Don’t get attached.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 325, 48, { style: 'native', color: '#e88aa8', mood: 'eek' });
            g.save(); g.translate(480, 110); g.rotate(Math.sin(t * 28) * 0.35);
            g.fillStyle = '#7c5030'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(-130, -14, 260, 28); g.strokeRect(-130, -14, 260, 28); g.restore();
          }
        },
        { dur: 7.9, bg: 'stream', sfx: 'cleaver', shake: 24, flash: '#ff2647',
          caption: 'The fan blade didn’t either.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 336, 48, { style: 'native', color: '#e88aa8', dead: true, split: 0.9 });
            A.drawBloodSpray(g, 480, 295, t, 46, 230, 101);
            A.drawSfxBurst(g, 290, 155, 'SHING-SPLAT!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 6.6, bg: 'stream', sfx: 'splat', shake: 8,
          caption: 'Dead air. Literally.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 420, 315, 58, { style: 'native', color: '#f4a4d8', bikini: true, mood: 'eek', bloody: true });
            g.fillStyle = 'rgba(200,16,46,0.72)';
            g.beginPath(); g.arc(240, 180, 88, 0, A.TAU); g.arc(590, 250, 104, 0, A.TAU); g.arc(440, 110, 62, 0, A.TAU); g.fill();
          }
        },
        { dur: 8.2, bg: 'stream', sfx: null, shake: 0,
          caption: 'Chat had notes.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18b854'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.beginPath(); if (g.roundRect) g.roundRect(220, 120, 520, 160, 18); else g.rect(220, 120, 520, 160); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '58px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('$99,999 TIPPED!', 480, 215);
            g.font = '800 20px Nunito, system-ui, sans-serif'; g.fillText('CHAT: "10/10 WOULD WATCH AGAIN!!"', 480, 258);
          }
        },
        { dur: 6.8, bg: 'stream', sfx: null, shake: 0,
          caption: 'Now hiring: Intern 2. Starts immediately. Ends soon.',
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
        { dur: 7.5, bg: 'attic', sfx: null, shake: 0,
          caption: 'Sweeper was told to wait in the chair. Sweeper is good at waiting.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c3e20'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(190, 250, 16, 140); g.fillRect(190, 325, 95, 16); g.fillRect(270, 325, 16, 65);
            A.drawBot(g, 240, 294, 86, 68, { style: 'native', color: '#6b849e', face: 'sad' });
          }
        },
        { dur: 8.6, bg: 'attic', sfx: 'orgasm', shake: 6,
          caption: 'They said they were organizing the lint.',
          draw(g, t, W, H, A) {
            const b = Math.abs(Math.sin(t * 12)) * 22;
            g.fillStyle = '#e8d8e8'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(420, 315, 340, 62); g.strokeRect(420, 315, 340, 62);
            g.fillStyle = '#ff6fa8'; g.beginPath(); g.ellipse(590, 295 - b, 118, 48 + b * 0.4, 0, Math.PI, A.TAU); g.fill(); g.stroke();
            A.drawBot(g, 210, 310, 80, 64, { style: 'native', color: '#6b849e', face: 'sad' });
            g.fillStyle = '#ffe85c'; g.font = '800 22px Nunito, system-ui, sans-serif'; g.fillText('SQUEAK! SQUEAK!', 505, 210 - b);
          }
        },
        { dur: 7.3, bg: 'attic', sfx: null, shake: 0,
          caption: 'Being supportive was his idea.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 285, 185, 145, { style: 'native', color: '#6b849e', face: 'sad' });
            A.drawBalloon(g, 480, 110, 'I even bought the scented candles...', 480, 200, 'comic');
          }
        },
        { dur: 7.3, bg: 'attic', sfx: 'crash', shake: 8,
          caption: 'Grandma always said that anvil would come in handy.',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 250, A.ease(A.clamp(t * 1.4, 0, 1)));
            g.fillStyle = '#2c2832'; g.strokeStyle = '#0e0a14'; g.lineWidth = 5;
            g.beginPath(); g.moveTo(490, y); g.lineTo(680, y); g.lineTo(640, y + 62); g.lineTo(520, y + 62); g.closePath(); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '800 20px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('ACME 900 LB', 585, y + 38);
          }
        },
        { dur: 7.4, bg: 'attic', sfx: 'splat', shake: 26, flash: '#ff2647',
          caption: 'It came in handy.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#e8d8e8'; g.fillRect(420, 315, 340, 62);
            g.fillStyle = '#2c2832'; g.fillRect(495, 258, 190, 74);
            A.drawBloodPool(g, 590, 324, 175, 28);
            A.drawBloodSpray(g, 590, 285, t, 46, 220, 111);
            A.drawSfxBurst(g, 330, 165, 'SPLORT!!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 6.5, bg: 'attic', sfx: null, shake: 0,
          caption: 'A moment of silence. A short one.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 305, 118, 92, { style: 'native', color: '#6b849e', face: 'idle' });
            A.drawBloodPool(g, 660, 360, 150, 26);
            A.drawBalloon(g, 380, 145, 'Clap... clap... Finally. My turn on the mattress.', 335, 250, 'comic');
          }
        },
        { dur: 6.6, bg: 'attic', sfx: null, shake: 0,
          caption: 'He lit the candles after all.',
          draw(g, t, W, H, A) { A.drawBot(g, 480, 325, 110, 86, { style: 'native', color: '#6b849e', face: 'idle' }); }
        }
      ]
    },

    /* 12. HR SENSITIVITY TRAINING (7 Panels | Native Dust-Up | bot_ko) */
    {
      id: 'mac_12', title: 'HR Sensitivity Training', style: 'native', music: 'mac_12', trigger: 'bot_ko',
      synopsis: 'Cheerful HR rep Herpes gives a workplace harassment PowerPoint until Nutsack starts jerking his power cord in the back row—prompting Herpes to pull a 12-gauge shotgun from under the podium.',
      panels: [
        { dur: 7.2, bg: 'office', sfx: null, shake: 0,
          caption: 'Welcome to Module 1. Attendance is mandatory. Survival is encouraged.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(360, 90, 440, 210); g.strokeRect(360, 90, 440, 210);
            g.fillStyle = '#2a1230'; g.font = '800 24px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('WORKPLACE HARASSMENT & YOU', 580, 150);
            g.font = '800 18px Nunito, system-ui, sans-serif'; g.fillText('Rule 1: No slapping exhaust ports!', 580, 215);
            A.drawBunny(g, 240, 310, 52, { style: 'native', color: '#d8b4f8', suit: true, mood: 'happy' });
          }
        },
        { dur: 7.9, bg: 'office', sfx: null, shake: 0,
          caption: 'Can you spot the violation? Take your time. He is.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 28) * 9;
            A.drawBot(g, 480, 315 + j * 0.4, 128, 102, { style: 'native', color: '#4fd0e0', led: '#ffe84d', face: 'idle' });
            g.strokeStyle = '#2a1230'; g.lineWidth = 7;
            g.beginPath(); g.moveTo(480, 360); g.quadraticCurveTo(540 + j, 370, 560, 325 + j); g.stroke();
            A.drawBalloon(g, 480, 140, '*ZIP-ZAP-ZIP-ZAP* Sorry, keep talking, I’m almost done.', 480, 250, 'comic');
          }
        },
        { dur: 8.2, bg: 'office', sfx: null, shake: 0,
          caption: 'HR recommends a three-step process. Step one: the shelf.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#7a4b2a'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(420, 290, 120, 105); g.strokeRect(420, 290, 120, 105);
            A.drawBunny(g, 480, 248, 52, { style: 'native', color: '#d8b4f8', suit: true, mood: 'smug' });
            g.fillStyle = '#2c323c'; g.fillRect(495, 258, 150, 16); g.strokeRect(495, 258, 150, 16);
          }
        },
        { dur: 7.7, bg: 'office', sfx: 'shotgun', shake: 26, flash: '#ffffff',
          caption: 'Steps two and three.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#fff5d6'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(360, 105, 240, 180); g.strokeRect(360, 105, 240, 180);
            g.fillStyle = '#2a1230'; g.font = '800 18px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('HANG IN THERE!', 480, 268);
            A.drawBloodSpray(g, 480, 220, t, 48, 240, 121);
            A.drawSeveredArm(g, 660, 320, 0.8, 1.15);
            A.drawSfxBurst(g, 250, 155, 'KA-BLAM!!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 8.3, bg: 'office', sfx: null, shake: 0,
          caption: 'Engagement scores rose 300%.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 270, 325, 86, 70, { style: 'native', color: '#7cc232', face: 'eek' });
            A.drawBot(g, 480, 325, 86, 70, { style: 'native', color: '#f0a830', face: 'eek' });
            A.drawBot(g, 690, 325, 86, 70, { style: 'native', color: '#8a7ad6', face: 'eek' });
          }
        },
        { dur: 8.4, bg: 'office', sfx: null, shake: 0,
          caption: 'There are donuts. There were going to be donuts either way.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 58, { style: 'native', color: '#d8b4f8', suit: true, mood: 'happy', bloody: true });
            A.drawBalloon(g, 520, 130, 'Don’t forget to sign the attendance sheet before you leave!', 485, 230, 'comic');
          }
        },
        { dur: 5, bg: 'office', sfx: null, shake: 0,
          caption: 'Compliance: 100%. Headcount: down one.',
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
        { dur: 8.4, bg: 'default', sfx: 'siren', shake: 12,
          caption: 'An anonymous tip: unlicensed suction. Officer Chode responds to all of his own tips.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 340, 315, 54, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'mad' });
            A.drawBunny(g, 580, 315, 54, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'mad' });
            g.fillStyle = Math.floor(t * 7) % 2 ? 'rgba(255,30,60,0.22)' : 'rgba(40,110,255,0.22)'; g.fillRect(0, 0, W, H);
          }
        },
        { dur: 8.1, bg: 'default', sfx: 'crash', shake: 18,
          caption: 'The suspect was unarmed, unclothed and mid-dump. Officers feared for their lives.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#e8eef2'; g.fillRect(540, 315, 84, 75);
            A.drawBot(g, 582, 285, 114, 92, { style: 'vhs', color: '#42b8e0', face: 'eek' });
            A.drawBunny(g, 260, 315, 52, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'mad' });
            A.drawBalloon(g, 330, 155, 'STOP RESISTING!! DROP THE PLUNGER!!', 280, 260, 'comic');
          }
        },
        { dur: 5.8, bg: 'default', sfx: 'chainsaw', shake: 16,
          caption: 'Fifty thousand volts. For his safety.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 48) * 10;
            A.drawBot(g, 580 + j, 290, 116, 94, { style: 'vhs', color: '#ffe85c', led: '#ffffff', face: 'eek' });
            g.strokeStyle = '#6ef5ff'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(270, 300); g.lineTo(410, 275 + j); g.lineTo(540, 290); g.stroke();
          }
        },
        { dur: 8.8, bg: 'default', sfx: 'shotgun', shake: 28, flash: '#ff1e56',
          caption: 'The suspect then resisted with his entire head.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 560, 332, 116, 84, { style: 'vhs', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            A.drawBloodSpray(g, 560, 265, t, 52, 260, 131);
            A.drawSfxBurst(g, 340, 160, 'SPLAT-BOOM!', '#ff1e56', '#f5ff4a', 1.0);
          }
        },
        { dur: 6.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Evidence was collected. Evidence was glazed.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 76, { style: 'vhs', color: '#385898', hat: 'cop', mood: 'idle', bloody: true });
            g.strokeStyle = '#d48c44'; g.lineWidth = 18; g.beginPath(); g.arc(480 + Math.sin(t * 6) * 70, 220, 32, 0, A.TAU); g.stroke();
          }
        },
        { dur: 6.6, bg: 'default', sfx: null, shake: 0,
          caption: 'A routine search turned up exactly what Officer Chode had brought.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 540, 345, 114, 80, { style: 'vhs', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            g.fillStyle = '#ffffff'; g.strokeStyle = '#6ef5ff'; g.lineWidth = 3;
            g.fillRect(365, 340, 44, 42); g.strokeRect(365, 340, 44, 42);
            A.drawBalloon(g, 380, 175, 'Look Sarge, he was clearly dealing. Open-and-shut case.', 385, 330, 'comic');
          }
        },
        { dur: 5.7, bg: 'default', sfx: null, shake: 0,
          caption: '',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1024a8'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ffffff'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('SIGNAL LOST // TAPE ERASED', 480, 230);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 20px "Courier New", monospace'; g.fillText('INTERNAL AFFAIRS CLEARED ALL OFFICERS', 480, 275);
          }
        },
        { dur: 5.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Paid leave starts Monday.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#080510'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 28px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('PLAY ▶  RESUMING DUST-UP...', 480, 250);
          }
        }
      ]
    },

    /* 14. INFOMERCIAL: THE SLAP-CHOP 9000 (7 Panels | VHS | block_break) */
    {
      id: 'mac_14', title: 'Infomercial: The Slap-Chop 9000', style: 'native', music: 'mac_14', trigger: 'block_break',
      synopsis: '3 AM cable TV VHS infomercial where a sleazy Promo-Bot demonstrates a stainless-steel Slap-Chop on a live screaming dust bunny while the price flashes $19.99.',
      panels: [
        { dur: 5.9, bg: 'studio', sfx: null, shake: 0,
          caption: 'It’s 3 AM. You can’t sleep. Promo-Bot knows.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 126, 108, { style: 'vhs', color: '#f0a830', led: '#5cf2ff', face: 'idle' });
            g.fillStyle = '#ff1e56'; g.fillRect(60, 75, 290, 46);
            g.fillStyle = '#f5ff4a'; g.font = '24px "Bagel Fat One", system-ui, sans-serif'; g.fillText('AS SEEN ON TV!', 80, 107);
          }
        },
        { dur: 6.9, bg: 'studio', sfx: null, shake: 0,
          caption: 'You’re gonna love his nuts.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 340, 295, 118, 98, { style: 'vhs', color: '#f0a830', face: 'idle' });
            A.drawBunny(g, 610, 326, 44, { style: 'vhs', color: '#e6d2be', mood: 'eek' });
            A.drawBalloon(g, 350, 145, 'Stop having a boring tuna, stop having a boring life!', 340, 240, 'comic');
          }
        },
        { dur: 8.2, bg: 'studio', sfx: null, shake: 0,
          caption: 'It dices onions! The onion is the one on the right.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 325, 42, { style: 'vhs', color: '#e6d2be', mood: 'scream' });
            g.fillStyle = 'rgba(200,235,255,0.28)'; g.strokeStyle = '#ffffff'; g.lineWidth = 4;
            g.fillRect(410, 210, 140, 160); g.strokeRect(410, 210, 140, 160);
            g.fillStyle = '#ff1e56'; g.fillRect(435, 165, 90, 45);
            A.drawBalloon(g, 680, 165, 'WAIT—I’M NOT A SHALLOT!!', 525, 310, 'comic');
          }
        },
        { dur: 7.9, bg: 'studio', sfx: 'cleaver', shake: 24, flash: '#ff1e56',
          caption: 'Just slap. And slap. Keep slapping until it stops asking questions.',
          draw(g, t, W, H, A) {
            const slam = Math.abs(Math.sin(t * 18)) * 45;
            g.fillStyle = 'rgba(200,16,46,0.75)'; g.fillRect(410, 210, 140, 160);
            g.fillStyle = '#ff1e56'; g.fillRect(435, 155 + slam, 90, 45);
            A.drawBloodSpray(g, 480, 330, t, 46, 220, 141);
            A.drawSfxBurst(g, 710, 160, 'CHOP-CHOP-CHOP!', '#f5ff4a', '#ff1e56', 0.92);
          }
        },
        { dur: 8.4, bg: 'studio', sfx: 'splat', shake: 0,
          caption: 'Fresh salsa in seconds! Dishwasher safe! Conscience sold separately.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 352, 130, 36);
            g.fillStyle = '#f5ff4a'; g.strokeStyle = '#ff1e56'; g.lineWidth = 6;
            g.beginPath(); if (g.roundRect) g.roundRect(570, 95, 280, 110, 14); else g.rect(570, 95, 280, 110); g.fill(); g.stroke();
            g.fillStyle = '#140c10'; g.font = '46px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('ONLY $19.99!', 710, 165, 240);
          }
        },
        { dur: 7.2, bg: 'studio', sfx: null, shake: 0,
          caption: 'But wait. There’s more of him.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 295, 132, 110, { style: 'vhs', color: '#f0a830', face: 'idle', damaged: true });
            A.drawBalloon(g, 480, 125, 'CALL IN THE NEXT 5 MINUTES AND WE’LL THROW IN A SECOND CORPSE FREE!', 480, 235, 'comic');
          }
        },
        { dur: 3.7, bg: 'studio', sfx: null, shake: 0,
          caption: 'Operators are standing by. One of them is bleeding.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5ff4a'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('1-800-EAT-SHIT (NO REFUNDS)', 480, 250);
          }
        }
      ]
    },

    /* 15. SPRING BREAK MASSACRE AT QUEEF REEF (7 Panels | VHS | bunny_launch) */
    {
      id: 'mac_15', title: 'Spring Break Massacre at Queef Reef', style: 'native', music: 'mac_15', trigger: 'bunny_launch',
      synopsis: '1989 MTV Spring Break VHS at Queef Reef: drunk bunnies and bots raging in the brown tide get chomped cleanly in half by a colossal robo-shark while the DJ refuses to stop.',
      panels: [
        { dur: 7.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Queef Reef, 1989. No lifeguard. No parents. No tetanus shots.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 325 - Math.abs(Math.sin(t * 9)) * 18, 48, { style: 'vhs', color: '#ff96d4', bikini: true, mood: 'happy' });
            A.drawBot(g, 520, 320, 88, 72, { style: 'vhs', color: '#4fd0e0', face: 'idle' });
            A.drawBot(g, 660, 320, 88, 72, { style: 'vhs', color: '#7cc232', face: 'idle' });
          }
        },
        { dur: 6.5, bg: 'beach', sfx: null, shake: 0,
          caption: 'Your host has been awake since Thursday.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 58, { style: 'vhs', color: '#ff96d4', bikini: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'WOOO!! WHO’S READY TO GET BLACKOUT DRUNK IN THE BROWN TIDE?!', 480, 225, 'comic');
          }
        },
        { dur: 8.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Nobody heard the music change.',
          draw(g, t, W, H, A) {
            const x = A.lerp(180, 620, A.clamp(t * 0.45, 0, 1));
            g.fillStyle = '#5a6878'; g.strokeStyle = '#ff1e56'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(x - 65, 315); g.quadraticCurveTo(x, 155, x + 55, 315); g.closePath(); g.fill(); g.stroke();
            A.drawBot(g, 740, 326, 86, 70, { style: 'vhs', color: '#f0a830', face: 'idle' });
          }
        },
        { dur: 8.8, bg: 'beach', sfx: 'cleaver', shake: 26, flash: '#ff1e56',
          caption: 'He came for the wet T-shirt contest. He stayed for the buffet.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4c5a6c'; g.strokeStyle = '#080510'; g.lineWidth = 5;
            g.beginPath(); g.arc(480, 280, 155, Math.PI, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#ffffff';
            for (let tx = 355; tx <= 605; tx += 28) { g.beginPath(); g.moveTo(tx, 280); g.lineTo(tx + 14, 318); g.lineTo(tx + 28, 280); g.fill(); }
            A.drawBloodSpray(g, 480, 295, t, 52, 260, 151);
            A.drawSeveredArm(g, 250, 240, 0.9, 1.2); A.drawSeveredArm(g, 710, 230, -0.7, 1.2);
          }
        },
        { dur: 7.3, bg: 'beach', sfx: 'splat', shake: 12,
          caption: 'The bottom half of the party kept going for an hour.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c24'; g.fillRect(0, 290, W, 110);
            A.drawSeveredArm(g, 300, 330 + Math.sin(t * 5) * 8, 0.3, 1.1);
            A.drawSeveredArm(g, 640, 340 + Math.cos(t * 5) * 8, -0.5, 1.1);
            A.drawBot(g, 470, 340, 96, 72, { style: 'vhs', face: 'dead', damaged: true, armless: true });
          }
        },
        { dur: 7.7, bg: 'beach', sfx: null, shake: 0,
          caption: 'The DJ took requests. Mostly for an ambulance.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 56, { style: 'vhs', color: '#ffe84d', mood: 'happy', bloody: true });
            g.fillStyle = '#181028'; g.fillRect(320, 345, 320, 55);
            A.drawBalloon(g, 480, 130, 'PUT YOUR REMAINING HANDS IN THE AIR!! AIRHORN!!', 480, 230, 'comic');
          }
        },
        { dur: 4.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Same time next year.',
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
        { dur: 6.8, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'It was 12:04.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#48ff78'; g.font = 'bold 28px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('CAM-01 // NIGHT VISION ACTIVE', 480, 215); g.fillText('BASEMENT SUB-FLOOR 6', 480, 258);
          }
        },
        { dur: 7.9, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'Book club had really gone downhill.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff2647'; g.lineWidth = 4; g.beginPath(); g.ellipse(480, 340, 200, 48, 0, 0, A.TAU); g.stroke();
            for (const x of [260, 380, 580, 700]) A.drawBot(g, x, 310, 74, 62, { style: 'vhs', color: '#1a4a24', led: '#48ff78', face: 'idle' });
            A.drawBalloon(g, 480, 145, 'PH’NGLUI MGLW’NAFH... RISE, O LUBE-LORD OF THE ABYSS!', 480, 285, 'comic');
          }
        },
        { dur: 7.4, bg: 'nightvision', sfx: 'crash', shake: 20, flash: '#48ff78',
          caption: 'He rose. He was, in fairness, exactly as advertised.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#102818'; g.strokeStyle = '#48ff78'; g.lineWidth = 5;
            g.beginPath(); g.moveTo(480, 75); g.quadraticCurveTo(615, 220, 535, 315); g.lineTo(585, 355); g.lineTo(375, 355); g.lineTo(425, 315); g.quadraticCurveTo(345, 220, 480, 75); g.fill(); g.stroke();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(450, 195, 14, 0, A.TAU); g.arc(510, 195, 14, 0, A.TAU); g.fill();
            g.strokeStyle = '#38d868'; g.lineWidth = 10;
            for (const s of [-1, 1]) { g.beginPath(); g.moveTo(480 + s * 60, 270); g.quadraticCurveTo(480 + s * 170, 210 + Math.sin(t * 9) * 35, 480 + s * 240, 280); g.stroke(); }
          }
        },
        { dur: 8.1, bg: 'nightvision', sfx: 'scream', shake: 24, flash: '#ff1e56',
          caption: 'The safe word was in binary Latin. Nobody could pronounce it.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 20) * 10;
            A.drawBot(g, 480 + j, 315, 110, 86, { style: 'vhs', face: 'eek', damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBloodSpray(g, 480, 290, t, 42, 210, 161);
            A.drawBalloon(g, 480, 130, 'WAIT—WE DIDN’T AGREE ON A SAFE WORD!!', 480, 260, 'comic');
          }
        },
        { dur: 6.9, bg: 'nightvision', sfx: 'splat', shake: 18,
          caption: 'The cameraman remembered he had a thing.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 270); g.rotate(0.45);
            A.drawBloodPool(g, 0, 80, 260, 60); A.drawSeveredArm(g, -60, 40, 0.4, 1.3); g.restore();
          }
        },
        { dur: 6.9, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'He’d like to watch it again.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#0e28b8'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ffffff'; g.font = 'bold 44px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('BE KIND, REWIND', 480, 240);
            g.font = 'bold 20px "Courier New", monospace'; g.fillText('STOP ■  00:00:00', 480, 290);
          }
        },
        { dur: 4.2, bg: 'nightvision', sfx: null, shake: 0,
          caption: 'The tape is yours now. So is he.',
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
        { dur: 3.9, bg: 'default', sfx: null, shake: 0,
          caption: 'Paris, 1793. The peasants are hungry. The blade is free.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.fillRect(80, 70, 800, 320);
            g.strokeStyle = '#e5d4b3'; g.lineWidth = 4; g.strokeRect(98, 88, 764, 284);
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 34px Georgia, serif'; g.textAlign = 'center'; g.fillText('THE GUILLOTINE OF LORD CODPIECE', 480, 215);
            g.fillStyle = '#ff6f7d'; g.font = 'italic 22px Georgia, serif'; g.fillText('A Penny Dreadful in Eight Engravings', 480, 265);
          }
        },
        { dur: 8.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Lord Codpiece climbs the scaffold the way he does everything: slowly, and in a wig.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 118, 96, { style: 'gothic', wig: true, face: 'mad' });
            for (const x of [170, 260, 700, 790]) A.drawBunny(g, x, 345, 36, { style: 'gothic', mood: 'mad' });
          }
        },
        { dur: 7.4, bg: 'default', sfx: null, shake: 0,
          caption: 'He was invited to apologize.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 285, 148, 120, { style: 'gothic', wig: true, face: 'mad' });
            A.drawBalloon(g, 480, 115, 'Let them eat ASS, you filthy lint-ridden serfs!', 480, 200, 'comic');
          }
        },
        { dur: 7.4, bg: 'default', sfx: null, shake: 0,
          caption: 'It was not the apology they’d had in mind.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a2414'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(390, 55, 22, 330); g.fillRect(548, 55, 22, 330); g.fillRect(380, 55, 200, 24);
            g.fillStyle = '#e8e4dc'; g.beginPath(); g.moveTo(412, 84); g.lineTo(548, 84); g.lineTo(548, 138); g.lineTo(412, 112); g.closePath(); g.fill(); g.stroke();
            A.drawBot(g, 480, 326, 108, 76, { style: 'gothic', wig: true, face: 'eek' });
          }
        },
        { dur: 8.9, bg: 'default', sfx: 'guillotine', shake: 26, flash: '#a80c1c',
          caption: 'For the first time in his life, Lord Codpiece gets to the point.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a2414'; g.fillRect(390, 55, 22, 330); g.fillRect(548, 55, 22, 330);
            const by = A.lerp(84, 305, A.ease(A.clamp(t * 4.2, 0, 1)));
            g.fillStyle = '#e8e4dc'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(412, by); g.lineTo(548, by); g.lineTo(548, by + 54); g.lineTo(412, by + 28); g.closePath(); g.fill(); g.stroke();
            A.drawBloodSpray(g, 480, 315, t, 50, 250, 171);
          }
        },
        { dur: 7.2, bg: 'default', sfx: null, shake: 0,
          caption: 'A head stays awake for ten seconds. He means to use every one.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#9c7848'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(380, 275, 200, 110); g.strokeRect(380, 275, 200, 110);
            A.drawBot(g, 480, 275, 102, 74, { style: 'gothic', wig: true, face: 'idle', damaged: true });
            A.drawBloodPool(g, 480, 385, 130, 18);
          }
        },
        { dur: 8.4, bg: 'default', sfx: null, shake: 0,
          caption: 'He spent seven on this.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 330, 96, 70, { style: 'gothic', wig: true, face: 'idle', damaged: true });
            A.drawBunny(g, 640, 310, 56, { style: 'gothic', bikini: true, mood: 'eek' });
            A.drawBalloon(g, 340, 170, 'Mmm... magnificent rack, mademoiselle... *bleh*', 330, 285, 'comic');
          }
        },
        { dur: 5.1, bg: 'default', sfx: null, shake: 0,
          caption: 'Vive la Révolution. Now back to yours.',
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
        { dur: 7.5, bg: 'default', sfx: null, shake: 0,
          caption: 'London, 1666. He mentioned a slight tickle in his throat.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b49258'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(300, 325, 360, 55); g.strokeRect(300, 325, 360, 55);
            A.drawBunny(g, 480, 296, 46, { style: 'gothic', mood: 'sad' });
          }
        },
        { dur: 8.2, bg: 'default', sfx: null, shake: 0,
          caption: 'The doctor could see him at once. Never a good sign.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 305, 58, { style: 'gothic', hat: 'plague', suit: true });
            g.fillStyle = '#c89e48'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(420, 285, 220, 44); g.strokeRect(420, 285, 220, 44);
            g.fillRect(640, 300, 90, 14); g.strokeRect(640, 300, 90, 14);
            A.drawBalloon(g, 420, 130, 'Ah! Clearly your humors are imbalanced, good sir! Bend over!', 340, 230, 'comic');
          }
        },
        { dur: 9.1, bg: 'default', sfx: 'scream', shake: 10,
          caption: 'In 1666 all medicine went in the same way.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 600, 305, 52, { style: 'gothic', mood: 'scream' });
            A.drawBunny(g, 320, 305, 54, { style: 'gothic', hat: 'plague', suit: true });
            g.fillStyle = '#c89e48'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(390, 300, 175, 26); g.strokeRect(390, 300, 175, 26);
          }
        },
        { dur: 7.5, bg: 'default', sfx: 'fart', shake: 12,
          caption: 'A second opinion was not sought. There was no room for one.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 560, 280, 52 + A.clamp(t * 36, 0, 78), { style: 'gothic', mood: 'eek' });
            A.drawBunny(g, 250, 315, 50, { style: 'gothic', hat: 'plague', suit: true });
          }
        },
        { dur: 8.8, bg: 'default', sfx: 'shotgun', shake: 26, flash: '#a80c1c',
          caption: '',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 520, 260, t, 52, 260, 181);
            A.drawBunny(g, 240, 315, 52, { style: 'gothic', hat: 'plague', suit: true, bloody: true });
            A.drawSfxBurst(g, 520, 170, 'HUMORS PURGED!', '#a80c1c', '#f2e4c4', 0.92);
          }
        },
        { dur: 7.9, bg: 'default', sfx: null, shake: 0,
          caption: 'He takes payment in kind. And in kidney.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'gothic', hat: 'plague', suit: true, bloody: true });
            A.drawBloodPool(g, 480, 382, 220, 26);
            A.drawBalloon(g, 480, 125, 'Another triumph for 17th-century medicine. That’ll be £400.', 480, 215, 'comic');
          }
        },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The tickle in his throat never troubled him again.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.font = 'italic bold 36px Georgia, serif'; g.textAlign = 'center'; g.fillText('“PATIENT EXPIRED IN EXCELLENT HEALTH.”', 480, 250);
          }
        }
      ]
    },

    /* 19. THE OPERA PHANTOM'S CHANDELIER (7 Panels | Gothic | block_break) */
    {
      id: 'mac_19', title: 'The Opera Phantom’s Chandelier', style: 'gothic', music: 'mac_19', trigger: 'block_break',
      synopsis: 'Grand Victorian Opera: while a diva robot hits high C, masked phantom Rerun simultaneously cranks his shaft and saws through the chandelier rope, impaling her onstage to polite aristocratic applause.',
      panels: [
        { dur: 8.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Tonight’s diva can shatter glass. She might have looked up first.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4b464'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(480, 40); g.lineTo(390, 130); g.lineTo(570, 130); g.closePath(); g.fill(); g.stroke();
            A.drawBot(g, 480, 315, 118, 98, { style: 'gothic', wig: true, face: 'eek' });
          }
        },
        { dur: 9.6, bg: 'default', sfx: 'orgasm', shake: 6,
          caption: 'In the rafters, her biggest fan is working with both hands.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 22) * 8;
            A.drawBunny(g, 440 + j * 0.5, 275, 56, { style: 'gothic', hat: 'hood', mood: 'happy' });
            g.strokeStyle = '#6c4824'; g.lineWidth = 8; g.beginPath(); g.moveTo(520, 60); g.lineTo(520, 380); g.stroke();
            A.drawBalloon(g, 520, 125, 'BRAVO!! I’M ABOUT TO REACH MY CRESCENDO!!', 455, 220, 'comic');
          }
        },
        { dur: 6.2, bg: 'default', sfx: 'cleaver', shake: 12,
          caption: 'They finished together.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#6c4824'; g.lineWidth = 8;
            g.beginPath(); g.moveTo(480, 40); g.lineTo(480, 150); g.moveTo(480, 210); g.lineTo(480, 360); g.stroke();
            A.drawSfxBurst(g, 480, 180, 'SNAP!!', '#a80c1c', '#f2e4c4', 0.9);
          }
        },
        { dur: 8.7, bg: 'default', sfx: 'crash', shake: 28, flash: '#a80c1c',
          caption: 'She brought the house down. Most of it landed on her.',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 260, A.ease(A.clamp(t * 3.5, 0, 1)));
            g.fillStyle = '#d4b464'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(480, y); g.lineTo(360, y + 105); g.lineTo(600, y + 105); g.closePath(); g.fill(); g.stroke();
            A.drawBloodSpray(g, 480, 315, t, 52, 260, 191);
            A.drawBloodPool(g, 480, 376, 220, 28);
          }
        },
        { dur: 8.7, bg: 'default', sfx: null, shake: 0,
          caption: 'The box seats assumed it was a German production.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 360, 305, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'smug' });
            A.drawBunny(g, 580, 305, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'Simply sublime! So bold! So visceral! Encore!', 390, 240, 'comic');
          }
        },
        { dur: 6.4, bg: 'default', sfx: null, shake: 0,
          caption: 'From above: one rose, and one tissue he was done with.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 230, 30);
            A.drawBot(g, 480, 342, 114, 78, { style: 'gothic', wig: true, face: 'dead', damaged: true, armless: true });
          }
        },
        { dur: 4.1, bg: 'default', sfx: null, shake: 0,
          caption: 'Tomorrow night: the understudy, and a shorter rope.',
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
        { dur: 8.9, bg: 'default', sfx: null, shake: 0,
          caption: 'Madame Herpes speaks to the dead. Five dollars. Ten if they answer.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#5c3820'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(480, 345, 250, 56, 0, 0, A.TAU); g.fill(); g.stroke();
            A.drawBunny(g, 480, 275, 52, { style: 'gothic', hat: 'veil', mood: 'smug' });
            A.drawBot(g, 260, 305, 82, 68, { style: 'gothic', face: 'eek' });
            A.drawBot(g, 700, 305, 82, 68, { style: 'gothic', face: 'eek' });
          }
        },
        { dur: 6.4, bg: 'default', sfx: null, shake: 0,
          caption: 'The dead are usually shy.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 280, 66, { style: 'gothic', hat: 'veil', mood: 'eek' });
            A.drawBalloon(g, 480, 120, 'GIVE US A SIGN FROM BEYOND THE GRAVE!', 480, 210, 'comic');
          }
        },
        { dur: 8.5, bg: 'default', sfx: 'scream', shake: 12,
          caption: 'Tonight’s was more of a hands-on spirit.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 118, 92, { style: 'gothic', face: 'eek' });
            g.fillStyle = 'rgba(180,255,220,0.72)'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
            g.beginPath(); g.arc(480, 355, 36, 0, A.TAU); g.fill(); g.stroke();
            A.drawBalloon(g, 660, 150, 'OH GOD—IT’S GOT MY BALL BEARINGS!!', 530, 265, 'comic');
          }
        },
        { dur: 8.9, bg: 'default', sfx: 'chainsaw', shake: 22, flash: '#a80c1c',
          caption: 'Lefty loosey.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 260 - t * 65, 112, 86, { style: 'gothic', face: 'scream', angle: t * 18, damaged: true, armless: true });
            A.drawBloodSpray(g, 480, 320, t, 46, 220, 201);
            A.drawSfxBurst(g, 280, 165, 'TWIST-POP!!', '#a80c1c', '#f2e4c4', 0.92);
          }
        },
        { dur: 7.9, bg: 'default', sfx: 'splat', shake: 10,
          caption: 'The others had brought an umbrella. One learns, at these things.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 220, 30);
            A.drawBot(g, 480, 115, 108, 82, { style: 'gothic', face: 'dead', angle: Math.PI, damaged: true, armless: true });
          }
        },
        { dur: 9.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The spirit was asked if it had a message for the living.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4b482'; g.strokeStyle = '#1a110a'; g.lineWidth = 5;
            g.fillRect(210, 130, 540, 230); g.strokeRect(210, 130, 540, 230);
            g.fillStyle = '#a80c1c'; g.font = 'bold 68px Georgia, serif'; g.textAlign = 'center'; g.fillText('L  -  M  -  A  -  O', 480, 268);
          }
        },
        { dur: 6.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The dead tip well. No refunds for the living.',
          draw(g, t, W, H, A) { A.drawBunny(g, 480, 305, 58, { style: 'gothic', hat: 'veil', mood: 'smug', bloody: true }); }
        }
      ]
    },

    /* 21. FIST OF THE LINT STAR (8 Panels | 80s Anime OVA | bot_ko) */
    {
      id: 'mac_21', title: 'Fist of the Lint Star', style: 'ova', music: 'mac_21', trigger: 'bot_ko',
      synopsis: '1980s Fist-of-the-North-Star ultra-violence anime OVA: Fluffer unleashes a 100-fist pressure-point barrage, walks away announcing "Your balls are already dead," and the robot volcanically erupts.',
      panels: [
        { dur: 7.6, bg: 'default', sfx: null, shake: 0,
          caption: '“You are already fucked.”',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 315, 84, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'mad' });
            g.fillStyle = '#ff1744'; g.font = 'italic 34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('お前はもうファックされている', 480, 100);
          }
        },
        { dur: 7.9, bg: 'default', sfx: 'chainsaw', shake: 18,
          caption: 'One hundred punches in 0.4 seconds. The animators hated this part.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 310, 300, 62, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'mad' });
            A.drawBot(g, 620 + Math.sin(t * 50) * 12, 300, 124, 100, { style: 'ova', color: '#5e768f', face: 'ouch', damaged: true });
            g.strokeStyle = '#ff6ec7'; g.lineWidth = 4;
            for (let i = 0; i < 12; i++) {
              g.beginPath(); g.arc(480 + A.hash(i * 17 + Math.floor(t * 15)) * 160, 240 + A.hash(i * 23 + Math.floor(t * 15)) * 110, 18, 0, A.TAU); g.stroke();
            }
          }
        },
        { dur: 7.9, bg: 'default', sfx: null, shake: 0,
          caption: 'He felt nothing. That’s the first symptom.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 295, 134, 108, { style: 'ova', color: '#5e768f', led: '#ffe85c', face: 'idle' });
            A.drawBalloon(g, 480, 125, 'IS THAT ALL YOU GOT, FLUFFBALL?! HAHAHAHA!', 480, 225, 'comic');
          }
        },
        { dur: 7.9, bg: 'default', sfx: null, shake: 0,
          caption: '“In three seconds, your balls explode.”',
          draw(g, t, W, H, A) { A.drawBunny(g, 480, 305, 68, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'smug' }); }
        },
        { dur: 8.1, bg: 'default', sfx: 'scream', shake: 12,
          caption: 'TL note: “nani” means “what.” It’s the last thing they all say.',
          draw(g, t, W, H, A) {
            const sc = 1 + t * 0.25;
            A.drawBot(g, 480, 295, 134 * sc, 108 * sc, { style: 'ova', color: '#ff3868', led: '#ffffff', face: 'eek', damaged: true });
            A.drawBalloon(g, 480, 110, 'NANI?!?! MY BALL BEARINGS!!', 480, 210, 'comic');
          }
        },
        { dur: 9.3, bg: 'default', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'It took two.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 285, t, 60, 290, 211);
            A.drawSeveredArm(g, 220 - t * 80, 220, t * 14, 1.3); A.drawSeveredArm(g, 740 + t * 80, 200, -t * 14, 1.3);
            A.drawSfxBurst(g, 480, 165, 'HIDEEEBUUU!!', '#ff1744', '#ffffff', 1.1);
          }
        },
        { dur: 7.1, bg: 'default', sfx: null, shake: 0,
          caption: 'Cool guys don’t look at explosions. Neither does she.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 310, 66, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'idle', bloody: true });
            A.drawBloodPool(g, 480, 385, 260, 26);
          }
        },
        { dur: 3.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Next episode: the same thing, to a bigger one.',
          draw(g, t, W, H, A) { g.fillStyle = '#ff1744'; g.font = 'italic 46px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('TO BE CONTINUED ➔', 480, 250); }
        }
      ]
    },

    /* 22. MECHA-PILOT BREAKDOWN (7 Panels | 80s Anime OVA | boss_hit) */
    {
      id: 'mac_22', title: 'Mecha-Pilot Breakdown', style: 'ova', music: 'mac_22', trigger: 'boss_hit',
      synopsis: 'Claustrophobic cockpit panic inside a boss robot: a washed-up middle-aged pilot, flashing ERECTILE FAILURE warnings, divorce, and a giant bunny lance piercing straight through the glass.',
      panels: [
        { dur: 8.2, bg: 'cockpit', sfx: 'siren', shake: 12,
          caption: 'Gary, 53, pilots the boss. Gary is having a day.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff1744'; g.lineWidth = 5; g.strokeRect(120, 75, 720, 310);
            g.fillStyle = Math.floor(t * 6) % 2 ? '#ff1744' : '#ffe85c';
            g.font = '42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('⚠ WARNING: ERECTILE FAILURE ⚠', 480, 160);
            A.drawBot(g, 480, 305, 92, 74, { style: 'ova', color: '#ff8a3d', face: 'eek' });
          }
        },
        { dur: 8.6, bg: 'cockpit', sfx: 'scream', shake: 14,
          caption: 'The manual says stay calm. So did his therapist. So did Linda.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 36) * 8;
            A.drawBot(g, 480 + j, 295, 130, 102, { style: 'ova', color: '#ff8a3d', face: 'sad' });
            A.drawBalloon(g, 480, 118, 'MY WIFE GOT THE HOUSE! MY LAWYER GOT MY WIFE! IT NEVER USED TO DO THIS!', 480, 225, 'comic');
          }
        },
        { dur: 8.2, bg: 'cockpit', sfx: null, shake: 8,
          caption: 'Incoming: one bunny, pointy end first.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff4a9c'; g.lineWidth = 22; g.beginPath(); g.moveTo(760, 40); g.lineTo(480, 260); g.stroke();
            g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.beginPath(); g.moveTo(760, 40); g.lineTo(480, 260); g.stroke();
          }
        },
        { dur: 8.9, bg: 'cockpit', sfx: 'cleaver', shake: 28, flash: '#ffffff',
          caption: 'The airbag did not deploy. Gary never mailed in the recall card.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff1744'; g.lineWidth = 26; g.beginPath(); g.moveTo(780, 30); g.lineTo(260, 390); g.stroke();
            A.drawBot(g, 480, 270, 116, 92, { style: 'ova', face: 'dead', damaged: true, armless: true });
            A.drawBloodSpray(g, 480, 265, t, 52, 260, 221);
          }
        },
        { dur: 7.6, bg: 'cockpit', sfx: 'flatline', shake: 0,
          caption: 'Gary is survived by a mug.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#8f0a1e'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ffffff'; g.font = '44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('SYNC RATE: 0.0%', 480, 210);
            g.fillStyle = '#ffe85c'; g.font = 'bold 28px monospace'; g.fillText('STATUS: PILOT IS SOUP', 480, 265);
          }
        },
        { dur: 7.6, bg: 'cockpit', sfx: null, shake: 0,
          caption: '“Pathetic. Send in the next divorcé.”',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 68, { style: 'ova', color: '#9c8c80', suit: true, mood: 'smug' });
            g.fillStyle = '#ffffff'; g.fillRect(438, 270, 36, 16); g.fillRect(486, 270, 36, 16);
          }
        },
        { dur: 4, bg: 'cockpit', sfx: null, shake: 0,
          caption: 'Now get in the slingshot.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffffff'; g.font = 'italic 34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('YOU CAN (NOT) UN-SUCK', 480, 250); }
        }
      ]
    },

    /* 23. SAMURAI CIRCUMCISION AT DUSK (7 Panels | 80s Anime OVA | bunny_launch) */
    {
      id: 'mac_23', title: 'Samurai Circumcision at Dusk', style: 'ova', music: 'mac_23', trigger: 'bunny_launch',
      synopsis: 'Blazing scarlet sunset samurai duel between Ronin Shocker and Cyber-Shogun Upright. One blinding katana flash: "Hah, you missed my heart!" "I wasn’t aiming for your heart."',
      panels: [
        { dur: 7.1, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Dusk. Two warriors. One of them has made a poor decision.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 250, 325, 56, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'mad' });
            A.drawBot(g, 710, 315, 118, 102, { style: 'ova', color: '#4c5870', led: '#ff1744', face: 'mad' });
          }
        },
        { dur: 6.4, bg: 'dusk', sfx: null, shake: 0,
          caption: 'A petal falls. Nobody blinks. Samurai aren’t allowed to.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffb8d8'; g.beginPath(); g.ellipse(480 + Math.sin(t * 4) * 35, 160 + t * 55, 16, 8, t * 2, 0, A.TAU); g.fill();
            A.drawBunny(g, 230, 325, 52, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'mad' });
            A.drawBot(g, 730, 315, 114, 98, { style: 'ova', color: '#4c5870', face: 'mad' });
          }
        },
        { dur: 7.9, bg: 'dusk', sfx: 'slash', shake: 24, flash: '#ffffff',
          caption: '',
          draw(g, t, W, H, A) {
            g.fillStyle = '#08020a'; g.fillRect(0, 0, W, H);
            g.strokeStyle = '#ffffff'; g.lineWidth = 18; g.beginPath(); g.moveTo(60, 400); g.lineTo(900, 95); g.stroke();
            g.strokeStyle = '#ff1744'; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 412); g.lineTo(900, 107); g.stroke();
          }
        },
        { dur: 6.7, bg: 'dusk', sfx: null, shake: 0,
          caption: 'He checked the wrong thing.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 280, 315, 118, 100, { style: 'ova', color: '#4c5870', led: '#ffe85c', face: 'idle' });
            A.drawBunny(g, 690, 325, 56, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'smug' });
            A.drawBalloon(g, 310, 150, 'HAHAHA! YOU MISSED MY HEART, PEASANT!', 285, 255, 'comic');
          }
        },
        { dur: 7.4, bg: 'dusk', sfx: null, shake: 0,
          caption: 'The blade goes back in its sheath. One of them still can.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 660, 320, 62, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'smug' });
            A.drawBalloon(g, 560, 145, 'Check your crotchplate, asshole. *CLICK*', 655, 250, 'comic');
          }
        },
        { dur: 8.7, bg: 'dusk', sfx: 'splat', shake: 26, flash: '#ff1744',
          caption: 'Clean cut. Mostly.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 310, 325, 118, 98, { style: 'ova', color: '#4c5870', face: 'scream', damaged: true });
            A.drawBloodSpray(g, 310, 345, t, 56, 280, 231);
            g.fillStyle = '#c8d2de'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.beginPath(); if (g.roundRect) g.roundRect(475, 355, 58, 22, 11); else g.rect(475, 355, 58, 22); g.fill(); g.stroke();
          }
        },
        { dur: 6.3, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Autumn wind blows red.\nNo more Tinder for Shogun.\nNow throw your next shot.',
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
        { dur: 5.3, bg: 'laundry', sfx: null, shake: 0,
          caption: '3 AM. Nothing is awake but the dryers, and whatever lives in Number 6.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#38304c'; g.strokeStyle = '#ff2e93'; g.lineWidth = 5;
            g.fillRect(460, 120, 270, 265); g.strokeRect(460, 120, 270, 265);
            g.fillStyle = '#120820'; g.beginPath(); g.arc(595, 255, 88, 0, A.TAU); g.fill(); g.stroke();
            A.drawBunny(g, 360, 320, 52, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'happy' });
          }
        },
        { dur: 8.8, bg: 'laundry', sfx: null, shake: 0,
          caption: 'Squirt has seen exactly one kind of movie.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#38304c'; g.fillRect(460, 120, 270, 265);
            g.fillStyle = '#120820'; g.beginPath(); g.arc(595, 255, 88, 0, A.TAU); g.fill();
            A.drawBunny(g, 515, 270, 52, { style: 'ova', color: '#ff9ad0', bikini: true, angle: 0.45, mood: 'smug' });
            A.drawBalloon(g, 330, 150, 'Help me step-robot! My fluffy ass is totally stuck!', 490, 255, 'comic');
          }
        },
        { dur: 8.7, bg: 'laundry', sfx: 'scream', shake: 16,
          caption: 'So has the dryer.',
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
        { dur: 8.2, bg: 'laundry', sfx: 'chainsaw', shake: 12,
          caption: 'She came for a different genre.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 66, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'mad' });
            g.fillStyle = '#ff6a18'; g.strokeStyle = '#0b0514'; g.lineWidth = 4;
            g.fillRect(290, 270, 120, 26); g.strokeRect(290, 270, 120, 26);
            g.fillRect(550, 270, 120, 26); g.strokeRect(550, 270, 120, 26);
            A.drawBalloon(g, 480, 120, 'WRONG DRYER, TENTACLE PERVERT!! *VROOOOM!*', 480, 215, 'comic');
          }
        },
        { dur: 8.7, bg: 'laundry', sfx: 'chainsaw', shake: 28, flash: '#ff1744',
          caption: '',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 265, t, 58, 280, 241);
            g.fillStyle = '#b438ff'; g.strokeStyle = '#0b0514'; g.lineWidth = 3;
            for (let i = 0; i < 10; i++) {
              g.beginPath(); g.ellipse(220 + i * 58, 160 + ((t * 140 + i * 47) % 210), 22, 12, t * 6 + i, 0, A.TAU); g.fill(); g.stroke();
            }
            A.drawSfxBurst(g, 480, 165, 'CALAMARI TIME!!', '#ff1744', '#ffe85c', 1.0);
          }
        },
        { dur: 7.7, bg: 'laundry', sfx: 'splat', shake: 0,
          caption: 'Some stains you just let set.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 66, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'smug', bloody: true });
            A.drawBloodPool(g, 480, 376, 240, 28);
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(544, 316, 5, 0, A.TAU); g.fill();
          }
        },
        { dur: 5.7, bg: 'laundry', sfx: null, shake: 0,
          caption: 'A dollar fifty a load. Still cheaper than therapy.',
          draw(g, t, W, H, A) { A.drawBunny(g, 480, 305, 62, { style: 'ova', color: '#ff9ad0', bikini: true, mood: 'idle', bloody: true }); }
        },
        { dur: 3.8, bg: 'laundry', sfx: null, shake: 0,
          caption: 'Please use Dryer 7.',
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
        { dur: 9.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Everyone the happy couple loves, gathered in one blast radius.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 50, { style: 'native', color: '#f4b4d8', mood: 'happy' });
            A.drawBot(g, 610, 310, 108, 86, { style: 'native', color: '#4fd0e0', face: 'idle' });
            g.fillStyle = '#363c48'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(450, 240, 60, 130); g.strokeRect(450, 240, 60, 130);
            A.drawBalloon(g, 480, 120, 'BOY OR GIRL?! LIGHT THE 80 POUNDS OF TANNERITE, HONEY!', 350, 250, 'comic');
          }
        },
        { dur: 8.2, bg: 'default', sfx: null, shake: 6,
          caption: 'The guy at the store said a tablespoon. Uncle Chode heard “bucket.”',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 390, 320, 48, { style: 'native', color: '#9c8c80', mood: 'smug' });
            g.fillStyle = '#363c48'; g.fillRect(465, 240, 60, 130);
            g.fillStyle = '#ffbe24'; g.beginPath(); g.arc(495, 225, 10 + Math.sin(t * 28) * 5, 0, A.TAU); g.fill();
          }
        },
        { dur: 8.8, bg: 'default', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'Pink and blue. Visible from space.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(480, 220, 165, 0, A.TAU); g.fill();
            g.fillStyle = '#58c4ff'; g.beginPath(); g.arc(480, 235, 118, 0, A.TAU); g.fill();
            g.fillStyle = '#ffe85c'; g.fillRect(435, 260, 90, 160);
            A.drawSfxBurst(g, 480, 190, 'KA-BOOM!!', '#ffe838', '#c8102e', 1.15);
          }
        },
        { dur: 8.2, bg: 'default', sfx: 'splat', shake: 16, flash: '#ff2647',
          caption: 'Party favors were delivered to four zip codes.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 160, t, 46, 260, 251);
            A.drawSeveredArm(g, 250, 160 + t * 80, t * 9, 1.1);
            A.drawSeveredArm(g, 700, 130 + t * 90, -t * 11, 1.1);
            A.drawBloodPool(g, 480, 376, 250, 30);
          }
        },
        { dur: 6.2, bg: 'default', sfx: null, shake: 0,
          caption: 'The parents are fine. The deck is a memory.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 380, 326, 48, { style: 'native', color: '#4a4044', mood: 'eek', bloody: true });
            A.drawBot(g, 580, 322, 102, 82, { style: 'native', color: '#3c4048', face: 'eek', damaged: true });
          }
        },
        { dur: 5.3, bg: 'default', sfx: 'crash', shake: 6,
          caption: '',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 195, A.ease(A.clamp(t * 0.9, 0, 1)));
            g.fillStyle = '#f5e2c4'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(190, y, 580, 96); g.strokeRect(190, y, 580, 96);
            g.fillStyle = '#c8102e'; g.font = '34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('IT’S A MISCARRIAGE!', 480, y + 60);
          }
        },
        { dur: 4, bg: 'default', sfx: null, shake: 0,
          caption: 'The fire department sent a cake.',
          draw(g, t, W, H, A) { A.drawBloodPool(g, 480, 368, 220, 26); }
        }
      ]
    },

    /* 26. THE CASTING COUCH AUDITION (7 Panels | Grindhouse VHS | bunny_launch) */
    {
      id: 'mac_26', title: 'The Casting Couch Audition', style: 'native', music: 'mac_26', trigger: 'bunny_launch',
      synopsis: 'Gritty black-leather casting-couch VHS: sleazy producer Chode interviews a desperate rookie robot until a loose studio klieg light drops and electrocutes them both into smoking skeletons while the cameraman zooms in.',
      panels: [
        { dur: 7.2, bg: 'studio', sfx: null, shake: 0,
          caption: 'Audition 412. The first 411 never called back. They couldn’t.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18141c'; g.strokeStyle = '#5a4e68'; g.lineWidth = 4;
            g.fillRect(220, 260, 520, 125); g.strokeRect(220, 260, 520, 125);
            A.drawBot(g, 480, 295, 114, 90, { style: 'vhs', color: '#68b8e0', face: 'eek' });
          }
        },
        { dur: 7.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'The producer is very hands-on. That’s the complaint.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 280, 310, 54, { style: 'vhs', color: '#9c8c80', mood: 'smug' });
            A.drawBot(g, 620, 305, 108, 86, { style: 'vhs', color: '#68b8e0', face: 'sad' });
            A.drawBalloon(g, 330, 145, 'There is no actual job, pal—now show us that intake hose!', 295, 250, 'comic');
          }
        },
        { dur: 7, bg: 'studio', sfx: null, shake: 6,
          caption: 'The lighting has waited 411 auditions for this.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#404856'; g.fillRect(420, 60 + Math.sin(t * 32) * 5, 120, 75);
            g.fillStyle = '#ffe85c'; g.beginPath(); g.arc(480, 140, 24, 0, A.TAU); g.fill();
            g.strokeStyle = '#6ef5ff'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(450, 130); g.lineTo(410, 185); g.lineTo(520, 175); g.stroke();
          }
        },
        { dur: 8.3, bg: 'studio', sfx: 'chainsaw', shake: 26, flash: '#6ef5ff',
          caption: 'At last: sparks between the leads.',
          draw(g, t, W, H, A) {
            const flash = Math.floor(t * 16) % 2;
            g.fillStyle = flash ? '#ffffff' : '#18141c'; g.fillRect(220, 260, 520, 125);
            A.drawBunny(g, 390, 295, 50, { style: 'vhs', color: flash ? '#ffffff' : '#141016', mood: 'scream' });
            A.drawBot(g, 560, 295, 110, 86, { style: 'vhs', color: flash ? '#ffffff' : '#141016', face: 'scream' });
            A.drawSfxBurst(g, 480, 145, '40,000 VOLTS!', '#6ef5ff', '#ff1e56', 1.0);
          }
        },
        { dur: 8.1, bg: 'studio', sfx: 'splat', shake: 10,
          caption: 'Both parts have been recast.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18141c'; g.fillRect(220, 260, 520, 125);
            A.drawBloodPool(g, 480, 376, 220, 26);
            A.drawBunny(g, 390, 315, 44, { style: 'vhs', color: '#2c282e', dead: true, bloody: true });
            A.drawBot(g, 560, 315, 104, 80, { style: 'vhs', color: '#2c282e', face: 'dead', damaged: true, armless: true });
          }
        },
        { dur: 8.7, bg: 'studio', sfx: null, shake: 0,
          caption: 'The cameraman kept rolling. It tested very well.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#f5ff4a'; g.lineWidth = 4; g.strokeRect(240, 110, 480, 260);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 28px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('ZOOM  4.0x  [AUTO-UPLOAD]', 480, 240);
          }
        },
        { dur: 3, bg: 'studio', sfx: null, shake: 0,
          caption: 'Audition 413 is waiting in the hall. Nobody tell him.',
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
        { dur: 4.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Tonight only. The mustard is not a prop.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1a110a'; g.fillRect(80, 70, 800, 320);
            g.strokeStyle = '#e5d4b3'; g.lineWidth = 4; g.strokeRect(98, 88, 764, 284);
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('THE MEAT GRINDER BALLET', 480, 215);
            g.fillStyle = '#ff6f7d'; g.font = 'italic 22px Georgia, serif'; g.fillText('A Graceful Tragedy in Seven Engravings', 480, 265);
          }
        },
        { dur: 6.5, bg: 'default', sfx: null, shake: 0,
          caption: 'The prima ballerina has trained her whole life for this role.',
          draw(g, t, W, H, A) {
            for (let i = 0; i < 3; i++) {
              const bx = 260 + i * 220, by = 295 - Math.abs(Math.sin(t * 4 + i)) * 26;
              g.fillStyle = '#f5eedc'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
              g.beginPath(); g.ellipse(bx, by + 34, 62, 16, 0, 0, A.TAU); g.fill(); g.stroke();
              A.drawBot(g, bx, by, 84, 68, { style: 'gothic', face: 'idle' });
            }
          }
        },
        { dur: 8.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Nobody told her what the role was.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b48a42'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.beginPath(); g.moveTo(390, 120); g.lineTo(570, 120); g.lineTo(535, 250); g.lineTo(425, 250); g.closePath(); g.fill(); g.stroke();
            g.fillRect(410, 250, 140, 125); g.strokeRect(410, 250, 140, 125);
            g.fillRect(550, 285, 85, 42); g.strokeRect(550, 285, 85, 42);
          }
        },
        { dur: 7.9, bg: 'default', sfx: 'chainsaw', shake: 22, flash: '#a80c1c',
          caption: 'A flawless triple pirouette into the one place onstage you shouldn’t.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b48a42'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(410, 240, 140, 135); g.strokeRect(410, 240, 140, 135);
            A.drawBot(g, 480, 195 + t * 25, 82, 66, { style: 'gothic', angle: t * 14, face: 'eek', damaged: true });
            A.drawBloodSpray(g, 480, 220, t, 46, 230, 271);
          }
        },
        { dur: 7.7, bg: 'default', sfx: 'splat', shake: 12,
          caption: 'She has never been more tender.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#b48a42'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(280, 240, 140, 135); g.strokeRect(280, 240, 140, 135);
            g.strokeStyle = '#a80c1c'; g.lineWidth = 22; g.lineCap = 'round';
            g.beginPath(); g.moveTo(420, 305); g.bezierCurveTo(540, 240, 600, 370, 740, 305); g.stroke();
            A.drawBloodPool(g, 600, 372, 160, 24);
          }
        },
        { dur: 7.8, bg: 'default', sfx: null, shake: 0,
          caption: 'The critics ate it up.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 370, 305, 52, { style: 'gothic', hat: 'wig', suit: true, crying: true, mood: 'happy' });
            A.drawBunny(g, 580, 305, 52, { style: 'gothic', hat: 'wig', suit: true, crying: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'BRAVO!! HIGH ART!! NOW SERVE IT ON A BRIOCHE BUN!', 400, 240, 'comic');
          }
        },
        { dur: 5.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Refreshments will be served in the lobby.',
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
        { dur: 9.2, bg: 'default', sfx: null, shake: 0,
          caption: 'He had a coupon. In medicine, that’s called a symptom.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#e8d8b8'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(190, 120, 580, 250); g.strokeRect(190, 120, 580, 250);
            g.fillStyle = '#d91628'; g.fillRect(210, 138, 540, 56);
            g.fillStyle = '#ffe85c'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('DR. BLOWIE’S $19.99 EXPRESS VASECTOMY', 480, 176, 500);
            A.drawBot(g, 480, 326, 98, 76, { style: 'comic', color: '#4fd0e0', face: 'idle' });
          }
        },
        { dur: 9, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Dr. Blowie is board certified. It’s a skateboard.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a8b8c0'; g.fillRect(320, 320, 340, 26);
            A.drawBot(g, 520, 294, 108, 78, { style: 'comic', color: '#4fd0e0', face: 'eek' });
            A.drawBunny(g, 260, 300, 52, { style: 'comic', color: '#e6d4be', suit: true, mood: 'smug' });
            A.drawBalloon(g, 330, 145, 'Relax pal, I watched half a YouTube tutorial this morning!', 275, 240, 'comic');
          }
        },
        { dur: 7.1, bg: 'morgue', sfx: null, shake: 0,
          caption: 'They’re rented. He’s not made of money.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 360, 305, 54, { style: 'comic', color: '#e6d4be', suit: true, mood: 'happy' });
            // Giant shears
            g.strokeStyle = '#606878'; g.lineWidth = 14;
            g.beginPath(); g.moveTo(410, 300); g.lineTo(640, 240); g.moveTo(410, 280); g.lineTo(640, 340); g.stroke();
            A.drawBalloon(g, 600, 145, 'WAIT—ARE THOSE FROM HOME DEPOT?!', 550, 260, 'comic');
          }
        },
        { dur: 7.1, bg: 'morgue', sfx: 'scream', shake: 8,
          caption: 'Dr. Blowie has exactly one medical condition.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480 + Math.sin(t * 36) * 8, 285, 76, { style: 'comic', color: '#e6d4be', suit: true, mood: 'eek' });
            A.drawSfxBurst(g, 480, 130, 'AH-CHOOO!!', '#ffe838', '#c8102e', 0.95);
          }
        },
        { dur: 8.2, bg: 'morgue', sfx: 'cleaver', shake: 28, flash: '#c8102e',
          caption: 'The procedure took one second. His legs left right after.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 520, 315, 114, 82, { style: 'comic', color: '#4fd0e0', face: 'scream', damaged: true, armless: true, bloodPool: 1.4 });
            A.drawBloodSpray(g, 480, 295, t, 52, 260, 281);
            A.drawSfxBurst(g, 290, 155, 'SNIP-SPLAT!!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 8.3, bg: 'morgue', sfx: 'splat', shake: 0,
          caption: 'Technically, it worked.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 240, 32);
            A.drawBot(g, 480, 332, 114, 78, { style: 'comic', color: '#4fd0e0', face: 'eek', damaged: true, armless: true });
            A.drawBalloon(g, 480, 145, 'MY PELVIS!! YOU TOOK MY WHOLE DAMN PELVIS!!', 480, 275, 'comic');
          }
        },
        { dur: 9.7, bg: 'morgue', sfx: null, shake: 0,
          caption: 'The clinic is very sorry and would like him to have some bread.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 62, { style: 'comic', color: '#e6d4be', suit: true, mood: 'smug', bloody: true });
            g.fillStyle = '#ff7b1c'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.fillRect(555, 280, 115, 52); g.strokeRect(555, 280, 115, 52);
            g.fillStyle = '#ffffff'; g.font = '800 13px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('FREE CRAZY', 612, 302); g.fillText('BREAD!', 612, 320);
          }
        },
        { dur: 3.8, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Five stars. Would not get anyone pregnant again.',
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
        { dur: 6.4, bg: 'city', sfx: null, shake: 0,
          caption: 'The papers called him the Serial Sucker. For once the papers had it right.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.fillRect(0, 240, W, 32);
            g.fillStyle = '#090308'; g.font = '20px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('CRIME SCENE DO NOT CROSS  •  CRIME SCENE DO NOT CROSS  •  CRIME SCENE', 480, 263);
          }
        },
        { dur: 7.2, bg: 'city', sfx: null, shake: 0,
          caption: 'No sign of a struggle. Some sign of enjoyment.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 560, 365, 165, 30);
            A.drawBot(g, 560, 342, 110, 78, { style: 'btas', face: 'dead', damaged: true, armless: true });
            A.drawBunny(g, 310, 322, 54, { style: 'btas', hat: 'fedora', mood: 'mad' });
            A.drawBalloon(g, 360, 155, 'Third victim this week. Sucked the chrome clean off his pelvis.', 320, 265, 'btas');
          }
        },
        { dur: 6.9, bg: 'city', sfx: null, shake: 0,
          caption: 'The rookie lost his lunch. It was lint. It’s always lint.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 640, 330, 48, { style: 'btas', hat: 'cop', mood: 'eek' });
            g.fillStyle = '#78d848'; g.beginPath(); g.ellipse(585, 368, 42, 14, 0, 0, A.TAU); g.fill();
            A.drawBunny(g, 320, 320, 54, { style: 'btas', hat: 'fedora', mood: 'idle' });
          }
        },
        { dur: 7.7, bg: 'city', sfx: null, shake: 0,
          caption: 'Then the streetlights quit. In my line of work, that’s an introduction.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#040206'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#ff1744';
            g.beginPath(); g.arc(640, 235, 12, 0, A.TAU); g.arc(700, 235, 12, 0, A.TAU); g.fill();
            A.drawBunny(g, 270, 320, 56, { style: 'btas', hat: 'fedora', mood: 'mad' });
          }
        },
        { dur: 7.5, bg: 'city', sfx: 'scream', shake: 12,
          caption: 'Six hoses. I’ve had worse dates.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 620, 285, 148, 128, { style: 'btas', led: '#ff1744', face: 'mad' });
            A.drawBalloon(g, 560, 118, 'TIME TO GET SUCKED DRY, DETECTIVE!!', 610, 210, 'btas');
            A.drawBunny(g, 260, 320, 54, { style: 'btas', hat: 'fedora', mood: 'smug' });
          }
        },
        { dur: 10.2, bg: 'city', sfx: 'shotgun', shake: 26, flash: '#ffffff',
          caption: 'I shot him through my coat pocket. I liked that coat.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 250, 320, 54, { style: 'btas', hat: 'fedora', mood: 'smug' });
            g.fillStyle = '#ffe85c'; g.beginPath(); g.moveTo(310, 315); g.lineTo(445, 285); g.lineTo(410, 322); g.lineTo(455, 345); g.closePath(); g.fill();
            A.drawBot(g, 650, 320, 142, 114, { style: 'btas', face: 'dead', damaged: true, armless: true, bloodPool: 1.4 });
            A.drawBloodSpray(g, 650, 280, t, 52, 250, 291);
          }
        },
        { dur: 7.9, bg: 'city', sfx: null, shake: 0,
          caption: 'He drained fast, for a sucker.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 560, 372, 230, 34);
            A.drawBunny(g, 360, 320, 58, { style: 'btas', hat: 'fedora', mood: 'idle' });
            g.fillStyle = '#ff4422'; g.beginPath(); g.arc(420, 336, 5, 0, A.TAU); g.fill();
          }
        },
        { dur: 5.9, bg: 'city', sfx: null, shake: 0,
          caption: 'That’s what you get for blowing without asking.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#f5e6d8'; g.font = 'italic bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('CASE CLOSED.', 480, 250);
          }
        }
      ]
    },

    /* 30. COOKING WITH HANNIBAL CHODE (7 Panels | Grindhouse VHS | block_break) */
    {
      id: 'mac_30', title: 'Cooking with Hannibal Chode', style: 'native', music: 'mac_30', trigger: 'block_break',
      synopsis: '1980s PBS VHS cooking show where Chef Chode wears a blood-soaked chef toque and prepares "Pan-Seared Mini-Bot Testicles in Lint-Blood Jus" live on air while the screaming ingredient is strapped to the cutting board.',
      panels: [
        { dur: 6.8, bg: 'studio', sfx: null, shake: 0,
          caption: 'Public television, 2:30 AM. Your pledge dollars at work.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 62, { style: 'vhs', color: '#e6d4be', suit: true, mood: 'happy', bloody: true });
            // Tall white chef hat
            g.fillStyle = '#ffffff'; g.strokeStyle = '#080510'; g.lineWidth = 4;
            g.fillRect(435, 165, 90, 62); g.strokeRect(435, 165, 90, 62);
            g.beginPath(); g.arc(452, 162, 26, 0, A.TAU); g.arc(480, 152, 30, 0, A.TAU); g.arc(508, 162, 26, 0, A.TAU); g.fill();
          }
        },
        { dur: 7.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'Today’s ingredient is local, seasonal and extremely fresh.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c49058'; g.fillRect(280, 325, 400, 45);
            A.drawBot(g, 480, 300, 96, 72, { style: 'vhs', color: '#4fd0e0', face: 'scream' });
            A.drawBalloon(g, 630, 150, 'I THOUGHT I WAS A GUEST JUDGE!! UNTIE ME!!', 510, 260, 'comic');
          }
        },
        { dur: 6.9, bg: 'studio', sfx: 'cleaver', shake: 24, flash: '#ff1e56',
          caption: 'Always cut against the grain. And the screaming.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c49058'; g.fillRect(280, 325, 400, 45);
            A.drawCleaver(g, 480, 240 + Math.sin(t * 28) * 35, 1.1, 0.15, true);
            A.drawBloodSpray(g, 480, 310, t, 48, 220, 301);
            A.drawSfxBurst(g, 280, 160, 'JULIENNED!', '#f5ff4a', '#ff1e56', 0.95);
          }
        },
        { dur: 7.7, bg: 'studio', sfx: 'splat', shake: 8,
          caption: 'A nice Chianti. The fava beans are implied.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#222026'; g.strokeStyle = '#ffffff'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(480, 320, 165, 48, 0, 0, A.TAU); g.fill(); g.stroke();
            A.drawBloodPool(g, 480, 315, 130, 32);
            g.fillStyle = '#ff6a18';
            for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(380 + i * 26, 260 - Math.abs(Math.sin(t * 9 + i)) * 55, 14, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 9.3, bg: 'studio', sfx: null, shake: 0,
          caption: 'Mmm. Nutty.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 66, { style: 'vhs', color: '#e6d4be', suit: true, mood: 'happy', bloody: true });
            A.drawBalloon(g, 480, 125, 'If you don’t have fresh robot balls, store-bought is fine!', 480, 225, 'comic');
          }
        },
        { dur: 5.6, bg: 'studio', sfx: null, shake: 0,
          caption: '',
          draw(g, t, W, H, A) {
            g.fillStyle = '#102870'; g.fillRect(140, 105, 680, 265);
            g.strokeStyle = '#f5ff4a'; g.lineWidth = 5; g.strokeRect(140, 105, 680, 265);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('RECIPE: PAN-SEARED BOT NUTS', 480, 185);
            g.fillStyle = '#ffffff'; g.font = 'bold 22px "Courier New", monospace';
            g.fillText('1 LIVE ROBOT • 2 TBSP BUTTER • ZERO REMORSE', 480, 250);
          }
        },
        { dur: 3.7, bg: 'studio', sfx: null, shake: 0,
          caption: 'Next week’s guest judge has no questions. He should.',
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
        { dur: 8.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Welcome to the Spine Tingler. You must be this tall to ride.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff3858'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(180, 290, 600, 75); g.strokeRect(180, 290, 600, 75);
            for (let i = 0; i < 4; i++) A.drawBunny(g, 260 + i * 145, 275, 42, { style: 'native', color: ['#e6d4be','#ff9ad0','#98e0ff','#ffe878'][i], mood: 'happy' });
          }
        },
        { dur: 9.2, bg: 'default', sfx: null, shake: 0,
          caption: 'You must not be any taller.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(210, 120, 540, 170); g.strokeRect(210, 120, 540, 170);
            g.fillStyle = '#c8102e'; g.font = '42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('⚠ LOW STEEL BEAM ⚠', 480, 192);
            g.fillStyle = '#2a1230'; g.font = '800 28px Nunito, system-ui, sans-serif'; g.fillText('KEEP HEADS INSIDE CAR!', 480, 248);
          }
        },
        { dur: 6.7, bg: 'default', sfx: null, shake: 6,
          caption: 'Please keep your hands, arms and head inside the—',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 260, 58, { style: 'native', color: '#e6d4be', mood: 'happy' });
            // Approaching horizontal steel I-beam
            g.fillStyle = '#485262'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(0, 175, W, 38); g.strokeRect(0, 175, W, 38);
          }
        },
        { dur: 8.6, bg: 'default', sfx: 'cleaver', shake: 28, flash: '#ff2647',
          caption: '—never mind.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#485262'; g.fillRect(0, 175, W, 38);
            A.drawBloodSpray(g, 320, 210, t, 32, 200, 311);
            A.drawBloodSpray(g, 640, 210, t, 32, 200, 312);
            A.drawSfxBurst(g, 480, 130, 'STRIKE!!', '#ffe838', '#ff2647', 1.05);
          }
        },
        { dur: 8.1, bg: 'default', sfx: 'splat', shake: 8,
          caption: 'The ride goes on for another ninety seconds. So do they.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff3858'; g.strokeStyle = '#2a1230'; g.lineWidth = 4;
            g.fillRect(180, 290, 600, 75); g.strokeRect(180, 290, 600, 75);
            for (let i = 0; i < 4; i++) { const x = 262 + i * 145, up = Math.sin(t * 9 + i) * 8; g.fillStyle = ['#e6d4be', '#ff9ac8', '#8fd8ff', '#ffe27a'][i]; g.beginPath(); g.ellipse(x, 282, 30, 26, 0, Math.PI, A.TAU); g.fill(); g.stroke(); for (const s of [-1, 1]) { g.lineWidth = 9; g.beginPath(); g.moveTo(x + s * 24, 274); g.lineTo(x + s * 38, 226 + up * s); g.stroke(); g.lineWidth = 4; g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(x + s * 38, 222 + up * s, 10, 0, A.TAU); g.fill(); g.stroke(); } g.fillStyle = '#c8102e'; g.beginPath(); g.ellipse(x, 257, 15, 6, 0, 0, A.TAU); g.fill(); g.stroke(); }
            g.fillStyle = '#ff3858'; g.fillRect(180, 290, 600, 75); g.strokeRect(180, 290, 600, 75); for (let i = 0; i < 4; i++) A.drawBloodSpray(g, 260 + i * 145, 255, t % 1.1, 14, 110, 315 + i);
          }
        },
        { dur: 9.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Everybody blinked.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(220, 95, 520, 290); g.strokeRect(220, 95, 520, 290);
            A.drawBloodPool(g, 480, 235, 190, 80);
            g.fillStyle = '#ff2647'; g.fillRect(240, 318, 480, 52);
            g.fillStyle = '#ffe85c'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('BUY YOUR RIDE PHOTO — ONLY $24.99!', 480, 353, 440);
          }
        },
        { dur: 5.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Heads may be claimed at the exit. Please have your ticket ready.',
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
        { dur: 7.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Neo-Shinjuku, 1988. Stiffy bet it all on a horse. The horse was also in debt.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 640, 285, 148, 128, { style: 'ova', color: '#383048', led: '#ff1744', face: 'mad' });
            A.drawBunny(g, 290, 330, 48, { style: 'ova', color: '#e6d4be', mood: 'eek', crying: true });
            A.drawBalloon(g, 560, 115, 'You owe the syndicate 500,000 yen, lint-boy. You know the traditional apology.', 615, 210, 'comic');
          }
        },
        { dur: 10.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Tradition calls for a finger. Stiffy is a turnip. They improvise.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#5c3318'; g.fillRect(360, 330, 240, 55);
            A.drawBunny(g, 330, 305, 52, { style: 'ova', color: '#e6d4be', mood: 'eek' });
            A.drawBot(g, 700, 290, 138, 118, { style: 'ova', color: '#383048', led: '#ff1744', face: 'mad' });
            A.drawCleaver(g, 565, 235 + Math.sin(t * 5) * 5, 0.8, 0.3, false);
          }
        },
        { dur: 7, bg: 'default', sfx: 'slash', shake: 24, flash: '#ff1744',
          caption: 'The boss is allergic to something. Possibly turnips.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 360, 315, 54, { style: 'ova', color: '#e6d4be', mood: 'scream', bloody: true });
            A.drawSeveredArm(g, 620, 260, 0.8, 1.25);
            A.drawBloodSpray(g, 410, 300, t, 46, 240, 321);
            A.drawSfxBurst(g, 620, 145, 'OOPS!!', '#ffe85c', '#ff1744', 0.95);
          }
        },
        { dur: 8.2, bg: 'default', sfx: 'cleaver', shake: 26, flash: '#ffffff',
          caption: 'He tried to catch him. With the knife hand.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 325, 54, { style: 'ova', color: '#e6d4be', mood: 'scream', bloody: true, split: 0.45 });
            A.drawBloodSpray(g, 480, 285, t, 56, 280, 322);
            A.drawSeveredArm(g, 240, 230, -0.9, 1.25); A.drawSeveredArm(g, 720, 220, 0.9, 1.25);
          }
        },
        { dur: 8.3, bg: 'default', sfx: 'splat', shake: 12,
          caption: 'It was only supposed to be the tip.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 330, t, 64, 300, 323);
            A.drawBloodPool(g, 480, 376, 260, 30);
          }
        },
        { dur: 10.2, bg: 'default', sfx: null, shake: 0,
          caption: 'In thirty years of organized crime, he has never felt this bad.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 138, 114, { style: 'ova', color: '#383048', led: '#ffe85c', face: 'eek', damaged: true });
            A.drawBalloon(g, 480, 120, 'Jesus Christ man, I just wanted a fingertip! Keep the money!', 480, 220, 'comic');
          }
        },
        { dur: 3.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The syndicate considers the matter closed. And delicious.',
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
        { dur: 8.9, bg: 'default', sfx: null, shake: 0,
          caption: 'Whitechapel, 1888. A gentleman could find relief in any alley. Once.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4e2c18'; g.strokeStyle = '#1a110a'; g.lineWidth = 4;
            g.fillRect(360, 100, 440, 285); g.strokeRect(360, 100, 440, 285);
            g.fillStyle = '#1a110a'; g.beginPath(); g.arc(540, 270, 34, 0, A.TAU); g.fill();
            g.fillStyle = '#d4b464'; g.fillRect(420, 130, 260, 42); g.strokeRect(420, 130, 260, 42);
            g.fillStyle = '#1a110a'; g.font = 'italic bold 19px Georgia, serif'; g.textAlign = 'center'; g.fillText('YE OLDE GLORYE HOOLE', 550, 157);
          }
        },
        { dur: 9.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Sir Reginald Sweeper considered himself a patron of the arts.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 380, 315, 104, 84, { style: 'gothic', wig: true, face: 'idle' });
            g.fillStyle = '#4e2c18'; g.fillRect(540, 100, 300, 285);
            g.fillStyle = '#1a110a'; g.beginPath(); g.arc(570, 300, 28, 0, A.TAU); g.fill();
            A.drawBalloon(g, 330, 155, 'Tally-ho! Mind the brass polish, darling!', 380, 260, 'comic');
          }
        },
        { dur: 9, bg: 'default', sfx: null, shake: 0,
          caption: 'On the far side of the panel waited a tailor, of sorts.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 62, { style: 'gothic', hat: 'plague', suit: true });
            g.strokeStyle = '#e8e4dc'; g.lineWidth = 10;
            g.beginPath(); g.moveTo(390, 220); g.lineTo(590, 330); g.moveTo(390, 330); g.lineTo(590, 220); g.stroke();
          }
        },
        { dur: 8.3, bg: 'default', sfx: 'guillotine', shake: 26, flash: '#a80c1c',
          caption: 'It was over in a snip.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 360 + Math.sin(t * 42) * 10, 325, 104, 84, { style: 'gothic', wig: true, face: 'scream', damaged: true, armless: true });
            A.drawBloodSpray(g, 520, 295, t, 52, 250, 331);
            A.drawSfxBurst(g, 540, 155, 'GOOD HEAVENS!!', '#a80c1c', '#f2e4c4', 0.95);
          }
        },
        { dur: 8.4, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'His last words were “Rude. Terribly rude.” He had a point. He’d had one, anyway.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 220, 30);
            A.drawBot(g, 480, 338, 106, 78, { style: 'gothic', wig: true, face: 'dead', angle: -0.35, damaged: true, armless: true });
          }
        },
        { dur: 7.6, bg: 'default', sfx: null, shake: 0,
          caption: 'It hangs in the British Museum now. Well. It sits.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c101c'; g.strokeStyle = '#d4b464'; g.lineWidth = 8;
            g.fillRect(280, 115, 400, 235); g.strokeRect(280, 115, 400, 235);
            g.fillStyle = '#d4b464'; g.beginPath(); g.roundRect(435, 200, 90, 34, 15); g.fill();
            g.fillStyle = '#f2e4c4'; g.font = 'italic bold 18px Georgia, serif'; g.textAlign = 'center';
            g.fillText('EXHIBIT 1888-B: SIR REGINALD’S KNOB', 480, 315);
          }
        },
        { dur: 3.1, bg: 'default', sfx: null, shake: 0,
          caption: 'The line never got any shorter. The gentlemen did.',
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
        { dur: 9.8, bg: 'grave', sfx: 'siren', shake: 8,
          caption: '2:47 AM. He was dying. He was also hungry. Only one of those could be fixed.',
          draw(g, t, W, H, A) {
            // Taco Bell speaker box
            g.fillStyle = '#6c2488'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(640, 145, 175, 235); g.strokeRect(640, 145, 175, 235);
            g.fillStyle = '#ffe85c'; g.font = '22px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('TACO HELL', 728, 185);
            A.drawBot(g, 330, 326, 118, 86, { style: 'comic', color: '#6b849e', face: 'ouch', damaged: true, armless: true, bloodPool: 1.2 });
          }
        },
        { dur: 9.4, bg: 'grave', sfx: null, shake: 0,
          caption: 'The voice of God, if God made $7.25 an hour.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290, 66, { style: 'comic', color: '#c8b8a8', mood: 'smug' });
            A.drawBalloon(g, 480, 125, 'Bruh, heads up the freeze machine is busted again.', 480, 215, 'comic');
          }
        },
        { dur: 7.3, bg: 'grave', sfx: 'splat', shake: 10,
          caption: 'A man’s last meal says a lot about him.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 315, 140, 102, { style: 'comic', color: '#6b849e', face: 'sad', damaged: true, armless: true, bloodPool: 1.3 });
            A.drawBloodSpray(g, 520, 295, t, 22, 130, 341);
            A.drawBalloon(g, 480, 125, 'Please... I’m bleeding out... just give me one Crunchwrap Supreme and a large Baja Blast... no ice...', 480, 250, 'comic');
          }
        },
        { dur: 7.5, bg: 'grave', sfx: null, shake: 0,
          caption: 'His said $11.47.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 64, { style: 'comic', color: '#c8b8a8', mood: 'happy' });
            g.fillStyle = 'rgba(235,245,255,0.55)'; g.beginPath(); g.arc(570, 255, 42, 0, A.TAU); g.arc(620, 225, 36, 0, A.TAU); g.fill();
            A.drawBalloon(g, 430, 130, 'That’ll be $11.47. Pull up to the first window, bro.', 475, 225, 'comic');
          }
        },
        { dur: 7.6, bg: 'grave', sfx: 'flatline', shake: 0,
          caption: 'He made it almost to the window. The horn did the rest of the talking.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 336, 136, 96, { style: 'comic', color: '#4d5866', face: 'dead', angle: 0.25, damaged: true, armless: true, bloodPool: 1.5 });
            A.drawSfxBurst(g, 480, 155, 'HOOOOOONK!!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 9.4, bg: 'grave', sfx: null, shake: 0,
          caption: 'Management would like to remind you that this lane is for living customers.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 670, 260, 50, { style: 'comic', color: '#c8b8a8', mood: 'mad' });
            A.drawBot(g, 330, 342, 114, 82, { style: 'comic', color: '#4d5866', face: 'dead', damaged: true, armless: true, bloodPool: 1.5 });
            A.drawBalloon(g, 520, 125, 'BRO THERE’S A HONDA ODYSSEY BEHIND YOU! MOVE YOUR CORPSE!', 645, 215, 'comic');
          }
        },
        { dur: 8.7, bg: 'grave', sfx: null, shake: 0,
          caption: 'A raccoon took the car, the Baja Blast and the body, in that order of importance.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#38343c'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.beginPath(); g.ellipse(480 + t * 90, 320, 52, 36, 0, 0, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#40e8d0'; g.fillRect(510 + t * 90, 285, 22, 36);
          }
        },
        { dur: 3.4, bg: 'grave', sfx: null, shake: 0,
          caption: 'They gave him mild. He was a Diablo man.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe85c'; g.font = '42px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('LIVE MÁS. DIE HARDER.', 480, 250);
          }
        }
      ]
    }

,
    /* 35. THE CIRCUMCISION OF ROBO-RABBI (7 Panels | EC Comic | bot_ko) */
    {
      id: 'mac_35', title: 'The Bris of Baby Sweeper', style: 'native', music: 'mac_35', trigger: 'bot_ko',
      synopsis: 'A joyous laundry-room bris where nervous first-timer Rabbi Chode fires up a reciprocating saw to carve the brisket, slips, and hoses thirty relatives in beet horseradish and lox before he has gone anywhere near the baby. Grandma shrieks "Mazel Tov!"',
      panels: [
        { dur: 7.1, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Thirty relatives, forty bagels and one very small guest of honor.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 300);
            A.drawBot(g, 480, 255, 76, 58, { style: 'comic', color: '#84d8ff', propHat: true, face: 'idle' });
            A.drawBunny(g, 240, 325, 44, { style: 'comic', color: '#e6d4be', suit: true, mood: 'happy' });
            A.drawBunny(g, 720, 325, 44, { style: 'comic', color: '#f0b8d4', mood: 'happy' });
          }
        },
        { dur: 8.5, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Rabbi Chode was ordained online last Tuesday. The saw is for the brisket.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 36) * 7;
            A.drawBunny(g, 480 + j, 290, 62, { style: 'comic', color: '#9c8c80', suit: true, mood: 'smug' });
            A.drawBalloon(g, 480, 120, 'L’chaim! Somebody hand me the brisket saw!', 480, 220, 'comic');
          }
        },
        { dur: 9.6, bg: 'buffet', sfx: 'chainsaw', shake: 12,
          caption: 'Thirty relatives crossed whatever they had.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 305, 52, { style: 'comic', color: '#9c8c80', suit: true, mood: 'happy' });
            g.fillStyle = '#ff6a18'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(380, 285, 165, 32); g.strokeRect(380, 285, 165, 32);
            A.drawBot(g, 610, 325, 82, 62, { style: 'comic', color: '#84d8ff', propHat: true, face: 'eek' });
          }
        },
        { dur: 7.5, bg: 'buffet', sfx: 'cleaver', shake: 28, flash: '#c8102e',
          caption: 'The saw found the beet horseradish. All of it.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 305);
            A.drawBloodSpray(g, 480, 275, t, 56, 260, 351);
            A.drawSfxBurst(g, 480, 145, 'OY VEY!!', '#ffe838', '#c8102e', 1.05);
          }
        },
        { dur: 8.7, bg: 'buffet', sfx: 'splat', shake: 0,
          caption: 'Good news: he hadn’t started yet.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 62, { style: 'comic', color: '#9c8c80', suit: true, mood: 'eek', bloody: true });
            A.drawBloodPool(g, 480, 376, 240, 28);
          }
        },
        { dur: 7.2, bg: 'buffet', sfx: null, shake: 0,
          caption: 'Grandma Esther saw nothing, heard nothing and had a wonderful time.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'comic', color: '#e6d4be', hat: 'wig', mood: 'happy', bloody: true });
            A.drawBalloon(g, 480, 125, 'MAZEL TOV!! WHO WANTS WHITEFISH SALAD?!', 480, 225, 'comic');
          }
        },
        { dur: 7, bg: 'buffet', sfx: null, shake: 0,
          caption: 'The second try went fine. Ask the peas.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = '44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('MAZEL TOV!', 480, 250); }
        }
      ]
    },

    /* 36. NOIR STRIP CLUB MASSACRE (8 Panels | BTAS Noir | bunny_launch) */
    {
      id: 'mac_36', title: 'Midnight at the Velvet Lint', style: 'native', music: 'mac_36', trigger: 'bunny_launch',
      synopsis: 'BTAS strip-club noir: a rusted chrome dancer pole snaps mid-spin and skewers three horny robots at Pervert Row like a shish kebab while Detective Fluffer still tosses singles on the corpses.',
      panels: [
        { dur: 6.2, bg: 'city', sfx: null, shake: 0,
          caption: 'After midnight, register four is cash only.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff7d9c'; g.font = 'bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('THE VELVET LINT  •  ALL NUDE BUNNIES', 480, 220);
            g.fillStyle = '#f5e6d8'; g.font = 'italic 20px Georgia, serif'; g.fillText('2-Drink Minimum • No Flash Photography', 480, 265);
          }
        },
        { dur: 9.2, bg: 'office', sfx: null, shake: 0,
          caption: 'The regulars: a pepper, an onion and a cut of beef with a wife at home.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.fillRect(472, 40, 16, 350);
            A.drawBunny(g, 480 + Math.sin(t * 7) * 32, 230, 48, { style: 'btas', bikini: true, mood: 'smug' });
            for (const x of [260, 660, 770]) A.drawBot(g, x, 336, 86, 68, { style: 'btas', led: '#ff4a8a', face: 'idle' });
          }
        },
        { dur: 5.7, bg: 'office', sfx: 'crash', shake: 10,
          caption: 'The pole was installed by the lowest bidder.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.save(); g.translate(480, 220); g.rotate(0.28); g.fillRect(-10, -200, 20, 400); g.restore();
            A.drawSfxBurst(g, 480, 115, 'PING-SNAP!', '#c91224', '#ffe85c', 0.85);
          }
        },
        { dur: 8.4, bg: 'office', sfx: 'cleaver', shake: 28, flash: '#c91224',
          caption: 'Three regulars, one pole. They had never been closer.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.fillRect(140, 305, 680, 16);
            for (const x of [310, 490, 670]) {
              A.drawBot(g, x, 314, 96, 74, { style: 'btas', face: 'dead', damaged: true, armless: true });
              A.drawBloodSpray(g, x, 305, t, 20, 140, 360 + x);
            }
          }
        },
        { dur: 6.3, bg: 'office', sfx: 'splat', shake: 8,
          caption: 'Cleanup on aisle four.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 290, 34);
            A.drawSeveredArm(g, 330, 355, 0.4, 1.1); A.drawSeveredArm(g, 640, 350, -0.6, 1.1);
          }
        },
        { dur: 6.3, bg: 'office', sfx: null, shake: 0,
          caption: 'One customer stayed for the second set.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 280, 315, 56, { style: 'btas', hat: 'fedora', mood: 'idle' });
            for (let i = 0; i < 3; i++) {
              g.fillStyle = '#58a85c'; g.fillRect(460 + i * 75, 210 + A.clamp(t * 70, 0, 110), 46, 22);
            }
            A.drawBalloon(g, 360, 145, 'Best lap dance in Dust City. Worth every buck.', 295, 255, 'btas');
          }
        },
        { dur: 6.2, bg: 'office', sfx: null, shake: 0,
          caption: 'The bouncer showed all three of them out at once.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.fillRect(240 + t * 180, 310, 480, 16);
            A.drawBloodPool(g, 320, 376, 180, 22);
          }
        },
        { dur: 3.8, bg: 'city', sfx: null, shake: 0,
          caption: 'They do private parties now.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5e6d8'; g.font = 'italic bold 32px Georgia, serif'; g.textAlign = 'center'; g.fillText('NEXT UP ON THE MAIN STAGE...', 480, 250); }
        }
      ]
    },

    /* 37. BACHELORETTE PARTY BUS TRAGEDY (7 Panels | Native Dust-Up | block_break) */
    {
      id: 'mac_37', title: 'Bachelorette Party Bus', style: 'native', music: 'mac_37', trigger: 'block_break',
      synopsis: 'Hot-pink Dust-Up party bus blasting club music with inflatable dicks out the sunroof; bride-to-be Fluffer climbs through the roof hatch screaming "WOOO!" straight into a low Baltimore highway overpass.',
      panels: [
        { dur: 6, bg: 'default', sfx: null, shake: 0,
          caption: 'Fluffer gets married Saturday. That’s the plan, anyway.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff4aa8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.beginPath(); if (g.roundRect) g.roundRect(180, 210, 480, 145, 18); else g.rect(180, 210, 480, 145); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '26px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('BRIDE TRIBE!! HONK IF YOU’RE SINGLE!!', 420, 290);
            g.fillStyle = '#2a1230'; g.beginPath(); g.arc(275, 360, 28, 0, A.TAU); g.arc(565, 360, 28, 0, A.TAU); g.fill();
          }
        },
        { dur: 10.1, bg: 'default', sfx: null, shake: 0,
          caption: 'The bride is five foot one. The bus is nine foot six. Do the math.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff4aa8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(160, 295, 640, 100); g.strokeRect(160, 295, 640, 100);
            A.drawBunny(g, 480, 250, 56, { style: 'native', color: '#f4b4d8', hat: 'veil', mood: 'happy' });
            A.drawBalloon(g, 480, 110, 'WOOOOOO!! NASHVILLE HERE WE COME, BITCHES!!', 480, 190, 'comic');
          }
        },
        { dur: 6.7, bg: 'default', sfx: 'siren', shake: 8,
          caption: 'The bridge did the math.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c7480'; g.strokeStyle = '#2a1230'; g.lineWidth = 6;
            g.fillRect(0, 130, W, 85); g.strokeRect(0, 130, W, 85);
            g.fillStyle = '#ffe838'; g.fillRect(340, 148, 280, 50); g.strokeRect(340, 148, 280, 50);
            g.fillStyle = '#2a1230'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('LOW BRIDGE 10’ 2”', 480, 183);
          }
        },
        { dur: 8.8, bg: 'default', sfx: 'crash', shake: 30, flash: '#ff2647',
          caption: 'Something borrowed, something blue, something all over Exit 52.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#6c7480'; g.fillRect(0, 130, W, 85);
            g.fillStyle = '#ff4aa8'; g.fillRect(160, 240, 640, 130);
            A.drawBloodSpray(g, 480, 215, t, 58, 280, 371);
            A.drawSfxBurst(g, 480, 155, 'WOOO-SPLAT!', '#ffe838', '#ff2647', 1.05);
          }
        },
        { dur: 9.1, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'The bridesmaids noticed right away. Right after this round.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315 - Math.abs(Math.sin(t * 10)) * 16, 48, { style: 'native', color: '#ffe878', bikini: true, mood: 'happy' });
            A.drawBunny(g, 620, 315 - Math.abs(Math.cos(t * 10)) * 16, 48, { style: 'native', color: '#98e0ff', bikini: true, mood: 'happy' });
            A.drawBalloon(g, 480, 135, 'OMG WHERE DID FLUFFER GO?! MORE SHOTS!!', 340, 255, 'comic');
          }
        },
        { dur: 6.7, bg: 'default', sfx: null, shake: 0,
          caption: 'She did throw the bouquet, in a sense. A minivan caught it.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 270, 180, 95);
            g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(480, 260, 68, Math.PI, A.TAU); g.fill();
          }
        },
        { dur: 5.2, bg: 'default', sfx: null, shake: 0,
          caption: 'The deposit was non-refundable anyway.',
          draw(g, t, W, H, A) { g.fillStyle = '#ff4aa8'; g.font = '38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('WEDDING OFF — OPEN BAR STILL ON!', 480, 250); }
        }
      ]
    },

    /* 38. PUBLIC ACCESS EXORCISM (8 Panels | Grindhouse VHS | bot_ko) */
    {
      id: 'mac_38', title: 'Public Access Exorcism', style: 'native', music: 'mac_38', trigger: 'bot_ko',
      synopsis: '1987 grainy VHS religious broadcast: Televangelist Sweeper tries to cast a horny demon out of a bunny strapped to a foldout cot—whose head spins 360° and projectile-blasts holy blood straight through the cameraman.',
      panels: [
        { dur: 7.2, bg: 'studio', sfx: null, shake: 0,
          caption: 'Channel 66, 1987. Reverend Sweeper heals the sick, live, for a suggested donation.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 300, 118, 98, { style: 'vhs', color: '#f0a830', wig: true, face: 'mad' });
            g.fillStyle = '#ffffff'; g.fillRect(420, 315, 310, 55);
            A.drawBunny(g, 575, 290, 48, { style: 'vhs', color: '#78d858', mood: 'mad' });
          }
        },
        { dur: 8.1, bg: 'studio', sfx: null, shake: 0,
          caption: 'Tonight’s demon was booked through an agency.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 320, 305, 114, 94, { style: 'vhs', color: '#f0a830', wig: true, face: 'mad' });
            A.drawBunny(g, 580, 210 + Math.sin(t * 7) * 14, 52, { style: 'vhs', color: '#78d858', mood: 'scream' });
            A.drawBalloon(g, 580, 105, 'YOUR MOTHER SUCKS SOCKS IN THE LINT TRAP!!', 580, 165, 'comic');
          }
        },
        { dur: 8.7, bg: 'studio', sfx: 'chainsaw', shake: 12,
          caption: 'The full 360. That’s the premium package.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 260, 62, { style: 'vhs', color: '#78d858', angle: t * 14, mood: 'scream' });
            g.fillStyle = '#58e838';
            for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(480 + Math.cos(i) * (60 + t * 140), 260 + Math.sin(i) * (40 + t * 90), 14, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 9.4, bg: 'studio', sfx: 'shotgun', shake: 26, flash: '#ff1e56',
          caption: 'The demon left the bunny, as promised. Nobody had said where he’d go next.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 265, t, 56, 270, 381);
            A.drawSeveredArm(g, 240, 220, 0.9, 1.2); A.drawSeveredArm(g, 710, 230, -0.7, 1.2);
            A.drawSfxBurst(g, 480, 155, 'COMPELLED!!', '#ff1e56', '#f5ff4a', 1.0);
          }
        },
        { dur: 7.1, bg: 'studio', sfx: 'splat', shake: 8,
          caption: 'He’s working the phones now. Donations are up.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 270); g.rotate(0.5);
            A.drawBloodPool(g, 0, 75, 260, 45);
            A.drawBot(g, -110, 30, 108, 86, { style: 'vhs', color: '#f0a830', wig: true, face: 'eek', damaged: true });
            g.restore();
          }
        },
        { dur: 8.4, bg: 'studio', sfx: null, shake: 0,
          caption: 'Salvation is $29.95. Shipping and handling is where they get you.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 295, 126, 104, { style: 'vhs', color: '#f0a830', wig: true, face: 'idle', damaged: true });
            A.drawBalloon(g, 480, 125, 'VISA AND MASTERCARD ACCEPTED!! PRAISE THE LORD!!', 480, 235, 'comic');
          }
        },
        { dur: 5.1, bg: 'studio', sfx: null, shake: 0,
          caption: 'The cameraman has gone to a better place. Channel 4.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1024a8'; g.fillRect(0, 0, W, H);
            g.fillStyle = '#f5ff4a'; g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('PLEASE STAND BY — MOPPING STUDIO B', 480, 250);
          }
        },
        { dur: 6.6, bg: 'studio', sfx: null, shake: 0,
          caption: 'The next caller was very long distance.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffffff'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('1-800-PAY-PRAY', 480, 250); }
        }
      ]
    },

    /* 39. THE VICTORIAN IRON MAIDEN ORGY (7 Panels | Gothic | bunny_spent) */
    {
      id: 'mac_39', title: 'The Victorian Iron Maiden Orgy', style: 'gothic', music: 'mac_39', trigger: 'bunny_spent',
      synopsis: '1840s aristocratic dungeon sex club: Lord Wedgie insists on stepping inside the antique spiked Iron Maiden for "extra spice" before his safeword ("PINEAPPLE") gets muffled by the slamming iron door.',
      panels: [
        { dur: 8.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Mayfair, 1848. Lord Wedgie’s parties are by invitation, by candlelight, and never spoken of.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a3430'; g.strokeStyle = '#1a110a'; g.lineWidth = 5;
            g.beginPath(); g.roundRect(410, 90, 140, 285, [60, 60, 10, 10]); g.fill(); g.stroke();
            A.drawBot(g, 280, 315, 98, 78, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBunny(g, 680, 315, 50, { style: 'gothic', hat: 'wig', bikini: true, mood: 'smug' });
          }
        },
        { dur: 8.9, bg: 'default', sfx: null, shake: 0,
          caption: 'The safe word was “pineapple.” He chose it himself. He was very proud.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#3a3430'; g.fillRect(410, 90, 140, 285);
            A.drawBot(g, 480, 255, 102, 80, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBalloon(g, 480, 105, 'A little tighter, Lady Cougar! Wait—not THAT tight—', 480, 200, 'comic');
          }
        },
        { dur: 8, bg: 'default', sfx: 'crash', shake: 20,
          caption: 'Lady Cougar had laced her own corset. It showed.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#26201c'; g.strokeStyle = '#1a110a'; g.lineWidth = 6;
            g.beginPath(); g.roundRect(405, 85, 150, 290, [65, 65, 10, 10]); g.fill(); g.stroke();
            A.drawSfxBurst(g, 660, 165, 'KLANG!!', '#a80c1c', '#f2e4c4', 0.95);
          }
        },
        { dur: 10.6, bg: 'default', sfx: 'splat', shake: 26, flash: '#a80c1c',
          caption: 'From inside came a word. It may have been “pineapple.” It may have been “kumquat.”',
          draw(g, t, W, H, A) {
            g.fillStyle = '#26201c'; g.beginPath(); g.roundRect(405, 85, 150, 290, [65, 65, 10, 10]); g.fill();
            A.drawBloodSpray(g, 480, 230, t, 52, 240, 391);
            A.drawBloodPool(g, 480, 378, 220, 30);
          }
        },
        { dur: 7.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Nobody wished to be the first to ask.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#26201c'; g.fillRect(410, 100, 140, 275);
            A.drawBloodPool(g, 480, 376, 260, 36);
            A.drawBunny(g, 250, 310, 48, { style: 'gothic', hat: 'wig', mood: 'eek' });
            A.drawBunny(g, 710, 310, 48, { style: 'gothic', hat: 'wig', mood: 'eek' });
          }
        },
        { dur: 7.9, bg: 'default', sfx: null, shake: 0,
          caption: 'The butler is a mop. He took it personally.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'gothic', hat: 'wig', bikini: true, mood: 'smug', bloody: true });
            A.drawBalloon(g, 480, 125, 'Well, at least he came before he went. Butler, fetch the mop!', 480, 225, 'comic');
          }
        },
        { dur: 4.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Henceforth the word is to be submitted in writing.',
          draw(g, t, W, H, A) { g.fillStyle = '#a80c1c'; g.font = 'italic bold 40px Georgia, serif'; g.textAlign = 'center'; g.fillText('“PINEAPPLE.”', 480, 250); }
        }
      ]
    },

    /* 40. AKIRA BIKE SLIDE TO HELL (7 Panels | 80s Anime OVA | bunny_launch) */
    {
      id: 'mac_40', title: 'Akira Bike Slide to Hell', style: 'ova', music: 'mac_40', trigger: 'bunny_launch',
      synopsis: 'Shocker attempts the iconic 1988 Akira motorcycle power-slide across Neo-Dust-City, hits a single stray Lego brick, tumbles 400 yards turning into a meat crayon, and detonates in a psychic pink shockwave.',
      panels: [
        { dur: 7.2, bg: 'default', sfx: 'chainsaw', shake: 12,
          caption: 'Neo-Dust City, 2019. Shocker has a bike, a grudge and no helmet.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff1744'; g.strokeStyle = '#ffffff'; g.lineWidth = 4;
            g.beginPath(); g.roundRect(300, 260, 290, 95, 32); g.fill(); g.stroke();
            A.drawBunny(g, 445, 250, 48, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'mad' });
          }
        },
        { dur: 5, bg: 'default', sfx: 'chainsaw', shake: 0,
          caption: 'Every anime has the slide. This one was the entire animation budget.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(480, 300); g.rotate(-0.22);
            g.fillStyle = '#ff1744'; g.fillRect(-150, -35, 300, 75);
            A.drawBunny(g, -20, -48, 46, { style: 'ova', color: '#ffe84d', hat: 'headband', mood: 'smug' });
            g.restore();
            g.fillStyle = '#ffe85c';
            for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(280 + i * 28, 345 - Math.abs(Math.sin(t * 20 + i)) * 60, 6, 0, A.TAU); g.fill(); }
          }
        },
        { dur: 7.2, bg: 'default', sfx: null, shake: 0,
          caption: 'The road had been closed for a reason. The reason was two by four.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.strokeStyle = '#0b0514'; g.lineWidth = 5;
            g.fillRect(390, 250, 180, 95); g.strokeRect(390, 250, 180, 95);
            for (const x of [420, 465, 510, 545]) { g.fillRect(x - 14, 226, 28, 24); g.strokeRect(x - 14, 226, 28, 24); }
            A.drawSfxBurst(g, 480, 130, 'LEGO!!', '#ff1744', '#ffffff', 0.9);
          }
        },
        { dur: 9.7, bg: 'default', sfx: 'splat', shake: 28, flash: '#ff1744',
          caption: 'Four hundred yards, face first. He kept the grin.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#c8102e'; g.fillRect(40, 330, A.clamp(t * 420, 100, 880), 42);
            A.drawBunny(g, A.clamp(120 + t * 380, 120, 840), 325, 44, { style: 'ova', color: '#ffe84d', angle: t * 24, dead: true, bloody: true });
            A.drawBloodSpray(g, 480, 320, t, 48, 240, 401);
          }
        },
        { dur: 8.9, bg: 'default', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'The bike found a fuel tanker. The tanker found the rest of the district.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2a8a'; g.beginPath(); g.arc(480, 340, 90 + t * 220, Math.PI, A.TAU); g.fill();
            g.fillStyle = '#ffffff'; g.beginPath(); g.arc(480, 340, 50 + t * 140, Math.PI, A.TAU); g.fill();
          }
        },
        { dur: 5.6, bg: 'default', sfx: null, shake: 0,
          caption: 'The brick is fine.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 250, 28);
            g.fillStyle = '#ffe838'; g.strokeStyle = '#0b0514'; g.lineWidth = 4;
            g.fillRect(435, 325, 90, 48); g.strokeRect(435, 325, 90, 48);
          }
        },
        { dur: 3.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Wear a helmet.',
          draw(g, t, W, H, A) { g.fillStyle = '#ff1744'; g.font = 'italic 44px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('KANEDAAAA!!', 480, 250); }
        }
      ]
    },

    /* 41. THE PORTA-POTTY TIP-OVER (7 Panels | Native Dust-Up | block_break) */
    {
      id: 'mac_41', title: 'The Porta-Potty Tip-Over', style: 'native', music: 'mac_41', trigger: 'block_break',
      synopsis: 'Music festival porta-potty in Brown Tide: a sweating constipated robot sits inside until a rogue forklift spears it, flips it upside-down, and unleashes a pressurized geyser of blue sanitizer, blood, and floating corn.',
      panels: [
        { dur: 7.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Day three. 114 degrees. Forty thousand people. Eleven toilets.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2888d8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(380, 110, 200, 270); g.strokeRect(380, 110, 200, 270);
            g.fillStyle = '#ffffff'; g.fillRect(374, 92, 212, 26); g.strokeRect(374, 92, 212, 26);
            g.fillStyle = '#ff2647'; g.fillRect(435, 195, 90, 26);
            g.fillStyle = '#ffffff'; g.font = '800 14px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('OCCUPIED', 480, 213);
          }
        },
        { dur: 9, bg: 'default', sfx: 'fart', shake: 8,
          caption: 'The festival burrito is a three-day pass of its own.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 26) * 5;
            A.drawBot(g, 480 + j, 305, 134, 108, { style: 'native', color: '#42b8e0', face: 'ouch' });
            A.drawBalloon(g, 480, 120, 'HRNNNNGH!! GOD, IF YOU GET ME THROUGH THIS I’LL GO TO CHURCH!!', 480, 235, 'comic');
          }
        },
        { dur: 8.6, bg: 'default', sfx: 'crash', shake: 20,
          caption: 'The forklift guy was also on a three-day pass.',
          draw(g, t, W, H, A) {
            g.save(); g.translate(520, 260); g.rotate(0.55);
            g.fillStyle = '#2888d8'; g.strokeStyle = '#2a1230'; g.lineWidth = 5;
            g.fillRect(-100, -135, 200, 270); g.strokeRect(-100, -135, 200, 270);
            g.restore();
            A.drawSfxBurst(g, 270, 165, 'TIP-OVER!!', '#ffe838', '#ff2647', 0.95);
          }
        },
        { dur: 10.1, bg: 'default', sfx: 'splat', shake: 26, flash: '#6e4520',
          caption: 'It’s corn. Let’s all agree it’s corn.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#2888d8'; g.fillRect(280, 250, 280, 130);
            A.drawBloodSpray(g, 560, 310, t, 36, 220, 411);
            // Blue chemical + brown muck splash
            g.fillStyle = '#18b4ff';
            for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(460 + i * 26, 290 - Math.abs(Math.sin(t * 7 + i)) * 130, 14, 0, A.TAU); g.fill(); }
            g.fillStyle = '#7a4a1e'; g.beginPath(); g.ellipse(620, 372, 220, 32, 0, 0, A.TAU); g.fill();
          }
        },
        { dur: 9.1, bg: 'default', sfx: null, shake: 0,
          caption: 'He went in a festivalgoer. He came out a headliner.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18a4e8'; g.beginPath(); g.ellipse(480, 372, 260, 34, 0, 0, A.TAU); g.fill();
            A.drawBot(g, 480, 322, 118, 90, { style: 'native', color: '#2478b8', face: 'sad', damaged: true, armless: true });
            A.drawBalloon(g, 480, 140, 'It got in my mouth... IT GOT IN MY CHARGING PORT...', 480, 260, 'comic');
          }
        },
        { dur: 6.9, bg: 'default', sfx: null, shake: 0,
          caption: 'Two influencers called it the most authentic thing all weekend.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 315, 48, { style: 'native', color: '#ff9ad0', bikini: true, mood: 'happy' });
            A.drawBunny(g, 630, 315, 48, { style: 'native', color: '#ffe878', bikini: true, mood: 'happy' });
            A.drawBot(g, 480, 336, 98, 74, { style: 'native', color: '#2478b8', face: 'dead', damaged: true });
          }
        },
        { dur: 4.1, bg: 'default', sfx: null, shake: 0,
          caption: 'The VIP wristband was $900. It’s the only clean part of him.',
          draw(g, t, W, H, A) { g.fillStyle = '#18b4ff'; g.font = '40px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('NEEDS MORE HAND SANITIZER', 480, 250); }
        }
      ]
    },

    /* 42. MAFIA CEMENT SHOES AT FLOATER HARBOR (8 Panels | BTAS Noir | boss_hit) */
    {
      id: 'mac_42', title: 'Cement Shoes at Floater Harbor', style: 'native', music: 'mac_42', trigger: 'boss_hit',
      synopsis: 'Midnight BTAS mafia pier: Don Erection pours concrete around a snitching bunny’s feet—forgets his own power cord is tangled in the same bucket—and gets dragged screaming into the brown harbor right beside him.',
      panels: [
        { dur: 6.9, bg: 'city', sfx: null, shake: 0,
          caption: 'Floater Harbor, 3 AM. The cement is still wet. That’s the whole problem.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1c1412'; g.fillRect(0, 320, 620, 65);
            A.drawBot(g, 300, 265, 134, 114, { style: 'btas', led: '#ffe85c', face: 'mad' });
            A.drawBunny(g, 520, 285, 44, { style: 'btas', mood: 'eek', crying: true });
            g.fillStyle = '#6c7480'; g.fillRect(485, 315, 70, 52);
          }
        },
        { dur: 8.7, bg: 'city', sfx: null, shake: 0,
          caption: 'Don Erection does his own wet work. He does not do his own cord management.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 360, 275, 148, 124, { style: 'btas', led: '#ff2647', face: 'mad' });
            A.drawBalloon(g, 480, 115, 'Nothing personal, kid. Just business. Say hi to Hoffa.', 370, 200, 'btas');
          }
        },
        { dur: 7.4, bg: 'city', sfx: null, shake: 0,
          caption: 'The boys gave it a good shove. Nobody checked what else was plugged in.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#1c1412'; g.fillRect(0, 320, 520, 65);
            A.drawBunny(g, 585, 290, 44, { style: 'btas', mood: 'scream' });
            // Power cord knotted right into the bucket!
            g.strokeStyle = '#ff2647'; g.lineWidth = 6;
            g.beginPath(); g.moveTo(310, 295); g.quadraticCurveTo(460, 345, 585, 340); g.stroke();
            A.drawBot(g, 300, 265, 128, 108, { style: 'btas', led: '#ffe85c', face: 'eek' });
          }
        },
        { dur: 7.1, bg: 'city', sfx: 'scream', shake: 16,
          caption: 'Twelve feet of cord. He’d paid extra for the long one.',
          draw(g, t, W, H, A) {
            const x = A.lerp(310, 620, A.ease(A.clamp(t * 1.4, 0, 1)));
            A.drawBot(g, x, 265 + t * 50, 128, 108, { style: 'btas', face: 'scream', angle: t * 5 });
            A.drawBalloon(g, 480, 120, 'WAIT—MY CORD!! OH MOTHERFUUUUCK!!', x, 220, 'btas');
          }
        },
        { dur: 8.9, bg: 'city', sfx: 'crash', shake: 26, flash: '#6e4520',
          caption: 'Never use an appliance near water. It’s right there on the tag.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4e3218'; g.fillRect(0, 270, W, 170);
            g.strokeStyle = '#6ef5ff'; g.lineWidth = 5;
            for (let i = 0; i < 8; i++) {
              g.beginPath(); g.moveTo(320 + i * 45, 270); g.lineTo(340 + i * 45, 175 + Math.sin(t * 30 + i) * 35); g.stroke();
            }
            A.drawBloodSpray(g, 480, 285, t, 42, 230, 421);
          }
        },
        { dur: 7.1, bg: 'city', sfx: 'splat', shake: 0,
          caption: 'The catfish came up pre-fried.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#4e3218'; g.fillRect(0, 290, W, 150);
            A.drawBloodPool(g, 480, 325, 240, 28);
            A.drawSeveredArm(g, 350, 315 + Math.sin(t * 5) * 6, 0.3, 1.1);
            A.drawSeveredArm(g, 610, 320 + Math.cos(t * 5) * 6, -0.4, 1.1);
          }
        },
        { dur: 6.6, bg: 'city', sfx: null, shake: 0,
          caption: 'The family held an election. It took four seconds.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 360, 315, 96, 78, { style: 'btas', led: '#5cf2ff', face: 'idle' });
            A.drawBot(g, 580, 315, 96, 78, { style: 'btas', led: '#5cf2ff', face: 'idle' });
            A.drawBalloon(g, 480, 145, 'Grab the cannoli, let’s get the hell outta here.', 370, 260, 'btas');
          }
        },
        { dur: 2.9, bg: 'city', sfx: null, shake: 0,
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
        { dur: 5.6, bg: 'morgue', sfx: null, shake: 0,
          caption: 'She had a toothache and no insurance. In this country, that’s a horror movie.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#78a8c0'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(300, 295, 360, 65); g.strokeRect(300, 295, 360, 65);
            A.drawBunny(g, 480, 265, 48, { style: 'comic', color: '#e6d4be', mood: 'eek' });
          }
        },
        { dur: 8, bg: 'morgue', sfx: null, shake: 0,
          caption: 'Dr. Stiffy found a little plaque. He takes plaque personally.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 320, 295, 56, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'smug' });
            A.drawBunny(g, 600, 305, 50, { style: 'comic', color: '#e6d4be', mood: 'eek' });
            A.drawBalloon(g, 350, 140, 'You’re just gonna feel a tiny pinch—and massive arterial loss.', 330, 235, 'comic');
          }
        },
        { dur: 7.2, bg: 'morgue', sfx: 'chainsaw', shake: 14,
          caption: 'The drill was in the shop. This was in the truck.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 350, 300, 56, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'happy' });
            g.fillStyle = '#18a8b8'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(410, 265, 130, 52); g.strokeRect(410, 265, 130, 52);
            g.fillStyle = '#d4dce6'; g.beginPath(); g.arc(575, 290, 54, 0, A.TAU); g.fill(); g.stroke();
            A.drawSfxBurst(g, 620, 145, 'VROOOOM!!', '#ffe838', '#c8102e', 0.9);
          }
        },
        { dur: 7.9, bg: 'morgue', sfx: 'cleaver', shake: 28, flash: '#c8102e',
          caption: 'The fish had the best seats in the house. Then the worst.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 280, t, 58, 270, 431);
            A.drawBunny(g, 480, 320, 50, { style: 'comic', color: '#e6d4be', dead: true, split: 0.75 });
            A.drawSfxBurst(g, 290, 150, 'ZRRRR-GUSH!', '#ffe838', '#c8102e', 1.0);
          }
        },
        { dur: 7.2, bg: 'morgue', sfx: null, shake: 0,
          caption: 'He says that to everyone.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295, 64, { style: 'comic', color: '#a8d0b8', suit: true, mood: 'smug', bloody: true });
            A.drawBloodPool(g, 480, 376, 250, 30);
            A.drawBalloon(g, 480, 120, 'Tsk, tsk. Your gums are only bleeding because you don’t floss enough.', 480, 225, 'comic');
          }
        },
        { dur: 6, bg: 'morgue', sfx: null, shake: 0,
          caption: 'She gets a free toothbrush. She does not get a discount.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffffff'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(300, 115, 360, 240); g.strokeRect(300, 115, 360, 240);
            g.fillStyle = '#c8102e'; g.font = '38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('BALANCE DUE: $4,800', 480, 225, 320);
            g.fillStyle = '#140c10'; g.font = '800 18px Nunito, system-ui, sans-serif'; g.fillText('(OUT OF NETWORK)', 480, 270);
          }
        },
        { dur: 3.3, bg: 'morgue', sfx: null, shake: 0,
          caption: 'See you in six months. He’s booked solid.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = '40px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('SPIT AND RINSE!', 480, 250); }
        }
      ]
    },

    /* 44. 1989 AEROBICS VIDEO BLOODBATH (7 Panels | Grindhouse VHS | bunny_launch) */
    {
      id: 'mac_44', title: '1989 Aerobics Bloodbath', style: 'native', music: 'mac_44', trigger: 'bunny_launch',
      synopsis: 'Neon-spandex 1989 VHS workout tape hosted by Cougar: mid-aerobics ("FEEL THE BURN, LADIES!"), an overloaded barbell rack crashes through the ceiling turning the front row into neon guacamole while she never breaks rhythm.',
      panels: [
        { dur: 6.6, bg: 'beach', sfx: null, shake: 0,
          caption: 'Sweatin’ with Cougar, 1989. Leg warmers, big hair, zero building inspections.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 290 - Math.abs(Math.sin(t * 10)) * 22, 56, { style: 'vhs', color: '#ff7ad8', bikini: true, hat: 'headband', mood: 'happy' });
            A.drawBot(g, 250, 320 - Math.abs(Math.sin(t * 10)) * 16, 86, 70, { style: 'vhs', color: '#4fd0e0', face: 'idle' });
            A.drawBot(g, 710, 320 - Math.abs(Math.sin(t * 10)) * 16, 86, 70, { style: 'vhs', color: '#ffe84d', face: 'idle' });
          }
        },
        { dur: 7.1, bg: 'beach', sfx: null, shake: 0,
          caption: 'Cougar believes in the burn. The burn believes in her.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 285 - Math.abs(Math.sin(t * 12)) * 24, 68, { style: 'vhs', color: '#ff7ad8', bikini: true, hat: 'headband', mood: 'happy' });
            A.drawBalloon(g, 480, 115, 'NO PAIN, NO GAIN!! KEEP THOSE GLUTES CLENCHED!!', 480, 200, 'comic');
          }
        },
        { dur: 7, bg: 'beach', sfx: 'crash', shake: 12,
          caption: 'Upstairs, leg day was going very well. Too well.',
          draw(g, t, W, H, A) {
            const y = A.lerp(40, 230, A.ease(A.clamp(t * 1.6, 0, 1)));
            g.fillStyle = '#22202a'; g.strokeStyle = '#ff1e56'; g.lineWidth = 4;
            g.fillRect(190, y, 580, 22);
            g.beginPath(); g.arc(240, y + 11, 52, 0, A.TAU); g.arc(720, y + 11, 52, 0, A.TAU); g.fill(); g.stroke();
          }
        },
        { dur: 8.2, bg: 'beach', sfx: 'splat', shake: 28, flash: '#ff1e56',
          caption: 'The front row hit their target weight. All of it. At once.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#22202a'; g.fillRect(190, 290, 580, 26);
            A.drawBloodSpray(g, 320, 310, t, 34, 210, 441);
            A.drawBloodSpray(g, 640, 310, t, 34, 210, 442);
            A.drawBloodPool(g, 480, 376, 290, 32);
            A.drawSfxBurst(g, 480, 150, 'FEEL THE CRUSH!', '#f5ff4a', '#ff1e56', 1.0);
          }
        },
        { dur: 9, bg: 'beach', sfx: null, shake: 0,
          caption: 'A professional never breaks the count.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 295 - Math.abs(Math.sin(t * 12)) * 22, 62, { style: 'vhs', color: '#ff7ad8', bikini: true, hat: 'headband', mood: 'happy', bloody: true });
            A.drawSeveredArm(g, 240, 350, 0.4, 1.1); A.drawSeveredArm(g, 710, 345, -0.5, 1.1);
            A.drawBalloon(g, 480, 120, 'THAT’S 800 CALORIES BURNED ALREADY, GIRLS!!', 480, 220, 'comic');
          }
        },
        { dur: 7.4, bg: 'beach', sfx: null, shake: 0,
          caption: 'Also available on Betamax.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2e93'; g.font = '34px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('ORDER VOL. 2: ABS OF AUTOPSY', 480, 235);
          }
        },
        { dur: 3, bg: 'beach', sfx: null, shake: 0,
          caption: 'Class is Tuesdays and Thursdays. There’s room in the front.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5ff4a'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('PLAY ▶ RESUME WORKOUT', 480, 250); }
        }
      ]
    },

    /* 45. THE ARISTOCRAT'S SYPHILIS BANQUET (7 Panels | Gothic | bot_ko) */
    {
      id: 'mac_45', title: 'The Aristocrat’s Banquet', style: 'native', music: 'mac_45', trigger: 'bot_ko',
      synopsis: '1780s candlelit Versailles banquet: Duke Nutsack boasts about his glorious night at the brothel right before his nose, jaw, and both arms detach gracefully into the French onion soup while guests keep eating politely.',
      panels: [
        { dur: 9.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Dust City Community Theater presents: Versailles. The wigs are cotton balls. The budget was forty dollars.',
          draw(g, t, W, H, A) {
            A.drawBuffetTable(g, 480, 310);
            A.drawBot(g, 480, 260, 108, 86, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBunny(g, 240, 290, 44, { style: 'gothic', hat: 'wig', suit: true });
            A.drawBunny(g, 720, 290, 44, { style: 'gothic', hat: 'wig', suit: true });
          }
        },
        { dur: 9.1, bg: 'default', sfx: null, shake: 0,
          caption: 'The Duke has spent three nights at Madame Fifi’s and has never felt better.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 275, 132, 106, { style: 'gothic', wig: true, face: 'idle' });
            A.drawBalloon(g, 480, 115, 'A toast to raw, unprotected aristocratic passion!', 480, 200, 'comic');
          }
        },
        { dur: 8.2, bg: 'default', sfx: 'splat', shake: 12,
          caption: 'Tonight the part of syphilis is played by fishing line.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 280, 128, 102, { style: 'gothic', wig: true, face: 'eek', damaged: true });
            A.drawBloodSpray(g, 480, 310, t, 28, 140, 451);
          }
        },
        { dur: 8.6, bg: 'default', sfx: 'cleaver', shake: 18, flash: '#a80c1c',
          caption: 'The blood is ribbon. The commitment is real.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 285, 126, 98, { style: 'gothic', wig: true, face: 'ouch', damaged: true, armless: true, bloodPool: 1.2 });
            A.drawSeveredArm(g, 295, 345, 0.3, 1.1); A.drawSeveredArm(g, 665, 345, -0.3, 1.1);
            A.drawBloodSpray(g, 480, 290, t, 46, 220, 452);
          }
        },
        { dur: 9.4, bg: 'default', sfx: null, shake: 0,
          caption: 'A true aristocrat never notices a face in the soup.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 300, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'smug' });
            A.drawBunny(g, 630, 300, 50, { style: 'gothic', hat: 'wig', suit: true, mood: 'happy' });
            A.drawBalloon(g, 480, 130, 'Mmm, delightfully robust broth tonight! Pass the Gruyère!', 350, 240, 'comic');
          }
        },
        { dur: 6.7, bg: 'default', sfx: null, shake: 0,
          caption: 'The Duke dies in the turnips. He rehearsed that for six weeks.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 368, 230, 32);
            A.drawBot(g, 480, 338, 114, 78, { style: 'gothic', wig: true, face: 'dead', angle: 0.3, damaged: true, armless: true });
          }
        },
        { dur: 3.7, bg: 'default', sfx: null, shake: 0,
          caption: 'Two more shows this weekend. Bring the kids.',
          draw(g, t, W, H, A) { g.fillStyle = '#a80c1c'; g.font = 'italic bold 38px Georgia, serif'; g.textAlign = 'center'; g.fillText('“DESSERT IS SERVED.”', 480, 250); }
        }
      ]
    },

    /* 46. KAIJU PROCTOLOGY EXAM (7 Panels | 80s Anime OVA | boss_hit) */
    {
      id: 'mac_46', title: 'Kaiju Proctology Exam', style: 'ova', music: 'mac_46', trigger: 'boss_hit',
      synopsis: 'A 300-foot Kaiju Boss Robot drops its armor trousers over Tokyo; tiny bunny proctologist Dr. Blowie pilots a jet-powered speculum straight inside, accidentally hits the self-destruct prostate switch, and rockets out in a nuclear brown-and-red blast.',
      panels: [
        { dur: 9.4, bg: 'dusk', sfx: 'siren', shake: 14,
          caption: 'Tokyo. A giant has come ashore. He is over forty, and he is overdue.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 240, 290, 240, { style: 'ova', color: '#4a566e', led: '#ff1744', face: 'mad' });
            A.drawSfxBurst(g, 740, 125, 'KAIJU ASS!!', '#ff1744', '#ffe85c', 0.9);
          }
        },
        { dur: 9.1, bg: 'dusk', sfx: null, shake: 0,
          caption: 'Japan has exactly one proctologist with a pilot’s license.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 330, 300, 54, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'mad' });
            g.fillStyle = '#d4dce6'; g.beginPath(); g.moveTo(420, 285); g.lineTo(680, 260); g.lineTo(680, 315); g.closePath(); g.fill();
            A.drawBalloon(g, 440, 125, 'TELL MY WIFE I’M GOING IN DRY—WAIT, NO, FULL LUBE!', 345, 235, 'comic');
          }
        },
        { dur: 8.4, bg: 'cockpit', sfx: 'chainsaw', shake: 18,
          caption: 'Mach 3. In his field, that counts as bedside manner.',
          draw(g, t, W, H, A) {
            g.strokeStyle = '#ff1744'; g.lineWidth = 8;
            for (let r = 60; r <= 280; r += 55) { g.beginPath(); g.arc(480, 250, r + (t * 90) % 55, 0, A.TAU); g.stroke(); }
            g.fillStyle = '#ffe85c'; g.font = '32px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('DEPTH: 140 METERS // MAXIMUM CLENCH!', 480, 260);
          }
        },
        { dur: 8.4, bg: 'cockpit', sfx: null, shake: 8,
          caption: 'Medical school covers many things. Not this button.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff1744'; g.strokeStyle = '#ffffff'; g.lineWidth = 6;
            g.beginPath(); g.arc(480, 240, 95, 0, A.TAU); g.fill(); g.stroke();
            g.fillStyle = '#ffffff'; g.font = '28px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('DO NOT BOOP', 480, 248);
          }
        },
        { dur: 9.7, bg: 'dusk', sfx: 'shotgun', shake: 30, flash: '#ffffff',
          caption: 'He booped.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff2a48'; g.beginPath(); g.arc(480, 280, 175, 0, A.TAU); g.fill();
            g.fillStyle = '#7a4a1e'; g.beginPath(); g.arc(480, 295, 118, 0, A.TAU); g.fill();
            A.drawBloodSpray(g, 480, 260, t, 56, 280, 461);
            A.drawSfxBurst(g, 480, 155, 'PROSTATE CLEAR!!', '#ffe85c', '#ff1744', 1.05);
          }
        },
        { dur: 6.6, bg: 'dusk', sfx: null, shake: 0,
          caption: 'A grateful city wept. Then it opened its umbrellas.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 300, 62, { style: 'ova', color: '#e8d8c8', hat: 'headband', mood: 'smug', bloody: true });
          }
        },
        { dur: 3.8, bg: 'dusk', sfx: null, shake: 0,
          caption: 'No polyps. See you in five years.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = 'italic 38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('TOKYO SAVED (MOSTLY)', 480, 250); }
        }
      ]
    },

    /* 47. THE HOT TUB TIME-SHARE PITCH (7 Panels | EC Comic | block_break) */
    {
      id: 'mac_47', title: 'The Hot Tub Time-Share Pitch', style: 'comic', music: 'mac_47', trigger: 'block_break',
      synopsis: 'Sleazy salesman Promo-Bot traps three naked bunnies in a steaming Jacuzzi for a 4-hour Boca Raton time-share presentation—until a chrome toaster slips off the bar cart and boils all four into lobster-red lint chowder.',
      panels: [
        { dur: 8.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Hour four of the free breakfast. The breakfast has not come up. Neither has the key.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#48c8f0'; g.strokeStyle = '#140c10'; g.lineWidth = 5;
            g.fillRect(190, 275, 580, 110); g.strokeRect(190, 275, 580, 110);
            for (const x of [300, 430, 560]) A.drawBunny(g, x, 270, 42, { style: 'comic', color: '#f4b4d8', mood: 'sad' });
            A.drawBot(g, 710, 260, 108, 92, { style: 'comic', color: '#f0a830', face: 'idle' });
          }
        },
        { dur: 9.1, bg: 'default', sfx: null, shake: 0,
          caption: 'It’s not a timeshare. It’s a vacation ownership opportunity. It’s a timeshare.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 480, 290, 134, 108, { style: 'comic', color: '#f0a830', face: 'idle' });
            A.drawBalloon(g, 480, 120, 'You’re basically LOSING money if you don’t sign in blood!', 480, 225, 'comic');
          }
        },
        { dur: 8.7, bg: 'default', sfx: null, shake: 6,
          caption: 'At last: the continental breakfast.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#d4dce6'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
            g.fillRect(410, 195 + A.clamp(t * 95, 0, 95), 140, 88); g.strokeRect(410, 195 + A.clamp(t * 95, 0, 95), 140, 88);
            g.fillStyle = '#48c8f0'; g.fillRect(160, 315, 640, 80);
          }
        },
        { dur: 8.8, bg: 'default', sfx: 'chainsaw', shake: 28, flash: '#6ef5ff',
          caption: 'Served hot.',
          draw(g, t, W, H, A) {
            const fl = Math.floor(t * 18) % 2;
            g.fillStyle = fl ? '#ffffff' : '#c8102e'; g.fillRect(190, 275, 580, 110);
            for (const x of [300, 440, 580]) A.drawBunny(g, x, 270, 42, { style: 'comic', color: fl ? '#ffffff' : '#ff3838', mood: 'scream' });
            A.drawSfxBurst(g, 480, 145, '220 VOLTS!!', '#6ef5ff', '#c8102e', 1.05);
          }
        },
        { dur: 8.8, bg: 'default', sfx: 'splat', shake: 0,
          caption: 'The toast came out perfect.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#a80c1c'; g.fillRect(190, 275, 580, 110);
            g.fillStyle = '#c88844'; g.strokeStyle = '#140c10'; g.lineWidth = 3;
            g.fillRect(430, 195, 42, 48); g.strokeRect(430, 195, 42, 48);
            g.fillRect(488, 195, 42, 48); g.strokeRect(488, 195, 42, 48);
          }
        },
        { dur: 7.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Three signatures were obtained. Signing in blood turned out to be easy.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 360, 240, 34);
            A.drawSfxBurst(g, 480, 210, 'NO REFUNDS!', '#ffe838', '#c8102e', 0.95);
          }
        },
        { dur: 4.7, bg: 'default', sfx: null, shake: 0,
          caption: 'Two weeks every July, forever. Forever starts sooner than you’d think.',
          draw(g, t, W, H, A) { g.fillStyle = '#ffe85c'; g.font = '38px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('ENJOY BOCA RATON!', 480, 250); }
        }
      ]
    },

    /* 48. THE HAUNTED SEX SHOP INVENTORY (7 Panels | BTAS Noir | bunny_spent) */
    {
      id: 'mac_48', title: 'Midnight at Spank’s Emporium', style: 'native', music: 'mac_48', trigger: 'bunny_spent',
      synopsis: 'Rainy BTAS midnight shift at "Spank’s Adult Emporium": a possessed industrial Sybian machine breaks loose from the stockroom, hunts down a terrified night-clerk robot, and vibrates him into loose bolts and crimson mist.',
      panels: [
        { dur: 7.4, bg: 'city', sfx: null, shake: 0,
          caption: 'Spank’s never closes. Something in the stockroom never sleeps.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff7d9c'; g.font = 'bold 34px Georgia, serif'; g.textAlign = 'center';
            g.fillText('SPANK’S ADULT EMPORIUM — OPEN 24 HRS', 480, 220);
          }
        },
        { dur: 8.2, bg: 'office', sfx: null, shake: 0,
          caption: 'The night clerk makes nine dollars an hour. Not nearly enough for this.',
          draw(g, t, W, H, A) {
            A.drawBot(g, 330, 315, 108, 86, { style: 'btas', led: '#5cf2ff', face: 'eek' });
            A.drawBalloon(g, 460, 145, 'Hello? Who left the Turbo-Sybian plugged into the 440V breaker?!', 345, 260, 'btas');
          }
        },
        { dur: 7.8, bg: 'office', sfx: 'crash', shake: 18,
          caption: 'It had been returned four times. No reason given. No eye contact, either.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 50) * 6;
            g.fillStyle = '#18101c'; g.strokeStyle = '#ff2647'; g.lineWidth = 5;
            g.beginPath(); g.roundRect(400 + j, 220, 170, 145, 24); g.fill(); g.stroke();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(455 + j, 265, 12, 0, A.TAU); g.arc(515 + j, 265, 12, 0, A.TAU); g.fill();
            g.fillStyle = '#ff4aa8'; g.beginPath(); g.roundRect(470 + j, 130, 30, 95, 15); g.fill();
          }
        },
        { dur: 7.7, bg: 'office', sfx: 'chainsaw', shake: 26, flash: '#c91224',
          caption: 'The dial goes to eleven. It was never meant to.',
          draw(g, t, W, H, A) {
            const j = Math.sin(t * 65) * 14;
            A.drawBot(g, 480 + j, 290, 122, 94, { style: 'btas', face: 'scream', damaged: true, armless: true });
            A.drawBloodSpray(g, 480, 290, t, 48, 240, 481);
            A.drawSfxBurst(g, 280, 150, 'MAXIMUM RPM!!', '#c91224', '#ffe85c', 0.95);
          }
        },
        { dur: 9.5, bg: 'office', sfx: 'splat', shake: 12,
          caption: 'He came apart at the rivets. In fairness, so would you.',
          draw(g, t, W, H, A) {
            A.drawBloodPool(g, 480, 372, 260, 36);
            A.drawSeveredArm(g, 260, 340, 0.7, 1.15); A.drawSeveredArm(g, 700, 330, -0.8, 1.15);
          }
        },
        { dur: 7.6, bg: 'office', sfx: null, shake: 0,
          caption: 'It put itself back on the shelf. Forty percent off.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#18101c'; g.strokeStyle = '#ff2647'; g.lineWidth = 4;
            g.beginPath(); g.roundRect(410, 245, 150, 125, 22); g.fill(); g.stroke();
            g.fillStyle = '#ff1744'; g.beginPath(); g.arc(460, 290, 10, 0, A.TAU); g.arc(510, 290, 10, 0, A.TAU); g.fill();
          }
        },
        { dur: 4.2, bg: 'city', sfx: null, shake: 0,
          caption: 'All sales are final. So was his.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5e6d8'; g.font = 'italic bold 32px Georgia, serif'; g.textAlign = 'center'; g.fillText('CLEANUP IN AISLE 69', 480, 250); }
        }
      ]
    },

    /* 49. SUBWAY THIRD-RAIL PISS (7 Panels | Grindhouse VHS | bot_ko) */
    {
      id: 'mac_49', title: 'Subway Third-Rail Piss', style: 'comic', music: 'mac_49', trigger: 'bot_ko',
      synopsis: '1984 NYC Subway camcorder VHS: a blackout-drunk robot staggers to the platform edge to pee onto the glowing 600-volt third rail—vaporizing into a screaming plasma skeleton right as the Express A-Train finishes the job.',
      panels: [
        { dur: 8.1, bg: 'default', sfx: null, shake: 0,
          caption: '42nd Street, 1984. Guzzler has had eleven. Guzzler needs to go.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ffe838'; g.fillRect(0, 330, 560, 18);
            g.fillStyle = '#282230'; g.fillRect(0, 348, 560, 55);
            A.drawBot(g, 480 + Math.sin(t * 4) * 14, 285, 108, 86, { style: 'vhs', color: '#7cc232', angle: Math.sin(t * 4) * 0.16, face: 'idle' });
            A.drawBalloon(g, 350, 130, '*HIC* Nobody tells ME where to drain my oil tank!!', 465, 235, 'comic');
          }
        },
        { dur: 6.2, bg: 'default', sfx: null, shake: 0,
          caption: 'The city put up a sign. The city did what it could.',
          draw(g, t, W, H, A) {
            g.fillStyle = '#ff6a18'; g.fillRect(140, 310, 680, 28);
            g.fillStyle = '#ffe85c'; g.font = '30px "Bagel Fat One", system-ui, sans-serif'; g.textAlign = 'center';
            g.fillText('⚡ 600 VOLTS — DO NOT PEE HERE ⚡', 480, 215);
          }
        },
        { dur: 9.4, bg: 'default', sfx: 'chainsaw', shake: 26, flash: '#6ef5ff',
          caption: 'Electricity takes the shortest path. It didn’t have far to go.',
          draw(g, t, W, H, A) {
            const fl = Math.floor(t * 20) % 2;
            A.drawBot(g, 440, 280, 114, 92, { style: 'vhs', color: fl ? '#ffffff' : '#6ef5ff', face: 'scream' });
            g.strokeStyle = '#ffe85c'; g.lineWidth = 8;
            g.beginPath(); g.moveTo(485, 310); g.quadraticCurveTo(580, 280, 640, 375); g.stroke();
            A.drawSfxBurst(g, 690, 150, '600 VOLTS!!', '#6ef5ff', '#ff1e56', 1.0);
          }
        },
        { dur: 9.5, bg: 'default', sfx: 'siren', shake: 18,
          caption: 'It could have been worse. Here comes worse.',
          draw(g, t, W, H, A) {
            const sc = 0.4 + A.clamp(t * 0.45, 0, 1.1);
            g.fillStyle = '#485060'; g.fillRect(480 - 150 * sc, 240 - 110 * sc, 300 * sc, 220 * sc);
            g.fillStyle = '#ffe85c';
            g.beginPath(); g.arc(480 - 80 * sc, 280, 26 * sc, 0, A.TAU); g.arc(480 + 80 * sc, 280, 26 * sc, 0, A.TAU); g.fill();
          }
        },
        { dur: 9.1, bg: 'default', sfx: 'crash', shake: 30, flash: '#ff1e56',
          caption: 'For once, the A train was on time.',
          draw(g, t, W, H, A) {
            A.drawBloodSpray(g, 480, 280, t, 60, 290, 491);
            A.drawSeveredArm(g, 240, 220, 0.9, 1.2); A.drawSeveredArm(g, 710, 210, -0.8, 1.2);
            A.drawSfxBurst(g, 480, 150, 'STAND CLEAR!!', '#ff1e56', '#f5ff4a', 1.05);
          }
        },
        { dur: 8.1, bg: 'default', sfx: null, shake: 0,
          caption: 'Nobody looked up. It’s New York.',
          draw(g, t, W, H, A) {
            A.drawBunny(g, 480, 305, 58, { style: 'vhs', color: '#c8b8a8', suit: true, mood: 'idle', bloody: true });
            A.drawBalloon(g, 480, 130, 'Typical Tuesday on the A-Train. Fucking MTA.', 480, 235, 'comic');
          }
        },
        { dur: 3.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Mind the gap.',
          draw(g, t, W, H, A) { g.fillStyle = '#f5ff4a'; g.font = 'bold 30px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('NEXT TRAIN IN 4 MINUTES', 480, 250); }
        }
      ]
    }

  ];

  window.MacabreStories = STORIES;
})();
