"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Leaf, Drumstick, Flame, X } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { menu, menuCategories, dietFilters } from "@/data/menu";
import { formatPrice, cn } from "@/lib/utils";

export default function MenuClient() {
  const [category, setCategory] = useState<string>("All");
  const [diet, setDiet] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return menu.filter((item) => {
      const byCat = category === "All" || item.category === category;
      const byDiet =
        diet === "All" ||
        (diet === "Veg" && item.diet === "veg") ||
        (diet === "Non-Veg" && item.diet === "non-veg");
      const byQuery =
        query.trim() === "" ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return byCat && byDiet && byQuery;
    });
  }, [category, diet, query]);

  return (
    <div className="container-luxe py-16 md:py-24">
      {/* Controls */}
      <div className="sticky top-20 z-30 -mx-6 mb-12 bg-ink/85 px-6 py-5 backdrop-blur-xl md:top-24">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
            {/* Search */}
            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-grey"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu…"
                aria-label="Search the menu"
                className="w-full rounded-full border border-white/10 bg-surface py-3 pl-11 pr-10 font-body text-sm text-cream outline-none transition-colors placeholder:text-grey focus:border-gold"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-grey hover:text-gold"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Diet */}
            <div className="flex gap-2">
              {dietFilters.map((d) => (
                <button
                  key={d}
                  onClick={() => setDiet(d)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full border px-4 py-2 font-body text-xs transition-all",
                    diet === d
                      ? "border-gold bg-gold text-ink"
                      : "border-white/10 text-grey hover:border-gold/50 hover:text-cream"
                  )}
                >
                  {d === "Veg" && <Leaf size={13} />}
                  {d === "Non-Veg" && <Drumstick size={13} />}
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {menuCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 font-body text-xs tracking-wide transition-all",
                  category === cat
                    ? "bg-cream text-ink"
                    : "bg-surface text-grey hover:text-cream"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Count */}
      <p className="mb-8 font-body text-sm text-grey">
        {filtered.length} {filtered.length === 1 ? "dish" : "dishes"}
        {category !== "All" && ` in ${category}`}
      </p>

      {/* Grid */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              data-cursor="hover"
              className="group flex gap-4 overflow-hidden rounded-3xl border border-white/5 bg-surface p-3 transition-colors hover:border-gold/25"
            >
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl">
                <SmartImage
                  src={item.image ?? ""}
                  alt={item.name}
                  fill
                  sizes="112px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col py-1 pr-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 font-display text-lg leading-tight text-cream">
                    <span
                      className={cn(
                        "inline-block h-3 w-3 shrink-0 rounded-sm border",
                        item.diet === "veg"
                          ? "border-green-500"
                          : "border-red-500"
                      )}
                    >
                      <span
                        className={cn(
                          "block h-full w-full scale-50 rounded-full",
                          item.diet === "veg" ? "bg-green-500" : "bg-red-500"
                        )}
                      />
                    </span>
                    {item.name}
                    {item.spicy && (
                      <Flame size={14} className="text-red-400" aria-label="Spicy" />
                    )}
                  </h3>
                  {item.price != null && (
                    <span className="whitespace-nowrap font-accent text-lg text-gold">
                      {formatPrice(item.price)}
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 font-body text-xs leading-relaxed text-grey transition-all group-hover:line-clamp-none">
                  {item.description}
                </p>
                {item.tags && item.tags.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gold/10 px-2.5 py-0.5 font-body text-[10px] uppercase tracking-wide text-gold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-display text-2xl text-cream">Nothing matches that.</p>
          <p className="mt-2 font-body text-sm text-grey">
            Try another craving — or clear the filters.
          </p>
        </div>
      )}
    </div>
  );
}
