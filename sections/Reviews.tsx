"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/data/reviews";
import { restaurant } from "@/data/restaurant";

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4500, stopOnInteraction: false })]
  );
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative overflow-hidden bg-surface py-24 md:py-32">
      <div className="container-luxe">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading
            eyebrow="Loved across Bareilly"
            title="Kind Words, Real Tables."
          />
          <div className="flex items-center gap-3 rounded-full glass px-5 py-2.5">
            <FcGoogle size={20} />
            <span className="flex items-center gap-1 font-medium text-cream">
              {restaurant.rating}
              <Star size={15} className="fill-gold text-gold" />
            </span>
            <span className="text-sm text-grey">
              from {restaurant.reviewCount}+ Google reviews
            </span>
          </div>
        </div>

        <div className="mt-14 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="min-w-0 shrink-0 grow-0 basis-full px-3 sm:basis-1/2 lg:basis-1/3"
              >
                <figure className="flex h-full flex-col rounded-3xl border border-white/5 bg-ink p-7">
                  <Quote size={30} className="text-gold/40" />
                  <blockquote className="mt-4 grow font-accent text-lg leading-relaxed text-cream">
                    “{r.text}”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="relative h-11 w-11 overflow-hidden rounded-full">
                      <Image
                        src={r.avatar}
                        alt={r.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption>
                      <p className="font-body text-sm font-medium text-cream">
                        {r.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={
                                i < r.rating
                                  ? "fill-gold text-gold"
                                  : "text-white/20"
                              }
                            />
                          ))}
                        </span>
                        <span className="text-xs text-grey">{r.date}</span>
                      </div>
                    </figcaption>
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full glass text-cream transition-colors hover:text-gold"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === selected ? "w-6 bg-gold" : "w-1.5 bg-white/25"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full glass text-cream transition-colors hover:text-gold"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
