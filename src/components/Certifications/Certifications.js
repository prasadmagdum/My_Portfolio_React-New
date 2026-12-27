
import React from "react";
import "./Certifications.scss";

import image_EC from "../../Static/Images/EC.jpg";
import image_PC from "../../Static/Images/PC.jpg";
import image_AC from "../../Static/Images/AC.jpg";
import image_RC from "../../Static/Images/RC.jpg";
import image_IC from "../../Static/Images/IC.jpg";
import image_JC from "../../Static/Images/JC.jpg";
import image_GenAI from "../../Static/Images/GenAI.jpg";
import image_AgenticAI from "../../Static/Images/AgenticAI.jpg";
import NavidaAICertificate from "../../Static/Images/NavidaAICertificate.jpg";

const activityImages = [
  {
    src: image_EC,
    alt: "Full Stack Web Development Program Certificate",
    caption: "Full Stack Web Development Program",
    pdf: "/certificates/EC.pdf",
  },
  {
    src: image_PC,
    alt: "Python Programming Certificate",
    caption: "Python Programming",
    pdf: "/certificates/PC.pdf",
  },
  {
    src: image_IC,
    alt: "Internship Certificate",
    caption: "Internship Certificate",
    pdf: "/certificates/IC.pdf",
  },
  {
    src: image_GenAI,
    alt: "Generative AI Certificate",
    caption: "Generative AI",
    pdf: "/certificates/GenAI Certificate.pdf",
  },
  {
    src: image_AgenticAI,
    alt: "Agentic AI Days Certificate",
    caption: "Agentic AI Days – Google Cloud",
    pdf: "/certificates/Hack2skill-Certificate.png",
  },
  {
    src: NavidaAICertificate,
    alt: "Introduction to Generative AI Certificate",
    caption: "Introduction to Generative AI",
    pdf: "/certificates/Introduction To GenAI.pdf",
  },
  {
    src: image_AC,
    alt: "Additional Certificate",
    caption: "Additional Certificate",
    pdf: "/certificates/AC.pdf",
  },
  {
    src: image_RC,
    alt: "React Bootcamp Certificate",
    caption: "React Bootcamp",
    pdf: "/certificates/RC.pdf",
  },
  {
    src: image_JC,
    alt: "Core Java Certificate",
    caption: "Core Java",
    pdf: "/certificates/JC.pdf",
  },
];

function Certifications() {
  return (
    <div className="page-container">
      <div className="projects-container">
        {activityImages.map((item, index) => (
          <div className="card" key={item.pdf}>
            <img src={item.src} alt={item.alt} loading="lazy" />

            <div className="overlay">
              <h3>{item.caption}</h3>

              <a
                href={item.pdf}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${item.caption}`}
              >
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certifications;
