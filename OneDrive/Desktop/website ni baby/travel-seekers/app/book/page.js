"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "../components/icons";

const DRONE_NOTE =
  "Drone shots and pilot (FREE group drone shot, depending on drone and pilot availability). For special drone shot requests, we will send package prices.";

// Travel Seekers tour packages
// type: "day" | "overnight"   days: number of days (null = to be confirmed)
const packages = [
  {
    id: "kulago-day",
    name: "Mt. Kulago Day Trip",
    tagline: "913 meters (2,995 feet) above sea level",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1850,
    reservation: 780,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Mt. Kulago Day Hike", "Communal Ranch"],
    optional: ["Cedar Falls", "Lovers Lane", "Golden Trumpet Trees"],
    inclusions: [
      "Premium van roundtrip transportation from DVO",
      "Mt. Kulago local guide",
      "Tour guide from Travel Seekers",
      "Kulago registration fee (PHP 500)",
      "Communal Ranch entrance fee",
      "Bamboo Gakit fee",
      "Van driver food and parking fee",
      "Environmental fee and community fee",
    ],
    exclusions: ["Foods (whole duration)", "Cedar Falls entrance fee"],
    alsoOffer: true,
  },
  {
    id: "la-palmera",
    name: "La Palmera",
    tagline: "Datu Paglas, Sultan Kudarat",
    location: "Datu Paglas, Sultan Kudarat",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1980,
    reservation: 780,
    payVia: "GCash",
    minPax: 12,
    destinations: ["La Palmera Mountain Ridge", "Pangadilan Falls Rock Formation", "Mer's Pasalubong"],
    optional: ["Underground River", "Seven Falls"],
    inclusions: [
      "Roundtrip van transportation",
      "Pick up and van drivers food",
      "Pick up going to La Palmera and Pangadilan",
      "La Palmera entrance fee",
      "All parking fee",
      "Local guide",
      "Travel Seekers guide",
      "2 free whole group drone shots",
      "Pangadilan Falls",
      "Pangadilan cottage fee",
    ],
    exclusions: ["Whole duration food", "Sidetrip entrance"],
    alsoOffer: true,
  },
  {
    id: "dinagsaan",
    name: "Dinagsaan Peak",
    tagline: "580 masl, perfect for beginners",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1480,
    reservation: 580,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Dinagsaan Peak", "Blue Ivy Cold Spring", "Berns Halo-halo (optional)"],
    optional: ["Blue Ivy Cold Spring"],
    inclusions: [
      "Roundtrip transportation",
      "Entrance fee",
      "Local guide fee",
      "Guide from Travel Seekers",
      "Environmental fee",
      "Van parking fee",
    ],
    exclusions: ["Sidetrip entrances", "Food for whole duration", "Personal porter"],
  },
  {
    id: "dinor",
    name: "Mt. Dinor Day Hike",
    tagline: "Dayhike",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 980,
    reservation: 580,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Dinor Peak", "Pilan River"],
    optional: ["Mini Asik Asik", "Rock Formation"],
    inclusions: [
      "Round trip transportation",
      "Permit",
      "Local guide fee",
      "Trail snack",
      "Guide/photographer from Travel Seekers",
    ],
    exclusions: ["Food whole duration"],
    schedule: {
      meetUp: "McDo Buhangin near Ladislawa",
      departure: "03:30 AM",
      returnTime: "05:30 PM",
    },
  },
  {
    id: "capistrano",
    name: "Mt. Capistrano",
    tagline: "Malaybalay, Bukidnon",
    location: "Malaybalay, Bukidnon",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1680,
    priceNote: "Davao base. Tagum base: add ₱200 for transportation.",
    tagumExtra: 200,
    reservation: 780,
    payVia: "GCash, BDO, BPI",
    minPax: 12,
    destinations: ["Mt. Capistrano"],
    optional: ["Nasuli Cold Spring OR Pico Spring", "Overview", "Lake Apo"],
    inclusions: [
      "Roundtrip van transportation",
      "Van driver's food",
      "Mt. Capistrano entrance fee",
      "Mt. Capistrano climb certificate",
      "Local guide",
      "Travel Seekers guide",
    ],
    exclusions: ["Food for the whole duration", "Sidetrip entrance fees"],
    alsoOffer: true,
  },
  {
    id: "kulago-2d1n",
    name: "Mt. Kulago 2D1N",
    tagline: "Overnight camping",
    type: "overnight",
    days: 2,
    durationLabel: "2 days, 1 night",
    price: 2580,
    reservation: 1080,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Lover's Lane", "Mt. Kulago", "Tagoloan River"],
    optional: [
      "Communal Ranch",
      "Cedar: Gantungan Falls, Natigbasan Falls, Cedar Pool",
      "Nasuli Spring",
    ],
    inclusions: [
      "Round trip premium van transportation from Davao City",
      "Permit",
      "Local guide fee",
      "2 hosted meals (campsite)",
      "Coordinator fee",
    ],
    exclusions: [
      "Meals outside campsite",
      "Personal porter",
      "Optional destination fee: Cedar Falls, ₱100",
      "Balsa, ₱20 (return)",
      "Peak entrance fee",
    ],
    schedule: {
      meetUp: "McDo Buhangin near Ladislawa or Jollibee Ulas",
      departure: "02:00 AM, Day 1",
      returnTime: "08:00 PM, Day 2",
    },
    alsoOffer: true,
  },
  {
    id: "sumalili",
    name: "Sumalili Peak",
    tagline: "The Hugot Mountain, 1240 MASL",
    location: "Brgy. Arakan, North Cotabato",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1380,
    reservation: 580,
    payVia: "GCash",
    minPax: 12,
    destinations: [
      "Sumalili Peak",
      "Salurayan Mountain Resort",
      "Greek Hills (optional)",
      "Giant Philippine Eagle Sculpture",
    ],
    inclusions: [
      "Salurayan entrance fee",
      "Premium van roundtrip transportation from DVO",
      "Local guide",
      "Tour guide from Travel Seekers",
      "Permit and registration fee",
      "Van driver food and parking fee",
      "Environmental fee and community fee",
    ],
    exclusions: ["Foods (whole duration)", "Sidetrip", "Habal-habal going to jump off"],
    alsoOffer: true,
  },
  {
    id: "megatong",
    name: "Mt. Megatong",
    tagline: "Sitio Talos, Sto. Tomas, Davao del Norte",
    location: "Sto. Tomas, Davao del Norte",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1680,
    priceNote: "Subject to change due to weekly oil price hike.",
    reservation: 780,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Mt. Megatong"],
    inclusions: [
      "1 free individual drone shot",
      "1 free group drone shot",
      "Premium van roundtrip transportation from Davao",
      "Mt. Megatong accredited mountain and local guide",
      "Tour guide from Travel Seekers",
      "Mt. Megatong permit",
      "Tribal fee and barangay fee",
      "Climb certificate",
      "Van driver food and parking fee",
    ],
    exclusions: ["Foods (breakfast and lunch)"],
    alsoOffer: true,
  },
  {
    id: "matigol",
    name: "Matigol Falls",
    tagline: "Sitio Inamong, Brgy. Datu Ladayon, Arakan",
    location: "Arakan, North Cotabato",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1280,
    reservation: 780,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Matigol Falls", "Sonnen Berg", "Highway 81"],
    optional: ["Sonnen Berg", "Highway 81"],
    inclusions: [
      "Roundtrip van transportation",
      "Van drivers food",
      "Matigol entrance fee",
      "All parking fee",
      "Local guide",
      "Travel Seekers guide",
      "Travel Seekers official sticker",
      "Travel Seekers treat",
    ],
    exclusions: ["Whole duration food", "Sidetrip entrance"],
    alsoOffer: true,
  },
  {
    id: "mindamora",
    name: "Mindamora Falls",
    tagline: "Difficulty 3/9: beginner-friendly",
    location: "Talakag, Bukidnon",
    type: "day",
    days: 1,
    durationLabel: "Day trip",
    price: 1580,
    reservation: 580,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Mindamora Falls", "Bolao Cold Spring Resort", "Sinulom Falls"],
    activities: ["Trekking", "Sightseeing", "Swimming"],
    inclusions: [
      "Van roundtrip transportation from Davao City (rental and gas)",
      "Mindamora Falls entrance fee",
      "Environmental fee",
      "Drone shots and pilot fee (FREE group drone shot; special requests, we can send package rates)",
      "Travel Seekers guide",
    ],
    exclusions: ["Bolao Cold Spring entrance fee", "Meals (breakfast and lunch)", "Monkey Trail (₱100)"],
  },
  {
    id: "pulag-pinatubo",
    name: "Mt. Pulag x Mt. Pinatubo",
    tagline: "Luzon adventure with Baguio City sidetrip",
    location: "Luzon",
    type: "overnight",
    days: null,
    durationLabel: "Multi-day (schedule confirmed upon booking)",
    price: 8780,
    reservation: 2500,
    payVia: "GCash, BDO, BPI",
    minPax: 12,
    destinations: ["Mt. Pulag", "Mt. Pinatubo", "Baguio City (sidetrip)"],
    inclusions: [
      "Roundtrip van transportation",
      "4x4 transportation (Mt. Pinatubo)",
      "Parking fee",
      "Van driver's food",
      "Mt. Pulag entrance fee",
      "Mt. Pinatubo permits and fees",
      "Local guide",
      "Travel Seekers guide",
      "Photographer",
      "3 hosted meals",
      "Homestay/accommodation on the 1st night",
    ],
    exclusions: ["Other meals", "Sidetrip entrance fees", "Roundtrip airfare"],
    alsoOffer: true,
  },
  {
    id: "lake-holon",
    name: "Lake Holon 2D1N",
    tagline: "The Crown Jewel of the South",
    location: "Lake Holon, South Cotabato",
    type: "overnight",
    days: 2,
    durationLabel: "2 days, 1 night",
    price: 3200,
    priceNote: "Tagum base: add ₱150 for transportation.",
    tagumExtra: 150,
    reservation: 1000,
    payVia: "GCash",
    minPax: 12,
    destinations: ["Lake Holon", "View-deck"],
    optional: ["Lake Outlet", "Lake Sebu"],
    inclusions: [
      "Round van trip transportation",
      "Permit and local guide fee",
      "2 hosted meals (Day 1 dinner and Day 2 breakfast)",
      "Ground fee",
      "Community and exit fee",
      "Drone shots (subject to availability)",
    ],
    exclusions: [
      "Motorcycle, ₱150 (optional)",
      "Boat to campsite, ₱60 (optional)",
      "Community toll fee, ₱20",
      "Souvenir/Holon shirt, TBA (optional)",
      "Tent, TBA (optional)",
      "Personal porter (optional, ₱30/kilo/way)",
      "Garbage fee, ₱30/kilo",
      "Fun rides at the lake",
      "Optional destinations fees",
    ],
  },
  {
    id: "mt-apo",
    name: "Mt. Apo via Sta. Cruz Trail",
    tagline: "2D1N all-inclusive: the highest peak in the Philippines",
    location: "Davao del Sur",
    type: "overnight",
    days: 2,
    durationLabel: "2 days, 1 night",
    price: 4800,
    reservationLabel: "Downpayment",
    reservation: 2000,
    payVia: "Required for slot reservation",
    minPax: 8,
    highlights: [
      "Tinikaran Camp 1 and 2",
      "Mt. Apo boulder face",
      "Whitesand E Camp",
      "Crater Lake",
      "3 Peaks (summit adventure)",
      "Experience the highest peak in the Philippines",
    ],
    destinations: ["Mt. Apo (Sta. Cruz Trail)"],
    inclusions: [
      "Transportation: Davao City pick-up/drop-off",
      "Climb permit and climb certificate",
      "Guide fee (experienced local guides)",
      "Environmental fee",
      "Logistic porter for group gear",
      "3 hosted meals (Day 1 dinner, Day 2 breakfast and lunch)",
      "Snacks for energy boosts",
    ],
    exclusions: [
      "Personal porter (optional, for personal gear)",
      "Trail foods / extra food cravings",
      "Meals not specified above",
    ],
    notes: ["Open to all joiners (fit for adventure).", "Base: Davao City."],
    whyJoin: [
      "Conquer the Philippines' highest peak!",
      "Breathtaking views of Crater Lake and boulder landscapes",
      "Experienced guides for safe adventure",
    ],
  },
];

