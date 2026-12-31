"""Dust-Up: the tunes of Nice Package, in the same notation as score.py, which calls add() with its last line. Shorter than the others (about a minute and a half to a loop), because the
handoff package has little room left. Record and pack them like all the rest: python3 slim.py add pk_sky pk_sewer pk_fair pk_returns m_mail (10.0). Only the win still goes through band.py and pack.py."""
def add(SONGS, STINGS, D, q, BASS):
    SONGS.update({
     # Air Male: an airport lounge at thirty thousand feet. A samba with a loosened tie, a vibraphone and a flute that has had two gin and tonics
     'pk_sky': D(bpm=112, swing=.04, groove='latin', mode='dor', brk='latin', A='Dm9 G13 Dm9 G13', B='Gm9 C13 Fmaj9 A7#9', C='Bbmaj9 Bbmaj9 Em7b5 A7b9',
        bass=D(prog=33, m=['0 . . 0 . . 7 . 10 . . 7 . . 12 .', '0 . . 0 . x 7 . 10 . 12 . 10 . 7 .'], d=['0 . . 0 . . 7 . 9 . . 10 . . 4 .', '0 . . 0 . x 7 . 10 . 9 . 7 . 4 .']),
        comps=[D(prog=24, stem='gtr', pat=['X..X..X...X..X..', '..X..X..X..X..X.'], lo=55), D(prog=4, stem='keys', pat=['X---......x-....', '......X---..x-..'], lo=60)],
        pulse=D(prog=42, pat='x.xxx.xxx.xxx.xx', iv=[0]), perc=D(shaker='xgxgxgxgxgxgxgxg', conga='h..l.hl..h.l.hll', tamb='....x.......x...'), stab=D(prog=61, pat='......X.....X...'),
        hook=D(prog=[11, 73], A='A5:3 F5:3 E5:2 D5:4 -:4 | B4:2 D5:2 E5:3 F5:1 E5:8 | A5:3 F5:3 E5:2 D5:4 C5:2 A4:2 | B4:3 C5:1 D5:4 E5:6 -:2'),
        hookB=D(prog=[73], A='Bb5:4 A5:2 G5:2 D5:8 | E5:4 G5:2 A5:2 Bb5:8 | A5:4 G5:2 E5:2 C5:8 | C#5:3 E5:3 G5:2 C6:4 A5:4'),
        hookC=D(prog=[11, 73], A='D5:2 F5:2 A5:3 C6:1 A5:8 | C6:2 A5:2 F5:4 D5:8 | E5:2 G5:2 Bb5:3 D6:1 Bb5:8 | A5:4 G5:2 E5:2 C#5:8'),
        riff='D4:1 F4:1 G4:1 G#4:1 A4:2 C5:2 A4:1 G4:1 F4:2 D4:2 C4:2 | D4:1 F4:1 G4:1 G#4:1 A4:2 C5:2 D5:4 -:4', alt=D(prog=[78]), solo=D(prog=11, lo=62, hi=86),
        form='in A1 A2 B1 C1 pb rf so B2 bld A3 At'),
     # The Lower Intestine: slow, wet and a little too warm. A baritone saxophone and a bassoon, up to the ankles, and something that drips
     'pk_sewer': D(bpm=88, swing=.16, groove='boom', mode='blues', brk='funk', A='Cm9 Cm9 Cm9 F9', B='Abmaj7 G7#9 Abmaj7 G7#9', C='Fm9 Bb13 Ebmaj7 G7#9',
        bass=D(prog=33, m=['0 . x 0 . . 3 . 5 . 6 . 7 . x .', '0 . x 0 . . 10 . 12 . x 10 7 . 5 .'], d=['0 . x 0 . . 4 . 7 . 9 . 10 . x .', '0 . x 0 . . 10 . 12 . x 10 7 . 4 .']),
        comps=[D(prog=7, stem='wah', pat=['x.xg.xg.x..x.xg.', 'x.xg.xg.xgx..xg.'], lo=53), D(prog=16, stem='keys', pat=['..X--.....X--...', '......X---......'], lo=58)],
        pulse=D(prog=43, pat='x...x...x...x...', iv=[0]), perc=D(wood='h..l..h...l.h...', shaker='g.x.g.x.g.x.g.x.', conga='..h..l.h..h..lh.'), stab=D(prog=57, pat='X..X............'),
        hook=D(prog=[67, 70], A='C4:3 C4:1 Eb4:2 F4:2 F#4:2 G4:2 -:4 | Bb4:3 G4:1 F4:2 Eb4:2 C4:8 | C4:3 C4:1 Eb4:2 F4:2 F#4:2 G4:2 Bb4:4 | A4:3 G4:1 F4:2 Eb4:2 C4:8'),
        hookB=D(prog=[71], A='C5:4 Bb4:2 Ab4:2 Eb4:8 | B4:4 D5:2 F5:2 D5:8 | C5:4 Eb5:2 G5:2 Eb5:8 | F5:3 D5:3 B4:2 G4:8'),
        hookC=D(prog=[71, 11], A='Ab4:2 C5:2 Eb5:3 F5:1 Eb5:8 | D5:2 F5:2 Ab5:3 G5:1 F5:8 | G5:2 F5:2 Eb5:4 D5:2 Bb4:6 | B4:4 D5:2 F5:2 Bb5:8'),
        riff='C3:2 Eb3:1 F3:1 F#3:1 G3:1 Bb3:2 C4:2 Bb3:1 G3:1 F3:1 Eb3:1 C3:2 | C3:2 Eb3:1 F3:1 F#3:1 G3:1 Bb3:2 C4:4 -:4', alt=D(prog=[22]), solo=D(prog=57, lo=48, hi=72),
        form='inb A1 A2 B1 rf C1 so dn2 bld A3'),
     # Tilt-a-Hurl: a fairground organ with a screw loose, in threes, over a tuba. It speeds up in the stomach, not on the clock
     'pk_fair': D(bpm=134, bar=12, swing=0, groove='chase', mode='har', brk='shuffle', A='Gm D7 Gm D7', B='Ebmaj7 Bb Cm7 D7b9', C='Cm6 Gm A7 D7b9',
        bass=D(prog=58, m=['0 . . . . . 7 . . . . .', '0 . . . . . 7 . . 3 . 2'], d=['0 . . . . . 7 . . . . .', '0 . . . . . 7 . . 4 . 2']),
        comps=[D(prog=21, stem='keys', pat=['...X.....X..', '...X.....X.x'], lo=60), D(prog=105, stem='gtr', pat=['...x..x..x..', '...x..x..xxx'], lo=57)],
        pulse=D(prog=45, pat='x..x..x..x..', iv=[0]), perc=D(wood='h..l..h..l.l', snap='...x.....x..', tamb='...x.....x..'), stab=D(prog=61, pat='X....X......'),
        hook=D(prog=[82, 21], A='D5:2 C#5:1 D5:2 Eb5:1 D5:3 Bb4:3 | C5:2 B4:1 C5:2 Eb5:1 D5:3 A4:3 | D5:2 C#5:1 D5:2 Eb5:1 G5:3 D5:3 | F#5:2 Eb5:1 C5:3 A4:6'),
        hookB=D(prog=[71, 72], A='Bb5:3 G5:3 Eb5:6 | F5:3 D5:3 Bb4:6 | Eb5:3 G5:3 C6:3 Bb5:3 | A5:3 F#5:3 Eb5:3 C5:3'),
        hookC=D(prog=[13, 56], A='Eb5:2 D5:1 C5:3 A5:4 G5:2 | D5:2 C#5:1 D5:3 Bb4:6 | C#5:2 E5:1 G5:3 A5:4 G5:2 | F#5:2 A5:1 C6:3 Eb5:6'),
        riff='G4:1 A4:1 Bb4:1 B4:1 C5:1 C#5:1 D5:3 Bb4:3 | D5:1 C#5:1 C5:1 B4:1 Bb4:1 A4:1 G4:6', alt=D(prog=[13]), solo=D(prog=71, lo=60, hi=86),
        form='in A1 A2 B1 B2 st rf C1 C2 so pb bld A3 At'),
     # The Dead Letter Orifice: somebody stamps, somebody types, nobody hurries. A muted trumpet reads out the numbers
     'pk_returns': D(bpm=94, swing=.1, groove='frost', kit=25, mode='har', brk='electro', A='Em9 Em9 C9 B7#9', B='Am9 Am9 F#m7b5 B7b9', C='Gmaj7 C9 F#m7b5 B7b9',
        bass=D(prog=38, sub=1, m=['0 . . . 0 . . 0 . . 3 . . 2 . .', '0 . . . 0 . . 0 . . 7 . 6 . 3 .'], d=['0 . . . 0 . . 0 . . 4 . . 7 . .', '0 . . . 0 . . 0 . . 10 . 7 . 4 .']),
        comps=[D(prog=6, stem='keys', pat=['..X...X...X...X.', '..X...X...x.x.X.'], lo=60), D(prog=28, stem='gtr', pat=['....g..x....g.x.'], lo=54, echo=1)],
        pulse=D(prog=42, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=D(wood='h.hl.h.l..h.hl..', shaker='g...x...g...x...'), pad=D(prog=89, sec='BC'), stab=D(prog=61, pat='X.......X.......'),
        hook=D(prog=[59, 11], A='E5:2 -:2 B4:2 -:2 E5:2 F#5:2 G5:4 | F#5:2 -:2 D5:2 B4:2 E5:8 | D5:2 -:2 Bb4:2 -:2 D5:2 E5:2 G5:4 | F#5:2 D#5:2 C5:2 A4:2 B4:8'),
        hookB=D(prog=[66], A='C5:6 B4:2 A4:4 E5:4 | G5:6 E5:2 C5:8 | A4:4 C5:4 E5:4 D#5:4 | D#5:6 F#5:2 A5:8'),
        hookC=D(prog=[59, 4], A='B4:3 D5:3 F#5:2 G5:4 F#5:4 | E5:3 G5:3 Bb5:2 G5:8 | A5:3 E5:3 C5:2 A4:8 | D#5:4 F#5:2 A5:2 C6:4 B5:4'),
        riff='E3:2 E3:1 G3:1 A3:2 A#3:2 B3:2 D4:2 B3:2 G3:2 | E3:2 E3:1 G3:1 A3:2 A#3:2 B3:2 D4:2 E4:4', alt=D(prog=[70]), solo=D(prog=59, lo=57, hi=81), blocks=D(Av=D(perc=2, lead=[D(src='hook', prog='alt', var='grace', harm=1)])),
        form='inb A1 A2 B1 rf C1 so Av bld A3'),
     # its map: the four of them, slowed down, in D minor, after the last collection
     'm_mail': D(bpm=74, swing=.06, groove='brush', calm=1, lufs=-20, blocks=q(), form='q0 qA qB qC qD qo', db=D(bass=-5, throb=-3, kick=-2),
        A='Dm9 G13 Dm9 G13', B='Dm9 Dm9 Dm9 G9', C='Dm A7 Dm A7', D='Dm9 Dm9 Bb9 A7#9', bass=D(prog=32, **BASS),
        comps=[D(prog=4, stem='keys', pat=['X-------....x-..', '..X-----........'], lo=57), D(prog=24, stem='gtr', pat=['....x-......x-..', '....x-....x-....'], lo=55, echo=1)],
        pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.x.g.x.g.x.g.x.', wood='h.......l.......'), pad=D(prog=89, sec='ABCD'),
        hook=D(prog=[11], A='A5:3 F5:3 E5:2 D5:4 -:4 | B4:2 D5:2 E5:3 F5:1 E5:8 | A5:3 F5:3 E5:2 D5:4 C5:2 A4:2 | B4:3 C5:1 D5:4 E5:6 -:2'),
        hookB=D(prog=[70], down=-2, A='C4:3 C4:1 Eb4:2 F4:2 F#4:2 G4:2 -:4 | Bb4:3 G4:1 F4:2 Eb4:2 C4:8 | C4:3 C4:1 Eb4:2 F4:2 F#4:2 G4:2 Bb4:4 | A4:3 G4:1 F4:2 Eb4:2 C4:8'),
        hookC=D(prog=[82], echo=1, down=5, A='D5:3 C#5:1 D5:3 Eb5:1 D5:4 Bb4:4 | C5:3 B4:1 C5:3 Eb5:1 D5:4 A4:4 | D5:3 C#5:1 D5:3 Eb5:1 G5:4 D5:4 | F#5:3 Eb5:1 C5:4 A4:8'),
        hookD=D(prog=[59], down=2, A='E5:2 -:2 B4:2 -:2 E5:2 F#5:2 G5:4 | F#5:2 -:2 D5:2 B4:2 E5:8 | D5:2 -:2 Bb4:2 -:2 D5:2 E5:2 G5:4 | F#5:2 D#5:2 C5:2 A4:2 B4:8')),
    })
    # signed for: two knocks on the door, a third, and the whole section comes in
    STINGS.update({
     'win_mail': D(bpm=116, secs=3.2, top=59, hits=[(0, .5, 'Dm9'), (1, .5, 'Dm9'), (3, 1.4, 'G13'), (5, 1.6, 'C9'), (8, 6, 'Fmaj9')], lead='D5 D5 E5 G5 A5',
                   bass=[(0, .5, 38), (1, .5, 38), (3, 1.6, 43), (5, 2.2, 36), (8, 6, 41)], kick=[0, 1, 3, 5, 8], snare=[(2, .5), (4.5, .6), (7, .7), (7.5, .9)], cym=[0, 8], run=(8, [65, 69, 72, 76, 79, 81]))
    })
