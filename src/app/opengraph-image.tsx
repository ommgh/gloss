import { ImageResponse } from "next/og";

export const alt = "Gloss: raised spot UV varnish for React";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1ede5",
      }}
    >
      <div
        style={{
          fontSize: 260,
          fontWeight: 600,
          letterSpacing: "-0.06em",
          lineHeight: 1,
          backgroundImage:
            "linear-gradient(112deg, #213f30 0%, #213f30 40%, #8fb39d 48%, #d9e6dc 52%, #6f9a81 58%, #213f30 68%, #213f30 100%)",
          backgroundClip: "text",
          color: "transparent",
          paddingBottom: 20,
        }}
      >
        Gloss
      </div>
      <div style={{ marginTop: 24, fontSize: 40, color: "#5f6b62" }}>
        Spot UV varnish for React
      </div>
    </div>,
    size,
  );
}
