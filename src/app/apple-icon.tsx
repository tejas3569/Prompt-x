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
          background: "#09090b",
          borderRadius: "36px",
          border: "4px solid #27272a",
          color: "#fafafa",
          fontSize: 84,
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        <span>P</span>
        <span style={{ color: "#2563eb", marginLeft: 2 }}>X</span>
      </div>
    ),
    { ...size }
  );
}
