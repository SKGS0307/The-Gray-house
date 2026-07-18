import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActions from "@/components/FloatingActions";
import MusicToggle from "@/components/MusicToggle";
import { restaurant, siteUrl } from "@/data/restaurant";
import { restaurantJsonLd, websiteJsonLd } from "@/lib/seo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Grey House — Best Cafe, Terrace & Lounge in Rajendra Nagar, Bareilly",
    template: "%s · The Grey House Bareilly",
  },
  description:
    "The Grey House — a premium cafe, open terrace and lounge in Rajendra Nagar, Bareilly. Multi-cuisine dining, 4.2★ with 1700+ reviews. Reserve your table tonight.",
  keywords: [
    "Best Cafe in Bareilly",
    "Cafe in Rajendra Nagar",
    "Restaurant Bareilly",
    "Terrace Cafe Bareilly",
    "Lounge Bareilly",
    "Birthday Cafe Bareilly",
    "The Grey House Bareilly",
  ],
  authors: [{ name: restaurant.name }],
  creator: restaurant.name,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: restaurant.name,
    title: "The Grey House — Cafe · Terrace · Lounge in Bareilly",
    description:
      "Where every meal becomes a memory. Bareilly's warm-lit terrace escape in Rajendra Nagar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Grey House — Cafe · Terrace · Lounge in Bareilly",
    description: "Where every meal becomes a memory. Reserve your table tonight.",
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  category: "restaurant",
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}
    >
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />

        <Loader />
        <Cursor />
        <ScrollProgress />

        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>

        <FloatingActions />
        <MusicToggle />
      </body>
    </html>
  );
}
