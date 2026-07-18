import type { Metadata } from "next";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern reservations and use of The Grey House website.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <div className="bg-ink pb-24 pt-36 md:pt-44">
      <div className="container-luxe max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="font-display text-4xl text-cream md:text-6xl">Terms of Service</h1>
        <p className="mt-4 font-body text-sm text-grey">Last updated: July 2026</p>

        <div className="prose prose-invert mt-10 max-w-none prose-headings:font-display prose-headings:text-cream prose-p:text-grey prose-li:text-grey prose-a:text-gold prose-strong:text-cream">
          <p>
            Welcome to {restaurant.name}. By using this website and making
            reservations, you agree to the following terms.
          </p>

          <h2>Reservations</h2>
          <ul>
            <li>
              A reservation request is a request, not a guarantee, until confirmed
              by our team by phone or message.
            </li>
            <li>
              Please arrive within 15 minutes of your booked time. We may release
              unclaimed tables during busy hours.
            </li>
            <li>
              For large groups and private events, additional terms and a deposit
              may apply.
            </li>
          </ul>

          <h2>Menu &amp; pricing</h2>
          <p>
            Menu items, prices and availability shown on this website are indicative
            and may change without notice. Taxes apply as per government regulation.
            Please refer to the in-restaurant menu for the current offering.
          </p>

          <h2>Website content</h2>
          <p>
            All content, branding and imagery on this site are owned by or licensed
            to {restaurant.name}. Placeholder photography may be used for
            illustration and does not represent a specific dish or seating.
          </p>

          <h2>Liability</h2>
          <p>
            We take care to keep information accurate but do not warrant that the
            website is error-free. We are not liable for any indirect loss arising
            from the use of this website.
          </p>

          <h2>Contact</h2>
          <p>
            Questions? Reach us at{" "}
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a> or{" "}
            <a href={`tel:${restaurant.phone}`}>{restaurant.phoneDisplay}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
