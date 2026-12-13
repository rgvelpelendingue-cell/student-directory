"use client";

import { useState } from "react";
import { Icon, FacebookIcon, InstagramIcon, TikTokIcon } from "../components/icons";
import { SITE, MAPS_LINK, MAPS_EMBED } from "../components/siteInfo";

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

function InfoRow({ icon, label, value, href }) {
  const body = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
        <Icon name={icon} size={22} />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-widest text-neutral-500">
          {label}
        </span>
        <span className="mt-0.5 block font-medium text-neutral-900">{value}</span>
      </span>
    </>
  );
  const cls = "flex items-center gap-4 rounded-xl p-2 -mx-2";
  return href ? (
    <a href={href} className={`${cls} transition hover:bg-green-50`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

const socials = [
  { name: "TRAVELSEEKERS Facebook Page", href: SITE.facebook, icon: <FacebookIcon size={30} /> },
  { name: "TRAVELSEEKERS Instagram", href: SITE.instagram, icon: <InstagramIcon size={30} /> },
  { name: "TRAVELSEEKERS TikTok", href: SITE.tiktok, icon: <TikTokIcon size={30} /> },
];

const ratingLabels = ["Poor", "Fair", "Good", "Very good", "Excellent"];

export default function ContactPage() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const shown = hover || rating;

  function handleSubmit(e) {
    e.preventDefault();
    if (!rating && !message.trim()) {
      setError("Please give a rating or write a message.");
      return;
    }
    setError("");

    // TODO: send this to your backend / email service
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setSent(false);
    setRating(0);
    setHover(0);
    setMessage("");
    setError("");
  }

  return (
    <div className="text-neutral-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-700 to-sky-600 text-white">
        <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium ring-1 ring-white/30">
            {SITE.name}
          </p>
          <h2 className="mt-5 text-5xl font-extrabold tracking-tight">Contact Us</h2>
          <p className="mt-3 text-xl font-semibold text-sky-200">{SITE.tagline}</p>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-green-50">
            We are here to help you plan your next adventure. Whether you&apos;re looking for a relaxing
            vacation, exciting destinations, or unforgettable travel experiences, feel free to contact
            us!
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* Left: information */}
          <div className="space-y-6">
            <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200">
              <h3 className="text-xl font-bold text-black">Our Contact Information</h3>
              <p className="mt-1 text-sm font-semibold text-green-700">{SITE.name}</p>
              <div className="mt-5 space-y-3">
                <InfoRow icon="mail" label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
                <InfoRow icon="phone" label="Phone Number" value={SITE.phone} href={SITE.phoneLink} />
                <InfoRow icon="pin" label="Location" value={SITE.address} href={MAPS_LINK} />
                <InfoRow icon="clock" label="Business Hours" value={SITE.hours} />
              </div>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200">
              <h3 className="text-xl font-bold text-black">Connect With Us</h3>
              <ul className="mt-4 space-y-2">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 rounded-xl p-2 -mx-2 font-medium text-neutral-900 transition hover:bg-green-50"
                    >
                      {s.icon}
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right: feedback */}
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-8">
            {sent ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <Icon name="check" size={32} strokeWidth={3} />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-black">Thank you for your feedback</h3>
                <p className="mx-auto mt-2 max-w-md text-neutral-600">
                  We read every message and rating, and we use them to make Travel Seekers better.
                </p>
                {rating > 0 && (
                  <p className="mt-4 flex items-center justify-center gap-1" aria-label={`${rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Icon
                        key={n}
                        name="star"
                        size={26}
                        className={n <= rating ? "fill-amber-400 text-amber-400" : "text-neutral-300"}
                      />
                    ))}
                  </p>
                )}
                <button
                  onClick={reset}
                  className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-black">Share your experience</h3>
                <p className="mt-1 text-neutral-600">
                  Tell us about your trip with Travel Seekers. Leave a rating, a message, or a complaint
                  about your experience so we can serve you better. You don&apos;t need to enter your name
                  or email.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                  {/* Rating */}
                  <div>
                    <span className="mb-2 block text-sm font-medium text-neutral-700">
                      Your rating of Travel Seekers
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Rating from 1 to 5 stars"
                      className="flex items-center gap-1"
                      onMouseLeave={() => setHover(0)}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          type="button"
                          key={n}
                          role="radio"
                          aria-checked={rating === n}
                          aria-label={`${n} star${n > 1 ? "s" : ""}: ${ratingLabels[n - 1]}`}
                          onMouseEnter={() => setHover(n)}
                          onClick={() => setRating(rating === n ? 0 : n)}
                          className="rounded-md p-1 transition hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                        >
                          <Icon
                            name="star"
                            size={38}
                            strokeWidth={1.75}
                            className={
                              n <= shown ? "fill-amber-400 text-amber-400" : "text-neutral-300"
                            }
                          />
                        </button>
                      ))}
                      <span className="ml-3 text-sm font-medium text-neutral-600">
                        {shown ? `${shown}/5: ${ratingLabels[shown - 1]}` : "Tap a star to rate"}
                      </span>
                    </div>
                  </div>

                  {/* Message */}
                  <Field label="Message, feedback or complaint about your experience">
                    <textarea
                      rows={7}
                      className={inputClass}
                      placeholder="What went well? What can we do better?"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError("");
                      }}
                    />
                  </Field>

                  {error && <p className="text-sm text-red-600">{error}</p>}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
                  >
                    <Icon name="send" size={18} />
                    Send feedback
                  </button>
                </form>
              </>
            )}
          </section>
        </div>

        {/* Location */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-black">Our Location</h3>
              <p className="mt-1 text-neutral-600">
                <span className="font-medium text-neutral-900">Office Address:</span> {SITE.address}
              </p>
            </div>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
            >
              <Icon name="pin" size={18} />
              Open in Google Maps
            </a>
          </div>
          <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-neutral-200">
            <iframe
              title="Map of the Travel Seekers office"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0"
            />
          </div>
        </section>
      </main>
    </div>
  );
}