import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MK Digital — Web Development & AI Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Background grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 80% 50%, rgba(249,115,22,0.08) 0%, transparent 60%)",
          display: "flex",
        }} />

        {/* Orange accent bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: 4,
          background: "linear-gradient(to right, #f97316, transparent)",
          display: "flex",
        }} />

        {/* Badge */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "rgba(249,115,22,0.08)",
          border: "1px solid rgba(249,115,22,0.25)",
          borderRadius: 999,
          padding: "6px 18px",
          marginBottom: 32,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: 999, background: "#f97316", display: "flex" }} />
          <span style={{ color: "#f97316", fontSize: 14, letterSpacing: "0.12em", fontWeight: 700 }}>
            WEB DEVELOPMENT & AI SOLUTIONS
          </span>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", marginBottom: 28 }}>
          <span style={{
            fontSize: 72, fontWeight: 900, color: "#ffffff",
            lineHeight: 1.05, letterSpacing: "-0.02em",
          }}>
            We Build.{" "}
            <span style={{ color: "#f97316" }}>We Rank.</span>
          </span>
          <span style={{
            fontSize: 72, fontWeight: 900, color: "#ffffff",
            lineHeight: 1.05, letterSpacing: "-0.02em",
          }}>
            We Grow.
          </span>
        </div>

        {/* Subtext */}
        <p style={{
          fontSize: 20, color: "rgba(255,255,255,0.5)",
          lineHeight: 1.6, maxWidth: 640, margin: 0,
        }}>
          High-converting websites · SEO that ranks · E-commerce that sells
        </p>

        {/* Bottom brand */}
        <div style={{
          position: "absolute", bottom: 60, right: 80,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{
            fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em",
            color: "#f97316",
          }}>MK</span>
          <span style={{
            fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em",
            color: "#ffffff",
          }}>Digital</span>
        </div>

        {/* Bottom dot grid decoration */}
        <div style={{
          position: "absolute", bottom: 48, left: 80,
          display: "flex", gap: 10, flexWrap: "wrap", width: 120,
        }}>
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} style={{
              width: 4, height: 4, borderRadius: 999,
              background: "rgba(249,115,22,0.3)", display: "flex",
            }} />
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
