import type { EventType } from "@/types";
import { ux } from "@/lib/images";

// Private events & celebrations offered at The Grey House.
export const events: EventType[] = [
  {
    id: "birthday",
    title: "Birthday Parties",
    description:
      "Balloon arches, a reserved terrace corner and a cake moment your guests will film. We handle the surprise, you take the credit.",
    image: ux("1530103862676-de8c9debad1d", 1000),
    icon: "Cake",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description:
      "Team dinners, product launches and off-sites with dedicated seating, projector-ready walls and set menus.",
    image: ux("1511795409834-ef04bbd61622", 1000),
    icon: "Briefcase",
  },
  {
    id: "kitty",
    title: "Kitty Parties",
    description:
      "A stylish afternoon setup for your circle — games, gossip, and a menu that flows all day.",
    image: ux("1555244162-803834f70033", 1000),
    icon: "Wine",
  },
  {
    id: "couple",
    title: "Couple Dinners",
    description:
      "Candle-soft corners, a curated tasting menu and a playlist made for two. Anniversaries handled with care.",
    image: ux("1414235077428-338989a2e8c0", 1000),
    icon: "Heart",
  },
  {
    id: "weekend",
    title: "Weekend Hangouts",
    description:
      "Reserve the lounge for the whole crew. Long tables, longer conversations, and food that keeps arriving.",
    image: ux("1554118811-1e0d58224f24", 1000),
    icon: "PartyPopper",
  },
  {
    id: "family",
    title: "Family Gatherings",
    description:
      "Festivals, reunions and milestone dinners — space for the whole family under one warm roof.",
    image: ux("1445116572660-236099ec97a0", 1000),
    icon: "Users",
  },
];
