"""Dust-Up: the theme songs of the eleven telenovelas (cutaway gags 50 to 60), written in the same notation as score.py.
Each is a short theme of 8 to 14 bars that loops: a way in, the tune, a middle, and the tune again with everybody.

They are not part of score.py's own list, because they need a few rhythms and two noises the funk band never had (GROOVES and HAND below).
novelas.py, beside this file, puts those in, plays the songs through band.py and writes one .wav and one .json for each:

    python3 novelas.py /tmp/novelas            all eleven
    python3 novelas.py /tmp/novelas mac_52     one of them

To record one again and pack it for the game, as small as it can be (10.0):

    python3 slim.py add mac_52

Rhythms are one letter a step: sixteenths, or triplet eighths where a bar has 12 steps (then a bar is two bars of six-eight, or four bars of a fast waltz).
X loud, x normal, g a ghost, . nothing, - hold. Bass lines are semitones above the root. Melodies are note:steps, - is a rest, | a bar line."""
D = dict

# rhythms for the kit. An empty one means: no kit at all, the hand percussion does it
GROOVES = {
    'bolero':  D(P=['....x.......x...']),
    'paso':    D(K=['X...x...X...x...'], S=['X.xxX.xxX.xxXxxx', 'X.xxX.xxXxxxX.x.']),
    'vals':    D(),
    'drum53':  D(K=['X.......X.......'], T=['l..l..l.l..l..m.', 'l..l..l.l.m.l.l.']),
    'son68':   D(K=['X.....x.....'], P=['...x.....x..']),
    'cumbia':  D(K=['X...x...X...x...'], H=['..x...x...x...x.'], P=['....x.......x...']),
    'mambo':   D(K=['x.....x.x.....x.'], H=['x.x.xx.xx.xx.x.x'], P=['....x.......x...']),
    'tango':   D(Hf=['x...x...x...x...']),
    'danzon':  D(K=['X.......x.......'], P=['....x.......x...']),
    'huapango': D(),
}
# hand percussion the band did not know: General MIDI key numbers
HAND = D(castanet=85, maracas=70)
NOFILL = lambda **more: D(in2=D(comp=[0], bars=2, fill='none'), A1=D(fill='none'), B1=D(fill='none'), A3=D(fill='none'), **more)

