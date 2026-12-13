import { site } from "../lib/site";

export const metadata = { title: `Contact – ${site.name}` };

export default function Contact() {
  return (
    <main>
      <header className="page-head">
        <h1>Let’s work together</h1>
        <p className="lede">Send me a message and I’ll reply within two days.</p>
      </header>
      <a className="big-mail" href={`mailto:${site.email}`}>{site.email}</a>
      <ul className="contact-list">
        <li><span>Phone</span><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
        <li><span>Location</span>{site.location}</li>
        {site.links.map((l) => (
          <li key={l.label}><span>{l.label}</span><a href={l.href} target="_blank" rel="noreferrer">{l.href.replace("https://", "")}</a></li>
        ))}
      </ul>
    </main>
  );
}