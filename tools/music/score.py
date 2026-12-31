"""Dust-Up: the soundtrack, written down. One tune for every place, all from the same band: a bass that will not sit still, a tight kit, a wah guitar or a clavinet,
something low that throbs, and a hook with a raised eyebrow. Funk with its collar turned up.

Rhythms are one letter a step (sixteenths, or triplet eighths where a bar has 12 steps): X loud, x normal, g a ghost, o an open hat, . nothing, - hold.
Bass lines are semitones above the root of the chord, . holds, _ stops, x is a dead note. Melodies are note:steps, - is a rest, | a bar line.

Since 7.6 every tune is a full arrangement of about three minutes. SONGS holds the material each tune started with (grooves, chords, bass, hooks);
MORE adds what the long versions need: a third section (C and hookC), a riff for the whole band, who takes the solo, which kind of drum break, and the
form, which is a row of blocks from BLOCKS. A block is four bars unless it says otherwise; "A3^2" plays block A3 two semitones up.
MENUS holds the theme song and the quiet tune for each campaign's map."""

GROOVES = {
    'tight':   dict(K=['X..x..X...x.....', 'X..x..X.....X.x.'], S=['....X..g.g..X..g', '....X..g.g.gX...'], H=['X.xgx.xgX.xgx.xg', 'X.xgx.xgX.xgx.og']),
    'strut':   dict(K=['X.....x.X..x....', 'X.....x...X..x..'], S=['....X.......X.g.', '....X..g....X..g'], H=['x.X.x.X.x.X.x.X.', 'x.X.x.X.x.X.xgXo']),
    'break':   dict(K=['X.X.......XX....', 'X.X.......X..x..'], S=['....X..g.g..X..g', '....X..g.g....X.'], R=['x.x.x.x.x.x.x.x.']),
    'disco':   dict(K=['X...X...X...X...'], S=['....X.......X...', '....X.......X..g'], H=['x.gox.gox.gox.go', 'x.gox.gox.goxxgo']),
    'half':    dict(K=['X.........x..g..', 'X..x......x.....'], S=['........X.......', '........X....g..'], H=['x.x.x.x.x.x.x.x.', 'x.x.x.xgx.x.xgxo']),
    'brush':   dict(K=['X.......x.......', 'X.......x.....g.'], S=['g.gxg.g.g.gxg.g.', 'g.gxg.g.g.gxg.xg'], P=['....x.......x...']),
    'electro': dict(K=['X...X..xX...X...', 'X...X..xX...X.x.'], S=['....X.......X...', '....X.......X..x'], H=['xgxgxgxgxgxgxgxg', 'xgxgxgxgxgxgxoxg'], C=['....x.......x...']),
    'dub':     dict(K=['........X.......', '........X.....x.'], P=['....x..x....x...', '....x..x....x.x.'], H=['x.gxx.gxx.gxx.gx']),
    'tom':     dict(K=['X..x..X.X..x..X.'], T=['..l.l..m..l.l.mh', '..l.l..m..l.h.ml'], S=['............x...', '....x.......x..g'], H=['..x...x...x...x.']),
    'boom':    dict(K=['X..x...x..X.....', 'X......x..X..x..'], S=['....X.......X...', '....X..g....X.g.'], H=['x.x.x.x.x.x.x.xo', 'x.x.xgx.x.x.x.x.']),
    'gallop':  dict(K=['X.....x.X.....x.', 'X.....x.X..x..x.'], S=['....X.......X...', '....X.......X..g'], H=['x.xxx.xxx.xxx.xx'], Tm=['x...x...x...x...']),
    'latin':   dict(K=['X..x..x.X..x..x.'], P=['x..x..x...x..x..', 'x..x..x...x.x...'], H=['xgxgxgxgxgxgxgxg']),
    'frost':   dict(K=['X......x..X.....', 'X......x..X...x.'], S=['........X.......', '........X.......'], H=['x.x.xxx.x.x.x.xx', 'x.xxx.x.xxxxx.x.'], C=['........x.......']),
    'five':    dict(K=['X.....x.....X...x...', 'X.....x.....X..xx...'], S=['....g.....X.....X.g.', '....g.....X.....X..g'], H=['x.x.x.x.x.x.x.x.x.x.', 'x.x.x.x.x.x.x.xgx.xo']),
    'chase':   dict(K=['X.....x.....', 'X.....x..x..'], S=['...g.....g..', '...g..g..X..'], R=['X..x.xX..x.x'], Hf=['...x.....x..']),
    'shanty':  dict(K=['X.....X.....', 'X.....X..x..'], S=['...X.....X..', '...X.....X.g'], Tm=['x.xx.xx.xx.x']),
}
FILLS = {16: [dict(S='....X.g.X.xxX.XX', K='X..x..X...X.....'), dict(S='....X..g.....xXX', T='........h.m.l...', K='X..x..X.X...X...'), dict(S='....X.......XxXx', K='X.X...X...X.....')],
         20: [dict(S='....g.....X..xX.XxXX', K='X.....x.....X.......')], 12: [dict(S='...X..X.xX.X', K='X.....X.....'), dict(S='...g..x.xXxX', K='X..x..X..X..')]}

