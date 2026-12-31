"""Dust-Up, The Shag Lodge: its music, written the way score.py writes the rest of it. A tune for each of the four places, one for the map (the four of them slowed down, in one key, after closing time) and a win.
Late seventies, a carpet on every surface: a flute that knows something, an electric piano, a wah guitar, strings when the lights go down, and a mirror ball for the last one.

score.py calls add() at the very end. To make the recordings again, from tools/music:  python3 slim.py add slope keyparty canyon wetbar m_lodge   (10.0). Only the win goes the old way:  python3 band.py /tmp/lodge win_lodge   and then   python3 pack.py /tmp/lodge ../../app/js/music
Every bar of a tune adds up to sixteen steps; check() says so if one does not."""

def add(SONGS, STINGS, D, q, BASS):
    SONGS.update({
     # The Bunny Slope: a strut in G minor. Somebody is showing off on the easy run
     'slope': D(bpm=106, swing=.14, groove='strut', A='Gm9 C13 Gm9 C13', B='Ebmaj9 D7#9 Ebmaj9 D7#9', C='Cm9 F13 Bbmaj9 D7#9', mode='dor', brk='funk',
        bass=D(prog=33, m=['0 . . 0 . . 3 . 5 . . 7 . . 10 .', '0 . . 0 . x 10 . 12 . 10 . 7 . 5 .'], d=['0 . . 0 . x 4 . 7 . 9 . 10 . 7 .', '0 . . 0 . . 10 . 12 . 9 . 7 . 4 .']),
        comps=[D(prog=28, stem='wah', pat=['..xg..x...xg..xg', '..xg..x..gx.xgx.'], lo=53), D(prog=4, stem='keys', pat=['X--.....x-..X---', 'X--.....x---....'], lo=57)],
        pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.x.g.x.g.x.g.x.', conga='..h..l.h..h..lh.', tamb='....x.......x...'),
        hook=D(prog=[73, 11], A='D5:3 F5:1 G5:2 -:2 Bb5:2 A5:1 G5:1 F5:2 D5:2 | E5:3 G5:1 E5:2 D5:2 C5:2 Bb4:2 G4:4 | D5:3 F5:1 G5:2 -:2 Bb5:2 C6:1 Bb5:1 A5:2 G5:2 | E5:2 D5:2 C5:2 E5:2 G5:8'),
        hookB=D(prog=[48], A='G5:4 F5:2 D5:2 Bb4:8 | A4:2 C5:2 F#5:4 F5:4 D5:4 | G5:4 F5:2 D5:2 Bb5:8 | A5:3 F#5:3 D5:2 C5:8'),
        hookC=D(prog=[66, 11], A='Eb5:3 D5:1 Eb5:2 G5:2 Bb5:4 G5:4 | A5:3 G5:1 F5:2 Eb5:2 D5:8 | D5:3 C5:1 D5:2 F5:2 A5:4 F5:4 | F#5:2 A5:2 C6:2 Eb6:2 D6:8'),
        alt=D(prog=[11], oct=12), solo=D(prog=73, lo=65, hi=91), stab=D(prog=61, pat='......X.....X...'), pad=D(prog=48, sec='B'),
        riff='G3:1 G3:1 -:1 Bb3:1 C4:2 C#4:1 D4:1 F4:2 D4:1 C4:1 Bb3:2 G3:2 | G3:1 G3:1 -:1 Bb3:1 C4:2 C#4:1 D4:1 G4:4 -:4',
        form='in A1 A2 B1 B2 brk rf Av C1 C2 dn so so2 B2 bs cr bld A3 At'),
     # The Key Party: a bossa in C minor, down in the pit, with the lights low and a tenor saxophone nobody invited
     'keyparty': D(bpm=94, swing=.1, groove='latin', kit=40, A='Cm9 Cm9 Fm9 G7b9', B='Abmaj9 G7#9 Abmaj9 G7#9', C='Fm9 Bb13 Ebmaj9 G7b9', mode='aeo', brk='brush',
        bass=D(prog=32, m=['0 . . 7 . . 0 . 0 . . 7 . . 3 .', '0 . . 7 . . 0 . 0 . . 10 . . 7 .'], d=['0 . . 7 . . 0 . 0 . . 4 . . 7 .', '0 . . 7 . . 0 . 0 . . 10 . . 4 .']),
        comps=[D(prog=4, stem='keys', pat=['X--...x---..x-..', '..x---..X-----..'], lo=57), D(prog=26, stem='gtr', pat=['x..x..x...x..x..', 'x..x..x...x.x...'], lo=52)],
        pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='xgxgxgxgxgxgxgxg', conga='..h..l....h..ll.'),
        hook=D(prog=[66], A='Eb5:3 D5:1 C5:4 G4:2 Bb4:2 C5:4 | -:4 Eb5:2 F5:2 Gb5:2 F5:2 Eb5:4 | Ab5:3 G5:1 F5:4 C5:2 Eb5:2 F5:4 | B4:2 D5:2 F5:2 Ab5:2 G5:8', echo=1),
        hookB=D(prog=[11, 48], A='C6:6 Bb5:2 G5:4 Eb5:4 | F5:4 Ab5:4 B5:8 | C6:6 Bb5:2 G5:4 C6:4 | B5:3 Ab5:3 F5:2 D5:8'),
        hookC=D(prog=[66, 4], A='Ab5:4 G5:2 F5:2 Eb5:4 C5:4 | D5:4 F5:2 Ab5:2 G5:8 | G5:4 F5:2 Eb5:2 D5:4 Bb4:4 | B4:2 D5:2 F5:2 Ab5:2 B5:8'),
        alt=D(prog=[73]), solo=D(prog=66, lo=53, hi=80, echo=.3), pad=D(prog=49, sec='B'),
        riff='C4:2 -:1 C4:1 Eb4:2 F4:2 Gb4:1 F4:1 Eb4:2 C4:4 | C4:2 -:1 C4:1 Eb4:2 F4:2 G4:2 Bb4:2 C5:4',
        blocks=D(Av=D(perc=2, lead=[D(src='hook', prog='alt', var='grace', harm=1)])),
        form='inp in A1 A2 B1 C1 brk Av so so2 dn2 B2 pb C2 bs bld A3 At'),
     # Crotch Canyon: a long way down, in B flat minor. Everything has an echo on it
     'canyon': D(bpm=88, swing=.06, groove='half', A='Bbm9 Bbm9 Gbmaj9 F7#9', B='Ebm9 Ab13 Dbmaj9 F7#9', C='Gbmaj9 Ab13 Bbm9 Bbm9', mode='dor', brk='funk',
        bass=D(prog=38, sub=1, m=['0 . . . . . 0 . 3 . . 5 . . 7 .', '0 . . . . . 0 . 10 . 7 . 5 . 3 .'], d=['0 . . . . . 0 . 4 . . 7 . . 9 .', '0 . . . . . 0 . 10 . 7 . 4 . 2 .']),
        comps=[D(prog=28, stem='gtr', pat=['....x...g...x.g.', '....x.....g.x...'], lo=54, echo=1), D(prog=4, stem='keys', pat=['X-------..x-----', 'X-----------....'], lo=56)],
        pulse=D(prog=39, pat='x...x...x...x...', iv=[0]), perc=D(shaker='..x...x...x...x.', conga='h.....l...h..l..'),
        hook=D(prog=[59], A='F5:6 Eb5:1 Db5:1 C5:2 Db5:2 Bb4:4 | -:4 Ab4:2 Bb4:2 Db5:4 Eb5:4 | F5:6 Ab5:2 Gb5:4 Db5:4 | C5:3 Eb5:3 Gb5:2 F5:8', echo=1),
        hookB=D(prog=[48, 73], A='Gb5:4 F5:2 Eb5:2 Db5:4 Bb4:4 | C5:4 Eb5:2 Gb5:2 F5:8 | F5:4 Eb5:2 Db5:2 C5:4 Ab4:4 | A4:2 C5:2 Eb5:2 Gb5:2 F5:8'),
        hookC=D(prog=[81, 11], A='Bb5:6 Ab5:2 F5:4 Db5:4 | C5:4 Eb5:4 Ab5:8 | Bb5:6 C6:2 Db6:4 Bb5:4 | Ab5:2 F5:2 Eb5:2 Db5:2 Bb4:8', echo=1),
        alt=D(prog=[81], oct=-12), solo=D(prog=59, lo=58, hi=82, echo=.4), stab=D(prog=61, pat='X...............'), pad=D(prog=89, sec='AB'),
        riff='Bb3:2 Db4:1 Eb4:1 E4:1 F4:1 -:2 Ab4:2 F4:2 Eb4:2 Db4:2 | Bb3:2 Db4:1 Eb4:1 E4:1 F4:1 -:2 Bb4:4 -:4',
        blocks=D(Av=D(perc=2, lead=[D(src='hook', prog='alt', var='grace', harm=1)])),
        form='inp inb A1 A2 B1 dub C1 brk rf so so2 dn2 B2 C2 bs bld A3 A1'),
     # The Wet Bar: disco, in F minor, four on whatever is on the floor
     'wetbar': D(bpm=116, swing=.04, groove='disco', A='Fm9 Bb13 Fm9 Bb13', B='Dbmaj9 C7#9 Dbmaj9 C7#9', C='Bbm9 Eb13 Abmaj9 C7#9', mode='dor', brk='disco', sweep=1,
        bass=D(prog=34, m=['0 . 12 . 0 . 12 . 0 . 12 . 3 . 5 .', '0 . 12 . 0 . 12 . 10 . 12 . 7 . 5 .'], d=['0 . 12 . 0 . 12 . 0 . 12 . 7 . 9 .', '0 . 12 . 0 . 12 . 10 . 12 . 7 . 4 .']),
        comps=[D(prog=28, stem='wah', pat=['xgxgxgxxgxxgxgxx', 'xgxgxgxxgxxgxxgx'], lo=54), D(prog=7, stem='keys', pat=['..X..X....X.....', '..X..X....X..x..'], lo=58)],
        pulse=D(prog=42, pat='x.xxx.xxx.xxx.xx', iv=[0]), perc=D(shaker='xgxgxgxgxgxgxgxg', conga='h..l.hl..h.l.hll', tamb='..x...x...x...x.', cowbell='x...x...x...x...'),
        hook=D(prog=[48, 11], A='C5:2 -:1 C5:1 Eb5:2 F5:2 Ab5:3 G5:1 F5:2 Eb5:2 | D5:2 F5:2 G5:4 F5:2 D5:2 C5:4 | C5:2 -:1 C5:1 Eb5:2 F5:2 Ab5:3 Bb5:1 C6:4 | Bb5:2 G5:2 F5:2 D5:2 F5:8'),
        hookB=D(prog=[61, 48], A='Ab5:6 G5:2 F5:4 C5:4 | E5:4 G5:4 Bb5:8 | Ab5:6 Bb5:2 C6:4 Eb6:4 | D#6:3 C6:3 Bb5:2 G5:8'),
        hookC=D(prog=[66, 48], A='Db6:4 C6:2 Bb5:2 Ab5:4 F5:4 | G5:4 Bb5:2 Db6:2 C6:8 | C6:4 Bb5:2 Ab5:2 G5:4 Eb5:4 | E5:2 G5:2 Bb5:2 Db6:2 C6:8', down=12),
        alt=D(prog=[7]), solo=D(prog=66, lo=56, hi=82), stab=D(prog=61, pat='X.....X...X.....'), pad=D(prog=48, sec='B'),
        riff='F3:1 F4:1 Eb4:1 F4:1 C4:2 Eb4:1 F4:1 Ab4:2 G4:1 F4:1 Eb4:2 C4:2 | F3:1 F4:1 Eb4:1 F4:1 C4:2 Eb4:1 F4:1 C5:4 -:4',
        form='ind in A1 A2 B1 B2 brk rf C1 C2 dn so so2 dn2 bld B2 st brk2 A3 At'),
     # the map: the Bunny Slope, the Key Party, Crotch Canyon and the Wet Bar, all in G minor, by the fire
     'm_lodge': D(bpm=72, swing=.12, groove='brush', kit=40, calm=1, lufs=-20, blocks=q(1), form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
        A='Gm9 C13 Gm9 C13', B='Gm9 Gm9 Cm9 D7b9', C='Gm9 Gm9 Ebmaj9 D7#9', D='Gm9 C13 Gm9 C13', bass=D(prog=32, **BASS),
        comps=[D(prog=4, stem='keys', pat=['X-----..x-......', '..X-----....x-..'], lo=57), D(prog=26, stem='gtr', pat=['x.....x...x.....', 'x.....x.....x...'], lo=52)],
        pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.g.g.g.g.g.g.g.'), pad=D(prog=49, sec='ABCD'),
        hook=D(prog=[73], A='D5:3 F5:1 G5:2 -:2 Bb5:2 A5:1 G5:1 F5:2 D5:2 | E5:3 G5:1 E5:2 D5:2 C5:2 Bb4:2 G4:4 | D5:3 F5:1 G5:2 -:2 Bb5:2 C6:1 Bb5:1 A5:2 G5:2 | E5:2 D5:2 C5:2 E5:2 G5:8', echo=1),
        hookB=D(prog=[66], down=5, A='Eb5:3 D5:1 C5:4 G4:2 Bb4:2 C5:4 | -:4 Eb5:2 F5:2 Gb5:2 F5:2 Eb5:4 | Ab5:3 G5:1 F5:4 C5:2 Eb5:2 F5:4 | B4:2 D5:2 F5:2 Ab5:2 G5:8'),
        hookC=D(prog=[59], down=3, A='F5:6 Eb5:1 Db5:1 C5:2 Db5:2 Bb4:4 | -:4 Ab4:2 Bb4:2 Db5:4 Eb5:4 | F5:6 Ab5:2 Gb5:4 Db5:4 | C5:3 Eb5:3 Gb5:2 F5:8', echo=1),
        hookD=D(prog=[11], down=-2, A='C5:2 -:1 C5:1 Eb5:2 F5:2 Ab5:3 G5:1 F5:2 Eb5:2 | D5:2 F5:2 G5:4 F5:2 D5:2 C5:4 | C5:2 -:1 C5:1 Eb5:2 F5:2 Ab5:3 Bb5:1 C6:4 | Bb5:2 G5:2 F5:2 D5:2 F5:8')),
    })
    # the win: two quick ones, a push, and home on a big F ninth with an alto saxophone on top
    STINGS['win_lodge'] = D(bpm=116, secs=3.2, top=65, hits=[(0, .5, 'Fm9'), (1, .5, 'Fm9'), (3, 1.5, 'Bb13'), (5, .8, 'C7#9'), (6, .8, 'C7#9'), (8, 6, 'F9')], lead='Ab4 Ab4 D5 Eb5 E5 G5',
        bass=[(0, .5, 41), (1, .5, 41), (3, 1.7, 46), (5, .8, 48), (6, .9, 48), (8, 6, 41)], kick=[0, 1, 3, 5, 6, 8], snare=[(2, .5), (4, .6), (7, .7), (7.5, .9)], cym=[0, 8], run=(8, [65, 69, 72, 75, 77, 81]))
    check({k: SONGS[k] for k in ('slope', 'keyparty', 'canyon', 'wetbar', 'm_lodge')})

def check(songs):
    for k, s in songs.items():
        for part in ('hook', 'hookB', 'hookC', 'hookD', 'riff'):
            t = s.get(part); t = t['A'] if isinstance(t, dict) else t
            for i, bar in enumerate((t or '').split('|')):
                n = sum(int(x.split(':')[1]) for x in bar.split())
                if t and n != 16: raise ValueError(f'{k} {part}, bar {i + 1}: {n} steps')
