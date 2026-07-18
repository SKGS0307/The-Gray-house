import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import MenuClient from "./MenuClient";
import { ux } from "@/lib/images";

export const metadata: Metadata = {
  title: "Menu — Crafted For Every Craving",
  description:
    "Explore The Grey House menu — North Indian, Chinese, Italian, café classics, shakes, mocktails and desserts. Search, filter by veg/non-veg and find your next favourite.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="The Grey House Kitchen"
        title="Crafted For Every Craving."
        subtitle="Multi-cuisine plates, café classics and cold-pressed mocktails — search, filter and find your favourite."
        image={ux("1517248135467-4c7edcad34c4", 2000, 75)}
      />
      <MenuClient />
    </>
  );
}
