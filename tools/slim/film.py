"""A panel that moves, for a cutaway gag: python3 film.py <folder with numbered drawings, or a video file> <name, like mac_61_02> [drawings a second, 24]

Makes app/js/film/<name>.js, a VP9 video as text (a page inside an Android app cannot read its own files any other way), and app/img/gags/<name>.avif, its last drawing, which is shown instead if a phone can't play the video.
In macabre_art.js the panel then says: { src: 'img/gags/<name>.avif', film: ['<name>', <how many drawings>, <how many a second>], from: ..., to: ... }.

VP9 because every Android phone plays it, most of them with a chip made for it. 120 drawings of 1280 by 720 come to .9 MB; as single pictures they were 4.4. 1280 by 720 is enough: things that move look sharper than they are.
CRF says how good (lower is better and bigger). 28 is what the bike slide of gag 40 has; it comes out better than the still pictures around it."""
import sys, os, glob, base64, subprocess, tempfile, shutil, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from look import *
APP = os.environ.get('APP', os.path.join(HERE, '..', '..', 'app')); CRF = os.environ.get('CRF', '28')
def main(src, name, fps='24'):
    d = tempfile.mkdtemp(); P = sorted(f for f in glob.glob(src + '/*') if f.lower().endswith(('.png', '.webp', '.jpg', '.jpeg', '.avif'))) if os.path.isdir(src) else []
    if P:
        for i, f in enumerate(P): im = Image.open(f).convert('RGB'); (im if im.width <= 1280 else im.resize((1280, round(1280 * im.height / im.width / 2) * 2), Image.LANCZOS)).save(f'{d}/{i:04}.png')
    else: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-vf', f"fps={fps},scale='min(1280,iw)':-2", f'{d}/%04d.png'], check=True); [os.rename(f, f + '_') for f in sorted(glob.glob(d + '/*.png'))]; [os.rename(f, f'{d}/{i:04}.png') for i, f in enumerate(sorted(glob.glob(d + '/*_')))]
    n = len(glob.glob(d + '/*.png')); A = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', fps, '-i', f'{d}/%04d.png', '-c:v', 'libvpx-vp9', '-crf', CRF, '-b:v', '0', '-deadline', 'good', '-cpu-used', '1', '-row-mt', '1', '-auto-alt-ref', '1', '-lag-in-frames', '25', '-g', str(2 * int(float(fps))), '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-passlogfile', f'{d}/log', '-an']
    subprocess.run([*A, '-pass', '1', '-f', 'null', os.devnull], check=True); subprocess.run([*A, '-pass', '2', f'{d}/film.webm'], check=True)
    got = int(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'json', f'{d}/film.webm'], capture_output=True, text=True, check=True).stdout)['streams'][0]['nb_read_packets']); assert got == n, f'{n} drawings went in and {got} came out'
    b = open(f'{d}/film.webm', 'rb').read(); os.makedirs(APP + '/js/film', exist_ok=True); open(f'{APP}/js/film/{name}.js', 'w').write(f"Macabre.film('{name}','video/webm','{base64.b64encode(b).decode()}');\n"); last = avif(Image.open(f'{d}/{n - 1:04}.png').convert('RGB'), 50); open(f'{APP}/img/gags/{name}.avif', 'wb').write(last); shutil.rmtree(d)
    print(f"{name}: {n} drawings, {fps} a second, {len(b) / 1000:.0f} KB; the still for phones that can't play it {len(last) / 1000:.0f} KB.   film: ['{name}', {n}, {fps}]")
if __name__ == '__main__':
    if len(sys.argv) < 3: sys.exit(__doc__)
    main(*sys.argv[1:4])
