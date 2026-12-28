# Dust-Up 7.2

Dust bunnies against the robot vacuums. A slingshot game for Android phones.

## Download and play

**[Download Dust-Up.apk](https://github.com/ufouapsametome/dust-up/raw/main/Dust-Up.apk)**

1. Tap the link on your Android phone and let the file download.
2. Open the downloaded file. If the phone says it can't install apps from this source, tap **Settings**, turn on **Allow from this source**, and go back.
3. Tap **Install**.

It needs Android 8 or newer and doesn't run on iPhones. The game starts from the very beginning, and progress is saved on your own phone. To update later, download it again and install it over the old one. Deleting the game first deletes your progress.

The rest of this page is for changing the game.

Everything needed to change Dust-Up and build it again.

- `app/` is the game itself. Open `app/index.html` in a browser to play it on a computer.
- `android/` is the small Android app around it, plus the build script and the signing key.
- `tools/` holds the test scripts.

## Keep the signing key

`android/dustup.jks` is the signing key and `android/key.txt` is its password. Android installs an update over the game, with progress kept, only when the update is signed with this same key. If the key is lost, the next version has to be installed as a separate app and progress moved across with Settings, Transfer progress. Don't share this folder with anyone who shouldn't be able to publish updates to the game. The APK on its own is safe to share.

The key and its password are left out of the GitHub copy on purpose (see `.gitignore`). To build from a fresh copy of the repository, put `dustup.jks` and `key.txt` back into `android/` first.

## Build a new APK

1. Raise `CODE` in `android/build.sh` by one. If the version name changes, change `NAME` there and `VERSION` in `app/js/main.js`.
2. Run `bash android/build.sh Dust-Up.apk`. Leave the finished file in the main folder: the download link points there. The Ubuntu packages it needs are listed at the top of the script.

## Where progress is kept

Nothing in the game's code holds anybody's progress. A new install starts from `blank()` in `app/js/main.js`. From then on the game writes one small file in the app's private folder on the phone (`shared_prefs/dustup.xml`) after every change. Deleting the app deletes that file.

If the forts ever change enough that old scores stop making sense, raise `GAME` in `app/js/main.js`. Old scores then make way for the first new win, and everything won stays won.

## Where the forts are

- Round 1 forts are in `levels.js`, `space.js`, `tide.js`, `tv.js`, `yard.js`, `fridge.js` and `more1.js` to `more6.js` (all in `app/js`).
- The 24 big builds (the trains, the ice castle, the volcano and so on), for both rounds, are in `show.js`. Their moving parts are in `wild.js` and their artwork in `art4.js`.
- Round 2 forts are built by `round2.js` from the plans in `plans.js`. `TWO` in `data.js` says which plan, which numbers, which bunnies and how tough the robots are for each fort. Changing `plans.js`, `round2.js` or the look of a place in `STYLE` changes the Round 2 forts, so run `tools/remix.js` again afterwards.
- `data.js` holds only numbers that the scripts found.

## Where the characters are

- The bunnies are in `bunnies.js` and the robots in `robots.js`.
- Everybody who only passes through is in `cameos.js`: the giant cat of The Late Show, the house cat, her eyes and her paw, the wind-up whale, the freezer mammoth, the gingerbread man, the sock puppets, the butterflies and the ants. Those with moving parts (the giant cat, the house cat, the whale, the mammoth and the sock puppets) are put together by `Art.act`. The rest are single pictures.
- When and where they turn up is in `main.js` (levels and secrets) and in `scenes.js`, `scenes2.js`, `scenes3.js` and `shows.js` (stories).

## Where the music is

`app/js/music` has one recorded tune for each place, plus the winning and losing stings, as Opus audio inside small script files. The notes are in `tools/music/score.py`. `tools/music/band.py` plays them into sound files and `tools/music/pack.py` packs those for the game. `app/js/music/CREDITS.txt` names the instrument set that was used and its license.

## Test scripts

They need Node and, for the ones that open the game in a browser, Playwright.

| Script | What it checks |
| --- | --- |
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
| `sheet.js` | Draws any set of forts as one picture, to look them over |
| `strip.js` | Films the liveliest moments of a won game |
| `overlap.js` | Nothing important sits under the score or a button |
| `t_menus.js`, `t_flow.js`, `t_touch.js`, `t_sizes.js`, `t_scenes.js` | Menus, playing, touch, screen shapes and stories |
| `career.js` | Plays a whole campaign from an empty save |
| `monkey.js` | Taps at random for as long as you like |
