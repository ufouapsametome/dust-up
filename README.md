# Dust-Up 8.4

Dust bunnies against the robot vacuums. A slingshot game for Android phones.

**For adults.** Since 8.1 everything the game says is crude on purpose: swearing, sex jokes, toilet jokes and cartoon blood from start to finish. It is not a game for children. Version 8.0 was the last clean one.

## Download and play

**[Download Dust-Up.apk](https://github.com/ufouapsametome/dust-up/raw/main/Dust-Up.apk)** (version 8.4)

1. Tap the link on your Android phone and let the file download.
2. Open the downloaded file. If the phone says it can't install apps from this source, tap **Settings**, turn on **Allow from this source**, and go back.
3. Tap **Install**.

It needs Android 8 or newer and doesn't run on iPhones. The game starts from the very beginning, and progress is saved on your own phone. To update later, download it again and install it over the old one. Deleting the game first deletes your progress.

The rest of this page is for changing the game.

## The names changed in 8.1

8.1 rewrote all the writing a player sees and renamed every level, place, campaign and bunny (The House is The Shithole, Fort of the Day is the Daily Dump, pompoms are hairy balls, Fluff is Fluffer, and so on). Nothing under the hood was renamed: the level codes, the file names, the names inside the code and the notes below still use the old words. `node tools/codes.js` finds a level by either name and prints both; the old names are kept in `tools/names80.js`.

The pictures 8.1 added are in `app/js/gross.js` (what floats in the bath, and the arm a robot loses) and are drawn by `main.js` (`floaters`, `bleed`, `limbs`, `spurt`; the brown water of one level is `spicy`). They are pictures only: the rules in `sim.js` know nothing about them, so nothing plays differently.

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

When forts are rebuilt, old scores on them stop making sense. Every batch of clockwork forts takes care of that itself: the last line of its file, `Levels.batch(12, CLOCK)` in `clock4.js`, says which `GAME` it came with. The fourth batch of clockwork forts came in 8.0 (12), and the first twelve tightened forts in 8.2 (13, `tweak1.js`). If there is ever another batch of either, give it the next number (14) and nothing else has to be done: old scores on those levels make way for the first new win, the map marks them New, a note on the map says how many levels have been rebuilt, losses on them are forgotten, and progress codes from older versions go on working. Everything won stays won. Somebody who skips a version gets the changes from every version they missed.

## Where the forts are

- Round 1 forts are in `levels.js`, `space.js`, `tide.js`, `tv.js`, `yard.js`, `fridge.js` and `more1.js` to `more6.js` (all in `app/js`).
- The 24 big builds (the trains, the ice castle, the volcano and so on), for both rounds, are in `show.js`. Their moving parts are in `wild.js` and their artwork in `art4.js`.
- The 8 giant builds added in 7.5, for both rounds, are in `show2.js`. Their moving parts are in `wild2.js` and their artwork in `art5.js`. How tough their robots are is written beside each one (`tough`), not in `data.js`.
- **The clockwork forts**, added in batches from 7.7 on, are in `clock1.js` to `clock4.js`, both rounds of each side by side: 24 levels, six to a file. Each batch takes over from ordinary forts with the same codes. Everything about such a fort is written beside it: its bunnies (`q`), how tough its robots are (`tough`), its star (`star`), the points for two and three pompoms (`pom`), three hints for after a loss (`hints`), and the ways through that are known to work (`lines`). `data.js` has no say in them. Their moving parts are in `gears.js` and `gears2.js` to `gears4.js` (a batch that needs new ones adds a file, loaded straight after the last) and the pictures of those in `art6.js` to `art9.js`. Ways to win that nobody would guess are in the comment above each fort.
- **The tightened forts**, added in 8.2, are in `tweak1.js`: twelve ordinary forts, both rounds of each, that kept their names and most of their furniture. What changed is where things stand, so that the idea each one already had is now the way through it. The file is laid out like `clock1.js`, uses no new parts, and `Levels.built` counts it like a batch of clockwork, so every test script picks it up by itself. The comment above each fort says what was wrong with it and what was moved.
- Round 2 forts are built by `round2.js` from the plans in `plans.js`. `TWO` in `data.js` says which plan, which numbers, which bunnies and how tough the robots are for each fort. Changing `plans.js`, `round2.js` or the look of a place in `STYLE` changes the Round 2 forts, so run `tools/remix.js` again afterwards. So does rebuilding a Round 1 fort, for that level only. `ALSO='lv.bots.some(o => o.k === "wedge")'` in front of the command asks for something particular in the new fort.
- `data.js` holds only numbers that the scripts found, plus the star challenges of the 8 giant builds, which were picked by hand from what `numbers.js` measured. Running `numbers.js merge` over those levels may replace them.
- Star challenges are one per fort, in `CHAL` (Round 1) and `CHAL2` (Round 2) in `data.js`. What each kind means and says is in `GOALS` in `sim.js` (a few more are in `tricks.js`, `wild.js`, `wild2.js`, `gears.js` and `gears4.js`). Only use things a player can see for themselves. "Roll into a robot" was retired in 7.4 because nobody could tell what counted.

## Where the tip and the note sit (8.4)

Two things are written over a level before the first throw: the tip, a pill at the bottom, and the note beside the launcher that says who is up and what a tap does. Both are plain page elements (`#hint` and `#tag` in `app/index.html`) placed by `app/js/main.js`.

- `seat()` puts the tip into the strip of floor below the line the fort stands on, as low as it has to go, so it never lies over a robot standing on the floor. On the few forts that are too far away for the strip to hold it, it shrinks to no less than 78%. `hint()` calls it, and so does `layout()` when the screen changes.
- `tagAt()` keeps the note above the floor line, so the two cannot meet, and lifts it over a robot, a switch or a bang crate that stands right beside the launcher (`mustSee` says what counts).
- When "Wait for it" comes up while the tap button is still there, `seat()` stands it beside the button. `thumb()` calls it when the button comes or goes.
- `tools/t_tips.js` checks all of it in every level. A new level with something right beside the launcher needs no care: the note steps over it by itself.

## Where the pictures are kept (8.4)

Everything is painted once and kept (`store` in `app/js/art.js`). Each picture remembers the level it was last asked for in. `Art.tidy()`, called by `play()` in `main.js` whenever a level opens, lets go of those that neither that level nor the one before it used, which holds the pictures under about 35 MB however long somebody stays in one place (it used to climb to between 60 and 117 MB over the two rounds of a place; `tools/pictures.js` measures it). `Art.world()` still empties the store when the place changes. A lesson, a story or the title does not count as a level, so going to the guide and back costs nothing.

## Where the characters are

- The bunnies are in `bunnies.js` and the robots in `robots.js`.
- Sudsy, Wedge and Scoop (new in 7.3): their shapes and strength are in `tricks.js`. Wedge's ramp (`ramp` and `glance`) and Scoop's care for whoever he hides (in `knock`) are in `sim.js`. Their intro scenes are in `lessons4.js`.
- Everybody who only passes through is in `cameos.js`: the giant cat of The Late Show, the house cat, her eyes and her paw, the wind-up whale, the freezer mammoth, the gingerbread man, the sock puppets, the butterflies and the ants. Those with moving parts (the giant cat, the house cat, the whale, the mammoth and the sock puppets) are put together by `Art.act`. The rest are single pictures.
- When and where they turn up is in `main.js` (levels and secrets) and in `scenes.js`, `scenes2.js`, `scenes3.js` and `shows.js` (stories).

## Where the cutaway gags are

New in 8.3: 49 cutaway gags ("Macabre Moments", written by Gemini), 45 to 80 seconds each, that cut into the middle of a level. The level holds still behind them and goes on from the very same tick.

- `macabre_player.js` decides when, plays them and makes their noises. `HOME` at the top says which level each gag lives in and on which cue it cuts in there. Both rounds of a level share the gag. The first time somebody plays that level it always plays: on its cue, or when the level is over if the cue never came. After that it comes with a chance of `AGAIN` (.16) every time the level is played.
- What has been seen is in the saved game, as `gags`, by level code. Progress codes don't carry it, so on a new phone every gag is new again.
- `macabre_stories.js` has the 49 stories, panel by panel. `macabre_styles.js` has the six styles, the characters, the props and the frame with its caption.
- `main.js` calls them in six places (search for `Macabre`): `play`, `on`, `frame`, `tickBy`, `cutaway` and `cutBack`. A gag never starts while somebody is aiming, a tap turns the page, and the skip button and Back end it. Secrets found at that moment are announced afterward (`after`).
- `sim.js` knows nothing about them. Barnaby, who stands at the end of the line in The Casting Couch 3 until his gag has played, is only drawn (`guest`).
- The scripts switch them off (`window.GAGS_OFF`, set in `tools/pw.js`), because they roll dice and stop the clock. `t_gags.js` is the one that tests them.

## Where the music is

`app/js/music` has one recorded tune for each of the 24 places (about three minutes each), a quiet tune for each campaign's map (`m_house`, `m_far`, `m_tide`, `m_tv`, `m_yard`, `m_fridge`), the theme song (`theme`), a winning sting for each campaign (`win` for The House, then `win_far`, `win_tide`, `win_tv`, `win_yard`, `win_fridge`) and the losing sting (`lose`), as Opus audio inside small script files. `app/js/music/CREDITS.txt` names the instrument set that was used and its license.

- The notes are in `tools/music/score.py`. `SONGS` holds each place's grooves, chords, bass lines and hooks. `MORE` holds what the long versions added: a third section, a riff, who takes the solo, the kind of drum break and the `form`. `MENUS` holds the theme and the six map tunes. `STINGS` holds the winning stings of five campaigns; The House's and the losing one are written out in `sting()` in `band.py`.
- A form is a row of four-bar blocks, such as `in A1 A2 B1 brk rf C1 so dn bld A3^2`. `BLOCKS` in `score.py` says what each block is (`brk` a drum break, `dn` a breakdown, `bld` a build-up, `so` a solo, `rf` the whole band on one riff, `^2` two semitones up, and so on). To rearrange a tune, edit its form.
- `tools/music/band.py` plays the score into `.wav` files, with a `.json` beside each that lists what happens when. `tools/music/pack.py` packs them for the game. `tools/music/look.py` draws a picture of a recording.
- Inside the Android app the theme song starts with the title, a third of a second after it is up (8.4). The app allows a page to make sound without a touch and says so with `loud()` in `MainActivity.java`; the last lines of `app/js/main.js` ask. In a browser the first touch starts the sound, because a browser allows nothing else. The test scripts' stand-in for the app has no `loud()`, so in them, too, sound starts with the first touch; `t_music.js` tries both.
- What plays where is in `app/js/main.js`: `SONG` (places), `MENU` (campaign maps), `THEME` and `tune()`. Loading, looping and picking a tune up where it stopped are in `app/js/sound.js`, under "the soundtrack". So is how loud a sting is (`LOUD`): about 1 dB under the music of a level. `tools/loud.js` measures that at the game's output; run it after changing `LOUD`, the music volume (`MUS`) or a sting.

To record and pack everything again (about 40 minutes; `fluidsynth`, `fluid-soundfont-gm` and `ffmpeg` from Ubuntu, `numpy scipy numba mido` from pip):

```
python3 tools/music/band.py /tmp/wav            # or name the tunes to do: ... /tmp/wav couch theme m_house
python3 tools/music/pack.py /tmp/wav app/js/music
```

The stings are only recorded when they are named: `python3 tools/music/band.py /tmp/stings win_far win_tide win_tv win_yard win_fridge`, then pack that folder the same way. `win.js` and `lose.js` are the recordings from before 7.6 and need not be made again.

The gags' tunes are `mac_01` to `mac_49`. They came as finished recordings, not from `score.py`, and were packed with `python3 tools/music/pack_gags.py <folder of .wav files> app/js/music`, which brings them to the game's level first. The `.wav` files are not in here (31 MB); they are in the owner's "Dust-Up Macabre Moments" package.

Record one tune at a time. Each takes about 2 GB of memory while it is being mixed.

## Test scripts

They need Node and, for the ones that open the game in a browser, Playwright.

| Script | What it checks |
| --- | --- |
| `check.sh` | Everything that has to hold before a new version goes out, in one go: `bash tools/check.sh <app folder of the version before> [forts you rebuilt]`. Without any forts named it expects that none changed, unless there is a new batch of clockwork forts |
| `pack.sh` | Puts the handoff package together and checks that it is complete and small enough |
| `github.js` | Brings a local clone of this repository in line with the project and the finished app, without the signing key: `node tools/github.js <clone> <Dust-Up.apk>`. It only copies; committing and uploading are separate |
| `codes.js` | Which level is which: `node tools/codes.js attic 12` gives its code, its name, the name it had up to 8.0 and the file it is built in |
| `lab.js` | The workbench for designing a fort as a puzzle: try any throw, map what every angle does, find shortcuts and secrets, measure the written ways to win, film them. The top of the file lists everything it can do |
| `t_gags.js` | Each of the 49 cutaway gags cuts into its level the first time, in both rounds, the level ends the same as without it, and after that one play in six gets it. Also skipping, Back, leaving the app, music and old saves |
| `sheet_gags.js` | Every panel of the gags as it looks in the game: `node tools/sheet_gags.js <out folder> [regex] [WxH]` |
| `t_cartoon.js` | Check that bunnies settle after a cartoon bounce and can still run off a second ledge. Add `--sweep` for 34 test throws per round. Set `APP` to an earlier app folder to compare |
| `t_lines.js` | The written ways to win of the clockwork forts work in the real page too, with the same score, and can be watched again |
| `wait.js` | The same for forts where it matters when something is thrown: every angle after a wait, or one throw after every wait |
| `dull.js` | Which forts are the dullest, and so the next to be rebuilt. The survey it reads is in `survey/` |
| `idle.js` | Nothing falls, breaks or gets knocked out in any fort when the player does nothing, before a throw or after one that touches nothing |
| `idle_page.js` | The same, in the real page |
| `still.js` | No fort falls apart before the first throw |
| `t_end.js` | The ending waits for anything that is still rolling, and only for that |
| `proof.js` | Every fort can be won, can earn three pompoms and its star, and its hidden item can be reached |
| `days.js` | Every Fort of the Day stands, can be won, and can earn three pompoms |
| `hard.js` | Every fort can still be won on Hard |
| `every.js` | Every fort opens, draws and plays without errors in the real page |
| `t_code.js` | Progress codes come back as they went in, and codes from an older version still work |
| `t_update.js` | Installing this version over an older one keeps everything, and a new phone starts from nothing |
| `twins.js` | Every fort is the same in the page as in the scripts, so what the scripts prove holds in the game |
| `keep.js` | Progress is kept between visits, and a new player starts from nothing |
| `remix.js` | Finds a Round 2 fort for every level that stands, can be won and looks nothing like Round 1 |
| `tune.js` | Sets how tough the robots in the big builds have to be |
| `numbers.js` | Plays every fort many times and sets the pompom scores and stars from the results |
| `compare.js` | What changed since an older version, fort by fort, and that everything else still plays exactly the same. Run it after any change to the rules. A fort where only the words on a sign, a label or a letter block changed is listed apart, and is played like the unchanged ones |
| `sheet.js` | Draws any set of forts as one picture, to look them over |
| `throw.js` | Films single throws in the real game, to see whether a trick really happens |
| `strip.js` | Films the liveliest moments of a won game |
| `overlap.js` | Nothing important sits under the score or a button |
| `t_tips.js` | Neither the tip at the bottom of a level nor the note beside the launcher covers a robot, a switch, a bang crate or the other one, in any level, and "Wait for it" never lies under the tap button. In `check.sh` since 8.4. Name more screen sizes behind it to try those too |
| `t_music.js` | The right tune plays on every screen, a tune picks up where it stopped, every recording loads, a win plays its campaign's sting, and inside the app the theme starts by itself |
| `loud.js` | How loud the winning and losing stings come out of the game against the music of a level |
| `t_menus.js`, `t_flow.js`, `t_touch.js`, `t_sizes.js`, `t_scenes.js` | Menus, playing, touch, screen shapes and stories |
| `career.js` | Plays a whole campaign from an empty save |
| `pictures.js` | How many megabytes of pictures the game holds while somebody plays level after level in one place (8.4) |
| `signs.js` | Every word painted on a sign, a book, a box or a tin, with how tall its letters come out on a phone, smallest first. For when painted words are rewritten (8.4) |
| `strings.js` | Everything a player can read, file by file, for reading through. `node tools/strings.js spell` lists the words a spelling checker does not know. Needs `acorn`, and `aspell` for the spelling (8.4) |
| `comments.js` | Finds a `//` comment that swallowed code: `node tools/comments.js <the untouched app folder>` goes through every comment that is new since the version before and prints the ones with code in them, with LOOK in front (`all` behind it prints every new one). A `//` in the middle of a long line comments out the rest of it without any error. Run it before you test. Needs `acorn` (8.4) |
| `monkey.js` | Taps at random for as long as you like |
