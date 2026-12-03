// every JPEG has WebP copies beside it (tools/make-webp.py). These build the
// attributes that let the browser pick one; the JPEG stays as the fallback src.

const base = (src) => src.replace(/\.jpe?g$/i, "");

// a small image: same size, lighter file
export const webp = (src) => ({ src, srcSet: `${base(src)}.webp` });

// a large photo: a 960px copy for narrow layouts, the full one for wide.
// `full` is the original's width; `sizes` says how wide it is drawn.
export const responsive = (src, full, sizes = "100vw", steps = [960]) => ({
  src,
  sizes,
  srcSet: [
    ...steps.filter((w) => w < full).map((w) => `${base(src)}-${w}.webp ${w}w`),
    `${base(src)}.webp ${full}w`,
  ].join(", "),
});
