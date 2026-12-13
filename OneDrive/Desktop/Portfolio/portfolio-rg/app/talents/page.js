import { site } from "../lib/site";

export const metadata = { title: `Talents – ${site.name}` };

const groups = [
  { title: "What I do best", items: ["GUITAR, PIANO, BASS,"] },
  { title: "Outside of work", items: ["JOINING BATTLE OF THE BANDS", "LIVE GIG"] },
];

export default function Talents() {
  return (
    <main>
      <header className="page-head">
        <h1>Talents</h1>
      </header>
      {groups.map((g) => (
        <section className="group" key={g.title} aria-labelledby={g.title}>
          <h2 id={g.title}>{g.title}</h2>
          <ul className="tags">
            {g.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
    </main>
  );
}