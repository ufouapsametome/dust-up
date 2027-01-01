"""The fifty repainted things of 10.7 (backdrops, materials, gadgets): from the paintings at full size to what the game loads.
    python3 tools/slim/repaint.py ["<folder with the full-size paintings>"] [name, such as 03-crate ...]          from "Dust-Up project"; writes app/img/repaint/<name>.avif and the line AT in app/js/repaint.js

The paintings are in "Originals/Repainted things/Full size" of handoff package 35, stored without loss. Never start from an .avif of the game.
SIZE says how much of its full size each keeps. That is not a matter of taste: the game paints every piece once onto a small canvas of 46 to 150 pixels to a unit (make in art.js), and nothing finer than that canvas ever reaches the screen.
Each share is what the biggest use of that piece in any level needs, and a little more. If a level ever needs a piece much bigger than now, raise its share and run this again.
What is cut off around a piece is empty. Where the rest sat in the painting goes into AT, so that repaint.js can go on counting in pixels of the full-size painting."""
import sys, os, re, glob, tempfile, colorsys, numpy as np
from concurrent.futures import ProcessPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from PIL import Image
import cutouts
APP = os.path.join(HERE, '../../app'); OUT = APP + '/img/repaint'; GOAL, ROOM, WIDE = 75, 70, (2024, 920)          # the canvas of a room is 44 by 20 units at 46 pixels, and the game sprinkles its own grain on top
SIZE = {'01-launcher': .42, '02-plank': .42, '03-crate': .32, '04-dynamite': .13, '05-red-button': .29, '06-trapdoor': .26, '07-sliding-gate': .42, '08-signboard': .5, '09-hanging-basket': .3, '10-shallow-tin': .35, '11-upholstery': .27, '11-upholstery-trim': .34, '12-sugar-cube': .3,
        '13-soap': .29, '15-lint-rock': .48, '16-gravity-lever': .15, '17-marble-planets': .68, '18-radio-dish': .3, '21-faucet': .24, '22-toy-boat': .5, '23-raft': .3, '24-bathwater': .42, '24-bathwater-surface': .5, '26-skyscraper': .52, '27-doomed-car': .2, '28-sandstone': .55,
        '28-sandstone-texture': .3, '29-pause-button': .17, '30-rain-cloud': .29, '31-log-post': .42, '32-apple-core': .16, '33-outhouse': .2, '35-ice-block': .3, '36-magnet-switch': .17, '37-copper-coil': .14, '38-fridge-steel': .19, '38-fridge-steel-trim': .3, '39-bean-gas': .35, '40-acid-pool': .45,
        '41-x-ray-gate': .3, '42-scoop-wheel': .3, '43-hover-lift': .23, '44-armored-glass': .3, '47-shag-carpet': .27, '48-bounce-pad': .26, '49-rolled-rug': .15, '50-hair-ball': .2}
TILE = {'11-upholstery', '11-upholstery-trim', '28-sandstone-texture', '38-fridge-steel', '38-fridge-steel-trim', '24-bathwater', '24-bathwater-surface', '40-acid-pool'}          # these join up with themselves, so nothing may be cut off at their sides
CLOTH = ['#e8503c', '#2f86c0', '#f2b22e', None, '#8a5fd0']          # the basket came with a teal cloth; the others are the colors baskets always had, in the order of the list in art4.js

def dyed(im, c):
    """the same basket with a cloth of another color: only what is teal changes, the cream checks and the wood stay"""
    if not c: return im
    a = np.asarray(im.convert('RGBA')).astype(np.float32) / 255; hsv = np.asarray(Image.fromarray((a[..., :3] * 255).astype(np.uint8)).convert('HSV')).astype(np.float32) / 255; h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    m = np.clip((.085 - np.abs(h - .46)) / .03, 0, 1) * np.clip((s - .12) / .12, 0, 1); k = (m > .9) & (a[..., 3] > .9); H, S, V = colorsys.rgb_to_hsv(*[int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]); n = np.stack([np.full_like(h, H), np.clip(s * S / s[k].mean(), 0, 1), np.clip(v * V / v[k].mean(), 0, 1)], -1)
    rgb = np.asarray(Image.fromarray((n * 255).astype(np.uint8), 'HSV').convert('RGB')).astype(np.float32) / 255; a[..., :3] = a[..., :3] * (1 - m[..., None]) + rgb * m[..., None]; return Image.fromarray((a * 255).round().astype(np.uint8), 'RGBA')
