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
                borderRadius: 10,
                background: "#050606",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="44" height="44" viewBox="0 0 512 512" fill="none">
                <path
                  d="M310 82C250 112 208 176 160 264H248L256 374C298 328 332 276 352 220H268C272 170 288 122 310 82Z"
                  fill="#FF6B1A"
                />
                <rect x="249" y="388" width="14" height="40" rx="7" fill="#EFF1F0" />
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
