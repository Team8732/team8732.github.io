# Trinity Force 8732 — website logo kit

Final logo: vertical gradient `#10CAF9` (top) → `#003FE7` (bottom), chrome wedges `#FFFFFF → #1D1D1B`, "8732" solid white in the stem gap. Mark = no number. Landscape = mark + TRINITY FORCE 8732 wordmark.

## Folders
- `svg/` — static logos, use these by default. `emblem` (mark + 8732), `landscape` (lockup), `mark` (no number). Each in `color` / `white` / `black`. Gradient ids are unique per file, so they can be inlined together safely.
- `svg/animatable/` — same artwork with every piece id'd for animation: `#mark-T #mark-F #wedge-left #wedge-right`, digits `#num-8 #num-7 #num-3 #num-2`, wordmark letters in `#trinity #force #number`.
- `tf-logo-data.js` — raw path data (`window.TF_LOGO`) for building the logo in JS/React.
- `png/` — transparent PNGs for places that can't take SVG (email, CMS uploads).
- `favicon/` — favicons + `site.webmanifest`.
- `og/` — 1200×630 link-preview image.

## Usage rules
- Color versions go on black (`#000`) or near-black only. White on dark photos, black on white.
- Use the **mark** (no number) below ~160 px tall — the digits get too small to read.
- Clear space: at least the height of the F's top bar on every side.
- Don't recolor, rotate, stretch, outline, or put the color logo on blue.

## `<head>` snippet
```html
<link rel="icon" href="/favicon/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png">
<link rel="manifest" href="/favicon/site.webmanifest">
<meta name="theme-color" content="#000000">
<meta property="og:image" content="https://YOUR-DOMAIN/og/og-image-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
```
