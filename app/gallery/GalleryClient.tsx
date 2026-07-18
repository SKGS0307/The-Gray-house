"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { gallery, galleryCategories } from "@/data/gallery";
import { cn } from "@/lib/utils";

export default function GalleryClient() {
  const [category, setCategory] = useState<string>("All");
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? gallery
        : gallery.filter((g) => g.category === category),
    [category]
  );

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length]
  );
  const prev = useCallback(
    () =>
      setActive((i) =>
        i === null ? i : (i - 1 + filtered.length) % filtered.length
      ),
    [filtered.length]
  );

  useEffect(() => {
    if (active === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, next, prev]);

  return (
    <div className="container-luxe py-16 md:py-24">
      {/* Filters */}
      <div className="no-scrollbar mb-12 flex gap-2 overflow-x-auto pb-1">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "whitespace-nowrap rounded-full px-5 py-2.5 font-body text-xs tracking-wide transition-all",
              category === cat
                ? "bg-gold text-ink"
                : "bg-surface text-grey hover:text-cream"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry */}
      <motion.div
        layout
        className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4"
      >
        {filtered.map((img, i) => (
          <motion.button
            key={img.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: (i % 8) * 0.03 }}
            onClick={() => setActive(i)}
            data-cursor="hover"
            className={cn(
              "group relative block w-full overflow-hidden rounded-2xl",
              img.span === "tall" && "aspect-[3/4]",
              img.span === "wide" && "aspect-[4/3]",
              (!img.span || img.span === "normal") && "aspect-square"
            )}
            aria-label={`View ${img.alt}`}
          >
            <SmartImage
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 45vw, 24vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="font-body text-xs text-cream">{img.category}</span>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && filtered[active] && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full glass text-cream transition-colors hover:text-gold"
            >
              <X size={22} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass text-cream transition-colors hover:text-gold md:left-8"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass text-cream transition-colors hover:text-gold md:right-8"
            >
              <ChevronRight size={24} />
            </button>

            <motion.div
              key={filtered[active].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              className="relative mx-4 max-h-[82vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl">
                <Image
                  src={filtered[active].src.replace(/w=\d+/, "w=1600")}
                  alt={filtered[active].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 text-center font-accent text-lg text-cream">
                {filtered[active].alt}
              </p>
              <p className="text-center font-body text-xs text-grey">
                {active + 1} / {filtered.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
