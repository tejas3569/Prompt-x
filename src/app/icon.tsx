import { ImageResponse } from "next/og";

export const size = {
  width: 96,
  height: 96,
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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#020403",
          borderRadius: "20px",
          border: "4px solid #636B7B",
          color: "#EFF1F0",
          fontSize: 44,
          fontWeight: 800,
          fontFamily: "sans-serif",
          lineHeight: 1,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <span>P</span>
          <span style={{ color: "#CC5500", marginLeft: 2 }}>X</span>
        </div>
        <div
          style={{
            marginTop: 5,
            width: 58,
            height: 4,
            borderRadius: 2,
            background: "#FFC63E",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
