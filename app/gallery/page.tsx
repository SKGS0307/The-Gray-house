import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import GalleryClient from "./GalleryClient";
import { ux } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery — A Feast For The Eyes",
  description:
    "Step inside The Grey House. Browse our food, terrace, lounge and ambience gallery — the corners of Bareilly worth photographing.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Every corner, a picture"
        title="A Feast For The Eyes."
        subtitle="Food that photographs as well as it tastes — and a terrace that turns golden at dusk."
        image={ux("1481833761820-0509d3217039", 2000, 75)}
      />
      <GalleryClient />
    </>
  );
}
