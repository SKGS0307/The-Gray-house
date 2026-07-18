"use client";

import { motion } from "framer-motion";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatPrice } from "@/lib/utils";
import { chefsPicks } from "@/data/signature-dishes";

export default function ChefRecommendation() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="From the pass, with love"
          title="The Chef Recommends."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {chefsPicks.map((pick, i) => (
            <motion.article
              key={pick.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              data-cursor="hover"
              className="group relative overflow-hidden rounded-[2rem] bg-surface shadow-float"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <SmartImage
                  src={pick.image}
                  alt={pick.name}
                  fill
                  sizes="(max-width: 1024px) 90vw, 32vw"
                  className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-gold px-4 py-1.5 font-body text-[10px] uppercase tracking-wider text-ink">
                  {pick.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-cream">{pick.name}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-grey">
                  {pick.description}
                </p>
                {pick.price != null && (
                  <p className="mt-4 font-accent text-xl text-gold">
                    {formatPrice(pick.price)}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
