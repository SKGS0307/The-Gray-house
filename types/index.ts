// ---------------------------------------------------------------------------
// Shared domain types for The Grey House.
// Keeping these here means data files stay strongly typed and CMS-ready.
// ---------------------------------------------------------------------------

export type Cuisine =
  | "North Indian"
  | "Chinese"
  | "Italian"
  | "Cafe"
  | "Mughlai"
  | "Desserts"
  | "Beverages"
  | "Mocktails";

export type DietType = "veg" | "non-veg";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number | null;
  category: string;
  diet: DietType;
  image?: string;
  tags?: string[]; // e.g. "Chef Special", "Best Seller", "Most Ordered"
  spicy?: boolean;
}

export interface SignatureDish {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number | null;
  image: string;
  badge?: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  source?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  span?: "tall" | "wide" | "normal";
}

export interface ExperienceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  icon?: string;
}

export interface EventType {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
}

export interface NavLink {
  label: string;
  href: string;
}