const servicesList = [
  {
    id: "tour",
    icon: "luggage",
    title: "Tour Packages",
    text: "Organized travel packages to local and national destinations, including itineraries, activities, and travel arrangements.",
    pricing: "Varies depending on destination and package inclusions.",
  },
  {
    id: "planning",
    icon: "map",
    title: "Travel Planning and Itinerary",
    text: "Personalized travel plans, destination recommendations, and daily itineraries based on the customer's preferences, schedule, and budget.",
    pricing: "Available upon inquiry.",
  },
  {
    id: "transport",
    icon: "bus",
    title: "Transportation Arrangement",
    text: "Assistance in arranging transportation such as airport transfers, tourist vans, and other travel transportation needs.",
    pricing: "Depends on destination and transportation type.",
  },
  {
    id: "accommodation",
    icon: "hotel",
    title: "Accommodation Booking",
    text: "Assistance in booking hotels, resorts, inns, and other accommodations to provide travelers with comfortable and convenient places to stay during their trips.",
    pricing: "Varies depending on accommodation type, location, and duration of stay.",
  },
  {
    id: "flight",
    icon: "plane",
    title: "Flight Booking Assistance",
    text: "Help with searching, selecting, and booking domestic and international flights based on the traveler's preferred schedule, destination, and budget.",
    pricing: "Depends on airline, destination, travel dates, and ticket type.",
  },
  {
    id: "sightseeing",
    icon: "mountain",
    title: "Sightseeing and Tourist Activities",
    text: "Arrangements for sightseeing tours, guided excursions, outdoor activities, and visits to popular tourist attractions to make the travel experience more enjoyable and memorable.",
    pricing: "Depends on the activity, destination, and inclusions.",
  },
  {
    id: "support",
    icon: "headset",
    title: "Travel Assistance and Customer Support",
    text: "Provides guidance and assistance to travelers before and during their trip, including travel-related inquiries, booking concerns, itinerary adjustments, and other travel needs.",
    pricing: "Included in selected travel packages or available upon inquiry.",
  },
];

