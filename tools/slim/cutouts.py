"""Pictures that are shown at their own size: pin-ups, signs, the pieces of a paper theater, a title. See-through ones stay see-through.
    python3 cutouts.py <goal> <folder to write to> <original> [more originals ...]          writes <name>.avif for each

Goals (SSIMULACRA 2 at the picture's own size, over a dark and a light background): 75 for pin-ups and pieces, 80 for what stands on the title. Posters and rooms up to 70 KB stay WebP: they get no smaller this way.
Never start from an .avif of the game. The originals of what the game had in 9.9 are in handoff packages 25 and 26."""
import sys, os
from concurrent.futures import ProcessPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from look import *
def over(im, c): return Image.alpha_composite(Image.new('RGBA', im.size, c + (255,)), im).convert('RGB') if im.mode == 'RGBA' else im.convert('RGB')
def pad(im): return im if min(im.size) >= 64 else over_edge(im)          # the scorer wants at least a few dozen pixels
def over_edge(im): q = Image.new('RGB', (max(64, im.width), max(64, im.height)), (128, 128, 128)); q.paste(im, (0, 0)); return q
def job(a):
    f, goal, out = a; im = Image.open(f); see = im.mode in ('RGBA', 'LA', 'PA') or 'transparency' in im.info; im = im.convert('RGBA' if see else 'RGB'); G = ((40, 36, 48), (225, 222, 214)) if see else ((0, 0, 0),)
    if see:                                                              # what is under fully clear pixels costs room and is never seen: fill it with the nearest color
        x = np.asarray(im).copy(); clear = x[..., 3] == 0
        if clear.any() and not clear.all(): x[..., :3] = cv2.inpaint(x[..., :3], clear.astype(np.uint8), 3, cv2.INPAINT_TELEA) if x.shape[0] * x.shape[1] < 3e5 else np.where(clear[..., None], cv2.blur(x[..., :3], (31, 31)), x[..., :3]); im = Image.fromarray(x, 'RGBA')
    rate = lambda d: min(score(pad(over(im, c)), pad(over(back(d, im.mode), c))) for c in G); pts = [(q, rate(avif(im, q, 6))) for q in (36, 50, 64, 78)]; q = round(float(np.interp(goal - 1, [p[1] for p in pts], [p[0] for p in pts]))); d = avif(im, q, 3); s = rate(d)
    if s < goal - 1.5: q += 4; d = avif(im, q, 3); s = rate(d)
    n = os.path.splitext(os.path.basename(f))[0]; open(f'{out}/{n}.avif', 'wb').write(d); return n, im.size, see, q, s, os.path.getsize(f), len(d)
if __name__ == '__main__':
    if len(sys.argv) < 4: sys.exit(__doc__)
    goal, out, F = float(sys.argv[1]), sys.argv[2], sys.argv[3:]; a = b = 0
    with ProcessPoolExecutor(max(1, os.cpu_count() or 1)) as ex:
        for n, size, see, q, s, x, y in ex.map(job, [(f, goal, out) for f in F]): a += x; b += y; print(f"{n:24} {size[0]:5} x {size[1]:<5}{'see-through ' if see else '            '} quality {q}  score {s:.1f}  {x / 1000:.0f} -> {y / 1000:.0f} KB", flush=True)
    print(f'{len(F)} pictures: {a / 1e6:.2f} -> {b / 1e6:.2f} MB')
