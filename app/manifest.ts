import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Grey House — Cafe · Terrace · Lounge",
    short_name: "Grey House",
    description:
      "A premium cafe, terrace and lounge in Rajendra Nagar, Bareilly. Where every meal becomes a memory.",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#111111",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
