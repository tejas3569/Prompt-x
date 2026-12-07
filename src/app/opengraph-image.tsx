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
          background: "#020403",
          color: "#EFF1F0",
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
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#070908",
                border: "1px solid #262C30",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M13.5 3.5C11.2 6.2 8.8 9 7.2 12.6H11.5L10 20.5C13.1 17.4 15.7 14 17 10.4H12.6L13.5 3.5Z"
                  fill="#FF6A1A"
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
              <span style={{ color: "#CC5500" }}>AI</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid #636B7B",
              background: "#0a0d0b",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 18,
              color: "#FFC63E",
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
              color: "#b4bcc8",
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
                border: "1px solid #636B7B",
                background: "#121714",
                borderRadius: 12,
                padding: "10px 18px",
                fontSize: 18,
                color: "#EFF1F0",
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
