import { ImageResponse } from "next/og";

export const alt = "Xyron Tech — Software, Web, Cybersecurity & AI Automation in Sri Lanka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(245, 198, 79, 0.16), transparent 52%), #1B1C1E",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#F5C64F",
            fontWeight: 600,
          }}
        >
          <span>XYRON TECH</span>
          <span style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
          <span style={{ color: "rgba(255,255,255,0.7)", letterSpacing: "0.14em" }}>
            SRI LANKA & WORLDWIDE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Built to do real work.
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            Web Development, Mobile Apps, E-commerce, Cybersecurity, AI Automation & IT Consulting.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <span>Custom Software & Digital Systems</span>
          <span style={{ color: "#FFE3A0" }}>xyron.lk</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
