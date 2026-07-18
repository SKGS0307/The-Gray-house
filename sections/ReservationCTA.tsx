"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TextReveal } from "@/components/ui/Reveal";
import { restaurant } from "@/data/restaurant";
import { ux } from "@/lib/images";

export default function ReservationCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <motion.div style={{ y }} className="absolute -inset-y-16 inset-x-0">
        <Image
          src={ux("1600891964092-4316c288032e", 2000, 75)}
          alt="Reserve a table at The Grey House"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-ink/80" />

      <div className="container-luxe relative z-10 text-center">
        <p className="eyebrow mb-5">Your table is waiting</p>
        <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] text-balance text-cream md:text-6xl">
          <TextReveal text="Come For The Food. Stay For The Evening." />
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-accent text-xl text-grey">
          Book in seconds. We&apos;ll have the good seats ready — terrace, lounge,
          or a quiet corner for two.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton href="/reservations" variant="gold">
            Reserve a Table
          </MagneticButton>
          <MagneticButton href={`tel:${restaurant.phone}`} variant="glass" external>
            Call {restaurant.phoneDisplay}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
