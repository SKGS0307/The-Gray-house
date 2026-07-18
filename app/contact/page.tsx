import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { restaurant, openingHours } from "@/data/restaurant";
import { ux } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact — Say Hello",
  description:
    "Get in touch with The Grey House, Rajendra Nagar, Bareilly. Call, WhatsApp, directions and opening hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    restaurant.mapsEmbedQuery
  )}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow="Come say hello"
        title="Find Us. Call Us. Visit Us."
        subtitle="Third floor of Dua Tower — the warm light you can see from the street."
        image={ux("1533777324565-a040eb52facd", 2000, 75)}
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="container-luxe grid gap-10 lg:grid-cols-2">
          {/* Details */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <h2 className="font-display text-3xl text-cream md:text-4xl">
                We&apos;d love to have you over.
              </h2>
            </Reveal>

            {[
              { icon: MapPin, label: "Address", value: restaurant.address.full },
              { icon: Phone, label: "Phone", value: restaurant.phoneDisplay, href: `tel:${restaurant.phone}` },
              { icon: Mail, label: "Email", value: restaurant.email, href: `mailto:${restaurant.email}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <Reveal key={label}>
                <div className="flex gap-4 rounded-2xl border border-white/5 bg-surface p-6">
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
              </Reveal>
            ))}

            {/* Hours */}
            <Reveal>
              <div className="rounded-2xl border border-white/5 bg-surface p-6">
                <div className="flex items-center gap-3">
                  <Clock className="text-gold" size={20} />
                  <p className="font-body text-[11px] uppercase tracking-luxe text-gold">
                    Opening Hours
                  </p>
                </div>
                <ul className="mt-4 grid gap-2">
                  {openingHours.map((o) => (
                    <li
                      key={o.day}
                      className="flex justify-between font-body text-sm text-grey"
                    >
                      <span>{o.day}</span>
                      <span className="text-cream">{o.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-body text-sm font-medium text-ink transition-colors hover:bg-gold-soft sm:col-span-1"
              >
                <Navigation size={16} /> Directions
              </a>
              {[
                { href: `https://wa.me/${restaurant.whatsapp}`, Icon: FaWhatsapp, label: "WhatsApp" },
                { href: restaurant.socials.instagram, Icon: FaInstagram, label: "Instagram" },
                { href: restaurant.socials.facebook, Icon: FaFacebookF, label: "Facebook" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center gap-2 rounded-full glass px-5 py-3.5 font-body text-sm text-cream transition-colors hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Map */}
          <Reveal>
            <div className="relative h-full min-h-[440px] overflow-hidden rounded-[2rem] border border-white/10">
              <iframe
                title="The Grey House location"
                src={mapSrc}
                className="h-full min-h-[440px] w-full grayscale-[0.3] contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
