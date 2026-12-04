import React, { useEffect, useId, useRef } from "react";
import "./TFLoader.css";
import { MARK } from "./tfLogoData";
import { watchInView } from "../lib/motion";

// the mark breathing, with a highlight sweeping across it
function TFLoader({ label = "Loading" }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = useRef(null);

  // no point animating a loader nobody can see
  useEffect(() => {
    const element = ref.current;
    return watchInView(element, (visible) => {
      element.classList.toggle("is-paused", !visible);
    });
  }, []);

  return (
    <div ref={ref} className="tf-loader" role="status" aria-label={label}>
      <svg viewBox="0 0 873.46 708.68" aria-hidden="true">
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
          <clipPath id={`${uid}-clip`}>
            <path d={MARK.T} />
            <path d={MARK.F} />
            <path d={MARK.wedgeLeft} />
            <path d={MARK.wedgeRight} />
          </clipPath>
        </defs>
        <g className="tf-loader__mark">
          <path fill={`url(#${uid}-blue)`} d={MARK.T} />
          <path fill={`url(#${uid}-blue)`} d={MARK.F} />
          <g className="tf-loader__wedges">
            <path fill={`url(#${uid}-chrome-l)`} d={MARK.wedgeLeft} />
            <path fill={`url(#${uid}-chrome-r)`} d={MARK.wedgeRight} />
          </g>
          <g clipPath={`url(#${uid}-clip)`}>
            <rect
              className="tf-loader__band"
              x="0"
              y="-60"
              width="60"
              height="830"
              fill="#FFFFFF"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

// what a page shows while its code is still on the way
export function PageLoader() {
  return (
    <div className="page-loader">
      <TFLoader label="Loading page" />
    </div>
  );
}

export default TFLoader;
