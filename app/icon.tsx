import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Generated favicon — a gold "G" monogram on the house ink background.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#D4A373",
          fontSize: 40,
          fontWeight: 700,
          fontFamily: "serif",
          borderRadius: 14,
        }}
      >
        G
      </div>
    ),
    { ...size }
  );
}
