"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, TikTokIcon, CalendarIcon, Icon } from "../components/icons";

const nav = [
  { id: "target", icon: "target", label: "Target Market" },
  { id: "branding", icon: "tag", label: "Branding" },
  { id: "promo", icon: "megaphone", label: "Promotional Tactics" },
  { id: "referrals", icon: "referral", label: "Word-of-Mouth & Referrals" },
  { id: "partners", icon: "hotel", label: "Local Partnerships" },
  { id: "seasonal", icon: "gift", label: "Seasonal & Special Promos" },
  { id: "email", icon: "mail", label: "Email & Messaging" },
];

function Section({ id, number, icon, title, children }) {
  return (
    <section id={id} className="scroll-mt-6">
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-green-700 to-sky-600 text-white shadow-sm"
        >
          <Icon name={icon} size={26} />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-green-700">
            Part {number}
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-black">{title}</h3>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Card({ icon, title, badge, children, className = "" }) {
  return (
    <article
      className={`rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-md hover:ring-green-700 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        {icon && (
          <span className="flex h-12 min-w-12 items-center justify-center gap-1.5 rounded-xl bg-green-50 px-2 text-green-700">
            {typeof icon === "string" ? <Icon name={icon} size={26} /> : icon}
          </span>
        )}
        {badge && (
          <span className="rounded-full bg-green-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            {badge}
          </span>
        )}
      </div>
      {title && <h4 className="mt-4 text-lg font-semibold text-black">{title}</h4>}
      <div className="mt-2 leading-relaxed text-neutral-600">{children}</div>
    </article>
  );
}

function Checklist({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-neutral-700">
          <span
            aria-hidden
            className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-700 text-xs text-white"
          >
            <Icon name="check" size={13} strokeWidth={3.5} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function MarketingPage() {
  const [active, setActive] = useState(nav[0].id);

  // Highlight the section that is currently on screen
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="text-neutral-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-700 to-sky-600 text-white">
        <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 py-16 text-center">
          <p className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium ring-1 ring-white/30">
            Travel Seekers
          </p>
          <h2 className="mt-5 text-5xl font-extrabold tracking-tight">Marketing Strategy</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-green-50">
            Your trusted travel partner for meaningful journeys.
          </p>

          {/* Quick links (phones and tablets) */}
          <nav aria-label="Marketing sections" className="mt-8 flex flex-wrap justify-center gap-2 lg:hidden">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium ring-1 ring-white/30 transition hover:bg-white hover:text-green-800"
              >
                <Icon name={n.icon} size={16} />
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[250px_1fr]">
        {/* Sticky side menu (laptops) */}
        <aside className="hidden lg:block">
          <nav aria-label="Marketing sections" className="sticky top-6 space-y-1">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
              On this page
            </p>
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  active === n.id
                    ? "bg-green-700 font-semibold text-white shadow-sm"
                    : "text-neutral-600 hover:bg-white hover:text-black"
                }`}
              >
                <Icon name={n.icon} size={18} />
                {n.label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="space-y-16">
          {/* 1. Target Market */}
          <Section id="target" number={1} icon="target" title="Target Market">
            <div className="grid gap-5 sm:grid-cols-2">
              <Card icon="family" badge="Primary">
                Families, young professionals, students, and groups within Davao City and nearby
                provinces seeking affordable, memorable travel experiences.
              </Card>
              <Card icon="luggage" badge="Secondary">
                Domestic travelers exploring Mindanao and popular Philippine destinations;
                budget-conscious travelers who value quality and convenience.
              </Card>
            </div>
          </Section>

          {/* 2. Branding */}
          <Section id="branding" number={2} icon="tag" title="Branding">
            <div className="grid gap-5 md:grid-cols-2">
              <Card icon="handshake" title="Brand Identity">
                Friendly, trustworthy, and accessible: “Your trusted travel partner for meaningful
                journeys”.
              </Card>
              <Card icon="star" title="Unique Selling Proposition">
                We don&apos;t just sell trips; we craft convenient, affordable, and memorable travel
                experiences with a personal touch.
              </Card>
            </div>

            <figure className="relative mt-5 overflow-hidden rounded-2xl bg-emerald-950 p-8 text-white shadow-lg sm:p-10">
              <span aria-hidden className="absolute -top-4 left-6 text-9xl font-serif text-sky-400/30">
                “
              </span>
              <figcaption className="relative text-sm font-semibold uppercase tracking-widest text-sky-300">
                Brand Message
              </figcaption>
              <blockquote className="relative mt-3 text-xl font-semibold leading-relaxed sm:text-2xl">
                Discover new places. Create unforgettable memories. Enjoy every moment, with Travel
                Seekers.
              </blockquote>
            </figure>
          </Section>

          {/* 3. Promotional Tactics */}
          <Section id="promo" number={3} icon="megaphone" title="Promotional Tactics">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
              Social Media Marketing
            </h4>
            <div className="mt-3 grid gap-5 md:grid-cols-3">
              <Card
                icon={
                  <>
                    <FacebookIcon size={28} />
                    <InstagramIcon size={28} />
                  </>
                }
                title="Facebook & Instagram"
              >
                Post stunning destination photos, tour highlights, and happy traveler stories. Share
                reels and short videos showcasing travel experiences.
              </Card>
              <Card icon={<TikTokIcon size={30} />} title="TikTok">
                Create short, inspiring travel clips, “day in the life” tours, and budget travel
                tips.
              </Card>
              <Card icon={<CalendarIcon size={30} />} title="Consistency">
                Update 3–4 times weekly; respond to messages and inquiries promptly.
              </Card>
            </div>

            <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest text-neutral-500">
              Website &amp; Online Presence
            </h4>
            <div className="mt-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-8">
              <Checklist
                items={[
                  "Showcase packages, clear pricing, inclusions, and customer testimonials.",
                  "Add contact info, FAQs, and easy booking inquiries.",
                  "Optimize for local searches like “Davao travel agency” and “affordable Mindanao tours”.",
                ]}
              />
            </div>
          </Section>

          {/* 4. Referrals */}
          <Section id="referrals" number={4} icon="referral" title="Word-of-Mouth & Referrals">
            <div className="grid gap-5 sm:grid-cols-2">
              <Card icon="gift" title="Referral perks">
                Offer discounts or perks to customers who refer new clients.
              </Card>
              <Card icon="review" title="Traveler stories">
                Encourage happy travelers to post photos and reviews; feature them on your pages.
              </Card>
            </div>
          </Section>

          {/* 5. Local Partnerships */}
          <Section id="partners" number={5} icon="hotel" title="Local Partnerships">
            <div className="grid gap-5 sm:grid-cols-2">
              <Card icon="hotel" title="Hotels, resorts and transport">
                Collaborate with local hotels, resorts, transport providers, and tourist spots for
                better rates and package deals.
              </Card>
              <Card icon="school" title="Schools, offices and groups">
                Partner with schools, offices, and community groups for group tour packages.
              </Card>
            </div>
          </Section>

          {/* 6. Seasonal & Special Promos */}
          <Section id="seasonal" number={6} icon="gift" title="Seasonal & Special Promos">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ["alarm", "Early-bird discounts"],
                ["holiday", "Holiday packages"],
                ["palm", "Weekend getaways"],
                ["family", "Family bundles"],
              ].map(([icon, name]) => (
                <li
                  key={name}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-white p-5 text-center font-semibold text-neutral-900 shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:ring-green-700"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Icon name={icon} size={26} />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-green-50 p-6 ring-1 ring-green-200">
              <CalendarIcon size={40} />
              <p className="leading-relaxed text-green-900">
                <strong>Off-peak promos</strong> to keep bookings steady year-round.
              </p>
            </div>
          </Section>

          {/* 7. Email & Messaging */}
          <Section id="email" number={7} icon="mail" title="Email & Messaging">
            <Card icon="send" title="Stay in touch">
              Collect customer contacts and send package updates, travel tips, and exclusive offers.
            </Card>
          </Section>

          <div className="rounded-2xl bg-gradient-to-r from-green-700 to-sky-600 px-6 py-10 text-center text-white">
            <h3 className="text-2xl font-bold">Ready for your next trip?</h3>
            <Link
              href="/book"
              className="mt-5 inline-block rounded-xl bg-white px-7 py-3 font-semibold text-green-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50"
            >
              Plan your trip
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}