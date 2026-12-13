import { site } from "../lib/site";

export const metadata = { title: `About – ${site.name}` };

const facts = [
  ["Based in", site.location],
  ["Focus", "Developing website"],
  ["Languages", "Filipino, English"],
  ["Available for", "School Project"],
];

export default function About() {
  return (
    <main>
      <header className="page-head">
        <h1>About me</h1>
      </header>
      <div className="two-col">
        <div className="prose">
          <p>Hi, I'm Rgvel B. Pelendingue, a 19-year-old second-year student at Holy Cross of Davao College. I'm learning to build websites, and I enjoy discovering how much creativity and beauty can go into a well-designed page. Outside of school, I'm a musician, and the guitar is my main instrument. Both coding and music let me create something from nothing, and I want to keep growing in both.</p>
          <p>I am an aspiring web developer committed to building a career in technology. I am dedicated to continually strengthening my skills in building modern, user-friendly websites, with the goal of working abroad and providing a better, more secure future for my family. Every project I build is a step toward that goal, and I am eager to grow, learn from experienced teams, and contribute to meaningful work.</p>
        </div>
        <dl className="facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}