SONGS = {
 'couch': dict(bpm=102, swing=.13, groove='tight', A='Em9 Em9 Em9 Em9', B='Am9 Am9 C9 B7#9',
    bass=dict(prog=33, m=['0 . . 0 . . 3 . 5 . 6 . 5 . 3 .', '0 . . 0 . . 10 . 12 . . x 10 . 11 .'], d=['0 . . 0 . x 4 . 7 . 9 . 10 . 7 .', '0 . . 0 . x 10 . 12 . 10 . 7 . 4 .']),
    comps=[dict(prog=28, stem='wah', pat=['x..gx.g..xg.x..g', 'x..gx.g..xg.xxg.'], lo=52), dict(prog=4, stem='keys', pat=['..X---......x-..', '......X---......'], lo=57)],
    pulse=dict(prog=42, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(shaker='g.x.g.x.g.x.g.x.', conga='..h..l.h..h..lh.'),
    hook=dict(prog=[59, 11], A='-:2 B4:2 D5:2 B4:3 A#4:1 A4:2 G4:4 | A4:2 G4:2 E4:12 | -:2 B4:2 D5:2 E5:3 D5:1 B4:2 A4:4 | A#4:3 A4:1 G4:2 E4:10'),
    hookB=dict(prog=[66], A='C5:3 B4:3 A4:2 E5:8 | D5:3 C5:3 A4:2 G4:8 | E5:3 D5:3 Bb4:2 G5:8 | F#5:3 D#5:3 B4:2 D5:8'), stab=dict(prog=61, pat='......X.....X...')),
 'kitchen': dict(bpm=112, swing=.05, groove='break', A='Am7 D9 Am7 D9', B='Fmaj7 E7#9 Fmaj7 E7#9',
    bass=dict(prog=36, pedal='A', m=['0 . x 0 . . 12 . x 10 . 12 . 7 . .', '0 . x 0 . . 3 . 5 . 5 6 7 . 10 .'], d=['0 . . 0 . x 0 . 12 . . 7 . 4 . .', '0 . . 0 . x 0 . 12 . 10 . 8 . 7 .']),
    comps=[dict(prog=7, stem='wah', pat=['x.xg.xg.x.xg.xgx', 'x.xg.xg.xgx..xg.'], lo=55), dict(prog=17, stem='keys', pat=['....X-......x-..'], lo=60)],
    pulse=dict(prog=45, pat='x...x...x...x...', iv=[0, 7]), perc=dict(wood='h..l..h...l.h...', cowbell='x...x...x...x...'),
    hook=dict(prog=[12, 11], A='A4:2 C5:2 D5:1 D#5:1 E5:3 -:1 G5:2 E5:4 | F#5:2 E5:2 D5:4 C5:2 A4:6 | A4:2 C5:2 D5:1 D#5:1 E5:3 -:1 A5:2 G5:4 | E5:2 D5:2 C5:2 A4:10'),
    hookB=dict(prog=[73], A='C6:6 B5:2 A5:4 E5:4 | G#5:6 B5:2 D6:8 | C6:4 D6:2 C6:2 A5:4 F5:4 | G#5:3 G5:3 E5:10'), stab=dict(prog=61, pat='X..X............')),
 'attic': dict(bpm=88, swing=.2, groove='brush', A='Cm Cm/B Cm/Bb Cm/A', B='Fm9 G7b9 Ab7 G7b9',
    bass=dict(prog=32, m=['0 . . . . . 0 . 7 . . . 3 . 2 .', '0 . . . . . 0 . 7 . . . 5 . 3 .'], d=['0 . . . . . 0 . 7 . . . 10 . 7 .', '0 . . . . . 0 . 10 . . . 7 . 4 .'], x=['0 . . . . . 0 . . . . . 0 . . .']),
    comps=[dict(prog=11, stem='keys', pat=['......X-----....', '..X-----........'], lo=60), dict(prog=26, stem='gtr', pat=['....x-......x-..'], lo=55)],
    pulse=dict(prog=42, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(shaker='..g...g...g...g.'),
    hook=dict(prog=[79, 53], A='G4:6 F#4:2 G4:4 C5:4 | B4:12 -:4 | G4:6 F#4:2 G4:4 D5:4 | C5:6 Eb5:2 A4:8'),
    hookB=dict(prog=[78], A='Ab5:6 G5:2 F5:4 C5:4 | F5:4 Eb5:4 D5:4 B4:4 | C5:6 Eb5:2 Gb5:4 F5:4 | Eb5:4 D5:4 B4:8'), pad=dict(prog=44, sec='B')),
 'laundry': dict(bpm=118, swing=.06, groove='disco', A='Dm9 Dm9 G13 Dm9', B='Bbmaj9 A7#9 Gm9 A7#9',
    bass=dict(prog=34, m=['0 . 0 . x 12 . 0 . . 10 . 12 . 7 .', '0 . 0 . x 12 . 0 . 3 . 5 . 6 7 .'], d=['0 . 0 . x 12 . 0 . . 10 . 12 . 9 .', '0 . 0 . x 12 . 0 . . 10 . 7 . 4 .']),
    comps=[dict(prog=17, stem='keys', pat=['..X..X....X..x..', '..X..X....X.x...'], lo=60), dict(prog=28, stem='wah', pat=['xgx.xgx.xgx.xgxx'], lo=50)],
    pulse=dict(prog=42, pat='x.xxx.xxx.xxx.xx', iv=[0]), perc=dict(shaker='xgxgxgxgxgxgxgxg', conga='h..l.hl..h.l.hll', tamb='....x.......x...'),
    hook=dict(prog=[66, 61], A='-:2 F5:1 G5:1 A5:4 G5:2 F5:2 D5:4 | -:2 C5:2 D5:2 F5:6 D5:4 | -:2 F5:1 G5:1 A5:4 C6:2 A5:2 G5:4 | F5:2 G5:1 F5:1 D5:4 C5:2 D5:6'),
    hookB=dict(prog=[48], A='Bb5:4 A5:2 F5:2 D5:8 | G5:4 F5:2 E5:2 C#5:8 | Bb5:4 A5:2 F5:2 G5:8 | E5:3 G5:3 Bb5:2 A5:8'), stab=dict(prog=61, pat='X.....X...X.....')),
 'moon': dict(bpm=86, swing=0, groove='half', A='F#m9 F#m9 Dmaj7 C#7#9', B='Bm9 G#m7b5 C#7b9 F#m9',
    bass=dict(prog=38, m=['0 . . . . . . 0 . . 3 . . 2 . .', '0 . . . . . . 0 . . 7 . . 6 . 5'], d=['0 . . . . . . 0 . . 7 . . 4 . .', '0 . . . . . . 0 . . 10 . . 7 . .']),
    comps=[dict(prog=4, stem='keys', pat=['X---------......', '......X-----....'], lo=58), dict(prog=28, stem='gtr', pat=['....g..x....g.x.'], lo=54, echo=1)],
    pulse=dict(prog=38, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(shaker='g...x...g...x...'),
    hook=dict(prog=[79, 11], A='C#5:6 A4:2 G#4:8 | F#4:4 G#4:4 A4:8 | C#5:6 E5:2 D5:8 | B4:4 G#4:4 F4:8', echo=1),
    hookB=dict(prog=[53, 78], A='D5:6 C#5:2 B4:8 | F#5:4 D5:4 B4:8 | F5:6 C#5:2 G#4:8 | A4:4 G#4:4 F#4:8', echo=1), pad=dict(prog=89, sec='AB')),
 'station': dict(bpm=122, swing=0, groove='electro', kit=25, A='Bm7 Bm7 Bm7 Bm7', B='G7 F#7#9 G7 F#7#9',
    bass=dict(prog=39, m=['0 0 12 0 0 10 0 12 0 0 7 0 10 0 3 5', '0 0 12 0 0 10 0 12 0 0 7 6 5 0 3 0'], d=['0 0 12 0 0 10 0 12 0 0 7 0 10 0 4 0', '0 0 12 0 0 10 0 12 0 0 7 0 4 0 10 0']),
    comps=[dict(prog=62, stem='keys', pat=['......X-....X-..', '..X-..........X-'], lo=57), dict(prog=80, stem='arp', pat=['x.x.xx.xx.x.xx.x'], lo=62, arp=1, echo=1)],
    perc=dict(tamb='....x.......x...', shaker='gxgxgxgxgxgxgxgx'),
    hook=dict(prog=[81], A='B4:3 D5:3 F#5:2 E5:3 D5:3 B4:2 | A4:3 B4:3 D5:2 F5:3 E5:5 | B4:3 D5:3 F#5:2 A5:3 F#5:3 E5:2 | D5:3 C#5:3 B4:10', echo=1),
    hookB=dict(prog=[63], A='G5:4 F#5:2 D5:2 B4:8 | A#4:4 C#5:2 E5:2 D5:8 | G5:4 F#5:2 D5:2 E5:8 | C#5:3 D5:3 C#5:2 A#4:8'), pad=dict(prog=95, sec='B')),
 'belt': dict(bpm=148, bar=20, swing=0, groove='five', A='Gm9 Gm9 Gm9 Gm9', B='Ebmaj7 D7b9 Cm9 D7#9',
    bass=dict(prog=33, m=['0 . . . . . 7 . . . 10 . . . . . 6 . 5 .', '0 . . . . . 7 . . . 12 . . . 10 . 6 . 5 .'], d=['0 . . . . . 7 . . . 10 . . . . . 7 . 4 .', '0 . . . . . 7 . . . 12 . . . 10 . 7 . 4 .']),
    comps=[dict(prog=4, stem='keys', pat=['......X---..........', '..X---........x-....'], lo=58), dict(prog=28, stem='wah', pat=['x.g.x.g.x.g.x.g.x.g.'], lo=50)],
    pulse=dict(prog=42, pat='x.x.x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(conga='h.....l...h...l.h.l.', shaker='g.x.g.x.g.x.g.x.g.x.'),
    hook=dict(prog=[73, 11], A='D5:6 C#5:2 D5:4 G5:8 | F5:6 D5:2 C5:4 Bb4:8 | D5:6 C#5:2 D5:4 A5:8 | G5:4 F5:4 D5:12'),
    hookB=dict(prog=[61], A='Eb5:6 D5:2 Bb4:4 G4:8 | F#4:6 A4:2 C5:4 Eb5:8 | Eb5:6 D5:2 Bb4:4 C5:8 | D5:8 C5:4 F#4:8'), stab=dict(prog=61, pat='X.....X.............')),
 'planet': dict(bpm=116, swing=.04, groove='disco', A='Gm9 Gm9 C9 C9', B='Ebmaj9 D7b9 Cm9 D7#9',
    bass=dict(prog=37, m=['0 . 12 . 0 . 12 . 0 . 12 x 3 . 5 .', '0 . 12 . 0 . 12 . 0 . 12 . 10 . 6 7'], d=['0 . 12 . 0 . 12 . 0 . 12 x 4 . 7 .', '0 . 12 . 0 . 12 . 0 . 12 . 10 . 7 4']),
    comps=[dict(prog=7, stem='wah', pat=['..x.g.xx..x.g.x.', '..x.g.xx.xg.x.x.'], lo=55), dict(prog=17, stem='keys', pat=['X--.......X-....'], lo=60)],
    perc=dict(cowbell='x...x...x...x...', tamb='..x...x...x...x.', conga='..h..l.h..h..lh.'), pulse=dict(prog=42, pat='x.xxx.xxx.xxx.xx', iv=[0]),
    hook=dict(prog=[48, 61], A='G5:2 -:1 G5:1 F5:2 D5:2 F5:4 -:4 | -:4 C5:2 D5:2 F5:2 G5:6 | E5:2 -:1 E5:1 D5:2 Bb4:2 D5:4 -:4 | -:4 G4:2 Bb4:2 C5:2 D5:6'),
    hookB=dict(prog=[66], A='Eb5:3 D5:3 Bb4:2 G5:8 | F#5:3 Eb5:3 C5:2 A4:8 | Eb5:3 D5:3 Bb4:2 Bb5:8 | A5:3 F#5:3 C5:2 D5:8'), stab=dict(prog=61, pat='..............XX')),
 'harbor': dict(bpm=92, bar=12, swing=0, groove='shanty', A='Dm A7 Dm A7', B='Gm6 Dm A7b9 A7',
    bass=dict(prog=32, m=['0 . . 7 . x 12 . 10 7 . .', '0 . . 7 . x 3 . 2 0 . .'], d=['0 . . 7 . x 10 . 7 4 . .', '0 . . 7 . x 12 . 10 7 . 4']),
    comps=[dict(prog=23, stem='keys', pat=['...X-....X-.'], lo=57), dict(prog=25, stem='gtr', pat=['..x..x..x..x', '..x..xg.x..x'], lo=52)],
    pulse=dict(prog=43, pat='x.xx.xx.xx.x', iv=[0]), perc=dict(wood='h....l...h..', tamb='...x.....x..'),
    hook=dict(prog=[21, 11], A='D5:2 E5:1 F5:3 E5:2 D5:1 A4:3 | C#5:2 D5:1 E5:3 A4:6 | D5:2 E5:1 F5:3 A5:2 G5:1 F5:3 | E5:3 C#5:3 A4:6'),
    hookB=dict(prog=[67], A='Bb4:2 D5:1 G5:3 F5:2 D5:1 Bb4:3 | A4:2 D5:1 F5:3 E5:2 D5:1 A4:3 | Bb4:2 C#5:1 E5:3 G5:2 F5:1 E5:3 | D5:3 C#5:3 A4:6', down=12), stab=dict(prog=57, pat='X.....X.....')),
 'docks': dict(bpm=106, swing=.05, groove='strut', A='Cm7 Cm7 Cm7 Cm7', B='Ab7 Ab7 G7#9 G7#9',
    bass=dict(prog=34, m=['0 . 0 . 0 . 3 . 0 . 0 . 6 . 5 3', '0 . 0 . 0 . 10 . 12 . x 10 6 . 5 3'], d=['0 . 0 . 0 . 4 . 0 . 0 . 10 . 7 4', '0 . 0 . 0 . 10 . 12 . x 10 7 . 4 .']),
    comps=[dict(prog=7, stem='wah', pat=['x.gx..gxx.gx..gx'], lo=48), dict(prog=29, stem='gtr', pat=['X-......X-......', 'X-........X-....'], lo=43, power=1)],
    pulse=dict(prog=43, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(anvil='....X.......X..x', shaker='x.g.x.g.x.g.x.g.'),
    hook=dict(prog=[57, 67], A='C4:2 Eb4:2 F4:1 F#4:1 G4:4 -:2 Bb4:2 G4:2 | F4:2 Eb4:2 C4:12 | C4:2 Eb4:2 F4:1 F#4:1 G4:4 -:2 C5:2 Bb4:2 | G4:2 F#4:1 F4:1 Eb4:2 C4:10'),
    hookB=dict(prog=[61], A='Ab4:4 C5:2 Eb5:2 Gb5:8 | F5:3 Eb5:3 C5:2 Ab4:8 | G4:4 B4:2 D5:2 F5:8 | Eb5:3 D5:3 B4:2 G4:8'), stab=dict(prog=61, pat='X..X..X.........')),
 'reef': dict(bpm=78, swing=.1, groove='dub', A='Am7 Am7 Dm7 Am7', B='Fmaj7 G Dm7 E7',
    bass=dict(prog=33, sub=1, m=['0 . . 0 . . 3 . . 5 . . 7 . . .', '0 . . 0 . . 10 . . 7 . . 5 . 3 .'], d=['0 . . 0 . . 4 . . 7 . . 9 . . .', '0 . . 0 . . 7 . . 4 . . 2 . . .']),
    comps=[dict(prog=16, stem='keys', pat=['..x...x...x...x.'], lo=60, echo=1), dict(prog=28, stem='gtr', pat=['....X.......X...'], lo=55, echo=1)],
    pulse=dict(prog=42, pat='x...x...x...x...', iv=[0]), perc=dict(shaker='g.x.g.x.g.x.g.x.', conga='..h..l....h..l..'),
    hook=dict(prog=[22, 11], A='E5:3 D5:1 C5:4 A4:8 | -:4 C5:2 D5:2 E5:8 | F5:3 E5:1 D5:4 A4:8 | -:4 G4:2 A4:2 C5:2 A4:6', echo=1),
    hookB=dict(prog=[73], A='F5:6 E5:2 C5:8 | B4:6 C5:2 D5:8 | F5:6 A5:2 G5:4 F5:4 | E5:6 G#4:2 B4:8', echo=1), pad=dict(prog=89, sec='B')),
 'deep': dict(bpm=84, swing=.06, groove='tom', A='Ebm9 Ebm9 Bmaj7 Bb7b9', B='Ebm9 Abm9 Cm7b5 Bb7b9',
    bass=dict(prog=35, sub=1, m=['0 . . 0 . . 0 . 3 . . . 2 . . .', '0 . . 0 . . 0 . 7 . . . 6 . 5 .'], d=['0 . . 0 . . 0 . 7 . . . 4 . . .', '0 . . 0 . . 0 . 10 . . . 7 . . .']),
    comps=[dict(prog=11, stem='keys', pat=['X-------........', '........X-------'], lo=60, echo=1), dict(prog=28, stem='wah', pat=['..g.x..g..g.x...'], lo=51)],
    pulse=dict(prog=47, pat='x..x..x.x..x..x.', iv=[0]), perc=dict(shaker='g...g...g...g...'),
    hook=dict(prog=[71, 69], A='Bb4:8 A4:2 Bb4:2 Gb4:4 | F4:6 Gb4:2 Eb4:8 | Bb4:8 B4:4 Bb4:4 | Ab4:4 F4:4 D4:8'),
    hookB=dict(prog=[78, 53], A='Gb5:6 F5:2 Eb5:4 Bb4:4 | B4:6 Eb5:2 Ab4:8 | Gb5:6 F5:2 Eb5:4 C5:4 | D5:6 B4:2 Bb4:8', echo=1), pad=dict(prog=44, sec='AB')),
 'toons': dict(bpm=138, bar=12, swing=0, groove='chase', A='Cm6 Cm6 Cm6 Cm6', B='Fm6 Fm6 G7b9 G7b9',
    bass=dict(prog=32, m=['0 . . 3 . . 5 . . 6 . .', '7 . . 6 . . 5 . . 3 . .'], d=['0 . . 4 . . 7 . . 10 . .', '12 . . 10 . . 7 . . 4 . .']),
    comps=[dict(prog=0, stem='keys', pat=['..X.....X...', '.....X.....X'], lo=55), dict(prog=45, stem='gtr', pat=['X..X..X..X..'], lo=60)],
    perc=dict(wood='h..l..h..l.l', snap='...x.....x..'), pulse=dict(prog=42, pat='x..x..x..x..', iv=[0]),
    hook=dict(prog=[13, 45], A='G5:2 F#5:1 G5:3 Eb5:3 C5:3 | -:2 C5:1 Eb5:2 F5:1 F#5:3 G5:3 | Bb5:2 A5:1 Ab5:3 G5:3 Eb5:3 | F5:2 F#5:1 F5:2 Eb5:1 C5:6'),
    hookB=dict(prog=[59, 61], A='Ab5:3 F5:3 C5:6 | D5:2 Eb5:1 F5:3 Ab5:6 | B5:3 G5:3 D5:6 | F5:2 Eb5:1 D5:3 G4:6'), stab=dict(prog=61, pat='X....X......')),
 'noon': dict(bpm=110, swing=0, groove='gallop', A='Em Em G D', B='Am C B7 Em',
    bass=dict(prog=34, m=['0 . . 0 . . 0 . 3 . . 5 . . 7 .', '0 . . 0 . . 0 . 7 . . 5 . . 3 .'], d=['0 . . 0 . . 0 . 4 . . 7 . . 9 .', '0 . . 0 . . 0 . 7 . . 4 . . 2 .']),
    comps=[dict(prog=25, stem='gtr', pat=['x.xxx.xxx.xxx.xx'], lo=52), dict(prog=27, stem='twang', pat=['X-------........', '........X-------'], lo=40, power=1)],
    pulse=dict(prog=42, pat='x.xxx.xxx.xxx.xx', iv=[0]), perc=dict(anvil='................', tamb='....x.......x...'),
    hook=dict(prog=[78, 53], A='B5:6 A5:1 B5:1 G5:4 E5:4 | D5:2 E5:2 G5:4 E5:8 | B5:6 D6:1 B5:1 A5:4 G5:4 | F#5:3 D5:3 A4:10'),
    hookB=dict(prog=[56, 14], A='C5:3 D5:1 E5:4 C5:2 A4:6 | E5:3 D5:1 C5:4 G4:8 | F#5:3 G5:1 F#5:4 D#5:2 B4:6 | E5:8 B4:8'), pad=dict(prog=52, sec='B')),
 'late': dict(bpm=90, swing=.22, groove='strut', kit=40, A='Bbm6 Bbm6 Bbm6 Bbm6', B='Gbmaj7 Gb7 F7b9 F7#9',
    bass=dict(prog=32, m=['0 . . 0 . . 1 . 2 . . . 3 . . .', '7 . . 7 . . 6 . 5 . . . 3 . 2 .'], d=['0 . . 0 . . 4 . 7 . . . 10 . . .', '0 . . 0 . . 10 . 7 . . . 4 . 1 .']),
    comps=[dict(prog=26, stem='gtr', pat=['....X-......X-..'], lo=55, echo=1), dict(prog=0, stem='keys', pat=['X---............', 'X-----..........'], lo=34, power=1)],
    pulse=dict(prog=42, pat='x...x...x...x...', iv=[0]), perc=dict(snap='....x.......x...', shaker='..g...g...g...g.'),
    hook=dict(prog=[67], A='Bb3:3 Db4:3 F4:2 E4:4 Eb4:4 | Db4:3 C4:1 Bb3:12 | Bb3:3 Db4:3 F4:2 G4:4 F4:4 | E4:2 Eb4:2 Db4:4 Bb3:8'),
    hookB=dict(prog=[59, 79], A='Gb4:3 Bb4:3 Db5:2 F5:8 | E5:2 Eb5:2 Db5:4 Bb4:8 | A4:3 C5:3 Eb5:2 Gb5:8 | F5:2 E5:2 Eb5:4 A4:8'), pad=dict(prog=44, sec='B')),
 'show': dict(bpm=124, swing=.04, groove='break', A='Fm7 Bb9 Fm7 Bb9', B='Dbmaj9 Dbmaj9 C7b9 C7#9',
    bass=dict(prog=36, pedal='F', m=['0 . x 12 . 0 . 10 . 12 . x 5 . 6 7', '0 . x 12 . 0 . 10 . 7 . 5 . 3 . .'], d=['0 . x 12 . 0 . 10 . 12 . x 7 . 4 .', '0 . x 12 . 0 . 10 . 7 . 4 . 1 . .']),
    comps=[dict(prog=28, stem='wah', pat=['x.gx.gx.x.gx.gxx'], lo=51), dict(prog=16, stem='keys', pat=['..X-....x.X-....'], lo=58)],
    pulse=dict(prog=42, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(bongo='h.hl.hl.h.hl.lhl', tamb='x.x.x.x.x.x.x.x.'),
    hook=dict(prog=[17, 61], A='C5:1 C5:1 -:1 C5:1 Eb5:2 F5:4 -:2 Ab5:2 F5:2 | D5:2 C5:2 Bb4:4 C5:8 | C5:1 C5:1 -:1 C5:1 Eb5:2 F5:4 -:2 Bb5:2 Ab5:2 | F5:2 D5:2 C5:4 F5:8'),
    hookB=dict(prog=[61], A='Db5:4 F5:2 Ab5:2 C6:8 | Bb5:3 Ab5:3 F5:2 Db5:8 | E5:4 G5:2 Bb5:2 Db6:8 | C6:3 Bb5:3 G5:2 E5:8'), stab=dict(prog=61, pat='X..X..X...X.....')),
 'patio': dict(bpm=104, swing=.03, groove='latin', A='Am9 E7b9 Am9 Am9', B='Dm9 Cmaj7 Bm7b5 E7b9',
    bass=dict(prog=32, m=['0 . . . . . 7 . 7 . . . . . 0 .', '0 . . . . . 7 . 7 . . . 6 . 5 .'], d=['0 . . . . . 7 . 7 . . . . . 0 .', '0 . . . . . 7 . 7 . . . 4 . 1 .']),
    comps=[dict(prog=24, stem='gtr', pat=['X..X..X...X..X..', '..X..X..X..X..X.'], lo=57), dict(prog=11, stem='keys', pat=['X-------........'], lo=64)],
    pulse=dict(prog=42, pat='x...x...x...x...', iv=[0]), perc=dict(shaker='xgxgxgxgxgxgxgxg', conga='....l..h....lh..'),
    hook=dict(prog=[73], A='E5:6 D5:2 C5:4 B4:4 | D5:4 B4:4 G#4:8 | E5:6 F5:2 E5:4 C5:4 | B4:4 C5:2 B4:2 A4:8'),
    hookB=dict(prog=[66], A='F5:6 E5:2 D5:4 A4:4 | G5:6 F5:2 E5:4 C5:4 | B4:6 D5:2 F5:4 A5:4 | G#5:8 F5:4 D5:4'), pad=dict(prog=48, sec='B')),
 'patch': dict(bpm=98, swing=.15, groove='boom', A='G7#9 G7#9 G7#9 G7#9', B='C7 C7 D7#9 D7#9',
    bass=dict(prog=33, m=['0 . . 3 . . 5 . 6 . 5 . 3 . 0 .'], d=['0 . . 0 . 3 . 5 . . 6 . 5 . 3 .', '0 . . 0 . 10 . 12 . . 10 . 6 . 5 .']),
    comps=[dict(prog=25, stem='gtr', pat=['X-..x-..X-x-..x-', 'X-..x-..X-..x-x-'], lo=43, power=1), dict(prog=105, stem='keys', pat=['x.xxx.xxx.xxx.xx'], lo=62, arp=1)],
    pulse=dict(prog=43, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(clap='....X.......X...', stomp='X.......X.......', tamb='..x...x...x...x.'),
    hook=dict(prog=[22], A='D5:3 F5:1 D5:2 C5:2 Bb4:4 G4:4 | -:4 Bb4:2 C5:1 C#5:1 D5:8 | D5:3 F5:1 G5:2 F5:2 D5:4 C5:4 | Bb4:2 C5:1 Bb4:1 G4:12'),
    hookB=dict(prog=[110, 22], A='C5:3 E5:1 G5:4 Bb5:4 G5:4 | E5:3 D5:1 C5:4 Bb4:8 | F#5:3 A5:1 C6:4 A5:4 F#5:4 | F5:3 D5:1 C5:4 A4:8')),
 'tree': dict(bpm=106, swing=.02, groove='tom', A='Dm9 Dm9 G7 Dm9', B='Bbmaj7 C Gm9 A7',
    bass=dict(prog=33, m=['0 . . 0 . . 7 . 10 . . 7 . . 5 .', '0 . . 0 . . 7 . 5 . . 3 . . 2 .'], d=['0 . . 0 . . 7 . 9 . . 7 . . 4 .']),
    comps=[dict(prog=12, stem='keys', pat=['x.xx.xx.x.xx.xx.'], lo=60, arp=1), dict(prog=24, stem='gtr', pat=['..x..x....x..x..'], lo=55)],
    pulse=dict(prog=116, pat='X.....x.X.....x.', iv=[0]), perc=dict(conga='h..lh..lh..lh.ll', shaker='x.gxx.gxx.gxx.gx'),
    hook=dict(prog=[108, 11], A='D5:2 F5:2 A5:2 G5:4 E5:2 C5:4 | D5:2 F5:2 A5:2 C6:4 A5:2 G5:4 | B5:2 A5:2 G5:2 D5:4 E5:2 F5:4 | E5:2 D5:2 C5:2 A4:4 C5:2 D5:4'),
    hookB=dict(prog=[75], A='F5:6 G5:2 A5:8 | C6:4 G5:4 E5:8 | Bb5:6 A5:2 G5:4 F5:4 | E5:4 C#5:4 A4:8'), pad=dict(prog=52, sec='B')),
 'heap': dict(bpm=92, swing=.12, groove='strut', A='C#m7 C#m7 C#m7 C#m7', B='A7 A7 G#7#9 G#7#9',
    bass=dict(prog=37, m=['0 . . 0 x 0 3 . 5 . . 6 . 5 3 .', '0 . . 0 x 0 10 . 12 . x 10 6 5 3 .'], d=['0 . . 0 x 0 4 . 7 . . 10 . 7 4 .', '0 . . 0 x 0 10 . 12 . x 10 7 4 0 .']),
    comps=[dict(prog=7, stem='wah', pat=['x.gx..xg.x.gx.g.', 'x.gx..xg.x.g.xx.'], lo=49), dict(prog=4, stem='keys', pat=['....X---....x-..'], lo=58)],
    pulse=dict(prog=43, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(shaker='x.g.x.g.x.g.x.g.', guiro='x---..x.x---..x.'),
    hook=dict(prog=[70, 57], A='C#4:3 C#4:1 E4:2 F#4:2 G4:4 F#4:4 | E4:3 F#4:1 E4:2 C#4:10 | C#4:3 C#4:1 E4:2 F#4:2 G4:2 G#4:2 B4:4 | G#4:3 F#4:1 E4:2 C#4:10'),
    hookB=dict(prog=[67, 61], A='A4:4 C#5:2 E5:2 G5:8 | F#5:3 E5:3 C#5:2 A4:8 | G#4:4 C5:2 D#5:2 F#5:8 | E5:3 D#5:3 C5:2 G#4:8', down=12), stab=dict(prog=61, pat='....X.....X.....')),
 'list': dict(bpm=116, swing=.16, groove='strut', A='Gm6 Gm6 Gm6 Gm6', B='Ebmaj7 Cm9 Am7b5 D7b9',
    bass=dict(prog=32, m=['0 . . . 3 . . . 5 . . . 6 . . 5', '7 . . . 6 . . . 5 . . . 3 . 2 .'], d=['0 . . . 4 . . . 7 . . . 10 . . 7', '0 . . . 4 . . . 7 . . . 4 . 1 .']),
    comps=[dict(prog=45, stem='keys', pat=['X.x.X.x.X.x.X.x.'], lo=62, arp=1), dict(prog=26, stem='gtr', pat=['..X-......X-....'], lo=55)],
    pulse=dict(prog=42, pat='x...x...x...x...', iv=[0]), perc=dict(snap='....X.......X...', shaker='x.gxx.gxx.gxx.gx'),
    hook=dict(prog=[59], A='G4:2 -:2 Bb4:2 D5:2 C#5:2 D5:2 Bb4:4 | A4:2 Bb4:2 G4:4 -:8 | G4:2 -:2 Bb4:2 D5:2 E5:2 D5:2 Bb4:4 | C5:2 C#5:2 D5:4 G4:8'),
    hookB=dict(prog=[11, 73], A='Eb5:4 D5:2 Bb4:2 G4:8 | C5:4 Bb4:2 G4:2 Eb4:8 | A4:3 C5:3 Eb5:2 G5:8 | F#5:4 Eb5:4 C5:2 A4:6'), stab=dict(prog=61, pat='..........X..X..')),
 'letters': dict(bpm=94, swing=.18, groove='boom', A='Fm9 Fm9 Dbmaj9 C7#9', B='Fm9 Dbmaj9 Gm7b5 C7b9',
    bass=dict(prog=33, sub=1, m=['0 . . 0 . . 0 . . 10 . 12 . . 7 .', '0 . . 0 . . 3 . . 5 . 7 . . 10 .'], d=['0 . . 0 . . 0 . . 7 . 12 . . 7 .', '0 . . 0 . . 4 . . 7 . 10 . . 7 .']),
    comps=[dict(prog=4, stem='keys', pat=['X-----..x-......', '..X-----....x-..'], lo=58), dict(prog=28, stem='wah', pat=['....g.x.....gxg.'], lo=53)],
    pulse=dict(prog=42, pat='x...x...x...x...', iv=[0]), perc=dict(shaker='g.x.g.x.g.x.g.x.', clap='....x.......x...'),
    hook=dict(prog=[11], A='C5:2 Eb5:2 F5:4 Eb5:1 C5:3 Ab4:4 | Bb4:2 C5:6 -:8 | C5:2 Eb5:2 F5:4 Ab5:1 G5:3 F5:4 | Eb5:2 C5:6 Bb4:2 Ab4:6', echo=1),
    hookB=dict(prog=[73, 53], A='F5:6 Ab5:2 G5:4 Eb5:4 | Db5:4 F5:4 Ab5:8 | Bb5:6 Ab5:2 G5:4 Db5:4 | E5:4 G5:4 C5:8'), pad=dict(prog=89, sec='B')),
 'freezer': dict(bpm=100, swing=0, groove='frost', kit=25, A='Cm9 G7b9 Abmaj7 Fm9', B='Abmaj7 Bb Fm9 G7b9',
    bass=dict(prog=38, sub=1, m=['0 . . . . . . 0 . . 0 . 3 . . .', '0 . . . . . . 0 . . 7 . 6 . 5 .'], d=['0 . . . . . . 0 . . 0 . 4 . . .', '0 . . . . . . 0 . . 7 . 4 . 1 .']),
    comps=[dict(prog=98, stem='arp', pat=['x.xx.xx.x.xx.xx.'], lo=67, arp=1, echo=1), dict(prog=28, stem='wah', pat=['....x..g....x.g.'], lo=51)],
    pulse=dict(prog=42, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=dict(shaker='g.g.g.g.g.g.g.g.'),
    hook=dict(prog=[8, 9], A='G5:2 Eb5:2 C5:2 G5:2 Ab5:4 G5:4 | F5:2 D5:2 B4:2 F5:2 Eb5:8 | G5:2 Eb5:2 C5:2 G5:2 C6:4 Bb5:4 | Ab5:2 G5:2 F5:2 C5:2 Eb5:8', echo=1),
    hookB=dict(prog=[48], A='Ab5:8 G5:4 Eb5:4 | F5:8 D5:8 | Ab5:6 Bb5:2 C6:8 | B5:6 Ab5:2 G5:8'), pad=dict(prog=92, sec='AB')),
 'behind': dict(bpm=106, swing=.04, groove='tight', A='Am7 Am7 Am7 Am7', B='Bb7 Bb7 E7b9 E7b9',
    bass=dict(prog=39, m=['0 0 . 0 6 . 0 . 0 . 5 . 6 . 3 .', '0 0 . 0 6 . 0 . 12 . 10 . 6 5 3 .'], d=['0 0 . 0 7 . 0 . 0 . 10 . 7 . 4 .', '0 0 . 0 7 . 0 . 12 . 10 . 7 4 1 .']),
    comps=[dict(prog=28, stem='wah', pat=['x.gx.gx..xg.x.gx'], lo=52), dict(prog=29, stem='gtr', pat=['X---....X-......', 'X---..........X-'], lo=40, power=1)],
    pulse=dict(prog=43, pat='x.xxx.xxx.xxx.xx', iv=[0]), perc=dict(shaker='x.g.x.g.x.g.x.g.', anvil='............x...'), hum=1,
    hook=dict(prog=[63, 57], A='A4:3 A4:1 C5:2 D#5:4 D5:2 C5:4 | A4:2 G4:2 A4:12 | A4:3 A4:1 C5:2 D#5:4 E5:2 G5:4 | D#5:2 D5:2 C5:2 A4:10'),
    hookB=dict(prog=[61, 52], A='Bb4:4 D5:2 F5:2 Ab5:8 | G5:3 F5:3 D5:2 Bb4:8 | G#4:4 B4:2 D5:2 F5:8 | E5:3 D5:3 B4:2 G#4:8'), stab=dict(prog=61, pat='X.....X...X.....')),
}

# ---------------------------------------------------------------- what the long versions are built from ----------------------------------------------------------------
D = dict
FILLS[16] += [D(S='....X..g..X.X.XX', K='X..x..X..X......'), D(S='X.gX.gX.gX.gXXXX', K='X...............'), D(S='....X...xxX.xXxX', K='X..x..X.........'),
              D(S='....X.g.........', T='........hhmmllll', K='X..x..X.........'), D(S='....X..g.g..XXXX', K='X..x..X...X.....')]
FILLS[12] += [D(S='X.xX.xX.xXXX', K='X.....X.....'), D(S='X.X.........', T='...hh.mm.lll', K='X.....X.....')]
FILLS[20] += [D(S='....g.....X.xXxXXXXX', K='X.....x.....X.......'), D(S='....g.....X.........', T='............hhmmllll', K='X.....x.....X.......')]
BIG = {16: [D(S='X.XxX.Xx........', T='........hhmmllll', K='X...X...X.X.X.X.'), D(S='XXX.XXX.XXX.XXXX', K='X..X..X..X..X...'), D(S='X..X..X..X..XXXX', T='.hh..mm..ll.....', K='X.....X.....X...')],
       12: [D(S='XxXXxX......', T='......hhmmll', K='X..X..X..X..'), D(S='X.xX.xXxXXXX', K='X..X..X..X..')],
       20: [D(S='X.XxX.XxX.Xx........', T='............hhmmllll', K='X...X...X...X.X.X.X.'), D(S='XXX.XXX.XXX.XXX.XXXX', K='X..X..X..X..X..X....')]}

# drum breaks, four bars each; the last bar is the way out
BREAKS = {
 'funk':    [D(K='X..x..X...x..x..', S='....X..g.g.gX..g', H='xgxgxgxgxgxgxgxo'), D(K='X.....X..xX.....', S='....X.gg.g..X.g.', H='xgxgxgxgxgxgxgxg'),
             D(K='X..x..X...x..x..', S='....X..g.g.gX..g', H='xgxgxoxgxgxgxoxg'), D(K='X..X..X..X......', S='....X..X..X.XXXX', H='x.x.x.x.x.x.....')],
 'linear':  [D(K='X.....x...x.....', S='....X..g....X..g', H='.xxx.x..xx.x.xx.'), D(K='X..x......x..x..', S='....X.g..g..X...', H='.xx..x.xx.xx..xx'),
             D(K='X.....x...x.....', S='....X..g....X..g', H='.xxx.x..xx.x.xx.'), D(K='X..x..X.........', S='....X....gXgXXXX', H='.xx..x.x........')],
 'tom':     [D(K='X...X...X...X...', T='l.lm..lm.l.mh.ml', S='....x.......x...'), D(K='X...X...X...X...', T='l.lm..lmhhmml.l.', S='....x.......x..x'),
             D(K='X...X...X...X...', T='l.lm..lm.l.mh.ml', S='....x.......x...'), D(K='X...X...X.X.X.X.', T='hhhhmmmmllllllll', S='X...X...X...XXXX')],
 'disco':   [D(K='X...X...X...X...', S='....X.......X...', H='xxoxxxoxxxoxxxox'), D(K='X...X...X...X...', S='....X.......X.gX', H='xxoxxxoxxxoxxxox'),
             D(K='X...X...X...X...', S='....X.......X...', H='xxoxxxoxxxoxxxox', T='..........h.m.l.'), D(K='X...X...X...X...', S='X.X.X.X.XXXXXXXX', H='..o...o.........')],
 'electro': [D(K='X.....X...X.....', C='....X.......X...', H='xxxxxxxxxxxxxxox'), D(K='X..X..X...X..X..', C='....X.......X.X.', H='xxxxxxxxxxxxxxox'),
             D(K='X.....X...X.....', C='....X.......X...', H='xxxxxxxxxxxoxxox', T='..........h..m..'), D(K='X..X..X..X..X.X.', C='....X.......X...', S='........x.x.xxxx', H='x.x.x.x.x.x.x.x.')],
 'brush':   [D(K='X.......x.....x.', S='g.gxg.g.g.gxg.g.', P='....x.......x...'), D(K='X..x....x.......', S='g.gxg.gxg.gxgxg.', P='....x.......x..x'),
             D(K='X.......x.....x.', S='g.gxg.g.g.gxg.g.', P='....x.......x...', T='..........l...m.'), D(K='X...x...x...x...', S='x.gxx.gxx.xxXxXX')],
 'half':    [D(K='X.........x.....', S='........X.......', H='x.x.x.x.x.x.x.xo'), D(K='X.....x...x..x..', S='........X.....g.', H='x.x.x.x.x.x.x.x.'),
             D(K='X.........x.....', S='........X.......', H='x.x.x.x.x.xxx.xo'), D(K='X.....x...x.....', S='........X...XXXX', H='x.x.x.x.x.x.....')],
 'latin':   [D(K='X..x..x.X..x..x.', P='x..x..x...x.x...', T='..h.h...m.m.....', H='xgxgxgxgxgxgxgxg'), D(K='X..x..x.X..x..x.', P='x..x..x...x.x...', T='....hh..m..m.l.l', H='xgxgxgxgxgxgxgxg'),
             D(K='X..x..x.X..x..x.', P='x..x..x...x.x...', T='..h.h...m.m.....', H='xgxgxgxgxgxgxgxg'), D(K='X..x..x.X..x..x.', P='x.x.x.x.........', T='........hhmmllll', H='xgxgxgxg........')],
 'march':   [D(K='X...x...X...x...', S='X.xxX.xxX.xxXxxx'), D(K='X...x...X...x...', S='X.xxX.xxXxxxX.X.'), D(K='X...x...X...x...', S='X.xxX.xxX.xxXxxx'), D(K='X...x...X...X...', S='XxxxXxxxXXXXXXXX')],
 'stomp':   [D(K='X.....X.X.......', C='....X.......X...', Tm='..x...x...x...x.'), D(K='X.....X.X.....X.', C='....X.......X.X.', Tm='..x...x...x...x.'),
             D(K='X.....X.X.......', C='....X.......X...', Tm='..x...x...x...x.'), D(K='X.X.X.X.X.X.X.X.', C='....X...X.X.XXXX')],
 'shuffle': [D(K='X.....X..x..', S='...X.g...X.g', H='x.xx.xx.xx.x'), D(K='X..x..X.....', S='...X.g.g.X..', H='x.xx.xx.xx.x'), D(K='X.....X..x..', S='...X.g...X.g', H='x.xx.xx.xx.x'), D(K='X..X..X..X..', S='...X.xX.xXXX', H='x..x..x.....')],
 'toms12':  [D(K='X.....X.....', T='l.lm.ml.lh.m', S='...x.....x..'), D(K='X.....X..x..', T='l.lm.mhhhmml', S='...x.....x..'), D(K='X.....X.....', T='l.lm.ml.lh.m', S='...x.....x..'), D(K='X..X..X..X..', T='hhhmmmllllll', S='X..X..X..XXX')],
 'five':    [D(K='X..x..X...X..x..X...', S='....X..g.g..X..g..X.', H='xgxgxgxgxgxgxgxgxgxg'), D(K='X.....X..x..X.....x.', S='....X.g...g.....X..g', H='xgxgxgxgxgxgxgxgxgxg'),
             D(K='X..x..X...X..x..X...', S='....X..g.g..X..g..X.', H='xgxgxoxgxgxgxoxgxgxo'), D(K='X..X..X..X..X.......', S='....X..X..X..XXXXXXX', H='x.x.x.x.x.x.........')],
}
BRK = {16: 'funk', 12: 'shuffle', 20: 'five'}
# other things a kit can do for a few bars
KITS = {
 'half': {16: [D(K='X.........x.....', S='........X.......', H='x.x.x.x.x.x.x.xo'), D(K='X.....x...x..x..', S='........X.....g.', H='x.x.x.x.x.x.x.x.')],
          12: [D(K='X.....x.....', S='......X.....', H='x.xx.xx.xx.x'), D(K='X....xx.....', S='......X....g', H='x.xx.xx.xx.x')],
          20: [D(K='X.........x.........', S='..........X.........', H='x.x.x.x.x.x.x.x.x.x.'), D(K='X.....x...x.......x.', S='..........X.......g.', H='x.x.x.x.x.x.x.x.x.xo')]},
 'four': {16: [D(K='X...X...X...X...', H='..o...o...o...o.')], 12: [D(K='X..X..X..X..', H='..x..x..x..x')], 20: [D(K='X...X...X...X...X...', H='..o...o...o...o...o.')]},
 'rim':  {16: [D(K='X.........x.....', P='....x.......x...'), D(K='X......x..x.....', P='....x.......x..x')], 12: [D(K='X.....x.....', P='...x.....x..'), D(K='X.....x..x..', P='...x.....x.x')],
          20: [D(K='X.........x.........', P='..........x.....x...')]},
 'stop': {16: [D(K='X...............', Cr='X...............', Hf='....x...x...x...')], 12: [D(K='X...........', Cr='X...........', Hf='...x..x..x..')], 20: [D(K='X...................', Cr='X...................', Hf='....x...x...x...x...')]},
 'clap': {16: [D(K='X.......x.......', C='....X.......X...'), D(K='X.......x.x.....', C='....X.......X.X.')], 12: [D(K='X.....x.....', C='...X.....X..'), D(K='X.....x..x..', C='...X.....X.X')],
          20: [D(K='X.........x.........', C='....X.........X.....'), D(K='X.........x.....x...', C='....X.........X...X.')]},
 'soft': {16: [D(K='x.........x.....', P='........x.......'), D(K='x.....x...x.....', P='........x.....x.')], 12: [D(K='x.....x.....', P='......x.....')], 20: [D(K='x.........x.........', P='..........x.........')]},
}
TICK = {16: 'x.x.x.x.x.x.x.x.', 12: 'x.xx.xx.xx.x', 20: 'x.x.x.x.x.x.x.x.x.x.'}
# a percussion feature: hands only, and the last bar is the timbales' way out
HANDS = {16: [D(conga='h..lh.ll.h.lh.ll', bongo='h.hl.hl.h.hl.lhl', cowbell='x...x.x.x...x.x.', shaker='xgxgxgxgxgxgxgxg', clave='x..x..x...x.x...', K='x...x...x...x...')] * 3 +
             [D(conga='h..lh.ll........', timbale='........hh.hllll', cowbell='x...x.x.........', shaker='xgxgxgxg........', K='x...x...x.x.x.x.')],
         12: [D(conga='h.lh.lh.lh.l', bongo='hl.hl.hl.hll', cowbell='x..x..x..x..', shaker='x.xx.xx.xx.x', clave='x..x.x...x.x', K='x.....x.....')] * 3 +
             [D(conga='h.lh.l......', timbale='......hhhlll', cowbell='x..x........', shaker='x.xx.x......', K='x..x..x..x..')],
         20: [D(conga='h..lh.ll.h.lh.ll.h.l', bongo='h.hl.hl.h.hl.lhlh.hl', cowbell='x...x...x...x...x...', shaker='xgxgxgxgxgxgxgxgxgxg', clave='x..x..x...x.x...x...', K='x...x...x...x...x...')] * 3 +
             [D(conga='h..lh.ll.h.l........', timbale='............hh.hllll', cowbell='x...x...x...........', shaker='xgxgxgxgxgxg........', K='x...x...x...x.x.x.x.')]}
# rhythms a soloist says things in: two bars at a time (x a note, - it holds, . a breath), busy ones for stop time, and one-bar answers
SOLOS = {16: D(say=['..x.x.xx.x-.x---x-------........', 'x--x--x-x.x.x---..x.x.x-x-----..', 'x.xxx.x-..x.xxx-x-------....x.x.', '....x.x.xxxxx-x-..x---x---x-----', 'x-----x-----x---x.x.x.x-x-------',
                    '..xxx-x-..xxx-x-..xxxxxxx-------', 'x.x-..x.x-..x.x-x-x-x-----......', '....xxxxx---..x.x---x.x-x-------'],
               busy=['..xxxxxxx-x-x.x.xxxxxxx-x-------', '....xxxxxxxxx-..x.xxx.xxx-x-----', '.xxx.xxx.xxxxx--..xxxxxxx---....'],
               ans=['........x.xxx-x-', '......x.x.x-x---', '..........xxxxx-', '....x.xxx---x---', '........xxx.x---']),
         12: D(say=['x.xx.xx--x-.x-----......', '..xx.xx.xx-.x--x--x-----', 'x--x-xx--x-xx-----...x.x', '...xxxx.xx--x--x-xx-----', 'x-----x--x.xx--x--x-----'],
               busy=['xxxxxxx.xxxxx--xxxx-----', '...xxxxxxxxxx.xx.xx-----'], ans=['......x.xxx-', '...x.xx-x---', '......xxxx--']),
         20: D(say=['x.x.xx.x--..x.x-x---x-------............', 'x--x--x-x.x.x---x-x-x.x.x-------........', '..x.x.xxx-x-x---....x.x.xxx-x-----......', 'x-----x-----x---x---x.x.x.x-x-x---......'],
               busy=['..xxxxxxx-x-x.x.xxx-xxxxxxx-x-x---......'], ans=['........x.x.xxx-x---', '............xxxxx-x-'])}

# the blocks a form is made of. Anything not said is: section A, four bars, the tune's own groove, bass and both chord players, light percussion.
BLOCKS = {
 # ways in
 'in':   D(comp=[0]),                                                                          # the groove, one chord player short
 'inb':  D(drums='hats', comp=[], perc=0, quiet=1),                                            # bass and hats
 'ind':  D(kit=2, bass='none', comp=[], perc=2, pulse=0, fill='none'),                                # the kit alone
 'inp':  D(drums='none', bass='long', comp=[], perc=0, pad=1, quiet=1),                        # the throb and a held chord
 'vamp': D(),
 'out':  D(comp=[0], fill='big'), 'out2': D(comp=[0], fill='big', bars=2),
 # the tune
 'A1':   D(lead=[D(src='hook')]),
 'A2':   D(perc=2, stab=1, lead=[D(src='hook', dbl=1)]),
 'A3':   D(perc=2, stab=1, pad='sec', cym=1, lead=[D(src='hook', dbl=1, harm=1)]),             # everybody, with a harmony under the tune
 'Av':   D(perc=2, lead=[D(src='hook', prog='alt', var='chop grace')]),                        # somebody else plays it their way
 'At':   D(perc=2, stab=1, lead=[D(src='hook', bars=[0, 2]), D(src='hook', bars=[1, 3], prog='alt')]),      # two players hand the tune back and forth
 'Ac':   D(kit=2, drums='clap', bass='none', comp=[], perc=0, pulse=0, fill='none', quiet=1, lead=[D(src='hook', dbl=1)]),  # the tune and handclaps, nothing else
 'Ah':   D(drums='half', pad=1, lead=[D(src='hook', dbl=1)]),                                   # half time
 'B1':   D(s='B', pad='sec', lead=[D(src='hookB')]),
 'B2':   D(s='B', pad='sec', perc=2, stab=1, lead=[D(src='hookB', dbl=1)]),
 'C1':   D(s='C', pad=1, lead=[D(src='hookC')]),
 'C2':   D(s='C', perc=2, stab=1, lead=[D(src='hookC', dbl=1)]),
 # the rest of what a band does in three minutes
 'brk':  D(kit=3, drums='break', bass='none', comp=[], perc=0, pulse=0, up=1),                        # drum break
 'brk2': D(kit=3, drums='break', bass='none', comp=[], perc=0, pulse=0, up=1, bars=2),
 'pb':   D(kit=5, drums='none', bass='none', comp=[], perc=3, pulse=0, up=1),                         # the hand percussion takes it
 'dn':   D(drums='light', comp=[1], perc=2, pad='sec', up=1, lead=[D(src='hook', bars=[0, 2], vol=.7)]),          # breakdown: half the tune, half the band
 'dn2':  D(drums='none', bass='long', comp=[], perc='shake', pad=1, quiet=1, up=1, auto='dip', lead=[D(src='hook', bars=[0, 2], vol=.75, role='e')]),   # everything falls away
 'bld':  D(drums='four', fill='roll', bass='pedal', perc=2, pad=1, rise=1, auto='cresc', drop=1, up=1),            # build: a roll that gets louder, then one beat of nothing
 'so':   D(lead=[D(src='solo')]),
 'so2':  D(perc=2, stab=1, lead=[D(src='solo')]),
 'st':   D(drums='stop', bass='stop', comp='stop', perc=0, pulse=0, stab='hit', fill='big', up=1, lead=[D(src='solo', kind='busy')]),       # stop time: the band hits the one and the soloist fills the hole
 'bs':   D(drums='rim', bass='hook', comp=[], pulse=0, quiet=1),                               # the bass plays the tune
 'rf':   D(drums='riff', bass='riff', comp='riff', perc=2, pulse=0, up=1, lead=[D(src='riff', dbl=1)]),          # the whole band on one riff
 'rf2':  D(drums='riff', bass='riff', comp='riff', perc=2, pulse=0, up=1, bars=2, lead=[D(src='riff', dbl=1)]),
 'cr':   D(perc=2, lead=[D(src='hook', bars=[0, 2]), D(src='answer', bars=[1, 3])]),           # call and answer
 'dub':  D(comp=[1], perc=0, pulse=0, quiet=1, lead=[D(src='hook', bars=[0], vol=.7, role='e')]),               # drums, bass and an echo
}

# what each tune gained for its long version. mode is the scale the soloist thinks in (dor, aeo, har or blues); alt is who else may play the tune, and how many semitones away
MORE = {
 'couch':   D(mode='dor', brk='funk', C='A9 A9 Cmaj7 B7#9', alt=D(prog=[17]), solo=D(prog=17, lo=60, hi=84),
    hookC=D(prog=[17, 11], A='E5:3 C#5:3 E5:2 G5:4 F#5:4 | E5:3 C#5:3 B4:2 A4:8 | E5:3 G5:3 B5:2 A5:4 G5:4 | A5:2 F#5:2 D#5:2 B4:2 D5:8'),
    riff='E4:2 G4:1 A4:1 A#4:1 B4:2 D5:1 E5:2 D5:1 B4:1 G4:2 E4:2 | E4:2 G4:1 A4:1 A#4:1 B4:2 D5:1 E5:3 G5:1 E5:4',
    form='in A1 A2 B1 B2 brk rf Av C1 C2 dn so so2 B2 bs cr bld A3 At'),
 'kitchen': D(mode='dor', brk='linear', C='Dm9 G13 Cmaj7 E7#9', alt=D(prog=[73]), solo=D(prog=73, lo=67, hi=91),
    hookC=D(prog=[11, 73], A='F5:2 A5:2 C6:3 A5:1 F5:2 E5:6 | D5:2 F5:2 B5:3 A5:1 G5:2 E5:6 | E5:2 G5:2 B5:3 G5:1 E5:2 D5:6 | G#5:3 B5:3 D6:2 C6:2 B5:2 G#5:4'),
    riff='A4:1 C5:1 D5:1 D#5:1 E5:2 G5:2 A5:2 G5:1 E5:1 D5:2 C5:1 A4:1 | A4:1 C5:1 D5:1 D#5:1 E5:2 G5:2 A5:4 -:4',
    form='ind in A1 A2 B1 pb Av B2 C1 C2 rf so so2 dn2 bld A2 B2 st brk A3 At'),
 'attic':   D(mode='har', brk='brush', C='Ebmaj7 Ebmaj7 Abmaj7 G7b9', alt=D(prog=[10], oct=12), solo=D(prog=71, lo=55, hi=79), blocks=D(so=D(bass='walk'), st=D(bass='stop')),
    hookC=D(prog=[10, 11], A='G5:4 Bb5:2 G5:2 Eb5:4 D5:4 | G5:4 Bb5:2 D6:2 C6:8 | C6:4 Ab5:2 Eb5:2 G5:4 Eb5:4 | D5:4 F5:2 Ab5:2 B5:8'),
    riff='C4:2 Eb4:2 F#4:2 G4:2 B3:2 C4:6 | C4:2 Eb4:2 F#4:2 G4:2 Ab4:2 G4:2 F#4:2 Eb4:2',
    form='inp A1 A2 B1 dn C1 C2 so st B2 brk bs Ah bld A3 At'),
 'laundry': D(mode='dor', brk='disco', sweep=1, C='Gm9 C13 Fmaj7 A7#9', alt=D(prog=[56]), solo=D(prog=4, lo=60, hi=84),
    hookC=D(prog=[56, 11], A='D5:2 F5:2 A5:2 Bb5:2 A5:4 F5:4 | E5:2 G5:2 Bb5:2 D6:2 C6:4 A5:4 | A5:2 C6:2 E6:2 D6:2 C6:4 A5:4 | G5:3 E5:3 C#5:2 E5:2 G5:2 A5:4'),
    riff='D4:1 D5:1 -:1 D4:1 F4:1 G4:1 -:1 A4:1 C5:2 A4:1 G4:1 F4:2 D4:2 | D4:1 D5:1 -:1 D4:1 F4:1 G4:1 -:1 A4:1 C5:2 D5:2 -:4',
    form='inb in A1 A2 B1 B2 brk rf C1 C2 dn2 bld A2 so so2 B2 pb cr bld A3^2 A3^2 out'),
 'moon':    D(mode='aeo', brk='tom', blocks=D(brk=D(perc=2)), sweep=1, C='Amaj7 E Dmaj7 C#7#9', alt=D(prog=[75]), solo=D(prog=80, lo=64, hi=88, echo=.4),
    hookC=D(prog=[75, 11], A='E5:6 C#5:2 G#5:8 | B5:6 G#5:2 E5:8 | F#5:6 A5:2 C#6:8 | B5:4 G#5:4 F5:8', echo=1),
    riff='F#3:3 A3:3 C#4:2 E4:3 C#4:3 B3:2 | F#3:3 A3:3 C#4:2 F#4:8',
    form='inp inb A1 A2 B1 C1 dn2 so so2 B2 brk Av C2 bld A3 A1'),
 'station': D(mode='aeo', brk='electro', sweep=1, C='Gmaj7 A Bm7 F#7#9', alt=D(prog=[80]), solo=D(prog=80, lo=62, hi=86, echo=.35),
    hookC=D(prog=[62, 80], A='B4:2 D5:2 F#5:4 D5:2 B4:2 D5:4 | C#5:2 E5:2 A5:4 E5:2 C#5:2 E5:4 | D5:2 F#5:2 B5:4 A5:2 F#5:2 D5:4 | C#5:3 E5:3 A#5:2 A5:3 F#5:5'),
    riff='B3:1 B3:1 D4:1 B3:1 E4:1 B3:1 F#4:1 B3:1 A4:1 F#4:1 E4:1 D4:1 E4:1 D4:1 B3:2 | B3:1 B3:1 D4:1 B3:1 E4:1 B3:1 F#4:1 B3:1 A4:2 B4:2 -:4',
    form='inb in A1 A2 B1 brk rf A2 B1 C1 C2 dn2 bld so so2 B2 st brk2 rf2 Av bld A3^2 A3^2 out'),
 'belt':    D(mode='aeo', brk='five', C='Cm9 F13 Bbmaj7 D7#9', alt=D(prog=[4]), solo=D(prog=4, lo=60, hi=84),
    hookC=D(prog=[4, 11], A='G5:6 Eb5:2 D5:4 Eb5:8 | A5:6 G5:2 Eb5:4 D5:8 | F5:6 D5:2 A5:4 F5:8 | F#5:6 A5:2 C6:4 A5:4 F#5:4'),
    riff='G4:2 Bb4:2 C5:2 D5:4 F5:2 D5:2 C5:2 Bb4:2 G4:2 | G4:2 Bb4:2 C5:2 D5:4 F5:2 G5:4 -:4',
    form='in A1 A2 B1 B2 brk Av C1 C2 dn so so2 rf B2 bs bld A3 cr C2 brk2 rf2 A3 At'),
 'planet':  D(mode='dor', brk='disco', sweep=1, C='Ebmaj9 F Gm9 D7#9', alt=D(prog=[62]), solo=D(prog=7, lo=55, hi=79),
    hookC=D(prog=[62, 11], A='G5:2 -:1 G5:1 Bb5:2 D6:2 C6:4 Bb5:4 | A5:2 -:1 A5:1 C6:2 F6:2 Eb6:4 C6:4 | Bb5:2 -:1 Bb5:1 D6:2 F6:2 D6:4 Bb5:4 | A5:3 F#5:3 D5:2 F5:8'),
    riff='G4:2 G4:1 Bb4:1 C5:2 Db5:1 D5:1 F5:2 D5:2 C5:1 Bb4:1 G4:2 | G4:2 G4:1 Bb4:1 C5:2 Db5:1 D5:1 F5:2 G5:2 -:4',
    form='in A1 A2 B1 B2 rf brk C1 C2 Av dn2 bld A2 so so2 B2 pb bs bld A3^2 A3^2 out'),
 'harbor':  D(mode='har', brk='shuffle', C='F C Gm6 A7', alt=D(prog=[110]), solo=D(prog=110, lo=62, hi=86),
    hookC=D(prog=[110, 21], A='A5:2 C6:1 A5:3 F5:2 A5:1 C6:3 | G5:2 C6:1 G5:3 E5:6 | Bb5:2 D6:1 Bb5:3 G5:2 Bb5:1 D6:3 | C#6:3 A5:3 E5:6'),
    riff='D4:2 E4:1 F4:2 G4:1 A4:2 D5:1 A4:3 | D4:2 E4:1 F4:2 G4:1 A4:3 D4:3',
    form='in A1 A2 B1 Ac C1 C2 brk so so2 B2 dn rf bld A3^2 A3^2 out'),
 'docks':   D(mode='dor', brk='funk', C='Fm9 Bb9 Ebmaj7 G7#9', alt=D(prog=[18], oct=12), solo=D(prog=18, lo=55, hi=79),
    hookC=D(prog=[18, 61], A='C5:3 Ab4:3 C5:2 Eb5:4 G5:4 | D5:3 Bb4:3 D5:2 F5:4 Ab5:4 | G5:3 Eb5:3 G5:2 Bb5:4 D6:4 | B5:2 G5:2 F5:2 D5:2 Bb4:8'),
    riff='C3:2 C3:1 Eb3:1 F3:2 F#3:1 G3:1 Bb3:2 G3:2 F3:1 Eb3:1 C3:2 | C3:2 C3:1 Eb3:1 F3:2 F#3:1 G3:1 Bb3:2 C4:2 -:4',
    form='ind in A1 A2 B1 B2 st rf C1 C2 brk bs Av so so2 dn bld B2 A3 At'),
 'reef':    D(mode='aeo', brk='funk', blocks=D(brk=D(perc=2)), C='Dm7 G Cmaj7 E7', alt=D(prog=[114]), solo=D(prog=114, lo=60, hi=84, echo=.4),
    hookC=D(prog=[114, 11], A='A5:3 F5:1 D5:4 F5:3 A5:1 C6:4 | B5:3 G5:1 D5:4 G5:8 | G5:3 E5:1 C5:4 E5:3 G5:1 B5:4 | G#5:3 B5:1 D6:4 B5:8', echo=1),
    riff='A2:3 A2:1 C3:2 D3:2 E3:3 D3:1 C3:2 A2:2 | A2:3 A2:1 C3:2 D3:2 E3:4 -:4',
    form='inb A1 A2 B1 dub C1 C2 so dn2 B2 brk Av bld A3 A1'),
 'deep':    D(mode='aeo', brk='tom', C='Gbmaj7 Gbmaj7 Abm9 Bb7b9', alt=D(prog=[46], oct=12), solo=D(prog=68, lo=60, hi=82),
    hookC=D(prog=[46, 11], A='Db5:4 F5:4 Bb5:8 | Ab5:4 F5:4 Db5:8 | Eb5:4 Gb5:4 B5:8 | Ab5:4 F5:4 D5:8', echo=1),
    riff='Eb3:4 Gb3:2 Ab3:2 A3:2 Bb3:6 | Eb3:4 Gb3:2 Ab3:2 Bb3:2 Db4:2 Bb3:4',
    form='inp in A1 A2 B1 C1 brk so so2 dn2 B2 rf C2 bld A3 A1'),
 'toons':   D(mode='dor', brk='shuffle', C='Fm6 Bb7 Ebmaj7 G7b9', alt=D(prog=[71]), solo=D(prog=71, lo=58, hi=84),
    hookC=D(prog=[71, 13], A='C5:2 D5:1 F5:3 Ab5:2 F5:1 D5:3 | D5:2 F5:1 Ab5:3 Bb5:6 | Bb5:2 G5:1 Eb5:3 G5:2 Bb5:1 D6:3 | B5:2 Ab5:1 F5:3 D5:3 B4:3'),
    riff='C5:1 B4:1 C5:1 Eb5:1 D5:1 Eb5:1 G5:1 F#5:1 G5:1 C6:3 | C6:1 B5:1 Bb5:1 A5:1 Ab5:1 G5:1 F#5:1 F5:1 Eb5:1 D5:1 B4:1 C5:1',
    form='in A1 A2 B1 B2 st rf A2^1 B1^1 brk C1 C2 so so2 dn Ac bld A2^2 B2^2 pb rf cr C2 bld A3 At'),
 'noon':    D(mode='aeo', brk='march', C='C D G B7', alt=D(prog=[22], oct=-12), solo=D(prog=27, lo=52, hi=76),
    hookC=D(prog=[22, 105], A='E5:3 G5:1 E5:4 C5:2 E5:6 | F#5:3 A5:1 F#5:4 D5:2 F#5:6 | G5:3 B5:1 D6:4 B5:2 G5:6 | F#5:4 D#5:4 B4:8'),
    riff='E3:3 E3:1 G3:2 A3:2 B3:3 A3:1 G3:2 E3:2 | E3:3 E3:1 G3:2 A3:2 B3:2 D4:2 E4:4',
    form='inp in A1 A2 B1 B2 brk Ac C1 C2 rf Av so so2 dn B2 st bld A3^2 A3^2 brk2 out2'),
 'late':    D(mode='dor', brk='brush', C='Ebm9 Ab13 Dbmaj7 F7#9', alt=D(prog=[11], oct=12), solo=D(prog=59, lo=58, hi=80), blocks=D(so=D(bass='walk'), so2=D(bass='walk')),
    hookC=D(prog=[11, 59], A='Bb4:3 Db5:3 F5:2 Gb5:4 F5:4 | C5:3 Eb5:3 Gb5:2 F5:8 | Ab4:3 C5:3 F5:2 Eb5:4 C5:4 | A4:3 C5:3 Eb5:2 Ab5:4 F5:4'),
    riff='Bb2:2 Db3:2 E3:2 F3:2 Ab3:2 F3:2 E3:2 Db3:2 | Bb2:2 Db3:2 E3:2 F3:2 Ab3:2 Bb3:6',
    form='inb A1 A2 B1 so so2 C1 C2 brk bs st B2 dn Av bld A3 At'),
 'show':    D(mode='dor', brk='funk', C='Bbm9 Eb13 Abmaj7 C7#9', alt=D(prog=[13], oct=12), solo=D(prog=11, lo=60, hi=84),
    hookC=D(prog=[13, 11], A='F5:2 Ab5:2 C6:2 Ab5:2 F5:2 Db5:2 F5:4 | G5:2 Bb5:2 Db6:2 Bb5:2 G5:2 Eb5:2 G5:4 | C6:2 Eb6:2 G6:2 Eb6:2 C6:2 Ab5:2 C6:4 | E5:2 G5:2 Bb5:2 Eb6:2 C6:8'),
    riff='F4:1 F4:1 -:1 F4:1 Ab4:2 Bb4:2 C5:1 C5:1 -:1 C5:1 Eb5:2 F5:2 | F5:2 Eb5:2 C5:2 Bb4:2 Ab4:2 F4:6',
    form='ind in A1 A2 B1 B2 pb rf C1 C2 Av so so2 dn2 bld A2 B2 st brk bld A3^2 A3^2 out'),
 'patio':   D(mode='aeo', brk='latin', C='Fmaj7 Fmaj7 Dm9 E7b9', alt=D(prog=[24]), solo=D(prog=24, lo=55, hi=79),
    hookC=D(prog=[24, 11], A='A5:3 C6:3 E6:2 C6:3 A5:3 E5:2 | A5:3 C6:3 E6:2 D6:8 | F5:3 A5:3 C6:2 A5:3 F5:3 E5:2 | G#5:3 B5:3 D6:2 F6:4 E6:4'),
    riff='A4:1 C5:1 E5:2 A4:1 C5:1 E5:2 G#4:1 B4:1 E5:2 G#4:1 B4:1 E5:2 | A4:1 C5:1 E5:2 A4:1 C5:1 E5:2 A5:4 -:4',
    form='inb in A1 A2 B1 C1 pb so so2 B2 dn Av C2 rf brk bld A3 B2 At'),
 'patch':   D(mode='blues', brk='stomp', C='Bb C7 Bb D7#9', alt=D(prog=[105]), solo=D(prog=110, lo=62, hi=86),
    hookC=D(prog=[105, 110], A='D5:2 F5:2 Bb5:2 F5:2 D5:2 F5:2 Bb4:4 | E5:2 G5:2 Bb5:2 G5:2 E5:2 G5:2 C5:4 | D5:2 F5:2 Bb5:2 D6:2 Bb5:2 F5:2 D5:4 | F#5:3 A5:1 C6:4 A5:2 F#5:2 D5:4'),
    riff='G3:2 G3:2 Bb3:1 B3:1 D4:2 F4:2 D4:2 Bb3:1 B3:1 G3:2 | G3:2 G3:2 Bb3:1 B3:1 D4:2 F4:2 G4:4 -:2',
    form='ind in A1 A2 B1 st rf C1 C2 so so2 Ac brk B2 dn bld A3 At'),
 'tree':    D(mode='dor', brk='tom', C='Fmaj7 C Bbmaj7 A7', alt=D(prog=[12], oct=-12), solo=D(prog=73, lo=67, hi=91),
    hookC=D(prog=[12, 75], A='A5:2 C6:2 A5:2 F5:2 A5:2 C6:2 E6:4 | G5:2 C6:2 G5:2 E5:2 G5:2 C6:2 D6:4 | F5:2 Bb5:2 F5:2 D5:2 F5:2 A5:2 D6:4 | E5:2 A5:2 C#6:2 E6:2 C#6:4 A5:4'),
    riff='D4:2 F4:2 G4:2 A4:2 C5:2 A4:2 G4:2 F4:2 | D4:2 F4:2 G4:2 A4:2 C5:2 D5:6',
    form='inb in A1 A2 B1 B2 pb C1 C2 Av so so2 dn2 rf brk B2 bs bld A3 At'),
 'heap':    D(mode='dor', brk='funk', C='F#m9 B9 Emaj7 G#7#9', alt=D(prog=[16], oct=12), solo=D(prog=16, lo=55, hi=79),
    hookC=D(prog=[16, 11], A='-:2 A4:2 C#5:2 E5:2 G#5:3 F#5:1 E5:4 | -:2 A4:2 B4:2 D#5:2 F#5:3 D#5:1 C#5:4 | -:2 G#4:2 B4:2 D#5:2 E5:3 D#5:1 B4:4 | -:2 F#4:2 G#4:2 B4:2 C5:4 D#5:4'),
    riff='C#3:2 E3:1 F#3:1 G3:1 G#3:1 B3:2 C#4:2 B3:1 G#3:1 F#3:1 E3:1 C#3:2 | C#3:2 E3:1 F#3:1 G3:1 G#3:1 B3:2 C#4:4 -:4',
    form='in A1 A2 B1 brk rf C1 C2 so so2 dn bs B2 Ah bld A3 At'),
 'list':    D(mode='dor', brk='linear', C='Bbmaj7 Bbmaj7 Am7b5 D7b9', alt=D(prog=[66], oct=-12), solo=D(prog=66, lo=52, hi=76), blocks=D(so=D(bass='walk'), so2=D(bass='walk')),
    hookC=D(prog=[66, 11], A='F5:2 -:2 D5:2 F5:2 A5:4 F5:4 | G5:2 -:2 F5:2 D5:2 Bb4:8 | Eb5:2 -:2 C5:2 Eb5:2 G5:4 Eb5:4 | F#5:2 A5:2 C6:2 Eb6:2 D6:8', down=12),
    riff='G4:2 -:2 Bb4:2 -:2 C5:2 C#5:2 D5:4 | G5:2 -:2 F5:2 -:2 D5:2 Bb4:2 G4:4',
    form='inb in A1 A2 B1 B2 brk cr C1 C2 so so2 st rf dn Av B2 bs bld A3 A3^2 out'),
 'letters': D(mode='aeo', brk='funk', C='Abmaj7 Abmaj7 Bbm9 C7#9', alt=D(prog=[12], oct=-12), solo=D(prog=4, lo=58, hi=82),
    hookC=D(prog=[12, 4], A='Eb5:2 G5:2 C6:4 Bb5:1 G5:3 Eb5:4 | F5:2 G5:6 -:8 | F5:2 Ab5:2 C6:4 Bb5:1 Ab5:3 F5:4 | E5:2 G5:2 Bb5:4 Eb6:2 C6:6'),
    riff='F3:2 C4:2 Bb3:1 Ab3:1 F3:2 -:2 Eb3:2 E3:2 F3:2 | F3:2 C4:2 Bb3:1 Ab3:1 F3:2 -:2 Ab3:2 Bb3:2 C4:2',
    form='inp in A1 A2 B1 C1 brk Av so so2 dn2 B2 rf C2 bs bld A3 At'),
 'freezer': D(mode='aeo', brk='electro', sweep=1, C='Ebmaj7 Bb Abmaj7 G7b9', alt=D(prog=[88]), solo=D(prog=11, lo=60, hi=84, echo=.4),
    hookC=D(prog=[88, 9], A='Bb5:4 G5:2 Eb5:2 D5:4 Eb5:4 | F5:4 D5:2 Bb4:2 D5:8 | Eb5:4 C5:2 Ab4:2 G5:4 Eb5:4 | D5:4 F5:2 Ab5:2 G5:8', echo=1),
    riff='C5:1 G5:1 C6:2 C5:1 G5:1 Bb5:2 C5:1 G5:1 Ab5:2 G5:2 Eb5:2 | C5:1 G5:1 C6:2 C5:1 G5:1 Bb5:2 Ab5:2 G5:2 C5:4',
    form='inp inb A1 A2 B1 C1 C2 brk so so2 dn2 bld A2 B2 rf Av bld A3 A1'),
 'behind':  D(mode='dor', brk='funk', C='Dm9 Dm9 F9 E7b9', alt=D(prog=[18]), solo=D(prog=18, lo=57, hi=81),
    hookC=D(prog=[62, 11], A='A4:3 A4:1 C5:2 E5:4 D5:2 C5:4 | A4:2 C5:2 D5:12 | A4:3 A4:1 C5:2 Eb5:4 F5:2 G5:4 | G#5:2 F5:2 D5:2 B4:2 G#4:8'),
    riff='A3:1 A3:1 -:1 A3:1 C4:2 D4:1 D#4:1 E4:2 G4:2 E4:1 D4:1 C4:2 | A3:1 A3:1 -:1 A3:1 C4:2 D4:1 D#4:1 E4:2 G4:2 A4:4',
    form='ind in A1 A2 B1 B2 brk rf C1 C2 st so so2 dn2 bld B2 brk2 rf2 A3^2 A3^2 out'),
}
for _k, _v in MORE.items(): SONGS[_k].update(_v)
for _k in ('attic', 'moon', 'reef', 'deep', 'late', 'patio', 'letters', 'freezer'):      # the slow ones: nobody chops these tunes up. The other player leans into the notes instead, with a harmony underneath
    SONGS[_k].setdefault('blocks', {})['Av'] = D(perc=2, lead=[D(src='hook', prog='alt', var='grace', harm=1)])

# ---------------------------------------------------------------- the menus ----------------------------------------------------------------
# The theme song (title, campaigns, settings): slow, minor, a synthesiser bass that never stops, a sequencer, a string machine, one plain tune. After John Carpenter's film scores.
# Then one quiet tune for each campaign's map: the tunes of its four places, slowed down, in one key, played by two or three people after closing time.
GROOVES['carp'] = D(K=['X.......X.......', 'X.......X.....x.'], S=['....X.......X...'], C=['....x.......x...'], H=['x.x.x.x.x.x.x.x.', 'x.x.x.x.x.x.x.xo'])
def _q(pad=0, drums='soft'):                                            # the blocks of a map tune: a way in, the four places one after another with a breath in the middle, a way out
    tune = lambda s, src: D(s=s, drums=drums, comp=[0], pad=pad, fill='none', lead=[D(src=src)])
    return D(q0=D(drums='none', bass='long', comp=[1], perc='shake', pad=1, quiet=1, fill='none'), qi=D(drums=drums, pad=1, quiet=1, fill='none'), qo=D(drums='none', bass='long', comp=[0], perc='shake', pad=1, quiet=1, fill='none'),
             qA=tune('A', 'hook'), qB=tune('B', 'hookB'), qC=tune('C', 'hookC'), qD=tune('D', 'hookD'))
_BASS = D(m=['0 . . . . . . . 7 . . . . . 0 .', '0 . . . . . . . 7 . . . 5 . 3 .'], d=['0 . . . . . . . 7 . . . . . 0 .', '0 . . . . . . . 7 . . . 4 . 2 .'], x=['0 . . . . . . . . . . . . . . .'])
MENUS = {
 'theme': D(bpm=96, swing=0, groove='carp', kit=25, mode='aeo', sweep=1, lufs=-17.5, db=D(bass=-2, throb=4.5, pulse=3, pad=2, arp0=6, hats=-2),
    A='Em Em C D Em Em C B7', B='Am Am F F Am Am B7 B7',
    bass=D(prog=38, m=['0 . 0 . 12 . 0 . 0 . 0 . 12 . 0 .', '0 . 0 . 12 . 0 . 0 . 12 . 10 . 12 .'], d=['0 . 0 . 12 . 0 . 0 . 0 . 12 . 0 .', '0 . 0 . 12 . 0 . 0 . 12 . 7 . 12 .']),
    comps=[D(prog=81, stem='arp', pat=['x.xxx.xxx.xxx.xx', 'x.xxx.xxx.xxxxxx'], lo=64, arp=1, echo=1), D(prog=0, stem='gtr', pat=['X-------........', '..........X-----'], lo=40, power=1)],
    pulse=D(prog=39, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=D(shaker='..g...g...g...g.'), pad=D(prog=50, sec='AB'),
    hook=D(prog=[81, 80], echo=1, A='B4:8 E5:4 D5:4 | B4:12 G4:4 | E5:8 G5:4 F#5:4 | D5:12 A4:4 | B4:8 E5:4 D5:4 | G5:12 F#5:4 | E5:8 C5:4 E5:4 | D#5:12 -:4'),
    hookB=D(prog=[62, 81], A='C5:6 B4:2 A4:8 | E5:6 D5:2 C5:8 | A5:8 G5:4 F5:4 | A5:12 -:4 | C5:6 B4:2 A4:8 | E5:6 D5:2 C5:8 | F#5:8 A5:4 F#5:4 | D#5:12 -:4'),
    blocks=D(t0=D(drums='hats', comp=[], perc=0, quiet=1, fill='none'), t1=D(drums='soft', comp=[1], perc=0, pad=1, quiet=1, fill='none'),
             TA=D(bars=8, comp=[1], pad=1, lead=[D(src='hook')]), TA2=D(bars=8, pad=1, perc=2, lead=[D(src='hook', dbl=1)]), TB=D(s='B', bars=8, pad=1, perc=2, lead=[D(src='hookB')]),
             tk=D(drums='none', bass='long', perc=0, quiet=1, up=1, auto='dip', fill='none'), TA3=D(bars=8, pad=1, perc=2, cym=1, lead=[D(src='hook', dbl=1, harm=1)]),
             to=D(drums='hats', bass='long', comp=[], perc=0, pad=1, quiet=1, fill='none')),
    form='t0 t1 TA TA2 TB tk TA3 to'),
 # The House: Under the Couch, Kitchen Floor, Attic, Laundry Room, all in E minor
 'm_house': D(bpm=76, swing=.1, groove='brush', calm=1, lufs=-20, blocks=_q(), form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-3, kick=-2),
    A='Em9 Em9 Em9 Em9', B='Em7 A9 Em7 A9', C='Em Em/D# Em/D Em/C#', D='Em9 Em9 A13 Em9', bass=D(prog=32, **_BASS),
    comps=[D(prog=4, stem='keys', pat=['X-------....x-..', '..X-----........'], lo=57), D(prog=24, stem='gtr', pat=['....x-......x-..', '....x-....x-....'], lo=55, echo=1)],
    pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.x.g.x.g.x.g.x.', wood='h.......l.......'), pad=D(prog=89, sec='ABCD'),
    hook=D(prog=[11], A='-:2 B4:2 D5:2 B4:3 A#4:1 A4:2 G4:4 | A4:2 G4:2 E4:12 | -:2 B4:2 D5:2 E5:3 D5:1 B4:2 A4:4 | A#4:3 A4:1 G4:2 E4:10'),
    hookB=D(prog=[12], down=5, A='A4:2 C5:2 D5:1 D#5:1 E5:3 -:1 G5:2 E5:4 | F#5:2 E5:2 D5:4 C5:2 A4:6 | A4:2 C5:2 D5:1 D#5:1 E5:3 -:1 A5:2 G5:4 | E5:2 D5:2 C5:2 A4:10'),
    hookC=D(prog=[10], down=-16, A='G4:6 F#4:2 G4:4 C5:4 | B4:12 -:4 | G4:6 F#4:2 G4:4 D5:4 | C5:6 Eb5:2 A4:8'),
    hookD=D(prog=[73], down=10, A='-:2 F5:1 G5:1 A5:4 G5:2 F5:2 D5:4 | -:2 C5:2 D5:2 F5:6 D5:4 | -:2 F5:1 G5:1 A5:4 C6:2 A5:2 G5:4 | F5:2 G5:1 F5:1 D5:4 C5:2 D5:6')),
 # The Far Side: Lint Moon, Tin Can Station, Marble Belt, Planet Sock, all in F sharp minor
 'm_far': D(bpm=72, swing=0, groove='half', kit=25, calm=1, lufs=-20, blocks=_q(1), form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
    A='F#m9 F#m9 Dmaj7 C#7#9', B='F#m7 F#m7 F#m7 F#m7', C='F#m9 F#m9 F#m9 F#m9', D='F#m9 F#m9 B9 B9', bass=D(prog=38, sub=1, **_BASS),
    comps=[D(prog=98, stem='arp', pat=['x.x.x.x.x.x.x.x.'], lo=66, arp=1, echo=1), D(prog=4, stem='keys', pat=['X---------......', '......X-----....'], lo=58)],
    pulse=D(prog=38, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g...x...g...x...'), pad=D(prog=89, sec='ABCD'),
    hook=D(prog=[79], echo=1, A='C#5:6 A4:2 G#4:8 | F#4:4 G#4:4 A4:8 | C#5:6 E5:2 D5:8 | B4:4 G#4:4 F4:8'),
    hookB=D(prog=[80], echo=1, down=5, A='B4:3 D5:3 F#5:2 E5:3 D5:3 B4:2 | A4:3 B4:3 D5:2 F5:3 E5:5 | B4:3 D5:3 F#5:2 A5:3 F#5:3 E5:2 | D5:3 C#5:3 B4:10'),
    hookC=D(prog=[73], down=1, A='D5:4 C#5:2 D5:4 G5:6 | F5:4 D5:2 C5:4 Bb4:6 | D5:4 C#5:2 D5:4 A5:6 | G5:4 F5:4 D5:8'),
    hookD=D(prog=[11], echo=1, down=1, A='G5:2 -:1 G5:1 F5:2 D5:2 F5:4 -:4 | -:4 C5:2 D5:2 F5:2 G5:6 | E5:2 -:1 E5:1 D5:2 Bb4:2 D5:4 -:4 | -:4 G4:2 Bb4:2 C5:2 D5:6')),
 # High Tide: Duck Harbor, Shipyard, Sponge Reef, Deep End, all in D minor, rocking in threes
 'm_tide': D(bpm=66, bar=12, swing=0, groove='shanty', calm=1, lufs=-20, blocks=_q(), form='q0 qA qB qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
    A='Dm A7 Dm A7', B='Dm7 Dm7 Dm7 Dm7', C='Dm7 Dm7 Gm7 Dm7', D='Dm9 Dm9 Bbmaj7 A7b9',
    bass=D(prog=32, m=['0 . . . . . 7 . . 0 . .', '0 . . . . . 7 . . 5 . 3'], d=['0 . . . . . 7 . . 0 . .', '0 . . . . . 7 . . 4 . 2']),
    comps=[D(prog=24, stem='arp', pat=['x.xx.xx.xx.x'], lo=55, arp=1), D(prog=4, stem='keys', pat=['X-----......', '...X-----...'], lo=57)],
    pulse=D(prog=43, pat='x.....x.....', iv=[0]), perc=D(shaker='g.gx.gg.gx.g', wood='h.....l.....'), pad=D(prog=89, sec='ABCD'),
    hook=D(prog=[21], A='D5:2 E5:1 F5:3 E5:2 D5:1 A4:3 | C#5:2 D5:1 E5:3 A4:6 | D5:2 E5:1 F5:3 A5:2 G5:1 F5:3 | E5:3 C#5:3 A4:6'),
    hookB=D(prog=[57], down=-2, A='C4:2 Eb4:1 F4:2 F#4:1 G4:3 Bb4:2 G4:1 | F4:2 Eb4:1 C4:9 | C4:2 Eb4:1 F4:2 F#4:1 G4:3 C5:2 Bb4:1 | G4:2 F4:1 Eb4:3 C4:6'),
    hookC=D(prog=[22], echo=1, down=7, A='E5:2 D5:1 C5:3 A4:6 | -:3 C5:2 D5:1 E5:6 | F5:2 E5:1 D5:3 A4:6 | -:3 G4:2 A4:1 C5:2 A4:4'),
    hookD=D(prog=[71], down=1, A='Bb4:6 A4:1 Bb4:2 Gb4:3 | F4:5 Gb4:1 Eb4:6 | Bb4:6 B4:3 Bb4:3 | Ab4:3 F4:3 D4:6')),
 # Channel Hopping: Late Show, Saturday Cartoons, High Noon, Spin to Win, all in C minor, after the last programme
 'm_tv': D(bpm=74, swing=.2, groove='brush', kit=40, calm=1, lufs=-20, form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
    blocks=_q(0, 'groove'),
    A='Cm6 Cm6 Cm6 Cm6', B='Cm6 Cm6 Cm6 Cm6', C='Cm Cm Eb Bb', D='Cm7 F9 Cm7 F9', bass=D(prog=32, **_BASS),
    comps=[D(prog=4, stem='keys', pat=['..X-----......x-', '......X---......'], lo=58), D(prog=26, stem='gtr', pat=['....x-......x-..'], lo=55, echo=1)],
    pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(snap='....x.......x...', shaker='..g...g...g...g.'), pad=D(prog=89, sec='ABCD'),
    hook=D(prog=[59], down=-2, A='Bb3:3 Db4:3 F4:2 E4:4 Eb4:4 | Db4:3 C4:1 Bb3:12 | Bb3:3 Db4:3 F4:2 G4:4 F4:4 | E4:2 Eb4:2 Db4:4 Bb3:8'),
    hookB=D(prog=[45], down=12, A='G5:3 F#5:1 G5:4 Eb5:4 C5:4 | -:3 C5:1 Eb5:3 F5:1 F#5:4 G5:4 | Bb5:3 A5:1 Ab5:4 G5:4 Eb5:4 | F5:3 F#5:1 F5:3 Eb5:1 C5:8'),
    hookC=D(prog=[78], echo=1, down=4, A='B5:6 A5:1 B5:1 G5:4 E5:4 | D5:2 E5:2 G5:4 E5:8 | B5:6 D6:1 B5:1 A5:4 G5:4 | F#5:3 D5:3 A4:10'),
    hookD=D(prog=[11], down=5, A='C5:1 C5:1 -:1 C5:1 Eb5:2 F5:4 -:2 Ab5:2 F5:2 | D5:2 C5:2 Bb4:4 C5:8 | C5:1 C5:1 -:1 C5:1 Eb5:2 F5:4 -:2 Bb5:2 Ab5:2 | F5:2 D5:2 C5:4 F5:8')),
 # Out the Cat Door: Patio, Treehouse, Vegetable Patch, Compost Heap, all in A minor, at dusk
 'm_yard': D(bpm=80, swing=.03, groove='latin', calm=1, lufs=-20, blocks=_q(), form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
    A='Am9 E7b9 Am9 Am9', B='Am9 Am9 D7 Am9', C='A7#9 A7#9 A7#9 A7#9', D='Am7 Am7 Am7 Am7', bass=D(prog=32, **_BASS),
    comps=[D(prog=24, stem='gtr', pat=['X..X..X...X..X..', '..X..X..X..X..X.'], lo=57), D(prog=11, stem='keys', pat=['X-------........'], lo=64)],
    pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.x.g.x.g.x.g.x.', conga='....l..h....lh..'), pad=D(prog=89, sec='ABCD'),
    hook=D(prog=[73], A='E5:6 D5:2 C5:4 B4:4 | D5:4 B4:4 G#4:8 | E5:6 F5:2 E5:4 C5:4 | B4:4 C5:2 B4:2 A4:8'),
    hookB=D(prog=[108], down=5, A='D5:2 F5:2 A5:2 G5:4 E5:2 C5:4 | D5:2 F5:2 A5:2 C6:4 A5:2 G5:4 | B5:2 A5:2 G5:2 D5:4 E5:2 F5:4 | E5:2 D5:2 C5:2 A4:4 C5:2 D5:4'),
    hookC=D(prog=[22], down=-2, A='D5:3 F5:1 D5:2 C5:2 Bb4:4 G4:4 | -:4 Bb4:2 C5:1 C#5:1 D5:8 | D5:3 F5:1 G5:2 F5:2 D5:4 C5:4 | Bb4:2 C5:1 Bb4:1 G4:12'),
    hookD=D(prog=[70], down=4, A='C#4:3 C#4:1 E4:2 F#4:2 G4:4 F#4:4 | E4:3 F#4:1 E4:2 C#4:10 | C#4:3 C#4:1 E4:2 F#4:2 G4:2 G#4:2 B4:4 | G#4:3 F#4:1 E4:2 C#4:10')),
 # The Fridge Door: Freezer, Alphabet Town, Shopping List, Behind the Fridge, all in C minor, with the fridge humming
 'm_fridge': D(bpm=70, swing=.08, groove='frost', kit=25, calm=1, hum=1, lufs=-20, blocks=_q(1), form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
    A='Cm9 G7b9 Abmaj7 Fm9', B='Cm9 Cm9 Abmaj9 G7#9', C='Cm6 Cm6 Cm6 Cm6', D='Cm7 Cm7 Cm7 Cm7', bass=D(prog=38, sub=1, **_BASS),
    comps=[D(prog=98, stem='arp', pat=['x.xx.xx.x.xx.xx.'], lo=67, arp=1, echo=1), D(prog=4, stem='keys', pat=['X-----..x-......', '..X-----....x-..'], lo=58)],
    pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.g.g.g.g.g.g.g.'), pad=D(prog=92, sec='ABCD'),
    hook=D(prog=[8], echo=1, A='G5:2 Eb5:2 C5:2 G5:2 Ab5:4 G5:4 | F5:2 D5:2 B4:2 F5:2 Eb5:8 | G5:2 Eb5:2 C5:2 G5:2 C6:4 Bb5:4 | Ab5:2 G5:2 F5:2 C5:2 Eb5:8'),
    hookB=D(prog=[11], echo=1, down=5, A='C5:2 Eb5:2 F5:4 Eb5:1 C5:3 Ab4:4 | Bb4:2 C5:6 -:8 | C5:2 Eb5:2 F5:4 Ab5:1 G5:3 F5:4 | Eb5:2 C5:6 Bb4:2 Ab4:6'),
    hookC=D(prog=[59], down=-5, A='G4:2 -:2 Bb4:2 D5:2 C#5:2 D5:2 Bb4:4 | A4:2 Bb4:2 G4:4 -:8 | G4:2 -:2 Bb4:2 D5:2 E5:2 D5:2 Bb4:4 | C5:2 C#5:2 D5:4 G4:8'),
    hookD=D(prog=[70], down=9, A='A4:3 A4:1 C5:2 D#5:4 D5:2 C5:4 | A4:2 G4:2 A4:12 | A4:3 A4:1 C5:2 D#5:4 E5:2 G5:4 | D#5:2 D5:2 C5:2 A4:10')),
}
SONGS.update(MENUS)

# ---------------------------------------------------------------- how it went ----------------------------------------------------------------
# The sting for winning a level, one for each campaign. 'win' itself (The House: Em9, G13, A9, E7#9) and 'lose' are written out in band.sting, as they always were.
# The other five are the same band doing the same job in about three seconds: the horn section hits a few chords and holds the last one, bass and drums hit with it, a cymbal,
# and the vibraphone runs up. What differs is the key, the rhythm, the cadence, and which horn rides on top of the section (top is its General MIDI number).
# hits are (step, steps long, chord); lead is the note the extra horn plays on each hit; bass (step, steps long, note); snare (step, how hard); run is (step it starts on, notes).
STINGS = {
 'win_far':    D(bpm=112, secs=3.2, top=62, hits=[(0, .6, 'Dmaj7'), (1, .6, 'Dmaj7'), (2, 1.2, 'Dmaj7'), (4, 1.8, 'E'), (7, 6, 'F#')], lead='A4 A4 A4 B4 C#5',                      # The Far Side: three quick ones, then up a step and up again to a bright F sharp. Synthesiser brass on top
                 bass=[(0, .5, 38), (1, .5, 38), (2, 1.4, 38), (4, 2.4, 40), (7, 6, 42)], kick=[0, 2, 4, 7], snare=[(3, .6), (6, .7), (6.5, .9)], cym=[0, 7], run=(7, [66, 68, 70, 73, 75, 78])),
 'win_tide':   D(bpm=104, secs=3.4, top=60, hits=[(0, 1.3, 'D'), (2, .6, 'D'), (3, 1.3, 'G13'), (5, .8, 'A13'), (6, 6.5, 'D9')], lead='A4 A4 B4 C#5 D5',                             # High Tide: a rolling long-short, long-short, home. French horn on top
                 bass=[(0, 1.6, 38), (2, .7, 38), (3, 1.6, 43), (5, .8, 45), (6, 6.5, 38)], kick=[0, 3, 6], snare=[(2, .6), (5, .8), (5.5, .7)], cym=[0, 6], run=(6, [62, 66, 69, 72, 74, 78])),
 'win_tv':     D(bpm=120, secs=3.2, top=56, hits=[(0, .45, 'C'), (1, .45, 'C'), (2, .45, 'C'), (3, 1.6, 'F9'), (5, .8, 'D9'), (6, .8, 'G13'), (8, 6, 'Cmaj9')], lead='G4 G4 G4 A4 A4 B4 D5',  # Channel Hopping: a game-show fanfare. Trumpet on top
                 bass=[(0, .4, 36), (1, .4, 36), (2, .4, 36), (3, 1.8, 41), (5, .8, 38), (6, .9, 43), (8, 6, 36)], kick=[0, 3, 5, 6, 8], snare=[(1, .5), (2, .6), (4.5, .5), (7, .7), (7.5, .9)], cym=[0, 8], run=(8, [67, 69, 72, 74, 76, 79])),
 'win_yard':   D(bpm=112, secs=3.2, top=57, hits=[(0, 2.4, 'A9'), (4, 1.5, 'D9'), (6, .5, 'E7#9'), (7, .5, 'E7#9'), (8, 6, 'A13')], lead='E4 F#4 G4 G4 A4',                          # Out the Cat Door: one big chord, an answer, and cha-cha-cha. Trombone on top
                 bass=[(0, 2.6, 45), (4, 1.6, 38), (6, .5, 40), (7, .5, 40), (8, 6, 45)], kick=[0, 4, 6, 7, 8], snare=[(2, .5), (3, .7), (5, .6), (6, .8), (7, .8)], cym=[0, 8], run=(8, [64, 69, 73, 76, 79, 81])),
 'win_fridge': D(bpm=108, secs=3.3, top=59, hits=[(0, .7, 'Gm9'), (2, .7, 'Bb13'), (3, 1.6, 'C9'), (5, 2.4, 'Ebmaj7'), (8, 6, 'G7#9')], lead='D5 D5 E5 G5 Bb5',                      # The Fridge Door: a climb in two short steps and two long ones. Muted trumpet on top
                 bass=[(0, .8, 43), (2, .7, 46), (3, 1.8, 48), (5, 2.6, 39), (8, 6, 43)], kick=[0, 3, 5, 8], snare=[(2, .6), (4, .5), (7, .7), (7.5, .9)], cym=[0, 8], run=(8, [67, 70, 73, 74, 77, 79])),
}
import score_mail; score_mail.add(SONGS, STINGS, D, _q, _BASS)          # and the tunes of Nice Package

import lodge; lodge.add(SONGS, STINGS, D, _q, _BASS)          # The Shag Lodge
