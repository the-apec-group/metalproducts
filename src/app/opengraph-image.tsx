import { ImageResponse } from "next/og";

export const alt =
  "Metal Products Company — USA-Made Custom Steel Storage Tanks Since 1941";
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
          background: "linear-gradient(135deg, #111111 0%, #1c1d21 60%, #2b1316 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#c62931",
            }}
          />
          <span
            style={{
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#f87171",
            }}
          >
            METAL PRODUCTS COMPANY · SINCE 1941
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            USA-Made Custom Steel Storage Tanks
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#d4d4d8",
              lineHeight: 1.4,
            }}
          >
            UL 142 · UL 2085 Fireguard · Flameshield · UL 58 · STI-P3 · ACT-100
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#a1a1aa",
          }}
        >
          <span>Suwanee, GA · Houston, TX</span>
          <span style={{ color: "#ffffff", fontWeight: 700 }}>
            metalproductsusa.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
