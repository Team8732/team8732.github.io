import React from "react";
import { Hero } from "../components/Hero";
import Footer from "../components/Footer";
import ContactCard from "../components/ContactCard";
import "../components/ContactCard.css";
import "./Join.css";

const involvementOptions = [
  {
    title: "Mentoring Matters",
    description: (
      <>
        <p>
          Mentoring is one of the most impactful acts in life. A great mentor
          can open up new avenues of opportunity or provide information that was
          not apparent to you before. They can help unlock a new level of
          confidence that enables you to reach your full potential in any area
          you choose.
        </p>
        <p>
          On Team 8732, our mentors take the title to heart and work with
          students to expand their capabilities. Our end goal is that students
          can have career success past Trinity Force, and mentoring is pivotal
          to reaching this mission.
        </p>
        <p>
          Over 75% of our mentors were in FIRST Robotics as a student, with over
          50% falling within the 21-35 age range. Although this statistic may be
          unusual, we believe this is something that separates our team from
          others. Having mentors who were once a part of FIRST Robotics and are
          now thriving in their careers is evidence of the program's
          effectiveness and mentor aptitude to students, parents, and
          supporters. Likewise, an advantage of having mentors fall in this age
          range is that it is easier for students to connect themselves to the
          idea that their career goals are achievable. Being able to see someone
          not much older than you have success and know that their experiences
          may not be much different from yours can be a massive motivator in
          students. We believe that our mentors do wonderful filling this title,
          and students who pass through the team will have access to mentors as
          long as they want them.
        </p>
      </>
    ),
  },
  {
    title: "Student Engagement",
    description: (
      <p>
        An inclusive culture is one students will engage in if they are
        interested and having fun learning. Building this space requires effort,
        likewise, since the goals of Trinity Force align with the importance of
        underrepresented or low-resource students in STEM, recruiting efforts
        must be analyzed to identify success. Gaining, retaining, and
        influencing as many students as possible while meeting the standards set
        for our organization is one way we succeed.
      </p>
    ),
  },
  {
    title: "Practice Makes Progress!",
    description: (
      <p>
        We believe that if you develop a program that is founded on sound
        principles and with good intentions then competitive success will
        follow. Students put in countless hours learning, designing, iterating,
        developing software, and raising funds with mentor assistance by their
        side. Absorbing all of these lessons throughout the season and turning
        them into competitive results is something we all look forward to!
      </p>
    ),
  },
  {
    title: "Sustained Impact",
    description: (
      <>
        <p>
          In the team's short time of existence, we have had many success
          stories of students who have graduated from the team. Our Alumni have
          gone on to gain Internships at NASA, Amazon, NSBE, and do research at
          Cornell with the Boyce Thompson Institute. We love to highlight our
          alumni and continue to support them past their time on Team 8732. We
          continue to share their stories and support their success, and they
          continue to grow as individuals.
        </p>
      </>
    ),
  },
];

function Join() {
  return (
    <>
      <Hero image="/images/about-hero.png">
        <h1>Why should you join Trinity Force?</h1>
      </Hero>

      <div className="join-content">
        <div className="join-card-top">
          <h2 className="join-card-title">{involvementOptions[0].title}</h2>
          <div className="join-card-content">
            {involvementOptions[0].description}
          </div>
        </div>

        <div className="join-cards-row">
          {involvementOptions.slice(1).map((option, index) => (
            <div key={index} className="join-card">
              <h2 className="join-card-title">{option.title}</h2>
              <div className="join-card-content">{option.description}</div>
            </div>
          ))}
        </div>

        <div className="join-contact-section">
          <ContactCard />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Join;
