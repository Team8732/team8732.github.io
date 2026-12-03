import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaGithub, FaInstagram, FaRobot, FaXTwitter } from "react-icons/fa6";
import "./Footer.css";
import TFLogo from "./TFLogo";
import { GIVE_URL, socials } from "../data/site";

// the same little icons the original site had beside its links
const ICONS = {
  Email: FaEnvelope,
  Instagram: FaInstagram,
  X: FaXTwitter,
  GitHub: FaGithub,
  "The Blue Alliance": FaRobot,
};

function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <TFLogo variant="emblem" keepDigits className="footer__emblem" />
          </Link>
          <p className="eyebrow">
            An all-girls FRC team in Anna, Texas · A program of STEMCYCLES, a
            501(c)(3) nonprofit
          </p>
        </div>

        <nav className="footer__col" aria-label="Site">
          <h2 className="eyebrow eyebrow--accent">Site</h2>
          <Link to="/about">About</Link>
          <Link to="/team">Team</Link>
          <Link to="/robots">Robots</Link>
          <Link to="/media">Media</Link>
          <Link to="/resources">Resources</Link>
        </nav>

        <nav className="footer__col" aria-label="Get involved">
          <h2 className="eyebrow eyebrow--accent">Get involved</h2>
          <Link to="/join">Join the team</Link>
          <Link to="/sponsors">Sponsor us</Link>
          <a href={GIVE_URL} target="_blank" rel="noopener noreferrer">
            Give ↗
          </a>
        </nav>

        <nav className="footer__col" aria-label="Connect">
          <h2 className="eyebrow eyebrow--accent">Connect</h2>
          {socials.map((social) => {
            const Icon = ICONS[social.label];
            return (
              <a
                key={social.label}
                href={social.href}
                className="footer__social"
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                {Icon && <Icon aria-hidden="true" />}
                {social.label}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="container footer__base">
        <p className="eyebrow">
          © {new Date().getFullYear()} Trinity Force · FRC Team 8732
        </p>
        <a
          href="https://www.firstinspires.org/programs/frc/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/images/first-logo.png"
            alt="FIRST"
            className="footer__first"
            loading="lazy"
          />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
