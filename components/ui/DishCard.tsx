"use client";

import { useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SmartImage } from "./SmartImage";
import { formatPrice } from "@/lib/utils";
import type { SignatureDish } from "@/types";

// A 3D-tilt, glass-footed dish card with floating shadow and hover zoom.
export function DishCard({ dish, index = 0 }: { dish: SignatureDish; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(srx, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(sry, [-0.5, 0.5], ["-7deg", "7deg"]);

  function onMove(e: MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rx.set((e.clientY - rect.top) / rect.height - 0.5);
    ry.set((e.clientX - rect.left) / rect.width - 0.5);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      data-cursor="hover"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-3xl bg-surface shadow-float"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <SmartImage
            src={dish.image}
            alt={dish.name}
            fill
            sizes="(max-width: 768px) 90vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

          {dish.badge && (
            <span className="absolute left-4 top-4 rounded-full glass px-3 py-1.5 font-body text-[10px] uppercase tracking-wider text-gold">
              {dish.badge}
            </span>
          )}

          {/* Content pinned to bottom */}
          <div
            className="absolute inset-x-0 bottom-0 p-5"
            style={{ transform: "translateZ(40px)" }}
          >
            <p className="font-body text-[11px] uppercase tracking-luxe text-gold/90">
              {dish.category}
            </p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <h3 className="font-display text-2xl leading-tight text-cream">
                {dish.name}
              </h3>
              {dish.price != null && (
                <span className="whitespace-nowrap font-accent text-lg text-cream">
                  {formatPrice(dish.price)}
                </span>
              )}
            </div>
            <p className="mt-2 max-h-0 overflow-hidden font-body text-sm text-grey opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
              {dish.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
