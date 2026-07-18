"use client";

import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { restaurant, openingHours } from "@/data/restaurant";

export default function LocationSection() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    restaurant.mapsEmbedQuery
  )}&output=embed`;

  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Find your table"
          title="Third Floor, Above The City."
          align="left"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Map */}
          <div className="relative order-2 h-[380px] overflow-hidden rounded-[2rem] border border-white/10 lg:order-1 lg:col-span-3 lg:h-auto">
            <iframe
              title="The Grey House location map"
              src={mapSrc}
              className="h-full min-h-[380px] w-full grayscale-[0.3] contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Details */}
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-2">
            <div className="rounded-3xl border border-white/5 bg-surface p-7">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-gold" size={20} />
                <div>
                  <h3 className="font-display text-lg text-cream">Address</h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-grey">
                    {restaurant.address.full}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex gap-4">
                <Clock className="mt-1 shrink-0 text-gold" size={20} />
                <div>
                  <h3 className="font-display text-lg text-cream">Open Daily</h3>
                  <p className="mt-1 font-body text-sm text-grey">
                    {openingHours[0].hours}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex gap-4">
                <Phone className="mt-1 shrink-0 text-gold" size={20} />
                <div>
                  <h3 className="font-display text-lg text-cream">Reservations</h3>
                  <a
                    href={`tel:${restaurant.phone}`}
                    className="mt-1 block font-body text-sm text-grey hover:text-gold"
                  >
                    {restaurant.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <a
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-body text-sm font-medium text-ink transition-colors hover:bg-gold-soft"
              >
                <Navigation size={17} /> Get Directions
              </a>
              <a
                href={`tel:${restaurant.phone}`}
                data-cursor="hover"
                className="flex items-center justify-center gap-2 rounded-full glass px-5 py-3.5 font-body text-sm text-cream transition-colors hover:text-gold"
              >
                <Phone size={17} /> Call Now
              </a>
              <a
                href={`https://wa.me/${restaurant.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 px-5 py-3.5 font-body text-sm text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
              >
                <FaWhatsapp size={17} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
