import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import "./Team.css";
import { Button } from "../components/Button";
import Footer from "../components/Footer";
import { REPLAY_EVENT } from "../components/Intro";
import Reveal from "../components/Reveal";
import { classOf2026, heroSlides, keySponsors, orgs } from "../data/site";
import { seasons } from "../data/seasons";
import { responsive, webp } from "../lib/images";
import { useReducedMotion, watchInView } from "../lib/motion";

const SLIDE_MS = 30000;

const [current] = seasons;
// the two most accomplished seasons so far, flagged in the season data
const notable = seasons.filter((season) => season.notable);

const resultsOf = (season) =>
  season.events
    .filter((event) => event.result)
    .map((event) => event.result)
    .join(", ")
    .replace(/ · /g, ", ");

// the big team photos, one at a time: a plain cross-fade, nothing moves
function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => watchInView(ref.current, setVisible), []);

  useEffect(() => {
    const update = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const running = !reduced && visible && !tabHidden && !paused && !engaged;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      SLIDE_MS
    );
    return () => window.clearTimeout(timer);
  }, [running, index]);

  const slide = heroSlides[index];

  return (
    <section
      ref={ref}
      className="hero on-dark"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      <div className="hero__photos">
        {heroSlides.map((s, i) => (
          <img
            key={s.src}
            {...responsive(s.src, s.width, "100vw", [960, 1600])}
            alt={i === index ? s.alt : ""}
            aria-hidden={i !== index}
            className={i === index ? "is-active" : ""}
            style={{ objectPosition: s.focus }}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">
            Trinity Force
            <span>FRC Team 8732</span>
          </h1>
          <p className="hero__lede">
            An all-girls FIRST Robotics Competition team from Anna, Texas,
            where young women design, build and program the robot themselves.
          </p>
          <div className="btn-row">
            <Button to="/about">About the team</Button>
            <Button to="/robots" variant="outline">
              Our robots
            </Button>
          </div>
        </div>

        <div className="hero__aside">
          <Link to={slide.to} className="hero__tag" aria-live="polite">
            {slide.tag}
          </Link>
          <div className="hero__controls">
            {!reduced && (
              <button
                type="button"
                className="hero__replay"
                aria-label="Replay the intro"
                title="Replay the intro"
                onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    d="M4 4v6h6M4.6 15a8 8 0 1 0 1.2-8.2L4 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M10.5 9.2v6l5-3z" fill="currentColor" />
                </svg>
              </button>
            )}
            {!reduced && (
              <button
                type="button"
                className="hero__replay"
                aria-label={paused ? "Play the photo slideshow" : "Pause the photo slideshow"}
                title={paused ? "Play the slideshow" : "Pause the slideshow"}
                onClick={() => setPaused((p) => !p)}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  {paused ? (
                    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                  ) : (
                    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                  )}
                </svg>
              </button>
            )}
          <div className="hero__dots">
            {heroSlides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className="hero__dot"
                aria-label={`Show photo: ${s.tag}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <main id="main" className="page home">
      <Hero />

      <section className="section section--panel this-season">
        <p className="this-season__year" aria-hidden="true">
          {current.year}
        </p>
        <div className="container">
          <Reveal className="home-head">
            <div>
              <p className="home-kicker">This season</p>
              <h2 className="title">The robot</h2>
            </div>
            <p className="prose">
              Every January FIRST reveals a new game. Six weeks later the robot
              has to work.
            </p>
          </Reveal>

          <Reveal>
            <Link to={`/robots/${current.year}`} className="lineup">
              <span className="lineup__robot lineup__robot--cad">
                <span className="lineup__photo">
                  <img
                    src="/images/robots/2026-turret.webp"
                    alt="CAD view of the 2026 robot with two turreted shooters side by side"
                    loading="lazy"
                  />
                </span>
                <span className="lineup__name">{current.name} v1</span>
                <span className="lineup__note">
                  The double turret we ran at San Antonio, shown in CAD
                </span>
              </span>
              <span className="lineup__robot">
                <span className="lineup__photo">
                  <img
                    {...responsive(current.photo, 1800, "(max-width: 760px) 100vw, 45vw")}
                    alt={current.alt}
                    width="1800"
                    height="1200"
                    loading="lazy"
                  />
                </span>
                <span className="lineup__name">{current.name} v2</span>
                <span className="lineup__note">
                  Rebuilt as a dumper between San Antonio and Amarillo
                </span>
              </span>
              <span className="lineup__body">
                <span className="lineup__team">FRC Team 8732</span>
                <span className="lineup__game">
                  {current.year} {current.game}
                </span>
                <span className="lineup__more">
                  See the {current.year} season
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="title home-title">Notable robots</h2>
          <ul className="notable">
            {notable.map((season, i) => (
              <Reveal as="li" key={season.year} delay={i * 60}>
                <Link to={`/robots/${season.year}`} className="notable__card">
                  <span className="notable__photo">
                    <img
                      {...webp(season.thumb)}
                      alt={season.alt}
                      width="720"
                      height="900"
                      loading="lazy"
                    />
                  </span>
                  <span className="notable__body">
                    <span className="notable__year">{season.year}</span>
                    <span className="notable__game">
                      {season.name ? `${season.name}, ${season.game}` : season.game}
                    </span>
                    <span className="notable__results">{resultsOf(season)}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Button to="/robots" variant="text">
            All {seasons.length} robots
          </Button>
        </div>
      </section>

      <section className="section home-grads">
        <div className="container">
          <div className="grads-head">
            <h2 className="title">Class of 2026</h2>
            <p className="prose">
              Four of last season's student leaders graduated in 2026. This is
              where they went.
            </p>
          </div>
          <ul className="grads">
            {classOf2026.map((grad) => (
              <li key={grad.role}>
                <p className="grads__role">{grad.role}</p>
                <p className="grads__school">{grad.school}</p>
                <p className="grads__study">
                  {grad.study}
                  {grad.note && <span className="grads__note">{grad.note}</span>}
                </p>
              </li>
            ))}
          </ul>
          <Button to="/team" variant="text">
            The team
          </Button>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container orgs">
          {orgs.map((org, i) => (
            <Reveal as="article" key={org.name} className="org" delay={i * 60}>
              <a
                href={org.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`org__logo ${org.dark ? "org__logo--dark" : ""}`}
                aria-label={org.name}
              >
                <img src={org.logo} alt="" loading="lazy" />
              </a>
              <div>
                <h2 className="org__name">{org.name}</h2>
                <p className="prose">{org.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="home-head home-head--tight">
            <h2 className="title">Grateful to our sponsors</h2>
            <p className="prose">
              Organizations and families make each season possible.
            </p>
          </Reveal>
          <ul className="sponsor-row">
            {keySponsors.map((sponsor, i) => (
              <Reveal as="li" key={sponsor.name} delay={i * 60}>
                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sponsor-tile"
                  aria-label={sponsor.name}
                >
                  <img src={sponsor.logo} alt="" loading="lazy" />
                </a>
              </Reveal>
            ))}
            <li>
              <Link to="/sponsors" className="sponsor-tile sponsor-tile--more">
                And more →
              </Link>
            </li>
          </ul>
          <div className="btn-row">
            <Button to="/sponsors" variant="outline">
              Sponsor Team 8732
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;
