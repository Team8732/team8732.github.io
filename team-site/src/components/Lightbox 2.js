import React, { useEffect, useRef } from "react";
import "./Lightbox.css";
import { responsive } from "../lib/images";

// full-size photo viewer on a native <dialog>: it traps focus and closes on Esc by itself
function Lightbox({ photos, index, onChange, onClose, label }) {
  const ref = useRef(null);
  const open = index !== null;
  const photo = open ? photos[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const step = (by) => onChange((index + by + photos.length) % photos.length);
    const onKey = (event) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, photos.length, onChange]);

  // preload the neighbours so stepping through feels instant
  useEffect(() => {
    if (!open) return;
    [1, -1].forEach((by) => {
      const next = photos[(index + by + photos.length) % photos.length];
      new Image().src = next.src;
    });
  }, [open, index, photos]);

  const step = (by) => onChange((index + by + photos.length) % photos.length);

  return (
    <dialog
      ref={ref}
      className="lightbox on-dark"
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        // a click on the backdrop, not the photo or a button, closes it
        if (event.target === ref.current) onClose();
      }}
    >
      {photo && (
        <>
          <img
            key={photo.src}
            className="lightbox__photo"
            {...responsive(photo.src, photo.width, "100vw")}
            alt={photo.alt || ""}
            width={photo.width}
            height={photo.height}
          />
          <p className="lightbox__count eyebrow">
            {index + 1} / {photos.length}
          </p>
          <button
            type="button"
            className="lightbox__button lightbox__close"
            onClick={onClose}
          >
            <span className="visually-hidden">Close</span>
            <span aria-hidden="true">✕</span>
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox__button lightbox__prev"
                onClick={() => step(-1)}
              >
                <span className="visually-hidden">Previous photo</span>
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="lightbox__button lightbox__next"
                onClick={() => step(1)}
              >
                <span className="visually-hidden">Next photo</span>
                <span aria-hidden="true">→</span>
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}

export default Lightbox;
