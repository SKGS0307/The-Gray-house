"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { features } from "@/data/experiences";

export default function WhyLoveUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-gold/5 blur-[130px]" />
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Why Bareilly keeps coming back"
          title="Little Reasons, Loved By Many."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              data-cursor="hover"
              className="group relative overflow-hidden rounded-3xl border border-white/5 bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/30"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-all duration-500 group-hover:bg-gold/20" />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                <Icon name={f.icon} size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl text-cream">{f.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-grey">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
