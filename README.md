# The Grey House — Cafe · Terrace · Lounge

A premium, storytelling website for **The Grey House**, Rajendra Nagar, Bareilly.
Built to feel like a luxury digital experience — cinematic hero, smooth
scrolling, custom cursor, immersive scroll reveals and a fully data-driven,
CMS-ready content layer.

> Live details researched from public sources (Google, Zomato, magicpin,
> Restaurant Guru, Justdial). Photography is royalty-free **placeholder** imagery
> — see [Replacing images](#replacing-images).

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** with a custom luxury design system
- **Framer Motion** — reveals, parallax, tilt, page transitions
- **Lenis** — smooth scrolling
- **Embla Carousel** — reviews
- **lucide-react** / **react-icons** — iconography
- Dynamically generated **favicon** + **OG image** (`next/og`)
- SEO: JSON-LD (Restaurant + LocalBusiness), sitemap, robots, PWA manifest

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

```
app/            # Routes (home, menu, gallery, reservations, events, about,
                #   contact, privacy, terms, 404) + robots/sitemap/manifest/OG
components/     # Reusable UI: Navbar, Footer, Loader, Cursor, floating actions,
                #   MagneticButton, DishCard, SmartImage, Reveal, etc.
sections/       # Home-page sections (Hero, Story, Experience, Reviews, …)
data/           # ← Single source of truth. Edit these, not the components.
hooks/ lib/     # Utilities (cn, price formatting, image helper, SEO schema)
types/          # Shared TypeScript types
```

## Editing content (no code required)

All content lives in **`/data`** so it is easy to update or migrate to a CMS:

| File | Controls |
| --- | --- |
| `data/restaurant.ts` | Name, address, phone, hours, socials, rating, SEO base |
| `data/menu.ts` | Full digital menu (categories, prices, veg/non-veg, tags) |
| `data/signature-dishes.ts` | Home "Signature" + "Chef Recommends" cards |
| `data/reviews.ts` | Customer reviews carousel |
| `data/gallery.ts` | Food + ambience gallery (categories, masonry spans) |
| `data/events.ts` | Private-events cards |
| `data/experiences.ts` | "Experience" moods + "Why people love us" features |
| `data/navigation.ts` | Navbar + footer links |

## Replacing images

Placeholder photos are served from Unsplash via `lib/images.ts` (`ux(id)`).
To use the restaurant's real photography:

1. Drop files into `public/images/…`.
2. In the data files, replace `ux("...")` calls with `/images/your-photo.jpg`.

That's the only change needed — every component reads from the data layer.

## Optional café ambience music

The muted-by-default music toggle looks for `public/audio/ambience.mp3`.
Add that file to enable it; otherwise the toggle stays inert.

## SEO & performance notes

- Restaurant / LocalBusiness JSON-LD is injected in `app/layout.tsx` via `lib/seo.ts`.
- `robots.ts`, `sitemap.ts` and `manifest.ts` are generated at build time.
- Images use `next/image` (AVIF/WebP, lazy loading, shimmer placeholders).
- Below-the-fold home sections are code-split with `next/dynamic`.
- Respects `prefers-reduced-motion` throughout.

## Deployment

Optimised for **Vercel** — push the repo and import. Set the production domain in
`data/restaurant.ts` (`siteUrl`) so canonical URLs, sitemap and OG tags resolve
correctly.
