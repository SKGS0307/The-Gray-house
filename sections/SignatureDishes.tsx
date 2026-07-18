"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { DishCard } from "@/components/ui/DishCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { signatureDishes } from "@/data/signature-dishes";

export default function SignatureDishes() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Crafted for every craving"
          title="The Dishes That Define Us."
          description="From smoky Paneer Angara to molten cheese balls — the plates our guests order first, and remember longest."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {signatureDishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <MagneticButton href="/menu" variant="gold">
            See the Full Menu
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
