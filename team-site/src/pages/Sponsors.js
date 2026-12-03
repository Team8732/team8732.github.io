import React from "react";
import "./Pages.css";
import "./Sponsors.css";
import { Button } from "../components/Button";
import Footer from "../components/Footer";
import Masthead from "../components/Masthead";
import Reveal from "../components/Reveal";
import { FORM_URL, GIVE_URL, sponsorTiers } from "../data/site";

// the tiers page from Shreya's site, with the same bones: a strip of tier names,
// Diamond sponsors as features, then one logo row per level, biggest logos first
function Sponsors() {
  const [diamond, ...rest] = sponsorTiers;
  const rows = rest.filter((tier) => tier.sponsors.length > 0);
  const open = rest.filter((tier) => tier.sponsors.length === 0);
  const sizes = ["large", "medium", "small"];

  return (
    <main id="main" className="page">
      <Masthead label="Sponsors" title="Why support us?">
        Trinity Force is a community robotics team competing in the FIRST
        Robotics Competition. Your support funds hands-on STEM learning, from
        programming and circuits to marketing and writing, and builds a
        foundation of confidence for underrepresented students. Every
        contribution goes directly to resources that help students excel.
      </Masthead>

      <section className="section media-top">
        <div className="container">
          <div className="btn-row sponsors__cta">
            <Button href={FORM_URL}>Become a sponsor</Button>
            <Button href={GIVE_URL} variant="outline">
              Give any amount
            </Button>
          </div>

          <ol className="tier-strip">
            {sponsorTiers.map((tier) => (
              <li key={tier.name}>
                <a href={`#tier-${tier.name.toLowerCase()}`}>
                  <span className="tier-strip__name">{tier.name}</span>
                  <span className="eyebrow">{tier.range}</span>
                </a>
              </li>
            ))}
          </ol>

          <section
            id={`tier-${diamond.name.toLowerCase()}`}
            className="tier tier--diamond"
          >
            <h2 className="tier__title">
              {diamond.name} <span className="eyebrow">{diamond.range}</span>
            </h2>
            {diamond.sponsors.map((sponsor, i) => (
              <Reveal
                key={sponsor.name}
                className={`diamond ${i % 2 ? "diamond--flip" : ""}`}
              >
                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="diamond__logo"
                  aria-label={sponsor.name}
                >
                  <img src={sponsor.logo} alt="" loading="lazy" />
                </a>
                <div>
                  <h3 className="subtitle">{sponsor.name}</h3>
                  <p className="prose">{sponsor.description}</p>
                </div>
              </Reveal>
            ))}
            <ul className="tier__benefits">
              {diamond.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>

          {rows.map((tier, i) => (
            <Reveal
              as="section"
              key={tier.name}
              id={`tier-${tier.name.toLowerCase()}`}
              className={`tier tier--${sizes[i] || "small"}`}
            >
              <h2 className="tier__title">
                {tier.name} <span className="eyebrow">{tier.range}</span>
              </h2>
              <ul className="logo-row">
                {tier.sponsors.map((sponsor) => (
                  <li key={sponsor.name}>
                    <a
                      href={sponsor.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sponsor-tile"
                      aria-label={sponsor.name}
                    >
                      <img src={sponsor.logo} alt="" loading="lazy" />
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="tier__benefits">
                {tier.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Reveal>
          ))}

          <div className="tier-duo">
            {open.map((tier) => (
              <Reveal
                as="section"
                key={tier.name}
                id={`tier-${tier.name.toLowerCase()}`}
                className="tier tier--open"
              >
                <h2 className="tier__title">
                  {tier.name} <span className="eyebrow">{tier.range}</span>
                </h2>
                <p className="tier__open eyebrow">Open for sponsors</p>
                <ul className="tier__benefits">
                  {tier.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <p className="eyebrow sponsors__fine">
            Each level includes everything below it. STEMCYCLES is a 501(c)(3)
            nonprofit; donations may be tax-deductible to the extent allowed by
            law.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Sponsors;
