import React from "react";
import "./HomeInfo.css";
import { Button } from "./Button";

function HomeInfo() {
  return (
    <>
      {/* About Trinity Force */}
      <section className="home-section home-about">
        <div className="home-container">
          <h2 className="home-section-title">About Trinity Force</h2>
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

      {/* Key Sponsors strip */}
      <section className="home-section home-sponsors">
        <div className="home-container">
          <div className="home-sponsor-logos">
            <img
              src="/images/sponsors/stemcycles.png"
              alt="STEMCYCLES"
              className="home-sponsor-logo diamond"
            />
            <img
              src="/images/sponsors/transocean.png"
              alt="Transocean"
              className="home-sponsor-logo diamond"
            />
            <img
              src="/images/sponsors/limelight.png"
              alt="Limelight Vision"
              className="home-sponsor-logo platinum"
            />
          </div>
          <h3 className="home-sponsor-title">Our Key Sponsors</h3>
          <p className="home-sponsor-caption">
            Proudly supported by partners who believe in access, equity, and
            hands-on STEM education.
          </p>
          <Button buttonStyle="btn--outline" link="/sponsors">
            Become a Sponsor
          </Button>
        </div>
      </section>

      {/* What is FRC */}
      <section className="home-section home-frc home-alt">
        <div className="home-container">
          <h2 className="home-section-title">
            What Is FIRST Robotics Competition (FRC)?
          </h2>
          <div className="home-frc-grid">
            <div className="home-frc-text">
              <p>
                FIRST Robotics Competition (FRC) is an international STEM program
                where high school students work in teams to design, build, and
                program industrial-scale robots to compete in a new challenge each
                year. Often described as “varsity robotics,” FRC combines
                engineering, software, strategy, and teamwork in a fast-paced,
                real-world environment.
              </p>
              <p>
                Students learn far more than how to build a robot — they learn how
                to collaborate, manage time, communicate ideas, and persevere
                through complex challenges, all while being supported by mentors
                from industry and higher education.
              </p>
            </div>
            <div className="home-frc-image">
              <img src="/images/home-frc.png" alt="FIRST Robotics Competition" />
            </div>
          </div>
        </div>
      </section>

      {/* Student role */}
      <section className="info-bar role">
        <div className="text">
          <h2>What Is the Student’s Role?</h2>
          <p>
            Students are the heart of Trinity Force and the driving force behind
            everything we do. From brainstorming designs to writing code and
            fabricating parts, students take the lead in building the robot and
            shaping the team’s direction throughout the season.
          </p>
          <p>
            Members have the opportunity to explore technical skills like computer
            programming, CAD, electronics, and manufacturing, as well as
            non-technical skills such as media production, marketing, business,
            and outreach. No prior experience is required — all we ask is
            curiosity, commitment, and a willingness to learn.
          </p>
          <Button buttonStyle="btn--outline" link="/join">
            Become a Member
          </Button>
        </div>
        <div className="image">
          <img
            src="/images/home-trinforce.png"
            alt="Trinity Force students working together"
          />
        </div>
      </section>

      {/* Mentor role (reversed) */}
      <section className="info-bar role reverse">
        <div className="image">
          <img
            src="/images/home-stemcycles.png"
            alt="Mentor supporting Trinity Force students"
          />
        </div>
        <div className="text">
          <h2>What Is the Mentor’s Role?</h2>
          <p>
            Mentors play a vital role in Trinity Force by guiding students through
            complex technical and strategic challenges while encouraging them to
            take ownership of their work. Rather than doing the work for students,
            mentors teach, ask questions, and help break down problems so students
            can grow in confidence and capability.
          </p>
          <p>
            Beyond technical guidance, mentors help students develop leadership,
            resilience, and professionalism — skills that extend far beyond
            robotics. Our goal is for every mentor to leave a lasting, positive
            impact that motivates students to keep pushing themselves toward
            excellence long after the season ends.
          </p>
          <Button buttonStyle="btn--outline" link="/join">
            Become a Mentor
          </Button>
        </div>
      </section>

      {/* Parent role */}
      <section className="info-bar role">
        <div className="text">
          <h2>What Is the Parent’s Role?</h2>
          <p>
            Parents are essential partners in the success of Trinity Force. While
            students lead the design, build, and competition process, parents help
            create the supportive environment that makes that growth possible.
          </p>
          <p>
            This can include encouraging students through challenges, assisting
            with transportation, helping at events, or supporting team organization
            and outreach efforts. No technical background is required — what
            matters most is being engaged, supportive, and excited to be part of
            your student’s journey.
          </p>
          <p>
            Parents also become part of the Trinity Force community, celebrating
            milestones, cheering at competitions, and helping build a positive,
            inclusive culture where students can thrive.
          </p>
          <Button buttonStyle="btn--outline" link="/join">
            Enroll Your Student
          </Button>
        </div>
        <div className="image">
          <img
            src="/images/home-trinforce.png"
            alt="Parents and students at a Trinity Force event"
          />
        </div>
      </section>
    </>
  );
}

export default HomeInfo;
