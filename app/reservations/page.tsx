import type { Metadata } from "next";
import { Clock, MapPin, Phone, Star } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import ReservationForm from "./ReservationForm";
import { restaurant } from "@/data/restaurant";
import { ux } from "@/lib/images";

export const metadata: Metadata = {
  title: "Reservations — Book Your Table",
  description:
    "Reserve a table at The Grey House, Rajendra Nagar, Bareilly. Terrace, lounge or a quiet corner — book online in seconds.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        eyebrow="We've saved you a seat"
        title="Reserve Your Evening."
        subtitle="Tell us when you're coming — we'll have the good seats ready."
        image={ux("1414235077428-338989a2e8c0", 2000, 75)}
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="container-luxe grid gap-10 lg:grid-cols-5">
          {/* Info column */}
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className="font-display text-3xl text-cream md:text-4xl">
                A table at The Grey House
              </h2>
              <p className="mt-4 font-accent text-lg leading-relaxed text-grey">
                Weekends fill fast, especially the terrace. Book ahead and let us
                turn an ordinary evening into something you&apos;ll talk about.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-5">
              {[
                { icon: MapPin, label: "Where", value: restaurant.address.full },
                { icon: Clock, label: "Open", value: `Daily · ${restaurant.hoursLabel}` },
                { icon: Phone, label: "Call", value: restaurant.phoneDisplay, href: `tel:${restaurant.phone}` },
                { icon: Star, label: "Rated", value: `${restaurant.rating}★ · ${restaurant.reviewCount}+ reviews` },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 rounded-2xl border border-white/5 bg-surface p-5">
                  <Icon className="mt-0.5 shrink-0 text-gold" size={20} />
                  <div>
                    <p className="font-body text-[11px] uppercase tracking-luxe text-gold">
                      {label}
                    </p>
                    {href ? (
                      <a href={href} className="font-body text-sm text-cream hover:text-gold">
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-sm text-cream">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-3">
            <ReservationForm />
          </div>
        </div>
      </section>
    </>
  );
}
