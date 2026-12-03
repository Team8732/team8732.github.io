import React from "react";
import "./Pages.css";
import "./Team.css";
import { Button } from "../components/Button";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import TFLoader from "../components/TFLoader";
import { classOf2026 } from "../data/site";

function Team() {
  return (
    <main id="main" className="page">
      <section className="section grads-section">
        <div className="container">
          <div className="grads-head">
            <h1 className="title">Class of 2026</h1>
            <p className="prose">
              Four of last season's student leaders graduated in 2026. This is
              where they went.
            </p>
          </div>
          <ul className="grads">
            {classOf2026.map((grad, i) => (
              <Reveal as="li" key={grad.role} delay={i * 60}>
                <p className="grads__role">{grad.role}</p>
                <p className="grads__school">{grad.school}</p>
                <p className="grads__study">
                  {grad.study}
                  {grad.note && <span className="grads__note">{grad.note}</span>}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="roster-wait on-dark">
        <div className="container roster-wait__inner">
          <TFLoader label="The 2027 team is being set" />
          <div>
            <h2 className="roster-wait__title">2027 team loading</h2>
            <p className="roster-wait__text">
              Offseason training is under way and the 2027 student leadership
              is being chosen. This page will introduce them once the season
              starts.
            </p>
            <div className="btn-row">
              <Button to="/join">Join the team</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Team;
