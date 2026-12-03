import React, { useState } from "react";
import "./TeamCard.css";

// Shreya's flip card from the first site: tap a card to see the note on the back
function TeamCard({ image, name, title, note }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`team-card ${flipped ? "flipped" : ""}`}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <span className="card-inner">
        <span className="card-front" aria-hidden={flipped}>
          <img src={image} alt="" className="profile-pic" loading="lazy" />
          <span className="card-name">{name}</span>
          <span className="card-title">{title}</span>
          <span className="card-hint" aria-hidden="true">
            Tap to flip
          </span>
        </span>
        <span className="card-back" aria-hidden={!flipped}>
          <span className="card-note">{note}</span>
        </span>
      </span>
    </button>
  );
}

export default TeamCard;
