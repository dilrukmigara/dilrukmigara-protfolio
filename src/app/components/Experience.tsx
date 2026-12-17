import { useState } from "react";
import { BriefcaseBusiness, GraduationCap, ArrowUpRight } from "lucide-react";
import { goal, maths } from "./Hero";
const work = [
  [
    "Sri Lanka Telecom",
    "Embedded & IoT Engineering Intern",
    "May – Nov 2026",
    "Integrated hardware with software for IoT applications in the Digital Projects division at SLT Head Office.",
  ],
  [
    "Goal Digitals",
    "Co-founder & Managing Director",
    "2022 – Present",
    "I lead a digital agency, working with clients on website development, digital marketing and brand strategy.",
    goal,
  ],
  [
    "Mathsbook",
    "Owner & Mathematics Tutor",
    "2024 – Present",
    "I teach O/L mathematics and manage an online platform for homework, progress tracking and tests.",
    maths,
  ],
];
const education = [
  [
    "SLIIT",
    "BSc (Hons) in Computer Systems Engineering",
    "May 2023 – Present",
    "Sri Lanka Institute of Information Technology, Malabe. My final-year research, SecureEdge, explores real-time intrusion detection on microcontrollers using TinyML and transfer learning.",
    "https://research.dilrukmigara.me/",
  ],
  [
    "C.W.W. Kannangara Central College",
    "G.C.E. Advanced Level · Physical Science",
    "2020",
    "Completed the Physical Science stream before pursuing Computer Systems Engineering at SLIIT.",
  ],
];
function Timeline({ items }: { items: string[][] }) {
  return (
    <div>
      {items.map(([org, role, date, detail, url]) => (
        <details key={org}>
          <summary>
            <span>
              <b>{org}</b>
              {role}
            </span>
            <time>{date}</time>
          </summary>
          <p>
            {detail}{" "}
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer">
                Visit {org === "SLIIT" ? "SecureEdge" : org} <ArrowUpRight />
              </a>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
export function Experience() {
  const [educationOpen, choose] = useState(false);
  return (
    <section
      id="experience"
      className="shell history"
      data-education={educationOpen}
    >
      <div className="switcher">
        <button aria-pressed={!educationOpen} onClick={() => choose(false)}>
          <BriefcaseBusiness /> Experience
        </button>
        <button aria-pressed={educationOpen} onClick={() => choose(true)}>
          <GraduationCap /> Education
        </button>
      </div>
      <div>
        <h2>
          <BriefcaseBusiness /> Experience
        </h2>
        <Timeline items={work} />
      </div>
      <div>
        <h2>
          <GraduationCap /> Education
        </h2>
        <Timeline items={education} />
      </div>
    </section>
  );
}
