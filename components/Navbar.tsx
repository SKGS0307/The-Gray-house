"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { restaurant } from "@/data/restaurant";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass-dark py-3 shadow-float" : "bg-transparent py-5"
        )}
      >
        <nav className="container-luxe flex items-center justify-between">
          <Link href="/" className="group flex flex-col leading-none" aria-label="The Grey House home">
            <span className="font-display text-xl tracking-wide text-cream md:text-2xl">
              The Grey House
            </span>
            <span className="mt-0.5 font-body text-[9px] uppercase tracking-luxe text-gold transition-colors">
              Cafe • Terrace • Lounge
            </span>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "group relative font-body text-sm tracking-wide transition-colors",
                      active ? "text-gold" : "text-cream/80 hover:text-cream"
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300",
                        active ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <MagneticButton href="/reservations" variant="gold" className="px-6 py-3">
              Reserve Table
            </MagneticButton>
          </div>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full glass text-cream lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-ink/80 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-surface px-8 pb-10 pt-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg text-cream">Menu</span>
                <button
                  className="flex h-11 w-11 items-center justify-center rounded-full glass text-cream"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <ul className="mt-10 flex flex-col gap-1">
                {[...navLinks, { label: "Reservations", href: "/reservations" }].map(
                  (link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i + 0.1 }}
                    >
                      <Link
                        href={link.href}
                        className="block border-b border-white/5 py-4 font-display text-2xl text-cream transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  )
                )}
              </ul>

              <div className="mt-auto flex flex-col gap-4">
                <a
                  href={`tel:${restaurant.phone}`}
                  className="flex items-center gap-3 font-body text-sm text-grey"
                >
                  <Phone size={16} className="text-gold" />
                  {restaurant.phoneDisplay}
                </a>
                <MagneticButton href="/reservations" variant="gold" className="w-full">
                  Reserve a Table
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
