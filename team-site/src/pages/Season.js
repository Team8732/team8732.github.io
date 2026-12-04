import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import "./Pages.css";
import "./Robots.css";
import { Button } from "../components/Button";
import Footer from "../components/Footer";
import { seasonByYear, seasons } from "../data/seasons";
import { responsive } from "../lib/images";

const isWin = (result) => /Winner|Champions/.test(result);

// one pennant per event win or award, like the banners hung in a team's shop
function pennants(season) {
  return season.events
    .filter((event) => event.result)
    .flatMap((event) =>
      event.result.split(" · ").map((result) => ({
        key: `${event.name} ${result}`,
        head: event.note === "Offseason" ? "Offseason champion" : isWin(result) ? "Winner" : result,
        foot: `${season.year} ${event.name.split(" · ")[0]}`,
      }))
    );
}

// one player and a tab per video, like team254.com: the poster waits for a
// click, then the video plays right here on the page
function Videos({ videos }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = videos[active];

  return (
    <div className="videos">
      <div className="videos__tabs" role="tablist" aria-label="Videos">
        {videos.map((v, i) => (
          <button
            key={v.youtube}
            type="button"
            role="tab"
            aria-selected={i === active}
            className="videos__tab"
            onClick={() => {
              setActive(i);
              setPlaying(false);
            }}
          >
            {v.title}
          </button>
        ))}
      </div>
      <div className="videos__frame" role="tabpanel">
        {playing ? (
          <iframe
            key={video.youtube}
            src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="videos__poster" onClick={() => setPlaying(true)}>
            <img
              src={`https://i.ytimg.com/vi/${video.youtube}/hqdefault.jpg`}
              alt=""
              loading="lazy"
            />
            <span className="videos__play" aria-hidden="true" />
            <span className="visually-hidden">Play video: {video.title}</span>
          </button>
        )}
      </div>
    </div>
  );
}

// one season: the robot, how it did, and what the game was
function Season() {
  const { year } = useParams();
  const season = seasonByYear(year);
  if (!season || season.transition) return <Navigate to="/robots" replace />;

  const pages = seasons.filter((s) => !s.transition);
  const at = pages.indexOf(season);
  const newer = pages[at - 1];
  const older = pages[at + 1];
  const banners = pennants(season);

  const parts = [
    season.specs && { id: "robot", label: "The robot" },
    { id: "results", label: "Results & awards" },
    season.videos && { id: "videos", label: "Videos" },
    { id: "game", label: "The game" },
  ].filter(Boolean);

  return (
    <main id="main" className="page" key={year}>
      <header className="season-head">
        <div className="container season-head__grid">
          <div>
            <p className="season-line">
              <span>{season.year}</span> {season.game}
            </p>
            <h1 className="season-title">
              {season.name || `${season.year} robot`}
            </h1>
            <p className="season-lede">{season.summary}</p>
            <div className="btn-row">
              <Button
                href={`https://www.thebluealliance.com/team/8732/${season.year}`}
                variant="small"
              >
                On The Blue Alliance
              </Button>
            </div>
          </div>
          <figure
            className={`season-photo ${season.photo ? "" : "season-photo--empty"}`}
          >
            {season.photo ? (
              <img
                {...responsive(season.photo, season.photoSize[0], "(max-width: 860px) 100vw, 480px")}
                alt={season.alt}
                width={season.photoSize[0]}
                height={season.photoSize[1]}
              />
            ) : (
              <span>Photo coming</span>
            )}
          </figure>
        </div>
      </header>

      <nav className="season-tabs" aria-label="On this page">
        <div className="container">
          {parts.map((part) => (
            <a key={part.id} href={`#${part.id}`}>
              {part.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="container season-body">
        {season.specs && (
          <section id="robot" className="season-part">
            <h2 className="season-h">Specifications</h2>
            <ol className="specs">
              {season.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ol>
            {season.renders && (
              <ul className="renders">
                {season.renders.map((render) => (
                  <li key={render.src}>
                    <figure>
                      <img src={render.src} alt={render.alt} loading="lazy" />
                      <figcaption>{render.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
            {season.photos && (
              <ul className="renders renders--photos">
                {season.photos.map((shot) => (
                  <li key={shot.src}>
                    <figure>
                      <img
                        {...responsive(shot.src, shot.width, "(max-width: 860px) 100vw, 1100px")}
                        alt={shot.alt}
                        loading="lazy"
                      />
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        <section id="results" className="season-part">
          <h2 className="season-h">Results &amp; awards</h2>
          <div className="results-wrap">
            <ul className="results">
              {season.events.map((event) => (
                <li key={event.name}>
                  <p className="results__event">
                    {event.href ? (
                      <a href={event.href} target="_blank" rel="noopener noreferrer">
                        {event.name}
                      </a>
                    ) : (
                      event.name
                    )}
                    {event.note && <span className="results__note">{event.note}</span>}
                  </p>
                  <div>
                    {event.result && (
                      <p className="results__win">
                        {event.note === "Offseason"
                          ? `Offseason ${event.result.toLowerCase()}`
                          : event.result.replace(/ · /g, ", ")}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {banners.length > 0 && (
              <ul className="pennants" aria-label="Banners">
                {banners.map((banner) => (
                  <li key={banner.key} className="pennant">
                    <span className="pennant__head">{banner.head}</span>
                    <span className="pennant__foot">{banner.foot}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {season.videos && (
          <section id="videos" className="season-part">
            <h2 className="season-h">Videos</h2>
            <Videos key={season.year} videos={season.videos} />
          </section>
        )}

        <section id="game" className="season-part">
          <h2 className="season-h">The game</h2>
          <div className="game">
            {season.gameLogo ? (
              <img
                className="game__logo"
                src={season.gameLogo}
                alt={`${season.game} game logo`}
                loading="lazy"
              />
            ) : (
              <p className="game__name">{season.game}</p>
            )}
            <div className="prose">
              <p>{season.gameText}</p>
              <Button href={season.gameHref} variant="text">
                {season.year} FIRST Robotics Competition season
              </Button>
            </div>
          </div>
        </section>
      </div>

      <nav className="container season-nav" aria-label="Other seasons">
        {older ? (
          <Link to={`/robots/${older.year}`}>
            ← {older.year} {older.game}
          </Link>
        ) : (
          <span />
        )}
        <Link to="/robots">All robots</Link>
        {newer ? (
          <Link to={`/robots/${newer.year}`}>
            {newer.year} {newer.game} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <Footer />
    </main>
  );
}

export default Season;
