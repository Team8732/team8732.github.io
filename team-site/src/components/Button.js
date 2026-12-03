import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";

const STYLES = ["primary", "outline", "text", "small"];

// pass `to` for a page on this site, `href` for anywhere else
export const Button = ({ children, to, href, variant }) => {
  const style = STYLES.includes(variant) ? variant : STYLES[0];
  const className = `btn btn--${style}`;
  const content = (
    <>
      <span>{children}</span>
      <span className="btn__arrow" aria-hidden="true">
        {href ? "↗" : "→"}
      </span>
    </>
  );

  return href ? (
    <a
      href={href}
      className={className}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    <Link to={to} className={className}>
      {content}
    </Link>
  );
};
