"""Write WebP copies of the site's JPEGs next to the originals.

    python3 tools/make-webp.py        (from team-site/, needs Pillow)

Every photo.jpg gets photo.webp at the same size. Photos wider than 1000px
also get photo-960.webp, and the hero photos get photo-1600.webp, so a phone
never downloads the full-size file. The originals are left alone; re-running
skips anything already converted.
"""
import glob, os
from PIL import Image

ROOT = "public/images"
HERO = {"photos/team-2400.jpg", "years/2026-ntx.jpg", "years/2022-bayou.jpg"}

def save(im, path, width=None):
    if os.path.exists(path):
        return 0
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, "WEBP", quality=78, method=6)
    return os.path.getsize(path)

before = after = 0
for folder in ("photos", "years", "robots", "media"):
    for src in sorted(glob.glob(f"{ROOT}/{folder}/**/*.jpg", recursive=True)):
        im = Image.open(src).convert("RGB")
        base = src[:-4]
        before += os.path.getsize(src)
        after += save(im, base + ".webp")
        if im.width > 1000:
            save(im, base + "-960.webp", 960)
        if os.path.relpath(src, ROOT) in HERO and im.width > 1600:
            save(im, base + "-1600.webp", 1600)
print(f"originals {before/1e6:.1f} MB, same-size webp {after/1e6:.1f} MB")
