import Link from "next/link";
import { site } from "./lib/site";

export default function Home() {
  const [last, first] = site.name.split(" ");
  return (
    <main className="hero">
      <h1 className="hero-name">
        <span>{last}</span>
        <span>{first}</span>
      </h1>
      <div className="hero-row">
        <p className="hero-role">
          <strong>{site.role}</strong>
          {site.tagline}
        </p>
        <div className="actions">
          <Link className="btn btn-solid" href="/experience">See my experience</Link>
          <Link className="btn" href="/contact">Contact me</Link>
        </div>
      </div>
    </main>
  );
}