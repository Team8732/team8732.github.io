import React from "react";
import "./Pages.css";
import "./Team.css";
import { Button } from "../components/Button";
import ClassOf2026 from "../components/ClassOf2026";
import Footer from "../components/Footer";
import TFLoader from "../components/TFLoader";

function Team() {
  return (
    <main id="main" className="page">
      <header className="roster-wait on-dark">
        <div className="container roster-wait__inner">
          <TFLoader label="The 2027 team is being set" />
          <div>
            <h1 className="roster-wait__title">2027 team loading</h1>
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
      </header>

      <section className="section">
        <div className="container">
          <div className="grads-head">
            <h2 className="title">Where they went</h2>
            <p className="prose">
              Our 2026 graduates and the schools and majors they chose. Two of
              them earned full rides.
            </p>
          </div>
          <ClassOf2026 />
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Team;
