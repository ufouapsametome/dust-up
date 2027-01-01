# Dust-Up 10.16

Dust bunnies against the robot vacuums. A slingshot game for Android phones.

**For adults.** Since 8.1 everything the game says is crude on purpose: swearing, sex jokes, toilet jokes and cartoon blood from start to finish. It is not a game for children. Version 8.0 was the last clean one.

## Download and play

**[Download Dust-Up.apk](https://github.com/ufouapsametome/dust-up/raw/main/Dust-Up.apk)** (version 10.16)

1. Tap the link on your Android phone and let the file download.
2. Open the downloaded file. If the phone says it can't install apps from this source, tap **Settings**, turn on **Allow from this source**, and go back.
3. Tap **Install**.

It needs Android 8 or newer and doesn't run on iPhones. The game starts from the very beginning, and progress is saved on your own phone. To update later, download it again and install it over the old one. Deleting the game first deletes your progress.

The rest of this page is for changing the game.

## The names changed in 8.1, and a quarter of them changed back in 8.5

8.1 rewrote all the writing a player sees and renamed every level, place, campaign and bunny (The House is The Shithole, Fort of the Day is the Daily Dump, pompoms are hairy balls, Fluff is Fluffer, and so on). Nothing under the hood was renamed: the level codes, the file names, the names inside the code and the notes below still use the old words. `node tools/codes.js` finds a level by any name it has had and prints them all; the names up to 8.0 are kept in `tools/names80.js`.

8.5 made the writing about a quarter more normal: 122 of the 486 level names, five places and some 260 other lines were made plainer, nearly all by going back to what 8.0 said. Most were rude words that had nothing to do with the level they were stuck on; whatever ties into a puzzle, a story or a character stayed. The names from 8.1 to 8.4 are kept in `tools/names84.js`. `tools/reword.js` is what changed them, and can change them back. 8.6 put one thing back the owner missed: the button on the lesson cards says "Yes, daddy" again.

10.10 went over all the writing outside the cutaways once more: 551 strings. The settings card says plainly what each switch does, every story line fits the time it is on the screen for, no tip is longer than 52 letters, and hints say "isn't" where a person would. Three levels that nearly shared a name with another got new ones (`BEFORE` in `tools/codes.js` has the old).

10.11 went over the introductions, the little scenes that explain a new bunny, robot or machine: 19 have a new scene that works like the level behind it, 69 a plainer card, and 14 are new, for somebody who comes back after a long time. Who and where stands in `app/js/lessons11.js`.

10.12 turned six ordinary levels into epics, each another game altogether in three chapters. See "The epics" below. 10.13 rebuilt five levels that were more clever than fun (`clock7.js`), and 10.14 six that repeated an idea the game already had, as the opposite of what they were (`clock8.js`).

10.15 changed no level, but the order they come in: every place of the first six campaigns gets harder as it goes now. So nearly all of their levels have a new number. Whatever was written before that uses the old one; `node tools/codes.js attic 12` finds a level by either. See "How hard is it?" below.

The pictures 8.1 added are in `app/js/gross.js` (what floats in the bath, the arm a robot loses and, since 8.5, the blood) and are drawn by `main.js` (`floaters`, `erupt`, `limbs`, `spurt`; the brown water of one level is `spicy`). They are pictures only: the rules in `sim.js` know nothing about them, so nothing plays differently. See "Where the blood is" below.

Everything needed to change Dust-Up and build it again.

- `app/` is the game itself. Open `app/index.html` in a browser to play it on a computer.
- `android/` is the small Android app around it, plus the build script and the signing key.
- `tools/` holds the test scripts.

## Keep the signing key

`android/dustup.jks` is the signing key and `android/key.txt` is its password. Android installs an update over the game, with progress kept, only when the update is signed with this same key. If the key is lost, the next version has to be installed as a separate app and progress moved across with Settings, Transfer progress. Don't share this folder with anyone who shouldn't be able to publish updates to the game. The APK on its own is safe to share.

The key and its password are left out of the GitHub copy on purpose (see `.gitignore`). To build from a fresh copy of the repository, put `dustup.jks` and `key.txt` back into `android/` first.

## Build a new APK

1. Raise `CODE` in `android/build.sh` by one. If the version name changes, change `NAME` there and `VERSION` in `app/js/main.js`.
2. Run `bash android/build.sh Dust-Up.apk`. The Ubuntu packages it needs are listed at the top of the script.

## Where progress is kept

Nothing in the game's code holds anybody's progress. A new install starts from `blank()` in `app/js/main.js`. From then on the game writes one small file in the app's private folder on the phone (`shared_prefs/dustup.xml`) after every change. Deleting the app deletes that file.

When forts are rebuilt, old scores on them stop making sense. Every batch of clockwork forts takes care of that itself: the last line of its file, `Levels.batch(14, CLOCK)` in `clock5.js`, says which `GAME` it came with. The fourth batch of clockwork forts came in 8.0 (12), the twelve tightened forts in 8.2 (13, `tweak1.js`), and the fifth batch of clockwork, twelve pairs, in 8.7 (14, `clock5.js`). The Shag Lodge took 15 in 9.3, with `debut` beside it: nobody had ever played those levels, so nothing was rebuilt, and nobody is told so. The sixth batch of clockwork came in 9.8 as three packages, so it has three numbers: 16 (`tidetv_levels.js`), 17 (`clock6.js`) and 18 (`clock56.js`). Two batches with the same number would hide each other. If there is ever another batch of either, give it the next number (23; the epics of 10.12 have 19, `GAME` in `epics.js`, the five levels of 10.13 have 20, `clock7.js`, the six of 10.14 have 21, `clock8.js`, and 22 is the new order of 10.15, which rebuilt nothing: the last line of `order.js`, and `MOVED` in `main.js`) and nothing else has to be done: old scores on those levels make way for the first new win, the map marks them New, a note on the map says how many levels have been rebuilt, losses on them are forgotten, and progress codes from older versions go on working. Everything won stays won. Somebody who skips a version gets the changes from every version they missed.

## Where the forts are

- Round 1 forts are in `levels.js`, `space.js`, `tide.js`, `tv.js`, `yard.js`, `fridge.js` and `more1.js` to `more6.js` (all in `app/js`).
- The 24 big builds (the trains, the ice castle, the volcano and so on), for both rounds, are in `show.js`. Their moving parts are in `wild.js` and their artwork in `art4.js`.
- The 8 giant builds added in 7.5, for both rounds, are in `show2.js`. Their moving parts are in `wild2.js` and their artwork in `art5.js`. How tough their robots are is written beside each one (`tough`), not in `data.js`.
- **The clockwork forts**, added in batches from 7.7 on, are in `clock1.js` to `clock8.js`, `clock56.js` and `tidetv_levels.js`, both rounds of each side by side: 95 levels. `clock8.js` (10.14) has six; their parts are in `gears7.js`, their pictures in `art12.js`, their noises in `fx7.js`. `clock7.js` (10.13) has five, four of which replace one from `clock6.js` or `clock56.js`, so it has to be loaded after them. (Six each in the first four files, twelve in the fifth. The sixth batch, in 9.8, was made as three packages in chats of their own: `clock6.js` has 16 levels of The Shithole and Uranus, `tidetv_levels.js` 20 of Brown Tide and Pay-Per-View, `clock56.js` 16 of Out the Back Door and The Beer Fridge.) Each batch takes over from ordinary forts with the same codes. Everything about such a fort is written beside it: its bunnies (`q`), how tough its robots are (`tough`), its star (`star`), the points for two and three pompoms (`pom`), three hints for after a loss (`hints`), and the ways through that are known to work (`lines`). `data.js` has no say in them. Their moving parts are in `gears.js`, `gears2.js` to `gears6.js`, `gears56.js` and `tidetv_rules.js` (a batch that needs new ones adds a file, loaded straight after the last) and the pictures of those in `art6.js` to `art11.js`, `art56.js` and `tidetv_art.js`. What happens on the screen and in the speaker when a part of the fifth or sixth batch does something is in `fx5.js`, `fx6.js`, `fx56.js` and `tidetv_fx.js`, one function for each event, all in one list (`window.FX5`): `main.js` hands it whatever event it does not know itself. Ways to win that nobody would guess are in the comment above each fort.
- **The tightened forts**, added in 8.2, are in `tweak1.js`: twelve ordinary forts, both rounds of each, that kept their names and most of their furniture. What changed is where things stand, so that the idea each one already had is now the way through it. The file is laid out like `clock1.js`, uses no new parts, and `Levels.built` counts it like a batch of clockwork, so every test script picks it up by itself. The comment above each fort says what was wrong with it and what was moved.
- **The three newest campaigns** have their levels in files of their own, both rounds side by side and laid out like the clockwork forts: Total Rectall in `rectall_levels.js`, `rectall_levels2.js` and `rectall3_levels.js`, Nice Package in `parcel_levels.js` and `parcel2_levels.js`, The Shag Lodge in `shag_levels.js` and, for levels 11 to 20 of every place, `shag_more_levels.js`. Each has a section below.
- Round 2 forts are built by `round2.js` from the plans in `plans.js`. `TWO` in `data.js` says which plan, which numbers, which bunnies and how tough the robots are for each fort. Changing `plans.js`, `round2.js` or the look of a place in `STYLE` changes the Round 2 forts, so run `tools/remix.js` again afterwards. So does rebuilding a Round 1 fort, for that level only. `ALSO='lv.bots.some(o => o.k === "wedge")'` in front of the command asks for something particular in the new fort.
- `data.js` holds only numbers that the scripts found, plus the star challenges of the 8 giant builds, which were picked by hand from what `numbers.js` measured. Running `numbers.js merge` over those levels may replace them.
- Star challenges are one per fort, in `CHAL` (Round 1) and `CHAL2` (Round 2) in `data.js`. What each kind means and says is in `GOALS` in `sim.js` (a few more are in `tricks.js`, `wild.js`, `wild2.js`, `gears.js`, `gears4.js`, `gears5.js`, `gears6.js` and `tidetv_rules.js`). Only use things a player can see for themselves. "Roll into a robot" was retired in 7.4 because nobody could tell what counted.

## Nine campaigns side by side (9.3, 9.7)

The first six share everything. Total Rectall (8.9), Nice Package and The Shag Lodge (9.3) were each built in a chat of their own, on an older version, and came as packages, so each lives in files of its own and hangs itself into the game. Levels 11 to 20 of every place in all three came the same way in 9.7, as three more packages, in files of their own on top of those.

| | Total Rectall | Nice Package | The Shag Lodge |
| --- | --- | --- | --- |
| Files in `app/js` | `rectall*.js`; levels 11 to 20 in `rectall3*.js` | `parcel_*.js`; levels 11 to 20 in `parcel2_*.js` | `shag_*.js`; levels 11 to 20 in `shag_more_*.js` |
| Level codes | `tr1` to `tr80` | `dnc1`, `dss1`, `dlp1`, `ddm1` and up, twenty each | `sh1` to `sh80`, twenty to a place |
| Campaign, places, rooms, counted from 0 | 6, 26 to 29, 24 to 27 | 7, 30 to 33, 28 to 31 | 8, 34 to 37, 32 to 35 |
| Stories, ending, the two prizes | 51 to 54, 50, 48 and 49 | 700 to 703, 704, 705 and 706 | 900 to 903, 904, 905 and 906 |
| Shows (100 plus four times the room) | 196 to 211 | 212 to 227 | 228 to 243 |
| How its shared names are told apart | they start with `tr-` or end in 9, and in 3 since 9.7 | they end in 7 or 8, and in 66 since 9.7 | they end in 5 |
| Its half of the progress code | inside `DUST-`, layout 13 | `MAIL-`, behind it, and `PACK-` behind that | `SHAG-`, in front of it |
| The number a new level's bricks and looks come from (`n9`) | 3000 and the number in its code | 536 to 605, by place | 1000 and the number in its code |

- **Order matters, and it is the same everywhere:** Total Rectall, Nice Package, the lodge. The page (`index.html`), the scripts (`levels.js`), and every list in `main.js`. A room is a place less two, and everything is worked out from how many came before.
- **`LATER` in `main.js`** holds the two newest, `Parcel` (`parcel_data.js`) and `Lodge5` (`shag_extras.js`). Both hand over the same things under the same names: `c`, `room`, `prizes`, `camp`, `songs`, `menu`, `poster`, `night`, `boss`, `gifts`, `trophy`, `prize`, `look`. `by(c)` finds the one that owns a campaign. **A tenth campaign needs an object like that and a place at the end of `LATER`,** its rules and levels behind the lodge's in `index.html` and `levels.js`, a story for each place, and a word in `CAMPS`.
- **The levels that were there before keep the number they had in the list** (`n9`), or their bricks would lie differently: `rectall_levels2.js`, `rectall3_levels.js`, `shag_more_levels.js` and the end of `parcel2_levels.js` see to it, the last two with fixed numbers. More levels one day need a number of their own like that. A complete progress code is about 6,200 letters long now, with the whole Toy box in it; pasting takes up to 8,000 (`fetch1` in `main.js`).
- **The three sets of 9.7 load in this order,** in the page and in `levels.js`: rules `shag_rules`, `parcel2_rules`, `shag_more_rules`; levels `parcel_levels`, `parcel2_levels`, `shag_levels`, `shag_more_levels`, `rectall3_levels` (with `rectall3_rules` right before it).
- **`#posters`, the guide and the toy box** have one set of rules for nine posters and sixteen bunnies, at the end of `css/diorama.css`. With a tenth poster it is five and five, and that is in there already. How they look since 9.9 is in `css/discount-aisle.css`, and since 10.5 in `css/last-sale.css`, which also gives the four cartons of the second row more room than the five of the first.
- **All 18 trophies** count for the rainbow title (`crowned`).
- **Run `clash.js` and `names.js`** after putting in anything made elsewhere. When these came together, they had taken each other's prizes, shows, trophies, constellations, a building tool, an event and a sound, and none of it made a noise.

## Total Rectall, the seventh campaign (8.9, 9.3, 9.7)

Four places of twenty levels (`tr1` to `tr80`, both rounds), written in files of their own:

- `rectall_rules.js` has the two bunnies (`quickie`, `rebound`), the five robots (`plowboy`, `wife`, `patdown`, `drilldo`, `clench`) and the machines. It hooks into `sim.js` the way `gears.js` does. While a level is being played, everything it remembers is in `s.tr`, and every event it sends starts with `tr-`. How long things last is at the top, in `T`.
- `rectall_levels.js` has the first five levels of each place, `rectall_levels2.js` the other five (9.3). Both are laid out like `clock1.js`, with both rounds side by side: hints, star, scores, tip and the written answers. `node tools/lab.js lines tr7r` plays them. The 20 lessons are at the end of the two files.
- `rectall_art.js`, `rectall_sound.js` and `rectall_story.js` have the pictures, the effects and the scenes. `rectall.js` has the words and what each event looks and sounds like, and adds its lines to the game's lists in `Rectall.join`. `rectall2.js` is loaded right after it and changes what ten levels to a place change: the last level, the progress code, two lessons, the fan. The four rooms and the poster are paintings, in `app/img`.
- **Levels 11 to 20 of every place** are five more files on top of all that. `rectall3_rules.js` has four more robots (`matron`, `sarge`, `flasher`, `thighs`) and their machines, `rectall3_levels.js` the forty levels (`tr41` to `tr80`) and ten lessons, `rectall3_art.js` and `rectall3_sound.js` what they look and sound like, and `rectall3.js` the words, the events and the progress code. Rules and levels are loaded right behind the lodge's, the other three right before `main.js`. `Reference/Total Rectall 11 to 20.md` has all of it, `t_rectall3.js` walks through it.

`main.js`, `sound.js`, `levels.js` and `index.html` only have short hooks for it. Most of them say `Rectall` or `RECTALL`.

A few things work differently here:

- **Codes and order.** `tr1` to `tr5`, `tr21` to `tr25` and `tr41` to `tr50` are the first place, `tr6` to `tr10`, `tr26` to `tr30` and `tr51` to `tr60` the second, and so on. In the list of levels they stand in the order in which they are played.
- A place has twenty levels. Round 2 still opens after the fifth (`Rectall.opens`). Every fifth level is a boss, and `Rectall.far` says on the card how far along that is.
- In the test scripts a tap can have a second one behind it: `rebound:32:1+r.15` taps after one second, and again .15 seconds after she has rubbed a belly.
- `Levels.batch('rectall', ...)` does not raise `GAME`, so nobody is told that levels were rebuilt.
- What a robot sees when Quickie taps is the campaign's one idea. A new robot for it should fall for a double in a way of his own.
- Its building tools and its levels must not borrow a name from the clockwork. Two did when it arrived (`cradle` and `slow` of `gears5.js`), and are `cradle9` and `slow9` now. The 20 levels of 9.3 came with `cradle` again.
- The camera of a lesson stays on the whole scene since 10.11 (`wholeScene` in `main.js`). `stay` beside the throw of a lesson, which did that for a single one, makes it ignore the bunny altogether.

## Nice Package, the eighth campaign (9.3, 9.7)

Four places of twenty levels, both rounds: Air Male (`dnc1` to `dnc20`), The Lower Intestine (`dss`), Tilt-a-Hurl (`dlp`) and The Dead Letter Orifice (`ddm`).

- `parcel_rules.js` and `parcel_more.js` have the two bunnies (Muncher, `snacky`, and Deuce, `scooter`), the six robots (`swarm`, `claw`, and the bosses `head7`, `plumb7`, `ring7`, `post7`) and the machines. While a level is being played, what they remember is in `s.post`. The building tools are kept in a bag (`b.mail7`), and only the campaign's own levels take them out.
- `parcel_levels.js` has the levels and the lessons, `parcel_art.js`, `parcel_props.js`, `parcel_more_art.js` and `parcel_rooms.js` the pictures, `parcel_story.js` and `parcel_shows.js` the scenes, `parcel_sound.js` the effects, and `parcel_data.js` everything `main.js` has to know (`Parcel`).
- It works out its own place in the game (`Levels.WORLDS.length`), so it has to be loaded right behind Total Rectall. Nothing in it has a fixed number but its stories.
- **Levels 11 to 20 of every place** (9.7) are in six files called `parcel2_…`: rules and building tools, levels and lessons, robots (`parcel2_art.js`), things (`parcel2_props.js`), sounds, and `parcel2_data.js` for what is said, shown and carried to another phone. Every name in them ends in `66`, and what a level remembers is in `s.mail66`. `Reference/Nice Package 11 to 20 characters and tools.md` has the rest.
- **In the page, `Sim.after()` writes the place of everything that moves back into `o.x` and `o.y` after every step. The scripts leave that out.** So a rule must never take `o.y` for the height something began at, and must not ask a moving thing for `o.x` either: use `o.body.getPosition()`. `after.js` finds such things.
- `t_mail.js` walks through all of it.

## The Shag Lodge, the ninth campaign (9.3, 9.7)

Four places of twenty levels, both rounds: The Bunny Slope (`sh1` to `sh20`), The Key Party (`sh21` to `sh40`), Crotch Canyon (`sh41` to `sh60`) and The Wet Bar (`sh61` to `sh80`).

- `shag_rules.js` has Merkin (`merkin`), the four robots (`humper`, `skid`, and the bosses `bouncer` and `pile`) and the machines. Its numbers are in one line at the top, `Sim.LODGE`, and nowhere else.
- `shag_levels.js` has the levels and the lessons, `shag_art.js`, `shag_cast.js` and `shag_rooms.js` the pictures, `shag_story.js` the scenes and shows, `shag_sound.js` the effects, and `shag_extras.js` everything `main.js` has to know (`Lodge5`).
- Round 2 is the lodge in the evening. `Art.lodgeIn` says whether we are in the lodge and whether it is evening: on entering a room, at the start of a scene, and whenever a level is drawn.
- **The lava lamps** (10.3) are drawn by `lava_lamps.js`, all of them: the light, the liquid, the wax that lifts the platform, the loose blobs, the brass. It only draws; where the platform is and what it stops is in `shag_rules.js` (`lava5`). A lamp is drawn behind the walls and behind whoever rides it (`Art.behind7`), so nothing of it is ever in front of a face. The light, the liquid, the brass and the blobs are still pictures, made once for each size; only the outline of the wax is worked out afresh for every picture. `Art.lava5.lamp(…)` draws one anywhere else, as the shows in `shag_story.js` do.
- Its building tools are handed out to its own levels and lessons only (`HOME` in `shag_rules.js`; a lesson says `lodge5: 1`), because one of them has the name of a washing machine's knob (`knob5`).
- Boats, lamps, the ski lift and the bottle that goes round run on a clock that starts with the first throw, so a game can be watched again.
- **The second ten** (levels 11 to 20 of every place) is in five files called `shag_more_…`, each loaded right after the one it adds to: `shag_more_rules.js` (robots, machines, building tools; its lessons are listed in `Sim.MORE5`), `shag_more_levels.js`, `shag_more_art.js`, `shag_more_sound.js` and `shag_more_extras.js` (what is said, the lessons, the names, the word that there is more; it wraps itself around `Lodge5`). Its levels fill the gaps in the codes and stand at the end of `IDS` in `shag_extras.js`. Every list in its half of the progress code has its length written in front of it, so older codes can still be read.

## The bonus levels (10.1)

48 levels that open one by one, by collecting everything there is to collect or by something hidden in an ordinary level. **This page says no more about them than that, because the people who play read it too.** `Reference/SPOILERS - …` in the handoff package has the rest.

- They stand at the end of `Levels.defs`, codes `bx1` to `bx48`, so no other level has another number than before. The first two campaigns have them in the bonus place they had already, the other seven got one each (places 38 to 44, `bonus13` in `WORLDS`). One round each, and they count for no trophy and no total.
- **Every name of theirs that others can see ends in 13.** `bonus_rules.js` has what is new in the rules (it hooks into `sim.js` the way `gears.js` does; what a level remembers is in `s.m13`), `bonus_levels.js` and `bonus_levels1.js` to `6.js` the levels, `bonus_art.js`, `bonus_cast.js` and `bonus_art1.js` to `6.js` the pictures, all painted in code, `bonus_sound.js` the noises, and `bonus.js` everything `main.js` has to know: when one opens, the card with its rules, what is hidden, the progress code (`BONE-`, in front of all the others).
- Kept in the save as `bon13`: 1 has just opened, 2 the player has been told, 3 played, and `r` with the code behind it: the card has been read.
- "Unlock every level" (the developer options) opens all of them for as long as it is on, and nothing is written down by that.
- **The pop-up that says one has opened** (10.2) is `bonus_pop.js` and `css/bonus.css`: a padlock drops onto the screen, rattles and bursts open. It has a line of its own for each level. It comes over the winning card, in the middle of a level when something hidden has been found, or on the map, as soon as nothing else wants the player's attention (`busy` in `Bonus13.init`, in `main.js`); the game stands still while it is on. The developer options can show one that is about nothing.
- Their pictures are lettered in the captions' typefaces, so `tools/slim/fonts.py` reads their files too. Their thirteen tunes, `b13….js`, are written down in `tools/music/bonus_music.py`, which has a small band of its own; `slim.py add` records and packs them like all the others.
- `tools/t_bonus.js` goes through all of it, and `tools/pilots13.js` has somebody for each of them who knows how it is done but whose hand shakes.

## The epics (10.12)

Six levels are not slingshot levels: The Laundry Room 14, Planet Sock 14, Floater Harbor 4, Saturday Smut 11, The Patio 6 and Shrinkage 8, in both rounds. Each is another game in three chapters, with a screen, rules, a look and a tune of its own, and hands back to the ordinary winning card.

- `app/js/epics.js` is the engine, and the comment at its top explains everything an epic can and must have. Each epic is one file, `epic_*.js`. `css/epics.css` and `fonts_epics.css` are their looks, `music/ep_*.js` their tunes (the notes are in `tools/music/epic_music.py`).
- `HOME` in `epics.js` says which level is which epic. The forts that used to be there are still in the level files, but nobody can reach them: taking them out would reshuffle the Round 2 of other levels. They are what most test scripts play (`EPICS_OFF` in `tools/pw.js`).
- What is won comes out as hairy balls and a star like anywhere else. Where somebody is in an epic is kept in `save.epic`.

## How hard is it? (10.15)

Up to 10.14 the levels of a place went up and down: how many tries one takes had nothing to do with how far along it stood. `app/js/order.js` puts them in a row, one line of codes for each of the 24 places of the first six campaigns. It moves levels inside their own twenty and changes nothing about them.

- **How it was measured.** For every round, how many games out of 100 the automated player wins, who aims well and understands nothing. And where a way to win is written beside a level, how many tries it takes somebody who has understood it but has to get a feel for it (`practice.js`). Both stand in `tools/survey/tries.json`. `tools/climb.js` turns them into the number of tries somebody needs who can think, and its first comment says how. Round 1 counts for .7 and Round 2 for .3. Nobody has measured what the owner needs.
- **What the order goes by,** most important first: easy before hard; the one that introduces somebody before all the others he is in, and only one introduction at a time; neighbors that don't look alike; no more than three or four puzzles in a row; no two cutaways and no two big builds side by side.
- **What had to stay:** the bosses at 10 and 20, the six epics, and the first level of a place, except in Balls Deep, Four-Letter Town and From Behind, where the old first level was one of the hard ones.
- **What it did.** On average a level took between 1.7 and 2.6 tries wherever it stood; now that climbs from 1.6 at the start of a place to 4 at 19. Of the five hardest levels of every place, 105 out of 120 stand at 15 to 19 (before, 46).
- **What it could not do.** In 15 of the 24 places the last boss is easier than each of the four levels before him, because bosses were not touched. `node tools/climb.js` names them.
- **To move a level,** move its code in `order.js`, run `node tools/climb.js`, `node tools/meet.js` (somebody may be introduced too late now) and `node tools/stars.js`, and give saved games another step in `moved` in `main.js`. **After rebuilding one,** `node tools/climb.js measure k5` says whether it is still in the right place.
- **A level keeps the number its bricks are made from.** That used to be its place in the list. `order.js` writes it beside the level (`n0`) before it moves anything, and `build` in `levels.js` uses it. Never use the index of a level for how it looks or plays.
- **Saved games.** `moved` in `main.js` keeps open what was open before (`Levels.order0` has the old order), and sends the big button to the first level of the place that has not been won. It runs once for a save from before `GAME` 22, and for a code from an older version.
- **What the campaigns say about themselves:** `GRADE` and `HARD` in `main.js`, a sticker on every poster, from Soft to Rock hard.

## After a loss, and after a win (10.15, 10.16)

- **Nobody gets a hint who hasn't asked for one (10.16).** That is what the owner wants, "the way Angry Birds does it": whoever is stuck goes and gets help. Up to 10.15 there was one on every losing card, one on the pause card, one at the top of the next try, and a tip at the start of half the levels.
- **The button is called Hint,** on the losing card and on the pause card (`hintBtn`, `askHint` in `main.js`), and each tap gives a plainer one. `rungs()` has them in order. A puzzle has three of its own (`hints`), and the last says what to do; its `tip`, which is more of a riddle, comes along with the first. Any other level has its tip, if it has one, and then `advice()`, which looks at what is standing there. So a `tip` is not shown at the start of a level any more: write it as the first hint.
- **`save.told` remembers how far somebody got in a puzzle,** until it is won. After the next loss the first tap shows the same hint again, and not already the next one.
- **What was asked for stays at the top of the level until the next throw** (`#clue`, `clueUp`), and on the pause card as long as it is up there.
- **An arrow over the thing to hit is a hint, too.** Three levels have one (`art10.js`, `art11.js`), and it comes with the first hint: `sim.clue16`. Do it that way in a new level.
- **The epics do the same** (`hint` in `epics.js`): a question mark in the corner from the start of every chapter, and Hint on their own losing card.
- **What stands on the losing card instead** is in `jeers.js`: at random a robot who is still standing and gloats, or a review with one star. `BY` has what each robot says, `ANY` what any of them might, `REVIEWS` and `ABOUT` (about the bunny thrown last) the rest. Nothing comes twice before everything has been up (`save.said`). **No line may give anything away about a level,** or it would be a hint nobody asked for.
- **A new robot needs two lines in `BY`,** and a place in `POSE` if he sticks out of his picture on the card. `tools/t_hints.js` checks the first, and that no round of any level shows a hint by itself.
- **Next goes to the next level that has not been won,** wherever a level was won or skipped for the first time (`nextOn`).
- **The end of a campaign leads on.** The first time, `press.ending` goes to the campaigns, where the one to play next wears a yellow burst (`nextUp`: the first that is not finished; finished means the bosses at 10 and the very last level, `conquered`).

## The Toy box (10.15)

Hats and launchers are in `HATS` and `FORKS` in `main.js`; the expensive ones, and a third shelf called Nonsense, in `app/js/toys.js`: name, price, picture, and what the nonsense does.

- **What it costs.** Everything together is 4,476 hairy balls, and there are 4,500 to be won in the levels, more with secrets and daily forts. So nobody runs out of things to want before the very end. `tools/t_toys.js` checks that it still adds up.
- **Nonsense has a switch** (`save.odd`): googly eyes and mustaches on every robot (`dress`, called at the end of `bot` in `main.js`), a laugh track (`clap`, `laugh`), and hairy balls in gold (`gild`). One thing does nothing at all.
- **A new robot needs a line in `FACES`,** or his eyes go on his chest. `node tools/t_toys.js faces` draws everybody.
- **In a progress code** it is a block of its own in front, `TOYS-`, and only if something of it was bought. Something new goes at the very end of `KEYS`, whichever shelf it is on, or an older code would be read wrongly.

## When a lost game is over (10.1)

Everybody has been thrown, and `Sim.referee` waits for whatever is still going on (`busy`, `X.busy` in every rules file) before it says so. Up to 10.0 a rule could be busy for good, and then the losing card never came. Now a door waits only for as long as something moves in its doorway (`gears2.js`), gas only for as long as it drifts (`parcel_more.js`), and for whatever else there may be, `astir` in `sim.js` has the last word: once nothing in the room has moved for 15 seconds, or a minute and a half after the last throw, nobody waits any more. The longest that everything stands still and something happens after all is 11.5 seconds, so mind that number when you make something that ticks. `tools/stuck.js` looks for games that never end.

## Where the look of the menus is (9.9, 10.5)

Since 9.9 everything outside the levels looks like the packaging in a 1950s supermarket, the "Discount Aisle": the title, the campaigns, the map, every card, the lessons, the lines under the stories and the messages at the top. Since 10.5 that supermarket has been closed for seventy years ("Last Sale"): rubbed enamel, yellowed paper, old boards, and a bare wall where the crowded aisle was. The levels, with their score, buttons and tips, look as they always did.

- `app/css/discount-aisle.css` dresses all of it, and `app/css/last-sale.css`, loaded after it, has the last word: first the colors (`--aisle-…`) and the theme as it was delivered, then, under "Closer to the board the owner picked", what brings the game to that picture. A change to a menu goes at the end of that file. The layout of the menus is still where it was, in `app/index.html` and `app/css/diorama.css`.
- `app/fonts_aisle.css` has its two typefaces, Barlow Condensed and Nunito, as base64. Their licenses are in `app/fonts_aisle.txt`.
- The title is drawn by `main.js`: `shopfront` paints the backdrop (`img/title-aisle.avif`) and `troop` the characters. One bunny stands on the left end of the counter and one robot on the right; the others come by in turn (`LEFT`, `RIGHT`: who and how big; `STAY`, `VISIT`, `WALK`: for how long; `turnOf`: whose turn it is). `COUNTER` is how far down the picture their feet are. `frontDoor` puts up one of the three signs, `img/logo-plain.avif`, `-gold` or `-rainbow`, by what has been won. If a picture is missing, the old title takes its place: the room and the fluffy letters.
- The nine posters are `img/campaign-….webp`, 900 by 520, without a word on them: the name, the numbers and "New" are written by the page, and so are the lid and the side of the carton. `--box`, `--g` and `--t` in `last-sale.css` are the color of a carton, the color it fades into, and the color of its name; a tenth campaign needs a line of its own there.
- The painted pieces are `img/last-sale-….avif` (the button, the labels, the sticker, the plank, the worn edges, the paper of the cards); `Originals/Last Sale/` in the handoff package has what they are made from.
- Every place label on the map has a little drawing at its right end since 10.6: `img/places/<name>.avif`. `SKETCH` in `main.js` says which place has which, in the order of `Levels.WORLDS`. Names of 18 letters and more are set smaller so that they don't run into it (`long`, `longer`), and on narrower screens everything on a label is.
- The launcher icon is `android/res/mipmap-xxxhdpi/ic_dust_up_foreground.webp`, and `…_mono.webp` for phones that color their icons. Every phone makes the size it needs from them (10.0).
- `tools/t_aisle.js` checks the title at six shapes of screen, the three signs, the posters, and what happens when a picture is missing.

## Where the tip and the note sit (8.4)

Two things could stand over a level before the first throw: the tip, a pill at the bottom (no level starts with one since 10.16), and the note beside the launcher that says who is up and what a tap does. Both are plain page elements (`#hint` and `#tag` in `app/index.html`) placed by `app/js/main.js`.

- `seat()` puts the tip into the strip of floor below the line the fort stands on, as low as it has to go, so it never lies over a robot standing on the floor. On the few forts that are too far away for the strip to hold it, it shrinks to no less than 78%. `hint()` calls it, and so does `layout()` when the screen changes.
- `tagAt()` puts the note over the head of whoever sits in the launcher, as a speech bubble (10.15; up to 10.14 it lay beside the launcher, right across the sign in 200 rounds). If a sign, a robot, a switch or a bang crate is up there, it goes beside the launcher instead (`mustSee` says what counts). It waits until the name of the level has left.
- A hint somebody has asked for (10.16) is a third one, `#clue`, at the top between the buttons and the score: `clueUp`. The tip at the bottom is used for other things only since then: how to throw in the very first level, "Wait for it", and how to look around.
- When "Wait for it" comes up while the tap button is still there, `seat()` stands it beside the button. `thumb()` calls it when the button comes or goes.
- `tools/t_tips.js` checks all of it in every level, and since 10.15 also that the note lies over no sign. A new level with something right beside the launcher needs no care: the note steps over it by itself.

## Where the pictures are kept (8.4)

Everything is painted once and kept (`store` in `app/js/art.js`). Each picture remembers the level it was last asked for in. `Art.tidy()`, called by `play()` in `main.js` whenever a level opens, lets go of those that neither that level nor the one before it used, which holds the pictures under about 35 MB however long somebody stays in one place (it used to climb to between 60 and 117 MB over the two rounds of a place; `tools/pictures.js` measures it). `Art.world()` still empties the store when the place changes. A lesson, a story or the title does not count as a level, so going to the guide and back costs nothing.

## The washer and the dryer (10.4)

The two machines on the wall of The Laundry Room are drawn by `laundry.js`, from three pictures in `app/img/` (`laundry-washer`, `laundry-dryer`, and `laundry-bits` with all that moves on one sheet). It only draws. `Art.laundry.paint` puts them into the wall standing still, `Art.laundry.live` draws what moves, once for every picture, and then the machines once more on top, sharper, with a hole for each window. The dryer's window (`Art.SPIN`) is where it always was, because a secret and two stories go by it. If a picture is missing, the old machines in `art.js` are back. The gray machine in Laundry Room 18 is part of that level and has nothing to do with these.

## Who throws up, and when (9.0)

`app/js/puke.js` is all of it. While the player is left to think, every character who is only standing there rolls once, one time in 200 (`ODDS`), and again every ten seconds. That comes to about one in every nine levels. It is never two at once, and never in a lesson, a story, a cutaway or while something is flying.

- `main.js` calls it in a handful of places (search for `Puke`). While somebody is at it, `Puke.look` (bunnies) and `Puke.ill` (robots) give the face, the lean and the squeeze.
- The faces: `Art.face(kind, r, 'sick')` and `'barf'` are made here from each bunny's own; the robots' two are in `robots.js`, like the others. `MOUTH` and `GOB` say where everybody's mouth is.
- The stream falls the way things fall in that place, and lands on whatever is in the way. On a floor it leaves a puddle (kept with the blood, in `stains`), on anything else a mess that goes where the thing goes.
- `sim.js` knows nothing about it. The test scripts switch it off (`window.PUKE_OFF`, set in `tools/pw.js`); `t_puke.js` is the one that tests it. To see it, in the browser's console: `Dust.puke('sling')`, `Dust.puke(0)`, `Dust.puke('bot', 1)`.

## The developer options (8.8, 9.0)

Settings, and seven taps on the version number. For the pin-ups see above. For the levels: "Unlock every level" (`openall`) and "Cutaways every time" (`gagall`), both kept with the settings of the phone and switched off by "Hide developer options". `open` in `main.js` says which levels can be played, and `earned1` which ones could be without the option; a level that is only open because of it starts without its story and lessons (`ahead`).

## Where the characters are

- The bunnies are in `bunnies.js` and the robots in `robots.js`.
- Sudsy, Wedge and Scoop (new in 7.3): their shapes and strength are in `tricks.js`. Wedge's ramp (`ramp` and `glance`) and Scoop's care for whoever he hides (in `knock`) are in `sim.js`. Their intro scenes are in `lessons4.js`.
- Who is introduced a second time, before which level, with which scene and words: `lessons11.js` (10.11). `node tools/meet.js` lists every introduction there is, and says who has been away for 60 levels without one.
- Everybody who only passes through is in `cameos.js`: the giant cat of The Late Show, the house cat, her eyes and her paw, the wind-up whale, the freezer mammoth, the gingerbread man, the sock puppets, the butterflies and the ants. Those with moving parts (the giant cat, the house cat, the whale, the mammoth and the sock puppets) are put together by `Art.act`. The rest are single pictures.
- When and where they turn up is in `main.js` (levels and secrets) and in `scenes.js`, `scenes2.js`, `scenes3.js` and `shows.js` (stories).

## Where the cutaway gags are

New in 8.3: cutaway gags, 60 of them by now. The first 49 ("Macabre Moments") were written by Gemini; their captions were written again in 9.6 and in 10.9. A gag takes about a minute (43 to 101 seconds; the telenovelas of 9.5 are the short ones, under a minute). They cut into the middle of a level. The level holds still behind them and goes on from the very same tick.

- `macabre_player.js` decides when, plays them and makes their noises. `HOME` at the top says which level each gag lives in and on which cue it cuts in there, and who it has to be, if the cue is about somebody (10.9 also for bunnies). **Every gag lives in a level that has its star, in both rounds, except two** (10.9, the owner's wish; `tools/stars.js` checks it). Both rounds of a level share the gag. The first time somebody plays that level it always plays: on its cue, or when the level is over if the cue never came. After that it rests for `REST` (8) attempts at that level, in either round, and from then on it comes with a chance of `AGAIN` (.16) every time the level is played (9.6; before, there was no rest).
- What has been seen is in the saved game, as `gags`, by level code: 1 when the gag has just played there, and one more for every attempt since (9.6; older saves have a 1 for each gag seen, which counts as just played). Progress codes don't carry it, so on a new phone every gag is new again.
- `macabre_stories.js` has the 49 stories, panel by panel. `macabre_styles.js` has the six styles, the characters, the props, the frame, and `drawCaption`, which letters the caption the way `macabre_type.js` says for that gag (9.6, below).
- `main.js` calls them in six places (search for `Macabre`): `play`, `on`, `frame`, `tickBy`, `cutaway` and `cutBack`. A gag never starts while somebody is aiming, nor while a bunny who has been thrown could still be told to use her power (`poised`, 9.6: while she is in the air, and on the ground for as long as she keeps moving; it ends when she has used her power, has lain still for .3 seconds or is gone, which is the rules' own test for whether a tap does anything), a tap turns the page, and the button ("Back to game" since 9.6) and Back end it. Secrets found at that moment are announced afterward (`after`).
- `sim.js` knows nothing about them. Barnaby, who stands at the end of the line in The Casting Couch 13 (`c5`; 3 up to 10.14) until his gag has played, is only drawn (`guest`).
- The scripts switch them off (`window.GAGS_OFF`, set in `tools/pw.js`), because they roll dice and stop the clock. `t_gags.js` is the one that tests them.

**The lead-in (8.5).** A gag no longer cuts in out of nowhere. First the level holds still, the camera pushes in slowly on whoever the gag is about, and the thing that sets it off arrives in slow motion: the cleaver comes down on Barnaby right there in the level. Only then does it cut away.

- `LEAD` in `macabre_player.js` says, for each gag, whom the camera goes to (`who`), what arrives (`prop`) and how (`how`: drop, lower, slide, pop, fly), and how many of the gag's first panels are told right there in the level, with the level as their picture (`say`). The cutaway then begins with the panel after those.
- `main.js` does it: `leadIn`, `leadTick`, `propAt`, `leadProp`, `leadOver`, and `subject`, which finds the robot or bunny in question. The rules stand still all the while, exactly as during the gag.
- The props are pictures in `props.js` (`Art.prop(name)`). Six are painted in code so far: cleaver, gavel, fedora, wig, toaster, ambulance. A gag whose prop has no picture yet gets the push-in without it.
- While a lead-in is on, `Macabre.active` is true and `Macabre.panel` is -1.

**The dream (9.1).** Up to 9.0 the lead-in ended in a hard cut, and so did the gag. Now it goes in and out like a dream on old television. In the order it happens:

1. The camera pushes in on the star of the gag. `k` in `LEAD` names her: a bunny is looked for in the air, on the launcher and in the line, and a robot among those who qualify. If the bunny is one of this level's but has been thrown and is gone, she hops back in from the left, and a robot who has been cleared away rolls in from the right (10.9, `own`). If she is not in this level at all, which only two gags may do, she drops in beside the launcher for it (`cameo` in `main.js`). She is only a picture, like Barnaby: nobody can throw her, and the rules never hear of her. Agent Blowie lands dead on his side (`fall: 'splat'`). Since 9.2 a robot does the same if he is named alone (`k: 'wetvac'`) and not in a list (`k: ['mini']`, which only says whom to look for): the big ones at about half their size, with the face that `face` names, or leaning and leaking (`fall: 'bleed'`).
2. The level starts to ripple, goes soft, and haze closes in on her while a harp runs up the scale (`melting`, .95 of a second, `MELT`).
3. The gag's first picture comes out of the haze (`soaking`, 1.25 seconds, `SOAK`). Its clock runs slowly meanwhile, and its noise, its flash, its caption and its balloons wait until it is there (`soak`, `strike` and `veil` in `macabre_player.js`).
4. When the gag has run to its end, its last picture, without the caption, melts back into the level, where the camera still is (`waking`, `WAKE`), the harp runs down, the star who dropped in goes up in a puff, the camera pulls back to where it was (`PULL`), and the level goes on.

- `dream.js` does it to the picture: `Dream.snap` keeps what is on the screen, `Dream.mix` ripples two pictures into each other. The color of the haze goes with the gag's style (`LOOK`): old paper for the engravings, smoke for the noir, and so on. `look` in `LEAD` picks another one.
- A tap moves it along: the first ends the lead-in, the next goes in, the next clears the haze, and after that every tap turns the page. Skipping gives the same way back in less than half a second, with the controls there at once. A touch during the way back ends it.
- Whoever has told the phone to reduce motion (`calm`) gets no lead-in, no zoom and no ripples, only a plain fade of half a second. Up to 9.0 it cut. The three gags whose first panels are told in the level (1, 2, 4) are told there for them too, since 9.4: the camera cuts to the star and back.
- While the way back is on, `Macabre.active` is already false and `wake` in `main.js` is set. The rules still stand still. Anything new that must not come in between asks for both.
- `tools/dreams.js` photographs how each gag begins and ends.

**Captions (9.6).** Up to 9.5 the caption sat in a box along the bottom, in one of the six styles, and mostly said what the picture showed. Now:

- The words: one or two whole sentences that tell the story in the gag's own voice, and read from first to last are a story (10.9). `''` is a panel without one, `\n` breaks a line. They are in `macabre_stories.js`, beside their panels.
- The lettering: `macabre_type.js` has an entry for each gag: typeface, colors, an outline or a box behind the words, where it sits (`at`: `b`, `bl`, `br`, `t`, `tl`, `tr`), and exceptions for single panels (`panels`). The top of that file explains every setting. `drawCaption` draws it. A caption that would land on a speech balloon goes to the next place in its list (`or`), or to the bottom, where balloons never are.
- The typefaces: `app/fonts_gags.css`, 36 families as base64 like the game's own two in `fonts.css`, .8 MB. `tools/gagfonts.js` builds it from npm's `@fontsource` packages and writes who drew each one into `app/fonts_gags.txt`; `tools/slim/fonts.py` then leaves only the letters the captions and the pictures of the bonus levels use (10.0, 10.1). A caption or a picture with a letter nobody has used before needs both again. The player asks for a gag's face when its level starts (`face`), so it is there in time.
- How long a panel stays (`long` in `macabre_player.js`). Its `dur` is the time its picture had in 9.5; for the first 49 gags that was mostly the time the long caption of then took to read, and 9.6 wrote those times into the stories. A picture now stays `SLOW` times that, 15% more (which alone never takes it past `MOST` seconds, though never below what it had), and at least `LOOK` seconds plus the time it takes to read its caption and its balloons at `CPS` letters a second; the balloons were never counted before. So no picture stays a shorter time than it did, the first 49 gags have 16% more for each picture on average, and the telenovelas, which have the most to read and had the least time, half as much again. A balloon that comes or goes in the middle of a panel does so later, by as much as the panel is longer. The paper theater keeps its own time; the film gets a moment after its last drawing.
- How the camera moves (`glide`, 10.9): one that pulls back or wanders does most of its way early, so that what it uncovers stays long enough to be seen; one that closes in goes evenly.
- The camera's floor: most pictures are taller than 16:9 because a plain strip was added under the painting, which the old box covered. The camera now stops at the foot of the painting (`floor` in `macabre_player.js`); four pictures that were painted tall say so in `macabre_art.js`.
- `Reference/Captions in 9.6.md` in the handoff package says how the captions are written, and has the lettering of each gag with the reason for it.

**The telenovelas (9.5).** Gags 50 to 60 are little soap operas in Spanish, one for each of eleven levels in Total Rectall, Nice Package and The Shag Lodge. Their stories are in `macabre_novelas.js`, which adds them to the list that `macabre_stories.js` makes and so has to load after it and before `macabre_player.js`. Everything else is where it is for the others: `HOME` and `LEAD`, `macabre_art.js`, `js/music/`. They are Spanish on purpose and are not translated, so a spell checker or a change of wording should leave them alone. `Reference/Telenovelas.md` in the handoff package has every line with its meaning in English.

**Painted panels (8.5).** The gags' pictures are drawn in code by `macabre_stories.js`, and they are rough. A painted picture takes the place of a panel, one by one: list it in `app/js/macabre_art.js`, which explains the format, and let `tools/slim/stills.py` make the small version for `app/img/gags/`; the format says (where the camera starts and ends on the picture, and where the balloons and the bang go). The words stay with the game: captions, balloons and bangs are still written by the code, so a painted picture must have no lettering in it. A panel without a painted picture is drawn as before. All 60 gags are painted, 433 panels, 33.7 MB with the film (129 up to 9.9): 50 to 60 since 9.5, 1, 2, 3, 5, 8, 9, 12, 17, 21, 22, 23, 34, 44 and 49 since 9.1, 6, 13, 18, 24, 27, 28, 35, 38 and 41 since 9.2, and the other 26 since 9.4. The only panels without a picture are the four that are told in the level itself. (`Reference/Painted gags.md` in the handoff package has the list, and says how to put more in.) A panel can also move (9.2): `cast` and `act` make a paper theater of cut-out pieces, as in the last scene of gag 38, where a giant foot comes down, `film` plays a video, as in the bike slide of gag 40 (9.4; a video since 10.0, `js/film/`, made by `tools/slim/film.py`; `follow` keeps it in step with the gag's clock), and `hits` are noises and jolts in the middle of a scene. The top of `macabre_art.js` explains them. A picture is fetched one panel ahead and let go of afterward, so never more than two are held; if one is late, the picture before it stays on the screen a moment longer.

## Where the pin-up breaks are (8.8)

Every 10 to 40 minutes of play, 20 on average, one of seven paper cutout pin-up girls stops the game and sends the player away from the phone to do what her sign says. The game holds still until the button is tapped.

- `app/js/girls.js` is all of it: when, who, what she says and what is on her sign (`GIRLS`), where things are on the pictures (`PICS`), how often (`LEAST`, `MOST`) and how loud (`VOICE`, `BETWEEN`, `UNDER`). `app/css/girls.css` has the looks. The pictures are in `app/img/girls/`, the voices and songs in `app/js/girls/`, one file for each girl, loaded when she is due and let go of when she leaves.
- `main.js` calls it in a handful of places (search for `Girls`). `frame` returns right after `Girls.tick` while one is on, which is what freezes everything. `busy` in `Girls.init` says when she has to wait: a finger on the screen, a cutaway gag, the last moment of a level, the winning card still counting, a message at the top, somebody typing.
- She keeps away from the cutaways (9.6, `clash` in `main.js`): if her time comes up while a gag is waiting to play in the level, is on, or ended less than `GAP` (20) seconds ago, the gag goes first and she is put off (`held`) until that level has been won or skipped, or the player has left it. Losing it and trying again does not let her in. And a gag whose cue comes within `GAP` seconds of her leaving waits that long, unless the level is over. `t_apart.js` tests it.
- A message, a prize or a story that comes up on a timer while she is on waits until she has gone (`untold` and `afterHer`).
- `Sound.hush()` silences the game's own sound meanwhile. Her voice and her song go past it.
- Settings has two switches, Pin-ups and Audio. Tapping the version number there seven times opens the developer options: one every minute, or any girl right now. Who has been is kept with the settings, the clock is not.
- `sim.js` knows nothing about any of it. The test scripts switch it off (`window.GIRLS_OFF`, set in `tools/pw.js`); `t_girls.js` is the one that tests it.

## Where the blood is (8.5)

Up to 8.4 every robot bled every time it was hit. Now a knock-out is usually just a knock-out, and once in a while one erupts, so that it comes as a surprise.

- `GORE` in `main.js` has the numbers: after an eruption the next 4 to 9 knock-outs stay dry, then each has a chance of .22 (a boss .5). Three eruptions in ten throw out something that makes no sense (a hand, a foot, an eyeball, teeth, a string of sausages, a brain, a fish skeleton), and now and then one of those comes out with no blood at all. `fate` decides, `erupt` and `oddOut` do it. A robot that is only hit gives off sparks.
- An eruption is a burst from the top of the robot (`crown`), drops that fly and leave splats where they land (`gout`, `stain`), a pool that spreads, arms, splats on the camera that run down the glass (`lens`), and a robot that goes on pumping for a few seconds (`spurt`). The robots nearby look shocked.
- The pictures are in `gross.js`: `Art.drip`, `Art.blot`, `Art.pool`, `Art.gush`, `Art.oddity`, `Art.arm`. Each is painted in code, and each can be replaced by a painted one from a sheet: `SHEETS` at the end of `gross.js` lists image files in `app/img` and where each picture sits on them. The props of the lead-ins come from the same sheets (`prop-cleaver` and so on).
- None of it is in `sim.js`, and none of it uses the dice the rules use. Never more than 250 specks at a time (`drop`, `limbs`), because the game draws at most 320 and scores and shouts need their share.

## The repainted things (10.7)

Fifty pieces are pictures now instead of drawings made by code: seven backdrops (the moon, the reef, the deep end, the city, the freezer, the canyon, the wet bar), and planks, crates, boats, ground, buttons, water, gas, carpets and the like.

- `app/js/repaint.js` has all of it. It puts itself round the old painters, which stay where they are and take over if a picture is missing. The pictures are in `app/img/repaint/`, 1.2 MB.
- It only draws. What a piece weighs, where it stands and what it does is none of its business.
- `tools/slim/repaint.py` makes the pictures from the paintings at full size, which are in the handoff package (`Originals/Repainted things/`), and writes down where each was cut (`AT`).
- `tools/t_repaint.js` is the test.

## How the app stays small (10.0)

Up to 9.9 the app weighed 180 MB. 10.0 made it 72.0, with what came since it is 83.0 (10.14), and it may weigh 94 at most. The owner set that limit; it stands in `tools/budget.json`, and `android/build.sh` ends by weighing the app (`tools/weigh.js`) and stops above it.

- **Whatever is added goes in small.** `tools/slim/` has a tool for each kind of thing: `stills.py` for the pictures of a cutaway, `cutouts.py` for see-through ones and for whatever is shown at one size, `film.py` for a scene that moves, `voices.py` for the pin-ups, `fonts.py` for the captions' typefaces. `tools/music/` does the tunes. Each explains itself at its top; they need Python with Pillow 12 or later, OpenCV and numpy, and some of them ffmpeg.
- **Never start from a picture or a recording that is in the game:** it has been squeezed already. The full-size originals of everything up to 9.9 are not in here; the owner has them.
- The pictures are AVIF, which every web view since 2021 can show (the menus need one from late 2022 anyway). What was so fine that it got lost, crayon wax or paper grain, is put back by the phone: the files hold a recipe for it.
- A cutaway is never shown narrower than 2:1 (`NARROW` in `macabre_player.js`), because what no phone shows of a painting has been blurred away.
- `tools/lean.js` takes the comments out of the copy of the code that goes into the app. Write as many as you like.
- `Reference/Keeping the app slim.md` in the handoff package has the whole story: every step with its numbers, what a new picture or tune may weigh, and what was tried and didn't help.

## Where the music is

`app/js/music` has one recorded tune for each of the 36 places (one and a half to three minutes each), thirteen for the bonus levels (`b13…`, 10.1), one for each of the six epics (`ep_…`, 10.12), a quiet tune for each campaign's map (`m_house`, `m_far`, `m_tide`, `m_tv`, `m_yard`, `m_fridge`, `m_mars`, `m_mail`, `m_lodge`), the theme song (`theme`), a winning sting for each campaign (`win` for The House, then `win_far`, `win_tide`, `win_tv`, `win_yard`, `win_fridge`, `win_mars`, `win_mail`, `win_lodge`) and the losing sting (`lose`), as Opus audio inside small script files. `app/js/music/CREDITS.txt` names the instrument set that was used and its license.

- The notes are in `tools/music/score.py`, and those of Total Rectall in `tools/music/rectall_music.py` (8.9; how to record them is at the top of that file). Those of Nice Package are in `score_mail.py` and those of the lodge in `lodge.py`; `score.py` picks both up with its last lines (9.3). `SONGS` holds each place's grooves, chords, bass lines and hooks. `MORE` holds what the long versions added: a third section, a riff, who takes the solo, the kind of drum break and the `form`. `MENUS` holds the theme and the six map tunes. `STINGS` holds the winning stings of five campaigns; The House's and the losing one are written out in `sting()` in `band.py`.
- A form is a row of four-bar blocks, such as `in A1 A2 B1 brk rf C1 so dn bld A3^2`. `BLOCKS` in `score.py` says what each block is (`brk` a drum break, `dn` a breakdown, `bld` a build-up, `so` a solo, `rf` the whole band on one riff, `^2` two semitones up, and so on). To rearrange a tune, edit its form.
- `tools/music/band.py` plays the score into `.wav` files, with a `.json` beside each that lists what happens when. `tools/music/slim.py` does that and packs them for the game (10.0; before that `pack.py`, which still does the stings). `tools/music/look.py` draws a picture of a recording.
- Inside the Android app the theme song starts with the title, a third of a second after it is up (8.4). The app allows a page to make sound without a touch and says so with `loud()` in `MainActivity.java`; the last lines of `app/js/main.js` ask. In a browser the first touch starts the sound, because a browser allows nothing else. The test scripts' stand-in for the app has no `loud()`, so in them, too, sound starts with the first touch; `t_music.js` tries both.
- What plays where is in `app/js/main.js`: `SONG` (places), `MENU` (campaign maps), `THEME` and `tune()`. Loading, looping and picking a tune up where it stopped are in `app/js/sound.js`, under "the soundtrack". So is how loud a sting is (`LOUD`): about 1 dB under the music of a level. `tools/loud.js` measures that at the game's output; run it after changing `LOUD`, the music volume (`MUS`) or a sting.

To record a tune again after changing its notes, or a new one (about three minutes each; `fluidsynth`, `fluid-soundfont-gm` and `ffmpeg` from Ubuntu, `numpy scipy numba mido zimtohrli` from pip):

```
python3 tools/music/slim.py add couch           # or several: ... add couch theme mac_52
```

It plays the notes, packs the recording at the lowest rate that still sounds good (10.0; "How the app stays small", above) and puts it into `app/js/music`. The telenovelas' tunes, `mac_50` to `mac_60`, are in `score_novelas.py` and work the same way. So are those of the bonus levels, in `bonus_music.py` (10.1). `slim.py record` does all 70 at once, well over an hour on two processors, and `slim.py finish` checks them and makes a listening test. `quick.py` makes the band twice as fast without changing what it plays, and `known.json` says how long every tune has to be.

The stings are made the old way: `python3 tools/music/band.py /tmp/stings win_far win_tide win_tv win_yard win_fridge`, then `python3 tools/music/pack.py /tmp/stings app/js/music`. `win.js` and `lose.js` are the recordings from before 7.6 and need not be made again.

The other gags' tunes are `mac_01` to `mac_49`. They came as finished recordings, not from `score.py`, and were packed with `python3 tools/music/pack_gags.py <folder of .wav files> app/js/music`, which brings them to the game's level first. The `.wav` files are not in here (31 MB); they are in the owner's "Dust-Up Macabre Moments" package.

Each tune takes about 2 GB of memory while it is being mixed, so record two at a time at most.

## Test scripts

They need Node and, for the ones that open the game in a browser, Playwright. Five files are not tests but what the others stand on: `pw.js` (the simulated phone), `drive.js`, `player.js` (the automated player), `saves.js` (made-up saved games) and `listen.js`.

| Script | What it checks |
| --- | --- |
| `quick.sh` | **The check for an ordinary update,** about five minutes: `bash tools/quick.sh <app folder of the version before> [what you changed]`, with the names of tests (`t_lava`), the codes of levels (`c5 k7`), or both. It says how long it will take and stops if that is more than 30 minutes (10.3) |
| `check.sh` | The full sweep of the whole game, 40 minutes to two hours, only when the owner has said yes to it: `ASKED=1 bash tools/check.sh <app folder of the version before> [forts you rebuilt]`. Without any forts named it expects that none changed, unless there are new batches of rebuilt forts (all of them since 9.8, not only the last), and tries every level that has its ways to win written beside it: the clockwork, the tightened ones and the three newest campaigns |
| `pack.sh` | Puts the handoff package together, one file with the finished app in it (9.7), and checks that it is complete |
| `github.js` | Brings a local clone of this repository in line with the project and the finished app, without the signing key: `node tools/github.js <clone> <Dust-Up.apk>`. It only copies; committing and uploading are separate. With `release` behind it, for an app over 100 MB, it leaves the app out (9.3) |
| `codes.js` | Which level is which: `node tools/codes.js attic 12` gives its code, its name, the names it had up to 8.0 and from 8.1 to 8.4, the number it had up to 10.14, and the file it is built in |
| `climb.js` | Does every place get harder as it goes? The levels in their order, with how many tries each takes, the steps that are too steep, and the last bosses who are easier than what comes before them. `measure c5` in front measures a level again (10.15) |
| `lab.js` | The workbench for designing a fort as a puzzle: try any throw, map what every angle does, find shortcuts and secrets, measure the written ways to win, film them. The top of the file lists everything it can do |
| `t_gags.js` | Each of the 60 cutaway gags cuts into its level the first time, in both rounds, the level ends the same as without it, and after that it rests for eight attempts and then one play in six gets it (9.6). Since 9.6 also that none cuts in while a thrown bunny still has her power to use. Since 8.5 also that each opens with its lead-in in the level and cuts away at the right panel. Since 9.1 also that the camera goes to the star, that it melts in and back out, and that every picture that is listed is there. Since 9.2 also that a scene with moving pieces moves, and that a film runs through. Since 9.4 also that no panel is left with its old drawing, and that the openings told in the level work without motion. Since 9.5 also that every gag's tune loads and plays. Since 9.8 it plays the written way where luck finds no win. Also skipping, Back, leaving the app, music and old saves |
| `when.js` | When does a cutaway cut in, second by second, against the written ways to win: `node tools/when.js f15,f15r`. For a level with a gag that has been rebuilt: the cue may still come, but at the one moment that has to be timed (9.8) |
| `t_girls.js` | The pin-up breaks: when they come and who, that the level holds still and goes on, that nothing said meanwhile is lost, both settings, the developer options, and every girl in every pose on nine shapes of screen. About five minutes, and part of `check.sh` (8.8) |
| `t_apart.js` | A pin-up girl and a cutaway keep apart (9.6): she is put off while one is waiting, on or just over, until the level has been won or skipped or the player has left it; a loss and another try don't let her in; and a cutaway waits behind a girl who has just left. Half a minute |
| `sheet_gags.js` | Every panel of the gags as it looks in the game: `node tools/sheet_gags.js <out folder> [regex] [WxH]` |
| `t_cartoon.js` | Saturday Smut: one beat to a fall. Things tumbling down steps, bunnies who bounce, run off a ledge, and run off two. Add `--sweep` for 34 throws in every round. Set `APP` to an earlier app folder to compare (9.0) |
| `t_mail.js` | Nice Package from an empty shelf to the last trophy: stories, lessons, all 160 rounds won the way they were meant to be, trophies, stamps, secrets, and the code for another phone. In `check.sh` (9.3) |
| `t_lodge.js` | What there is to win and to find in The Shag Lodge, the twenty levels to a place in Total Rectall, the rainbow title, and what somebody is told who has been playing 9.2 or 9.6. In `check.sh` (9.3) |
| `t_epics.js` | The epics in the real page: every chapter of both rounds, coming back in the middle, losing, pausing, the Back gesture, fingers, an old save, screens of every shape, and that nothing of the old game lives in a level that is an epic. Under a minute, and in `check.sh` (10.12) |
| `epic_ways.js`, `epic_shots.js` | The written ways through the 36 chapters, exact and with an unsteady hand, without a screen; and pictures of any moment of an epic (10.12) |
| `t_repaint.js` | The repainted things: that all 54 pictures load, that each is used, that everything they cover looks different from before, and that the old drawings take over without an error when the pictures are missing (10.7). Half a minute |
| `t_lava.js` | The lava lamps, in every level that has one, both rounds: that each has its platform, that nothing of a lamp is in front of whoever rides it, that the wax never jumps and no blob leaves the glass, that the platform is painted where the rules have it, and that the shows in which they are ridden play. With the name of a picture behind it, it leaves a sheet with all of those levels; with `ALL=1` in front, it does it with every prize won. Half a minute, and part of `check.sh` (10.3) |
| `t_laundry.js` | The washer and the dryer in The Laundry Room: that the dryer's window is where the secret and the stories expect it, that the rest of the room looks as it always did, that nothing moves outside the two windows, that the clothes never jump, that every round there opens, and that the old machines come back when a picture is missing. With the name of a picture behind it, it leaves a sheet of six moments. Ten seconds, and part of `check.sh` (10.4) |
| `t_rectall3.js` | Levels 11 to 20 of Total Rectall: what they say, and a player who has won the first ten of every place goes through all eighty rounds of them. In `check.sh` (9.7) |
| `after.js` | Does a level play the same in the page as in the scripts? In the page the place of everything that moves is written back after every step, and a rule that trips over that works in every script and goes wrong on the phone. Every written way and some random games, both ways: `node tools/after.js "sh7\d" 6`. In `check.sh` (9.7) |
| `practice.js` | How many tries does somebody need who has understood what to do but has to get a feel for it? (9.7) |
| `shortcuts.js` | Is there a way to win with fewer bunnies than the written ones? It tries on purpose what luck only finds by accident. Worth running on every new puzzle (9.7) |
| `meet.js` | Every introduction with the level it stands in front of, bunnies who stay away for 60 levels without a new one, how each scene comes out, and whether anybody is out of the picture or behind the card (10.11) |
| `t_meet.js` | The introductions: every card has two lines at most, nobody is introduced twice in the same words, who comes back does so once and only for somebody who knows them, the taps, the bunny guide. In `check.sh` (10.11) |
| `filmway.js`, `lessonfilm.js` | A written way to win, or a lesson with its card, played in the real page, as a strip of pictures (9.7) |
| `t_puke.js` | Stress vomit: how often, when not, everybody who can, in every place, being interrupted, and that the same throws come out the same with and without it (9.0) |
| `t_dev.js` | The two developer options for the levels, on a new phone and on an old one, and the marks on the map (9.0). Since 10.1 also that all 48 bonus levels open with it, one by one, and are locked again without it |
| `t_bonus.js` | The bonus levels: each can be won, comes out the same when it is played again, is not won by throwing at random, ends by itself, opens with what it should and with nothing less, and comes along in the progress code; and what is hidden can be found. A minute or two, and part of `check.sh` (10.1) |
| `t_pop.js` | The pop-up for a bonus level that has opened: that it comes over the winning card, in a level, on the map and in the next level, one page for each, and never over anything else; that the level behind it ends as it would have; and that all 48 fit on seven shapes of screen. Five minutes, or one with `quick` behind it. In `check.sh` (10.2) |
| `pilots13.js` | Somebody for each bonus level who knows how it is done but whose hand shakes: `node tools/pilots13.js bx7 40`. For when one of them is changed (10.1) |
| `stuck.js` | Does every lost game come to its end? Somebody throws anywhere and taps whenever, in both rounds of every level, and it says where the game never ended and where it took long: `node tools/stuck.js "^tr" -n 40`. With `-app` behind it, in another version. In `check.sh`, six games each (10.1) |
| `t_lines.js` | The written ways to win of the clockwork forts work in the real page too, with the same score, and can be watched again |
| `wait.js` | The same for forts where it matters when something is thrown: every angle after a wait, or one throw after every wait |
| `dull.js` | Which forts are the dullest, and so the next to be rebuilt. The survey it reads is in `survey/` |
| `ways.js` | Every game the automated player wins by luck on one fort, as the throws it took: ways in that nobody planned (8.7) |
| `xray.js` | The real picture of a fort with the outlines of what the rules see laid over it, at any moment of any throws. The two can disagree without a single test noticing (8.7) |
| `idle.js` | Nothing falls, breaks or gets knocked out in any fort when the player does nothing, before a throw or after one that touches nothing |
| `idle_page.js` | The same, in the real page |
| `still.js` | No fort falls apart before the first throw |
| `t_end.js` | The ending waits for anything that is still rolling, and only for that |
| `proof.js` | Every fort can be won, can earn three pompoms and its star, and its hidden item can be reached |
| `days.js` | Every Fort of the Day stands, can be won, and can earn three pompoms |
| `hard.js` | Every fort can still be won on Hard. The player gets 600 tries, and sometimes waits in the second half of them (8.7); where a way to win is written beside the fort it is 150 (9.3). If luck never wins, the written ways are thrown with an unsteady hand, and it says which forts need them and which of those they win less than half the time |
| `every.js` | Every fort opens, draws and plays without errors in the real page |
| `t_code.js` | Progress codes come back as they went in, also with everything in them there is to have (9.3), and codes from an older version still work |
| `t_update.js` | Installing this version over an older one keeps everything, and a new phone starts from nothing |
| `twins.js` | Every fort is the same in the page as in the scripts, so what the scripts prove holds in the game |
| `keep.js` | Progress is kept between visits, and a new player starts from nothing |
| `remix.js` | Finds a Round 2 fort for every level that stands, can be won and looks nothing like Round 1 |
| `tune.js` | Sets how tough the robots in the big builds have to be |
| `numbers.js` | Plays every fort many times and sets the pompom scores and stars from the results |
| `compare.js` | What changed since an older version, fort by fort, and that everything else still plays exactly the same. Run it after any change to the rules. A fort where only the words on a sign, a label or a letter block changed is listed apart, and is played like the unchanged ones |
| `clash.js` | Names that two parts of the game both use: building tools made twice, kinds and robots a later file replaces, properties two sets of rules read, events two of them send, and level names used twice. Run it after putting in anything that was made elsewhere. In `check.sh` (8.9) |
| `names.js` | The same for what one sees and hears: which script takes a picture, a sound, a lesson or a scene that an earlier one had made. `node tools/names.js <the untouched app folder>` only names what is new (9.3) |
| `wide.js` | Like `compare.js`, but several games on both rounds of every level, 2,916 of them: `node tools/wide.js <the untouched app folder>`. For when something new has been hung into the rules (8.9) |
| `looks.js` | Draws every level in this version and in an older one, and names those that look different (8.9) |
| `sheet.js` | Draws any set of forts as one picture, to look them over |
| `throw.js` | Films single throws in the real game, to see whether a trick really happens |
| `strip.js` | Films the liveliest moments of a won game |
| `overlap.js` | Nothing important sits under the score or a button |
| `t_tips.js` | The note over the launcher covers no robot, switch, bang crate or sign, in any level, and "Wait for it" never lies under the tap button. In `check.sh` since 8.4. Name more screen sizes behind it to try those too |
| `t_music.js` | The right tune plays on every screen, a tune picks up where it stopped, every recording loads, a win plays its campaign's sting, and inside the app the theme starts by itself |
| `loud.js` | How loud the winning and losing stings come out of the game against the music of a level |
| `t_hints.js` | No hint without asking: every round of every level is started, lost and asked for hints. And the lines on the losing card: every robot has his own, none is too long, none comes back before its time (10.16) |
| `t_toys.js` | The Toy box: everything in it has a picture, can be bought for what it says and not for less, is switched on and off, and comes along in a progress code. With `faces` behind it, every robot in googly eyes on one sheet (10.15) |
| `t_aisle.js` | The Discount Aisle menus: the title and its three signs, nobody on it behind a button, nine posters, the typefaces, and the old title when a picture is missing. In `check.sh` (9.9) |
| `t_menus.js`, `t_flow.js`, `t_touch.js`, `t_sizes.js`, `t_scenes.js` | Menus, playing, touch, screen shapes and stories |
| `career.js` | Plays a whole campaign from an empty save: `node tools/career.js 7`, counted from 0, and `two` behind it for Round 2 |
| `pictures.js` | How many megabytes of pictures the game holds while somebody plays level after level in one place (8.4) |
| `signs.js` | Every word painted on a sign, a book, a box or a tin, with how tall its letters come out on a phone, smallest first. For when painted words are rewritten (8.4) |
| `strings.js` | Everything a player can read, file by file, for reading through. `node tools/strings.js spell` lists the words a spelling checker does not know. Needs `acorn`, and `aspell` for the spelling (8.4) |
| `comments.js` | Finds a `//` comment that swallowed code: `node tools/comments.js <the untouched app folder>` goes through every comment that is new since the version before and prints the ones with code in them, with LOOK in front (`all` behind it prints every new one). A `//` in the middle of a long line comments out the rest of it without any error. Run it before you test. Needs `acorn` (8.4) |
| `monkey.js` | Taps at random for as long as you like. With `GAGS=1` before it, on levels with a cutaway gag, and with the gag every time (9.1). With `ONLY='sh[0-9]+'` before it, only on levels whose code fits, and with `BREAKS=1` a pin-up girl comes every minute and people are sick (9.3) |
| `together.js` | Everything at once: each level is played the way it was meant to be, and right after the last throw every robot in it erupts and a pin-up girl stops the game. It has to end as it does without all that: `node tools/together.js "sh\d+r?" 5` tries every fifth round (9.3) |
| `weigh.js`, `budget.json` | What the app weighs, part by part, beside what it was in 10.0, and what stands out. The limit, 94 MB, stands in `budget.json`. With two apps, what changed between them. At the end of `android/build.sh` (10.0) |
| `lean.js`, `lib/acorn.js` | Takes the comments out of the code that goes into the app, and proves that nothing else has changed. In `android/build.sh` (10.0) |
| `slim/` | Makes the small versions of pictures, films, voices and typefaces: "How the app stays small", above (10.0). `slim/made.json` lists how each cutaway picture was made |
| `clip.js` | One scene of a gag as a little film with its sounds, for something that moves: `node tools/clip.js out.mp4 mac_38 7` (needs ffmpeg, 9.2) |
| `early_late.js` | Every panel of a gag early and late, with its words: `node tools/early_late.js <out folder> 4,7,40` (9.4) |
| `gagfonts.js` | Builds `app/fonts_gags.css`, the typefaces the cutaways' captions are set in (9.6), and `app/fonts_gags.txt`, who drew them: `npm install` the `@fontsource` packages it names at the top into some folder, then `node tools/gagfonts.js <that folder>/node_modules`. Only needed when a gag gets another typeface |
| `stars.js` | Is the star of every cutaway one of the characters of its level, in both rounds? With a number behind it, it also plays each of those levels that many times and says whom the camera found (10.9) |
| `dreams.js` | How a cutaway gag begins and ends in its own level, six pictures to a gag: `node tools/dreams.js out.jpg 1,2,44 [one\|two]`, or `all` (9.1) |
| `shots.js` | Photographs the game at chosen moments, several to a sheet: `node tools/shots.js out.jpg 3 jobs.json [width]`. For anything that moves: an eruption, a lead-in, a gag. The top of the file says what a job looks like (8.5) |
| `refsheet.js` | Makes the pictures to hand to whoever paints something for the game (Gemini, ChatGPT), so that it matches: every bunny and robot on one sheet, and the game in play without its buttons. `node tools/refsheet.js <out folder>` (8.5) |
| `castsheet.js`, `botsheet.js` | A big reference sheet of just the bunnies, or just the robots, in one gag, to hand to whoever paints it (handoff 12) |
| `act.js` | Screens and menus: opens whatever a list says and photographs it, `node tools/act.js jobs.json out.jpg 2`. `HANDOFF.md`, "Make a change", has an example |
| `room.js`, `sheet_scenes.js` | The painted backdrops of the rooms, one picture each (`node tools/room.js 0,5,12 <folder>`), and stories and shows as a sheet, by their numbers (`node tools/sheet_scenes.js 51-54 out.jpg`). For when backgrounds are repainted |
| `effects.js`, `hear.js` | How loud a sound effect made on the spot is and how long it lasts, next to one that has been there for years: `node tools/effects.js '["bell"]' '["clang"]'`. `hear.js` lists every effect the game asks for |
| `same.js` | The same throws always come out the same |
| `shotpanel.js` | One panel of a gag as a phone shows it, with its caption and balloons, at the seconds you name (handoff 12) |
| `reword.js` | Changes what the game says, by a list of old and new lines, wherever the old line stands as a string: `node tools/reword.js <app folder> <list.js> [--dry]`. It is how 8.5 put the names back. Needs `acorn` (8.5) |
