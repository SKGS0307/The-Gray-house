"use client";

import { motion } from "framer-motion";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { gallery } from "@/data/gallery";

// Cinematic ambience preview — a curated strip that links to the full gallery.
const shots = gallery.filter((g) => g.category === "Ambience").slice(0, 5);

export default function AmbienceStrip() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="The room, the light, the terrace"
          title="An Atmosphere You'll Photograph."
          description="Soft light, warm wood and a terrace that turns golden at sunset."
        />

        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
          {shots.map((shot, i) => (
            <motion.div
              key={shot.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              data-cursor="hover"
              className={`group relative overflow-hidden rounded-2xl md:rounded-3xl ${
                i === 0
                  ? "col-span-2 row-span-2 aspect-square md:aspect-auto"
                  : "aspect-square"
              }`}
            >
              <SmartImage
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 45vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/0" />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <MagneticButton href="/gallery" variant="outline">
            View Full Gallery
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
