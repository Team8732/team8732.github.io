"""Color-correct event photos and export them for an album on the Media page.

    python3 tools/prepare-photos.py ALBUM START PHOTO [PHOTO ...]
    python3 tools/prepare-photos.py ntx-2026 21 ~/Downloads/NTX/DSC_0042.JPG

(from team-site/, needs Pillow and numpy). Each photo becomes
public/images/media/ALBUM/ALBUM-NN.jpg (1800px long side) and -sm.jpg (720px),
numbered from START. Then run tools/make-webp.py and add the photos to
src/data/media.js; the script prints the lines to paste.

The look matches the field photos from Tidal Tumble 2026: a median brightness
around 0.41 and neutral grays. Dark photos are lifted (brightness only, so hues
stay put); warm photos are cooled. Nothing is ever made warmer or sharpened.
"""
import os, sys
import numpy as np
from PIL import Image, ImageOps

ROOT = "public/images/media"
TARGET_L = 0.41  # median brightness of the reference field photos
MAX_RG, MIN_BG = 1.02, 0.98  # how warm a neutral gray may be before it is cooled


def neutral_ratios(a):
    """R/G and B/G of the near-gray pixels (walls, floor, carpet)."""
    L = a.mean(2)
    mx, mn = a.max(2), a.min(2)
    m = (L > 0.15) & (L < 0.9) & ((mx - mn) < 0.22 * mx + 0.02)
    if m.mean() < 0.03:
        return 1.0, 1.0
    r, g, b = (a[..., i][m].mean() for i in range(3))
    return r / g, b / g


def correct(im):
    a = np.asarray(im, float) / 255

    # exposure: a clean gain up to the highlights, then a brightness-only lift
    L = a.mean(2)
    gain = max(1.0, min(TARGET_L / np.median(L), 0.98 / np.percentile(L, 99.5)))
    a = np.clip(a * gain, 0, 1)
    med = np.median(a.mean(2))
    if med < TARGET_L - 0.02:
        gamma = max(0.65, np.log(TARGET_L) / np.log(med))
        Y = np.clip(a @ np.array([0.299, 0.587, 0.114]), 1e-4, 1)
        a = np.clip(a * (Y**gamma / Y)[..., None], 0, 1)

    # white balance from the grays: only ever cooler, never warmer
    rg, bg = neutral_ratios(a)
    a[..., 0] *= min(rg, MAX_RG) / rg
    a[..., 2] *= max(bg, MIN_BG) / bg
    # a magenta cast (green low against both) gets green lifted to meet them
    rg, bg = neutral_ratios(np.clip(a, 0, 1))
    if rg > 1.01 and bg > 1.01:
        a[..., 1] *= min(rg, bg, 1.08)

    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    album, start, photos = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
    folder = os.path.join(ROOT, album)
    os.makedirs(folder, exist_ok=True)
    for n, src in enumerate(photos, start):
        name = f"{album}-{n:02d}"
        base = os.path.join(folder, name)
        if os.path.exists(base + ".jpg"):
            sys.exit(f"{base}.jpg already exists; pick a START after the album's last photo")
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        im.thumbnail((1800, 1800), Image.LANCZOS)
        im = correct(im)
        im.save(base + ".jpg", quality=84, optimize=True, progressive=True)
        sm = im.copy()
        sm.thumbnail((720, 720), Image.LANCZOS)
        sm.save(base + "-sm.jpg", quality=80, optimize=True, progressive=True)
        print(f'      photo("{album}", "{name}", {im.width}, {im.height}),  // {os.path.basename(src)}')


if __name__ == "__main__":
    main()
