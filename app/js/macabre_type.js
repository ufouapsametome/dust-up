/* Dust-Up 9.6: how the caption of each cutaway gag is lettered. Up to 9.5 every caption sat in the same box along the bottom, in one of six house styles.
   Now each gag has a typeface, colors and a place of its own, chosen to go with its pictures: a typewriter for the detective, a subtitle for the anime, a price tag in the supermarket.
   macabre_styles.js draws it (drawCaption), fonts_gags.css holds the typefaces, and macabre_player.js asks for a gag's face as soon as its level starts.

   font: as in CSS, on a stage 540 high. A caption that needs more lines than "lines" is set smaller until it fits.
   fill: the letters. edge, ew: their outline, and how thick (a fifth of the letters' height if not said). drop: [dx, dy, color], a hard shadow. ghost: [[dx, color], …], the letters again, shifted, underneath.
   box: what lies behind the words: { fill, edge, w: how thick, r: round corners, in: a fine second line inside, in this color, band: true for a strip from side to side along the very bottom, bar: a colored bar down the left, top: a line along the top, drop: its shadow, px, py: room around the words }.
   at: where. b, t: bottom or top, in the middle. bl, br, tl, tr: in a corner. or: [where else to go if a speech balloon is in the way]. The bottom is always free, because balloons keep out of it.
   dx, dy: moved from there by so many pixels of the stage (gag 4, panel 5: up onto the lid of the cooler, clear of both faces). align: left, right or center, where the place does not say it. Letters in a box get no outline.
   wide: how much of the screen's width the lines may take (.72). caps: all capitals. tilt: degrees. squeeze: narrower letters. lead: line height. you: the color of a line that starts with ">".
   panels: { 3: { at: 'tl' } } changes any of this for one panel, counted from 0 like the pictures in macabre_art.js.

   Which gag has which face, and why, is in Reference/Captions in 9.6.md. */
