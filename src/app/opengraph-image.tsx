import { ImageResponse } from "next/og";

export const alt = "Zentric Technologies: Website, App & Digital Marketing Company in Ahmedabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 1200×630 share image for WhatsApp, LinkedIn, Facebook and X. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F7F7F4",
          backgroundImage:
            "radial-gradient(circle at 50% -10%, rgba(47,68,255,0.14), rgba(247,247,244,0) 60%), radial-gradient(#E2E2DC 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 28px 28px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 9999,
              border: "4px solid #0E1014",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 700,
              color: "#0E1014",
              fontFamily: "serif",
            }}
          >
            ZT
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#0E1014" }}>Zentric Technologies</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, color: "#0E1014", letterSpacing: -2 }}>
            Website, App &amp; Digital Marketing
          </div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, color: "#2F44FF", letterSpacing: -2 }}>
            Company in Ahmedabad
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 30, color: "#5A5F6B" }}>Serving businesses across India and worldwide</div>
          <div
            style={{
              display: "flex",
              padding: "16px 30px",
              borderRadius: 16,
              background: "#2F44FF",
              color: "#ffffff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            zentrictechnologies.in
          </div>
        </div>
      </div>
    ),
    size,
  );
}
