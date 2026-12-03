import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import "./Pages.css";
import "./Media.css";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox";
import Masthead from "../components/Masthead";
import { albums, albumBySlug } from "../data/media";
import { webp } from "../lib/images";

function Album() {
  const { slug } = useParams();
  const [open, setOpen] = useState(null);
  const album = albumBySlug(slug);
  if (!album) return <Navigate to="/media" replace />;

  const at = albums.indexOf(album);
  const next = albums[(at + 1) % albums.length];

  return (
    <main id="main" className="page" key={slug}>
      <Masthead label={`Media · ${album.year} ${album.kind}`} title={album.title}>
        {album.photos.length} {album.photos.length === 1 ? "photo" : "photos"}.
        Tap one to see it full size.
      </Masthead>

      <section className="section media-top">
        <div className="container">
          <Link to="/media" className="album-back eyebrow">
            ← All albums
          </Link>
          <ul className="album-photos">
            {album.photos.map((photo, i) => (
              <li key={photo.src}>
                <button
                  type="button"
                  className="collage__button"
                  onClick={() => setOpen(i)}
                >
                  <img
                    {...webp(photo.thumb)}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    loading={i < 6 ? "eager" : "lazy"}
                  />
                  <span className="visually-hidden">
                    Open photo {i + 1} of {album.photos.length}
                    {photo.alt ? `: ${photo.alt}` : `, ${album.title} ${album.year}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Link to={`/media/${next.slug}`} className="album-next">
            <span className="eyebrow">Next album</span>
            <span className="album-next__title">
              {next.year} {next.title} →
            </span>
          </Link>
        </div>
      </section>

      <Lightbox
        photos={album.photos}
        index={open}
        onChange={setOpen}
        onClose={() => setOpen(null)}
        label={`${album.title} photos`}
      />

      <Footer />
    </main>
  );
}

export default Album;