(function () {
  'use strict';
  const INK = '#140c10';
  window.MacabreType = {
    BASE: { font: '800 30px Nunito', fill: '#fff7e8', edge: INK, at: 'b', wide: .72, lines: 3, lead: 1.2 },

    /* 1 to 4: comic books */
    mac_01: { font: '37px Creepster', fill: '#ffe45c', edge: INK, ew: 8, lead: 1.12, wide: .78 },                                              // horror comic: dripping yellow
    mac_02: { font: '26px "Black Ops One"', caps: true, fill: '#f1e6c4', box: { fill: 'rgba(24,17,10,.86)', edge: '#b9973f', w: 2.5, r: 3 }, at: 'bl', wide: .62, lead: 1.25 },      // war comic: a stenciled plate
    mac_03: { font: '31px Bangers', fill: '#111111', box: { fill: '#ffe14a', edge: '#111111', w: 4.5, drop: 'rgba(0,0,0,.55)' }, at: 'bl', wide: .6, tilt: -1.2, lead: 1.15, panels: { 5: { at: 'tl', wide: .4 }, 6: { at: 'tr' } } },      // pop art: the yellow box
    mac_04: { font: '28px "Permanent Marker"', fill: '#ffffff', box: { fill: '#111111', edge: '#ffffff', w: 3, r: 6, drop: 'rgba(0,0,0,.45)' }, tilt: -1.6, wide: .66, panels: { 4: { at: 'b', dy: -146 } } },      // hot-rod monsters: a sticker, in marker

    /* 5 to 8: noir */
    mac_05: { font: '27px "Special Elite"', fill: '#f4eee2', edge: '#000000', ew: 6, at: 'bl', wide: .6, lead: 1.28 },                         // the detective types her own narration
    mac_06: { font: '35px "Pirata One"', fill: '#ffd76a', box: { fill: 'rgba(20,9,36,.9)', edge: '#d9a93a', w: 3, r: 14, in: 'rgba(217,169,58,.55)' }, wide: .7 },      // stained glass: gold on a dark pane
    mac_07: { font: '35px VT323', fill: '#ffffff', you: '#55ffff', box: { fill: '#000000', band: true, edge: '#aaaaaa', w: 2, py: 9 }, at: 'bl', align: 'left', wide: 1, lines: 3, lead: 1.02 },      // an old adventure game: what you typed, and what it says back
    mac_08: { font: '30px Limelight', fill: '#f7e2ae', edge: '#12080e', ew: 7, wide: .74 },                                                    // art deco

    /* 9 to 12: the game's own, each in its way */
    mac_09: { font: '35px "Gochi Hand"', fill: '#22307a', box: { fill: '#fffdf0', edge: '#c8c0a4', w: 1.5, r: 2, drop: 'rgba(60,40,10,.22)' }, tilt: -1.3, wide: .66, panels: { 7: { at: 'tl', wide: .5 } } },      // a child wrote it, in ballpoint, on a strip of paper
    mac_10: { font: '600 27px Fredoka', fill: '#ffffff', box: { fill: '#ff3d86', edge: '#ffffff', w: 3, r: 24 }, at: 'bl', wide: .6 },         // a livestream: the pink pill
    mac_11: { font: 'italic 25px "Libre Baskerville"', fill: '#2a1b12', box: { fill: '#f6eddc', edge: '#2a1b12', w: 2 }, wide: .66, lead: 1.3, panels: { 3: { at: 'tl', wide: .32, lines: 4 } } },      // a magazine cartoon's caption
    mac_12: { font: '700 24px Montserrat', fill: '#17324d', box: { fill: '#ffffff', r: 5, bar: '#2f80ed', drop: 'rgba(20,50,80,.25)', px: 22 }, at: 'bl', wide: .58, lead: 1.3 },      // a slide from HR

    /* 13 to 16: video */
    mac_13: { font: '27px "Share Tech Mono"', caps: true, fill: '#ffffff', box: { fill: 'rgba(0,0,0,.58)', px: 14, py: 7 }, at: 'bl', wide: .7, lead: 1.25 },          // bodycam
    mac_14: { font: '31px Anton', caps: true, fill: '#ffffff', box: { fill: '#e3172a', edge: '#ffe14a', w: 4, r: 4, drop: 'rgba(0,0,0,.4)' }, at: 'br', tilt: -1.6, wide: .64, lead: 1.22, panels: { 6: { at: 'bl' } } },      // as seen on TV
    mac_15: { font: '31px "Luckiest Guy"', fill: '#ffe838', edge: '#111111', ew: 8, drop: [3, 4, '#ff3d9a'], wide: .76, lead: 1.18 },          // spring break
    mac_16: { font: '36px VT323', caps: true, fill: '#f4f4f4', box: { fill: 'rgba(0,0,0,.64)', px: 16, py: 5 }, ghost: [[-2.5, '#ff0050'], [2.5, '#00e5ff']], wide: .74, lead: 1.02 },      // a tape played too often

    /* 17 to 20: old prints */
    mac_17: { font: 'italic 30px "IM Fell English"', fill: '#fdf3e3', box: { fill: '#b3121d', px: 24 }, wide: .7, panels: { 0: { at: 't' } } },                            // the one red thing in a black and white world
    mac_18: { font: '29px "IM Fell English"', fill: '#2b1a0c', box: { fill: '#ead7a8', edge: '#5a3a18', w: 2, r: 3, in: 'rgba(90,58,24,.4)' }, wide: .7 },      // London, 1666, in type cut in 1672
    mac_19: { font: '30px "Abril Fatface"', fill: '#fff0cf', edge: '#1c2a33', ew: 8, wide: .76 },                                              // an opera poster
    mac_20: { font: '28px "IM Fell English SC"', fill: '#1e1a16', box: { fill: '#f7f0e1', edge: '#1e1a16', w: 1.5 }, wide: .7 },               // the line under an engraving

    /* 21 to 24: anime */
    mac_21: { font: '800 30px Nunito', fill: '#ffe838', edge: '#000000', ew: 7, wide: .76 },                                                   // a fan's subtitles
    mac_22: { font: '900 31px "Playfair Display"', fill: '#ffffff', edge: '#000000', ew: 7, squeeze: .84, wide: .7 },                          // the title cards of a show about giant robots and feelings
    mac_23: { font: '33px "Kaushan Script"', fill: '#fff6e6', edge: '#3a0d0d', ew: 7, wide: .74, lead: 1.22, panels: { 6: { at: 'br', align: 'center' } } },      // a brush
    mac_24: { font: '32px Bangers', fill: '#ffffff', edge: '#5b1fa6', ew: 8, drop: [0, 3, '#000000'], wide: .76 },                             // horror manga, with its one color

    /* 25 to 49 */
    mac_25: { font: '29px Pacifico', fill: '#d81b74', box: { fill: '#fffaf2', edge: '#ff86b8', w: 5, r: 20, in: 'rgba(255,134,184,.6)' }, wide: .68, lead: 1.3 },      // piped onto a plaque of icing
    mac_26: { font: '27px Limelight', fill: '#f4f4f4', box: { fill: '#0a0a0a', in: '#f4f4f4', px: 30, py: 16 }, wide: .66, lead: 1.25 },       // a silent film's title card
    mac_27: { font: 'italic 700 36px "Cormorant Garamond"', fill: '#fff3df', edge: '#3a1424', ew: 6, wide: .76 },                              // a ballet program
    mac_28: { font: '30px "Lilita One"', fill: '#173a6b', edge: '#ffffff', ew: 9, wide: .74 },                                                 // a strip-mall sign
    mac_29: { font: '26px "Special Elite"', fill: '#161616', box: { fill: '#eceae3', drop: 'rgba(0,0,0,.5)', px: 18 }, at: 'bl', align: 'left', tilt: -1, wide: .6, lead: 1.28, panels: { 5: { at: 'br' }, 0: { at: 'tl' }, 7: { at: 'br' } } },      // the same detective, typed on a strip of paper
    mac_30: { font: '700 28px Corben', fill: '#f6c445', edge: '#3a1d0e', ew: 8, wide: .74 },                                                   // a cooking show from 1974
    mac_31: { font: '27px "Titan One"', caps: true, fill: '#111111', box: { fill: '#ffe606', edge: '#111111', w: 5, r: 12 }, wide: .7, lead: 1.25, panels: { 5: { at: 't' } } },      // a sign at the fair
    mac_32: { font: '700 29px "Chakra Petch"', fill: '#ffffff', edge: '#0a0614', ew: 6, ghost: [[-2.5, '#ff2bd6'], [2.5, '#19e3ff']], wide: .76 },      // neon
    mac_33: { font: '700 30px Almendra', fill: '#f7ecd2', box: { fill: '#0d0b0c', in: 'rgba(247,236,210,.7)', px: 26 }, wide: .72, panels: { 6: { at: 'tl', dy: 96, wide: .42 } } },           // a black plaque, like the cut-outs
    mac_34: { font: 'italic 28px "Libre Baskerville"', fill: '#f5e9a6', edge: '#0b1012', ew: 6, wide: .72, lead: 1.3 },                         // late, quiet, lit yellow
    mac_35: { font: '700 30px Kalam', fill: '#1e2f8f', box: { fill: '#fbf7ee', edge: '#1e2f8f', w: 2.5, r: 3, drop: 'rgba(10,10,60,.3)', py: 8 }, tilt: -.8, wide: .7 },      // blue on white cloth, like the banners in the painting
    mac_36: { font: '600 28px Fredoka', fill: '#c4122f', box: { fill: '#ffec3d', edge: '#c4122f', w: 3, r: 7, drop: 'rgba(0,0,0,.3)' }, at: 'br', tilt: 1.4, wide: .58, panels: { 0: { at: 'bl' } } },      // a price tag
    mac_37: { font: '30px Chewy', fill: '#e0147a', box: { fill: '#fff8ef', edge: '#ff2f92', w: 3.5, r: 16, in: 'rgba(255,47,146,.55)' }, wide: .7, panels: { 6: { at: 'tl' } } },      // a felt patch, stitched on
    mac_38: { font: '26px Rye', fill: '#7a1414', box: { fill: '#f6e4b4', edge: '#7a1414', w: 3, r: 5, in: 'rgba(122,20,20,.5)' }, wide: .7, lead: 1.28, panels: { 6: { at: 'br', wide: .42 } } },      // a ticket to the show
    mac_39: { font: 'italic 700 32px "Cormorant Garamond"', fill: '#ffffff', box: { fill: '#0b0b0b', in: 'rgba(255,255,255,.75)', px: 26 }, wide: .7, panels: { 3: { at: 'br', wide: .5 } } },      // white on black, like the drawings
    mac_40: { font: '33px Anton', caps: true, fill: '#f5142d', edge: '#ffffff', ew: 6, drop: [0, 4, '#000000'], wide: .74, lead: 1.2 },        // red capitals, as on the poster of a certain film
    mac_41: { font: '29px Shrikhand', fill: '#fff200', box: { fill: '#4b0a78', edge: '#fff200', w: 3, r: 22 }, wide: .7, panels: { 5: { at: 'br' } } },                         // 1969
    mac_42: { font: '700 44px "Amatic SC"', fill: '#1a1a1a', box: { fill: 'rgba(247,236,219,.93)', r: 5, px: 16, py: 2 }, wide: .7, lead: 1.05, panels: { 4: { at: 'tl' } } },      // as thin as the wire, on a slip of the same paper so that no wire runs through the words
    mac_43: { font: '29px "Lilita One"', fill: '#ffffff', box: { fill: '#d62839', edge: '#ffffff', w: 3, r: 22 }, wide: .7, panels: { 0: { at: 'bl', wide: .6 } } },                  // the dentist's red
    mac_44: { font: '30px Righteous', fill: '#fff23a', edge: '#2a0838', ew: 7, drop: [0, 3.5, '#ff2f92'], wide: .76 },                               // a 1989 workout tape
    mac_45: { font: '33px "Patrick Hand"', fill: '#2b3ea8', box: { fill: '#f8f0d9', edge: '#2b3ea8', w: 3.5, r: 3, drop: 'rgba(0,0,0,.25)' }, at: 'br', tilt: 1.2, wide: .6 },      // a sign somebody's mother made for the play
    mac_46: { font: '34px Bangers', fill: '#ffe838', edge: '#140c10', ew: 8, drop: [0, 4, '#b3121d'], wide: .76 },                             // a monster movie
    mac_47: { font: '28px Pacifico', fill: '#ffffff', box: { fill: '#0b8fa0', edge: '#ffffff', w: 3, r: 22 }, wide: .68, lead: 1.3 },          // a postcard from Boca Raton
    mac_48: { font: '27px "Titan One"', caps: true, fill: '#ffffff', box: { fill: '#ff1717', edge: '#ffffff', w: 4 }, wide: .7, lead: 1.25, panels: { 5: { at: 't', dy: 84 } } },  // the wet floor sign
    mac_49: { font: '700 25px Montserrat', fill: '#ffffff', box: { fill: '#0e0e0e', r: 3, top: '#ffffff', px: 20, py: 12 }, wide: .66, lead: 1.3, panels: { 6: { at: 'bl', wide: .3, lines: 5 } } },      // a sign on the subway platform

    /* 50 to 60: the telenovelas */
    mac_50: { font: '700 35px Caveat', fill: '#3b2210', box: { fill: '#eadcb6', band: true, edge: '#7a5a2a', w: 2, py: 8 }, wide: .86, lead: 1.1 },      // an ex-voto: the story is written along the bottom of the tin
    mac_51: { font: '28px "Titan One"', fill: '#ffffff', edge: '#c2187a', ew: 8, drop: [0, 4, '#3a0a2a'], wide: .76 },                         // a painted shop sign
    mac_52: { font: '29px Limelight', fill: '#f7dca0', edge: '#4a0f1a', ew: 8, wide: .76 },                                                    // the toy theater
    mac_53: { font: '700 30px Almendra', fill: '#4a2a12', edge: '#f3e2c0', ew: 8, wide: .76 },                                                 // ink on the codex
    mac_54: { font: '28px "Abril Fatface"', fill: '#f6e7c6', edge: '#2a160c', ew: 7, wide: .76 },                                              // the caller's cards
    mac_55: { font: '700 29px Almendra', fill: '#1d3f9a', box: { fill: '#fdfaf0', edge: '#1d3f9a', w: 3, r: 4, in: 'rgba(29,63,154,.45)' }, wide: .72 },      // one more tile
    mac_56: { font: '31px Chewy', fill: '#fff1d6', edge: '#5a2a12', ew: 8, wide: .76 },                                                        // clay
    mac_57: { font: '700 29px "Stardos Stencil"', fill: '#2a1a12', box: { fill: '#e3c58f', edge: '#2a1a12', w: 3 }, tilt: -1, wide: .7 },      // the stenciled letters of a cubist collage
    mac_58: { font: '27px Rye', fill: '#ffb300', edge: '#2a0b3a', ew: 8, wide: .76, lead: 1.28 },                                              // marigold
    mac_59: { font: '30px Pacifico', fill: '#ffd91a', edge: '#3a1a00', ew: 8, drop: [0, 3, '#000000'], wide: .74, lead: 1.3 },                 // the yellow script of a telenovela's titles
    mac_60: { font: '29px "Lilita One"', fill: '#d81e2c', edge: '#ffffff', ew: 9, wide: .76 }                                                  // red thread on white cloth
  };
})();
