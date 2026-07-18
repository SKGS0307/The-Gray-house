import dynamic from "next/dynamic";
import Hero from "@/sections/Hero";
import Story from "@/sections/Story";
import Experience from "@/sections/Experience";
import WhyLoveUs from "@/sections/WhyLoveUs";
import SignatureDishes from "@/sections/SignatureDishes";

// Defer below-the-fold sections for a lighter initial payload.
const ParallaxQuote = dynamic(() => import("@/sections/ParallaxQuote"));
const ChefRecommendation = dynamic(() => import("@/sections/ChefRecommendation"));
const AmbienceStrip = dynamic(() => import("@/sections/AmbienceStrip"));
const Reviews = dynamic(() => import("@/sections/Reviews"));
const EventsSection = dynamic(() => import("@/sections/EventsSection"));
const InstagramFeed = dynamic(() => import("@/sections/InstagramFeed"));
const ReservationCTA = dynamic(() => import("@/sections/ReservationCTA"));
const LocationSection = dynamic(() => import("@/sections/LocationSection"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Experience />
      <SignatureDishes />
      <ParallaxQuote />
      <WhyLoveUs />
      <ChefRecommendation />
      <AmbienceStrip />
      <Reviews />
      <EventsSection />
      <InstagramFeed />
      <ReservationCTA />
      <LocationSection />
    </>
  );
}
