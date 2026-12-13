import Link from "next/link";
import { Icon } from "../components/icons";

export const metadata = { title: "Services | Travel Seekers" };

const intro =
  "Travel Seekers provides a variety of travel-related services, including tour packages, travel arrangements, accommodation bookings, transportation, and sightseeing activities. Each service is customized to suit different travel preferences, destinations, and budgets, giving customers flexible options for their trips.";

const services = [
  {
    icon: "luggage",
    title: "Tour Packages",
    text: "Organized travel packages to local and national destinations, including itineraries, activities, and travel arrangements.",
    pricing: "Varies depending on destination and package inclusions.",
  },
  {
    icon: "map",
    title: "Travel Planning and Itinerary",
    text: "Personalized travel plans, destination recommendations, and daily itineraries based on the customer's preferences, schedule, and budget.",
    pricing: "Available upon inquiry.",
  },
  {
    icon: "bus",
    title: "Transportation Arrangement",
    text: "Assistance in arranging transportation such as airport transfers, tourist vans, and other travel transportation needs.",
    pricing: "Depends on destination and transportation type.",
  },
  {
    icon: "hotel",
    title: "Accommodation Booking",
    text: "Assistance in booking hotels, resorts, inns, and other accommodations to provide travelers with comfortable and convenient places to stay during their trips.",
    pricing: "Varies depending on accommodation type, location, and duration of stay.",
  },
  {
    icon: "plane",
    title: "Flight Booking Assistance",
    text: "Help with searching, selecting, and booking domestic and international flights based on the traveler's preferred schedule, destination, and budget.",
    pricing: "Depends on airline, destination, travel dates, and ticket type.",
  },
  {
    icon: "mountain",
    title: "Sightseeing and Tourist Activities",
    text: "Arrangements for sightseeing tours, guided excursions, outdoor activities, and visits to popular tourist attractions to make the travel experience more enjoyable and memorable.",
    pricing: "Depends on the activity, destination, and inclusions.",
  },
  {
    icon: "headset",
    title: "Travel Assistance and Customer Support",
    text: "Provides guidance and assistance to travelers before and during their trip, including travel-related inquiries, booking concerns, itinerary adjustments, and other travel needs.",
    pricing: "Included in selected travel packages or available upon inquiry.",
  },
];

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 text-neutral-900 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-black">Services</h2>
        <p className="mt-4 text-lg leading-relaxed text-neutral-700">{intro}</p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={s.title}
            className={`group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-md hover:ring-green-700 ${
              i === services.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-sky-500 text-white shadow-sm">
                <Icon name={s.icon} size={28} />
              </span>
              <span className="text-4xl font-bold text-neutral-200 transition group-hover:text-green-100">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-black">{s.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-neutral-600">{s.text}</p>

            <div className="mt-5 rounded-lg bg-neutral-50 px-4 py-3 ring-1 ring-neutral-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-green-800">Pricing</p>
              <p className="mt-1 text-sm text-neutral-700">{s.pricing}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-2xl bg-gradient-to-r from-green-700 to-sky-600 px-6 py-10 text-center text-white">
        <h3 className="text-2xl font-bold">Ready for your next trip?</h3>
        <p className="mx-auto mt-2 max-w-xl text-green-50">
          Choose your destination and schedule, and we will take care of the rest.
        </p>
        <Link
          href="/book"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-green-800 hover:bg-green-50"
        >
          Book a trip
        </Link>
      </section>
    </main>
  );
}