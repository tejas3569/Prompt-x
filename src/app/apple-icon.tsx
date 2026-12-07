import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070908",
          borderRadius: "40px",
          border: "3px solid #2A3035",
          color: "#EFF1F0",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: "-0.055em",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          lineHeight: 1,
        }}
      >
        <span>P</span>
        <span style={{ color: "#CC5500" }}>X</span>
      </div>
    ),
    { ...size }
  );
}
