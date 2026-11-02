import React from "react";
import { Hero } from "../components/Hero";
import Footer from "../components/Footer";
import "./AboutFirst.css";

const documents = [
  {
    title: "Program Pamphlet 2024-2025",
    text: "Who we are, how we mentor, how we measure success, alumni stories and community outreach.",
    href: "/docs/program-pamphlet-2024-2025.pdf",
  },
  {
    title: "Equity Plan 2022-2023",
    text: "Our rookie-season plan: mission, programming, budget approach, timeline and 2022 results.",
    href: "/docs/equity-plan-2022-2023.pdf",
  },
];

const press = [
  {
    title: "St. Rose native brings Texas STEM training back home",
    source: "St. Charles Herald-Guide",
    href: "https://www.heraldguide.com/lifestyles/profiles/st-rose-native-brings-texas-stem-training-back-home/",
  },
  {
    title: "College student starts nonprofit to help youth excel in STEM",
    source: "L'Observateur",
    href: "https://lobservateur.com/2021/12/29/college-student-starts-nonprofit-to-help-youth-excel-in-stem/",
  },
];

function Materials() {
  return (
    <>
      <Hero image="/images/about-hero.png">
        <h1>Team Materials</h1>
      </Hero>

      <div className="first-content">
        <div className="first-card">
          <h2 className="first-card-title">Documents</h2>
          <div className="first-card-body">
            <ul>
              {documents.map((doc) => (
                <li key={doc.href}>
                  <a href={doc.href} target="_blank" rel="noopener noreferrer">
                    {doc.title} (PDF)
                  </a>
                  <br />
                  {doc.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="first-card">
          <h2 className="first-card-title">In the News</h2>
          <div className="first-card-body">
            <ul>
              {press.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                  <br />
                  {item.source}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Materials;
