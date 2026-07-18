import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Icon } from "@/components/ui/Icon";
import { restaurant } from "@/data/restaurant";
import { ux } from "@/lib/images";

export const metadata: Metadata = {
  title: "About — The Place Where Conversations Begin",
  description:
    "The story of The Grey House — a cafe, terrace and lounge in Rajendra Nagar, Bareilly, built for the evenings you remember.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: "Leaf", title: "Cooked To Order", text: "Nothing sits under a lamp. Every plate leaves the pass fresh." },
  { icon: "HandHeart", title: "Warm Hospitality", text: "Service that remembers your name and your usual order." },
  { icon: "Sparkles", title: "Considered Design", text: "Soft light, curated music and corners made to be photographed." },
  { icon: "BadgeIndianRupee", title: "Honest Pricing", text: "A premium evening that still respects your budget." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Where Conversations Begin."
        subtitle="Three floors above Rajendra Nagar, we built a room for the moments in between."
        image={ux("1559339352-11d035aa65de", 2000, 75)}
      />

      {/* Narrative */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-float">
              <Image
                src={ux("1517248135467-4c7edcad34c4", 1000)}
                alt="Inside The Grey House"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl glass-dark px-6 py-5 shadow-float md:block">
              <p className="font-display text-4xl text-gold">Est.</p>
              <p className="font-body text-xs text-grey">Bareilly&apos;s terrace escape</p>
            </div>
          </div>

          <div>
            <span className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" /> The Grey House
            </span>
            <h2 className="mt-6 font-display text-4xl leading-tight text-cream md:text-5xl">
              <TextReveal text="A Room Built For Belonging." />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 font-accent text-xl leading-relaxed text-grey">
                We started with a simple idea: Bareilly deserved a place that felt
                like an evening out and a night in at the same time. Warm enough to
                linger, beautiful enough to celebrate, easy enough to become your
                regular.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 font-body text-base leading-relaxed text-grey">
                So we took the third floor of Dua Tower and opened it to the sky.
                Indoors, warm light and low music. Outdoors, a terrace strung with
                lights where the city hums below. And a kitchen that refuses to
                choose between comfort food and craft — North Indian, Chinese,
                Italian and café classics, all made to order.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-5 font-body text-base leading-relaxed text-grey">
                Today, over {restaurant.reviewCount} guests have rated us{" "}
                {restaurant.rating}★. But the number we care about is smaller: the
                one table that came for a coffee and stayed till closing.
              </p>
            </Reveal>
            <div className="mt-9">
              <MagneticButton href="/reservations" variant="gold">
                Reserve a Table
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow="What we believe" title="Small Things, Done Well." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-white/5 bg-ink p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon name={v.icon} size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-cream">{v.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-grey">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container-luxe grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: `${restaurant.rating}★`, label: "Google Rating" },
            { value: `${restaurant.reviewCount}+`, label: "Happy Reviews" },
            { value: "7", label: "Cuisines Served" },
            { value: "till 12:30", label: "Open Late, Daily" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-display text-4xl text-gradient-gold md:text-6xl">
                  {s.value}
                </p>
                <p className="mt-2 font-body text-xs uppercase tracking-luxe text-grey">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
