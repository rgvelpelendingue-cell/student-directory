"use client";

import { useEffect, useState } from "react";

// Replace these with your own images (e.g. "/images/slide1.jpg" from the public folder)
const slides = [
  {
    src: "/image1.png",
    alt: "Tropical beach with turquoise water",
    caption: "Island beaches",
  },
  {
    src: "/image2.jpg",
    alt: "Mountain peaks above the clouds",
    caption: "Mountain escapes",
  },
  {
    src: "/image3.jpg",
    alt: "City skyline at dusk",
    caption: "City adventures",
  },
];

const SLIDE_INTERVAL = 3000; // 3 seconds

const introduction =
  "Travel Seekers is a travel business dedicated to helping individuals and families explore different destinations through convenient, affordable, and memorable travel experiences. We aim to provide quality service, exciting adventures, and meaningful journeys that inspire people to discover new places, create unforgettable memories, and enjoy every moment of their travels. Our goal is to become a trusted travel partner for every traveler who seeks adventure, exploration, and new experiences.";

// Paraphrased from public information about Holy Cross of Davao College.
// Replace with the official, current wording from hcdc.edu.ph.
const vision =
"Our vision is to become a trusted and recognized travel business that inspires people to explore the world, discover new experiences, and create lasting memories through meaningful journeys.";
const mission =
  "Our mission is to provide convenient, affordable, and memorable travel experiences by helping individuals and families explore different destinations. We are committed to delivering quality service, customer satisfaction, and unforgettable adventures."
function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [current]); // restarts the 3s timer when a dot is clicked

  return (
    <div className="relative w-full overflow-hidden bg-neutral-200">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.src} className="relative w-full shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={slide.alt} className="h-[600px] w-full object-cover" />
            <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 pb-9 font-medium text-white">
              {slide.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === current ? "w-6 bg-white" : "w-2.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Full-width picture, tall enough to reach the Holy Cross section */}
      <Carousel />

      <section className="mx-auto max-w-3xl px-4 pt-12 text-center sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-black">Welcome to Travel Seekers</h2>
        <p className="mt-4 text-lg leading-relaxed text-neutral-700">{introduction}</p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-8">
        
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200">
            <h3 className="text-lg font-semibold text-cyan-800">Vision</h3>
            <p className="mt-3 leading-relaxed text-neutral-700">{vision}</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200">
            <h3 className="text-lg font-semibold text-cyan-800">Mission</h3>
            <p className="mt-3 leading-relaxed text-neutral-700">{mission}</p>
          </article>
        </div>
      </section>
    </main>
  );
}
