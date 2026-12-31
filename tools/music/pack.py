"""Packs the finished tunes for the app: python3 pack.py <folder of .wav files> <app/js/music> [kbps for the place tunes] [kbps for the menu tunes]
   Since 10.0 slim.py records and packs the tunes that the band plays, each as small as it can be. This one is left for the stings, and for a tune that comes as a finished recording: give it 28.
   Each becomes an Opus recording inside a small script, because a page that lives in an Android app cannot read its own files any other way.
   A little of the end is put in front and a little of the beginning after it, so that the loop points sit in sound that is the same on both sides.
   The length of a bar (from the .json that band.py writes beside each .wav) goes in as well: the game uses it to bring a tune back in on a bar line.

   (The default of 36 is from before 10.0. Up to 7.5 the game shipped with 64.)"""
import sys, os, json, subprocess, base64, tempfile, numpy as np, scipy.io.wavfile as w
src, dst = sys.argv[1:3]; KB = int(sys.argv[3]) if len(sys.argv) > 3 else 36; KB2 = int(sys.argv[4]) if len(sys.argv) > 4 else min(KB, 32); os.makedirs(dst, exist_ok=True); PRE = 12000; total = 0; tmp = tempfile.mkdtemp()
for f in sorted(os.listdir(src)):
    if not f.endswith('.wav'): continue
    n = f[:-4]; sr, x = w.read(f'{src}/{f}'); once = n == 'lose' or n.startswith('win'); menu = n == 'theme' or n.startswith('m_'); L = len(x); y = x if once else np.concatenate([x[-PRE:], x, x[:PRE + 2400]]); w.write(f'{tmp}/pack.wav', sr, y)
    info = json.load(open(f'{src}/{n}.json')) if os.path.exists(f'{src}/{n}.json') else {}; bar = round(info.get('bar', 0) / sr, 6)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{tmp}/pack.wav', '-c:a', 'libopus', '-b:a', f'{64 if once else KB2 if menu else KB}k', '-vbr', 'on', '-application', 'audio', '-map_metadata', '-1', f'{tmp}/pack.ogg'], check=True)
    d = open(f'{tmp}/pack.ogg', 'rb').read(); total += len(d); open(f'{dst}/{n}.js', 'w').write(f"Sound.tape('{n}',{0 if once else L},'{base64.b64encode(d).decode()}'{f',{bar}' if bar else ''});\n"); print(n.ljust(9), f'{L / sr:5.1f}s', f'{len(d) / 1024:.0f} KB', f'{len(d) * 8 / (L / sr) / 1000:.0f} kbps')
print(f'{total / 1048576:.1f} MB in all')
