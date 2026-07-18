"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ux } from "@/lib/images";

const moments = [
  "Friends who lose track of time.",
  "Family dinners that run long.",
  "Birthday candles on the terrace.",
  "Late-night coffee and confessions.",
  "Romantic evenings under string lights.",
  "Weekend brunches worth waking up for.",
];

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="story" className="relative overflow-hidden bg-ink py-24 md:py-36">
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Images */}
        <div ref={ref} className="relative order-2 lg:order-1">
          <motion.div
            style={{ y }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-float"
          >
            <Image
              src={ux("1517248135467-4c7edcad34c4", 1000)}
              alt="Warm evening inside The Grey House"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute -bottom-8 -right-4 hidden aspect-square w-44 overflow-hidden rounded-2xl border-4 border-ink shadow-float sm:block md:w-52"
          >
            <Image
              src={ux("1481833761820-0509d3217039", 600)}
              alt="Terrace lights at The Grey House"
              fill
              sizes="200px"
              className="object-cover"
            />
          </motion.div>

          <div className="absolute -left-6 -top-6 hidden rounded-2xl glass-dark px-5 py-4 shadow-float md:block">
            <p className="font-display text-3xl text-gold">4.2★</p>
            <p className="font-body text-xs text-grey">1700+ happy guests</p>
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <span className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gold/60" /> Where every visit becomes a memory
          </span>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] text-cream md:text-6xl">
            <TextReveal text="Every Meal Has A Story." />
          </h2>

          <Reveal delay={0.1}>
            <p className="mt-7 font-accent text-xl leading-relaxed text-grey md:text-2xl">
              Some places serve food. The Grey House serves the evenings you
              remember. Three floors up, past the noise of Rajendra Nagar, the
              city softens into warm light, low music and the smell of something
              good arriving at your table.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 font-body text-base leading-relaxed text-grey">
              We built a room for the in-between moments — the ones that never
              make it to a calendar but somehow become the whole point. Pull up a
              chair. Stay a little longer than you planned.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {moments.map((m, i) => (
              <motion.li
                key={m}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 font-body text-sm text-cream/90"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {m}
              </motion.li>
            ))}
          </ul>

          <div className="mt-10">
            <MagneticButton href="/about" variant="outline">
              Read Our Story
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
