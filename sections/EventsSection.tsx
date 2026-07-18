"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Icon } from "@/components/ui/Icon";
import { events } from "@/data/events";

export default function EventsSection() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Celebrations, handled"
          title="Made For The Big Moments."
          description="Birthdays, anniversaries, team dinners and everything in between — reserve a corner or the whole terrace."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev, i) => (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              data-cursor="hover"
              className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7"
            >
              <SmartImage
                src={ev.image}
                alt={ev.title}
                fill
                sizes="(max-width: 768px) 90vw, 32vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
              <div className="relative">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full glass text-gold">
                  <Icon name={ev.icon} size={19} />
                </span>
                <h3 className="flex items-center gap-2 font-display text-2xl text-cream">
                  {ev.title}
                  <ArrowUpRight
                    size={18}
                    className="text-gold opacity-0 transition-all duration-300 group-hover:opacity-100"
                  />
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-grey">
                  {ev.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <MagneticButton href="/private-events" variant="gold">
            Plan Your Event
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
