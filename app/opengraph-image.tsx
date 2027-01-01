import { ImageResponse } from "next/og";

export const alt = "Xyron | Web Development, AI & Cybersecurity in Sri Lanka";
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
            fontSize: "22px",
            letterSpacing: "0.2em",
            color: "#F5C64F",
            fontWeight: 600,
          }}
        >
          <span>Xyron</span>
          <span style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
          <span
            style={{
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.12em",
              fontSize: "18px",
              textTransform: "uppercase",
            }}
          >
            Sri Lanka &amp; Worldwide
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Digital Solutions for Businesses
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            Web Development, AI Automation, Cybersecurity &amp; Custom Software in Sri Lanka.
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
          <span>Official website of Xyron</span>
          <span style={{ color: "#FFE3A0" }}>xyron.lk</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
