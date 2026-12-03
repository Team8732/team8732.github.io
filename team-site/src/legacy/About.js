import React from "react";
import { Hero } from "../components/Hero";
import Footer from "../components/Footer";
import { Button } from "../components/Button";
import "./About.css";

function About() {
  return (
    <>
      <Hero image="/images/about-hero.png">
        <h1>About</h1>
      </Hero>

      {/* About Trinity Force */}
      <section className="about-section">
        <div className="about-container">
          <h2>About Trinity Force</h2>
          <p>
            Team 8732 Trinity Force began in 2022 as an all-girls high school
            robotics team in the Greater New Orleans area, created to give young
            women a space to grow technically, creatively, and personally through
            competitive robotics.
          </p>
          <p>
            In 2024, we relocated to the Dallas–Fort Worth region to expand our
            reach and inspire a broader community of underrepresented students in
            STEM. Today, Trinity Force proudly competes as an all-girls FIRST
            Robotics Competition (FRC) team, providing students with hands-on,
            industry-aligned experience in engineering, programming, design, and
            leadership.
          </p>
          <p>
            Through building robots, solving real engineering challenges, and
            working alongside dedicated mentors, our students gain confidence,
            technical skills, and a strong sense of ownership in their work.
            Whether they pursue STEM careers or not, Trinity Force equips them
            with problem-solving skills, teamwork experience, and the belief that
            they belong in any space they choose to enter.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="about-section about-alt">
        <div className="about-container">
          <h2>Our Mission & Values</h2>
          <p>
            Trinity Force exists to empower underrepresented students — especially
            young women — through hands-on STEM education, competitive robotics,
            and mentorship. We believe every student deserves access to
            high-quality technical experiences regardless of background, gender,
            or financial means.
          </p>
          <div className="values-grid">
            <div className="value-card">
              <h3>Equity & Access</h3>
              <p>
                We remove barriers to participation so every student can engage
                fully, regardless of financial limitations.
              </p>
            </div>
            <div className="value-card">
              <h3>Student Ownership</h3>
              <p>
                Students lead the design, build, and competition process — mentors
                guide, but students drive.
              </p>
            </div>
            <div className="value-card">
              <h3>Growth Mindset</h3>
              <p>
                We encourage curiosity, resilience, and the willingness to learn
                from both successes and failures.
              </p>
            </div>
            <div className="value-card">
              <h3>Community</h3>
              <p>
                We build an inclusive, supportive environment where students,
                mentors, and families all contribute and belong.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History / Timeline */}
      <section className="about-section">
        <div className="about-container">
          <h2>Our History</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">2022</div>
              <div className="timeline-content">
                <h3>Founded in New Orleans</h3>
                <p>
                  Trinity Force was established as an all-girls FRC team in the
                  Greater New Orleans area under the STEMCYCLES nonprofit
                  organization, with a mission to give young women hands-on
                  experience in engineering and robotics.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">2024</div>
              <div className="timeline-content">
                <h3>Relocated to Dallas–Fort Worth</h3>
                <p>
                  The team moved to the DFW region to expand its reach and
                  inspire a broader community of underrepresented students in
                  STEM, continuing to compete in FRC and grow its impact.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">Today</div>
              <div className="timeline-content">
                <h3>Growing & Competing</h3>
                <p>
                  Trinity Force proudly competes as an all-girls FIRST Robotics
                  Competition team, providing students with industry-aligned
                  experience in engineering, programming, design, and leadership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Students Learn */}
      <section className="about-section about-alt">
        <div className="about-container">
          <h2>What Students Learn</h2>
          <p>
            Trinity Force provides real-world, project-based learning across
            both technical and professional disciplines:
          </p>
          <div className="skills-columns">
            <div className="skills-col">
              <h3>Technical Skills</h3>
              <ul>
                <li>Mechanical engineering and robot fabrication</li>
                <li>Computer programming (Java, Python, C++)</li>
                <li>CAD design and 3D modeling</li>
                <li>Electronics, wiring, and pneumatics</li>
                <li>Strategy, scouting, and data analysis</li>
              </ul>
            </div>
            <div className="skills-col">
              <h3>Professional Skills</h3>
              <ul>
                <li>Project management and time management</li>
                <li>Public speaking and presentations</li>
                <li>Marketing, branding, and social media</li>
                <li>Business planning and fundraising</li>
                <li>Teamwork, leadership, and communication</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-section">
        <div className="about-container about-cta">
          <h2>Get Involved with Trinity Force</h2>
          <p>
            Whether you are a student, mentor, parent, or sponsor, there is a
            place for you on Team 8732. Join us in building a program that opens
            doors for underrepresented students in STEM.
          </p>
          <div className="about-cta-buttons">
            <Button buttonStyle="btn--outline" link="/join">
              Become a Member
            </Button>
            <Button buttonStyle="btn--outline" link="/join">
              Become a Mentor
            </Button>
            <Button buttonStyle="btn--outline" link="/sponsors">
              Become a Sponsor
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;
