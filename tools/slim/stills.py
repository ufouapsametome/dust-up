"""Painted pictures for the cutaway gags, as small as they can be.

    python3 stills.py <folder with the originals> [names, or gags like mac_61 ...]          makes them and puts them into app/img/gags
    python3 stills.py show <out.jpg> <folder with the originals> <name[@x,y]> ...            the original, the small one and the small one with grain side by side, twice as big, to decide whether a new gag gets grain

Put the pictures into macabre_art.js first (img/gags/<name>.avif, with the camera): how close the camera comes decides how good a picture has to be. The original is <name>.png, .webp or .jpg in the folder, at whatever size it was painted.
NEVER convert from an .avif of the game: it has been squeezed already. The originals of the first 60 gags are in handoff packages 25 and 26.

Each picture gets: 1800 pixels across (wider only if 1800 would cost detail, or if pieces are placed on it), the edges no phone shows blurred away, the lowest quality that scores GOAL in every scene it is used in,
and grain if its gag is listed in GRAIN. What was done is kept in made.json beside this file."""
import sys, os, json, glob, time, subprocess, tempfile, shutil
from concurrent.futures import ProcessPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from look import *
APP = os.environ.get('APP', os.path.join(HERE, '..', '..', 'app')); GOAL = float(os.environ.get('GOAL', 50)); LOWEST, WIDE, BETTER = 34, 1800, dict(mac_09=60)          # below 34 flat color gets ghosts beside its outlines. BETTER: gags that need more than GOAL. Crayon suffers first, and seven pictures cost .3 MB
# Which gags get their grain back, and how much of what was lost. Decided by looking at every style, on December 31, 2026: only what is rough all over, crayon, cheap print, paper, felt, cloth, old film. On flat color, clay, lacquer and pen and ink
# grain is only noise. A new gag has none until it is listed here
GRAIN = dict(mac_01=.6, mac_02=.5, mac_09=.8, mac_16=.6, mac_18=.4, mac_23=.7, mac_27=.5, mac_29=.7, mac_30=.5, mac_35=.5, mac_37=.4, mac_38=.5, mac_40=.5, mac_45=.3, mac_46=.3, mac_47=.4, mac_49=.5, mac_51=.4, mac_52=.4, mac_53=.7, mac_54=.6, mac_60=.6)
PROBES = json.load(open(os.environ['PROBES'])) if os.environ.get('PROBES') else {}          # scores from an earlier run, to save time

def job(a):
    name, path, panels = a; t0 = time.time(); goal = max(GOAL, BETTER.get(name[:6], 0)); im = Image.open(path).convert('RGB'); cams = [closest(p, im.size) for p in panels]; refs = [shot(im, r) for r in cams]; tmp = tempfile.mkdtemp()
    small = im.resize((WIDE, round(WIDE * im.height / im.width)), Image.LANCZOS) if im.width > WIDE else im; full = any(p['act'] for p in panels) or min(score(b, shot(small, r)) for b, r in zip(refs, cams)) < 80; pic = im if full else small
    if not any(p['act'] for p in panels): pic = edges(pic, seen(panels, im.size))
    rate = lambda d: min(score(b, shot(back(d), r)) for b, r in zip(refs, cams))
    pts = PROBES.get(name) if not full else None
    if not pts or len(panels) > 1: pts = [(q, rate(avif(pic, q, 6))) for q in (34, 44, 54, 64)]
    q = float(np.interp(goal - 1.3, [p[1] for p in pts], [p[0] for p in pts])); q = max(LOWEST, min(75, round(q)))          # 1.3: what the slow setting is better than the quick one the probes were made with
    much = GRAIN.get(name[:6], 0); g = recipe(pic, back(avif(pic, q, 6)), f'{tmp}/grain.tbl', much) if much else 0; t = f'{tmp}/grain.tbl' if g else None
    d = avif(pic, q, 3, t); s = rate(d); shutil.rmtree(tmp); out = f'{APP}/img/gags/{name}.avif'; open(out + '.new', 'wb').write(d); os.replace(out + '.new', out)
    return dict(name=name, size=[pic.width, pic.height], quality=q, grain=g, score=round(s, 1), bytes=len(d), was=os.path.getsize(path), seconds=round(time.time() - t0))

