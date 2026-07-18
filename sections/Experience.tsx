"use client";

import { motion } from "framer-motion";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Many moods, one address"
          title="A Different Evening Every Time."
          description="Indoors or under the stars, a quiet date or the whole crew — The Grey House rearranges itself around the night you're having."
        />

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              data-cursor="hover"
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl md:rounded-3xl"
            >
              <SmartImage
                src={exp.image}
                alt={exp.title}
                fill
                sizes="(max-width: 768px) 45vw, 22vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />

              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full glass text-gold">
                  <Icon name={exp.icon ?? "Sparkles"} size={18} />
                </span>
                <h3 className="font-display text-xl text-cream md:text-2xl">
                  {exp.title}
                </h3>
                <p className="mt-1 max-h-0 overflow-hidden font-body text-sm text-grey opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {exp.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
