import type { SignatureDish } from "@/types";
import { ux } from "@/lib/images";

// Hand-picked hero dishes for the "Signature" showcase on the home page.
export const signatureDishes: SignatureDish[] = [
  {
    id: "paneer-angara",
    name: "Paneer Angara",
    description:
      "Smoke-finished cottage cheese in a deep, fiery tomato gravy. The dish Bareilly keeps coming back for.",
    category: "North Indian",
    price: 259,
    image: ux("1631452180519-c014fe946bc7", 1100),
    badge: "Chef Special",
  },
  {
    id: "cheese-balls",
    name: "Molten Cheese Balls",
    description:
      "Golden-crumbed on the outside, a slow river of cheese within.",
    category: "Starters",
    price: 189,
    image: ux("1552332386-f8dd00dc2f85", 1100),
    badge: "Best Seller",
  },
  {
    id: "white-sauce-pasta",
    name: "White Sauce Pasta",
    description: "Penne in a slow-cooked béchamel, herbs and parmesan snow.",
    category: "Italian",
    price: 209,
    image: ux("1621996346565-e3dbc646d9a9", 1100),
    badge: "Most Loved",
  },
  {
    id: "tandoori-momos",
    name: "Tandoori Momos",
    description: "Steamed, marinated, then fired — the terrace's favourite bite.",
    category: "Starters",
    price: 179,
    image: ux("1496116218417-1a781b1c416c", 1100),
    badge: "Chef Special",
  },
  {
    id: "cold-coffee",
    name: "Signature Cold Coffee",
    description: "Double-shot, slow-churned, crowned with cream.",
    category: "Cafe",
    price: 149,
    image: ux("1461023058943-07fcbe16d735", 1100),
    badge: "Best Seller",
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    description: "Muddled mint, lime and soda — a terrace-sunset in a glass.",
    category: "Mocktails",
    price: 129,
    image: ux("1544145945-f90425340c7e", 1100),
    badge: "Most Ordered",
  },
  {
    id: "mexican-burger",
    name: "Mexican Burger",
    description: "Spiced patty, jalapeño, salsa and cheese in toasted brioche.",
    category: "Fast Food",
    price: 159,
    image: ux("1568901346375-23c9450c58cd", 1100),
    badge: "Most Ordered",
  },
  {
    id: "sizzling-brownie",
    name: "Sizzling Brownie",
    description: "Warm brownie, vanilla scoop, hot chocolate — served sizzling.",
    category: "Desserts",
    price: 199,
    image: ux("1606313564200-e75d5e30476c", 1100),
    badge: "Best Seller",
  },
];

// The three "Chef's Recommendation" cards.
export const chefsPicks: SignatureDish[] = [
  {
    id: "todays-special",
    name: "Paneer Angara",
    description:
      "Today's table is set for our smoky signature — plated with butter naan and a cooling raita.",
    category: "Today's Special",
    price: 259,
    image: ux("1631452180519-c014fe946bc7", 1200),
    badge: "Today's Special",
  },
  {
    id: "chef-special",
    name: "Tandoori Platter",
    description:
      "A grazing board from the tandoor — paneer tikka, seekh, momos and chutneys.",
    category: "Chef Special",
    price: 449,
    image: ux("1599487488170-d11ec9c172f0", 1200),
    badge: "Chef Special",
  },
  {
    id: "best-seller",
    name: "Loaded Farmhouse Pizza",
    description:
      "Hand-tossed, garden-loaded, cheese-pulled — the terrace's most-ordered pie.",
    category: "Best Seller",
    price: 289,
    image: ux("1565299624946-b28f40a0ae38", 1200),
    badge: "Best Seller",
  },
];
