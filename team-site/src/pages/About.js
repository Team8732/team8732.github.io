import React from "react";
import "./Pages.css";
import { Button } from "../components/Button";
import Footer from "../components/Footer";
import Masthead from "../components/Masthead";
import Reveal from "../components/Reveal";
import { alumniSchools, timeline } from "../data/site";
import { responsive } from "../lib/images";

const STORY_SIZES = "(max-width: 860px) 100vw, 560px";

// the long version of the story, written the way team254.com/about tells theirs
function About() {
  return (
    <main id="main" className="page">
      <Masthead label="About" title="Our story">
        Planted in Louisiana. Growing in Texas.
      </Masthead>

      <section className="section media-top">
        <div className="container story">
          <Reveal className="story__block" id="history">
            <div className="story__text">
              <h2 className="title">Early history</h2>
              <p>
                Trinity Force began in 2022 as an all-girls FIRST Robotics
                Competition team in the New Orleans area, created by
                STEMCYCLES as its first program. The idea was simple: on many
                teams, young women get steered toward the same few jobs,
                outreach or media, without anyone asking what they want.
                Trinity Force exists so they can decide for themselves,
                technical or not, and get the coaching to become good at it.
              </p>
              <p>
                The first build season started in January 2022 with 15
                founding members at the Destrehan library. Mentors had run
                weekly software and CAD trainings through the fall. Six weeks
                after the game was revealed, the robot had to work.
              </p>
              <p>
                That rookie robot won Rookie All-Star and Highest Rookie Seed
                at the Bayou Regional, which sent the team to the FIRST
                Championship in Houston. There, Trinity Force received the
                Rookie Inspiration Award.
              </p>
            </div>
          <figure className="story__photo">
            <img
              {...responsive("/images/media/build-2022/build-2022-07.jpg", 1800, STORY_SIZES)}
              alt="Four founding members around a table of robot parts in a library meeting room"
              loading="lazy"
            />
            <figcaption>Build season in a library meeting room, 2022</figcaption>
          </figure>
          </Reveal>

          <Reveal className="story__block story__block--flip" id="first">
            <div className="story__text">
              <h2 className="title">FRC</h2>
              <p>
                FIRST Robotics Competition is the top program of FIRST, an
                international nonprofit that uses robotics competitions to get
                students into science and technology. Each January, every team
                in the world sees the same new game on the same day. Teams
                then have six weeks to design, build and program a robot that
                can play it, before taking it to regional or district events
                in the spring.
              </p>
              <p>
                On Trinity Force, students lead every part of that: design,
                machining, wiring, Java, scouting, outreach and fundraising.
                Mentors teach and ask questions; they don't take the controls.
              </p>
              <p>
                In 2024 the team moved to Dallas–Fort Worth and joined the
                FIRST in Texas district, where it plays two district events
                each spring. The 2025 season brought the team's first event
                win, at the Waco district event. In 2026 the team won the NTX
                Tournament of Robots offseason event.
              </p>
              <Button to="/robots" variant="text">
                Season by season
              </Button>
            </div>
          <figure className="story__photo">
            <img
              {...responsive("/images/media/season-2025/season-2025-04.jpg", 1800, STORY_SIZES)}
              alt="The winning alliance on the field in Waco with three blue winner banners laid out in front"
              loading="lazy"
            />
            <figcaption>The winning alliance in Waco, 2025</figcaption>
          </figure>
          </Reveal>

          <Reveal className="story__block" id="outreach">
            <div className="story__text">
              <h2 className="title">Outreach</h2>
              <p>
                The team takes the robot to Science Nights and school
                showcases, mostly for girls and students who have never seen
                an FRC robot up close. Students also run Cultivation Camps,
                which introduce younger kids to robotics, coding and design.
              </p>
              <p>
                In 2025 STEMCYCLES founded a second team, Annalytix, FRC Team
                10312, which is coed.
              </p>
            </div>
          <figure className="story__photo">
            <img
              {...responsive("/images/media/outreach-2022/outreach-2022-05.jpg", 1800, STORY_SIZES)}
              alt="Team members demonstrating the robot on a stage in front of a seated audience"
              loading="lazy"
            />
            <figcaption>A robot demonstration for the community, 2022</figcaption>
          </figure>
          </Reveal>

          <Reveal className="story__block story__block--flip" id="alumni">
            <div className="story__text">
              <h2 className="title">Alumni</h2>
              <p>
                Of STEMCYCLES graduates, 90% have majored in STEM and 85% have
                landed internships. Several have come back as mentors.
              </p>
              <ul className="chips" aria-label="Where our alumni have attended">
                {alumniSchools.map((school) => (
                  <li key={school}>{school}</li>
                ))}
              </ul>
              <Button to="/team" variant="text">
                Class of 2026
              </Button>
            </div>
          <figure className="story__photo">
            <img
              {...responsive("/images/media/bayou-2022/bayou-2022-02.jpg", 1800, STORY_SIZES)}
              alt="The 2022 rookie team holding their awards at the Bayou Regional"
              loading="lazy"
            />
            <figcaption>The founding class at the Bayou Regional, 2022</figcaption>
          </figure>
          </Reveal>

          <Reveal className="story__block" id="stemcycles">
            <div className="story__text">
              <h2 className="title">STEMCYCLES</h2>
              <p>
                STEMCYCLES is the 501(c)(3) nonprofit behind Trinity Force,
                founded in June 2021. Its mission is to bring industry-level
                STEM teaching to underrepresented and low-resource students,
                give them the skills and connections to succeed, and then
                have them do the same for the next group. The plan is in the
                name.
              </p>
              <Button href="https://stemcycles.com/" variant="text">
                stemcycles.com
              </Button>
            </div>
          <figure className="story__photo">
            <img
              {...responsive("/images/years/2026-ntx.jpg", 1600, STORY_SIZES)}
              alt="Trinity Force with the NTX Tournament of Robots Champion banner and the robot"
              loading="lazy"
            />
            <figcaption>At the NTX Tournament of Robots, 2026</figcaption>
          </figure>
          </Reveal>
        </div>
      </section>

      <section className="section section--panel">
        <div className="container duo">
          <h2 className="title">Timeline</h2>
          <ol className="history__list">
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 60}>
                <p className="history__year">{item.year}</p>
                <div>
                  <h3 className="subtitle">{item.title}</h3>
                  <p className="prose">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default About;
