import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Star } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { restaurant } from "@/data/restaurant";
import { footerNav } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-surface">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-luxe relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl text-cream">The Grey House</h3>
            <p className="mt-1 font-body text-[10px] uppercase tracking-luxe text-gold">
              Cafe • Terrace • Lounge
            </p>
            <p className="mt-5 max-w-xs font-accent text-lg leading-relaxed text-grey">
              Where every visit becomes a memory. Bareilly&apos;s warm-lit escape
              above Rajendra Nagar.
            </p>
            <div className="mt-6 flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-cream w-fit">
              <Star size={15} className="fill-gold text-gold" />
              <span className="font-medium">{restaurant.rating}</span>
              <span className="text-grey">
                · {restaurant.reviewCount}+ Google reviews
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="eyebrow mb-5">Explore</h4>
            <ul className="flex flex-col gap-3">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-grey transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h4 className="eyebrow mb-5">Visit Us</h4>
            <ul className="flex flex-col gap-4 font-body text-sm text-grey">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>{restaurant.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>Open daily · {restaurant.hoursLabel}</span>
              </li>
              <li>
                <a href={`tel:${restaurant.phone}`} className="flex gap-3 hover:text-gold">
                  <Phone size={17} className="mt-0.5 shrink-0 text-gold" />
                  {restaurant.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${restaurant.email}`} className="flex gap-3 hover:text-gold">
                  <Mail size={17} className="mt-0.5 shrink-0 text-gold" />
                  {restaurant.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="eyebrow mb-5">Follow The Story</h4>
            <div className="flex gap-3">
              {[
                { href: restaurant.socials.instagram, Icon: FaInstagram, label: "Instagram" },
                { href: restaurant.socials.facebook, Icon: FaFacebookF, label: "Facebook" },
                {
                  href: `https://wa.me/${restaurant.whatsapp}`,
                  Icon: FaWhatsapp,
                  label: "WhatsApp",
                },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full glass text-cream transition-all duration-300 hover:-translate-y-1 hover:bg-gold hover:text-ink"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <Link
              href="/reservations"
              className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-gold-soft"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        <div className="mt-14 hairline" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <p className="font-body text-xs text-grey">
            © {new Date().getFullYear()} The Grey House · Rajendra Nagar, Bareilly. All rights reserved.
          </p>
          <div className="flex gap-5 font-body text-xs text-grey">
            <Link href="/privacy" className="hover:text-gold">Privacy</Link>
            <Link href="/terms" className="hover:text-gold">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-gold">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
