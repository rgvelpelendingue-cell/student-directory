"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Barlow_Condensed } from "next/font/google";

// Bold condensed italic lettering for the title
const titleFont = Barlow_Condensed({ subsets: ["latin"], weight: ["700"], style: ["italic"] });

const links = [
  {href: "/", label: "Home"},
  { href: "/about", label: "About Us"},
  { href: "/book", label: "Book" },
  { href: "/services", label: "Services" },
  { href: "/marketing", label: "Marketing" },
  { href: "/contact", label: "Contact" },
];

function Logo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo.png" alt="Travel Seekers logo" className="h-20 w-auto" />
  );
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex min-h-24 max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2">
        {/* Logo on the left side of the title */}
        <Link href="/" className="flex items-center gap-3" aria-label="Travel Seekers home">
          <Logo />
          <span className={`${titleFont.className} whitespace-nowrap text-4xl font-bold italic tracking-tight`}>
            <span className="text-[#38a572]">Travel</span>{" "}
            <span className="text-[#2c7656]">Seekers</span>
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg whitespace-nowrap px-3 py-2 text-base font-medium transition ${
                  active
                    ? "bg-green-100 text-green-800"
                    : "text-neutral-700 hover:bg-green-50 hover:text-green-800"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}