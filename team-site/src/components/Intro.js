import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import "./Intro.css";
import { MARK, DIGITS, LETTERS } from "./tfLogoData";
import { prefersReducedMotion } from "../lib/motion";

// The brand kit's entry sequence ("A Seed in Saint Rose", tf-entry-scene.jsx),
// ported off the authoring engine: one rAF clock writes straight to the DOM,
// nothing re-renders per frame. Plays once, on a first visit to the home page.

const STORAGE_KEY = "tf8732-intro-played";
export const REPLAY_EVENT = "tf:replay-intro";

// beat starts in seconds, from the kit's OM_SCENES
const S = 0; // Seed 3.5
const HM = 3.5; // Homes 4.2
const G = 7.7; // Growing 3.5
const DI = 11.2; // Direction 4.6
const A = 15.8; // Assemble 0.9
const WD = 16.7; // Wedges 0.35
const NU = 17.05; // Number 0.75
const SW = 17.8; // Sweep 0.5, then Hold 0.5
const REL = 18.8; // Release 1.8
const TOTAL = 20.6;

// Reading holds: while a line is fully on screen the clock slows down, so a
// first-time visitor has time to read it. [from, to, rate] in kit seconds; this
// adds about eight seconds, for roughly 28.5 in all. Skip still ends it at once.
const HOLDS = [
  [S + 2.5, S + 3.0, 0.2], // "2022. What started as a seed in Saint Rose"
  [HM + 3.1, HM + 3.6, 0.2], // "...And has bloomed into a home."
  [G + 1.2, G + 2.8, 0.6], // "New soil. Same roots. Still growing."
  [DI + 2.5, DI + 3.8, 0.4], // "A force is measured by what it moves / so we move students"
  [SW + 0.5, REL, 0.4], // the finished lockup: emblem and TRINITY FORCE
];
const rateAt = (T) => {
  const hold = HOLDS.find(([from, to]) => T >= from && T < to);
  return hold ? hold[2] : 1;
};

const SKIP_MS = 320;
const DIGIT_STEP = -22; // same seam spacing as TFLogo's emblem

// ---- easing and tweening (the kit's animate / interpolate) ----

const ease = {
  linear: (t) => t,
  outQuad: (t) => 1 - (1 - t) * (1 - t),
  outCubic: (t) => 1 - Math.pow(1 - t, 3),
  outQuart: (t) => 1 - Math.pow(1 - t, 4),
  outSine: (t) => Math.sin((t * Math.PI) / 2),
  inOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2),
};

const tween = (T, start, end, from, to, fn = ease.linear) => {
  if (T <= start) return from;
  if (T >= end) return to;
  return from + (to - from) * fn((T - start) / (end - start));
};

// piecewise tween through several keyframes
const keys = (T, times, values, fns) => {
  if (T <= times[0]) return values[0];
  for (let i = 1; i < times.length; i++) {
    if (T <= times[i]) {
      return tween(T, times[i - 1], times[i], values[i - 1], values[i], fns[i - 1]);
    }
  }
  return values[values.length - 1];
};

const fade = (T, start, dur) => tween(T, start, start + dur, 0, 1, ease.inOutSine);

// ---- map: simplified Texas and Louisiana outlines as [lon, lat] ----

