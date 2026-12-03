import React from "react";
import "./Masthead.css";

// the opening of every inner page: a section label, the title on a blue rule, one paragraph
function Masthead({ label, title, children }) {
  return (
    <header className="masthead">
      <div className="container">
        <p className="eyebrow eyebrow--accent">{label}</p>
        <h1 className="masthead__title">{title}</h1>
        {children && <p className="lede masthead__lede">{children}</p>}
      </div>
    </header>
  );
}

export default Masthead;
