import type { ExperienceCard, Feature } from "@/types";
import { ux } from "@/lib/images";

// The "Experience" cards — the many moods of The Grey House.
export const experiences: ExperienceCard[] = [
  {
    id: "indoor",
    title: "Indoor Dining",
    description: "Warm-lit tables and soft acoustics for unhurried meals.",
    image: ux("1517248135467-4c7edcad34c4", 900),
    icon: "UtensilsCrossed",
  },
  {
    id: "terrace",
    title: "Open Terrace",
    description: "Dine beneath string lights and a Bareilly sky.",
    image: ux("1481833761820-0509d3217039", 900),
    icon: "Sun",
  },
  {
    id: "lounge",
    title: "The Lounge",
    description: "Low seating, good music, slower evenings.",
    image: ux("1559339352-11d035aa65de", 900),
    icon: "Sofa",
  },
  {
    id: "birthday",
    title: "Birthday Parties",
    description: "Surprise setups, cakes and a table that feels like yours.",
    image: ux("1530103862676-de8c9debad1d", 900),
    icon: "Cake",
  },
  {
    id: "family",
    title: "Family Dining",
    description: "Big tables, bigger plates, room for everyone.",
    image: ux("1445116572660-236099ec97a0", 900),
    icon: "Users",
  },
  {
    id: "romantic",
    title: "Romantic Dates",
    description: "Quiet corners and candle-soft light for two.",
    image: ux("1414235077428-338989a2e8c0", 900),
    icon: "Heart",
  },
  {
    id: "late-night",
    title: "Late Night Cafe",
    description: "Coffee and comfort food till half past midnight.",
    image: ux("1533777324565-a040eb52facd", 900),
    icon: "Moon",
  },
  {
    id: "weekend",
    title: "Weekend Hangouts",
    description: "Where the whole crew ends up on a Saturday.",
    image: ux("1554118811-1e0d58224f24", 900),
    icon: "PartyPopper",
  },
];

// "Why people love us" — feature badges.
export const features: Feature[] = [
  { id: "rating", title: "4.2★ Google Rating", description: "Loved by over 1,700 guests across Bareilly.", icon: "Star" },
  { id: "reviews", title: "1700+ Reviews", description: "A reputation built one happy table at a time.", icon: "MessageSquareQuote" },
  { id: "insta", title: "Instagram Worthy", description: "Corners designed to be photographed and shared.", icon: "Camera" },
  { id: "staff", title: "Friendly Staff", description: "Warm, attentive service that remembers your order.", icon: "HandHeart" },
  { id: "fresh", title: "Fresh Ingredients", description: "Cooked to order, never sitting under a lamp.", icon: "Leaf" },
  { id: "terrace", title: "Open Terrace", description: "The best seats in the city are under the stars.", icon: "Sun" },
  { id: "value", title: "Affordable Luxury", description: "A premium evening that respects your budget.", icon: "BadgeIndianRupee" },
  { id: "ambience", title: "Premium Ambience", description: "Soft light, curated music, considered design.", icon: "Sparkles" },
  { id: "food", title: "Delicious Food", description: "Multi-cuisine plates that keep guests returning.", icon: "UtensilsCrossed" },
];