const TX_PTS = [[-106.62,31.91],[-106.62,32.0],[-103.06,32.0],[-103.04,36.5],[-100.0,36.5],[-100.0,34.56],[-99.6,34.38],[-99.2,34.21],[-98.6,34.13],[-98.1,34.0],[-97.6,33.9],[-97.2,33.74],[-96.9,33.94],[-96.4,33.77],[-95.8,33.86],[-95.2,33.94],[-94.7,33.75],[-94.04,33.55],[-94.04,31.99],[-93.83,31.75],[-93.7,31.3],[-93.6,30.9],[-93.7,30.55],[-93.7,30.05],[-93.85,29.7],[-94.4,29.55],[-94.9,29.35],[-95.3,28.9],[-96.0,28.6],[-96.6,28.35],[-97.15,27.9],[-97.4,27.3],[-97.35,26.8],[-97.15,26.05],[-97.5,25.9],[-98.1,26.05],[-98.7,26.35],[-99.1,26.4],[-99.45,27.0],[-99.5,27.55],[-99.9,27.9],[-100.4,28.55],[-100.75,29.2],[-101.4,29.75],[-102.1,29.8],[-102.7,29.65],[-103.1,28.97],[-103.55,29.15],[-104.1,29.35],[-104.7,29.9],[-105.0,30.6],[-105.6,31.0],[-106.15,31.4]]; // prettier-ignore
const LA_PTS = [[-94.04,33.02],[-91.16,33.0],[-91.4,32.4],[-91.05,31.9],[-91.5,31.4],[-91.55,31.0],[-90.8,31.0],[-89.73,31.0],[-89.85,30.65],[-89.63,30.2],[-89.5,30.05],[-89.25,29.9],[-89.4,29.55],[-89.0,29.2],[-89.15,29.0],[-89.4,28.93],[-89.75,29.3],[-90.15,29.1],[-90.6,29.25],[-91.0,29.2],[-91.3,29.55],[-91.85,29.7],[-92.3,29.55],[-93.0,29.72],[-93.7,29.75],[-93.85,29.7],[-93.7,30.05],[-93.7,30.55],[-93.6,30.9],[-93.7,31.3],[-93.83,31.75],[-94.04,31.99]]; // prettier-ignore
const SAINT_ROSE = [-90.32, 29.95];
const ANNA = [-96.55, 33.35];

const polyPath = (pts) =>
  "M" + pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + "Z";

// fraction along a closed outline nearest to a point: where the border trace starts
const fracAt = (pts, p) => {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const last = pts[pts.length - 1];
  const total = cum[cum.length - 1] + Math.hypot(pts[0][0] - last[0], pts[0][1] - last[1]);
  let best = 0;
  let bestDist = Infinity;
  pts.forEach((q, i) => {
    const dist = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (dist < bestDist) {
      bestDist = dist;
      best = i;
    }
  });
  return cum[best] / total;
};

const arcPath = (a, b, ox, oy) =>
  `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${((a[0] + b[0]) / 2 + ox).toFixed(1)},${((a[1] + b[1]) / 2 + oy).toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`;

// wide: the two states side by side; tall (phones): Texas high, Louisiana low
function mapGeometry(tall) {
  const prTX = tall
    ? ([lon, lat]) => [(lon + 107) * 52 + 60, (36.8 - lat) * 61.4 + 180]
    : ([lon, lat]) => [(lon + 107) * 66 + 330, (36.8 - lat) * 77.9 + 140];
  const prLA = tall
    ? ([lon, lat]) => [(lon + 95) * 52 + 520, (34 - lat) * 61.4 + 1150]
    : prTX;
  const sr = prLA(SAINT_ROSE);
  const anna = prTX(ANNA);
  const tx = TX_PTS.map(prTX);
  const la = LA_PTS.map(prLA);
  return {
    width: tall ? 1080 : 1920,
    height: tall ? 1920 : 1080,
    emblemHeight: tall ? 640 : 560,
    tx: polyPath(tx),
    la: polyPath(la),
    sr,
    anna,
    route: tall ? arcPath(sr, anna, 150, -40) : arcPath(sr, anna, 0, -190),
    txFrac: fracAt(tx, anna),
    laFrac: fracAt(la, sr),
  };
}

const EMBLEM_W = 873.46;
const EMBLEM_H = 708.68;

// The header's one-line lockup (public/brand/2026/TF-landscape-*.svg): the
// emblem at 0.36132 of its own size, then TRINITY and FORCE drawn from the
// same LETTERS paths, each group shifted. All in the lockup's own units.
const LOCKUP_H = 256.06;
const LOCKUP_MARK_SCALE = 0.36132;
const WORD_SHIFT = { trinity: [-91.94, 56.04], force: [-91.94 + 642.18, 56.04 - 135] };
const WORD_BOX = { x: 371.6, y: 77.6, w: 1259, h: 101 }; // where the two words sit
const WORD_LETTERS = LETTERS.filter((letter) => letter.group !== "number");
const WORD_GAP = 0.07; // space between emblem and wordmark, in emblem heights
const WORD_START = NU + 0.2; // letters start as 8732 rises, 35ms apart (kit spec)

const hasPlayed = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch (error) {
    return false;
  }
};

const rememberPlayed = () => {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch (error) {
    // private mode: it will just play again next visit
  }
};

const shouldAutoplay = () =>
  !prefersReducedMotion() && !hasPlayed() && window.location.pathname === "/";

