import React, { useId, useState } from "react";
import "./NotFound.css";
import { Button } from "../components/Button";
import { MARK } from "../components/tfLogoData";

const pieces = [
  { name: "T", d: MARK.T, fill: "blue" },
  { name: "F", d: MARK.F, fill: "blue" },
  { name: "wedge-left", d: MARK.wedgeLeft, fill: "chrome-l" },
  { name: "wedge-right", d: MARK.wedgeRight, fill: "chrome-r" },
];

// the mark has come apart; pressing it puts it back together
function NotFound() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [assembled, setAssembled] = useState(false);

  return (
    <main id="main" className="page not-found">
      <div className="container not-found__inner">
        <button
          type="button"
          className={`broken-mark ${assembled ? "is-assembled" : ""}`}
          aria-pressed={assembled}
          onClick={() => setAssembled((value) => !value)}
        >
          <span className="visually-hidden">Put the logo back together</span>
          <svg viewBox="-300 -220 1473.46 1148.68" aria-hidden="true">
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
            </defs>
            {pieces.map((piece) => (
              <g key={piece.name} className={`broken-mark__piece broken-mark__piece--${piece.name}`}>
                <path
                  className="broken-mark__drift"
                  fill={`url(#${uid}-${piece.fill})`}
                  d={piece.d}
                />
              </g>
            ))}
          </svg>
        </button>
        <p className="eyebrow eyebrow--accent">Error 404</p>
        <h1 className="title">This page came apart</h1>
        <p className="prose">
          We couldn't find that page. Press the logo to put it back together, or
          head home.
        </p>
        <div className="btn-row">
          <Button to="/">Back to home</Button>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
