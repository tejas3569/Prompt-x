import { ImageResponse } from "next/og";

export const alt = "Skillwick AI: Intelligent AI Prompt Engineering Platform";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#F2E4D4",
          color: "#231812",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                background: "#231812",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="52" height="52" viewBox="0 0 512 512" fill="none">
                <defs>
                  <linearGradient id="sw-og-grad" x1="256" y1="74" x2="256" y2="430" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFB020" />
                    <stop offset="100%" stopColor="#FF6B1A" />
                  </linearGradient>
                </defs>
                <path
                  d="M312 74C250 106 206 172 158 258H246C242 320 243 374 247 416C247.8 424.5 251.4 430 256 430C260.6 430 264.2 424.5 265 416C267 386 270 356 286 330C316 288 338 250 354 216H268C272 166 288 118 312 74Z"
                  fill="url(#sw-og-grad)"
                />
              </svg>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: -0.5,
              }}
            >
              <span>Skillwick</span>
              <span style={{ color: "#C2410C" }}>AI</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid #BA9E84",
              background: "#FBF5EC",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 18,
              color: "#925107",
            }}
          >
            Light the spark. Build better AI skills.
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 960,
            }}
          >
            AI skills and prompts, ready to use.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#4F3D31",
              lineHeight: 1.4,
              maxWidth: 920,
            }}
          >
            Transform simple thoughts into structured, high-precision prompts for
            ChatGPT, Gemini, Claude, DeepSeek, Copilot &amp; Grok.
          </div>
        </div>

        {/* Bottom capability pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          {[
            "7 Enhancement Modes",
            "6 AI Targets",
            "Improvement Explanations",
            "Free Prompt Studio",
          ].map((label) => (
            <div
              key={label}
              style={{
                border: "1px solid #BA9E84",
                background: "#FBF5EC",
                borderRadius: 12,
                padding: "10px 18px",
                fontSize: 18,
                color: "#231812",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
