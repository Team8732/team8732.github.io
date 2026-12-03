import React from "react";
import "./Pages.css";
import Footer from "../components/Footer";
import Masthead from "../components/Masthead";
import { resources } from "../data/site";

function Resources() {
  return (
    <main id="main" className="page">
      <Masthead label="Resources" title="Documents & links">
        Our program documents and the FRC tools we lean on.
      </Masthead>

      <section className="section media-top">
        <div className="container resource-columns">
          {resources.map((group) => (
            <div key={group.title} className="resource-group">
              <h2 className="subtitle">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                    {link.note && <span className="resource-note">{link.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Resources;
