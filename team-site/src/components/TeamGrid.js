import React from "react";
import TeamCard from "./TeamCard";
import "./TeamGrid.css";

const teamMembers = [
  {
    image: "/images/profiles/shreya.png",
    name: "Shreya",
    title: "Code Lead",
    note: "fueled by syntax + solder fumes. also built this website! 💖",
  },
  {
    image: "/images/profiles/trinity.png",
    name: "Trinity",
    title: "Mechanical Lead",
    note: "can fix anything with zip ties",
  },
  {
    image: "/images/profiles/callie.png",
    name: "Callie-Rae",
    title: "Electrical Lead",
    note: "our daisy-chain queen",
  },
];

function TeamGrid() {
  return (
    <div className="team-grid">
      {teamMembers.map((member, index) => (
        <TeamCard key={index} {...member} variant="card--light" />
      ))}
    </div>
  );
}

export default TeamGrid;
