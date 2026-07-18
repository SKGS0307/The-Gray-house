"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { restaurant } from "@/data/restaurant";
import { ux } from "@/lib/images";

// Deterministic pseudo-random particle field (no Math.random at module scope
// to keep SSR/CSR markup identical).
const particles = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  top: (i * 37 + 11) % 100,
  size: (i % 4) + 2,
  delay: (i % 6) * 0.7,
  duration: 6 + (i % 5),
}));

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });

  function onMouseMove(e: React.MouseEvent) {
    const { innerWidth, innerHeight } = window;
    mx.set((e.clientX / innerWidth - 0.5) * 30);
    my.set((e.clientY / innerHeight - 0.5) * 30);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div style={{ x: smx, y: smy }} className="absolute -inset-8">
          <Image
            src={ux("1414235077428-338989a2e8c0", 2000, 75)}
            alt="The Grey House — warm terrace dining at dusk"
            fill
            priority
            sizes="100vw"
            className="animate-slow-zoom object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#111_100%)]" />

      {/* Particles */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold/50"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [0, -40, 0], opacity: [0, 0.8, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="container-luxe relative z-10 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mb-6 flex items-center gap-2 rounded-full glass px-4 py-2"
        >
          <Star size={14} className="fill-gold text-gold" />
          <span className="font-body text-xs text-cream">
            {restaurant.rating} · {restaurant.reviewCount}+ Google reviews
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.28em" }}
          transition={{ delay: 1.05, duration: 1 }}
          className="mb-5 font-body text-xs uppercase tracking-luxe text-gold md:text-sm"
        >
          Cafe • Terrace • Lounge
        </motion.p>

        <h1 className="font-display text-[15vw] leading-[0.92] text-cream md:text-[9rem]">
          {"The Grey House".split(" ").map((word, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  delay: 1.1 + i * 0.12,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-6 max-w-xl font-accent text-xl text-grey md:text-2xl"
        >
          Rajendra Nagar, Bareilly — where every meal becomes a memory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton href="/reservations" variant="gold">
            Reserve a Table
          </MagneticButton>
          <MagneticButton href="/menu" variant="glass">
            Explore the Menu
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] uppercase tracking-luxe text-grey">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown size={18} className="text-gold" />
        </motion.span>
      </motion.div>
    </section>
  );
}