// where the header draws its lockup, in viewport pixels: its top-left corner
// and the size of one lockup unit
function headerLockup() {
  const logo = document.querySelector(".navbar__logo img");
  if (!logo) return null;
  const rect = logo.getBoundingClientRect();
  if (!rect.height) return null;
  return { left: rect.left, top: rect.top, unit: rect.height / LOCKUP_H };
}

function Sequence({ onDone }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [geo] = useState(() => mapGeometry(window.innerWidth < window.innerHeight));
  const [leaving, setLeaving] = useState(false);
  const refs = useRef({});
  const set = (name) => (el) => {
    refs.current[name] = el;
  };

  const skip = useCallback(() => {
    rememberPlayed();
    setLeaving(true);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(onDone, SKIP_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, onDone]);

  useEffect(() => {
    const r = refs.current;
    const html = document.documentElement;
    html.classList.add("intro-open", "intro-hold");
    r.skip.focus({ preventScroll: true });

    const onKey = (event) => {
      if (event.key === "Escape" || event.key === "Enter") skip();
    };
    window.addEventListener("keydown", onKey);

    let target = null;
    let last = null;
    let T = 0;
    let frame = 0;

    const draw = () => {
      // ---- Act 1: the map and the statements ----
      const mapLO = 1 - tween(T, G + 3.9, G + 4.6, 0, 1, ease.inOutSine);
      const txtLO = 1 - tween(T, DI + 3.9, DI + 4.4, 0, 1, ease.inOutSine);
      const annaLO = 1 - fade(T, DI + 3.5, 0.6);
      const routeLO = 1 - fade(T, DI + 3.9, 0.5);
      const routeDim = 1 - 0.45 * fade(T, DI, 0.8);
      const mapO = fade(T, S + 0.8, 1.8);
      const homesOut = 1 - fade(T, HM + 3.6, 0.6);
      const routeP = tween(T, G + 0.8, G + 2.2, 0, 1, ease.inOutCubic);
      const traceP = tween(T, G + 2.2, G + 3.2, 0, 1, ease.inOutCubic);
      const blink = keys(T, [G + 3.6, G + 3.75, G + 4.05], [0, 1, 0], [ease.outSine, ease.inOutSine]);

      r.map.style.opacity = routeLO;
      r.outlines.style.opacity = mapLO * mapO;
      r.trace.style.opacity = traceP > 0.001 ? mapLO : 0;
      const dash = `${traceP} ${Math.max(0.001, 1 - traceP)}`;
      r.traceTX.setAttribute("stroke-dasharray", dash);
      r.traceTX.setAttribute("stroke-dashoffset", -(geo.txFrac - traceP / 2));
      r.traceLA.setAttribute("stroke-dasharray", dash);
      r.traceLA.setAttribute("stroke-dashoffset", -(geo.laFrac - traceP / 2));
      r.blink.style.opacity = mapLO * 0.55 * blink;
      // full strength while it draws Saint Rose to Anna; it dims under the headline
      r.route.style.opacity = routeP > 0.001 ? Math.min(1, routeLO * routeDim + 0.5 * blink) : 0;
      r.route.setAttribute("stroke-dashoffset", 1 - routeP);
      r.dots.style.opacity = Math.min(1, annaLO * routeDim + 0.6 * blink);

      [
        [r.dotSR, r.dotSRInner, S + 2.6],
        [r.dotAnna, r.dotAnnaInner, G + 1.9],
      ].forEach(([dot, inner, bloom]) => {
        const b = tween(T, bloom, bloom + 0.6, 0, 1, ease.outCubic);
        const pulse = T > bloom + 0.6 ? 1 + 0.1 * Math.sin((T - bloom - 0.6) * Math.PI) : 1;
        dot.style.opacity = b;
        inner.setAttribute("transform", `scale(${b * pulse})`);
      });

      r.text.style.opacity = txtLO;
      r.t1.style.opacity = fade(T, S + 0.8, 1.8) * (1 - fade(T, S + 3.0, 0.5));
      r.home0.style.opacity = fade(T, HM, 1.0) * homesOut;
      r.home1.style.opacity = fade(T, HM + 0.6, 1.0) * homesOut;
      r.home2.style.opacity = fade(T, HM + 1.8, 1.4) * homesOut;
      r.t4.style.opacity = fade(T, G, 1.2) * (1 - fade(T, G + 2.8, 0.6));
      r.t3.style.opacity = fade(T, DI + 0.2, 1.0);
      r.sub.style.opacity = T >= DI + 2.5 ? 1 : 0;

      // ---- Act 2: the emblem assembles ----
      const meetAt = A + 0.55;
      const meet = (from, over) =>
        keys(T, [A + 0.04, meetAt, WD], [from, over, 0], [ease.outCubic, ease.inOutSine]);
      r.emblemWrap.style.visibility = T >= A ? "visible" : "hidden";
      r.markT.setAttribute("transform", `translate(${meet(-2300, 26)} 0)`);
      r.markF.setAttribute("transform", `translate(${meet(2300, -26)} 0)`);
      const flash = keys(T, [meetAt - 0.05, meetAt, meetAt + 0.1], [0, 1, 0], [ease.outSine, ease.outSine]);
      r.flash.style.opacity = flash;
      r.flashGlow.style.opacity = flash;
      const wl = tween(T, WD, WD + 0.22, 0, 1, ease.outBack);
      const wr = tween(T, WD + 0.06, WD + 0.28, 0, 1, ease.outBack);
      r.wedgeL.setAttribute("transform", `translate(178.77 212.54) scale(${wl}) translate(-178.77 -212.54)`);
      r.wedgeR.setAttribute("transform", `translate(518.5 443.53) scale(${wr}) translate(-518.5 -443.53)`);
      r.sweep.setAttribute("transform", `translate(${tween(T, SW, SW + 0.5, -420, 1100, ease.inOutCubic)} 0) skewX(-18)`);

      // a hairline writes down the T/F seam, then 8732 rises into it
      const seamP = tween(T, NU, NU + 0.28, 0, 1, ease.inOutCubic);
      r.seam.style.opacity = seamP > 0.001 ? 1 - fade(T, NU + 0.3, 0.4) : 0;
      r.seam.setAttribute("transform", `translate(0 112) scale(1 ${seamP})`);
      DIGITS.forEach((_, i) => {
        const start = NU + 0.12 + i * 0.09;
        const y = tween(T, start, start + 0.3, 34, 0, ease.outQuart);
        r[`digit${i}`].style.opacity = tween(T, start, start + 0.24, 0, 1, ease.outQuad);
        r[`digit${i}`].setAttribute("transform", `translate(0 ${i * DIGIT_STEP + y * 0.7})`);
        r[`hot${i}`].style.opacity = 1 - tween(T, start + 0.16, start + 0.55, 0, 1, ease.inOutSine);
      });

      // ---- Act 3: TRINITY FORCE writes in under the emblem, then the whole
      // lockup glides onto the header's, and the site shows through ----
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const k = Math.min(vw / geo.width, vh / geo.height);
      const baseH = geo.emblemHeight * k;
      const baseW = (baseH * EMBLEM_W) / EMBLEM_H;
      const wordW = Math.min(vw * 0.82, baseW * 1.6);
      const wordH = (wordW * WORD_BOX.h) / WORD_BOX.w;
      const top = (vh - (baseH * (1 + WORD_GAP) + wordH)) / 2;
      const push = tween(T, meetAt, REL, 0.955, 1, ease.outCubic);
      const relP = tween(T, REL, REL + 0.85, 0, 1, ease.inOutCubic);
      if (T >= REL && !target) {
        const header = headerLockup();
        target = header
          ? {
              emblem: { left: header.left, top: header.top, width: EMBLEM_W * LOCKUP_MARK_SCALE * header.unit },
              word: {
                left: header.left + WORD_BOX.x * header.unit,
                top: header.top + WORD_BOX.y * header.unit,
                width: WORD_BOX.w * header.unit,
              },
            }
          : null;
      }
      // move a box from where it starts to where it lands, scaling from its top-left
      const glide = (el, from, to) => {
        const x = to ? from.left + (to.left - from.left) * relP : from.left;
        const y = to ? from.top + (to.top - from.top) * relP : from.top;
        const scale = to ? from.scale + (to.width / from.width - from.scale) * relP : from.scale;
        el.style.width = `${from.width}px`;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        el.style.opacity = 1 - fade(T, TOTAL - 0.35, 0.35);
      };
      glide(
        r.emblem,
        { left: vw / 2 - (baseW * push) / 2, top: top + (baseH * (1 - push)) / 2, width: baseW, scale: push },
        target && target.emblem
      );
      glide(
        r.word,
        { left: (vw - wordW) / 2, top: top + baseH * (1 + WORD_GAP), width: wordW, scale: 1 },
        target && target.word
      );

      // each letter slides 14px in from the left as it appears (kit spec)
      const unitsPerPx = WORD_BOX.w / wordW;
      WORD_LETTERS.forEach((_, i) => {
        const start = WORD_START + i * 0.035;
        const dx = tween(T, start, start + 0.3, -14, 0, ease.outCubic) * unitsPerPx;
        r[`letter${i}`].setAttribute("transform", `translate(${dx} 0)`);
        r[`letter${i}`].style.opacity = tween(T, start, start + 0.3, 0, 1, ease.outQuad);
      });

      const siteO = tween(T, REL + 0.9, REL + 1.7, 0, 1, ease.inOutSine);
      r.backdrop.style.opacity = 1 - siteO;
      r.skip.style.opacity = 1 - fade(T, REL, 0.3);
      if (T >= REL + 0.9) html.classList.remove("intro-hold");
    };

    const loop = (now) => {
      // real time on slow devices, but a background tab (no frames) pauses it
      if (last !== null) T += (Math.min(now - last, 250) / 1000) * rateAt(T);
      last = now;
      draw();
      if (T >= TOTAL) {
        rememberPlayed();
        onDone();
        return;
      }
      frame = window.requestAnimationFrame(loop);
    };
    draw();
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      html.classList.remove("intro-open", "intro-hold");
    };
  }, [geo, skip, onDone]);

  return (
    <div
      className={`entry on-dark ${leaving ? "is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Trinity Force intro"
    >
      <div ref={set("backdrop")} className="entry__backdrop" />

      <svg
        ref={set("map")}
        className="entry__map"
        viewBox={`0 0 ${geo.width} ${geo.height}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`${uid}-route`}
            x1={geo.sr[0]}
            y1={geo.sr[1]}
            x2={geo.anna[0]}
            y2={geo.anna[1]}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#003FE7" />
            <stop offset="1" stopColor="#10CAF9" />
          </linearGradient>
        </defs>
        <g ref={set("outlines")} className="entry__outlines">
          <path d={geo.tx} />
          <path d={geo.la} />
        </g>
        <g ref={set("trace")} className="entry__trace" stroke={`url(#${uid}-route)`}>
          <path ref={set("traceTX")} d={geo.tx} pathLength="1" />
          <path ref={set("traceLA")} d={geo.la} pathLength="1" />
        </g>
        <g ref={set("blink")} className="entry__blink">
          <path d={geo.tx} />
          <path d={geo.la} />
        </g>
        <path
          ref={set("route")}
          className="entry__route"
          d={geo.route}
          stroke={`url(#${uid}-route)`}
          pathLength="1"
          strokeDasharray="1"
        />
        <g ref={set("dots")}>
          <g ref={set("dotSR")} transform={`translate(${geo.sr[0]} ${geo.sr[1]})`}>
            <g ref={set("dotSRInner")}>
              <circle r="16" fill="rgba(255,255,255,0.08)" />
              <circle r="8" fill="rgba(255,255,255,0.18)" />
              <circle r="3.5" fill="rgba(255,255,255,0.75)" />
            </g>
            <text className="entry__place" y="36" textAnchor="middle">
              SAINT ROSE
            </text>
          </g>
          <g ref={set("dotAnna")} transform={`translate(${geo.anna[0]} ${geo.anna[1]})`}>
            <g ref={set("dotAnnaInner")}>
              <circle r="16" fill="rgba(16,202,249,0.18)" />
              <circle r="8" fill="rgba(16,202,249,0.35)" />
              <circle r="4" fill="#10CAF9" className="entry__anna" />
            </g>
            <text className="entry__place" x="-22" y="6" textAnchor="end">
              ANNA
            </text>
          </g>
        </g>
      </svg>

      <div ref={set("text")} className={`entry__text ${geo.width < geo.height ? "is-tall" : ""}`}>
        <p ref={set("t1")}>2022. What started as a seed in Saint Rose</p>
        <div className="entry__homes">
          <p className="entry__homes-pair">
            <span ref={set("home0")}>Rooted in a library.</span>
            <span ref={set("home1")}>Grew in a garage.</span>
          </p>
          <p ref={set("home2")} className="entry__bloomed">
            And has bloomed into a home.
          </p>
        </div>
        <div className="entry__direction">
          <p ref={set("t3")} className="entry__headline">
            A force is measured by what it moves
          </p>
          <p ref={set("sub")} className="entry__sub">
            so we move students
          </p>
        </div>
        <p ref={set("t4")}>New soil. Same roots. Still growing.</p>
      </div>

      <div ref={set("emblemWrap")} className="entry__emblem-wrap">
        <svg
          ref={set("emblem")}
          className="entry__emblem"
          viewBox={`0 0 ${EMBLEM_W} ${EMBLEM_H}`}
          role="img"
          aria-label="Trinity Force, FRC Team 8732"
        >
          <defs>
            <linearGradient id={`${uid}-blue`} x1="0" y1="0" x2="0" y2={EMBLEM_H} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#10CAF9" />
              <stop offset="1" stopColor="#003FE7" />
            </linearGradient>
            <linearGradient id={`${uid}-chrome-l`} x1="78.83" y1="0" x2="178.77" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#1D1D1B" />
            </linearGradient>
            <linearGradient id={`${uid}-chrome-r`} x1="518.38" y1="0" x2="686.62" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#1D1D1B" />
            </linearGradient>
            <linearGradient id={`${uid}-sweep`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`${uid}-clip`}>
              <path d={MARK.T} />
              <path d={MARK.F} />
              <path d={MARK.wedgeLeft} />
              <path d={MARK.wedgeRight} />
              {DIGITS.map((digit, i) => (
                <path key={digit.id} d={digit.d} transform={`translate(0 ${i * DIGIT_STEP})`} />
              ))}
            </clipPath>
          </defs>
          <path ref={set("markT")} d={MARK.T} fill={`url(#${uid}-blue)`} />
          <path ref={set("markF")} d={MARK.F} fill={`url(#${uid}-blue)`} />
          <path ref={set("wedgeL")} d={MARK.wedgeLeft} fill={`url(#${uid}-chrome-l)`} />
          <path ref={set("wedgeR")} d={MARK.wedgeRight} fill={`url(#${uid}-chrome-r)`} />
          <g ref={set("seam")}>
            <rect x="330" y="0" width="28" height="450" fill="#FFFFFF" opacity="0.22" className="entry__seam-glow" />
            <rect x="342.5" y="0" width="3" height="450" fill="#FFFFFF" />
          </g>
          {DIGITS.map((digit, i) => (
            <g key={digit.id} ref={set(`digit${i}`)}>
              <path d={digit.d} fill="#FFFFFF" />
              <path ref={set(`hot${i}`)} d={digit.d} fill="#FFFFFF" className="entry__hot" />
            </g>
          ))}
          <g clipPath={`url(#${uid}-clip)`}>
            <rect ref={set("flash")} x="316" y="-20" width="56" height="680" fill="#FFFFFF" className="entry__flash" />
            <rect ref={set("sweep")} x="0" y="-60" width="190" height="830" fill={`url(#${uid}-sweep)`} />
          </g>
          <circle ref={set("flashGlow")} cx="344" cy="56" r="90" fill="rgba(255,255,255,0.5)" className="entry__flash-glow" />
        </svg>
        <svg
          ref={set("word")}
          className="entry__word"
          viewBox={`${WORD_BOX.x} ${WORD_BOX.y} ${WORD_BOX.w} ${WORD_BOX.h}`}
          aria-hidden="true"
        >
          {["trinity", "force"].map((group) => (
            <g key={group} transform={`translate(${WORD_SHIFT[group].join(" ")})`} fill="#FFFFFF">
              {WORD_LETTERS.map((letter, i) =>
                letter.group === group ? (
                  <path key={letter.id} ref={set(`letter${i}`)} d={letter.d} opacity="0" />
                ) : null
              )}
            </g>
          ))}
        </svg>
      </div>

      <button ref={set("skip")} type="button" className="entry__skip" onClick={skip}>
        Skip intro <kbd>Esc</kbd>
      </button>
    </div>
  );
}

// first visit to the home page only; the footer's "Replay intro" plays it again
function Intro() {
  const [playing, setPlaying] = useState(shouldAutoplay);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const replay = () => {
      if (prefersReducedMotion()) return;
      window.scrollTo(0, 0);
      setRun((n) => n + 1);
      setPlaying(true);
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  const done = useCallback(() => setPlaying(false), []);

  if (!playing) return null;
  return <Sequence key={run} onDone={done} />;
}

export default Intro;
