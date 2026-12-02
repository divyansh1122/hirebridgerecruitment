import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: brand mark, eyebrow, title and the bridge motif. */
export function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101D35",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M560 700C560 250 1260 250 1260 700" fill="none" stroke="#65B8FF" strokeOpacity="0.45" strokeWidth="3" />
          <path d="M680 700C680 380 1140 380 1140 700" fill="none" stroke="#4263EB" strokeWidth="3" strokeDasharray="8 14" />
          <circle cx="910" cy="362" r="12" fill="#4263EB" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#FFFFFF" />
            <path d="M7.5 22.5C7.5 13 24.5 13 24.5 22.5" fill="none" stroke="#65B8FF" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="7.5" cy="22.5" r="3" fill="#101D35" />
            <circle cx="24.5" cy="22.5" r="3" fill="#101D35" />
            <circle cx="16" cy="15.4" r="2.2" fill="#4263EB" />
          </svg>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#FFFFFF", letterSpacing: -1 }}>
            HireBridge<span style={{ color: "#65B8FF" }}>360</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 28, color: "#65B8FF", marginBottom: 20 }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 54 : 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
