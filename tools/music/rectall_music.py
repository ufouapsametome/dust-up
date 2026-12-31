"""Dust-Up: Total Rectall, the soundtrack, written down the way score.py does it. Four places, the quiet tune for the map, and the flourish for a win.
   python3 slim.py add rectall customs ...           records them again and packs them for the game, each as small as it can be (10.0)
   python3 rectall_music.py <out dir> [names...]     only plays them into .wav files, with the same band as everybody else (band.py). The win goes that way, and through pack.py
   Needs what band.py needs: fluidsynth, the FluidR3 GM sound bank (MIT licence), numpy, scipy, mido, numba.

   rectall  Rectall, Inc.       116, D minor. A waiting room with a pulse
   customs  Nothing to Declare  108, F major. The lounge at the end of the pier, a long way from home
   heights  Venereal Heights    124, A minor. A bad street with a good saxophone
   shaft    The Shaft           132, C minor, and C major once it is out
   m_mars   the map             all four of them in D minor, after closing time
   win_mars winning             home on a D major nobody expected"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score
D = dict
score.SONGS.update({
 'rectall': D(bpm=116, swing=0, groove='electro', kit=25, A='Dm9 Dm9 Bbmaj7 A7#9', B='Gm9 C13 Fmaj7 A7b9', C='Bbmaj7 C Dm7 A7#9', mode='har', brk='electro', sweep=1,
    bass=D(prog=39, m=['0 . 0 12 . 0 10 . 0 . 0 7 . 5 . 3', '0 . 0 12 . 0 10 . 0 . 0 12 . 10 . 7'], d=['0 . 0 12 . 0 10 . 0 . 0 7 . 4 . 2', '0 . 0 12 . 0 7 . 0 . 0 12 . 10 . 7']),
    comps=[D(prog=62, stem='keys', pat=['......X---..X-..', '......X---......'], lo=57), D(prog=80, stem='arp', pat=['x.xxx.x.x.xxx.x.'], lo=62, arp=1, echo=1)],
    pulse=D(prog=38, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=D(tamb='....x.......x...', shaker='gxgxgxgxgxgxgxgx', wood='x..x............'),
    hook=D(prog=[81, 11], echo=1, A='A4:3 D5:3 F5:2 E5:3 D5:1 C5:4 | A4:3 D5:3 F5:2 G5:3 F5:1 E5:4 | D5:3 F5:3 A5:2 G5:3 F5:1 D5:4 | C#5:3 E5:3 G5:2 F5:2 E5:6'),
    hookB=D(prog=[73, 11], A='Bb4:2 D5:2 F5:4 A5:4 G5:4 | E5:2 G5:2 Bb5:4 A5:8 | A4:2 C5:2 E5:4 G5:4 F5:4 | E5:3 C#5:3 Bb4:2 A4:8'),
    hookC=D(prog=[62, 80], A='F5:4 D5:2 F5:2 A5:6 G5:2 | G5:4 E5:2 G5:2 C6:6 Bb5:2 | A5:4 F5:2 A5:2 D6:6 C6:2 | C#6:4 A5:4 G5:4 E5:4'),
    riff='D4:1 D4:1 -:1 D4:1 F4:1 D4:1 A4:2 G4:1 F4:1 E4:1 F4:1 D4:2 C4:2 | D4:1 D4:1 -:1 D4:1 F4:1 D4:1 A4:2 C5:2 A4:2 -:4',
    alt=D(prog=[62]), solo=D(prog=80, lo=62, hi=86, echo=.35), pad=D(prog=95, sec='B'), stab=D(prog=61, pat='X..X............'),
    form='inb in A1 A2 B1 brk rf C1 C2 dn2 bld so B2 Av bld A3^2 out'),
 'customs': D(bpm=108, swing=.05, groove='latin', A='Fmaj9 D7b9 Gm9 C13', B='Bbmaj7 Bbm6 Am7 D7b9', C='Abmaj7 Db9 Gm9 C7b9', mode='blues', brk='funk',
    bass=D(prog=32, m=['0 . . 0 7 . . 7 0 . . 0 7 . . 5', '0 . . 0 7 . . 7 0 . . 3 7 . . 10'], d=['0 . . 0 7 . . 7 0 . . 0 7 . . 4', '0 . . 0 7 . . 7 0 . . 4 7 . . 9']),
    comps=[D(prog=24, stem='gtr', pat=['X..x..X...X..x..', '..X..x..X..X..x.'], lo=57), D(prog=4, stem='keys', pat=['......X---......', '..X-------......'], lo=60)],
    pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='xgxgxgxgxgxgxgxg', conga='..h..l.h..h..llh', tri='x...x...x...x...', clave='x..x...x...x.x..'),
    hook=D(prog=[73, 11], A='C5:3 A4:1 C5:4 E5:4 D5:4 | C5:3 A4:1 C5:4 Eb5:8 | D5:3 Bb4:1 D5:4 F5:4 E5:2 D5:2 | C5:4 Bb4:2 A4:2 G4:8'),
    hookB=D(prog=[59, 11], A='D5:4 F5:4 A5:6 G5:2 | Db5:4 F5:4 G5:8 | C5:4 E5:4 G5:6 F5:2 | F#5:4 Eb5:4 C5:8'),
    hookC=D(prog=[11, 73], A='Eb5:2 G5:2 C6:4 Bb5:4 G5:4 | F5:2 Ab5:2 B5:4 Ab5:8 | D5:2 F5:2 A5:4 Bb5:4 A5:4 | G5:3 E5:3 Db5:2 C5:8'),
    riff='F4:1 A4:1 C5:2 D5:1 C5:1 A4:2 F4:1 A4:1 C5:2 Eb5:1 D5:1 C5:2 | F4:1 A4:1 C5:2 D5:1 C5:1 A4:2 F5:4 -:4',
    alt=D(prog=[66], oct=-12), solo=D(prog=66, lo=55, hi=79), pad=D(prog=89, sec='B'), stab=D(prog=61, pat='......X.........'),
    form='in A1 A2 B1 B2 pb C1 C2 so so2 dn B2 Av A3 out'),
 'heights': D(bpm=124, swing=.05, groove='break', A='Am7 Am7 D9 Am7', B='F9 E7#9 F9 E7#9', C='Dm9 G13 Cmaj7 E7b9', mode='blues', brk='funk',
    bass=D(prog=36, m=['0 . x 0 . 12 . 10 . x 7 . 10 . 12 .', '0 . x 0 . 3 . 5 . 6 7 . x 10 . 7'], d=['0 . x 0 . 12 . 10 . x 7 . 4 . 2 .', '0 . x 0 . 4 . 5 . 6 7 . x 10 . 7']),
    comps=[D(prog=7, stem='wah', pat=['x.xgx.gxx.xg.xgx', 'x.xgx.gxx.xgx.g.'], lo=55), D(prog=18, stem='keys', pat=['....X---....X-..', '....X---........'], lo=57)],
    pulse=D(prog=43, pat='x.x.x.x.x.x.x.x.', iv=[0]), perc=D(conga='h..l.hl..h.l.hl.', tamb='....x.......x...', cowbell='x...x...x...x...'),
    hook=D(prog=[66, 61], A='A4:1 C5:1 -:1 A4:1 D#5:2 D5:2 C5:2 A4:2 G4:4 | A4:1 C5:1 -:1 A4:1 E5:2 D#5:2 D5:4 -:4 | F#4:1 A4:1 -:1 C5:1 D5:2 E5:2 D5:2 C5:2 A4:4 | G4:2 A4:2 C5:2 D5:2 A4:8'),
    hookB=D(prog=[61], A='C5:3 A4:3 C5:2 Eb5:4 F5:4 | G#4:3 B4:3 D5:2 G5:4 E5:4 | C5:3 A4:3 C5:2 Eb5:4 G5:4 | G#5:3 F5:3 E5:2 D5:8'),
    hookC=D(prog=[73, 11], A='A5:4 F5:2 D5:2 E5:4 F5:4 | B5:4 G5:2 E5:2 F5:4 A5:4 | G5:4 E5:2 C5:2 D5:4 E5:4 | G#5:4 F5:2 D5:2 B4:8'),
    riff='A3:1 A3:1 C4:1 A3:1 D4:1 D#4:1 E4:2 G4:1 E4:1 D4:1 C4:1 A3:2 G3:2 | A3:1 A3:1 C4:1 A3:1 D4:1 D#4:1 E4:2 A4:2 G4:2 -:4',
    alt=D(prog=[18]), solo=D(prog=66, lo=57, hi=82), stab=D(prog=61, pat='X..X......X.....'),
    form='ind in A1 A2 B1 B2 rf brk C1 C2 so st dn2 bld B2 rf2 A3 At out2'),
 'shaft': D(bpm=132, swing=0, groove='tom', A='Cm Cm Ab Bb', B='Fm9 Cm9 Ab G7b9', C='C F C G', mode='aeo', brk='tom', sweep=1,
    bass=D(prog=38, m=['0 . 0 0 . 0 0 . 0 . 0 0 . 3 . 5', '0 . 0 0 . 0 0 . 0 . 0 0 . 7 . 10'], d=['0 . 0 0 . 0 0 . 0 . 0 0 . 4 . 5', '0 . 0 0 . 0 0 . 0 . 0 0 . 7 . 9']),
    comps=[D(prog=48, stem='keys', pat=['X..X..X...X..X..', 'X..X..X...X.X...'], lo=55), D(prog=81, stem='arp', pat=['x.xxx.xxx.xxx.xx'], lo=60, arp=1, echo=1)],
    pulse=D(prog=43, pat='x.xxx.xxx.xxx.xx', iv=[0]), perc=D(anvil='....x.......x...', shaker='xgxgxgxgxgxgxgxg'),
    hook=D(prog=[61, 57], A='C4:3 Eb4:1 G4:4 F4:2 Eb4:2 D4:4 | C4:3 Eb4:1 G4:4 C5:8 | C5:3 Bb4:1 Ab4:4 G4:2 F4:2 Eb4:4 | F4:3 G4:1 Bb4:4 D5:8'),
    hookB=D(prog=[48, 60], A='Ab4:6 C5:2 Eb5:8 | G4:6 C5:2 Eb5:4 D5:4 | C5:6 Eb5:2 Ab5:8 | G5:4 F5:4 D5:4 B4:4'),
    hookC=D(prog=[61, 56], A='E5:3 D5:1 C5:4 G4:4 C5:4 | A4:3 C5:1 F5:4 A5:8 | G5:3 F5:1 E5:4 C5:4 E5:4 | D5:6 E5:2 G5:8'),
    riff='C4:1 C4:1 -:1 C4:1 Eb4:2 F4:2 F#4:2 G4:2 F4:1 Eb4:1 C4:2 | C4:1 C4:1 -:1 C4:1 Eb4:2 F4:2 G4:4 -:4',
    alt=D(prog=[62]), solo=D(prog=29, lo=52, hi=76), pad=D(prog=48, sec='B'), stab=D(prog=61, pat='X.....X.........'),
    form='inp in A1 A2 B1 B2 brk rf C1 C2 dn2 so bld B2 Av st bld C2 A3 out'),
 'm_mars': D(bpm=74, swing=.03, groove='electro', kit=25, calm=1, lufs=-20, blocks=score._q(1), form='q0 qA qB qi qC qD qo', db=D(bass=-5, throb=-2, kick=-2),
    A='Dm9 Dm9 Bbmaj7 A7#9', B='Fmaj9 D7b9 Gm9 C13', C='Dm7 Dm7 G9 Dm7', D='Dm Dm Bb C', bass=D(prog=38, **score._BASS),
    comps=[D(prog=98, stem='arp', pat=['x.xxx.x.x.xxx.x.'], lo=62, arp=1, echo=1), D(prog=4, stem='keys', pat=['X-----..x-......', '..X-----....x-..'], lo=57)],
    pulse=D(prog=42, pat='x...x...x...x...', iv=[0]), perc=D(shaker='g.g.g.g.g.g.g.g.'), pad=D(prog=89, sec='ABCD'),
    hook=D(prog=[80], echo=1, A='A4:3 D5:3 F5:2 E5:3 D5:1 C5:4 | A4:3 D5:3 F5:2 G5:3 F5:1 E5:4 | D5:3 F5:3 A5:2 G5:3 F5:1 D5:4 | C#5:3 E5:3 G5:2 F5:2 E5:6'),
    hookB=D(prog=[11], echo=1, A='C5:3 A4:1 C5:4 E5:4 D5:4 | C5:3 A4:1 C5:4 Eb5:8 | D5:3 Bb4:1 D5:4 F5:4 E5:2 D5:2 | C5:4 Bb4:2 A4:2 G4:8'),
    hookC=D(prog=[66], down=-5, A='A4:1 C5:1 -:1 A4:1 D#5:2 D5:2 C5:2 A4:2 G4:4 | A4:1 C5:1 -:1 A4:1 E5:2 D#5:2 D5:4 -:4 | F#4:1 A4:1 -:1 C5:1 D5:2 E5:2 D5:2 C5:2 A4:4 | G4:2 A4:2 C5:2 D5:2 A4:8'),
    hookD=D(prog=[60], echo=1, down=-2, A='C4:3 Eb4:1 G4:4 F4:2 Eb4:2 D4:4 | C4:3 Eb4:1 G4:4 C5:8 | C5:3 Bb4:1 Ab4:4 G4:2 F4:2 Eb4:4 | F4:3 G4:1 Bb4:4 D5:8')),
})
score.STINGS.update({
 'win_mars': D(bpm=116, secs=3.3, top=62, hits=[(0, .6, 'Dm7'), (2, .6, 'F'), (3, 1.3, 'G13'), (5, .8, 'Bbmaj7'), (6, 1.2, 'C'), (8, 6, 'Dmaj9')], lead='A4 C5 B4 D5 E5 F#5',
                bass=[(0, 1.2, 38), (2, .7, 41), (3, 1.4, 43), (5, .8, 46), (6, 1.4, 36), (8, 6, 38)], kick=[0, 2, 3, 6, 8], snare=[(4, .6), (7, .7), (7.5, .9)], cym=[0, 8], run=(8, [62, 66, 69, 73, 76, 78])),
})
if __name__ == '__main__':
    import runpy
    if len(sys.argv) < 3: sys.argv += ['rectall', 'customs', 'heights', 'shaft', 'm_mars', 'win_mars']
    here = os.path.dirname(os.path.abspath(__file__)); sys.argv[0] = os.path.join(here, 'band.py'); runpy.run_path(sys.argv[0], run_name='__main__')
