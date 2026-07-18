import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SmartImage } from "@/components/ui/SmartImage";
import { Icon } from "@/components/ui/Icon";
import { events } from "@/data/events";
import { ux } from "@/lib/images";

export const metadata: Metadata = {
  title: "Private Events — Celebrations, Handled",
  description:
    "Host birthdays, anniversaries, kitty parties and corporate dinners at The Grey House, Bareilly. Reserve a corner or the whole terrace.",
  alternates: { canonical: "/private-events" },
};

const inclusions = [
  "Reserved terrace or lounge area",
  "Custom décor & balloon setups",
  "Personalised cake arrangements",
  "Curated set menus for groups",
  "Dedicated service staff",
  "Music & playlist requests",
];

export default function PrivateEventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Celebrations, elevated"
        title="Made For The Big Moments."
        subtitle="From intimate anniversaries to full-terrace takeovers — we handle the details, you make the memories."
        image={ux("1530103862676-de8c9debad1d", 2000, 75)}
      />

      {/* Event types */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="What we host"
            title="Every Occasion Has A Home Here."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((ev, i) => (
              <Reveal key={ev.id} delay={(i % 3) * 0.08}>
                <article className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7">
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
                    <h3 className="font-display text-2xl text-cream">{ev.title}</h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-grey">
                      {ev.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions + CTA */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-float">
              <SmartImage
                src={ux("1555244162-803834f70033", 1100)}
                alt="A celebration set up at The Grey House"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Everything included"
              title="We Bring The Setup. You Bring The People."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {inclusions.map((inc, i) => (
                <Reveal key={inc} delay={i * 0.06}>
                  <li className="flex items-center gap-3 font-body text-sm text-cream/90">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <Check size={13} />
                    </span>
                    {inc}
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <MagneticButton href="/reservations" variant="gold">
                Enquire & Book
              </MagneticButton>
              <MagneticButton href="/contact" variant="outline">
                Talk To Our Team
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