def add(SONGS):
    SONGS.update({
     # 50, Las Dos Trofeos: a bolero in A minor. A trio romántico: one guitar picks the tune, another rolls the chords, bongos, maracas and a clave keep it slow
     'mac_50': D(bpm=92, swing=0, groove='bolero', mode='har', A='Am Dm E7 Am', B='Dm G7 Cmaj7 E7',
        bass=D(prog=32, m=['0 . . . . . 0 . 7 . . . 3 . . .', '0 . . . . . 0 . 7 . . . 5 . 7 .'], d=['0 . . . . . 0 . 7 . . . 4 . . .', '0 . . . . . 0 . 7 . . . 4 . 2 .']),
        comps=[D(prog=24, stem='arp', arp=1, pat=['x.x.x.x.x.x.x.x.'], lo=52), D(prog=24, stem='gtr', pat=['....x.....x.x...', '....x.......x.x.'], lo=57)],
        perc=D(maracas='x.g.x.g.x.g.x.g.', bongo='h..h.hl.h..h.ll.', clave='x..x..x...x.x...'), pad=D(prog=48, sec='AB'),
        hook=D(prog=[24, 48], A='E5:3 E5:1 D5:2 C5:2 B4:2 C5:2 A4:4 | -:2 A4:2 D5:2 F5:2 E5:3 D5:1 D5:4 | -:2 G#4:2 B4:2 D5:2 F5:3 E5:1 D5:4 | C5:3 B4:1 A4:12'),
        hookB=D(prog=[24, 73], A='F5:4 E5:2 D5:2 A4:4 D5:4 | F5:4 E5:2 D5:2 B4:8 | E5:4 D5:2 C5:2 G4:4 C5:4 | B4:2 D5:2 E5:2 G#5:2 E5:8'),
        blocks=NOFILL(), form='in2 A1 B1 A3'),
     # 51, La Suegra: a pasodoble in E, the Phrygian kind. Two trumpets in thirds, a tuba, a snare that rolls, castanets. She walks in like a matador
     'mac_51': D(bpm=118, swing=0, groove='paso', kit=48, mode='phr', A='E F G E', B='Am G F E',
        bass=D(prog=58, m=['0 . . . 7 . . . 0 . . . 7 . . .'], d=['0 . . . 7 . . . 0 . . . 7 . . .', '0 . . . 7 . . . 0 . . . 4 . 2 .']),
        comps=[D(prog=61, stem='gtr', pat=['..x...x...x...x.'], lo=55), D(prog=24, stem='gtr', pat=['x.xxx.xxx.xxx.xx'], lo=52)],
        perc=D(castanet='x.xxx.xxx.xxx.xx', tamb='....x.......x...'),
        hook=D(prog=[56, 56], A='E5:2 E5:1 E5:1 G#5:2 B5:2 G#5:2 E5:2 G#5:4 | A5:2 A5:1 A5:1 C6:2 A5:2 F5:2 A5:2 F5:4 | B5:2 B5:1 B5:1 D6:2 B5:2 G5:2 B5:2 D6:4 | C6:2 A5:2 F5:2 A5:2 G#5:1 A5:1 G#5:1 F5:1 E5:4'),
        hookB=D(prog=[56, 61], A='A5:4 C6:2 B5:2 A5:4 E5:4 | G5:4 B5:2 A5:2 G5:4 D5:4 | F5:4 A5:2 G5:2 F5:4 C5:4 | E5:2 F5:2 G#5:2 A5:2 B5:1 C6:1 B5:1 A5:1 G#5:4'),
        blocks=D(in2=D(comp=[0], bars=2, fill='big'), A1=D(lead=[D(src='hook', harm=1)]), B1=D(s='B', lead=[D(src='hookB', harm=1)])), form='in2 A1 B1 A3'),
     # 52, Lágrimas de Terciopelo: a mariachi waltz in D minor. A bar here is four bars of the waltz. Trumpets in thirds, then the violins, over a guitarrón going oom-pah-pah
     'mac_52': D(bpm=60, bar=12, swing=0, groove='vals', calm=1, mode='har', A='Dm A7 A7 Dm', B='Gm Dm A7 Dm',
        bass=D(prog=32, m=['0 . . 7 . . 0 . . 7 . .'], d=['0 . . 7 . . 0 . . 4 . .']),
        comps=[D(prog=24, stem='gtr', pat=['.xx.xx.xx.xx'], lo=55), D(prog=46, stem='arp', arp=1, pat=['x.xx.xx.xx.x'], lo=60)],
        perc=D(), pad=D(prog=48, sec='B'),
        hook=D(prog=[56, 56], A='A4:3 D5:2 E5:1 F5:3 E5:2 D5:1 | E5:3 C#5:2 E5:1 G5:3 F5:2 E5:1 | E5:3 A5:2 G5:1 F5:2 E5:1 C#5:2 E5:1 | D5:6 -:3 A4:2 D5:1'),
        hookB=D(prog=[48, 40], A='Bb5:3 A5:2 G5:1 D5:3 G5:2 A5:1 | A5:3 G5:2 F5:1 D5:6 | G5:3 F5:2 E5:1 C#5:3 E5:2 G5:1 | F5:3 E5:2 D5:1 D5:6'),
        blocks=D(A1=D(fill='none', lead=[D(src='hook', harm=1)]), B1=D(s='B', pad='sec', fill='none', lead=[D(src='hookB', dbl=1)])), form='A1 B1'),
     # 53, El Testamento: a slow procession on five notes. A pan flute and an ocarina over a big drum, a slit drum and rattles
     'mac_53': D(bpm=80, swing=0, groove='drum53', calm=1, mode='aeo', A='E5 E5 E5 E5', B='A5 E5 A5 E5',
        bass=D(prog=43, m=['0 . . . . . . . . . . . . . . .']),
        comps=[D(prog=79, stem='arp', pat=['X---------------'], lo=64)],
        perc=D(maracas='x.xxx.xxx.xxx.xx', wood='h..l..h...l.h...'),
        hook=D(prog=[75, 79], echo=1, A='E5:4 G5:2 A5:2 B5:4 A5:2 G5:2 | A5:4 G5:2 E5:2 D5:4 E5:4 | E5:4 G5:2 A5:2 B5:4 D6:2 B5:2 | A5:2 B5:2 A5:2 G5:2 E5:8'),
        hookB=D(prog=[75, 79], echo=1, A='A5:3 B5:1 D6:4 B5:2 A5:2 G5:4 | B5:3 A5:1 G5:4 E5:8 | A5:3 B5:1 D6:4 E6:2 D6:2 B5:4 | A5:2 G5:2 E5:2 D5:2 E5:8'),
        blocks=NOFILL(), form='in2 A1 B1 A3'),
     # 54, La Carta: a marimba from the town square, in G, rocking in six-eight (a bar here is two of them). A clarinet doubles the tune
     'mac_54': D(bpm=104, bar=12, swing=0, groove='son68', calm=1, mode='dor', A='G D7 D7 G', B='C G D7 G',
        bass=D(prog=32, m=['0 . . 7 . 7 0 . . 7 . .'], d=['0 . . 7 . 7 0 . . 7 . .', '0 . . 7 . 7 0 . . 4 . 2']),
        comps=[D(prog=12, stem='gtr', pat=['x..x.xx..x.x'], lo=55), D(prog=24, stem='gtr', pat=['.xx.xx.xx.xx'], lo=52)],
        perc=D(guiro='x-.x.xx-.x.x', maracas='x.xx.xx.xx.x'),
        hook=D(prog=[12, 71], A='D5:2 G5:1 B5:2 A5:1 G5:2 B5:1 D6:3 | C6:2 B5:1 A5:2 F#5:1 A5:3 D5:3 | D5:2 F#5:1 A5:2 C6:1 B5:2 A5:1 F#5:3 | G5:2 A5:1 B5:3 G5:6'),
        hookB=D(prog=[12, 71], A='E6:3 C6:2 E6:1 G5:3 C6:3 | D6:3 B5:2 D6:1 G5:6 | C6:2 B5:1 A5:2 G5:1 F#5:2 A5:1 C6:3 | B5:2 A5:1 G5:3 G5:6'),
        blocks=D(in2=D(comp=[0], bars=2, fill='none'), A1=D(fill='none', lead=[D(src='hook', var='chop')]), B1=D(s='B', fill='none', lead=[D(src='hookB', var='chop', dbl=1)]), A3=D(fill='none', perc=2, lead=[D(src='hook', var='chop', dbl=1, harm=1)])), form='in2 A1 B1 A3'),
     # 55, El Hijo del Plomero: a neighborhood cumbia in A minor. A reedy organ has the tune, a clarinet behind it, a güiro, congas and a cowbell
     'mac_55': D(bpm=96, swing=0, groove='cumbia', mode='har', A='Am Am E7 Am', B='Dm Am E7 Am',
        bass=D(prog=33, m=['0 . . . 7 . 7 . 0 . . . 7 . 7 .', '0 . . . 7 . 7 . 0 . . . 3 . 5 .'], d=['0 . . . 7 . 7 . 0 . . . 7 . 7 .', '0 . . . 7 . 7 . 0 . . . 4 . 2 .']),
        comps=[D(prog=24, stem='gtr', pat=['..x...x...x...x.'], lo=57), D(prog=21, stem='keys', pat=['....X-......X-..'], lo=60)],
        perc=D(guiro='x-xxx-xxx-xxx-xx', conga='..h...ll..h...ll', cowbell='x...x...x...x...'),
        hook=D(prog=[16, 71], A='A4:2 C5:2 E5:2 A5:2 G5:1 A5:1 G5:2 E5:4 | G5:2 E5:2 C5:2 E5:2 D5:1 E5:1 D5:2 C5:4 | B4:2 D5:2 E5:2 G#5:2 F5:1 G#5:1 F5:2 E5:4 | D5:2 C5:2 B4:2 C5:2 A4:8'),
        hookB=D(prog=[71, 16], A='F5:3 F5:1 E5:2 D5:2 A5:4 F5:4 | E5:3 E5:1 D5:2 C5:2 A5:4 E5:4 | D5:3 D5:1 C5:2 B4:2 G#5:4 E5:4 | C5:2 B4:2 A4:2 G#4:2 A4:8'),
        blocks=D(in2=D(comp=[0], bars=2)), form='in2 A1 B1 A3'),
     # 56, No Quiero Ser Aspiradora: a big-band mambo in C minor. Trumpet and saxophone on the tune, a piano that will not stop, brass that jabs
     'mac_56': D(bpm=104, swing=0, groove='mambo', mode='har', A='Cm G7 G7 Cm', B='Fm Cm G7 Cm',
        bass=D(prog=32, m=['0 . . . . . 7 . . . . . 12 . . .', '_ . . . . . 7 . . . . . 12 . . .'], d=['0 . . . . . 7 . . . . . 12 . . .', '_ . . . . . 7 . . . . . 10 . . .']),
        comps=[D(prog=0, stem='gtr', pat=['x..x..x.x..x.x..', '.x.x..x.x..x.x..'], lo=60), D(prog=61, stem='gtr', pat=['X...........x-..', '....X---........'], lo=58)],
        perc=D(conga='..h...ll..h...ll', cowbell='x...x...x...x...', clave='..x.x...x..x..x.', timbale='......h.......hl'), stab=D(prog=61, pat='......X.....X...'),
        hook=D(prog=[56, 65], A='C5:2 Eb5:1 G5:3 -:2 G5:1 Ab5:1 G5:2 Eb5:2 C5:2 | B4:2 D5:1 F5:3 -:2 F5:1 G5:1 F5:2 D5:2 B4:2 | G4:1 B4:1 D5:1 F5:1 Ab5:2 G5:2 -:2 F5:2 D5:2 B4:2 | C5:2 Eb5:2 G5:2 C6:2 -:2 C6:2 -:4'),
        hookB=D(prog=[65, 56], A='Ab5:3 F5:3 C5:2 Ab5:3 F5:3 C5:2 | G5:3 Eb5:3 C5:2 G5:3 Eb5:3 C5:2 | F5:3 D5:3 B4:2 F5:2 G5:2 Ab5:2 B5:2 | C6:4 -:2 G5:2 C6:2 -:6'),
        blocks=D(in2=D(comp=[0], bars=2)), form='in2 A1 B1 A3'),
     # 57, El Gemelo Malvado: a tango in G minor. A bandoneon and a violin, a piano stamping out the four, a double bass that drags into the one
     'mac_57': D(bpm=116, swing=0, groove='tango', calm=1, mode='har', A='Gm D7 D7 Gm', B='Cm Gm D7 Gm',
        bass=D(prog=43, m=['0 . . . 0 . . . 7 . . . 7 . 6 7', '0 . . . 0 . . . 7 . . . 3 . 2 .'], d=['0 . . . 0 . . . 7 . . . 7 . 6 7', '0 . . . 0 . . . 7 . . . 4 . 2 .']),
        comps=[D(prog=0, stem='gtr', pat=['x...x...x...x.x.', 'x...x...x..xx...'], lo=55), D(prog=23, stem='keys', pat=['X-..x...X-..x...'], lo=60)],
        perc=D(),
        hook=D(prog=[23, 40], A='D5:3 D5:1 G5:2 Bb5:2 A5:1 G5:1 F#5:1 G5:1 D5:4 | C5:3 C5:1 F#5:2 A5:2 G5:1 F#5:1 Eb5:1 F#5:1 D5:4 | A4:2 C5:2 Eb5:2 F#5:2 A5:3 G5:1 F#5:2 Eb5:2 | D5:2 Bb4:2 G4:4 -:2 D5:1 D5:1 G5:4'),
        hookB=D(prog=[40, 23], A='Eb5:6 D5:2 C5:4 G5:4 | D5:6 C5:2 Bb4:4 G5:4 | F#5:4 A5:2 C6:2 Bb5:3 A5:1 G5:2 F#5:2 | G5:8 -:4 D5:2 G4:2'),
        blocks=NOFILL(), form='in2 A1 B1 A3'),
     # 58, El Difunto: a danzón in F, the kind grandparents dance to in the plaza. A clarinet has the tune, a muted trumpet joins it, timbales tick out the five-beat figure
     'mac_58': D(bpm=100, swing=0, groove='danzon', calm=1, mode='dor', A='F C7 C7 F', B='Dm Gm C7 F',
        bass=D(prog=32, m=['0 . . . . . 7 . 12 . . . 7 . . .', '0 . . . . . 3 . 7 . . . 3 . 2 .'], d=['0 . . . . . 7 . 12 . . . 7 . . .', '0 . . . . . 4 . 7 . . . 4 . 2 .']),
        comps=[D(prog=0, stem='gtr', pat=['..x...x...x...x.'], lo=58), D(prog=45, stem='gtr', pat=['x.....x.x.....x.'], lo=60)],
        perc=D(timbale='h.hh.hh.l.l.l.l.', guiro='x-x.x-x.x-x.x-x.'), pad=D(prog=48, sec='B'),
        hook=D(prog=[71, 59], A='C5:3 F5:1 A5:4 G5:2 F5:2 A5:4 | G5:3 E5:1 Bb5:4 A5:2 G5:2 E5:4 | C5:2 E5:2 G5:2 Bb5:2 D6:3 C6:1 Bb5:2 G5:2 | A5:3 G5:1 F5:4 -:2 C5:2 F5:4'),
        hookB=D(prog=[73, 71], A='D5:2 F5:2 A5:4 D6:2 C6:2 A5:4 | Bb5:3 A5:1 G5:4 D5:4 G5:4 | E5:2 G5:2 Bb5:2 C6:2 Bb5:3 A5:1 G5:4 | F5:2 A5:2 C6:2 A5:2 F5:8'),
        blocks=NOFILL(), form='in2 A1 B1 A3'),
     # 59, El Peluquín: the opening theme of a prime-time soap from 1989, in E minor. An electric piano, a saxophone that means it, strings, and very large drums
     'mac_59': D(bpm=76, swing=0, groove='half', kit=16, mode='aeo', A='Em Cmaj7 Am7 B7', B='Am7 D Gmaj7 B7',
        bass=D(prog=33, sub=1, m=['0 . . . . . . . 0 . . . 7 . . .', '0 . . . . . . 0 . . 7 . . . 10 .'], d=['0 . . . . . . . 0 . . . 7 . . .', '0 . . . . . . 0 . . 7 . . . 4 .']),
        comps=[D(prog=5, stem='keys', pat=['X-------..x-----', 'X-----------....'], lo=57), D(prog=27, stem='arp', arp=1, echo=1, pat=['x.x.x.x.x.x.x.x.'], lo=60)],
        perc=D(tamb='........x.......'), pad=D(prog=50, sec='AB'), stab=D(prog=55, pat='X...............'),
        hook=D(prog=[65, 48], echo=1, A='B4:4 E5:4 G5:6 F#5:2 | E5:6 D5:2 C5:4 G5:4 | A5:4 G5:2 E5:2 C5:6 E5:2 | D#5:4 F#5:4 B5:8'),
        hookB=D(prog=[65, 48], echo=1, A='C6:6 B5:2 A5:4 E5:4 | A5:6 G5:2 F#5:4 D5:4 | B5:6 A5:2 G5:4 D5:4 | F#5:4 A5:4 B5:4 D#6:4'),
        blocks=D(A1=D(pad=1, lead=[D(src='hook')]), B1=D(s='B', pad=1, lead=[D(src='hookB', dbl=1)])), form='A1 B1 A3'),
     # 60, ¡Acabo de Trapear!: a huapango in A, galloping in six-eight (a bar here is two of them). A fiddle that leaps, two small guitars, and a heel on the floor
     'mac_60': D(bpm=112, bar=12, swing=0, groove='huapango', calm=1, mode='dor', A='A E7 E7 A', B='D A E7 A',
        bass=D(prog=32, m=['0 . . 7 . . 0 . . 7 . 7'], d=['0 . . 7 . . 0 . . 7 . 7', '0 . . 7 . . 4 . . 7 . 2']),
        comps=[D(prog=25, stem='gtr', pat=['x.xx.xx.xx.x', 'x.xxxxx.xx.x'], lo=57), D(prog=24, stem='gtr', pat=['x..x..x..x..'], lo=50)],
        perc=D(stomp='x.....x.....', wood='...h.....h.l'),
        hook=D(prog=[40, 110], A='E5:1 A5:1 C#6:1 E6:2 C#6:1 A5:2 C#6:1 E6:3 | D6:2 B5:1 G#5:2 B5:1 D6:2 B5:1 G#5:3 | E5:1 G#5:1 B5:1 D6:2 B5:1 G#5:2 B5:1 D6:3 | C#6:2 B5:1 A5:3 A5:6'),
        hookB=D(prog=[40, 110], A='F#6:3 D6:2 F#6:1 A5:3 D6:3 | E6:3 C#6:2 E6:1 A5:6 | D6:2 C#6:1 B5:2 A5:1 G#5:2 B5:1 D6:3 | C#6:2 B5:1 A5:3 A5:6'),
        blocks=NOFILL(), form='in2 A1 B1 A3'),
    })
