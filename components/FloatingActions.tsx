"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Phone, CalendarHeart, Plus, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { restaurant } from "@/data/restaurant";

// A single expandable cluster of floating actions in the bottom-right corner:
// Reserve, WhatsApp, Call — plus a back-to-top button that appears on scroll.
export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const actions = [
    {
      label: "Reserve a Table",
      href: "/reservations",
      Icon: CalendarHeart,
      className: "bg-gold text-ink",
      external: false,
    },
    {
      label: "Chat on WhatsApp",
      href: `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(
        "Hi! I'd like to know more about The Grey House."
      )}`,
      Icon: FaWhatsapp,
      className: "bg-[#25D366] text-white",
      external: true,
    },
    {
      label: "Call Us",
      href: `tel:${restaurant.phone}`,
      Icon: Phone,
      className: "glass-dark text-cream",
      external: true,
    },
  ];

  return (
    <div className="fixed bottom-6 right-5 z-[70] flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full glass-dark text-cream transition-colors hover:text-gold"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable actions */}
      <AnimatePresence>
        {open && (
          <motion.ul
            className="flex flex-col items-end gap-3"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
          >
            {actions.map(({ label, href, Icon, className, external }) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.8 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                className="flex items-center gap-3"
              >
                <span className="rounded-full glass-dark px-3 py-1.5 font-body text-xs text-cream shadow-float">
                  {label}
                </span>
                {external ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-float ${className}`}
                  >
                    <Icon size={20} />
                  </a>
                ) : (
                  <Link
                    href={href}
                    aria-label={label}
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-float ${className}`}
                  >
                    <Icon size={20} />
                  </Link>
                )}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Toggle */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close quick actions" : "Open quick actions"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-glow"
        whileTap={{ scale: 0.9 }}
      >
        <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.3 }}>
          {open ? <X size={22} /> : <Plus size={22} />}
        </motion.span>
      </motion.button>
    </div>
  );
}
