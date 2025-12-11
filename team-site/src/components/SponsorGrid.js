import React from "react";
import "./SponsorGrid.css";

const tiers = [
  {
    name: "Diamond",
    range: "$10,000+",
    sponsors: [
      {
        name: "STEMCYCLES",
        logo: "/images/sponsors/stemcycles.png",
        url: "https://stemcycles.com/",
        description:
          "STEMCYCLES is the nonprofit organization that created Trinity Force as its first educative initiative to get more underrepresented students involved in STEM. Their support has allowed us to build a family that will go on to found a new wave of STEM leaders!",
      },
      {
        name: "Transocean",
        logo: "/images/sponsors/transocean.png",
        url: "https://www.deepwater.com/",
        description:
          "Transocean is one of the world’s leading offshore drilling contractors and has been a vital partner in supporting our mission. Their sponsorship helps cover essential costs ensuring students can fully participate in the program without financial barriers. Just as importantly, Transocean’s commitment to investing in STEM aligns with our mission of preparing underrepresented students for impactful futures in engineering and technology.",
      },
    ],
  },
  {
    name: "Platinum",
    range: "$5,000 - $9,999",
    sponsors: [
      {
        name: "Limelight",
        logo: "/images/sponsors/limelight.png",
        url: "https://limelightvision.io/",
      },
    ],
  },
  {
    name: "Gold",
    range: "$2,500 - $4,999",
    sponsors: [
      {
        name: "Boeing",
        logo: "/images/sponsors/boeing.png",
        url: "https://www.boeing.com/",
      },
      {
        name: "FIRST in Texas",
        logo: "/images/sponsors/firstintexas.png",
        url: "https://firstintexas.org/home",
      },
      // {
      //   name: "WCP",
      //   logo: "/images/sponsors/wcp.png",
      //   url: "https://wcproducts.com/",
      // },
    ],
  },
  {
    name: "Silver",
    range: "$1,000 - $2,499",
    sponsors: [
      {
        name: "Emerson",
        logo: "/images/sponsors/emerson.png",
        url: "https://www.emerson.com/en-us",
      },
      {
        name: "Optimum",
        logo: "/images/sponsors/optimum.png",
        url: "https://www.optimum.com/cf/",
      },
      {
        name: "BAE Systems",
        logo: "/images/sponsors/bae.png",
        url: "https://www.baesystems.com/en",
      },
    ],
  },
  { name: "Bronze", range: "$500 - $999", sponsors: [] },
  { name: "Iron", range: "$100 - $499", sponsors: [] },
];

export default function SponsorGrid() {
  return (
    <div className="sponsor-wrapper">
      <section className="sponsor-intro">
        <h2>Why Support Us?</h2>
        <p>
          Trinity Force is a community robotics team competing in the FIRST
          Robotics Competition. Your support funds hands-on STEM learning—from
          programming and circuits to marketing, cinematography, and writing—
          and builds a foundation of confidence for underrepresented students.
          Every contribution goes directly to resources that help students
          excel.
        </p>
        <a
          className="sponsor-cta"
          href="https://forms.gle/N9xeWS7eBrRYzWuo9"
          target="_blank"
          rel="noopener noreferrer"
        >
          Become a Sponsor
        </a>
      </section>

      <section className="sponsor-tiers">
        <header className="sponsor-tier-header">
          <div className="tier-heading">Diamond</div>
          <div className="tier-heading">Platinum</div>
          <div className="tier-heading">Gold</div>
          <div className="tier-heading">Silver</div>
          <div className="tier-heading">Bronze</div>
          <div className="tier-heading">Iron</div>
        </header>

        <div className="sponsor-diamond">
          <h3 className="tier-title">
            Diamond <span>{tiers[0].range}</span>
          </h3>
          {tiers[0].sponsors.map((sponsor, index) => (
            <div
              key={sponsor.name}
              className={`diamond-item ${index % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="diamond-logo">
                {sponsor.logo ? (
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sponsor.name}
                  >
                    <img src={sponsor.logo} alt={sponsor.name} />
                  </a>
                ) : (
                  <div className="logo-placeholder">{sponsor.name}</div>
                )}
              </div>
              <div className="diamond-text">
                <h3>{sponsor.name}</h3>
                <p>{sponsor.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="sponsor-grid-row platinum">
          <h3 className="tier-title">
            Platinum <span>{tiers[1].range}</span>
          </h3>
          <div className="logo-row">
            {tiers[1].sponsors.map((sponsor) => (
              <div key={sponsor.name} className="logo-card large">
                {sponsor.logo ? (
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sponsor.name}
                  >
                    <img src={sponsor.logo} alt={sponsor.name} />
                  </a>
                ) : (
                  <div className="logo-placeholder">{sponsor.name}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="sponsor-grid-row gold">
          <h3 className="tier-title">
            Gold <span>{tiers[2].range}</span>
          </h3>
          <div className="logo-row">
            {tiers[2].sponsors.map((sponsor) => (
              <div key={sponsor.name} className="logo-card medium">
                {sponsor.logo ? (
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sponsor.name}
                  >
                    <img src={sponsor.logo} alt={sponsor.name} />
                  </a>
                ) : (
                  <div className="logo-placeholder">{sponsor.name}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="sponsor-grid-row silver">
          <h3 className="tier-title">
            Silver <span>{tiers[3].range}</span>
          </h3>
          <div className="logo-row">
            {tiers[3].sponsors.map((sponsor) => (
              <div key={sponsor.name} className="logo-card small">
                {sponsor.logo ? (
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sponsor.name}
                  >
                    <img src={sponsor.logo} alt={sponsor.name} />
                  </a>
                ) : (
                  <div className="logo-placeholder">{sponsor.name}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="sponsor-duo">
          <div className="sponsor-grid-row bronze">
            <h3 className="tier-title">
              Bronze <span>{tiers[4].range}</span>
            </h3>
            <div className="logo-row empty">Open for sponsors</div>
          </div>

          <div className="sponsor-grid-row iron">
            <h3 className="tier-title">
              Iron <span>{tiers[5].range}</span>
            </h3>
            <div className="logo-row empty">Open for sponsors</div>
          </div>
        </div>
      </section>
    </div>
  );
}
