import Link from "next/link";
import { Icon, FacebookIcon, InstagramIcon, TikTokIcon } from "./icons";
import { SITE, MAPS_LINK } from "./siteInfo";

const links = [
  { href: "/about", label: "About Us" },
  { href: "/book", label: "Book" },
  { href: "/services", label: "Services" },
  { href: "/marketing", label: "Marketing" },
  { href: "/contact", label: "Contact" },
];

const socialClass =
  "flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-white/20";

function ContactRow({ icon, href, children }) {
  const inner = (
    <>
      <Icon name={icon} size={18} className="mt-0.5 shrink-0 text-sky-300" />
      <span>{children}</span>
    </>
  );
  const cls = "flex gap-3 text-sm leading-relaxed";
  return href ? (
    <a href={href} className={`${cls} transition hover:text-white`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-20 bg-emerald-950 text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-bold text-white">Travel Seekers</p>
          <p className="mt-1 font-medium text-sky-300">{SITE.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed">
            Convenient, affordable, and memorable travel experiences for individuals and families.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-semibold text-white">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-white">Contact us</p>
          <div className="mt-3 space-y-3">
            <ContactRow icon="phone" href={SITE.phoneLink}>
              {SITE.phone}
            </ContactRow>
            <ContactRow icon="mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </ContactRow>
            <ContactRow icon="pin" href={MAPS_LINK}>
              {SITE.address}
            </ContactRow>
            <ContactRow icon="clock">{SITE.hours}</ContactRow>
          </div>
        </div>

        <div>
          <p className="font-semibold text-white">Follow us</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Travel Seekers on Facebook" className={socialClass}>
              <FacebookIcon size={24} />
              Facebook
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Travel Seekers on Instagram" className={socialClass}>
              <InstagramIcon size={24} />
              Instagram
            </a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Travel Seekers on TikTok" className={socialClass}>
              <TikTokIcon size={24} />
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-4 text-center text-sm text-neutral-400">
        © {new Date().getFullYear()} Travel Seekers. All rights reserved.
      </div>
    </footer>
  );
}