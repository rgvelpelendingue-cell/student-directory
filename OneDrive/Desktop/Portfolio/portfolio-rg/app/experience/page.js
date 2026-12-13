import { site } from "../lib/site";

export const metadata = { title: `Experience – ${site.name}` };

// Newest first. Add or remove items freely.
const jobs = [
  {
    role: "[Web Development Learner]",
    org: "Self-study and personal projects",
    dates: "2025 – Present",
    points: ["Learning to build websites with HTML, CSS, JavaScript, and Next.js.",
      "Built this portfolio website from scratch.",
      "Exploring web design, layout, and what makes a page look good."],
  },
  {
    role: "Student,BSIT",
    org: "Holy Cross of Davao College",
    dates: "2025-2026",
    points: ["Currently a second-year student."],
  },
  {
    role: "Guitarist",
    org: "Musician",
    dates: "2024",
    points: ["Play guitar as my main instrument."],
  },
];

export default function Experience() {
  return (
    <main>
      <header className="page-head">
        <h1>Experience</h1>
      </header>
      <ol className="timeline">
        {jobs.map((j) => (
          <li key={j.role + j.dates}>
            <p className="when">{j.dates}</p>
            <h2>{j.role}</h2>
            <p className="org">{j.org}</p>
            <ul>
              {j.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}