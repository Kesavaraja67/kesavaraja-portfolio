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
        backgroundColor: "#0C0F14",
        color: "#EEF1F4",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "10px",
            border: "2px solid #E25B6D",
            backgroundColor: "#141921",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            fontWeight: 800,
          }}
        >
          KM
        </div>
        <span style={{ fontSize: "24px", color: "#98A2B0" }}>Kesavaraja M</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            fontSize: "74px",
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
            maxWidth: "940px",
            textTransform: "uppercase",
          }}
        >
          Websites, apps and automations that ship.
        </div>
        <div style={{ fontSize: "28px", color: "#98A2B0" }}>
          Freelance full-stack developer and Welito co-builder
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
