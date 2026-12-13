"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "../components/icons";

const tabs = [
  {
    id: "who",
    icon: "compass",
    label: "Who We Are",
    content: (
      <>
        <p>
          Travel Seekers is a travel business established in 2026 that aims to provide
          convenient, affordable, and memorable travel experiences for individuals and families.
          Inspired by the desire to explore new places, discover different cultures, and
          experience exciting adventures, the business focuses on making travel enjoyable,
          accessible, and hassle-free for its customers.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {[
            "Established 2026",
            "Individuals & families",
            "Convenient",
            "Affordable",
            "Memorable",
            "Hassle-free",
          ].map((chip) => (
            <li
              key={chip}
              className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-white/25"
            >
              {chip}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "offer",
    icon: "luggage",
    label: "What We Offer",
    content: (
      <>
        <p>
          The business offers travel-related services such as tour packages, travel planning,
          destination recommendations, transportation and accommodation arrangements, and
          assistance in organizing trips. Travel Seekers aims to provide quality service,
          customer satisfaction, and well-planned journeys that allow travelers to enjoy their
          destinations with ease and comfort.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            ["luggage", "Tour packages"],
            ["map", "Travel planning"],
            ["pin", "Destination recommendations"],
            ["bus", "Transportation & accommodation"],
            ["notes", "Trip organizing"],
          ].map(([icon, name]) => (
            <li
              key={name}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/10 p-4 text-center text-sm font-medium ring-1 ring-white/20 transition hover:-translate-y-1 hover:bg-white/20"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-sky-500 text-white shadow-sm">
                <Icon name={icon} size={26} />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "purpose",
    icon: "target",
    label: "Mission & Vision",
    content: (
      <>
        <p>
          With its tagline, “Seek, Travel, &amp; Explore,” Travel Seekers encourages people to
          step beyond their usual surroundings, discover new experiences, and create lasting
          memories.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/20">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-sky-500 text-white shadow-sm">
              <Icon name="target" size={26} />
            </span>
            <h3 className="mt-3 text-xl font-bold text-sky-300">Mission</h3>
            <p className="mt-2 text-base text-white/90">
              To make travel more accessible and enjoyable.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/20">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-sky-500 text-white shadow-sm">
              <Icon name="telescope" size={26} />
            </span>
            <h3 className="mt-3 text-xl font-bold text-sky-300">Vision</h3>
            <p className="mt-2 text-base text-white/90">
              To become a trusted and recognized travel business that inspires people to explore
              the world through meaningful journeys and unforgettable adventures.
            </p>
          </div>
        </div>
      </>
    ),
  },
];

export default function AboutPage() {
  const [active, setActive] = useState("who");
  const current = tabs.find((t) => t.id === active);

  return (
    <div className="relative isolate min-h-[720px]">
      {/* Background picture (public/background.png) with a slight blur */}
      <div
        aria-hidden
        className="fixed inset-0 -z-20 scale-110 bg-cover bg-center blur-[3px]"
        style={{ backgroundImage: "url('/background.png')" }}
      />
      {/* Dark tint so the white text is easy to read */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10 bg-gradient-to-b from-emerald-950/70 via-slate-900/55 to-sky-950/75"
      />

      <style>{`
        @keyframes ts-fade-up {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: none; }
        }
        .ts-fade-up { animation: ts-fade-up .55s ease both; }
        .ts-delay-1 { animation-delay: .1s; }
        .ts-delay-2 { animation-delay: .2s; }
        @media (prefers-reduced-motion: reduce) {
          .ts-fade-up { animation: none; }
        }
      `}</style>

      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-8">
        {/* Hero */}
        <section className="text-center text-white">
          <span className="ts-fade-up inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium tracking-wide ring-1 ring-white/30 backdrop-blur-sm">
            Established 2026
          </span>
          <h2 className="ts-fade-up ts-delay-1 mt-5 text-5xl font-extrabold tracking-tight sm:text-6xl">
            About Us
          </h2>
          <p className="ts-fade-up ts-delay-2 mt-4 flex flex-wrap items-center justify-center gap-x-3 text-xl font-semibold text-sky-300 sm:text-2xl">
            <span>Seek</span>
            <span aria-hidden className="text-white/50">•</span>
            <span>Travel</span>
            <span aria-hidden className="text-white/50">•</span>
            <span>Explore</span>
          </p>
        </section>

        {/* Tab cards */}
        <div
          role="tablist"
          aria-label="About Travel Seekers"
          className="ts-fade-up ts-delay-2 mt-10 grid grid-cols-3 gap-3 sm:gap-4"
        >
          {tabs.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="about-panel"
                onClick={() => setActive(tab.id)}
                className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-4 text-sm font-semibold ring-1 backdrop-blur-md transition sm:text-base ${
                  selected
                    ? "scale-[1.03] bg-brand-600 text-white shadow-lg ring-white/40"
                    : "bg-white/10 text-white/90 ring-white/25 hover:bg-white/20"
                }`}
              >
                <Icon name={tab.icon} size={30} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          key={current.id}
          role="tabpanel"
          id="about-panel"
          aria-labelledby={`tab-${current.id}`}
          className="ts-fade-up mt-6 min-h-[420px] rounded-3xl bg-emerald-950/60 p-6 text-lg leading-relaxed text-white/90 shadow-2xl ring-1 ring-white/20 backdrop-blur-xl sm:p-10"
        >
          {current.content}
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/book"
            className="rounded-xl bg-brand px-7 py-3 font-semibold text-black-800 shadow-lg ring-2 ring-white/70  transition hover:-translate-y-0.5 hover:bg-brand-50  hover:bg-white/15"
          >
            Plan your trip
          </Link>
          <Link
            href="/services"
            className="rounded-xl px-7 py-3 font-semibold text-white ring-2 ring-white/70 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/15"
          >
            Our services
          </Link>
        </div>
      </main>
    </div>
  );
}