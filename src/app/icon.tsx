import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "8px",
          border: "1px solid #636B7B",
          color: "#EFF1F0",
          fontSize: 18,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        P
        <span style={{ color: "#FF7A2D", marginLeft: 1 }}>X</span>
      </div>
    ),
    { ...size }
  );
}
