import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Pages.css";
import "./Media.css";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox";
import Masthead from "../components/Masthead";
import Reveal from "../components/Reveal";
import { MEDIA_URL, press } from "../data/site";
import { albums, collage, coverOf } from "../data/media";
import { webp } from "../lib/images";

// albums grouped under their year, newest year first
const years = [...new Set(albums.map((album) => album.year))]
  .sort((a, b) => b - a)
  .map((year) => ({ year, albums: albums.filter((a) => a.year === year) }));

function Media() {
  const [open, setOpen] = useState(null);

  return (
    <main id="main" className="page">
      <Masthead label="Media" title="Photos & video">
        A few favorites first, then every album by season.
      </Masthead>

      <section className="pile">
        <ul className="pile__photos container">
          {collage.map((photo, i) => (
            <li
              key={photo.src}
              className="pile__item"
              style={{ "--x": photo.x, "--y": photo.y, "--w": photo.w, "--r": photo.r, "--z": i }}
            >
              <button
                type="button"
                className="pile__button"
                onClick={() => setOpen(i)}
              >
                <img {...webp(photo.thumb)} alt="" loading={i < 6 ? "eager" : "lazy"} />
                <span className="visually-hidden">
                  Open photo: {photo.alt || `${photo.from}`}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="title page-heading">Albums</h2>
          {years.map((group) => (
            <div key={group.year} className="album-year">
              <h3 className="album-year__title">{group.year}</h3>
              <ul className="album-grid">
                {group.albums.map((album, i) => (
                  <Reveal as="li" key={album.slug} delay={i * 60}>
                    <Link to={`/media/${album.slug}`} className="album-card">
                      <span className="album-card__cover">
                        <img {...webp(coverOf(album).thumb)} alt="" loading="lazy" />
                      </span>
                      <span className="album-card__body">
                        <span className="album-card__title">{album.title}</span>
                        <span className="album-card__meta">
                          {album.kind} · {album.photos.length}{" "}
                          {album.photos.length === 1 ? "photo" : "photos"}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
          <p className="media-archive prose">
            More from every season lives in our{" "}
            <a href={MEDIA_URL} target="_blank" rel="noopener noreferrer">
              SmugMug archive ↗
            </a>
          </p>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container">
          <h2 className="title page-heading">Publicity</h2>
          <div className="resource-group publicity">
            <ul>
              {press.map((story) => (
                <li key={story.href}>
                  <a href={story.href} target="_blank" rel="noopener noreferrer">
                    {story.label}
                  </a>
                  <span className="resource-note">{story.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Lightbox
        photos={collage}
        index={open}
        onChange={setOpen}
        onClose={() => setOpen(null)}
        label="Photo viewer"
      />

      <Footer />
    </main>
  );
}

export default Media;
