import { restaurant, openingHours, siteUrl } from "@/data/restaurant";

// Map "11:30 AM – 12:30 AM" style label to schema.org opening spec.
const dayMap: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

/** Restaurant + LocalBusiness JSON-LD for rich results. */
export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.shortDescription,
    image: `${siteUrl}/og.jpg`,
    url: siteUrl,
    telephone: restaurant.phone,
    priceRange: "₹₹",
    servesCuisine: restaurant.cuisines as unknown as string[],
    acceptsReservations: "True",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${restaurant.address.line1}, ${restaurant.address.line2}`,
      addressLocality: restaurant.address.city,
      addressRegion: restaurant.address.state,
      postalCode: restaurant.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.geo.lat,
      longitude: restaurant.geo.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurant.rating,
      reviewCount: restaurant.reviewCount,
    },
    openingHoursSpecification: openingHours.map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayMap[o.day],
      opens: "11:30",
      closes: "00:30",
    })),
    sameAs: [
      restaurant.socials.instagram,
      restaurant.socials.facebook,
      restaurant.socials.zomato,
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: restaurant.name,
    url: siteUrl,
  };
}
