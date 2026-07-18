import { ImageResponse } from "next/og";

export const alt = "The Grey House — Cafe · Terrace · Lounge, Bareilly";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Auto-generated social share card.
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #111111 0%, #2a1c12 60%, #4a3320 100%)",
          color: "#F8F5F2",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 12,
            textTransform: "uppercase",
            color: "#D4A373",
            marginBottom: 24,
          }}
        >
          Cafe · Terrace · Lounge
        </div>
        <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1 }}>
          The Grey House
        </div>
        <div style={{ fontSize: 30, color: "#BDBDBD", marginTop: 28 }}>
          Rajendra Nagar, Bareilly · Rated 4.2 · 1700+ reviews
        </div>
      </div>
    ),
    { ...size }
  );
}
