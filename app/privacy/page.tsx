import type { Metadata } from "next";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Grey House collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="bg-ink pb-24 pt-36 md:pt-44">
      <div className="container-luxe max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="font-display text-4xl text-cream md:text-6xl">Privacy Policy</h1>
        <p className="mt-4 font-body text-sm text-grey">Last updated: July 2026</p>

        <div className="prose prose-invert mt-10 max-w-none prose-headings:font-display prose-headings:text-cream prose-p:text-grey prose-li:text-grey prose-a:text-gold prose-strong:text-cream">
          <p>
            At {restaurant.name} (&quot;we&quot;, &quot;us&quot;), your privacy
            matters. This policy explains what we collect when you use our website
            or make a reservation, and how we use it.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li>
              <strong>Reservation details</strong> — your name, phone number,
              email, party size, date, time and any special requests you share.
            </li>
            <li>
              <strong>Contact messages</strong> — anything you send us via our
              forms, WhatsApp, email or phone.
            </li>
            <li>
              <strong>Usage data</strong> — anonymous analytics such as pages
              viewed and device type, used only to improve the experience.
            </li>
          </ul>

          <h2>How we use it</h2>
          <ul>
            <li>To confirm and manage your table reservations and events.</li>
            <li>To respond to your enquiries and provide customer support.</li>
            <li>To improve our menu, service and website.</li>
          </ul>

          <h2>Sharing</h2>
          <p>
            We do not sell your personal information. We only share it with trusted
            service providers (for example, a booking or messaging platform)
            strictly to deliver the service you requested.
          </p>

          <h2>Your choices</h2>
          <p>
            You may request access to, correction of, or deletion of your personal
            data at any time by contacting us at{" "}
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>.
          </p>

          <h2>Contact</h2>
          <p>
            {restaurant.name}, {restaurant.address.full}. Phone:{" "}
            <a href={`tel:${restaurant.phone}`}>{restaurant.phoneDisplay}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
