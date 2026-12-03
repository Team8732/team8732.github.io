import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const links = [
  { to: "/about", label: "About" },
  { to: "/team", label: "Team" },
  { to: "/robots", label: "Robots" },
  { to: "/media", label: "Media" },
  { to: "/resources", label: "Resources" },
  { to: "/sponsors", label: "Sponsors" },
];

function Navbar() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const header = headerRef.current;
    const toggle = toggleRef.current;
    const stops = () => [...header.querySelectorAll("a[href], button")];
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab") return;
      // the sheet covers the page, so Tab loops inside the header
      const list = stops();
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    header.querySelector(".navbar__menu a").focus();
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
      // closing hands focus back to the button that opened it
      if (header.contains(document.activeElement)) toggle.focus();
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} className={`navbar on-dark ${isOpen ? "is-open" : ""}`}>
      <div className="navbar__bar">
        <Link
          to="/"
          className="navbar__logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img
            src="/brand/2026/TF-landscape-color.svg"
            alt="Trinity Force 8732 home"
            width="1631"
            height="256"
          />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="visually-hidden">Menu</span>
          <span className="navbar__toggle-bar" aria-hidden="true" />
          <span className="navbar__toggle-bar" aria-hidden="true" />
        </button>

        <nav id="site-menu" className="navbar__menu" aria-label="Main">
          {links.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="navbar__link"
              style={{ "--i": i }}
            >
              <span className="navbar__index" aria-hidden="true">
                0{i + 1}
              </span>
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/join"
            className="navbar__link navbar__link--join"
            style={{ "--i": links.length }}
          >
            Join
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
