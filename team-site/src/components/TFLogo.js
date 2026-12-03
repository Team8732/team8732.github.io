import React, { useId, useLayoutEffect, useRef, useState } from "react";
import "./TFLogo.css";
import { MARK, DIGITS, LETTERS } from "./tfLogoData";

// the stem digits are too small to read below this, so the emblem drops to the mark
const MIN_EMBLEM_HEIGHT = 160;

const VIEW_BOX = {
  mark: "0 0 873.46 708.68",
  emblem: "0 0 873.46 708.68",
  landscape: "0 0 1100.98 373.92",
};

const LABELS = {
  mark: "Trinity Force",
  emblem: "Trinity Force, FRC Team 8732",
  landscape: "Trinity Force 8732",
};

const SOLID = { white: "#FFFFFF", black: "#000000" };

// the final emblem tightens the digit spacing by this much per digit
const DIGIT_STEP = -22;

const WORDMARK_GROUPS = ["trinity", "force", "number"];

function TFLogo({
  variant = "emblem",
  tone = "color",
  label,
  glint = false,
  // keep the digits even when the emblem is small (the nav icon asks for them)
  keepDigits = false,
  className = "",
  ...rest
}) {
  // gradient ids have to be unique per instance or logos on the same page collide
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = useRef(null);
  const [tooSmall, setTooSmall] = useState(false);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (variant !== "emblem" || keepDigits || !svg) return;

    const measure = () => {
      const { height } = svg.getBoundingClientRect();
      // 0 means it isn't laid out (display: none), so there's nothing to judge
      if (height > 0) setTooSmall(height < MIN_EMBLEM_HEIGHT);
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(svg);
    return () => observer.disconnect();
  }, [variant, keepDigits]);

  // emblem and mark share a viewBox, so dropping the digits never shifts layout
  const shown = variant === "emblem" && tooSmall ? "mark" : variant;
  const solid = SOLID[tone];

  const blue = solid || `url(#${uid}-blue)`;
  const chromeLeft = solid || `url(#${uid}-chrome-l)`;
  const chromeRight = solid || `url(#${uid}-chrome-r)`;
  const ink = solid || "#FFFFFF";

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={VIEW_BOX[shown]}
      role="img"
      aria-label={label || LABELS[variant]}
      className={`tf-logo tf-logo--${shown} tf-logo--${tone} ${className}`.trim()}
      {...rest}
    >
      {!solid && (
        <defs>
          <linearGradient
            id={`${uid}-blue`}
            x1="0"
            y1="0"
            x2="0"
            y2="708.68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#10CAF9" />
            <stop offset="1" stopColor="#003FE7" />
          </linearGradient>
          <linearGradient
            id={`${uid}-chrome-l`}
            x1="78.83"
            y1="0"
            x2="178.77"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#1D1D1B" />
          </linearGradient>
          <linearGradient
            id={`${uid}-chrome-r`}
            x1="518.38"
            y1="0"
            x2="686.62"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#1D1D1B" />
          </linearGradient>
          {glint && (
            <clipPath id={`${uid}-wedges`}>
              <path d={MARK.wedgeLeft} />
              <path d={MARK.wedgeRight} />
            </clipPath>
          )}
        </defs>
      )}

      <g
        className="tf-logo__mark"
        transform={
          shown === "landscape" ? "translate(0 19.58) scale(0.5)" : undefined
        }
      >
        <path className="tf-logo__mark-T" fill={blue} d={MARK.T} />
        <path className="tf-logo__mark-F" fill={blue} d={MARK.F} />
        <path
          className="tf-logo__wedge-left"
          fill={chromeLeft}
          d={MARK.wedgeLeft}
        />
        <path
          className="tf-logo__wedge-right"
          fill={chromeRight}
          d={MARK.wedgeRight}
        />
        {/* a highlight that only ever shows through the two chrome wedges */}
        {glint && !solid && (
          <g clipPath={`url(#${uid}-wedges)`}>
            <rect
              className="tf-logo__glint"
              x="0"
              y="-60"
              width="150"
              height="830"
              fill="#FFFFFF"
            />
          </g>
        )}
      </g>

      {shown === "emblem" && (
        <g className="tf-logo__digits" fill={ink}>
          {DIGITS.map((digit, i) => (
            <path
              key={digit.id}
              className={`tf-logo__${digit.id}`}
              transform={`translate(0 ${i * DIGIT_STEP})`}
              d={digit.d}
            />
          ))}
        </g>
      )}

      {shown === "landscape" && (
        <g className="tf-logo__wordmark" fill={ink}>
          {WORDMARK_GROUPS.map((group) => (
            <g key={group} className={`tf-logo__${group}`}>
              {LETTERS.filter((letter) => letter.group === group).map(
                (letter) => (
                  <path key={letter.id} d={letter.d} />
                )
              )}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export default TFLogo;
