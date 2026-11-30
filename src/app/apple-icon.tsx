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
          background: "#121713",
          borderRadius: "36px",
          border: "4px solid #636B7B",
          color: "#EFF1F0",
          fontSize: 84,
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        <span>P</span>
        <span style={{ color: "#FF7A2D", marginLeft: 2 }}>X</span>
      </div>
    ),
    { ...size }
  );
}