def original(src, n): return next((f'{src}/{n}{e}' for e in ('.png', '.webp', '.jpg', '.jpeg') if os.path.exists(f'{src}/{n}{e}')), None)
def row(a):
    n, xy, path, p = a; im = Image.open(path).convert('RGB'); r = closest(p, im.size); ref = shot(im, r); pic = im.resize((WIDE, round(WIDE * im.height / im.width)), Image.LANCZOS) if im.width > WIDE else im; T = [(q, score(ref, shot(back(avif(pic, q, 6)), r))) for q in (34, 44, 54, 64)]
    q = max(LOWEST, round(float(np.interp(GOAL, [t[1] for t in T], [t[0] for t in T])))); b = back(avif(pic, q, 6)); d = tempfile.mkdtemp(); g = recipe(pic, b, d + '/g.tbl', GRAIN.get(n[:6], .5)); c = back(avif(pic, q, 6, d + '/g.tbl')) if g else b; shutil.rmtree(d); x, y = (int(clamp(v * s - k / 2, 0, s - k)) for v, s, k in zip(xy, ref.size, (260, 120)))
    return n, g, [i.crop((x, y, x + 260, y + 120)).resize((520, 240), Image.NEAREST) for i in (ref, shot(b, r), shot(c, r))]
def show(out, src, names, use):
    from PIL import ImageDraw; J = []
    for a in names: n, _, xy = a.partition('@'); J.append((n, tuple(map(float, (xy or '.5,.4').split(','))), original(src, n), use[n][0]))
    S = Image.new('RGB', (1572, len(J) * 258), '#18161c'); d = ImageDraw.Draw(S)
    with ProcessPoolExecutor(max(1, os.cpu_count() or 1)) as ex:
        for k, (n, g, I) in enumerate(ex.map(row, J)):
            for i, (im, l) in enumerate(zip(I, ('original', 'small', f'small, with grain (strongest {g})'))): S.paste(im, (i * 526, k * 258 + 18)); d.text((i * 526 + 4, k * 258 + 3), f'{n} {l}', fill='#ffd84d')
    S.save(out, quality=94); print(out)

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    showing = sys.argv[1] == 'show'; src = sys.argv[3 if showing else 1]; P = json.loads(subprocess.run(['node', HERE + '/cameras.js', APP], capture_output=True, text=True, check=True).stdout); use = {}
    for p in P:
        if p['src'] and not p['film']: use.setdefault(os.path.splitext(os.path.basename(p['src']))[0], []).append(p)
    if showing: show(sys.argv[2], src, sys.argv[4:], use); sys.exit()
    todo = [n for n in use if len(sys.argv) < 3 or any(n == w or n.startswith(w + '_') for w in sys.argv[2:])]; J = []
    for n in todo:
        f = original(src, n)
        if not f: sys.exit(f'{n}: no original in {src}')
        J.append((n, f, use[n]))
    rec = os.path.join(HERE, 'made.json'); R = json.load(open(rec)) if os.path.exists(rec) else {}
    if os.environ.get('GO_ON'): J = [j for j in J if j[0] not in R or not os.path.exists(f'{APP}/img/gags/{j[0]}.avif')]
    with ProcessPoolExecutor(max(1, os.cpu_count() or 1)) as ex:
        for i, r in enumerate(ex.map(job, J)):
            R[r.pop('name')] = r; json.dump(dict(sorted(R.items())), open(rec + '.new', 'w'), indent=0); os.replace(rec + '.new', rec); n = J[i][0]
            print(f"{i + 1:4} {n:18} {r['was'] / 1000:5.0f} -> {r['bytes'] / 1000:4.0f} KB  quality {r['quality']}  grain {r['grain']}  score {r['score']}  {r['seconds']} s", flush=True)
    print(f"{len(J)} pictures: {sum(R[j[0]]['was'] for j in J) / 1e6:.2f} -> {sum(R[j[0]]['bytes'] for j in J) / 1e6:.2f} MB")
