import type { MenuItem } from "@/types";
import { ux } from "@/lib/images";

// ---------------------------------------------------------------------------
// Digital menu. Prices reflect publicly listed values where available and are
// otherwise indicative placeholders — verify against the current in-house menu.
// Categories drive the filter chips on the /menu page.
// ---------------------------------------------------------------------------

export const menuCategories = [
  "All",
  "Cafe & Coffee",
  "Shakes & Mocktails",
  "Starters",
  "Chinese",
  "Italian",
  "North Indian",
  "Fast Food",
  "Desserts",
] as const;

export const dietFilters = ["All", "Veg", "Non-Veg"] as const;

export const menu: MenuItem[] = [
  // ---------------- Cafe & Coffee ----------------
  {
    id: "cold-coffee",
    name: "Signature Cold Coffee",
    description:
      "Slow-churned, double-shot cold coffee crowned with a whisper of cream. The house favourite for lazy afternoons.",
    price: 149,
    category: "Cafe & Coffee",
    diet: "veg",
    image: ux("1461023058943-07fcbe16d735", 900),
    tags: ["Best Seller"],
  },
  {
    id: "cappuccino",
    name: "Classic Cappuccino",
    description: "Espresso, steamed milk and a cocoa-dusted crown of microfoam.",
    price: 119,
    category: "Cafe & Coffee",
    diet: "veg",
    image: ux("1541167760496-1628856ab772", 900),
  },
  {
    id: "hazelnut-latte",
    name: "Hazelnut Latte",
    description: "Smooth espresso, warm milk and a nutty ribbon of hazelnut.",
    price: 139,
    category: "Cafe & Coffee",
    diet: "veg",
    image: ux("1470337458703-46ad1756a187", 900),
  },
  {
    id: "hot-chocolate",
    name: "Belgian Hot Chocolate",
    description: "Molten dark chocolate, steamed to a velvet finish.",
    price: 149,
    category: "Cafe & Coffee",
    diet: "veg",
    image: ux("1517578239113-b03992dcdd25", 900),
  },

  // ---------------- Shakes & Mocktails ----------------
  {
    id: "oreo-shake",
    name: "Oreo Thick Shake",
    description: "Cookies-and-cream blended thick, layered with crushed Oreo.",
    price: 169,
    category: "Shakes & Mocktails",
    diet: "veg",
    image: ux("1572490122747-3968b75cc699", 900),
    tags: ["Most Ordered"],
  },
  {
    id: "kitkat-shake",
    name: "KitKat Shake",
    description: "Chocolate shake folded with wafer crunch and a chocolate drizzle.",
    price: 179,
    category: "Shakes & Mocktails",
    diet: "veg",
    image: ux("1541658016709-82535e94bc69", 900),
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    description:
      "Muddled mint, lime and soda over crushed ice — bright, cold and endless.",
    price: 129,
    category: "Shakes & Mocktails",
    diet: "veg",
    image: ux("1544145945-f90425340c7e", 900),
    tags: ["Best Seller"],
  },
  {
    id: "blue-lagoon",
    name: "Blue Lagoon Cooler",
    description: "Blue curaçao soda, citrus and ice — a terrace-sunset in a glass.",
    price: 149,
    category: "Shakes & Mocktails",
    diet: "veg",
    image: ux("1536935338788-846bb9981813", 900),
  },

  // ---------------- Starters ----------------
  {
    id: "cheese-balls",
    name: "Molten Cheese Balls",
    description:
      "Golden-crumbed spheres with a molten cheese core. Impossible to share.",
    price: 189,
    category: "Starters",
    diet: "veg",
    image: ux("1552332386-f8dd00dc2f85", 900),
    tags: ["Best Seller"],
  },
  {
    id: "paneer-tikka",
    name: "Tandoori Paneer Tikka",
    description:
      "Char-kissed cottage cheese, smoked in the tandoor with peppers and onion.",
    price: 229,
    category: "Starters",
    diet: "veg",
    image: ux("1567188040759-fb8a883dc6d8", 900),
  },
  {
    id: "tandoori-momos",
    name: "Tandoori Momos",
    description: "Steamed dumplings glazed in spiced tandoori marinade, then fired.",
    price: 179,
    category: "Starters",
    diet: "veg",
    image: ux("1496116218417-1a781b1c416c", 900),
    tags: ["Chef Special"],
    spicy: true,
  },
  {
    id: "veg-seekh-kebab",
    name: "Veg Seekh Kebab",
    description: "Spiced garden kebabs, skewered and grilled to a smoky finish.",
    price: 199,
    category: "Starters",
    diet: "veg",
    image: ux("1599487488170-d11ec9c172f0", 900),
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    description:
      "Yoghurt-and-spice marinated chicken, blistered in the tandoor.",
    price: 259,
    category: "Starters",
    diet: "non-veg",
    image: ux("1610057099443-fde8c4d50f91", 900),
    tags: ["Best Seller"],
  },

  // ---------------- Chinese ----------------
  {
    id: "veg-hakka-noodles",
    name: "Veg Hakka Noodles",
    description: "Wok-tossed noodles, julienned vegetables and dark soy.",
    price: 179,
    category: "Chinese",
    diet: "veg",
    image: ux("1585032226651-759b368d7246", 900),
  },
  {
    id: "schezwan-noodles",
    name: "Schezwan Noodles",
    description: "Fiery schezwan-tossed noodles with a garlic-forward heat.",
    price: 189,
    category: "Chinese",
    diet: "veg",
    image: ux("1552611052-33e04de081de", 900),
    spicy: true,
  },
  {
    id: "honey-chilli-potato",
    name: "Honey Chilli Potato",
    description:
      "Crisp potato batons glazed sweet-and-spicy with sesame and spring onion.",
    price: 169,
    category: "Chinese",
    diet: "veg",
    image: ux("1600891964092-4316c288032e", 900),
    tags: ["Most Ordered"],
  },
  {
    id: "paneer-manchurian",
    name: "Paneer Manchurian",
    description: "Cottage cheese in a glossy, tangy Manchurian sauce.",
    price: 219,
    category: "Chinese",
    diet: "veg",
    image: ux("1603133872878-684f208fb84b", 900),
  },
  {
    id: "chicken-noodles",
    name: "Chicken Hakka Noodles",
    description: "Wok noodles tossed with shredded chicken and vegetables.",
    price: 199,
    category: "Chinese",
    diet: "non-veg",
    image: ux("1569718212165-3a8278d5f624", 900),
  },

  // ---------------- Italian ----------------
  {
    id: "white-sauce-pasta",
    name: "White Sauce Pasta",
    description:
      "Penne cloaked in a slow-cooked béchamel, herbs and parmesan snow.",
    price: 209,
    category: "Italian",
    diet: "veg",
    image: ux("1621996346565-e3dbc646d9a9", 900),
    tags: ["Best Seller"],
  },
  {
    id: "mix-sauce-pasta",
    name: "Mix Sauce Pasta",
    description: "The best of both worlds — creamy white meets tangy red.",
    price: 219,
    category: "Italian",
    diet: "veg",
    image: ux("1563379926898-05f4575a45d8", 900),
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    description: "Hand-tossed base, San-Marzano-style sauce, mozzarella, basil.",
    price: 249,
    category: "Italian",
    diet: "veg",
    image: ux("1513104890138-7c749659a591", 900),
  },
  {
    id: "veg-loaded-pizza",
    name: "Farmhouse Loaded Pizza",
    description: "A garden of vegetables over molten cheese on a crisp base.",
    price: 289,
    category: "Italian",
    diet: "veg",
    image: ux("1565299624946-b28f40a0ae38", 900),
  },

  // ---------------- North Indian ----------------
  {
    id: "paneer-angara",
    name: "Paneer Angara",
    description:
      "Smoke-finished cottage cheese in a deep, fiery tomato-onion gravy. Our signature.",
    price: 259,
    category: "North Indian",
    diet: "veg",
    image: ux("1631452180519-c014fe946bc7", 900),
    tags: ["Chef Special"],
    spicy: true,
  },
  {
    id: "paneer-lababdar",
    name: "Paneer Lababdar",
    description: "Silky tomato-cashew gravy, cubes of paneer, a swirl of cream.",
    price: 249,
    category: "North Indian",
    diet: "veg",
    image: ux("1585937421612-70a008356fbe", 900),
    tags: ["Best Seller"],
  },
  {
    id: "dal-makhani",
    name: "Dal Makhani",
    description: "Black lentils simmered overnight with butter and cream.",
    price: 219,
    category: "North Indian",
    diet: "veg",
    image: ux("1546833999-b9f581a1996d", 900),
  },
  {
    id: "chicken-rara",
    name: "Chicken Rara",
    description: "Double-cooked chicken in a rich, keema-laced Dilli-style gravy.",
    price: 289,
    category: "North Indian",
    diet: "non-veg",
    image: ux("1603894584373-5ac82b2ae398", 900),
  },

  // ---------------- Fast Food ----------------
  {
    id: "mexican-burger",
    name: "Mexican Burger",
    description:
      "Spiced patty, jalapeño, salsa and cheese stacked in a toasted brioche.",
    price: 159,
    category: "Fast Food",
    diet: "veg",
    image: ux("1568901346375-23c9450c58cd", 900),
    tags: ["Most Ordered"],
  },
  {
    id: "dilli-kulcha-burger",
    name: "Spicy Dilli Kulcha Burger",
    description: "A kulcha-bun burger with a fiery, street-style Dilli filling.",
    price: 99,
    category: "Fast Food",
    diet: "veg",
    image: ux("1550547660-d9450f859349", 900),
  },
  {
    id: "peri-peri-fries",
    name: "Peri Peri Fries",
    description: "Crisp fries dusted with smoky peri-peri and herbs.",
    price: 129,
    category: "Fast Food",
    diet: "veg",
    image: ux("1573080496219-bb080dd4f877", 900),
  },
  {
    id: "grilled-sandwich",
    name: "Cheese Grilled Sandwich",
    description: "Buttery grilled sandwich oozing with a three-cheese blend.",
    price: 139,
    category: "Fast Food",
    diet: "veg",
    image: ux("1528735602780-2552fd46c7af", 900),
  },

  // ---------------- Desserts ----------------
  {
    id: "waffles",
    name: "Belgian Waffles",
    description:
      "Golden waffles under a cascade of chocolate, berries and cream.",
    price: 189,
    category: "Desserts",
    diet: "veg",
    image: ux("1562376552-0d160a2f238d", 900),
    tags: ["Best Seller"],
  },
  {
    id: "sizzling-brownie",
    name: "Sizzling Brownie",
    description:
      "Warm walnut brownie, vanilla scoop and hot chocolate — on a sizzler.",
    price: 199,
    category: "Desserts",
    diet: "veg",
    image: ux("1606313564200-e75d5e30476c", 900),
    tags: ["Most Ordered"],
  },
  {
    id: "choco-lava",
    name: "Choco Lava Cake",
    description: "A dark chocolate dome with a molten, flowing centre.",
    price: 149,
    category: "Desserts",
    diet: "veg",
    image: ux("1578985545062-69928b1d9587", 900),
  },
];
