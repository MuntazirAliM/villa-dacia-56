"""Generate web images from the ORIGINAL photos. Originals are only read, never modified.
Usage: python3 tools/build_images.py <reference_dir> <interior_photos_dir> <blueprint_S05_png> <out_dir>"""
import sys, glob, os
from PIL import Image, ImageOps
ref, vdir, s05, out = sys.argv[1:5]
os.makedirs(out, exist_ok=True)
P = {'p01':'p01_court_tower.jpg','p02':'p02_street34a.jpg','p03':'p03_street_front.jpg','p05':'p05_loggia.jpg',
     'p06':'p06_aerial_pav.jpg','p07':'p07_aerial_annex.jpg','p08':'p08_street34b.jpg','p09':'p09_court_pav.jpg',
     'p10':'p10_court_annex.jpg','p11':'p11_street_front_straight.jpg'}
V = [5,8,12,13,14,15,17,18,19,21,23,48,59,60]
src = {k: os.path.join(ref, f) for k, f in P.items()}
for n in V:
    src[f'v{n:02d}'] = glob.glob(os.path.join(vdir, f'villa_photo_{n:02d}_*.jpg'))[0]
sizes = {'1600': 1600, '900': 900, '480': 480}
for k, f in src.items():
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    for tag, s in sizes.items():
        c = im.copy(); c.thumbnail((s, s), Image.LANCZOS)  # never enlarges
        c.save(os.path.join(out, f'{k}-{tag}.webp'), 'WEBP', quality=80 if s > 500 else 72, method=6)
    print(k, im.size)
# Blueprint S05 detail D1 -> white line drawing on transparent background
b = Image.open(s05).convert('RGB').crop((160, 730, 720, 1480))
px = b.load(); w, h = b.size
o = Image.new('RGBA', (w, h))
op = o.load()
for y in range(h):
    for x in range(w):
        r, g, bl = px[x, y]
        lum = (r + g + bl) / 3
        a = max(0, min(255, int((lum - 95) * 255 / (255 - 95))))
        op[x, y] = (255, 255, 255, a if a > 60 else 0)
o.save(os.path.join(out, 's05-d1.png'))
print('s05', o.size)
