"use client";

import { ReactNode, useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "gold" | "glass" | "outline";
  className?: string;
  strength?: number;
  ariaLabel?: string;
  external?: boolean;
}

const styles = {
  gold: "bg-gold text-ink hover:bg-gold-soft shadow-glow",
  glass: "glass text-cream hover:bg-white/10",
  outline: "border border-white/25 text-cream hover:border-gold hover:text-gold",
};

/** A button/link that magnetically follows the cursor. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "gold",
  className,
  strength = 0.4,
  ariaLabel,
  external,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  function handleMove(e: MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300",
    styles[variant],
    className
  );

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-block"
      data-cursor="hover"
    >
      {href ? (
        external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>
            {children}
          </a>
        ) : (
          <Link href={href} className={classes} aria-label={ariaLabel}>
            {children}
          </Link>
        )
      ) : (
        <button onClick={onClick} className={classes} aria-label={ariaLabel} type="button">
          {children}
        </button>
      )}
    </motion.div>
  );

  return inner;
}
