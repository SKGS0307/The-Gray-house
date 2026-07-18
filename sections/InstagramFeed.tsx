"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { restaurant } from "@/data/restaurant";
import { gallery } from "@/data/gallery";

// Placeholder Instagram grid — swap for the Instagram Basic Display API feed.
const posts = gallery.slice(0, 8);

export default function InstagramFeed() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="@thegreyhouseblyy"
          title="Seen On The Grid."
          description="Tag us in your evenings. The best corners of Bareilly end up here."
        />

        <div className="mt-14 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
          {posts.map((post, i) => (
            <motion.a
              key={post.id}
              href={restaurant.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              data-cursor="hover"
              className="group relative aspect-square overflow-hidden rounded-2xl"
              aria-label="View on Instagram"
            >
              <SmartImage
                src={post.src}
                alt={post.alt}
                fill
                sizes="(max-width: 768px) 45vw, 22vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Instagram className="text-cream" size={26} />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={restaurant.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-body text-sm text-cream transition-colors hover:text-gold"
          >
            <Instagram size={18} /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
