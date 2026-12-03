import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";
import "./Robots.css";
import Footer from "../components/Footer";
import Masthead from "../components/Masthead";
import Reveal from "../components/Reveal";
import { resultLabel, seasons } from "../data/seasons";
import { webp } from "../lib/images";

// a transition year has no season page, so its card is not a link
function Card({ season, children }) {
  return season.transition ? (
    <div className="robot robot--still">{children}</div>
  ) : (
    <Link to={`/robots/${season.year}`} className="robot">
      {children}
    </Link>
  );
}

function Robots() {
  return (
    <main id="main" className="page">
      <Masthead label="Robots" title="Every season, one robot">
        A new game every January, a new robot six weeks later. Pick a season
        to see how it went.
      </Masthead>

      <section className="section media-top">
        <div className="container">
          <ul className="season-grid">
            {seasons.map((season, i) => (
              <Reveal as="li" key={season.year} delay={i * 60}>
                <Card season={season}>
                  <span className="robot__photo">
                    {season.thumb ? (
                      <img
                        {...webp(season.thumb)}
                        alt={season.alt}
                        width="720"
                        height="900"
                        loading="lazy"
                      />
                    ) : season.transition ? (
                      <span className="transition on-dark">
                        <img
                          className="transition__logo"
                          src="/brand/2026/TF-emblem-white.svg"
                          alt=""
                        />
                        <span className="transition__label">Transition year</span>
                        {season.transition.map((line) => (
                          <span key={line} className="transition__line">
                            {line}
                          </span>
                        ))}
                      </span>
                    ) : (
                      <span className="robot__missing">Photo coming</span>
                    )}
                  </span>
                  <span className="robot__body">
                    <span className="robot__year">{season.year}</span>
                    <span className="robot__game">{season.name || season.game}</span>
                    {season.name && <span className="robot__meta">{season.game}</span>}
                    {season.events.some((e) => e.result) && (
                      <span className="robot__meta">
                        {season.events
                          .filter((e) => e.result)
                          .map(resultLabel)
                          .join(", ")}
                      </span>
                    )}
                  </span>
                </Card>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Robots;
