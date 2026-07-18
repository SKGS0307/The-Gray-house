"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Cinematic first-load screen: coffee-cup + steam, logo reveal, progress.
export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Only show the full loader on the very first visit of a session.
    if (sessionStorage.getItem("tgh-loaded")) {
      setDone(true);
      return;
    }
    let value = 0;
    const timer = setInterval(() => {
      value += Math.random() * 12 + 4;
      if (value >= 100) {
        value = 100;
        clearInterval(timer);
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("tgh-loaded", "1");
        }, 500);
      }
      setProgress(Math.min(100, Math.round(value)));
    }, 160);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Steam */}
          <div className="relative mb-6 h-16 w-16">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="absolute bottom-8 left-1/2 h-8 w-1 -translate-x-1/2 rounded-full bg-gold/40 blur-[2px]"
                style={{
                  marginLeft: (i - 1) * 8,
                  animation: `steam 3s ease-in-out ${i * 0.4}s infinite`,
                }}
              />
            ))}
            {/* Cup */}
            <svg viewBox="0 0 64 64" className="absolute inset-0 text-gold" fill="none">
              <path
                d="M14 30h30v10a12 12 0 0 1-12 12h-6A12 12 0 0 1 14 40V30Z"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                d="M44 33h5a6 6 0 0 1 0 12h-3"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-3xl tracking-wide text-cream md:text-4xl"
          >
            The Grey House
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-2 font-body text-[11px] uppercase tracking-luxe text-gold"
          >
            Cafe • Terrace • Lounge
          </motion.p>

          {/* Progress */}
          <div className="mt-8 h-px w-48 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gold"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="mt-3 font-body text-xs tabular-nums text-grey">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
