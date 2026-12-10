import React from "react";
import "./ClassOf2026.css";
import Reveal from "./Reveal";
import { classOf2026 } from "../data/site";

// the pamphlet's Class of 2026 card: one column per graduate, school logo on
// top, then the school and what they are studying. Used on Home and Team.
function ClassOf2026() {
  return (
    <div className="class26">
      <p className="class26__eyebrow">Class of 2026</p>
      <ul className="class26__list">
        {classOf2026.map((grad, i) => (
          <Reveal as="li" key={grad.school} className="class26__grad" delay={i * 60}>
            <picture className="class26__logo">
              <source srcSet={grad.logo.replace(/\.png$/, ".webp")} type="image/webp" />
              <img src={grad.logo} alt="" loading="lazy" />
            </picture>
            <p className="class26__school">{grad.school}</p>
            <p className="class26__study">
              {grad.study}
              {grad.note && <span className="class26__note">{grad.note}</span>}
            </p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export default ClassOf2026;