const peso = (n) => `₱${n.toLocaleString("en-PH")}`;

function addDays(dateStr, days) {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d;
}

function formatDate(d) {
  return d.toLocaleDateString("en-PH", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const inputClass =
  "w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/20";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-neutral-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}

function Block({ title, children }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">{title}</h4>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Bullets({ items, icon = "check", tone = "green" }) {
  const box =
    tone === "red"
      ? "bg-red-100 text-red-600"
      : tone === "blue"
      ? "bg-sky-100 text-sky-700"
      : "bg-green-100 text-green-700";
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-700">
          <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${box}`}>
            <Icon name={icon} size={12} strokeWidth={3.5} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Chip({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800 ring-1 ring-green-200">
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

const filters = [
  { id: "all", label: "All packages" },
  { id: "day", label: "Day trips" },
  { id: "overnight", label: "Overnight" },
];

export default function BookPage() {
  const [filter, setFilter] = useState("all");
  const [packageId, setPackageId] = useState(packages[0].id);
  const [pickup, setPickup] = useState("Davao");
  const [startDate, setStartDate] = useState("");
  const [hikers, setHikers] = useState(packages[0].minPax);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedServices, setSelectedServices] = useState(["tour"]);
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);
  const [minDate, setMinDate] = useState("");

  // Set after mount to avoid server/client date mismatch
  useEffect(() => {
    setMinDate(new Date().toISOString().slice(0, 10));
  }, []);

  const pkg = useMemo(() => packages.find((p) => p.id === packageId), [packageId]);
  const visiblePackages = filter === "all" ? packages : packages.filter((p) => p.type === filter);

  const includesTour = selectedServices.includes("tour");
  const chosenServices = servicesList.filter((s) => selectedServices.includes(s.id));
  const pickupExtra = pickup === "Tagum" && pkg.tagumExtra ? pkg.tagumExtra : 0;
  const pricePerHead = pkg.price + pickupExtra;
  const total = includesTour ? pricePerHead * hikers : 0;
  const reservationTotal = includesTour ? pkg.reservation * hikers : 0;
  const belowMin = hikers < pkg.minPax;
  const endDate = startDate && pkg.days ? addDays(startDate, pkg.days - 1) : null;
  const reservationLabel = pkg.reservationLabel || "Reservation";

  function choosePackage(id) {
    const next = packages.find((p) => p.id === id);
    setPackageId(id);
    setPickup("Davao");
    setHikers(next.minPax);
  }

  function toggleService(id) {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!selectedServices.length) next.services = "Choose at least one service.";
    if (!startDate) next.startDate = "Choose your start date.";
    if (!name.trim()) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid mobile number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // TODO: send this to your backend / database
    setBooking({
      reference: "TS-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      pkg,
      pickup: pkg.tagumExtra ? pickup : null,
      start: formatDate(new Date(startDate + "T00:00:00")),
      end: endDate ? formatDate(endDate) : "To be confirmed",
      hikers,
      total,
      reservationTotal,
      includesTour,
      services: chosenServices.map((x) => x.title),
      name,
      email,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setBooking(null);
    setStartDate("");
    setHikers(pkg.minPax);
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setSelectedServices(["tour"]);
  }

  return (
    <div className="text-neutral-900">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {booking ? (
          <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200">
            <h2 className="text-2xl font-bold">Booking request sent</h2>
            <p className="mt-2 text-neutral-600">
              Thanks, {booking.name}. We will email a confirmation to {booking.email}.
            </p>
            <dl className="mt-6 divide-y divide-neutral-200 text-sm">
              {[
                ["Reference", booking.reference],
                ["Package", booking.pkg.name],
                booking.pickup ? ["Pick-up base", booking.pickup] : null,
                ["Start", booking.start],
                ["End", booking.end],
                ["Number of pax", booking.hikers],
                ["Services", booking.services.join(", ")],
                [
                  "Estimated package price",
                  booking.includesTour ? peso(booking.total) : "Upon inquiry",
                ],
                [
                  `${booking.pkg.reservationLabel || "Reservation"} due`,
                  booking.includesTour ? peso(booking.reservationTotal) : "Upon inquiry",
                ],
              ]
                .filter(Boolean)
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="text-neutral-500">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
            </dl>
            <div className="mt-8 flex gap-3">
              <button
                onClick={reset}
                className="rounded-lg bg-green-700 px-5 py-2.5 font-medium text-white hover:bg-green-800"
              >
                Book another trip
              </button>
              <Link
                href="/"
                className="rounded-lg border border-neutral-300 px-5 py-2.5 font-medium hover:bg-neutral-100"
              >
                Back to home
              </Link>
            </div>
          </section>
        ) : (
          <>
            <h2 className="text-3xl font-bold tracking-tight text-black">Book your trip</h2>
            <p className="mt-2 max-w-2xl text-neutral-600">
              Choose a package, set your schedule and tell us how many are going. Rates are per head
              and apply to groups that meet the minimum number of pax.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
              <div className="space-y-10">
                {/* 1. Packages */}
                <section>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">Where do you want to go?</h3>
                    <div className="flex gap-2" role="group" aria-label="Filter packages">
                      {filters.map((f) => (
                        <button
                          type="button"
                          key={f.id}
                          onClick={() => setFilter(f.id)}
                          aria-pressed={filter === f.id}
                          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                            filter === f.id
                              ? "bg-green-700 text-white"
                              : "bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-green-50"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {visiblePackages.map((p) => {
                      const selected = p.id === packageId;
                      return (
                        <button
                          type="button"
                          key={p.id}
                          onClick={() => choosePackage(p.id)}
                          aria-pressed={selected}
                          className={`flex flex-col rounded-xl bg-white p-4 text-left ring-2 transition hover:-translate-y-0.5 ${
                            selected ? "ring-green-700 shadow-md" : "ring-neutral-200 hover:ring-neutral-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-sky-500 text-white">
                              <Icon name="mountain" size={22} />
                            </span>
                            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-700">
                              {p.type === "day" ? "Day trip" : "Overnight"}
                            </span>
                          </div>
                          <p className="mt-3 font-semibold text-black">{p.name}</p>
                          <p className="mt-0.5 text-sm text-neutral-500">{p.tagline}</p>
                          <p className="mt-3 text-sm font-semibold text-green-800">
                            {peso(p.price)} <span className="font-normal text-neutral-500">per head</span>
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 2. Package details */}
                <section
                  key={pkg.id}
                  className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-8"
                  aria-live="polite"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-green-700">
                        Package details
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-black">{pkg.name}</h3>
                      <p className="mt-1 text-neutral-600">
                        {pkg.tagline}
                        {pkg.location ? ` · ${pkg.location}` : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-800">{peso(pkg.price)}</p>
                      <p className="text-sm text-neutral-500">per head</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Chip icon="clock">{pkg.durationLabel}</Chip>
                    <Chip icon="users">Minimum of {pkg.minPax} pax for the regular rate</Chip>
                    <Chip icon="wallet">
                      {pkg.reservationLabel || "Reservation"}: {peso(pkg.reservation)}/head
                    </Chip>
                  </div>
                  {pkg.priceNote && (
                    <p className="mt-3 flex gap-2 text-sm text-amber-700">
                      <Icon name="info" size={16} className="mt-0.5 shrink-0" />
                      {pkg.priceNote}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-neutral-500">
                    {pkg.reservationLabel || "Reservation"} via {pkg.payVia}.
                  </p>

                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {pkg.highlights && (
                      <div className="md:col-span-2">
                        <Block title="Adventure highlights">
                          <Bullets items={pkg.highlights} icon="star" tone="blue" />
                        </Block>
                      </div>
                    )}
                    <Block title="Destinations">
                      <Bullets items={pkg.destinations} icon="pin" tone="blue" />
                    </Block>
                    {pkg.optional && (
                      <Block title="Optional sidetrips">
                        <Bullets items={pkg.optional} icon="pin" tone="blue" />
                      </Block>
                    )}
                    {pkg.activities && (
                      <Block title="Activities">
                        <Bullets items={pkg.activities} icon="check" tone="blue" />
                      </Block>
                    )}
                    <Block title="Inclusions">
                      <Bullets items={pkg.inclusions} />
                    </Block>
                    <Block title="Exclusions">
                      <Bullets items={pkg.exclusions} icon="x" tone="red" />
                    </Block>
                  </div>

                  {pkg.schedule && (
                    <div className="mt-6 rounded-xl bg-neutral-50 p-4 ring-1 ring-neutral-200">
                      <h4 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
                        Schedule
                      </h4>
                      <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
                        <div>
                          <dt className="text-neutral-500">Meet-up</dt>
                          <dd className="font-medium">{pkg.schedule.meetUp}</dd>
                        </div>
                        <div>
                          <dt className="text-neutral-500">Departure</dt>
                          <dd className="font-medium">{pkg.schedule.departure}</dd>
                        </div>
                        <div>
                          <dt className="text-neutral-500">Return</dt>
                          <dd className="font-medium">{pkg.schedule.returnTime}</dd>
                        </div>
                      </dl>
                    </div>
                  )}

                  {pkg.notes && (
                    <div className="mt-6">
                      <Block title="Booking details">
                        <Bullets items={pkg.notes} icon="info" tone="blue" />
                      </Block>
                    </div>
                  )}

                  {pkg.whyJoin && (
                    <div className="mt-6">
                      <Block title="Why join">
                        <Bullets items={pkg.whyJoin} icon="star" tone="blue" />
                      </Block>
                    </div>
                  )}

                  {pkg.alsoOffer && (
                    <p className="mt-6 rounded-xl bg-sky-50 p-4 text-sm text-sky-900 ring-1 ring-sky-200">
                      <strong>We also offer:</strong> {DRONE_NOTE}
                    </p>
                  )}
                </section>

                {/* 3. Services */}
                <section>
                  <h3 className="text-lg font-semibold">What services do you need?</h3>
                  <p className="mb-3 mt-1 text-sm text-neutral-600">Select all that apply.</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {servicesList.map((svc, i) => {
                      const checked = selectedServices.includes(svc.id);
                      return (
                        <label
                          key={svc.id}
                          className={`flex cursor-pointer gap-3 rounded-xl bg-white p-4 ring-2 transition ${
                            checked ? "ring-green-700" : "ring-neutral-200 hover:ring-neutral-300"
                          } ${i === servicesList.length - 1 ? "sm:col-span-2" : ""}`}
                        >
                          <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 shrink-0 accent-green-700"
                            checked={checked}
                            onChange={() => toggleService(svc.id)}
                          />
                          <span>
                            <span className="flex items-center gap-2 font-semibold">
                              <Icon name={svc.icon} size={20} className="shrink-0 text-green-700" />
                              {svc.title}
                            </span>
                            <span className="mt-1 block text-sm text-neutral-600">{svc.text}</span>
                            <span className="mt-2 block text-xs font-medium text-green-800">
                              Pricing: {svc.pricing}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.services && <p className="mt-2 text-sm text-red-600">{errors.services}</p>}
                </section>

                {/* 4. Schedule */}
                <section className="space-y-4">
                  <h3 className="text-lg font-semibold">Set your schedule</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Start date" error={errors.startDate}>
                      <input
                        type="date"
                        className={inputClass}
                        min={minDate}
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </Field>
                    <div>
                      <span className="mb-1 block text-sm font-medium text-neutral-700">End date</span>
                      <p className="rounded-lg bg-neutral-100 px-3 py-2.5 text-neutral-700">
                        {pkg.days
                          ? endDate
                            ? formatDate(endDate)
                            : `Set after you pick a start date (${pkg.durationLabel})`
                          : "To be confirmed"}
                      </p>
                    </div>
                    <Field label="Number of pax">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-label="Fewer pax"
                          onClick={() => setHikers((h) => Math.max(1, h - 1))}
                          className="h-11 w-11 rounded-lg border border-neutral-300 bg-white text-xl hover:bg-neutral-100"
                        >
                          −
                        </button>
                        <span className="w-10 text-center text-lg font-medium">{hikers}</span>
                        <button
                          type="button"
                          aria-label="More pax"
                          onClick={() => setHikers((h) => Math.min(60, h + 1))}
                          className="h-11 w-11 rounded-lg border border-neutral-300 bg-white text-xl hover:bg-neutral-100"
                        >
                          +
                        </button>
                      </div>
                      {belowMin && (
                        <span className="mt-2 block text-sm text-amber-700">
                          The regular rate needs at least {pkg.minPax} pax. We will send an updated quote
                          for smaller groups.
                        </span>
                      )}
                    </Field>
                    {pkg.tagumExtra ? (
                      <Field label="Pick-up base">
                        <select
                          className={inputClass}
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        >
                          <option value="Davao">Davao</option>
                          <option value="Tagum">Tagum (add {peso(pkg.tagumExtra)} per head)</option>
                        </select>
                      </Field>
                    ) : null}
                  </div>
                </section>

                {/* 5. Contact */}
                <section className="space-y-4">
                  <h3 className="text-lg font-semibold">Your details</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name}>
                      <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
                    </Field>
                    <Field label="Mobile number" error={errors.phone}>
                      <input
                        type="tel"
                        className={inputClass}
                        placeholder="09XX XXX XXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </Field>
                  </div>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      className={inputClass}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Field>
                  <Field label="Notes (optional)">
                    <textarea
                      rows={3}
                      className={inputClass}
                      placeholder="Medical conditions, dietary needs, optional sidetrips you want..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </Field>
                </section>
              </div>

              {/* Summary */}
              <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 lg:sticky lg:top-6">
                <h3 className="text-lg font-semibold">Trip summary</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Package</dt>
                    <dd className="text-right font-medium">{pkg.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Duration</dt>
                    <dd className="text-right font-medium">{pkg.durationLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Dates</dt>
                    <dd className="text-right font-medium">
                      {startDate
                        ? endDate
                          ? `${formatDate(new Date(startDate + "T00:00:00"))} to ${formatDate(endDate)}`
                          : `${formatDate(new Date(startDate + "T00:00:00"))} (end date to be confirmed)`
                        : "Not set"}
                    </dd>
                  </div>
                  {pkg.tagumExtra ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Pick-up base</dt>
                      <dd className="font-medium">{pickup}</dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Pax</dt>
                    <dd className="font-medium">
                      {hikers} × {peso(pricePerHead)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Services</dt>
                    <dd className="text-right font-medium">
                      {chosenServices.length
                        ? chosenServices.map((x) => x.title).join(", ")
                        : "None selected"}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 border-t border-neutral-200 pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium">Estimated package price</span>
                    <span className="text-2xl font-bold text-green-800">
                      {includesTour ? peso(total) : "Upon inquiry"}
                    </span>
                  </div>
                  {includesTour && (
                    <div className="mt-2 flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-neutral-500">{reservationLabel} due</span>
                      <span className="font-semibold">{peso(reservationTotal)}</span>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-xs text-neutral-500">
                  Prices for the other services depend on your choices and are confirmed after we review
                  your request.
                </p>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
                >
                  Request booking
                </button>
                <p className="mt-3 text-xs text-neutral-500">
                  You will not be charged yet. We confirm availability first.
                </p>
              </aside>
            </form>
          </>
        )}
      </main>
    </div>
  );
}