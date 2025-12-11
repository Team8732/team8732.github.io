import React from "react";
import TeamCard from "./TeamCard";
import "./MentorGrid.css";

const teamMembers = [
  {
    image: "/images/profiles/josh.png",
    name: "Joshua Lewis",
    title: "Head Mentor",
    note: "Happy birthday!",
  },
  {
    image: "/images/profiles/josh-pack.png",
    name: "Joshua Pack",
    title: "Design Mentor",
    note: "The best packer in the world!",
  },
  {
    image: "/images/profiles/brandon.png",
    name: "Brandon Diaz",
    title: "Manufacturing Mentor",
    note: "My favorite robot is Germy Cheese",
  },
  {
    image: "/images/profiles/darius.png",
    name: "Darius Blount",
    title: "Mentor",
    note: "10312!",
  },
];

function TeamGrid() {
  return (
    <div className="team-grid">
      {teamMembers.map((member, index) => (
        <TeamCard key={index} {...member} variant="card--dark" />
      ))}
    </div>
  );
}

export default TeamGrid;