def ready(f):
    """the painting as the game wants it, and where its corner was"""
    n = os.path.splitext(os.path.basename(f))[0]; im = Image.open(f); im.load()
    if '-bg-' in n: return n, im.convert('RGB').resize(WIDE, Image.LANCZOS, box=(0, 0, im.width, im.width * 20 / 44) if im.width * 20 / 44 <= im.height else None), None
    k = SIZE[n]; im = im.convert('RGBA' if im.mode == 'RGBA' else 'RGB')
    if n == '09-hanging-basket':                                         # the front five times under one another, 500 apart, each with its own cloth, and the back below them
        front, rear = im.crop((240, 20, 1296, 500)), im.crop((240, 530, 1296, 1010)); S = Image.new('RGBA', (1056, 3000), (0, 0, 0, 0)); [S.paste(dyed(front, c), (0, 500 * i)) for i, c in enumerate(CLOTH)]; S.paste(rear, (0, 2500)); im = S; x = y = 0
    elif n in TILE: x = y = 0
    else: b = Image.fromarray((np.asarray(im)[..., 3] > 6).astype(np.uint8) * 255).getbbox(); x, y = max(0, b[0] - 8), max(0, b[1] - 8); im = im.crop((x, y, min(im.width, b[2] + 8), min(im.height, b[3] + 8)))
    w, h = max(1, round(im.width * k)), max(1, round(im.height * k)); return n, im.resize((w, h), Image.LANCZOS), [x, y, round(w / im.width, 5), round(h / im.height, 5)]
def one(a):
    f, tmp = a; n, im, at = ready(f); p = f'{tmp}/{n}.png'; im.save(p); return (at,) + cutouts.job((p, ROOM if '-bg-' in n else GOAL, OUT))
if __name__ == '__main__':
    A = sys.argv[1:]; src = A.pop(0) if A and os.path.isdir(A[0]) else os.path.join(HERE, '../../../Originals/Repainted things/Full size'); F = [f for f in sorted(glob.glob(src + '/*.*')) if re.match(r'\d\d-', os.path.basename(f)) and (not A or os.path.splitext(os.path.basename(f))[0] in A)]
    if not F: sys.exit(__doc__)
    os.makedirs(OUT, exist_ok=True); AT, total = {}, 0
    with tempfile.TemporaryDirectory() as tmp, ProcessPoolExecutor(max(1, os.cpu_count() or 1)) as ex:
        for at, n, size, see, q, sc, a, b in ex.map(one, [(f, tmp) for f in F]):
            total += b; print(f'{n:24} {size[0]:5} x {size[1]:<5} quality {q:3}  score {sc:5.1f}  {b / 1000:6.1f} KB', flush=True)
            if at: AT[n] = '[' + ', '.join(f'{v:g}' for v in at) + ']'
    js = APP + '/js/repaint.js'; s = open(js, encoding='utf8').read(); m = re.search(r'const AT = (\{.*?\});', s); AT = {**dict(re.findall(r"'([^']+)': (\[[^\]]*\])", m[1])), **AT}
    line = 'const AT = {' + ', '.join(f"'{k}': {AT[k]}" for k in sorted(AT)) + '};'; open(js, 'w', encoding='utf8').write(s[:m.start()] + line + s[m.end():])
    print(f'{len(F)} pictures: {total / 1e6:.2f} MB')
