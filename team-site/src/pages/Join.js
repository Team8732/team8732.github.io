import React from "react";
import "./Pages.css";
import { Button } from "../components/Button";
import Footer from "../components/Footer";
import Masthead from "../components/Masthead";
import Reveal from "../components/Reveal";
import { FORM_URL, socials } from "../data/site";
import { responsive } from "../lib/images";

const roles = [
  {
    title: "Students",
    image: "/images/media/build-2022/build-2022-06.jpg",
    width: 1800,
    alt: "Three students assembling a gearbox at a table covered in tools and parts",
    text: "Students are the heart of Trinity Force. From brainstorming designs to writing code and fabricating parts, you take the lead in building the robot and shaping the team's direction. Explore programming, CAD, electronics and manufacturing, or media, marketing, business and outreach. No prior experience is required.",
  },
  {
    title: "Mentors",
    image: "/images/media/season-2025/season-2025-02.jpg",
    width: 1800,
    alt: "Two drive team members and their coach by the field at a 2025 competition",
    text: "Mentors guide students through hard technical and strategic problems while leaving the work in their hands. You teach, ask questions, and help break things down. Along the way you help students build leadership, resilience and professionalism that last well past the season.",
  },
  {
    title: "Parents",
    image: "/images/photos/team-1200.jpg",
    width: 1200,
    alt: "The Trinity Force team at a competition",
    text: "Parents are essential partners. Students run the build; you help create the environment that makes it possible, whether that is encouragement, a ride, a hand at events, or help with team organization. No technical background is required.",
  },
];

function Join() {
  return (
    <main id="main" className="page">
      <Masthead label="Join" title="Find your place on the team.">
        Student, mentor or parent, there is a role here with your name on it.
      </Masthead>

      <section className="section">
        <div className="container roles">
          {roles.map((role, i) => (
            <Reveal as="article" key={role.title} className="role" delay={i * 80}>
              <div className="role__image cut-corner">
                <img
                  {...responsive(role.image, role.width, "(max-width: 960px) 100vw, 33vw")}
                  alt={role.alt}
                  loading="lazy"
                />
              </div>
              <p className="eyebrow">
                0{i + 1} / 0{roles.length}
              </p>
              <h2 className="title">{role.title}</h2>
              <p className="prose">{role.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--panel">
        <div className="container callout callout--form">
          <Reveal>
            <p className="eyebrow eyebrow--accent">One form for everyone</p>
            <h2 className="title">Ready to get involved?</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="prose">
              Fill out our Google Form and we'll be in touch. It takes about
              two minutes, and someone will get back to you within the day.
              It's the same form whether you want to join, mentor, enroll
              your student or sponsor the team.
            </p>
            <div className="btn-row">
              <Button href={FORM_URL}>Open the Google Form</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--accent">Contact</p>
            <h2 className="title">Or just say hello</h2>
          </div>
          <ul className="link-rows">
            {socials.map((social, i) => (
              <Reveal as="li" key={social.label} delay={i * 50}>
                <a
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="link-row"
                >
                  <span className="subtitle">{social.label}</span>
                  <span className="link-row__detail">{social.detail}</span>
                  <span className="link-row__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Join;
