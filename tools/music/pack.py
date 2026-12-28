"""Packs the finished tunes for the app: python3 pack.py <folder of .wav files> <app/js/music>
   Each becomes an Opus recording inside a small script, because a page that lives in an Android app cannot read its own files any other way.
   A little of the end is put in front and a little of the beginning after it, so that the loop points sit in sound that is the same on both sides."""
import sys, os, subprocess, base64, numpy as np, scipy.io.wavfile as w
src, dst = sys.argv[1:3]; os.makedirs(dst, exist_ok=True); PRE = 12000; total = 0
for f in sorted(os.listdir(src)):
    if not f.endswith('.wav'): continue
    n = f[:-4]; sr, x = w.read(f'{src}/{f}'); once = n in ('win', 'lose'); L = len(x); y = x if once else np.concatenate([x[-PRE:], x, x[:PRE + 2400]]); w.write('/tmp/pack.wav', sr, y)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/pack.wav', '-c:a', 'libopus', '-b:a', '64k', '-vbr', 'on', '-application', 'audio', '-map_metadata', '-1', '/tmp/pack.ogg'], check=True)
    d = open('/tmp/pack.ogg', 'rb').read(); total += len(d); open(f'{dst}/{n}.js', 'w').write(f"Sound.tape('{n}',{0 if once else L},'{base64.b64encode(d).decode()}');\n"); print(n.ljust(9), f'{L / sr:5.1f}s', f'{len(d) / 1024:.0f} KB')
print(f'{total / 1048576:.1f} MB in all')
