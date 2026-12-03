import { ImageResponse } from "next/og";

export const alt = "Rüya Gezginim - Rüya Tabirleri ve Burç Yorumları";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 100%)",
          fontWeight: 900,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 48 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 22,
              background: "#7C3AED",
              color: "#ffffff",
              fontSize: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            🌙
          </div>
          <div style={{ display: "flex", fontSize: 52, color: "#ffffff" }}>
            <span style={{ color: "#A78BFA" }}>Rüya</span>
            <span>Gezginim</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 72, color: "#A78BFA", lineHeight: 1.1 }}>Rüyanın sırrını çöz.</div>
        <div style={{ display: "flex", fontSize: 36, color: "#C4B5FD", marginTop: 36, fontWeight: 400 }}>
          Rüya Tabirleri · İslami Yorumlar · Burç Analizleri
        </div>
      </div>
    ),
    { ...size }
  );
}
