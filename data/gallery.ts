import type { GalleryImage } from "@/types";
import { ux } from "@/lib/images";

// ---------------------------------------------------------------------------
// Food + ambience gallery. Categories power the filter bar on /gallery.
// `span` drives the masonry layout (tall / wide / normal).
// ---------------------------------------------------------------------------

export const galleryCategories = [
  "All",
  "North Indian",
  "Chinese",
  "Italian",
  "Snacks",
  "Desserts",
  "Coffee",
  "Mocktails",
  "Ambience",
] as const;

export const gallery: GalleryImage[] = [
  { id: "g1", src: ux("1631452180519-c014fe946bc7"), alt: "Paneer Angara in a fiery gravy", category: "North Indian", span: "tall" },
  { id: "g2", src: ux("1552332386-f8dd00dc2f85"), alt: "Molten cheese balls", category: "Snacks" },
  { id: "g3", src: ux("1513104890138-7c749659a591"), alt: "Wood-fired margherita pizza", category: "Italian", span: "wide" },
  { id: "g4", src: ux("1461023058943-07fcbe16d735"), alt: "Signature cold coffee", category: "Coffee" },
  { id: "g5", src: ux("1544145945-f90425340c7e"), alt: "Virgin mojito mocktail", category: "Mocktails", span: "tall" },
  { id: "g6", src: ux("1585032226651-759b368d7246"), alt: "Wok-tossed hakka noodles", category: "Chinese" },
  { id: "g7", src: ux("1562376552-0d160a2f238d"), alt: "Belgian waffles with berries", category: "Desserts" },
  { id: "g8", src: ux("1517248135467-4c7edcad34c4"), alt: "Warm cafe interior", category: "Ambience", span: "wide" },
  { id: "g9", src: ux("1567188040759-fb8a883dc6d8"), alt: "Tandoori paneer tikka", category: "North Indian" },
  { id: "g10", src: ux("1496116218417-1a781b1c416c"), alt: "Steamed tandoori momos", category: "Snacks", span: "tall" },
  { id: "g11", src: ux("1621996346565-e3dbc646d9a9"), alt: "Creamy white sauce pasta", category: "Italian" },
  { id: "g12", src: ux("1541167760496-1628856ab772"), alt: "Cappuccino with latte art", category: "Coffee" },
  { id: "g13", src: ux("1481833761820-0509d3217039"), alt: "Terrace under warm string lights", category: "Ambience", span: "tall" },
  { id: "g14", src: ux("1568901346375-23c9450c58cd"), alt: "Loaded mexican burger", category: "Snacks" },
  { id: "g15", src: ux("1552611052-33e04de081de"), alt: "Fiery schezwan noodles", category: "Chinese", span: "wide" },
  { id: "g16", src: ux("1606313564200-e75d5e30476c"), alt: "Sizzling brownie with ice cream", category: "Desserts" },
  { id: "g17", src: ux("1536935338788-846bb9981813"), alt: "Blue lagoon cooler", category: "Mocktails" },
  { id: "g18", src: ux("1600891964092-4316c288032e"), alt: "Honey chilli potato", category: "Chinese", span: "tall" },
  { id: "g19", src: ux("1565299624946-b28f40a0ae38"), alt: "Farmhouse loaded pizza", category: "Italian" },
  { id: "g20", src: ux("1578985545062-69928b1d9587"), alt: "Choco lava cake", category: "Desserts" },
  { id: "g21", src: ux("1554118811-1e0d58224f24"), alt: "Cosy corner seating", category: "Ambience", span: "wide" },
  { id: "g22", src: ux("1470337458703-46ad1756a187"), alt: "Overhead coffee flatlay", category: "Coffee", span: "tall" },
  { id: "g23", src: ux("1599487488170-d11ec9c172f0"), alt: "Grilled seekh kebabs", category: "North Indian" },
  { id: "g24", src: ux("1572490122747-3968b75cc699"), alt: "Oreo thick shake", category: "Mocktails" },
  { id: "g25", src: ux("1573080496219-bb080dd4f877"), alt: "Peri peri fries", category: "Snacks", span: "tall" },
  { id: "g26", src: ux("1585937421612-70a008356fbe"), alt: "Paneer lababdar", category: "North Indian" },
  { id: "g27", src: ux("1559339352-11d035aa65de"), alt: "Lounge seating at dusk", category: "Ambience", span: "wide" },
  { id: "g28", src: ux("1546833999-b9f581a1996d"), alt: "Dal makhani", category: "North Indian" },
  { id: "g29", src: ux("1563379926898-05f4575a45d8"), alt: "Mix sauce pasta", category: "Italian", span: "tall" },
  { id: "g30", src: ux("1517578239113-b03992dcdd25"), alt: "Belgian hot chocolate", category: "Coffee" },
  { id: "g31", src: ux("1569718212165-3a8278d5f624"), alt: "Chicken hakka noodles", category: "Chinese" },
  { id: "g32", src: ux("1528735602780-2552fd46c7af"), alt: "Cheese grilled sandwich", category: "Snacks", span: "wide" },
  { id: "g33", src: ux("1610057099443-fde8c4d50f91"), alt: "Chicken tikka platter", category: "North Indian", span: "tall" },
  { id: "g34", src: ux("1445116572660-236099ec97a0"), alt: "Table set for friends", category: "Ambience" },
  { id: "g35", src: ux("1541658016709-82535e94bc69"), alt: "KitKat shake", category: "Mocktails" },
  { id: "g36", src: ux("1550547660-d9450f859349"), alt: "Street-style kulcha burger", category: "Snacks" },
  { id: "g37", src: ux("1603133872878-684f208fb84b"), alt: "Paneer manchurian", category: "Chinese", span: "tall" },
  { id: "g38", src: ux("1533777324565-a040eb52facd"), alt: "Coffee and conversation", category: "Ambience", span: "wide" },
  { id: "g39", src: ux("1563379091339-03b21ab4a4f8"), alt: "Fragrant biryani", category: "North Indian" },
  { id: "g40", src: ux("1414235077428-338989a2e8c0"), alt: "Evening dining atmosphere", category: "Ambience", span: "tall" },
  { id: "g41", src: ux("1603894584373-5ac82b2ae398"), alt: "Chicken rara", category: "North Indian" },
  { id: "g42", src: ux("1578474846511-04ba529f0b88"), alt: "Dessert platter to share", category: "Desserts", span: "wide" },
];

// A curated subset for the home-page ambience strip.
export const ambienceGallery = gallery.filter((g) => g.category === "Ambience");
