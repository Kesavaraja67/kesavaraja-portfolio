import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        backgroundColor: "#0D1117",
        color: "#EEF2F6",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "10px",
            border: "2px solid #648FE0",
            backgroundColor: "#151B23",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            fontWeight: 700,
          }}
        >
          KM
        </div>
        <span style={{ fontSize: "24px", color: "#94A0B2" }}>Kesavaraja M</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: "920px",
          }}
        >
          Websites, apps and automations that ship.
        </div>
        <div style={{ fontSize: "28px", color: "#94A0B2" }}>
          Freelance full-stack developer and Welito co-builder
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
