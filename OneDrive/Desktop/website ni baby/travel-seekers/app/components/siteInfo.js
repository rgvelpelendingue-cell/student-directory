// Contact details used by the footer and the Contact page.
// TODO: replace the three social links with your real page links.
export const SITE = {
  name: "TRAVEL SEEKERS",
  tagline: "Your Journey, Our Passion!",
  email: "travelseekers@gmail.com",
  phone: "09827293023",
  phoneLink: "tel:+639827293023",
  address: "Bonifacio Street, Davao City",
  hours: "Monday–Saturday, 8:00 AM–5:00 PM",
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
};

export const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.address);
export const MAPS_EMBED =
  "https://www.google.com/maps?q=" + encodeURIComponent(SITE.address) + "&output=embed";