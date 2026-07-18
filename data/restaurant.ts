import type { OpeningHour } from "@/types";

// ---------------------------------------------------------------------------
// The single source of truth for restaurant identity, contact & metadata.
// Update values here and they propagate across the whole site + SEO schema.
// ---------------------------------------------------------------------------

export const restaurant = {
  name: "The Grey House",
  tagline: "Cafe • Terrace • Lounge",
  subBrand: "Grey Courtyard",
  legalName: "The Grey House Cafe",
  shortDescription:
    "A cafe, terrace and lounge in Rajendra Nagar, Bareilly — where every meal becomes a memory.",
  longDescription:
    "Perched on the third floor of Dua Tower, The Grey House is Bareilly's warm-lit escape — an open terrace under the stars, a cosy indoor cafe, and a lounge built for slow conversations. North Indian comfort, wok-tossed Chinese, hand-tossed Italian and café classics, served with unhurried hospitality.",

  // Contact & location
  phoneDisplay: "+91 97588 83331",
  phone: "+919758883331",
  whatsapp: "919758883331",
  email: "hello@thegreyhousebly.com",
  address: {
    line1: "3rd Floor, Dua Tower",
    line2: "Janakpuri, Rajendra Nagar",
    city: "Bareilly",
    state: "Uttar Pradesh",
    postalCode: "243122",
    country: "India",
    full: "3rd Floor, Dua Tower, Janakpuri, Rajendra Nagar, Bareilly, Uttar Pradesh 243122",
  },
  // Approx coordinates for Rajendra Nagar, Bareilly (replace with exact pin).
  geo: { lat: 28.3639, lng: 79.4304 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Grey+House+Cafe+Dua+Tower+Rajendra+Nagar+Bareilly",
  mapsEmbedQuery: "The Grey House Cafe Dua Tower Rajendra Nagar Bareilly",

  // Social
  socials: {
    instagram: "https://www.instagram.com/thegreyhouseblyy/",
    facebook: "https://www.facebook.com/thegreyhouseblyy/",
    google:
      "https://www.google.com/maps/search/?api=1&query=The+Grey+House+Cafe+Bareilly",
    zomato: "https://www.zomato.com/bareilly/the-grey-house-model-town",
  },

  // Reputation
  rating: 4.2,
  reviewCount: 1700,
  priceForTwo: 500,
  currency: "INR",
  cuisines: [
    "North Indian",
    "Chinese",
    "Italian",
    "Cafe",
    "Mughlai",
    "Fast Food",
    "Desserts",
  ],

  hoursLabel: "11:30 AM – 12:30 AM",
} as const;

export const openingHours: OpeningHour[] = [
  { day: "Monday", hours: "11:30 AM – 12:30 AM" },
  { day: "Tuesday", hours: "11:30 AM – 12:30 AM" },
  { day: "Wednesday", hours: "11:30 AM – 12:30 AM" },
  { day: "Thursday", hours: "11:30 AM – 12:30 AM" },
  { day: "Friday", hours: "11:30 AM – 12:30 AM" },
  { day: "Saturday", hours: "11:30 AM – 12:30 AM" },
  { day: "Sunday", hours: "11:30 AM – 12:30 AM" },
];

export const siteUrl = "https://thegreyhousebly.com";
